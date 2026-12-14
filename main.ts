// Legally Had to Stay
// One-line oversleeping excuse for the make.fun bounty
// "The Funniest Excuse You Overslept With".
//
// Oversleeping is usually a failure of willpower. This excuse upgrades
// it to a legal obligation: the bed has paperwork, the alarm has been
// served, and the sleeper is merely complying with the court.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse: string =
  "My bed filed a restraining order against my alarm, and legally I had to stay.";

// Gate guardrails, checked before anything is written: exactly one
// line, non-blank, inside the tight 120-character cap.
function assertGateReady(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if ([...text].length > 120) {
    throw new Error(`entry is ${[...text].length} characters; cap is 120`);
  }
}

function main(): void {
  assertGateReady(excuse);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, excuse, "utf8");
  chmodSync(entryPath, 0o644);
  console.log(excuse);
}

main();
