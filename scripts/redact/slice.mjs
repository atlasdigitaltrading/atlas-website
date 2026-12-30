// Crop a screenshot to chosen column bands and stitch them side by side.
// Usage: node scripts/redact/slice.mjs <in.png> <out.png> <y0> <y1> <x0:x1> [<x0:x1> ...]
// Used for /best-execution to drop internal columns (method, precision, status).
import { createRequire } from "module"; import fs from "fs";
const require = createRequire("/Users/kiranpingali/Coding/atlas-tools/scripts/package.json");
const puppeteer = require("puppeteer-core");
const [,, inp, out, y0, y1, ...bands] = process.argv;
const xs = bands.map((b) => b.split(":").map(Number));
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new" });
const p = await b.newPage();
const data = "data:image/png;base64," + fs.readFileSync(inp).toString("base64");
const url = await p.evaluate(async (data, y0, y1, xs) => {
  const img = new Image(); img.src = data; await img.decode();
  const h = y1 - y0, W = xs.reduce((s, [a, c]) => s + (c - a), 0);
  const cv = document.createElement("canvas"); cv.width = W; cv.height = h;
  const g = cv.getContext("2d"); let dx = 0;
  for (const [a, c] of xs) { g.drawImage(img, a, y0, c - a, h, dx, 0, c - a, h); dx += c - a; }
  return cv.toDataURL("image/png");
}, data, +y0, +y1, xs);
fs.writeFileSync(out, Buffer.from(url.split(",")[1], "base64"));
await b.close();
console.log(out);
