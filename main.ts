// A fridge has one job nobody talks about: witnessing.
// It hums through the night, keeps the milk honest, and watches
// its human shuffle in at 3am for a handful of shredded cheese
// straight from the bag. This program is the text it finally sends.
//
// The voice is an accomplice, not a snitch: it saw everything,
// it will keep the secret, and all it asks in return is that
// the door gets closed before the cold — and the alibi — escapes.
// Lowercase throughout, because nobody texts with capital letters
// at 3am, least of all an appliance keeping watch in the dark.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry lives in this one line. The raccoon simile does
// the visual comedy, the promise not to tell makes the fridge a
// co-conspirator, and the closing twist turns "close my door"
// into a warning that the secret itself is warming up.
const FRIDGE_TEXT =
  "i saw u eat shredded cheese from the bag at 3am like a raccoon. i won't tell, but close my door — ur secrets are getting warm.";

// The bounty gate wants exactly one short line: between 1 and 160
// characters, no line breaks, and not just whitespace. Check all
// of that here so a bad edit fails loudly instead of shipping.
function checkTheText(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 160) {
    throw new Error(`fridge text must be 1-160 chars, got ${length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("fridge text must stay on a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("fridge text must not be blank");
  }
}

// Where the text lands: MAKEFUN_OUTPUT_DIR when the runner sets
// it, otherwise the conventional /output directory.
function outputDirectory(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function main(): void {
  checkTheText(FRIDGE_TEXT);
  const dir = outputDirectory();
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the file is the text, nothing else.
  writeFileSync(join(dir, "entry.txt"), FRIDGE_TEXT, "utf8");
}

main();
