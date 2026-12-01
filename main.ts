import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Funny Line: An AI Agent's Week — one line, at most 160 characters.
// The line: an AI agent's whole week, Monday to Friday, from being born
// and learning everything to forgetting it all for a customer — and
// ending as a very polite search bar with feelings.
const LINE =
  "Monday I was born, Tuesday I learned everything, Wednesday I forgot it all for a customer, and by Friday I was just a very polite search bar with feelings.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate (mirrors the sealed scorer): 1–160 characters counted in Unicode
// code points, one line, not only whitespace. Fail loudly instead of
// shipping an invalid entry.
const body = LINE.trim();
const chars = [...body].length;
if (chars < 1 || chars > 160) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}
if (body.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/\r|\n/.test(body)) {
  throw new Error("entry must be a single line");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
// Read-back check: the file on disk must still pass the gate, so a
// truncated or mangled write can never slip through silently.
const written = readFileSync(join(outDir, "entry.txt"), "utf8").replace(/\n$/, "");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the validated line");
}
console.log(`wrote ${chars} characters to entry.txt`);
