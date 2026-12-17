#!/usr/bin/env node
// Lists translation files still marked `reviewed: false`. Runs before every build.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const dirs = ["src/messages", "src/content"];
const unreviewed = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(json|ts|tsx|mdx)$/.test(name)) {
      const text = readFileSync(p, "utf8");
      if (/"?reviewed"?\s*:\s*false/.test(text)) unreviewed.push(relative(root, p));
    }
  }
}
for (const d of dirs) walk(join(root, d));

if (unreviewed.length) {
  console.warn(`\n⚠  ${unreviewed.length} translation file(s) not yet reviewed by a native speaker:`);
  for (const f of unreviewed) console.warn(`   - ${f}`);
  console.warn("   Set `reviewed: true` after review.\n");
} else {
  console.log("✓ All translation files are reviewed.");
}
