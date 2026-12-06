// The End Is Nigh — make.fun entry (funniest doomsday prediction, one line)
// One line: a date that cannot exist, and the reason it ends us anyway.
// The day and the joke are the same idea: out of days, out of patience.
// Gate: /output/entry.txt, UTF-8, 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "December 32nd — the calendar, out of days and out of patience, takes the whole year down with it.";

if (line.length < 1 || line.length > 200 || !line.trim()) {
  throw new Error("entry must be 1-200 non-blank characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
