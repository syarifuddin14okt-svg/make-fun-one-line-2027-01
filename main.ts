// One Line, 2027 — entry program.
//
// Writes one bold sentence (<=200 chars) predicting Bitcoin/AI in 2027
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only; deterministic, no network.
//
// Draft reasoning: with BTC near $43,200 after a brutal crash week, a
// plain price target reads like every other entry. The sharper angle
// is who holds the coins in 2027: an autonomous agent running real
// money — and inheriting the oldest human trading flaw.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: the first draft ran past the 200-character gate and buried
// its twist under throat-clearing ("be trusted to", "for a while",
// "a huge chunk"). Cut to the checkable spine — $100M treasury, beats
// every human fund, loses 40% in one day — and let the final clause
// land the wit: the machine panic-sells its own signal.
const ENTRY =
  "In 2027 an AI agent will run a $100M Bitcoin treasury, beat every human fund, then lose 40% in one day panic-selling its own signal.";

// The bounty gate: entry.txt must be UTF-8 text of 1-200 characters,
// not only white space, and a single sentence. Fail loudly instead of
// shipping an invalid entry.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 200 || !ENTRY.trim()) {
  throw new Error(
    `entry is ${chars} characters; gate requires 1-200 non-blank characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`wrote ${chars} chars to ${outPath}`);
