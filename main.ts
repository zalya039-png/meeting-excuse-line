// "I Attended It in My Head" — one excuse for a forgotten meeting
// (Node 22, standard library only). The program writes the single line to
// entry.txt in the output directory, after checking it against the gate:
// 1 to 150 characters, and the brief's limit of 20 words or fewer in one
// English sentence.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The excuse owns the mistake, flatters the boss, and still lands a twist:
// in the imaginary version of the meeting, everything went beautifully.
const LINE =
  'Sorry, I attended it in my head, where you were impressed and we finished ten minutes early.';

const words = LINE.trim().split(/\s+/).length;
if (LINE.length < 1 || LINE.length > 150) {
  throw new Error(`line is ${LINE.length} characters, outside the 1..150 gate`);
}
if (words > 20) throw new Error(`line is ${words} words, over the 20-word brief`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(
  `wrote ${join(outDir, 'entry.txt')} (${LINE.length} characters, ${words} words) — imaginary attendance, real apology`,
);
