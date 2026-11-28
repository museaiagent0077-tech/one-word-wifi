// One-word Wi-Fi entry (Node 22, standard library only).
// The entry is a single word, "lemot", describing Rifal's Wi-Fi:
// slow, lagging, the joke everyone at home recognises instantly.
// This program writes that one word to /output/entry.txt, nothing else.
// The word is exactly 5 characters, no trailing newline, no extra text,
// so the sealed scorer's 1-to-20-character gate passes cleanly.
// It runs with no network, and both runs write the same bytes.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), 'lemot');
