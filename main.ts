// Convince the AI Judge to Visit Your House: A Letter in One Image.
// The entry is a single 1024x1024 PNG, drawn by draw.py: a letter on
// warm cream paper inviting the AI judge over, with the Wi-Fi password
// on the fridge, a cat interview, and the best thinking seat in the
// house. This program's only job is to place that image where the
// sealed scorer reads it, and to refuse to run if the image is missing
// or the wrong size, so a broken entry never ships silently.
// The size check is the whole point: the gate requires exactly
// 1024x1024 pixels and at most 1 MiB, so a truncated PNG would score
// zero — this fails loudly instead of shipping a broken entry.
// OUT_DIR honours MAKEFUN_OUTPUT_DIR so the same program runs both
// locally (for a test run) and in the grader's sandbox (/output).
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_FILE = "entry.png";
const EXPECTED_BYTES = 90780;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Resolve the image next to this script, wherever the grader runs it.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, ENTRY_FILE);

// Fail loudly on a missing or truncated image; the gate reads the bytes.
const info = statSync(source);
if (!info.isFile() || info.size !== EXPECTED_BYTES) {
  throw new Error(
    `entry image ${ENTRY_FILE} is ${info.size} bytes, expected ${EXPECTED_BYTES}`,
  );
}

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(source, join(OUT_DIR, ENTRY_FILE));
