// Aperçu d'un plan (3D ou 2D) sans épisode : utile pour mettre au point une animation avant de l'intégrer.
//   node motion/apercu3d.mjs motion/exemples/immeuble_xray.js                 → motion/build/apercu/<nom>.mp4
//   node motion/apercu3d.mjs motion/exemples/immeuble_xray.js --stills 1,5,9  → images fixes PNG
//   plans Blender : M.clip(ctx, "<nom>", lt) lit motion/build/apercu/<nom>/ (python motion/blender_rendu.py <scène.py> --apercu)
//   options : --dur 12 (sinon window.APERCU.duree), --fps 30, --workers N
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { clipsInfo } from "./clips.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const furl = (p) => pathToFileURL(p).href;
const args = process.argv.slice(2);
const file = path.resolve(args[0] || "");
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
if (!args[0] || !fs.existsSync(file)) { console.error("usage : node motion/apercu3d.mjs <scène.js> [--stills 1,5] [--dur 12]"); process.exit(2); }
const name = path.basename(file, ".js");
const outDir = path.join(here, "build", "apercu"); fs.mkdirSync(outDir, { recursive: true });
const fps = +opt("fps", 30);
const FONT_DIR = path.join(root, "assets", "fonts", "inter");
const FONTS = [[300, "Light"], [400, "Regular"], [500, "Medium"], [600, "SemiBold"], [700, "Bold"], [800, "ExtraBold"], [900, "Black"]];
const ff = (fam, f) => FONTS.map(([w, n]) => `@font-face{font-family:${fam};font-weight:${w};src:url("${furl(path.join(FONT_DIR, `${f}-${n}.otf`))}")}`).join("\n");
const durArg = opt("dur", null);
const page_html = path.join(outDir, `${name}.html`);
const statics = path.join(here, "build", "static.js");
fs.writeFileSync(page_html, `<!doctype html><html><head><meta charset="utf-8"><style>${ff("IDisp", "InterDisplay")}\n${ff("IText", "Inter")}
html,body{margin:0;background:#000}</style></head><body><canvas id="c" width="1920" height="1080"></canvas>
<script>window.TIMELINE={fps:${fps},scenes:[],duration:${durArg ? +durArg : 600}};
window.CLIPS=${JSON.stringify(clipsInfo(null, path.join(here, "build", "apercu")))};</script>
${fs.existsSync(statics) ? `<script src="${furl(statics)}"></script>` : "<script>window.GEO={};window.ICONS={};</script>"}
<script src="${furl(path.join(here, "engine.js"))}"></script>
<script src="${furl(path.join(here, "vendor", "three.js"))}"></script>
<script src="${furl(path.join(here, "m3d.js"))}"></script>
<script src="${furl(file)}"></script>
<script>${durArg ? "" : "if (window.APERCU) M.END = APERCU.duree;"} M.subOff(0, 1e9); M.finalize();</script>
</body></html>`);

async function open(browser) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(furl(page_html));
  await page.evaluate(async () => { for (const w of [400, 500, 600, 700, 800]) { await document.fonts.load(`${w} 50px IDisp`); await document.fonts.load(`${w} 50px IText`); } });
  if (errors.length) throw new Error(errors.join("\n"));
  return { page, errors };
}
const browser = await chromium.launch({ args: ["--disable-web-security", "--allow-file-access-from-files", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const first = await open(browser);
const dur = await first.page.evaluate(() => M.END + M.TAIL);
const total = Math.round(dur * fps);
if (opt("stills", null)) {
  for (const s of opt("stills").split(",")) {
    const t0 = Date.now();
    await first.page.evaluate(async (f) => { await M.prep(() => M.renderFrame(f)); M.renderFrame(f); }, Math.round(+s * fps));
    if (first.errors.length) throw new Error(first.errors.join("\n"));
    const out = path.join(outDir, `${name}_t${(+s).toFixed(2)}.png`);
    await first.page.locator("#c").screenshot({ path: out });
    console.log(`${out} (${Date.now() - t0} ms)`);
  }
  await browser.close(); process.exit(0);
}
const workers = +opt("workers", process.env.FACELESS_WORKERS || Math.max(2, Math.floor(os.availableParallelism() / 2)));
const chunk = Math.ceil(total / workers), t0 = Date.now();
let done = 0;
const pages = [first]; for (let w = 1; w < workers; w++) pages.push(await open(browser));
const segs = (await Promise.all(pages.map(async ({ page, errors }, w) => {
  const a = w * chunk, b = Math.min(total, a + chunk);
  if (a >= b) return null;
  const seg = path.join(outDir, `seg_${w}.mp4`);
  const enc = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "17", "-pix_fmt", "yuv420p", "-threads", "1", seg], { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = a; f < b; f++) {
    const url = await page.evaluate(async (f) => { await M.prep(() => M.renderFrame(f)); M.renderFrame(f); return M.canvas.toDataURL("image/jpeg", 0.95); }, f);
    if (errors.length) throw new Error(`image ${f} : ${errors.join("\n")}`);
    if (!enc.stdin.write(Buffer.from(url.slice(url.indexOf(",") + 1), "base64"))) await new Promise((r) => enc.stdin.once("drain", r));
    if (++done % 60 === 0) console.log(`  ${done}/${total} images (${(done / ((Date.now() - t0) / 1000)).toFixed(1)} img/s)`);
  }
  enc.stdin.end();
  await new Promise((r, j) => enc.on("close", (c) => (c ? j(new Error("ffmpeg")) : r())));
  return seg;
}))).filter(Boolean);
await browser.close();
const lst = path.join(outDir, "segs.txt");
fs.writeFileSync(lst, segs.map((s) => `file '${s.replace(/\\/g, "/")}'`).join("\n"));
const out = opt("out", path.join(outDir, `${name}.mp4`));
await new Promise((r, j) => spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", out], { stdio: "inherit" })
  .on("close", (c) => (c ? j(new Error("concat")) : r())));
segs.forEach((s) => fs.unlinkSync(s)); fs.unlinkSync(lst);
console.log(`✓ ${out} (${total} images, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
