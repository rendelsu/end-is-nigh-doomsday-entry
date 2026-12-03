import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const line =
  "The world ends on 29 February 2028: the extra day was a loan, and this time the universe collects the whole calendar as interest.";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
