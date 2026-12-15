#!/usr/bin/env node
/**
 * Render landscape JPEG thumbnails from local drawings/*.jpg and upload
 * them to Cloudflare R2 under drawings/thumbs/<stem>.jpg.
 *
 * Manuscript thumbs are portrait and 480px wide. Drawing thumbs use the
 * same short-side length, but the short side is the height, so the result
 * stays landscape.
 *
 * Usage:
 *   yarn upload:drawing-thumbs
 *   yarn upload:drawing-thumbs --dry-run
 *   yarn upload:drawing-thumbs --force --concurrency 2
 *
 * Skip-if-exists is the default.
 */
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import sharp from "sharp";
import { colors, flagValue, hasFlag } from "../lib/cli.js";
import { loadDotEnv } from "../lib/env.js";
import { REPO_ROOT } from "../lib/paths.js";
import {
  drawingsThumbObjectKey,
  getPublicR2BaseUrl,
  getR2BucketName,
  objectExists,
  publicUrl,
  uploadObject,
} from "../lib/r2.js";

const DRAWINGS_DIR = path.join(REPO_ROOT, "drawings");

/** Short side, matching manuscript thumbs (those constrain width). */
const THUMB_HEIGHT = 480;
const JPEG_QUALITY = 82;

type RowStatus = "uploaded" | "skipped-exists" | "failed" | "dry-run";

interface UploadRow {
  filename: string;
  key: string;
  status: RowStatus;
  error?: string;
  url?: string;
}

async function listJpegFiles(dir: string): Promise<string[]> {
  const names = await fs.promises.readdir(dir);
  return names
    .filter((n) => n.toLowerCase().endsWith(".jpg") && !n.startsWith("."))
    .sort((a, b) => a.localeCompare(b));
}

async function mapPool<T, R>(
  items: T[],
  concurrency: number,
  fn: (item: T, index: number) => Promise<R>
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let next = 0;
  async function worker(): Promise<void> {
    while (true) {
      const i = next++;
      if (i >= items.length) return;
      results[i] = await fn(items[i]!, i);
    }
  }
  const n = Math.max(1, Math.min(concurrency, items.length || 1));
  await Promise.all(Array.from({ length: n }, () => worker()));
  return results;
}

async function renderLandscapeThumb(
  srcPath: string,
  outJpg: string
): Promise<void> {
  await sharp(srcPath)
    .rotate()
    .resize({ height: THUMB_HEIGHT, withoutEnlargement: true })
    .jpeg({ quality: JPEG_QUALITY, mozjpeg: true })
    .toFile(outJpg);
}

function printHelp(): void {
  console.log(`Render + upload landscape drawing thumbs to R2.

Options:
  --dir <path>         Local drawings directory (default: drawings/)
  --limit <n>          Process only the first n JPEGs
  --concurrency <n>    Parallel jobs (default: 2)
  --force              Overwrite existing R2 objects
  --dry-run            List keys/URLs without rendering/uploading
  --help               Show this help

Env: R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY,
     R2_BUCKET_NAME, PUBLIC_R2_BASE_URL
`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  if (hasFlag(args, "--help", "-h")) {
    printHelp();
    return;
  }

  loadDotEnv();

  const dryRun = hasFlag(args, "--dry-run");
  const force = hasFlag(args, "--force");
  const dirArg = flagValue(args, "--dir");
  const dir = dirArg
    ? path.isAbsolute(dirArg)
      ? dirArg
      : path.join(REPO_ROOT, dirArg)
    : DRAWINGS_DIR;
  const limitRaw = flagValue(args, "--limit");
  const limit = limitRaw ? Number(limitRaw) : null;
  const concurrencyRaw = flagValue(args, "--concurrency");
  const concurrency = concurrencyRaw ? Number(concurrencyRaw) : 2;

  if (limit != null && (!Number.isFinite(limit) || limit < 1)) {
    console.error("--limit must be a positive number");
    process.exit(1);
  }
  if (!Number.isFinite(concurrency) || concurrency < 1) {
    console.error("--concurrency must be a positive number");
    process.exit(1);
  }
  if (!fs.existsSync(dir)) {
    console.error(`Directory not found: ${dir}`);
    process.exit(1);
  }

  const bucket = getR2BucketName();
  const baseUrl = getPublicR2BaseUrl();
  if (!dryRun) {
    const { getR2Client } = await import("../lib/r2.js");
    getR2Client();
  }

  let files = await listJpegFiles(dir);
  const totalOnDisk = files.length;
  if (limit != null) files = files.slice(0, limit);

  console.log(`Dir:          ${dir}`);
  console.log(`JPEGs on disk: ${totalOnDisk}`);
  console.log(
    `To process:   ${files.length}${limit != null ? ` (--limit ${limit})` : ""}`
  );
  console.log(`Bucket:       ${bucket}`);
  console.log(`Key prefix:   drawings/thumbs/`);
  console.log(`Thumb height: ${THUMB_HEIGHT}px (landscape)`);
  console.log(`Public base:  ${baseUrl}`);
  console.log(`Concurrency:  ${concurrency}`);
  console.log(
    `Mode:         ${dryRun ? "dry-run" : force ? "upload --force" : "upload (skip-if-exists)"}`
  );
  console.log("");

  let done = 0;
  const rows = await mapPool(
    files,
    dryRun ? 1 : concurrency,
    async (filename, index) => {
      const key = drawingsThumbObjectKey(filename);
      const srcPath = path.join(dir, filename);
      const row: UploadRow = {
        filename,
        key,
        status: "dry-run",
        url: publicUrl(key),
      };

      try {
        if (dryRun) {
          row.status = "dry-run";
        } else if (!force && (await objectExists(key))) {
          row.status = "skipped-exists";
        } else {
          const tmpJpg = path.join(
            os.tmpdir(),
            `drawing-thumb-out-${process.pid}-${index}.jpg`
          );
          try {
            await renderLandscapeThumb(srcPath, tmpJpg);
            const result = await uploadObject({
              key,
              filePath: tmpJpg,
              contentType: "image/jpeg",
              force,
            });
            row.status = result.status;
          } finally {
            await fs.promises.rm(tmpJpg, { force: true });
          }
        }
      } catch (err) {
        row.status = "failed";
        row.error = err instanceof Error ? err.message || err.name : String(err);
      }

      done++;
      const tag =
        row.status === "uploaded"
          ? `${colors.brightGreen}uploaded${colors.reset}`
          : row.status === "skipped-exists"
            ? `${colors.gray}skipped${colors.reset}`
            : row.status === "failed"
              ? `${colors.red}failed${colors.reset}`
              : `${colors.yellow}dry-run${colors.reset}`;
      console.log(
        `[${done}/${files.length}] ${tag}  ${key}${row.error ? `  ${row.error}` : ""}`
      );
      return row;
    }
  );

  const counts = { uploaded: 0, skipped: 0, failed: 0, dry: 0 };
  for (const r of rows) {
    if (r.status === "uploaded") counts.uploaded++;
    else if (r.status === "skipped-exists") counts.skipped++;
    else if (r.status === "failed") counts.failed++;
    else counts.dry++;
  }
  console.log("");
  console.log(
    `Done. uploaded=${counts.uploaded} skipped=${counts.skipped} failed=${counts.failed} dry-run=${counts.dry}`
  );
  if (counts.failed > 0) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
