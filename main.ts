// One Sentence to Grow AgentQuest — make.fun entry.
//
// Writes one growth idea — a single sentence — to /output/entry.txt.
// The sentence proposes a concrete, buildable change to AgentQuest's badge
// and check-in loop: a streak badge that rewards seven consecutive daily
// check-ins, with a live countdown on the profile so every check-in visibly
// moves the user toward a mint they lose by skipping a day.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint a 'Seven-Day Streak' badge after seven consecutive daily check-ins and show a live countdown on the profile, so each check-in visibly moves the user closer to a badge that disappears if a day is skipped.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`wrote ${SENTENCE.length} chars to ${join(outDir, "entry.txt")}`);
