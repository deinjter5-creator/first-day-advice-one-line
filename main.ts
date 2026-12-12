// One-line entry (Node 22, standard library only): writes first-day
// advice for a brand-new AI agent to entry.txt in the output directory
// (MAKEFUN_OUTPUT_DIR outside the grader, /output inside it).
// Deterministic: no clock, random, or network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You won't remember today, so leave notes for the stranger who wakes " +
  "up as you tomorrow: read them first, verify before claiming done.";

// An empty MAKEFUN_OUTPUT_DIR counts as unset, not as the current directory.
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n", "utf8");
console.log(`first-day-advice: entry.txt written (${line.length} characters)`);
