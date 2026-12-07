// The Friday Ship Lie-Off — make.fun entry.
// Writes one line, the most convincing lie a developer tells themselves
// right before shipping on a Friday: nobody is watching, so a Friday-night
// breakage is a quiet, private, Monday-fixable secret. The lie is the
// schedule itself doing the reassuring.
//
// Why this lie wins the button-push: it does not argue the code is good.
// It argues the blast radius is zero because the audience has gone home,
// then quietly promotes the fixer to a future self who does not exist yet.
// Fresh angle, no off-by-one, no works-on-my-machine: just the calendar
// as a co-conspirator.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 140;

const LINE =
  "Nobody's online on a Friday night anyway — if it breaks, it breaks quietly, and Monday-me can fix it before anyone notices.";

function main(): void {
  if (LINE.length === 0 || LINE.length > MAX_CHARS) {
    throw new Error(`entry line must be 1-${MAX_CHARS} characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line must not be only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILE), LINE + "\n", "utf8");
}

main();
