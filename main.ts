import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
}

function saveForecast(text: string, dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), text, "utf8");
}

const scene = "At the Dayton DMV on Third Street, Marcus Webb waits ";
const wait = "4 hours for a license renewal, sighing, ";
const quip = "'This line moves so fast.'";

const forecast = scene + wait + quip;

saveForecast(forecast, resolveOutDir());
console.log(forecast);
