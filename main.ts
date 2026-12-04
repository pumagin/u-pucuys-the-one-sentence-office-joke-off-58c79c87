import { isAbsolute, join, resolve } from "node:path";
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname } from "node:path";

// One original office-life joke, a single sentence under 200 characters.
const JOKE =
  "My inbox has started sending me 'we miss you' messages, like a gym I joined in January and ghosted by February.";

if (JOKE.length < 1 || JOKE.length > 199 || !JOKE.trim()) {
  throw new Error(`entry must be 1-199 chars, got ${JOKE.length}`);
}

const ROOT = dirname(fileURLToPath(import.meta.url));
const env = process.env.MAKEFUN_OUTPUT_DIR;
const out = env ? (isAbsolute(env) ? env : resolve(ROOT, env)) : join(ROOT, "out");

mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${join(out, "entry.txt")}`);
