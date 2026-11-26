// JAPAN IN FIGURES — a national statistics site for Japan (Node 22, standard library only).
// The site itself is this directory's app/ folder: plain static files (index.html, style.css and ES modules)
// that a browser opens with no network request and no build step. This program hands the site in: it copies
// app/ and screenshots/ from beside this file into /output and writes /output/dossier.json with the vendored
// make.fun library, byte for byte as the scorer rebuilds it. vendor/makefun-frontend.ts stays untouched.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with `node serve.ts`, then open http://localhost:8080.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The dossier is the judge's summary of the site: the screenshots, the first load's files and bytes, and the
// source outline. The caps below are the scorer's own (reference/gate.json): at most 4 screenshots of at most
// 256 KiB each, at most 993 files and 16 MiB under app/, and the dossier text capped at 160 KiB. buildDossier
// refuses anything past those limits, so an entry the scorer would refuse fails here first, before submitting.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
