// A worn-out wallet reviews the person who keeps emptying it.
// The whole entry is one Yelp-style line, at most 199 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two stars, not one: the pat at the end is affectionate, if useless.
// The quoted "life-changing" is the owner's own 2:47 a.m. sales pitch,
// and the closing refusal is the wallet's only remaining bargaining chip.
const review: string =
  "★★☆☆☆ As his wallet: dragged out at 2:47 a.m. for a 'life-changing' gadget, " +
  "slowly eaten by a subscription unopened since spring, then patted empty " +
  "like that counts as a tip. Would not refill.";

function assertOneLine(text: string): void {
  if (text.includes("\n")) {
    throw new Error("the review must stay on one line");
  }
  const length = [...text].length;
  if (length < 1 || length > 199) {
    throw new Error(`the review is ${length} characters, outside 1..199`);
  }
}

function main(): void {
  assertOneLine(review);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), review, "utf8");
}

main();
