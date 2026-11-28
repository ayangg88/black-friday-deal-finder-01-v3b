// Budget Finder — a black-friday-deal-finder-01 entry (Node 22, standard library only).
//
// The entry itself is app/: plain static files that open at app/index.html —
// no build step, no network loads, the 32 checked deals live in app/data.js
// and the budget picker, basket totals and bundle totals all compute from
// that data in app/main.js. This program is only the hand-in step: it copies
// app/ and screenshots/ from next to this file into the output directory the
// grader provides (MAKEFUN_OUTPUT_DIR when set, /output otherwise) and writes
// output/dossier.json with the vendored make.fun library, which is the
// summary the judge reads — screenshots, first-load files and bytes, and the
// source outline. vendor/makefun-frontend.ts is the kit's copy, untouched:
// the scorer requires dossier.json to be byte for byte what its own copy of
// that library writes.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// To run the hand-in step by hand:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// The scorer's own caps (from reference/gate.json): text_max_bytes shapes the
// bytes; the rest refuse an entry the scorer would refuse — more than 4
// screenshots or one over 256 KiB; more than 993 files and directories in
// app/ or 16 MiB of app files (app/ counts beside /output's own 1000-entry
// cap, its screenshots/ and dossier.json).
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
console.log('wrote', join(outDir, 'dossier.json'));
