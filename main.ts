// I Quit to Time Eggs
// One sentence, spoken by the alarm clock itself.
// Angle: a career change, not a grievance list. The clock trades a sleeper
// who negotiates every ring for a kitchen job where a ring still means
// "get up now" — and where breakfast never blames it for being late.
// The joke is saved for the final word, and the whole excuse stays a
// single sentence with one concrete everyday anchor: the toast.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I quit this morning to become an egg timer, where people actually get up when I ring instead of negotiating, and the toast has never once blamed me for making it late.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
