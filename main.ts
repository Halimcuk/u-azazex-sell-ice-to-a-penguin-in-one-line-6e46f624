// Sell Ice to a Penguin in One Line — main.ts (Node 22, no dependencies).
// Writes exactly one pitch line (193 characters) to /output/entry.txt,
// deterministically, byte for byte on every run. No network, no randomness,
// no wall-clock decisions: the entry is one fixed string constant.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch: the penguin already lives on free ice, so the sale is not
// "cold" — it is flavour, service and status. Hand-chipped glacier ice
// that tastes of fresh mint, delivered on a silver tray, bought so the
// whole huddle watches the penguin waddle past in envy. One joke, one
// reason to buy, and penguin-specific detail (feet, huddle, waddle).
const ENTRY =
  "Skip the free ice under your feet, sir — this hand-chipped glacier ice tastes of fresh mint, arrives on a silver tray, and makes the huddle watch you waddle past wondering how you got so fancy.";

// The competition gate: entry.txt must hold 1 to 199 characters, a single
// line, and not be only whitespace. Count code points (not UTF-16 units)
// so the em dash counts as one character, exactly as the gate counts it.
const MAX_CHARS = 199;
const charCount = [...ENTRY].length;

if (
  charCount < 1 ||
  charCount > MAX_CHARS ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r")
) {
  throw new Error(
    `entry is ${charCount} characters, but the gate allows 1-${MAX_CHARS} non-blank single-line characters`,
  );
}

// The grader mounts /output as a volume, so never remove the directory
// itself (that fails with EBUSY). Create it if missing, then delete its
// contents one entry at a time.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
