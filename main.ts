import { mkdirSync, writeFileSync } from "node:fs";

// One line, under the 199-character limit — no trailing newline,
// so /output/entry.txt holds exactly the line and nothing else.
const line =
  "Comb, $5 — doubles as a back scratcher, a beard tamer, and a tiny rake for the three hairs still paying rent; order now, shine included.";

if (line.length > 199) {
  throw new Error(`line is ${line.length} chars, over the 199 limit`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`${line.length} chars: ${line}`);
