import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I tapped it once and it chose the floor with its entire body — that's not assault, that's a consensual relocation.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
