import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Spotlight @crisxai5 — entrypoint.
// The X post itself is the entry: POST.json names its public address.
// This program validates that address, then copies POST.json from the
// repository into the output dir for the grader to read.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");

const post = JSON.parse(readFileSync(join(here, "POST.json"), "utf8"));
if (typeof post.url !== "string" || !post.url.startsWith("https://")) {
  throw new Error("POST.json must name a public post URL");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "POST.json"), join(outDir, "POST.json"));
console.log(`spotlight post: ${post.url}`);
