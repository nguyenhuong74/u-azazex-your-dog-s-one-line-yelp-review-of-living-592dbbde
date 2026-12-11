// A dog's one-line Yelp review of living with its owner.
// Writes a single line (<=199 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★★★☆ He apologises to the robot vacuum every time it bumps the sofa, then blames me for the hair on his interview shirt. The sofa is mine now.";

// The gate requires 1–199 characters, a single line, not only whitespace.
if (review.length < 1 || review.length > 199) {
  throw new Error(`Review must be 1-199 characters, got ${review.length}`);
}
if (review.includes("\n") || review.trim().length === 0) {
  throw new Error("Review must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
