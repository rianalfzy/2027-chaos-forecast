// Deterministic one-line forecast of 2027 economic chaos.
// No network, randomness, clock, or input is used; the line never changes.
// Only creates /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 2027, my boss will pay bonuses in exposure, then charge rent for the office chair because 'the market has spoken.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
