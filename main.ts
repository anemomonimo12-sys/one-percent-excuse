// The One Percent Excuse — entry program.
// Writes exactly one line: the excuse a laptop gives for dying at 1% battery.
// Deterministic: the same fixed string on every run. No randomness, no network,
// no time/date, no input. Node 22+ runs this TypeScript file as-is.
// The joke: the laptop frames its death as quiet quitting — it checked out
// long before the battery did, and 1% is just its last day on the job.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I've been quietly quitting since eighty percent — one percent is just my last day.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
