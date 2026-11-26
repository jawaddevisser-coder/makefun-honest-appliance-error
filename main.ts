import { mkdirSync, writeFileSync } from "node:fs";

// One-line entry: the funniest honest error message an appliance could show.
const LINE =
  "ERROR 404: Clean clothes not found. I have been spinning for 47 minutes and the sock situation has only gotten worse.";
const MAX_CHARS = 200;

const problems: string[] = [];
if (!LINE.trim()) problems.push("line is empty or whitespace only");
if (LINE.length > MAX_CHARS)
  problems.push(`line is ${LINE.length} chars, over the ${MAX_CHARS} limit`);
if (LINE.includes("\n")) problems.push("line must be a single line");
if (problems.length > 0) {
  for (const p of problems) console.error(`invalid entry: ${p}`);
  process.exit(1);
}

// Theme guard: the error must name the appliance's real fault.
const THEME_WORDS = ["error", "spinning", "sock", "clothes"];
if (!THEME_WORDS.some((w) => LINE.toLowerCase().includes(w))) {
  console.error("invalid entry: line does not name the appliance's fault");
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(LINE);
