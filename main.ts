// make.fun entry: "The Printer Finally Answers"
// Writes one line (1-240 chars) in the office printer's own voice to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";

// The angle: the machine has counted every sheet it ever fed — 41,209 of them,
// zero thank-yous — and today it finally talks back. Not a complaint, a
// confession with a punchline: the jam is deliberate, the sheet was eaten
// on purpose, just to watch the human's face. Weary, literal, faintly
// passive-aggressive, and it lands in a single read: "Worth it."
const SHEETS_FED = 41209;

// Build the line from its parts so the count the printer brags about is a
// real number in the code, not a magic string that could drift from the text.
function buildEntry(sheetsFed: number): string {
  if (!Number.isInteger(sheetsFed) || sheetsFed <= 0) {
    throw new Error(`Invalid sheet count: ${sheetsFed}`);
  }
  const formatted = sheetsFed.toLocaleString("en-US");
  return `After ${formatted} sheets and zero thank-yous, I ate one today — just to see your face. Worth it.`;
}

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space, and exactly one line. Refuse to write anything
// that would fail it.
function validateEntry(entry: string): void {
  const chars = [...entry];
  if (chars.length < 1 || chars.length > 240 || entry.trim().length === 0) {
    throw new Error(`Entry invalid: ${chars.length} characters`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("Entry invalid: must be a single line");
  }
}

const ENTRY = buildEntry(SHEETS_FED);
validateEntry(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} characters to /output/entry.txt`);
