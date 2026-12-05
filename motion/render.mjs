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
fs.writeFileSync(path.join(build, "timeline.js"), `window.TIMELINE=${JSON.stringify(TL)};`);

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
const LAUNCH = ["--disable-web-security", "--allow-file-access-from-files", ...(process.env.FACELESS_CHROME_ARGS || "").split(" ").filter(Boolean)];
const browser = await chromium.launch({ args: LAUNCH });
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
if (opt("stills")) {                                  // aperçus : pas de contrôle complet (les erreurs sortent ici aussi)
  const dir = path.join(build, "stills"); fs.mkdirSync(dir, { recursive: true });
  for (const s of opt("stills").split(",")) {
    const f = Math.round(+s * fps);
    const [url] = await p0.evaluate((f) => M.imagesJPEG(M.renderFrame, M.canvas, f, 1, "image/png"), f);
    if (e0.length) throw new Error(e0.join("\n"));
    const out = path.join(dir, `t${(+s).toFixed(2).padStart(7, "0")}.png`);
    fs.writeFileSync(out, Buffer.from(url.slice(url.indexOf(",") + 1), "base64"));   // plus rapide qu'une capture d'écran
    console.log(out);
  }
  await browser.close(); process.exit(0);
}

// rendu complet : seulement après « python motion/preflight.py <slug> » puis « --valider » sur ces fichiers exacts
// (vérifié avant d'ouvrir les navigateurs : refus immédiat)
if (!flag("check") && !opt("from") && !opt("to") && !flag("force")) {
  const { createHash } = await import("node:crypto");
  const m = path.join(ep, "motion");
  const files = [...fs.readdirSync(m).filter((f) => f.endsWith(".js")).sort().map((f) => path.join(m, f)),
    ...["engine.js", "map.js", "kit.js"].map((f) => path.join(here, f)),
    path.join(build, "timeline.json"), path.join(m, "audio.json"), path.join(ep, "config.json")];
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

// un navigateur par processus de rendu : chacun a son propre processus graphique (un seul navigateur
// partagé plafonnait le débit, quel que soit le nombre de pages)
const workers = +opt("workers", defaultWorkers());
const PER = process.env.FACELESS_UN_NAVIGATEUR !== "1";
const browsers = [browser];
const pages = [{ page: p0, errors: e0 }];
pages.push(...await Promise.all(Array.from({ length: workers - 1 }, async () => {
  if (!PER) return openPage(browser);
  const b = await chromium.launch({ args: LAUNCH }); browsers.push(b); return openPage(b);
})));
const closeAll = () => Promise.all(browsers.map((b) => b.close()));

// contrôle : une image toutes les 0,4 s, réparti sur tous les processus (les repères évalués pendant le
// dessin échouent ici, pas en plein rendu)
{
  const t = Date.now();
  const errs = (await Promise.all(pages.map(({ page }, i) => page.evaluate(([n, i, N]) => {
    const errs = [];
    for (let f = 10 * i; f < n; f += 10 * N) { try { M.renderFrame(f); } catch (e) { errs.push(`image ${f} (${(f / M.fps).toFixed(1)} s) : ${e.message}`); } }
    return errs;
  }, [total, i, pages.length])))).flat();
  const bad = [...new Set(errs.map((e) => e.replace(/^image \d+ \([\d.]+ s\) : /, "")))].map((m) => errs.find((e) => e.endsWith(m)));
  if (bad.length) { console.error("ERREURS de rendu :\n  " + bad.join("\n  ")); await closeAll(); process.exit(1); }
  console.log(`contrôle : ${Math.ceil(total / 10)} images testées sans erreur (${((Date.now() - t) / 1000).toFixed(1)} s)`);
}
if (flag("check")) { await closeAll(); process.exit(0); }

const from = Math.round(+opt("from", 0) * fps), to = Math.min(total, Math.round(+opt("to", 1e9) * fps));
const out = opt("out", path.join(build, from === 0 && to === total ? "video.mp4" : `extrait_${from / fps}-${to / fps}.mp4`));
// fichier intermédiaire : deliver.py le ré-encode pour la livraison → encodage rapide et quasi sans perte
// veryfast CRF 14 : même qualité que l'ancien medium CRF 16, ~2,5× plus rapide à encoder (fichier ~2× plus gros)
const preset = opt("preset", process.env.FACELESS_PRESET || "veryfast"), crf = opt("crf", "14");
// morceaux courts distribués à la demande : un processus libre prend le suivant (pas de fin à un seul processus)
const chunk = Math.max(50, Math.ceil((to - from) / (workers * 6)));
const queue = [];
for (let a = from; a < to; a += chunk) queue.push([queue.length, a, Math.min(to, a + chunk)]);
const segs = [];
const t0 = Date.now();
console.log(`rendu : ${workers} processus en parallèle (${os.availableParallelism()} threads disponibles), ${queue.length} morceaux`);
let done = 0;
const LOT = +opt("lot", 8);

async function renderSeg(page, errors, [k, a, b]) {
  const seg = path.join(build, `seg_${String(k).padStart(4, "0")}.mp4`);
  const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", preset, "-crf", crf, "-pix_fmt", "yuv420p", "-r", String(fps), "-threads", "1", seg],
  { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = a; f < b; f += LOT) {                   // par lots : moins d'allers-retours avec le navigateur
    const urls = await page.evaluate(([f, n]) => M.imagesJPEG(M.renderFrame, M.canvas, f, n), [f, Math.min(LOT, b - f)]);
    if (errors.length) throw new Error(`image ${f} : ${errors.join("\n")}`);
    for (const url of urls) {
      const buf = Buffer.from(url.slice(url.indexOf(",") + 1), "base64");
      if (!ff.stdin.write(buf)) await new Promise((r) => ff.stdin.once("drain", r));
      if (++done % 250 === 0) {
        const el = (Date.now() - t0) / 1000;
        console.log(`  ${done}/${to - from} images (${(done / el).toFixed(1)} img/s, reste ~${((to - from - done) / (done / el) / 60).toFixed(1)} min)`);
      }
    }
  }
  ff.stdin.end();
  await new Promise((r, j) => ff.on("close", (c) => (c ? j(new Error("ffmpeg " + c)) : r())));
  segs[k] = seg;
}
async function work(page, errors) {
  for (let job; (job = queue.shift());) await renderSeg(page, errors, job);
}
await Promise.all(pages.map((p) => work(p.page, p.errors)));
await closeAll();
const lst = path.join(build, "segs.txt");
fs.writeFileSync(lst, segs.map((s) => `file '${s.replace(/\\/g, "/")}'`).join("\n"));
await new Promise((r, j) => spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", out], { stdio: "inherit" })
  .on("close", (c) => (c ? j(new Error("concat")) : r())));
segs.forEach((s) => fs.unlinkSync(s)); fs.unlinkSync(lst);
console.log(`terminé : ${out} (${((Date.now() - t0) / 60000).toFixed(1)} min)`);
