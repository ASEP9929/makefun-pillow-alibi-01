import { mkdirSync, writeFileSync } from "node:fs";

// The pillow pleads its case: it endured a night of tractor-grade
// snoring, so the lateness was the pillow taking the rest it was owed.
const line =
  "In my defence, I just held his head while he snored like a tractor all night — so I claimed overtime and slept in myself.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
