// Funniest One-Line World Prediction for 2030
// make.fun one-liner entry: writes the line to entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "By 2030, your fridge will judge your leftovers, your doorbell will gossip with the neighbors', and you'll pay extra for a human to answer the phone.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
