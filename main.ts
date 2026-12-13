// Your Wallet the Day After Payday: One Honest Line
// Writes exactly one line, in the wallet's own voice, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// The wallet, 24 hours after payday: rich at breakfast, emptied by rent,
// a family obligation, and one small treat that was not that small.
const ENTRY_LINE =
  "Yesterday I was rich; then rent ($950), your cousin's wedding envelope ($100) and a $23 bubble-tea 'treat' emptied me — I now hold one bus token and pure confidence.";

function writeEntry(path: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, ENTRY_LINE + "\n", "utf8");
}

writeEntry(OUTPUT_PATH);
