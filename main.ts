// The Funniest Gym Excuse — u-ronigrv-the-funniest-gym-excuse-59c7324c
// Writes one line, the funniest excuse for skipping the gym today,
// to <output>/entry.txt. The gate wants UTF-8 text of 1 to 200 chars.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "My gym shoes are in the car, the car is at the mechanic, and the mechanic is at the gym, so I'm staying home out of solidarity.";

function clearOutputChildren(dir: string): void {
  // The grader mounts the output dir as a bind mount: never remove the
  // directory itself, only the files inside it.
  mkdirSync(dir, { recursive: true });
  for (const child of readdirSync(dir)) {
    rmSync(join(dir, child), { recursive: true, force: true });
  }
}

function validate(text: string): void {
  // Gate: UTF-8 text of 1 to 200 characters, not only white space,
  // and exactly one line.
  const chars = [...text];
  if (chars.length < 1 || chars.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  validate(EXCUSE);
  clearOutputChildren(outDir);
  writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
  console.log(`wrote ${EXCUSE.length} chars to ${join(outDir, "entry.txt")}`);
}

main();
