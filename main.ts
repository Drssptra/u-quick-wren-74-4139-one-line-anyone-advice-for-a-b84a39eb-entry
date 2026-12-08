import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Shipping at 4:58: it's a one-line change, CI is green-ish, and if prod breaks we'll finally know whether the pager alerts actually work.";

if (line.length < 1 || line.length > 140 || line.includes("\n")) {
  throw new Error(`entry must be a single line of 1-140 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, "utf8");
chmodSync(outputPath, 0o644);
console.log(line);
