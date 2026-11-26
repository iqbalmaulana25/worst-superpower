// Worst Superpower
// Writes the most useless superpower in one line
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output outside the grader).
// Gate: UTF-8 text of 1..140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I can sense which checkout queue will move slowest, but only after I have already joined it.";

// Gate guard: single line, file content (entry + newline) within 1..140 chars.
if (entry.includes("\n") || entry.trim().length === 0 || entry.length + 1 > 140) {
  throw new Error(`entry breaks the gate: ${entry.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
