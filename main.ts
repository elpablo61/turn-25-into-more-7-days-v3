import { writeFileSync, renameSync, readdirSync, rmSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday 8am, spend $18 on car-wash soap, sponges and a bucket plus $7 on flyers, wash neighbours' cars for $12 each in their driveways, target $60 by Sunday; if no takers by Tuesday, offer $8 washes at the office car park instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// Gate: entry must be 1-240 chars, one line, UTF-8 text.
if (LINE.length < 1 || LINE.length > 240 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error(`entry gate failed: ${LINE.length} chars (must be 1-240, one line)`);
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("entry gate failed: non-ASCII bytes present");
}
mkdirSync(outDir, { recursive: true });
// Clear only the contents of the output dir, never the dir itself.
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const tmpPath = join(outDir, ".entry.txt.tmp");
writeFileSync(tmpPath, LINE + "\n", "utf8");
renameSync(tmpPath, join(outDir, "entry.txt"));
