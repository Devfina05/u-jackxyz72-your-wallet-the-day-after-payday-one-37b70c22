// Your Wallet the Day After Payday: One Honest Line
// Writes exactly one line, in the wallet's own voice, to /output/entry.txt.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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

function verify(): void {
  const chars = [...ENTRY_LINE].length;
  const checks: Array<[string, boolean]> = [
    ["line is 1-200 characters", chars >= 1 && chars <= 200],
    ["line is a single line", !ENTRY_LINE.includes("\n")],
    ["line is not only white space", ENTRY_LINE.trim().length > 0],
  ];
  writeEntry(OUTPUT_PATH);
  const written = readFileSync(OUTPUT_PATH, "utf8");
  checks.push(["output file holds exactly the line", written === ENTRY_LINE + "\n"]);
  let failed = false;
  for (const [name, ok] of checks) {
    console.log(`${ok ? "ok" : "FAIL"} - ${name}`);
    if (!ok) failed = true;
  }
  console.log(`entry: ${chars} characters, 1 line`);
  if (failed) process.exit(1);
}

if (process.argv.includes("--verify")) {
  verify();
} else {
  writeEntry(OUTPUT_PATH);
}
