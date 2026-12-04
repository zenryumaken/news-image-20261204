// The World in One Day — Friday 4 December 2026 (news-image-20261204).
// Copies the front-page image beside this file to /output/entry.png
// (or $MAKEFUN_OUTPUT_DIR when set). No network, deterministic:
// the same bytes are written on every run.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const src = new URL("./entry.png", import.meta.url);
copyFileSync(src, join(outDir, "entry.png"));

// Gate limits (the kit's gate refuses the image, not this program):
// at most 1 MiB and 1024x1024. Report the size so a local run shows it.
const bytes = statSync(src).size;
if (bytes > 1048576) console.error(`picture cap: entry.png is ${bytes} bytes (max 1048576)`);
else console.error(`wrote entry.png (${bytes} bytes)`);
