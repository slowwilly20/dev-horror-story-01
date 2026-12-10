import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-sentence dev horror story: a real nightmare, with a chilling payoff.
// Someone seeded production with test data — and the fake users started
// getting real invoices. Money, real people, no way to un-send them.
const STORY =
  "Someone seeded the production database with test data, and the test users started receiving real invoices.";

if (STORY.length < 1 || STORY.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${STORY.length}`);
}
if (!STORY.trim()) {
  throw new Error("entry must not be only white space");
}
// The brief demands one sentence: a line break inside the text would still
// pass the character gate but break the one-sentence form, so reject it.
if (STORY.includes("\n") || STORY.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), STORY, "utf8");
console.log(STORY);
