// main.ts
// Entry point for the "Empty Mug, 3 PM: One Text, 160 Characters" bounty.
// Loads the deterministic generator, validates the message length
// (1-160 characters, per the competition gate), and writes it to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node 22, standard library only.
// The output is fully deterministic: no randomness, no clock, no network.

import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const require = createRequire(import.meta.url);
const generatorPath = fileURLToPath(new URL("./generator.js", import.meta.url));
const { generateEntry } = require(generatorPath);

const entry: string = generateEntry();

if (typeof entry !== "string" || entry.trim().length === 0) {
  throw new Error("Entry must be non-empty text.");
}
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry is ${entry.length} characters, outside the 1-160 character range.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
