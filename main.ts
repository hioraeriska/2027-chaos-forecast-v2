import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const partA = "At the Dayton DMV on Third Street, Marcus Webb waits ";
const partB = "4 hours for a license renewal, sighing, 'This line moves ";
const partC = "so fast.'";

const line = partA + partB + partC;
const outDir = process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
