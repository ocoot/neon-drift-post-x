// NEON DRIFT entry runner.
//
// The whole job of this program is deliberately small: take the POST.json
// that lives beside this file (in the bot directory) and place an exact,
// byte-for-byte copy of it into the output directory, where the grader
// will read it back and follow the link to the X post it names.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Where the repository files live and where the copy has to land. Both
// come from the environment the grader sets; the defaults match the
// layout used when the entry is run by hand from a checkout.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

try {
  // Read the post file as raw bytes so nothing about it can change in
  // transit: no decoding, no re-encoding, no added trailing newline.
  const postBytes = readFileSync(sourcePath);

  // Make sure the destination folder exists before writing into it.
  mkdirSync(outputDir, { recursive: true });

  // Write the very same bytes out again at the destination.
  writeFileSync(targetPath, postBytes);

  // Read the copy back and compare it with the source, byte for byte.
  // The grader trusts this file with the entry's post address, so a
  // short or altered write must fail loudly instead of passing quietly.
  const writtenBytes = readFileSync(targetPath);
  if (!writtenBytes.equals(postBytes)) {
    throw new Error("the copy in the output directory differs from POST.json");
  }
} catch (error) {
  // Any failure (missing source, unwritable destination, ...) is fatal:
  // say what went wrong on stderr and leave with a non-zero status.
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`neon-drift: could not copy POST.json: ${detail}`);
  process.exit(1);
}
