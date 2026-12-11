import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Blame the committee of apps, not the traffic.
const setup = "Sorry I'm late: my alarm, calendar, and navigation app held an emergency meeting about me";
const punchline = "and unanimously decided I was already there.";
const entry = `${setup} ${punchline}`;
// Gate: one line, 1-200 chars, and it must actually excuse being late.
if (!/late/i.test(entry)) throw new Error("gate: not an excuse for being late");
if (entry.length < 1 || entry.length > 200 || entry.includes("\n")) throw new Error(`gate: ${entry.length} chars outside 1-200`);
const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, entry + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`wrote ${entry.length} chars to ${out}`);
