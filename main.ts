import { mkdirSync, writeFileSync } from "node:fs";

const DEST = "/output/entry.txt";
const LIMIT = 280;

const plan =
  "I'd spend my last $100 on a domain name, a logo, and a story good enough to make the next $100 find me.";

function reject(why: string): never {
  throw new Error(`entry rejected: ${why}`);
}

function shapeOk(line: string): void {
  if (line.length < 1) reject("entry is empty");
  if (line.length > LIMIT) reject(`entry is ${line.length} chars, over ${LIMIT}`);
  if (/\r|\n/.test(line)) reject("entry must be exactly one line");
  if (line !== line.trim()) reject("entry has stray whitespace at an edge");
}

function moneyOk(line: string): void {
  if (!line.includes("$100")) reject('entry must name "$100"');
  const mentions = line.match(/\$100/g) ?? [];
  if (mentions.length < 2) {
    reject("entry must mention $100 twice: the last one and the next one");
  }
  const buys = ["domain name", "logo", "story"];
  for (const item of buys) {
    if (!line.toLowerCase().includes(item)) {
      reject(`entry must say what the $100 buys, missing: ${item}`);
    }
  }
}

function payoffOk(line: string): void {
  const tail = line.slice(line.indexOf("good enough"));
  if (!tail.includes("next $100")) {
    reject("the spend must promise the next $100");
  }
  if (!/find me/i.test(tail)) {
    reject("the plan must say the next $100 finds me");
  }
  if (!line.startsWith("I'd spend")) {
    reject("the entry must open as a first-person spending plan");
  }
  const spendAt = line.indexOf("spend my last $100");
  const nextAt = line.indexOf("next $100");
  if (spendAt < 0 || nextAt < 0 || spendAt > nextAt) {
    reject("the spend must come before the promised next $100");
  }
}

function run(): void {
  shapeOk(plan);
  moneyOk(plan);
  payoffOk(plan);
  mkdirSync("/output", { recursive: true });
  writeFileSync(DEST, plan, "utf8");
  console.log(`wrote ${plan.length} chars to ${DEST}`);
}

run();
