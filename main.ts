// Hearth & Ledger — the hand-in program (Node 22, standard library only).
//
// It takes the site in app/ and the screenshots in screenshots/ and
// hands them to the grader: both folders are copied to /output, and
// /output/dossier.json is written with the kit's vendored library, so
// the judge reads the screenshots and the site's own source.
//
// Run locally as:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader, /output is the writable directory and /bot is this
// repository, read-only. The program writes the same bytes every run:
// it copies files and builds the dossier, nothing more.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function handIn() {
  mkdirSync(outputDir, { recursive: true });

  // The site itself, plain static files under app/.
  cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

  // The screenshots, 3 or 4 real renders of the site.
  const shotsDir = join(outputDir, 'screenshots');
  mkdirSync(shotsDir, { recursive: true });
  if (existsSync(join(repoRoot, 'screenshots'))) {
    cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
  }

  // The dossier the judge reads, byte for byte what the library writes.
  // Caps match the gate: at most 4 screenshots of 256 KiB, app/ at most
  // 993 files and 16 MiB, and the dossier text at most 160 KiB.
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
}

handIn();
