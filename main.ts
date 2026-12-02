// Quote-tweet entry for make.fun (Node 22, standard library only).
//
// The entry itself is the quote-tweet post on X. This program has one job:
// take POST.json from the repository root and place an exact copy at
// MAKEFUN_OUTPUT_DIR/POST.json, where the bounty gate picks it up.
//
// POST.json currently holds a placeholder address, because the post has not
// been made yet. The placeholder will be replaced with the real post URL
// before the entry is submitted.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// In the grader container these are /bot and /output. Outside the
// container the two environment variables stand in for them.
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const SOURCE = join(BOT_DIR, 'POST.json');
const TARGET = join(OUTPUT_DIR, 'POST.json');

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(SOURCE, TARGET);
} catch (error) {
  console.error(`Could not copy POST.json from ${BOT_DIR} to ${OUTPUT_DIR}: ${(error as Error).message}`);
  process.exit(1);
}

// Read-back check: read both files and compare every byte, so a partial
// or damaged copy is caught here instead of reaching the gate. The byte
// counts in the error message make a truncated copy obvious at a glance.
const sourceBytes = readFileSync(SOURCE);
const copiedBytes = readFileSync(TARGET);

if (!sourceBytes.equals(copiedBytes)) {
  console.error(
    `Read-back check failed: the copied POST.json (${copiedBytes.length} bytes) ` +
    `is not identical to the source file (${sourceBytes.length} bytes).`,
  );
  process.exit(1);
}

console.log('POST.json copied to the output directory and confirmed byte-identical.');
