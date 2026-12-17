// Next's static export writes a page's prefetch data in a folder
// (privacy-policy/__next.privacy-policy/__PAGE__.txt), but the browser asks
// for it as one dotted file (privacy-policy/__next.privacy-policy.__PAGE__.txt)
// and gets a 404. Copy each file to the name the browser asks for.
import { cpSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const root = "out";

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (!statSync(full).isDirectory()) continue;
    if (name.startsWith("__next.")) flatten(full, full);
    else if (name !== "_next") walk(full);
  }
}

function flatten(base, dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) flatten(base, full);
    else cpSync(full, base + "." + full.slice(base.length + 1).replaceAll("\\", ".").replaceAll("/", "."));
  }
}

walk(root);
