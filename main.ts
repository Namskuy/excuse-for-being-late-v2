// One Line: The Funniest Excuse for Being Late (v2).
// Writes exactly one line — the chosen excuse — to entry.txt.
// The line is a fixed, authored string: no network, no input files,
// no randomness, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry \u2014 I told Mr. Okafor I'd died to break my lease; he came at 8 with my $400 deposit, found me alive, and kept it for the resurrection.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
// The gate requires exactly one line, 1-200 chars, no trailing newline:
// writeFileSync writes the string as-is, so no newline is ever added.
// Never chmod the output directory: the grader owns it (uid 65534 runs
// this in a sandbox where /output is a mount we do not own).
function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
}
try {
  writeEntry(outDir);
} catch (err) {
  // One retry against the grader's default mount if the configured
  // directory was unusable; rethrow if that was already the target.
  if (outDir === "/output") throw err;
  writeEntry("/output");
}
