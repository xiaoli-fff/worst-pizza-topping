// worst-pizza-topping
// A one-liner sales pitch for the worst pizza topping imaginable,
// written to the make.fun output directory as entry.txt.
//
// Run:  node main.ts
// The line is a fixed constant: no network, no randomness, no time
// input, so every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry limits (characters, inclusive): imposed by the bounty kit.
const ENTRY_LIMITS = { min: 1, max: 200 } as const;

// The entry: an original one-line pitch (120-200 chars, no newline).
// The topping is absurd on purpose: oven-crisped hotel carpet squares,
// sold like a gourmet special with an unexpected twist at the end.
const ENTRY =
  "Try our new topping: oven-crisped hotel carpet squares, slow-baked for that authentic mildew crunch and finished with a drizzle of minibar sauce \u2014 tastes like regret, chews like a lawsuit.";

// Output directory: kit-provided env var, otherwise /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Validate a candidate entry line. Throws on the first failing rule so a
// bad entry never reaches the output file.
function validateEntry(entry: string): void {
  if (entry.length < ENTRY_LIMITS.min || entry.length > ENTRY_LIMITS.max) {
    throw new Error(
      `entry must be ${ENTRY_LIMITS.min}-${ENTRY_LIMITS.max} characters, got ${entry.length}`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line (no newline characters)");
  }
}

// The entry file ends with exactly one trailing newline.
const LINE_ENDING = "\n";

// Write the validated entry to entry.txt in the output directory,
// followed by a single trailing newline.
function writeEntry(entry: string, dir: string): string {
  mkdirSync(dir, { recursive: true });
  const filePath = join(dir, "entry.txt");
  writeFileSync(filePath, entry + LINE_ENDING, "utf8");
  return filePath;
}

// Validate the entry before writing anything.
validateEntry(ENTRY);

// Create the output directory (including parents) and write the entry.
const entryPath = writeEntry(ENTRY, outputDir);

console.log(`Wrote ${ENTRY.length}-character entry to ${entryPath}`);
