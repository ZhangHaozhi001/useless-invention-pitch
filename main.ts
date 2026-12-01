import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Meet ChillWire, the USB-powered ice cube tray: four hours to freeze a single cube, but the little LED tells you exactly how disappointed to be.";

// Gate check: the contest only accepts pitches of 1 to 200 characters,
// so reject anything outside that range before touching the filesystem.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error("entry must be a single line of 1 to 200 characters");
}

// Write the pitch exactly as defined above, with no trailing newline,
// so the entry file matches the submitted sentence character for character.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
