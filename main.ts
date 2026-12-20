// Toddler's One-Line Negotiation — make.fun entry.
// Writes one funny line, spoken by a toddler negotiating with a parent,
// to /output/entry.txt. Deterministic: same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;

const LINE =
  "You said carrots help me see in the dark, so if I eat them, I don't need bedtime.";

// A one-line negotiation must stay one line and fit in a single breath.
function validate_line(line: string): void {
  if (line.length === 0) throw new Error("line must not be empty");
  if (line.length > MAX_CHARS) {
    throw new Error(`line is ${line.length} chars, over MAX_CHARS=${MAX_CHARS}`);
  }
  if (line.includes("\n")) throw new Error("line must not contain a newline");
}

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

function write_entry(line: string): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, line, "utf8");
}

validate_line(LINE);
write_entry(LINE);
