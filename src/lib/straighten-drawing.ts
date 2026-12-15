import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";

/** Positive sharp/libvips angles rotate clockwise. */
const SHARP_CLOCKWISE = 1;

const ANALYSIS_WIDTH = 1400;
const MIN_TILT_DEG = 0.12;
const MAX_TILT_DEG = 5;

export type CropRect = {
  left: number;
  top: number;
  width: number;
  height: number;
};

export type StraightenDrawingOptions = {
  /** Clockwise degrees to rotate. Omit to detect the board edges. */
  angle?: number;
  /** Crop the white margin and leave the rotation unchanged. */
  noRotate?: boolean;
  /**
   * Shrink the crop by this fraction of the shorter side, after the
   * detected board edge. Default 0.0015.
   */
  inset?: number;
  /** JPEG quality, 1–100. Default 95. */
  quality?: number;
};

export type StraightenInfo = {
  inputWidth: number;
  inputHeight: number;
  outputWidth: number;
  outputHeight: number;
  /** Clockwise degrees applied. Negative means counter-clockwise. */
  rotationClockwiseDeg: number;
  rotationApplied: boolean;
  /** Clockwise tilt of the board before correction. */
  detectedTiltClockwiseDeg: number | null;
  rotationNote: string;
  crop: CropRect;
  paperLuma: number;
};

type Point = { x: number; y: number };
type Line = { slope: number; intercept: number };

type RawImage = {
  data: Buffer;
  width: number;
  height: number;
  channels: number;
};

type Sample = RawImage & { step: number };

type BoardMeasure = {
  tiltClockwiseDeg: number | null;
  note: string;
  crop: CropRect;
  paperLuma: number;
  topDeg: number;
  bottomDeg: number;
};

/** Split a side-by-side board spread, then level and crop each board. */
export async function straightenSpread(
  inputPath: string,
  outputPaths: [string, string],
  options: StraightenDrawingOptions = {}
): Promise<[StraightenInfo, StraightenInfo]> {
  const meta = await sharp(inputPath).metadata();
  const width = meta.width ?? 0;
  const height = meta.height ?? 0;
  if (width < 2 || height < 2) throw new Error("Could not read the image size");

  const gutterX = await findGutterX(inputPath, width, height);
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(), "board-spread-"));
  const leftPath = path.join(tmp, "left.png");
  const rightPath = path.join(tmp, "right.png");
  try {
    await sharp(inputPath)
      .extract({ left: 0, top: 0, width: gutterX, height })
      .png()
      .toFile(leftPath);
    await sharp(inputPath)
      .extract({ left: gutterX, top: 0, width: width - gutterX, height })
      .png()
      .toFile(rightPath);
    const left = await straightenDrawing(leftPath, outputPaths[0], options);
    const right = await straightenDrawing(rightPath, outputPaths[1], options);
    return [left, right];
  } finally {
    await fs.rm(tmp, { recursive: true, force: true });
  }
}

/**
 * X position of the white fold between two boards. Chalk may cross the fold;
 * the column itself stays on the right half.
 */
async function findGutterX(inputPath: string, width: number, height: number): Promise<number> {
  try {
    return await findWhiteGutterX(inputPath, width, height);
  } catch {
    return findDarkFoldX(inputPath, width, height);
  }
}

/** A shadow between two light sheets, rather than a white gap between black boards. */
async function findDarkFoldX(inputPath: string, width: number, height: number): Promise<number> {
  const left = Math.floor(width * 0.32);
  const bandW = Math.floor(width * 0.36);
  const top = Math.floor(height * 0.15);
  const bandH = Math.floor(height * 0.7);
  const { data } = await sharp(inputPath)
    .extract({ left, top, width: bandW, height: bandH })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const step = 4;
  const columns = Math.ceil(bandW / step);
  const medians = new Float32Array(columns);
  for (let col = 0; col < columns; col++) {
    const x = Math.min(bandW - 1, col * step);
    const values: number[] = [];
    for (let y = 0; y < bandH; y += 5) {
      const i = (y * bandW + x) * 3;
      const luma = 0.2126 * data[i]! + 0.7152 * data[i + 1]! + 0.0722 * data[i + 2]!;
      if (luma < 248) values.push(luma);
    }
    values.sort((a, b) => a - b);
    medians[col] = values.length > 10 ? values[values.length >> 1]! : 255;
  }

  let bestCol = 0;
  for (let col = 0; col < columns; col++) {
    if (medians[col]! < medians[bestCol]!) bestCol = col;
  }
  const shoulder = Math.round(120 / step);
  const leftShoulder = medians[Math.max(0, bestCol - shoulder)] ?? 255;
  const rightShoulder = medians[Math.min(columns - 1, bestCol + shoulder)] ?? 255;
  const valley = medians[bestCol] ?? 255;
  if (valley > leftShoulder - 15 || valley > rightShoulder - 15) {
    throw new Error("No gap between two sheets. This does not look like a side-by-side spread.");
  }
  const gutterX = left + bestCol * step;
  if (gutterX < width * 0.25 || gutterX > width * 0.75) {
    throw new Error("The gap between the two sheets is not near the middle of the page.");
  }
  return gutterX;
}

function extendGutter(whiteFraction: Float32Array, from: number, direction: -1 | 1): number {
  let edge = from;
  let x = from;
  while (true) {
    const next = x + direction;
    if (next < 0 || next >= whiteFraction.length) break;
    if (whiteFraction[next]! > 0.35) {
      edge = next;
      x = next;
      continue;
    }
    let bridged = -1;
    for (let k = 2; k <= 24; k++) {
      const ahead = x + direction * k;
      if (ahead < 0 || ahead >= whiteFraction.length) break;
      if (whiteFraction[ahead]! > 0.5) {
        bridged = ahead;
        break;
      }
    }
    if (bridged < 0) break;
    edge = bridged;
    x = bridged;
  }
  return edge;
}

async function findWhiteGutterX(inputPath: string, width: number, height: number): Promise<number> {
  const left = Math.floor(width * 0.3);
  const bandW = Math.floor(width * 0.4);
  const top = Math.floor(height * 0.16);
  const bandH = Math.floor(height * 0.68);
  const { data } = await sharp(inputPath)
    .extract({ left, top, width: bandW, height: bandH })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const rowStep = 3;
  const lumaAt = (x: number, y: number): number => {
    const i = (y * bandW + x) * 3;
    return 0.2126 * data[i]! + 0.7152 * data[i + 1]! + 0.0722 * data[i + 2]!;
  };
  // Skip rows that are white across the page. Those are the margin, not the fold.
  const boardRows: number[] = [];
  for (let y = 0; y < bandH; y += rowStep) {
    let white = 0;
    let n = 0;
    for (let x = 0; x < bandW; x += 8) {
      if (lumaAt(x, y) > 180) white++;
      n++;
    }
    if (white / n < 0.45) boardRows.push(y);
  }
  if (boardRows.length < 20) {
    throw new Error("No white gap between two boards. This does not look like a side-by-side spread.");
  }

  const whiteFraction = new Float32Array(bandW);
  for (let x = 0; x < bandW; x++) {
    let white = 0;
    for (const y of boardRows) {
      if (lumaAt(x, y) > 180) white++;
    }
    whiteFraction[x] = white / boardRows.length;
  }

  let bestX = 0;
  let best = 0;
  for (let x = 0; x < bandW; x++) {
    if (whiteFraction[x]! > best) {
      best = whiteFraction[x]!;
      bestX = x;
    }
  }
  // A chalk stroke across the fold can split the white gap. Bridge that gap.
  const runStart = extendGutter(whiteFraction, bestX, -1);
  const runEnd = extendGutter(whiteFraction, bestX, 1);
  let second = 0;
  for (let x = 2; x < bandW - 2; x++) {
    if (x >= runStart - 6 && x <= runEnd + 6) continue;
    const avg =
      (whiteFraction[x - 2]! +
        whiteFraction[x - 1]! +
        whiteFraction[x]! +
        whiteFraction[x + 1]! +
        whiteFraction[x + 2]!) /
      5;
    if (avg > second) second = avg;
  }
  const runWidth = runEnd - runStart + 1;
  if (best < 0.55 || runWidth > 80 || second > 0.35) {
    throw new Error("No white gap between two boards. This does not look like a side-by-side spread.");
  }
  const gutterX = left + Math.round((runStart + runEnd) / 2);
  if (gutterX < width * 0.25 || gutterX > width * 0.75) {
    throw new Error("The gap between the two boards is not near the middle of the page.");
  }
  return gutterX;
}

export async function straightenDrawing(
  inputPath: string,
  outputPath: string,
  options: StraightenDrawingOptions = {}
): Promise<StraightenInfo> {
  const quality = options.quality ?? 95;
  if (!Number.isFinite(quality) || quality < 1 || quality > 100) {
    throw new Error(`JPEG quality must be between 1 and 100 (got ${quality})`);
  }
  const insetFraction = options.inset ?? 0.0015;
  if (!Number.isFinite(insetFraction) || insetFraction < 0 || insetFraction > 0.05) {
    throw new Error(`Inset must be between 0 and 0.05 (got ${insetFraction})`);
  }
  if (options.angle != null && (!Number.isFinite(options.angle) || Math.abs(options.angle) > 15)) {
    throw new Error(`Angle must be between -15 and 15 degrees (got ${options.angle})`);
  }

  const meta = await sharp(inputPath).metadata();
  const oriented = await decodeOriented(inputPath);
  const sample = downsample(oriented, ANALYSIS_WIDTH);
  const measured = measureBoard(sample);

  let rotation = 0;
  let rotationApplied = false;
  let rotationNote = measured.note;
  if (options.noRotate) {
    rotationNote = "rotation disabled";
  } else if (options.angle != null) {
    rotation = options.angle * SHARP_CLOCKWISE;
    rotationApplied = Math.abs(rotation) >= 0.01;
    rotationNote = "angle set explicitly";
  } else if (measured.tiltClockwiseDeg != null) {
    rotation = -measured.tiltClockwiseDeg * SHARP_CLOCKWISE;
    rotationApplied = true;
    rotationNote = "top and bottom edges agree";
  }

  let pixels = oriented;
  if (rotationApplied) {
    pixels = await rotateRaw(oriented, rotation);
  }

  const cropSource = pixels === oriented ? sample : downsample(pixels, ANALYSIS_WIDTH);
  const cropMeasure = pixels === oriented ? measured : measureBoard(cropSource);
  const scaled = scaleCrop(cropMeasure.crop, cropSource.step);
  const insetPx = Math.max(
    cropSource.step,
    Math.round(insetFraction * Math.min(scaled.width, scaled.height))
  );
  const crop = insetCrop(scaled, insetPx, pixels.width, pixels.height);

  await sharp(pixels.data, {
    raw: { width: pixels.width, height: pixels.height, channels: 3 },
  })
    .extract(crop)
    .jpeg({ quality: Math.round(quality), chromaSubsampling: "4:4:4" })
    .withMetadata(meta.density ? { density: meta.density } : {})
    .toFile(outputPath);

  return {
    inputWidth: oriented.width,
    inputHeight: oriented.height,
    outputWidth: crop.width,
    outputHeight: crop.height,
    rotationClockwiseDeg: rotationApplied ? round3(rotation) : 0,
    rotationApplied,
    detectedTiltClockwiseDeg:
      measured.tiltClockwiseDeg == null ? null : round3(measured.tiltClockwiseDeg),
    rotationNote,
    crop,
    paperLuma: round3(measured.paperLuma),
  };
}

async function decodeOriented(inputPath: string): Promise<RawImage> {
  const { data, info } = await sharp(inputPath)
    .rotate()
    .flatten({ background: { r: 255, g: 255, b: 255 } })
    .toColorspace("srgb")
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (info.channels !== 3) {
    throw new Error(`Expected 3 colour channels, got ${info.channels}`);
  }
  return { data, width: info.width, height: info.height, channels: 3 };
}

async function rotateRaw(image: RawImage, clockwiseDeg: number): Promise<RawImage> {
  const { data, info } = await sharp(image.data, {
    raw: { width: image.width, height: image.height, channels: 3 },
  })
    .rotate(clockwiseDeg, { background: { r: 255, g: 255, b: 255 } })
    .raw()
    .toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height, channels: info.channels };
}

function downsample(image: RawImage, targetWidth: number): Sample {
  const step = Math.max(1, Math.ceil(image.width / targetWidth));
  const width = Math.floor(image.width / step);
  const height = Math.floor(image.height / step);
  const out = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++) {
    const sy = y * step;
    for (let x = 0; x < width; x++) {
      const si = (sy * image.width + x * step) * 3;
      const di = (y * width + x) * 3;
      out[di] = image.data[si]!;
      out[di + 1] = image.data[si + 1]!;
      out[di + 2] = image.data[si + 2]!;
    }
  }
  return { data: out, width, height, channels: 3, step };
}

function measureBoard(sample: Sample): BoardMeasure {
  const { lumaCut, paperLuma } = paperLevel(sample);
  const content = contentMask(sample, lumaCut);
  const vertical = scanVertical(content, sample.width, sample.height);
  const horizontal = scanHorizontal(content, sample.width, sample.height);

  const topLine = theilSen(vertical.top, (p) => p.x, (p) => p.y);
  const bottomLine = theilSen(vertical.bottom, (p) => p.x, (p) => p.y);
  const leftLine = theilSen(horizontal.left, (p) => p.y, (p) => p.x);
  const rightLine = theilSen(horizontal.right, (p) => p.y, (p) => p.x);

  if (!topLine || !bottomLine) {
    throw new Error(
      "Could not find a dark board inside a white page margin. The scan needs a clear light border around the blackboard."
    );
  }

  const crop = cropFromLines(
    topLine,
    bottomLine,
    leftLine,
    rightLine,
    vertical,
    horizontal,
    sample.width,
    sample.height
  );

  const topDeg = (Math.atan(topLine.slope) * 180) / Math.PI;
  const bottomDeg = (Math.atan(bottomLine.slope) * 180) / Math.PI;
  const tilt = (topDeg + bottomDeg) / 2;
  let tiltClockwiseDeg: number | null = tilt;
  let note = "top and bottom edges agree";

  if (Math.abs(topDeg - bottomDeg) > 0.45) {
    tiltClockwiseDeg = null;
    note = "top and bottom edges disagree";
  } else if (Math.abs(tilt) < MIN_TILT_DEG) {
    tiltClockwiseDeg = null;
    note = "tilt below 0.12°";
  } else if (Math.abs(tilt) > MAX_TILT_DEG) {
    tiltClockwiseDeg = null;
    note = "tilt above 5°";
  } else if (leftLine && rightLine) {
    const leftDeg = (-Math.atan(leftLine.slope) * 180) / Math.PI;
    const rightDeg = (-Math.atan(rightLine.slope) * 180) / Math.PI;
    const side = (leftDeg + rightDeg) / 2;
    if (Math.abs(side - tilt) > 0.9) {
      tiltClockwiseDeg = null;
      note = "side edges disagree with the top and bottom";
    }
  }

  return { tiltClockwiseDeg, note, crop, paperLuma, topDeg, bottomDeg };
}

function paperLevel(sample: Sample): { lumaCut: number; paperLuma: number } {
  const { data, width, height } = sample;
  const band = Math.max(2, Math.round(Math.min(width, height) * 0.025));
  const samples: number[] = [];
  for (let y = 0; y < height; y++) {
    const onVerticalBand = y < band || y >= height - band;
    for (let x = 0; x < width; x++) {
      if (!onVerticalBand && x >= band && x < width - band) continue;
      if ((x + y) % 2 !== 0) continue;
      const i = (y * width + x) * 3;
      const r = data[i]!;
      const g = data[i + 1]!;
      const b = data[i + 2]!;
      const chroma = Math.max(r, g, b) - Math.min(r, g, b);
      const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      if (luma > 150 && chroma <= 55) samples.push(luma);
    }
  }
  if (samples.length < 30) {
    throw new Error(
      "Could not find a white page margin. This tool expects a blackboard scan surrounded by a light border."
    );
  }
  samples.sort((a, b) => a - b);
  const paperLuma = samples[samples.length >> 1]!;
  return { paperLuma, lumaCut: paperLuma - 32 };
}

function contentMask(sample: Sample, lumaCut: number): Uint8Array {
  const { data, width, height } = sample;
  const mask = new Uint8Array(width * height);
  for (let p = 0, i = 0; p < width * height; p++, i += 3) {
    const r = data[i]!;
    const g = data[i + 1]!;
    const b = data[i + 2]!;
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const paper = luma >= lumaCut && chroma <= 55;
    if (!paper) mask[p] = 1;
  }
  return mask;
}

function scanVertical(
  mask: Uint8Array,
  width: number,
  height: number
): { top: Point[]; bottom: Point[] } {
  const bridge = Math.max(2, Math.round(height * 0.012));
  const minLen = Math.round(height * 0.28);
  const top: Point[] = [];
  const bottom: Point[] = [];
  for (let x = 0; x < width; x++) {
    const run = longestRun((y) => mask[y * width + x] === 1, height, bridge);
    if (!run || run.len < minLen) continue;
    top.push({ x, y: run.start });
    bottom.push({ x, y: run.end });
  }
  if (top.length < width * 0.25) {
    throw new Error(
      "Could not find a dark board inside a white page margin. The scan needs a clear light border around the blackboard."
    );
  }
  return { top, bottom };
}

function scanHorizontal(
  mask: Uint8Array,
  width: number,
  height: number
): { left: Point[]; right: Point[] } {
  const bridge = Math.max(2, Math.round(width * 0.012));
  const minLen = Math.round(width * 0.28);
  const left: Point[] = [];
  const right: Point[] = [];
  for (let y = 0; y < height; y++) {
    const row = y * width;
    const run = longestRun((x) => mask[row + x] === 1, width, bridge);
    if (!run || run.len < minLen) continue;
    left.push({ x: run.start, y });
    right.push({ x: run.end, y });
  }
  return { left, right };
}

function longestRun(
  isContent: (index: number) => boolean,
  length: number,
  bridge: number
): { start: number; end: number; len: number } | null {
  let best: { start: number; end: number; len: number } | null = null;
  let i = 0;
  while (i < length) {
    while (i < length && !isContent(i)) i++;
    if (i >= length) break;
    const start = i;
    let end = i;
    let gap = 0;
    i++;
    while (i < length) {
      if (isContent(i)) {
        end = i;
        gap = 0;
        i++;
        continue;
      }
      gap++;
      if (gap > bridge) break;
      i++;
    }
    const len = end - start + 1;
    if (!best || len > best.len) best = { start, end, len };
  }
  return best;
}

function theilSen(
  points: Point[],
  xOf: (p: Point) => number,
  yOf: (p: Point) => number
): Line | null {
  if (points.length < 12) return null;
  const pts = sampleEvenly(points, 160);
  const slopes: number[] = [];
  for (let i = 0; i < pts.length; i++) {
    const xi = xOf(pts[i]!);
    const yi = yOf(pts[i]!);
    for (let j = i + 1; j < pts.length; j++) {
      const dx = xOf(pts[j]!) - xi;
      if (Math.abs(dx) < 1) continue;
      slopes.push((yOf(pts[j]!) - yi) / dx);
    }
  }
  if (slopes.length < 20) return null;
  slopes.sort((a, b) => a - b);
  const slope = slopes[slopes.length >> 1]!;
  const intercepts = pts.map((p) => yOf(p) - slope * xOf(p));
  intercepts.sort((a, b) => a - b);
  return { slope, intercept: intercepts[intercepts.length >> 1]! };
}

function cropFromLines(
  topLine: Line,
  bottomLine: Line,
  leftLine: Line | null,
  rightLine: Line | null,
  vertical: { top: Point[]; bottom: Point[] },
  horizontal: { left: Point[]; right: Point[] },
  width: number,
  height: number
): CropRect {
  // Inner percentile, so a slightly slanted edge does not leave a white triangle.
  const topPts = nearLine(vertical.top, (p) => p.y - (topLine.slope * p.x + topLine.intercept));
  const bottomPts = nearLine(
    vertical.bottom,
    (p) => p.y - (bottomLine.slope * p.x + bottomLine.intercept)
  );
  const leftPts = leftLine
    ? nearLine(horizontal.left, (p) => p.x - (leftLine.slope * p.y + leftLine.intercept))
    : horizontal.left;
  const rightPts = rightLine
    ? nearLine(horizontal.right, (p) => p.x - (rightLine.slope * p.y + rightLine.intercept))
    : horizontal.right;

  const span = spreadSpan(vertical.top, width);
  if (span) {
    const top = percentile(topPts.map((p) => p.y), 0.04);
    const bottom = percentile(bottomPts.map((p) => p.y), 0.96);
    return clampCrop(
      { left: span.left, top, width: span.right - span.left, height: bottom - top },
      width,
      height
    );
  }

  const top = percentile(topPts.map((p) => p.y), 0.93);
  const bottom = percentile(bottomPts.map((p) => p.y), 0.07);
  const left = percentile(
    (leftPts.length ? leftPts : vertical.top).map((p) => p.x),
    leftPts.length ? 0.93 : 0.02
  );
  const right = percentile(
    (rightPts.length ? rightPts : vertical.bottom).map((p) => p.x),
    rightPts.length ? 0.07 : 0.98
  );
  return clampCrop({ left, top, width: right - left, height: bottom - top }, width, height);
}

/** Outer edges when two boards sit side by side and should stay in one image. */
function spreadSpan(points: Point[], width: number): { left: number; right: number } | null {
  const xs = [...new Set(points.map((p) => p.x))].sort((a, b) => a - b);
  if (xs.length < 20) return null;
  let gapAt = -1;
  let gap = 0;
  for (let i = 1; i < xs.length; i++) {
    const distance = xs[i]! - xs[i - 1]!;
    if (distance > gap) {
      gap = distance;
      gapAt = i;
    }
  }
  if (gap < width * 0.025 || gapAt < xs.length * 0.12 || gapAt > xs.length * 0.88) return null;
  return {
    left: percentile(xs.slice(0, gapAt), 0.03),
    right: percentile(xs.slice(gapAt), 0.97),
  };
}

function nearLine(points: Point[], residual: (p: Point) => number): Point[] {
  if (points.length < 8) return points;
  const abs = points.map((p) => Math.abs(residual(p)));
  const sorted = [...abs].sort((a, b) => a - b);
  const median = sorted[sorted.length >> 1]!;
  const limit = Math.max(3, median * 3 + 2);
  const kept = points.filter((_, i) => abs[i]! <= limit);
  return kept.length >= 8 ? kept : points;
}

function percentile(values: number[], p: number): number {
  const sorted = [...values].sort((a, b) => a - b);
  const idx = (sorted.length - 1) * p;
  const lo = Math.floor(idx);
  const hi = Math.ceil(idx);
  if (lo === hi) return sorted[lo]!;
  const t = idx - lo;
  return sorted[lo]! * (1 - t) + sorted[hi]! * t;
}

function clampCrop(crop: CropRect, width: number, height: number): CropRect {
  const left = clamp(crop.left, 0, width - 2);
  const top = clamp(crop.top, 0, height - 2);
  const right = clamp(crop.left + crop.width, left + 1, width);
  const bottom = clamp(crop.top + crop.height, top + 1, height);
  const result = { left, top, width: right - left, height: bottom - top };
  if (result.width < width * 0.4 || result.height < height * 0.4) {
    throw new Error(
      "The detected board is too small. The scan needs a blackboard that fills most of the page."
    );
  }
  return result;
}

function scaleCrop(crop: CropRect, step: number): CropRect {
  return {
    left: crop.left * step,
    top: crop.top * step,
    width: crop.width * step,
    height: crop.height * step,
  };
}

function insetCrop(crop: CropRect, inset: number, width: number, height: number): CropRect {
  const left = Math.round(crop.left + inset);
  const top = Math.round(crop.top + inset);
  const right = Math.round(crop.left + crop.width - inset);
  const bottom = Math.round(crop.top + crop.height - inset);
  if (right - left < 32 || bottom - top < 32 || left < 0 || top < 0 || right > width || bottom > height) {
    throw new Error("Crop inset leaves no usable board area.");
  }
  return { left, top, width: right - left, height: bottom - top };
}

function sampleEvenly<T>(items: T[], n: number): T[] {
  if (items.length <= n) return items;
  const out: T[] = [];
  const step = (items.length - 1) / (n - 1);
  for (let i = 0; i < n; i++) out.push(items[Math.round(i * step)]!);
  return out;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function round3(value: number): number {
  return Math.round(value * 1000) / 1000;
}
