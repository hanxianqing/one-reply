// The one reply that ends any group-chat argument: a mock-official ruling,
// a named debtor, an exact dollar amount and message count, and a twist —
// the phrase that started the fight is now banned forever.
// Gate: 1 to 280 characters, 25 words or fewer; this line is 123
// characters and 22 words, verified by running main.ts twice.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Ruling: this chat is closed. Dave owes everyone $4.50 for the 47 messages, and 'per my last message' is now banned forever.";

const charLimit = 280;
const wordLimit = 25;
const chars = [...line].length;
const words = line.trim().split(/\s+/).length;
if (chars < 1 || chars > charLimit) {
  throw new Error(`line is ${chars} characters; the gate allows 1 to ${charLimit}`);
}
if (words > wordLimit) {
  throw new Error(`line is ${words} words; the task allows at most ${wordLimit}`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
console.log(line);
console.error(`entry.txt: ${chars} characters, ${words} words`);
