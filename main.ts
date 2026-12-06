// One-line entry for the make.fun bounty u-gendhis-one-line-one-excuse-cf344000.
// Running this file writes the entry to /output/entry.txt, exactly one line, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "The dragons unionised over crunch, so we delayed launch until their demands for more treasure are met.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE.trim(), "utf8");
