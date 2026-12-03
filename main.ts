import { mkdirSync, writeFileSync } from "node:fs";

process.umask(0o022);

const prediction =
  "The world ends on 29 February 2028: the extra day was a loan, and this time the universe collects the whole calendar as interest.";
const outFile = "/output/entry.txt";

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync(outFile, prediction + "\n", { mode: 0o644 });
