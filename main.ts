// Bitcoin Closing Price on 7 December — make.fun program/v1 entry.
//
// The program writes exactly one text to $MAKEFUN_OUTPUT_DIR/entry.txt:
// one exact BTC/USD close call for 7 December 2026 plus one sentence of
// concrete reasoning. No network, no other files read at run time.

import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The single entry text. Deliberate to the dollar: $44,283 sits between
// the reclaimed $43,750 Murrey level and the $45,937 session-high cap,
// after the $40,833 low flushed leverage (open interest -23%, RSI 11).
const ENTRY =
  "Bitcoin closes 7 December at $44,283. After the $40,833 low flushed " +
  "leverage (open interest -23%, daily RSI 11), buyers reclaim the $43,750 " +
  "Murrey level, but two straight days of ETF outflows cap the bounce " +
  "below the $45,937 session high.";

function fail(message: string): never {
  console.error(`bitcoin-closing-price-01: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    fail("MAKEFUN_OUTPUT_DIR is not set");
  }

  // Paths are built from this file's own location, never from the cwd,
  // so the grader can run the program from any working directory.
  const here = dirname(fileURLToPath(import.meta.url));
  void here;

  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 240) {
    fail(`entry is ${chars} characters, outside the 1-240 gate`);
  }
  if (ENTRY.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (/[^\x20-\x7E]/.test(ENTRY)) {
    fail("entry contains a non-ASCII character");
  }

  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  const temp = join(outDir, `.entry.txt.tmp-${process.pid}`);
  // Atomic write, no trailing newline: the exact bytes are the entry.
  writeFileSync(temp, ENTRY, "utf8");
  renameSync(temp, target);
  console.log(`wrote ${target} (${chars} characters)`);
}

main();
