const line =
  "★★☆☆☆ Priya wears a glowing red mask at 9 p.m. and calls it skincare. I bit the light to save her. She screamed. The mask stayed. Would rescue again.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this script's own location, never the caller's cwd.
const here = fileURLToPath(new URL(".", import.meta.url));
void here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
