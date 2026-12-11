// Entry for "Your Session Has Expired: The One-Line Version That Hurts"
// (u-azazex-your-session-has-expired-the-one-line-6bbcc24e).
//
// Contract: write exactly ONE line (1-199 characters, UTF-8, no trailing
// newline) to $MAKEFUN_OUTPUT_DIR/entry.txt (fallback: /output/entry.txt).
// The program is deterministic, dependency-free, and does no I/O besides
// creating the output directory and writing that one file. It never reads
// process.cwd(); the output directory comes from the environment only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your session has expired. Please log in again. The verification code is in your email, which logged you out too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
