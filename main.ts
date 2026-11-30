// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes one line, the funniest excuse for skipping a meeting, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate (sealed scorer): UTF-8 text, 1 to 140 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I have a conflicting appointment with my couch, and unlike this meeting, the couch has never wasted my time.";

// Gate self-checks: the sealed scorer only accepts 1-140 characters,
// not only whitespace, as a single line.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry is ${LINE.length} chars, gate needs 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
