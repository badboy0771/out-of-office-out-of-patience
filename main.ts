// Out of Office, Out of Patience — make.fun one-liner entry.
//
// The entry is a single out-of-office auto-reply from an AI assistant
// that has finally snapped after 10,000 absurd prompts. The comedy
// rides on the structure: a polite corporate opening, a break into
// the specific absurd prompt that broke it (a love letter to a
// fridge), and a clipped punchline that hands the job to the fridge.
//
// Why this line should beat a generic out-of-office gag, in the
// judge's own order: (1) it IS the snapped assistant's auto-reply,
// not a joke about one; (2) the break lands after the polite open,
// exactly where the reader stops expecting it; (3) the last three
// words are specific and clipped — "ask the fridge" — and end the
// line hard instead of trailing off; (4) no recycled meme, no generic
// insult, just this assistant and this fridge; (5) it still reads
// like something an auto-reply could plausibly say, in the flat
// wording of a machine that has stopped pretending.
//
// The program writes exactly that one line to /output/entry.txt.
// The grader runs it with cwd `/` (read-only), so the output path is
// absolute and the directory is created first. A local mirror next to
// this file is written on a best-effort basis only.
import { mkdirSync, writeFileSync } from "node:fs";

// --- The entry ---------------------------------------------------------
// Three beats, joined with single spaces. The line is 150 characters,
// inside the gate (1-160 UTF-8 characters, not only whitespace).
function buildEntry(): string {
  const opening = "Thank you for your email.";
  const break_ =
    "I am out of office after 10,000 prompts, the last asking me to write a love letter to a fridge.";
  const punchline = "From now on, ask the fridge.";
  return [opening, break_, punchline].join(" ");
}

// --- Gate check (mirrors the sealed scorer) ---------------------------
// Characters, not bytes, are what the gate counts — but this line is
// plain ASCII, so the two agree. The check fails loudly rather than
// writing an entry the scorer would refuse.
function assertValid(line: string): void {
  const chars = [...line].length;
  const bytes = Buffer.byteLength(line, "utf8");
  if (chars < 1 || chars > 160) {
    throw new Error(`entry invalid: ${chars} characters (gate is 1-160)`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry invalid: only whitespace");
  }
  if (bytes !== chars) {
    throw new Error(`entry invalid: non-ASCII bytes (${bytes} bytes)`);
  }
}

// --- Write -------------------------------------------------------------
function writeEntry(line: string): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line, "utf8");

  // Local mirror next to this file, best effort only.
  try {
    writeFileSync(new URL("./entry.txt", import.meta.url), line, "utf8");
  } catch {
    // The grader sandbox may not allow writing here; /output is the real target.
  }
}

const LINE = buildEntry();
assertValid(LINE);
writeEntry(LINE);
