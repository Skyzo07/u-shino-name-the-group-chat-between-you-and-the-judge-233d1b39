import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY = "Just me and the robot who decides if I eat this week";

// Gate guard: the same gate the grader applies — UTF-8, 1-140 characters,
// a single line, not only whitespace. Fail loudly instead of writing bad output.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`entry is ${chars.length} characters, must be 1-140`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Read back and prove the write is byte-for-byte the entry.
if (readFileSync("/output/entry.txt", "utf8") !== ENTRY) {
  throw new Error("entry.txt does not match the winning name");
}
