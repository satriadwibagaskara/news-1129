// Renders art/poster.html to entry.png (1024x1024) with a local headless Chrome, then
// prints the PNG's size. Run once by hand when the poster changes: node art/render.mjs
// The entry itself (main.ts) only copies entry.png, since the grader has no browser.
import { execFileSync } from 'node:child_process';
import { existsSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const out = join(root, 'entry.png');

const candidates = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) throw new Error('no Chrome or Edge found; set CHROME to its path');

execFileSync(chrome, [
  '--headless=new',
  '--disable-gpu',
  '--hide-scrollbars',
  '--force-device-scale-factor=1',
  '--window-size=1024,1024',
  `--screenshot=${out}`,
  '--virtual-time-budget=2000',
  pathToFileURL(join(here, process.argv[2] ?? 'day.html')).href,
], { stdio: 'inherit' });

console.log(`entry.png: ${statSync(out).size} bytes`);
