import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  'You gave me "exceeds expectations" in March, a 1.8% raise in April, and your whole job by May — keep going and by June you\'ll be asking me for a raise.';

// The gate counts every character in entry.txt, so the line is written
// exactly as-is with no trailing newline tacked on.
if (line.length < 1 || line.length > 200) {
  throw new Error(`entry line must be 1-200 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Permissions are best-effort; the written file is what counts.
}
