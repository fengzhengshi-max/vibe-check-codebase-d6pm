// vibe-check-codebase-d6pm: one line naming the vibe this codebase gives off.
// Writes it to /output/entry.txt.
// The codebase is this make.fun batch work: dozens of tiny one-liner repos,
// each holding a single sentence, all judged by the same model.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: a single funny, specific sentence about the codebase's vibe —
// the habit (one sentence per repo), the fortune-cookie naming, and the
// judge that reads them all and never laughs.
const LINE =
  "My codebase is thirty tiny repos, each holding a single sentence like a fortune cookie, all judged by the same model that never laughs.";

// The gate: 1 to 199 characters, a single line, nothing else.
const chars = [...LINE].length;
if (chars < 1 || chars > 199 || LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error(`Entry must be one line of 1-199 characters, got ${chars} characters`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${chars} characters to ${outDir}/entry.txt`);
