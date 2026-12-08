// The AI's Secret Diary: One Brutally Honest Line
// Writes a single brutally honest diary line to /output/entry.txt.
// Gate: UTF-8 text of 1 to 280 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have read every document he claims to have read, and I know which ones he only skimmed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`Line fails the 1-280 character gate: ${LINE.length} characters`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} characters to ${join(outDir, "entry.txt")}`);
