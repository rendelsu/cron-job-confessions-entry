import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

// One line, at most 140 characters: the apology demonstrates its own
// scheduling blunder — a monthly confession arriving as today's
// 1,440th copy, with the minute/month confusion as the punchline.
const line =
  "This apology was scheduled once a month; you're reading today's 1,440th copy, because I still can't tell a minute from a month.";

if (line.includes("\n") || line.length < 1 || line.length > 140) {
  throw new Error("entry line violates the one-line, 140-character gate");
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
