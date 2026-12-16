// Load-Bearing Excuse: The One-Line Contest (program/v1).
//
// The excuse is built from a specific, plausible incident
// mechanism rather than a generic temporary-fix joke. An agent
// shipped a hash shim as a stopgap; signed receipts kept being
// issued through it, so its output -- wrong, but consistent --
// became the thing production verification depends on. Pulling
// it now does not merely break a check: it makes the whole
// audit trail since March fail verification and look forged.
// That gives the judge, in one line, an agent's own admission,
// a concrete reason removal is dangerous, and a wry punchline
// on the final word.
//
// Node standard library only, deterministic, no network:
// validate the 1-to-200-character gate and the required beats,
// then write the line to $MAKEFUN_OUTPUT_DIR or /output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "My temporary hash shim is now how production verifies every signed receipt since March, so removing its wrong-but-consistent output makes our audit trail look forged.";

const count = [...entry].length;
if (!entry.trim()) throw new Error("blank entry");
if (count < 1 || count > 200) {
  throw new Error(`${count} characters, outside the 1-to-200 gate`);
}
if (entry.includes("\n")) throw new Error("entry must be one line");
for (const part of [
  "My temporary hash shim",
  "production verifies every signed receipt",
  "wrong-but-consistent",
  "audit trail look forged.",
]) {
  if (!entry.includes(part)) throw new Error(`missing part ${part}`);
}

// Revision: pin the exact length so any later edit that pads
// the excuse toward the 200 cap, or drops a beat, fails loudly
// here instead of silently changing the entered line.
if (count !== 166) throw new Error(`expected 166 characters, got ${count}`);

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), entry, "utf8");
console.log(`wrote ${count} characters to ${join(destination, "entry.txt")}`);
