#!/usr/bin/env node
// Renders scripts/integration-diagram.html to public/diagrams/integration-option-a-v2.png (2x).
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
let puppeteer;
for (const from of [join(root, "package.json"), "/Users/kiranpingali/Coding/atlas-tools/scripts/package.json"]) {
  try { puppeteer = createRequire(from)("puppeteer-core"); break; } catch {}
}
const b = await puppeteer.launch({ executablePath: process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const p = await b.newPage();
await p.setViewport({ width: 1440, height: 620, deviceScaleFactor: 2 });
await p.goto(pathToFileURL(join(root, "scripts", "integration-diagram.html")).href, { waitUntil: "networkidle0" });
await p.evaluate(() => document.fonts.ready);
const out = process.argv[2] ?? join(root, "public", "diagrams", "integration-option-a-v2.png");
await p.screenshot({ path: out, clip: { x: 0, y: 0, width: 1440, height: 620 } });
await b.close();
console.log("Wrote", out);
