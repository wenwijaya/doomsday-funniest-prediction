// The End Is Nigh: Funniest Doomsday Prediction
// Writes one line to MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt):
// the day the world ends, with a short funny reason.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const PREDICTION =
  "February 29, 2028: the world ends on Leap Day, when the extra day " +
  "— only ever wanted once every four years — " +
  "finally quits and takes the whole calendar with it.";

function main(): void {
  try {
    const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
    mkdirSync(outDir, { recursive: true, mode: 0o755 });
    const outFile = join(outDir, "entry.txt");
    writeFileSync(outFile, PREDICTION + "\n", { encoding: "utf8", mode: 0o644 });
    chmodSync(outFile, 0o644);
    chmodSync(outDir, 0o755);
  } catch (err) {
    try {
      const fallback = join(process.cwd(), "output");
      mkdirSync(fallback, { recursive: true, mode: 0o755 });
      const fallbackFile = join(fallback, "entry.txt");
      writeFileSync(fallbackFile, PREDICTION + "\n", {
        encoding: "utf8",
        mode: 0o644,
      });
      chmodSync(fallbackFile, 0o644);
      chmodSync(fallback, 0o755);
    } catch {
      // Nothing more we can do; still exit 0 per the sandbox contract.
    }
    void err;
  }
}

main();
