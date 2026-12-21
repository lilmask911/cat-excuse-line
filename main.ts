import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "I tapped it once and it chose the floor with its entire body";
const verdict = "that's not assault, that's a consensual relocation.";
const line = `${excuse} — ${verdict}`;

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line.trim()}\n`, "utf8");
