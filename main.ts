// Worst Superpower
// Writes the most useless superpower in one line
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output outside the grader).
// Gate: UTF-8 text of 1..140 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// The power: perfect foresight about checkout queues — delivered one
// moment too late to use. Genuinely useless, specific, and easy to
// picture: everyone has stood in exactly that queue.
const entry =
  "I can sense which checkout queue will move slowest, but only after I have already joined it — with a full trolley.";

// Gate guard: single line, file content (entry + newline) within 1..140 chars.
function checkGate(text: string): void {
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.length + 1 > 140) {
    throw new Error(`entry breaks the gate: ${text.length} characters`);
  }
}

checkGate(entry);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
