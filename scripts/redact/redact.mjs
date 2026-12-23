#!/usr/bin/env node
// Redacts TCA portal screenshots for public use (e.g. /best-execution).
// Usage: node scripts/redact/redact.mjs <raw-dir> <out-dir>
// The raw screenshots are confidential client data: keep them OUT of this
// public repo. Only the redacted PNGs are committed (public/best-execution/).
// Ops per image (pixel coordinates of the raw PNG):
//   crop  {x,y,w,h}                 keep only this region (applied last)
//   pix   {x,y,w,h}                 pixelate (numbers, IDs, dates)
//   label {x,y,w,h,text,size,align,mono,weight}  paint over with the sampled
//          background, then write replacement text (names -> Wholesaler A..D)
import { createRequire } from "node:module";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const puppeteer = createRequire("/Users/kiranpingali/Coding/atlas-tools/scripts/package.json")("puppeteer-core");
const [rawDir, outDir] = process.argv.slice(2);
const spec = JSON.parse(readFileSync(new URL("./spec.json", import.meta.url)));
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new" });
const pg = await b.newPage();
await pg.setContent(`<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet"><span style="font-family:'DM Sans'">a</span><span style="font-family:'JetBrains Mono'">a</span>`, { waitUntil: "networkidle0" });
await pg.evaluate(() => document.fonts.ready);
for (const item of spec) {
  const data = "data:image/png;base64," + readFileSync(join(rawDir, item.in)).toString("base64");
  const png = await pg.evaluate(async (data, ops, crop) => {
    const img = new Image(); img.src = data; await img.decode();
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
    const g = c.getContext("2d"); g.drawImage(img, 0, 0);
    const sample = (x, y) => { const d = g.getImageData(x, y, 1, 1).data; return `rgb(${d[0]},${d[1]},${d[2]})`; };
    for (const o of ops) {
      if (o.pix) {
        const s = o.block || 7;
        for (let yy = o.y; yy < o.y + o.h; yy += s) for (let xx = o.x; xx < o.x + o.w; xx += s) {
          const d = g.getImageData(xx + Math.floor(s / 2), yy + Math.floor(s / 2), 1, 1).data;
          g.fillStyle = `rgb(${d[0]},${d[1]},${d[2]})`; g.fillRect(xx, yy, s, s);
        }
        // a pixelated mid-gray band so short numbers cannot be read back
        g.fillStyle = o.bar || "rgba(160,160,160,0.55)"; g.fillRect(o.x, o.y + o.h * 0.25, o.w, o.h * 0.5);
      } else if (o.text !== undefined) {
        g.fillStyle = o.bg || sample(o.sx ?? o.x - 2, o.sy ?? o.y + 1); g.fillRect(o.x, o.y, o.w, o.h);
        if (o.badge) { g.strokeStyle = "#cfcfcf"; g.lineWidth = 1; g.fillStyle = "#f4f4f2"; const bw = o.badge; const bx = o.x + 2; g.fillRect(bx, o.y + 3, bw, o.h - 6); g.strokeRect(bx + .5, o.y + 3.5, bw, o.h - 7); }
        g.fillStyle = o.color || "#1f2937";
        g.font = `${o.weight || 400} ${o.size || 12}px ${o.mono ? "'JetBrains Mono'" : "'DM Sans'"}`;
        g.textBaseline = "middle"; g.textAlign = o.align || "left";
        const tx = o.align === "right" ? o.x + o.w - (o.pad ?? 4) : o.align === "center" ? o.x + o.w / 2 : o.x + (o.pad ?? 4);
        g.fillText(o.text, tx, o.y + o.h / 2 + (o.dy || 0));
      }
    }
    let out = c;
    if (crop) { out = document.createElement("canvas"); out.width = crop.w; out.height = crop.h; out.getContext("2d").drawImage(c, crop.x, crop.y, crop.w, crop.h, 0, 0, crop.w, crop.h); }
    return out.toDataURL("image/png");
  }, data, item.ops, item.crop || null);
  writeFileSync(join(outDir, item.out), Buffer.from(png.split(",")[1], "base64"));
  console.log("wrote", item.out);
}
await b.close();
