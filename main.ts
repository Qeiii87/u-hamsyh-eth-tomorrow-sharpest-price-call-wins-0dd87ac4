import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const entryUrl = new URL("./entry.txt", import.meta.url);
const entryText = readFileSync(entryUrl, "utf8");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entryText);
