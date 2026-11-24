// One Sentence for a Traveler from 1800 — entry program.
//
// Writes one sentence to /output/entry.txt explaining the modern
// internet to someone from 1800, using only things they know: a road,
// a library, a post office, a letter, ink. The image is a road of
// lightning joining every library and post office on earth, and the
// turn is the letter arriving before its ink dries.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "A road of lightning joins every library and post office on earth, so a letter from London reaches Boston before its ink dries.";

if (!ENTRY.trim()) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`expected 1-200 characters, got ${ENTRY.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars): ${ENTRY}`);
