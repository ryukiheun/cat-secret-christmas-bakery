// SPDX-License-Identifier: MIT
// Writes the bundled picture to /output/entry.png for the picture contest.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "picture.png");
const outputDir = process.env.OUTPUT_DIR ?? "/output";
const destination = join(outputDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`missing picture.png next to main.ts (looked in ${here})`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);
console.log(`wrote ${destination}`);
