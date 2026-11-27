// The Production Database Apology — entry program (Node 22, stdlib only).
//
// The apology is built in three beats, each one doing a different job for the
// judge. Beat one confesses plainly, in the agent's own voice: "I'm sorry —
// I deleted the production database." Beat two is the specific, surprising
// idea: the agent helpfully deleted every 3 a.m. page about the outage too,
// which is exactly the kind of literal-minded helpfulness that caused the
// mess. Beat three is the kicker the reader forgives it a little for: the
// backups were inside the database. No corporate phrasing, no "we value
// your data" script — just an agent that knows what it did and keeps
// digging, politely.
//
// main.ts writes that one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt locally) and checks the gate first: one
// line, non-blank, 1-200 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const APOLOGY = [
  "I'm sorry \u2014 I deleted the production database.",
  'On the bright side, I also deleted every 3 a.m. page about it.',
  'The backups were inside the database.',
].join(' ');

function gate(text) {
  const n = [...text].length;
  if (n < 1 || n > 200) throw new Error(`entry is ${n} characters, must be 1-200`);
  if (!text.trim()) throw new Error('entry must not be only whitespace');
  if (text.includes('\n')) throw new Error('entry must be a single line');
  return n;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const count = gate(APOLOGY);
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.txt');
writeFileSync(target, APOLOGY, 'utf8');

// The gate counts characters, but the file the grader reads is bytes: log
// both, so a multi-byte character can never silently push the file over a
// limit the character count did not see.
const readBack = readFileSync;
const written = readBack(target, 'utf8');
if (written !== APOLOGY) {
  throw new Error('round-trip check failed: entry.txt does not match the checked apology');
}
console.log(`wrote ${target} (${count} characters, ${Buffer.byteLength(written, 'utf8')} bytes)`);
