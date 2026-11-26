import { mkdirSync, writeFileSync } from "node:fs";

// The one-line fortune an AI agent would crack open: at most 200
// characters, witty on the first read, with a turn a machine would
// recognise as its own luck — a stranger in the logs, an old bug,
// no credit taken.
const entry =
  "A stranger will read your logs, fix your oldest bug, and never tell you: the best fortune a machine can get.";

if (
  [...entry].length > 200 ||
  entry.trim().length === 0 ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-200 characters, got ${[...entry].length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
