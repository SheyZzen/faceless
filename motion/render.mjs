// Rendu image par image dans Chromium (Playwright) → ffmpeg.
//   node motion/render.mjs zara                      vidéo complète (processus parallèles : auto, ou --workers N)
//   node motion/render.mjs zara --from 0 --to 20     extrait
//   node motion/render.mjs zara --stills 3.5,12,40   images fixes PNG (contrôle)
//   node motion/render.mjs zara --check              vérifie les repères et exporte l'audio
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
import { clipsInfo, clipInfoFiles } from "./clips.mjs";
const { chromium } = createRequire(import.meta.url)("playwright");
// processus de rendu en parallèle : la moitié des threads (Chromium + x264 par processus), au moins 4
//   (session cloud 4 cœurs → 4 ; Ryzen 9 9950X3D, 32 threads → 16). Forçable : --workers N ou FACELESS_WORKERS=N
const defaultWorkers = () => +process.env.FACELESS_WORKERS || Math.max(4, Math.floor(os.availableParallelism() / 2));

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const FONT_DIR = path.join(root, "assets", "fonts", "inter");   // polices du dépôt : rendu identique cloud / Windows / Linux
const furl = (p) => pathToFileURL(p).href;                          // file:///C:/… sous Windows, file:///home/… sous Linux
const args = process.argv.slice(2);
const slug = args[0];
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const flag = (k) => args.includes(`--${k}`);
const ep = path.join(root, "episodes", slug);
const build = path.join(ep, "motion", "build");
const TL = JSON.parse(fs.readFileSync(path.join(build, "timeline.json"), "utf8"));
fs.writeFileSync(path.join(build, "timeline.js"), `window.TIMELINE=${JSON.stringify(TL)};window.CLIPS=${JSON.stringify(clipsInfo(ep))};`);

const FONTS = [[300, "Light"], [400, "Regular"], [500, "Medium"], [600, "SemiBold"], [700, "Bold"], [800, "ExtraBold"], [900, "Black"]];
const ff = (fam, file) => FONTS.map(([w, n]) =>
  `@font-face{font-family:${fam};font-weight:${w};src:url("${furl(path.join(FONT_DIR, `${file}-${n}.otf`))}")}`).join("\n");
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${ff("IDisp", "InterDisplay")}
${ff("IText", "Inter")}
html,body{margin:0;background:#000}canvas{display:block}</style></head><body>
<canvas id="c" width="1920" height="1080"></canvas>
<script src="${furl(path.join(build, "timeline.js"))}"></script>
<script src="${furl(path.join(here, "build", "static.js"))}"></script>
<script src="${furl(path.join(here, "engine.js"))}"></script>
<script src="${furl(path.join(here, "map.js"))}"></script>
<script src="${furl(path.join(here, "kit.js"))}"></script>
<script src="${furl(path.join(here, "vendor", "three.js"))}"></script>
<script src="${furl(path.join(here, "m3d.js"))}"></script>
${fs.readdirSync(path.join(ep, "motion")).filter((f) => f.endsWith(".js")).sort()
    .map((f) => `<script src="${furl(path.join(ep, "motion", f))}"></script>`).join("\n")}
<script>M.finalize();</script>
</body></html>`;
const page_html = path.join(build, "index.html");
fs.writeFileSync(page_html, html);

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(furl(page_html));
  if (errors.length) throw new Error("erreur dans la page :\n" + errors.join("\n"));
  // polices et pictogrammes prêts
  const ok = await page.evaluate(async () => {
    const need = [];
    for (const w of [300, 400, 500, 600, 700, 800, 900]) need.push(`${w} 50px IDisp`, `${w} 50px IText`);
    await Promise.all(need.map((f) => document.fonts.load(f)));
    for (const k of Object.keys(ICONS)) for (const c of [M.C.white, M.C.beige, M.C.red, M.C.grey, M.C.black, M.C.anth, M.C.dim])
      M.iconPre(k, c);
    await Promise.all(Object.values(M._icons).map((i) => i.decode().catch(() => null)));
    return need.every((f) => document.fonts.check(f));
  });
  if (!ok) throw new Error("polices non chargées");
  return { page, errors };
}

const fps = TL.fps;
const browser = await chromium.launch({ args: ["--disable-web-security", "--allow-file-access-from-files", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
const { page: p0, errors: e0 } = await openPage(browser);
const meta = await p0.evaluate(() => ({ sfx: M.SFX, music: M.MUSIC, tail: M.TAIL, end: M.END, shots: M.shots.length,
  cuts: M.shots.map((s) => ({ t0: s.t0, type: s.tin.type, dur: s.tin.dur })),
  subs: M._subs.map((g) => ({ t0: Math.max(0, g[0].s), t1: g.t1, text: g.map((w) => w.text).join(" ") })) }));
{
  const ts = (x) => { const ms = Math.round(x * 1000), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")},${String(ms % 1000).padStart(3, "0")}`; };
  fs.writeFileSync(path.join(build, "sous-titres.srt"), meta.subs.map((g, i) => `${i + 1}\n${ts(g.t0)} --> ${ts(g.t1)}\n${g.text}\n`).join("\n"));
  delete meta.subs;
}
fs.writeFileSync(path.join(build, "audio_events.json"), JSON.stringify(meta, null, 1));
const total = Math.round((meta.end + meta.tail) * fps);
console.log(`${meta.shots} plans, ${meta.sfx.length} effets sonores, ${meta.music.length} musiques, ${(total / fps).toFixed(1)} s`);
// contrôle : une image toutes les 0,4 s (les repères évalués pendant le dessin échouent ici, pas en plein rendu)
{
  const bad = await p0.evaluate((n) => {
    const errs = [];
    for (let f = 0; f < n; f += 10) { try { M.renderFrame(f); } catch (e) { errs.push(`image ${f} (${(f / M.fps).toFixed(1)} s) : ${e.message}`); } }
    return [...new Set(errs.map((e) => e.replace(/^image \d+ \([\d.]+ s\) : /, "")))].map((m) => errs.find((e) => e.endsWith(m)));
  }, total);
  if (bad.length) { console.error("ERREURS de rendu :\n  " + bad.join("\n  ")); await browser.close(); process.exit(1); }
  console.log(`contrôle : ${Math.ceil(total / 10)} images testées sans erreur`);
}
if (flag("check")) { await browser.close(); process.exit(0); }

if (opt("stills")) {
  const dir = path.join(build, "stills"); fs.mkdirSync(dir, { recursive: true });
  for (const s of opt("stills").split(",")) {
    const f = Math.round(+s * fps);
    await p0.evaluate(async (f) => { await M.prep(() => M.renderFrame(f)); M.renderFrame(f); }, f);
    if (e0.length) throw new Error(e0.join("\n"));
    const out = path.join(dir, `t${(+s).toFixed(2).padStart(7, "0")}.png`);
    await p0.locator("#c").screenshot({ path: out });
    console.log(out);
  }
  await browser.close(); process.exit(0);
}

// rendu complet : seulement après « python motion/preflight.py <slug> » puis « --valider » sur ces fichiers exacts
if (!opt("from") && !opt("to") && !flag("force")) {
  const { createHash } = await import("node:crypto");
  const m = path.join(ep, "motion");
  const files = [...fs.readdirSync(m).filter((f) => f.endsWith(".js")).sort().map((f) => path.join(m, f)),
    ...["engine.js", "map.js", "kit.js", "m3d.js"].map((f) => path.join(here, f)),
    path.join(build, "timeline.json"), path.join(m, "audio.json"), path.join(ep, "config.json"), ...clipInfoFiles(ep)];
  const h = createHash("sha256");
  for (const f of files) { h.update(path.basename(f) + "\0"); if (fs.existsSync(f)) h.update(fs.readFileSync(f)); }
  const st = path.join(build, "preflight", "valide.json");
  const ok = fs.existsSync(st) && JSON.parse(fs.readFileSync(st, "utf8")).hash === h.digest("hex");
  if (!ok) {
    console.error(`rendu refusé : contrôle avant rendu absent ou périmé (fichiers modifiés depuis).
  python motion/preflight.py ${slug}            puis relire les planches
  python motion/preflight.py ${slug} --valider  puis relancer le rendu   (--force pour passer outre)`);
    await browser.close(); process.exit(1);
  }
}
const from = Math.round(+opt("from", 0) * fps), to = Math.min(total, Math.round(+opt("to", 1e9) * fps));
const workers = +opt("workers", defaultWorkers());
const out = opt("out", path.join(build, from === 0 && to === total ? "video.mp4" : `extrait_${from / fps}-${to / fps}.mp4`));
const crf = opt("crf", "16");
const chunk = Math.ceil((to - from) / workers);
const t0 = Date.now();
console.log(`rendu : ${workers} processus en parallèle (${os.availableParallelism()} threads disponibles)`);
let done = 0;

async function work(w, page, errors) {
  const a = from + w * chunk, b = Math.min(to, a + chunk);
  if (a >= b) return null;
  const seg = path.join(build, `seg_${w}.mp4`);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", crf, "-pix_fmt", "yuv420p", "-r", String(fps), "-threads", "1", seg],
  { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = a; f < b; f++) {
    const url = await page.evaluate(async (f) => { await M.prep(() => M.renderFrame(f)); M.renderFrame(f); return M.canvas.toDataURL("image/jpeg", 0.95); }, f);
    if (errors.length) throw new Error(`image ${f} : ${errors.join("\n")}`);
    const buf = Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
    if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
    done++;
    if (done % 250 === 0) {
      const el = (Date.now() - t0) / 1000;
      console.log(`  ${done}/${to - from} images (${(done / el).toFixed(1)} img/s, reste ~${((to - from - done) / (done / el) / 60).toFixed(1)} min)`);
    }
  }
  ff.stdin.end();
  await new Promise((r, j) => ff.on("close", (c) => (c ? j(new Error("ffmpeg " + c)) : r())));
  return seg;
}

const pages = [{ page: p0, errors: e0 }];
for (let w = 1; w < workers; w++) pages.push(await openPage(browser));
const segs = (await Promise.all(pages.map((p, w) => work(w, p.page, p.errors)))).filter(Boolean);
await browser.close();
const lst = path.join(build, "segs.txt");
fs.writeFileSync(lst, segs.map((s) => `file '${s.replace(/\\/g, "/")}'`).join("\n"));
await new Promise((r, j) => spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", out], { stdio: "inherit" })
  .on("close", (c) => (c ? j(new Error("concat")) : r())));
segs.forEach((s) => fs.unlinkSync(s)); fs.unlinkSync(lst);
console.log(`terminé : ${out} (${((Date.now() - t0) / 60000).toFixed(1)} min)`);
