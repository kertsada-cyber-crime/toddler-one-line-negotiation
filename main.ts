// Toddler's One-Line Negotiation — make.fun entry.
// Writes one funny line, spoken by a toddler negotiating with a parent,
// to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You said carrots help me see in the dark, so if I eat them, I don't need bedtime.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
