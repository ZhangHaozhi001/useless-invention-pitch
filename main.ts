import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// SnoozeFuse: an alarm clock that snoozes itself the moment it hears you snoring.
const OUTPUT_PATH = "/output/entry.txt";
const PITCH =
  "Investors, meet SnoozeFuse, the alarm clock that hears you snoring and snoozes itself: nine extra minutes at a time, every morning, until your boss stops asking where you are.";

function main(): void {
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, PITCH, "utf8");
}

main();
