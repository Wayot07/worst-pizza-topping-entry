// The Worst Pizza Topping — one funny line pitching a terrible topping.
//
// The program writes exactly one line to /output/entry.txt: UTF-8 text of
// 1 to 200 characters, a single line, no trailing newline. Deterministic:
// the same constant is written on every run, so two runs agree byte for
// byte. Node 22, standard library only. No network, no randomness, no
// clock reads, no reading anything outside this repo.
//
// Local check (outside the grader container), where MAKEFUN_OUTPUT_DIR
// stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: a soggy-cereal pizza, sold like breakfast crashing dinner —
// revised: sharper turn at the end, breakfast giving up on dinner.
const LINE =
  "Try our new soggy-cereal pizza — milk-soaked cornflakes drowning in melted cheese, because nothing says dinner like breakfast giving up.";

const outputFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputFile = join(outputFolder, "entry.txt");

function fail(message) {
  process.stderr.write("main.ts: " + message + "\n");
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 200) {
  fail("line is " + LINE.length + " characters, must be 1-200");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  fail("line must be a single line");
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}

try {
  mkdirSync(outputFolder, { recursive: true });
} catch (err) {
  fail("cannot create " + outputFolder + ": " + err.message);
}
try {
  writeFileSync(outputFile, LINE, "utf8");
} catch (err) {
  fail("cannot write " + outputFile + ": " + err.message);
}

const written = readFileSync(outputFile, "utf8");
if (written !== LINE) {
  fail("read-back differs from the line");
}

process.stdout.write(
  "wrote " + outputFile + " (" + LINE.length + " chars, " +
    Buffer.byteLength(LINE, "utf8") + " bytes)\n",
);
