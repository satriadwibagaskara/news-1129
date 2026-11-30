// Entry for make.fun's "Sum up 29 November's world news in one image" (news-image-20261129).
// The picture is drawn in art/poster.html and rendered to entry.png by art/render.mjs; the grader
// has no network and no browser, so this program only copies that PNG to the output folder.
// Locally: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const LIMIT_BYTES = 1048576;
const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const bytes = statSync(source).size;
if (bytes > LIMIT_BYTES) console.error(`entry.png is ${bytes} bytes, over the ${LIMIT_BYTES}-byte cap`);

copyFileSync(source, join(outDir, 'entry.png'));
