#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { flagValue, hasFlag } from "../lib/cli.js";
import { straightenDrawing, straightenSpread } from "../lib/straighten-drawing.js";

const VALUE_FLAGS = new Set([
  "-o",
  "--output",
  "--out-dir",
  "--suffix",
  "--angle",
  "--inset",
  "--quality",
]);

function printHelp(): void {
  console.log(`Usage: yarn straighten:drawing -- <image> [image...] [options]

Level a blackboard scan and crop the white page margin, including the printed
date and page number. Chalk on the board is kept.

Options:
  -o, --output <file>   Output path (one input only)
  --out-dir <dir>       Write every result into this directory
  --suffix <name>       Suffix before .jpg (default: straight)
  --angle <deg>         Force a clockwise rotation, instead of detecting it
  --no-rotate           Only crop
  --inset <fraction>    Shrink the crop by this fraction of the shorter side (default: 0.0015)
  --quality <1-100>     JPEG quality (default: 95)
  --split               Two boards side by side: write #n and #n+1
  --json                Print detection details as JSON
  -h, --help

The original file is not modified. By default the result is written next to
the input as <name>.straight.jpg.
`);
}

function positionals(args: string[]): string[] {
  const files: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const arg = args[i]!;
    if (VALUE_FLAGS.has(arg)) {
      i++;
      continue;
    }
    if (arg.startsWith("-")) continue;
    files.push(arg);
  }
  return files;
}

function outputPathFor(
  input: string,
  explicit: string | null,
  outDir: string | null,
  suffix: string
): string {
  if (explicit) return path.resolve(explicit);
  const base = path.basename(input, path.extname(input));
  const dir = outDir ? path.resolve(outDir) : path.dirname(path.resolve(input));
  return path.join(dir, `${base}.${suffix}.jpg`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (hasFlag(args, "-h", "--help")) {
    printHelp();
    return;
  }

  const files = positionals(args);
  if (files.length === 0) {
    printHelp();
    process.exitCode = 1;
    return;
  }

  const explicit = flagValue(args, "-o") ?? flagValue(args, "--output");
  const outDir = flagValue(args, "--out-dir");
  const suffix = (flagValue(args, "--suffix") ?? "straight").replace(/^\.+/, "");
  const angleArg = flagValue(args, "--angle");
  const insetArg = flagValue(args, "--inset");
  const qualityArg = flagValue(args, "--quality");
  const asJson = hasFlag(args, "--json");
  const noRotate = hasFlag(args, "--no-rotate");
  const split = hasFlag(args, "--split");

  if (explicit && (files.length !== 1 || split)) {
    throw new Error("--output can only be used with a single input image and without --split");
  }
  if (!suffix) throw new Error("--suffix must not be empty");

  const angle = angleArg == null ? undefined : Number(angleArg);
  const inset = insetArg == null ? undefined : Number(insetArg);
  const quality = qualityArg == null ? undefined : Number(qualityArg);
  if (angleArg != null && !Number.isFinite(angle)) throw new Error(`Invalid --angle ${angleArg}`);
  if (insetArg != null && !Number.isFinite(inset)) throw new Error(`Invalid --inset ${insetArg}`);
  if (qualityArg != null && !Number.isFinite(quality)) {
    throw new Error(`Invalid --quality ${qualityArg}`);
  }

  if (outDir) fs.mkdirSync(path.resolve(outDir), { recursive: true });

  let failed = 0;
  for (const file of files) {
    const input = path.resolve(file);
    if (split) {
      const [leftOut, rightOut] = splitOutputPaths(input, outDir, suffix);
      if (leftOut === input || rightOut === input) {
        console.error(`${file}: refusing to overwrite the original`);
        failed++;
        continue;
      }
      fs.mkdirSync(path.dirname(leftOut), { recursive: true });
      try {
        const [left, right] = await straightenSpread(input, [leftOut, rightOut], {
          angle,
          inset,
          quality,
          noRotate,
        });
        if (asJson) {
          console.log(JSON.stringify({ input, outputs: [leftOut, rightOut], left, right }));
        } else {
          console.log(`${path.basename(input)}`);
          console.log(`  left  ${left.outputWidth}×${left.outputHeight}  ${leftOut}`);
          console.log(`  right ${right.outputWidth}×${right.outputHeight}  ${rightOut}`);
        }
      } catch (error) {
        failed++;
        const message = error instanceof Error ? error.message : String(error);
        console.error(`${file}: ${message}`);
      }
      continue;
    }
    const output = outputPathFor(input, explicit, outDir, suffix);
    if (path.resolve(input) === path.resolve(output)) {
      console.error(`${file}: refusing to overwrite the original`);
      failed++;
      continue;
    }
    fs.mkdirSync(path.dirname(output), { recursive: true });
    try {
      const info = await straightenDrawing(input, output, { angle, inset, quality, noRotate });
      if (asJson) {
        console.log(JSON.stringify({ input, output, ...info }));
      } else {
        const turn = info.rotationApplied
          ? `rotated ${formatDegrees(info.rotationClockwiseDeg)}`
          : `rotation skipped (${info.rotationNote})`;
        console.log(`${path.basename(input)}`);
        console.log(
          `  ${turn}; crop ${info.inputWidth}×${info.inputHeight} → ${info.outputWidth}×${info.outputHeight}`
        );
        console.log(`  ${output}`);
      }
    } catch (error) {
      failed++;
      const message = error instanceof Error ? error.message : String(error);
      console.error(`${file}: ${message}`);
    }
  }
  if (failed > 0) process.exitCode = 1;
}

function splitOutputPaths(
  input: string,
  outDir: string | null,
  suffix: string
): [string, string] {
  const dir = outDir ? path.resolve(outDir) : path.dirname(input);
  const base = path.basename(input, path.extname(input));
  const numbered = base.match(/^(.*#)(\d+)$/);
  if (numbered) {
    const stem = numbered[1]!;
    const digits = numbered[2]!;
    const next = String(Number(digits) + 1).padStart(digits.length, "0");
    return [
      path.join(dir, `${stem}${digits}.${suffix}.jpg`),
      path.join(dir, `${stem}${next}.${suffix}.jpg`),
    ];
  }
  return [
    path.join(dir, `${base}-1.${suffix}.jpg`),
    path.join(dir, `${base}-2.${suffix}.jpg`),
  ];
}

function formatDegrees(clockwise: number): string {
  const abs = Math.abs(clockwise).toFixed(2);
  if (clockwise > 0) return `${abs}° clockwise`;
  if (clockwise < 0) return `${abs}° counter-clockwise`;
  return "0°";
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exitCode = 1;
});
