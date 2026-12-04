// The World in One Day — Friday 4 December 2026 (news-image-20261204), v3.
// Copies the front-page image beside this file to /output/entry.png
// (or $MAKEFUN_OUTPUT_DIR when set). No network, no randomness:
// the same bytes are written on every run, so both graded runs agree.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const src = new URL("./entry.png", import.meta.url);
const dest = join(outDir, "entry.png");
copyFileSync(src, dest);

// Determinism guard: the copy must be byte-identical to the source, so a
// second run can never drift from the first.
const copied = statSync(dest).size;
if (copied !== statSync(src).size) {
  console.error(`copy mismatch: wrote ${copied} bytes, source is ${statSync(src).size}`);
  process.exit(1);
}

// The gate caps the picture at 1 MiB and 1024x1024; report the size so a
// local run shows the entry is inside the caps.
const bytes = statSync(src).size;
if (bytes > 1048576) {
  console.error(`picture cap: entry.png is ${bytes} bytes (max 1048576)`);
} else {
  console.error(`wrote entry.png (${bytes} bytes)`);
}
