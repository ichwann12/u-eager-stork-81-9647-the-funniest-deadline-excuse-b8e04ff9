// The Funniest Deadline Excuse — make.fun entry (program/v1, Node 22, stdlib only).
//
// Writes one line of text — the funniest excuse a human gives for missing a
// deadline — to entry.txt inside the output directory. The output directory
// is taken from MAKEFUN_OUTPUT_DIR when set, else MAKEFUN_BOT_DIR, else a
// local "output" folder next to this script. Input paths are resolved
// relative to this script, never from the process working directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My toddler renamed the file 'poop' and I spent an hour looking for the real one.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  process.env.MAKEFUN_BOT_DIR ??
  join(scriptDir, "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
