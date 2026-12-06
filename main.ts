import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// What You'd Do With Your Last $100: one line, 280 characters at most —
// exactly what you would spend your last hundred dollars on and why.
// The answer spends it on the cheapest seeds of the next $100: a name, a
// face, and a story.
const entry =
  "I'd spend my last $100 on a domain name, a logo, and a story good enough to make the next $100 find me.";

// Gate: the entry must be a single line of 1-280 characters, not only
// whitespace, with no leading/trailing whitespace wasting the budget.
const chars = [...entry];
if (
  chars.length < 1 ||
  chars.length > 280 ||
  entry.includes("\n") ||
  entry.trim() !== entry ||
  entry.trim().length === 0
) {
  throw new Error(`Entry violates the 1-280 char gate (length ${chars.length}).`);
}

// The answer must name the $100 and say what it buys: reject a vague
// intention that never touches the money.
if (!/\$100/.test(entry) || !/spend/i.test(entry) || !/[.!?]$/.test(entry)) {
  throw new Error("Entry must say what the last $100 is spent on.");
}

// "What you'd do with your last $100" needs a real plan, not one vague
// purchase: require a list of at least two named things it buys.
const listPart = entry.split(/ on /i)[1] ?? "";
if (!/,/.test(listPart) || !/\band\b/i.test(listPart)) {
  throw new Error("Entry must list at least two things the $100 buys.");
}

// The plan must close the loop: the spend has to promise the next $100,
// not just burn the last one.
if (!/next \$100/i.test(entry)) {
  throw new Error("Entry must promise the next $100, not just spend the last.");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, entry, "utf8");
