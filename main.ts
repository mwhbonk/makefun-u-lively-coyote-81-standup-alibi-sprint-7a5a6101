// Standup Alibi Sprint — program/v1 entry (Node 22, standard library only).
// Writes one single-sentence excuse for missing the morning standup
// meeting to /output/entry.txt. The gate needs 1 to 180 characters;
// this line is written by hand in this chat, original text, no copying.
//
// Why this line: it is a real excuse for missing standup (locked out,
// laptop inside, so joining was impossible), the twist is unexpected
// (the wind locked the door, not a dead alarm or bad traffic), it lands
// in one breath with the payoff inside the sentence, and the detail is
// concrete enough to picture — 8:57, balcony, slippers, laptop inside.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const EXCUSE =
  'I missed standup because I stepped onto the balcony to let the dog out at 8:57 and the wind locked me out in my slippers with my laptop still inside.';

// Self-check the gate before writing: 1 to 180 characters, not only
// whitespace, one single sentence on one line. Fail loudly instead of
// ever writing an entry the gate would refuse.
if (
  EXCUSE.length < 1 ||
  EXCUSE.length > 180 ||
  EXCUSE.trim().length === 0 ||
  EXCUSE.includes('\n')
) {
  throw new Error(`entry fails the 1-180 char gate (${EXCUSE.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), EXCUSE, 'utf8');
