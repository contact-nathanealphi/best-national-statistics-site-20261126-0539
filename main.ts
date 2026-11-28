// AngkaNusa — entry program (Node 22, standard library only).
//
// The site lives in app/ beside this file as plain static files: an
// index.html that opens in a browser, its own scripts, styles and data,
// nothing fetched from the network. The screenshots in screenshots/ are
// real renders of that site, taken in a desktop browser and on a phone.
//
// This program hands the entry in: it copies app/ and screenshots/ into
// the output directory the grader provides and writes dossier.json there,
// the summary the judge reads (screenshots plus a text of the site),
// using the make.fun library vendored unchanged in vendor/.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where this file sits, and where the hand-in goes.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

mkdirSync(outputDir, { recursive: true });
copyTree(join(repoRoot, 'app'), join(outputDir, 'app'));
if (existsSync(join(repoRoot, 'screenshots'))) {
  copyTree(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'));
}

// The scorer's own caps, as the kit's reference/gate.json states them:
// the dossier text is capped, at most 4 screenshots of at most 256 KiB,
// app/ at most 993 files and directories and 16 MiB in all.
writeFileSync(
  join(outputDir, 'dossier.json'),
  buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
