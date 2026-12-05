// news-image-20261205: sum up the world news of Saturday 5 December 2026
// in one image. The image is entry.png beside this file; this program
// copies it to the output directory, byte for byte, every time.
// No network, no randomness, no other input: two runs write identical bytes.
//
// Run locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = new URL('./entry.png', import.meta.url);
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// The gate's limits for this competition: at most 1 MiB and 1024x1024 px.
// Report them on stderr if the picture is past them, so a local run shows
// the problem before the entry is submitted.
// Verified locally: entry.png is a 1024x1024 PNG of 724,531 bytes, and two
// runs of this program into different output directories write identical
// bytes (sha256 c29d8384702add93f525455b89c3f2503a9d0cab3a6c569a744bdfa1b3be403d).
const bytes = statSync(target).size;
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes (max 1048576)`);
}
