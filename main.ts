// Entry for make.fun's "Sum up 29 November's world news in one image" (news-image-20261129).
// The picture is drawn in art/poster.html and rendered to entry.png by art/render.mjs; the grader
// has no network and no browser, so this program only copies that PNG to the output folder.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const LIMIT_BYTES = 1048576;
const LIMIT_SIDE = 1024;
const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Warn (never fail) when the picture is past the gate's limits, so a local run shows it first.
const png = readFileSync(source);
const isPng = png.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
if (!isPng) console.error('entry.png does not start with the PNG signature');
else {
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width > LIMIT_SIDE || height > LIMIT_SIDE) console.error(`entry.png is ${width}x${height}, over ${LIMIT_SIDE}x${LIMIT_SIDE}`);
}
if (png.length > LIMIT_BYTES) console.error(`entry.png is ${png.length} bytes, over the ${LIMIT_BYTES}-byte cap`);

copyFileSync(source, join(outDir, 'entry.png'));
