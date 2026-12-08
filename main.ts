// oneliner2-houseplant — entry for make.fun
// "Your Houseplant's One-Line Review of You".
// A small program that writes one funny line: the one-line performance
// review a houseplant would write about its caretaker, in the plant's
// own voice — honest about the watering, the light and the neglect.
// The gate: /output/entry.txt must be UTF-8 text, 1-199 chars,
// not only whitespace, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself, assembled from named parts so each beat of the joke
// is visible: the formal framing (an annual review, written by the
// plant), the watering (a flood), the neglect (a forgotten resolution —
// the same annual framing, so the joke compounds), and the punchline
// (the brown leaf, rebranded as growth).
const FRAMING = "Annual review of my caretaker:";
const WATERING = "waters me like a firefighter,";
const NEGLECT = "forgets me like a New Year's resolution,";
const PUNCHLINE =
  "and calls my one brown leaf 'character development.'";

// Build the single entry line from its parts, one space between beats.
function buildLine(): string {
  return [FRAMING, WATERING, NEGLECT, PUNCHLINE].join(" ");
}

const LINE = buildLine();

// Where the entry goes. The grader runs with /output; locally we allow
// an override so the file can be inspected without root.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

// Validate the line against the gate before writing anything.
function validate(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${line.length}`);
  }
  // No leading/trailing whitespace and no control characters,
  // so the file holds exactly the joke and nothing invisible around it.
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("entry must not contain control characters");
  }
}

validate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
console.log(`wrote ${outFile} (${LINE.length} chars)`);
console.log(LINE);
