// One Line, No Mercy: Roast Your Codebase — entry program.
//
// Writes a single roast line to /output/entry.txt: one sentence, 140
// characters, naming one specific flaw (auth documented only by a 2019
// whiteboard photo, with a hardcoded admin password behind the "magic").
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "The only docs for auth are a whiteboard photo from 2019 where one arrow says 'magic happens here' — the magic is a hardcoded admin password.";

// Gate verification (bounty rule: /output/entry.txt, UTF-8, 1-180 chars,
// not only whitespace). Fail loudly instead of writing a bad entry.
const line = ROAST.trim();
if (line.length === 0) {
  throw new Error("roast line is blank");
}
if (line.length > 180) {
  throw new Error(`roast line is ${line.length} chars, over the 180-char limit`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("roast line must be exactly one line");
}
if (!/[.!?]$/.test(line) || line.split(/[.!?]/).filter(Boolean).length !== 1) {
  throw new Error("roast line must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
