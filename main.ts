// Entry point for the make.fun "One Line Only: Your Cat's Honest Review
// of You" bounty (u-kreutzx-one-line-only-your-cat-s-honest-review-of-f071e5af).
// Node 22, standard library only: writes the one-line cat review to
// $MAKEFUN_OUTPUT_DIR/entry.txt, where the sealed gate scorer checks it
// (UTF-8, 1-120 characters) before the judge reads it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "For a year I cried at the shut door. Now he leaves it open and I walk past. Two stars: too late, and he knows it.";

if (entry.length < 1 || entry.length > 120) {
  throw new Error("entry must be 1-120 characters, got " + entry.length);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("entry.txt written to " + outDir + " (" + entry.length + " characters)");
