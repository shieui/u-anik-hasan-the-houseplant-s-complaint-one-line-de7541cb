// The Houseplant's Complaint, One Line — make.fun bounty entry.
// Writes a single text message from a thirsty houseplant to its owner
// after a week without water, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day seven: I've started licking condensation off the window. Tell the cactus I said nothing.";

// The gate: 1-140 characters, at most 20 words, one line, no set-up.
const words = LINE.trim().split(/\s+/);
if (LINE.length < 1 || LINE.length > 140 || words.length > 20 || LINE.includes("\n")) {
  console.error(
    `invalid line: ${LINE.length} chars, ${words.length} words`,
  );
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back and verify exactly what the judge will read.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  console.error("read-back mismatch");
  process.exit(1);
}
console.log(`wrote ${back.length} chars, ${words.length} words to ${outPath}`);
