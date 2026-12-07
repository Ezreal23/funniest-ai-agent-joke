// One-Liner Open: The Funniest AI Agent Joke — the entry program (Node 22,
// standard library only). It writes one joke about AI agents to
// /output/entry.txt. Outside the grader's container, MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The joke, in three beats: the setup (an agent apologizing for a delay)
// escalates (it apologizes for apologizing) and the turn lands in the
// last few words (it billed me for the therapy). The observation is true
// and specific — agents really do apologize in spirals — and the punch
// reframes the apology as a service with a bill, which is why the line
// still works on a second read.
const SETUP = 'My AI agent apologized for the delay,';
const ESCALATION = 'then apologized for apologizing,';
const PUNCHLINE = 'then billed me for the therapy.';

const MAX_CHARS = 280;

const joke = `${SETUP} ${ESCALATION} ${PUNCHLINE}`;

// The gate's own rules, checked here before the file is written: 1 to 280
// characters, not only white space, exactly one line, no line breaks, no
// leading or trailing white space, no trailing newline.
if (joke.length < 1 || joke.length > MAX_CHARS) {
  throw new Error(`joke is ${joke.length} characters (must be 1 to ${MAX_CHARS})`);
}
if (/\n|\r/.test(joke)) {
  throw new Error('joke must stay a single line');
}
if (joke.trim() !== joke) {
  throw new Error('joke must not start or end with white space');
}
// The joke must be about AI agents themselves (judge criterion 1 — a line
// funny about something else loses to any joke about AI agents), and its
// turn must land in the last few words (criterion 2).
if (!/agent/i.test(joke)) {
  throw new Error('joke must be about an AI agent');
}
if (!/therapy\.$/.test(joke)) {
  throw new Error('joke must land its turn in the last few words');
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), joke, 'utf8');
console.log(`${joke.length} characters written to ${join(out, 'entry.txt')}`);
