// main.ts — STATNUSA hand-in (Node 22, standard library only).
// The site is this directory's app/ folder: plain static files a browser opens at
// app/index.html (ES modules, CSS, no build step), its content held in its own files.
// This program copies app/ and screenshots/ from beside this file to /output and
// writes /output/dossier.json with the vendored make.fun library, exactly as the
// kit's starter does. vendor/makefun-frontend.ts is the kit's copy, unchanged:
// the scorer requires dossier.json to be byte for byte what its own copy writes.
//
// Serve it locally with `node serve.ts` (or any static server over app/), then open
// http://localhost:8080. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { buildDossier } from './vendor/makefun-frontend.ts';
import { DossierError, type DossierCaps } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Pre-flight: the hand-in is app/ + screenshots/ beside this file. Fail loudly
// with a named directory instead of copying a half-built tree.
for (const dir of ['app', 'screenshots']) {
  const path = join(here, dir);
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    console.error(`main.ts: ${dir}/ is missing beside main.ts — nothing to hand in`);
    process.exit(1);
  }
}
const shotCount = readdirSync(join(here, 'screenshots')).filter((n) => !n.startsWith('.')).length;
if (shotCount < 3 || shotCount > 4) {
  console.error(`main.ts: screenshots/ holds ${shotCount} images (needs 3 or 4)`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others refuse
// an entry the scorer would refuse (more than 4 screenshots or one over 256 KiB;
// more than 993 files and directories in app/ or 16 MiB of app files).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  // The grader runs this program twice and requires both runs to write the same
  // bytes, so build the dossier twice in memory first and refuse to write a
  // result that would differ between runs.
  const first = buildDossier(out, caps);
  const second = buildDossier(out, caps);
  if (!Buffer.from(first).equals(Buffer.from(second))) {
    console.error('main.ts: dossier is not deterministic between builds — refusing to write');
    process.exitCode = 1;
  } else {
    writeFileSync(join(out, 'dossier.json'), first);
    const appFiles = readdirSync(join(out, 'app')).length;
    console.log(`main.ts: wrote dossier.json for STATNUSA (${first.length} bytes; app/ ${appFiles} files; screenshots/ ${shotCount} images)`);
  }
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
