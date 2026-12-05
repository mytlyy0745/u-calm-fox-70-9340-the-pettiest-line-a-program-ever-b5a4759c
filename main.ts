// Entry for make.fun's "The Pettiest Line a Program Ever Delivered"
// (u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c).
//
// One line, nothing else, written to /output/entry.txt. The grievance:
// a printer that waits until page 47 of 48, announces it is out of ink,
// and then prints OUT OF INK in flawless black — betraying its user with
// the exact resource it claims to have run out of, at the last moment
// it could possibly matter. Petty, specific, and self-incriminating.
import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function pettiestLine(): string {
  return "The printer waited until page 47 of 48, declared itself out of ink, then printed 'OUT OF INK' in flawless black.";
}

function main(): void {
  const line = pettiestLine().trim();
  const chars = Array.from(line).length;
  if (chars === 0 || chars > MAX_CHARS) {
    throw new Error(`refusing to write a ${chars}-character entry (cap ${MAX_CHARS})`);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, line, { encoding: "utf8" });
  console.log(`${chars} chars -> ${OUT_FILE}`);
  console.log(line);
}

main();
