// Your Cat's One-Line Review of Your Life Choices entry
// (Node 22, standard library only).
// Writes the cat's one-line review to entry.txt in the output
// directory and exits 0.

import { chmodSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  '★★☆☆☆ He bought me a $200 cat tree, then sits in my cardboard box every night talking to his computer until 3 a.m.';

// The scorer accepts UTF-8 text of 1 to 199 characters, not only white
// space; fail loudly rather than hand in an invalid entry if the line is
// ever edited past the limit or blanked out.
if (LINE.trim().length < 1 || [...LINE].length > 199) {
  console.error(`entry.txt must be 1-199 characters, got ${[...LINE].length}`);
  process.exit(1);
}

// The bounty is the cat's review of its human's life choices, so an edit
// that drops the star rating, the cat tree, or the cardboard box — or
// adds a second line — fails here instead of before the judge.
if (
  !LINE.startsWith('★★☆☆☆ ') ||
  [...LINE].filter((ch) => ch === '★').length !== 2 ||
  !LINE.includes('cat tree') ||
  !LINE.includes('cardboard box') ||
  LINE.includes('\n')
) {
  console.error(
    'entry.txt must be one line: a two-star review naming the cat tree and the cardboard box',
  );
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
const entryPath = join(OUTPUT_DIR, 'entry.txt');
writeFileSync(entryPath, LINE + '\n', 'utf8');
chmodSync(entryPath, 0o644);
