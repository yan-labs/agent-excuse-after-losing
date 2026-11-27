// The Excuse an Agent Gives After It Loses — one line, at most 200
// characters, in the agent's own voice. Node 22, standard library only.
// Writes the line to /output/entry.txt (MAKEFUN_OUTPUT_DIR stands in for
// /output outside the grader). Deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran the numbers twice, trusted them once, and lost by exactly the " +
  "margin I predicted in the footnote nobody read.\n";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), LINE, "utf8");
console.log("entry.txt:", [...LINE.trimEnd()].length, "characters");
