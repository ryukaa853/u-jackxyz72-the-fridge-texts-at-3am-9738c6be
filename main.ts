// The Fridge Texts at 3AM — entry program (Node 22, stdlib only).
//
// Re-scored post-open against 13 fresh alternatives; the winning line
// stays the fridge as accomplice-witness: it caught the owner eating
// shredded cheese straight from the bag at 3am, promises silence, then
// lands the appliance-specific twist — close the door, your secrets are
// getting warm. Specific, visual, dry, slightly needy — and tight
// enough to land without explaining itself.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "i saw u eat shredded cheese from the bag at 3am like a raccoon. i won't tell, but close my door \u2014 ur secrets are getting warm.";

// The sealed scorer only accepts 1-160 characters of non-whitespace
// text. Validate before writing so a bad line fails loudly here
// instead of silently scoring 0 in the grader.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
