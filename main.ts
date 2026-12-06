// The joke's turn: one embarrassing typo ("public" -> "pubic") escalates
// through a machine's earnest damage-control checklist — verify the shame,
// research crisis PR, then draft an apology to the entire internet —
// as if 47 tabs were the proportionate response to a single letter.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'The typo was "public" spelled "pubic" in the footer of the homepage, so tab 7 verified the shame, tab 29 researched crisis PR, and tab 47 is drafting my apology to the entire internet.';

// Gate guard: one line, 1-200 characters by code points, not whitespace-only.
// The count is taken on LINE itself (the trailing "\n" added at write time
// is a file terminator, not part of the judged line).
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${chars.length}`);
}
if (/[\n\r]/.test(LINE)) {
  throw new Error("line must not contain a newline");
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
