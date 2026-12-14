import { mkdirSync, writeFileSync } from "node:fs";

// One original excuse for being late, a single line within the 1-140
// character gate. The grader runs this on Node 22; it writes the excuse
// to /output/entry.txt.
const excuse =
  "Sorry I'm late — my cat sat on my keys like she pays rent, and I wasn't brave enough to evict her.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse, "utf8");
