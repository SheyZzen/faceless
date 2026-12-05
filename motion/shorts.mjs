// Shorts YouTube (1080×1920) tirés d'un épisode.
//   node motion/shorts.mjs zara                     tous les Shorts de episodes/zara/motion/shorts.json
//   node motion/shorts.mjs zara --only s2           un seul
//   node motion/shorts.mjs zara --stills s1:1.5,8   images de contrôle (secondes du Short)
//
// shorts.json : [{ id, kicker, title: ["Ligne 1", "ligne *rouge*"], native: false,
//                  ranges: [{ from: ["03", "Puis, en mai 1975"], to: ["03", "retenir : Zara"], pre, post }] }]
//  - native: false → option A : la scène 16:9 de la vidéo longue, recadrée dans le format vertical
//  - native: true  → option B : scènes verticales dédiées dans episodes/<slug>/motion/shorts/<id>/*.js
// Le son est découpé dans le mixage final de la vidéo longue (build/mix.wav) : lancer mix.py avant.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, spawnSync } from "node:child_process";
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
const ep = path.join(root, "episodes", slug);
const mdir = path.join(ep, "motion");
const build = path.join(mdir, "build");
const outDir = path.join(ep, "out", "shorts");
fs.mkdirSync(outDir, { recursive: true });
const TL = JSON.parse(fs.readFileSync(path.join(build, "timeline.json"), "utf8"));
fs.writeFileSync(path.join(build, "timeline.js"), `window.TIMELINE=${JSON.stringify(TL)};`);
const DEFS = JSON.parse(fs.readFileSync(path.join(mdir, "shorts.json"), "utf8"));
const fps = TL.fps;

const FONTS = [[300, "Light"], [400, "Regular"], [500, "Medium"], [600, "SemiBold"], [700, "Bold"], [800, "ExtraBold"], [900, "Black"]];
const ff = (fam, file) => FONTS.map(([w, n]) =>
  `@font-face{font-family:${fam};font-weight:${w};src:url("${furl(path.join(FONT_DIR, `${file}-${n}.otf`))}")}`).join("\n");
const js = (f) => `<script src="${furl(f)}"></script>`;

function pageHtml(def) {
  const scenes = def.native
    ? [path.join(mdir, "00_lib.js"), ...fs.readdirSync(path.join(mdir, "shorts", def.id)).filter((f) => f.endsWith(".js")).sort()
      .map((f) => path.join(mdir, "shorts", def.id, f))]
    : fs.readdirSync(mdir).filter((f) => f.endsWith(".js")).sort().map((f) => path.join(mdir, f));
  const [cw, ch] = def.native ? [1080, 1920] : [1920, 1080];
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
${ff("IDisp", "InterDisplay")}
${ff("IText", "Inter")}
html,body{margin:0;background:#000}canvas{display:block}</style></head><body>
<canvas id="c" width="${cw}" height="${ch}"></canvas>
${def.native ? "" : '<canvas id="v" width="1080" height="1920"></canvas>'}
<script>window.MOTION_SIZE=[${cw},${ch}];</script>
${js(path.join(build, "timeline.js"))}${js(path.join(here, "build", "static.js"))}
${js(path.join(here, "engine.js"))}${js(path.join(here, "map.js"))}${js(path.join(here, "kit.js"))}
${scenes.map(js).join("\n")}
<script>M.finalize(); M.subOff(0, 1e9);</script>
${js(path.join(here, "shorts_compose.js"))}
</body></html>`;
  const p = path.join(build, `short_${def.id}.html`);
  fs.writeFileSync(p, html);
  return p;
}

async function openPage(browser, html, def) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1920 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(furl(html));
  if (errors.length) throw new Error("erreur dans la page :\n" + errors.join("\n"));
  const res = await page.evaluate(async (def) => {
    const need = [];
    for (const w of [300, 400, 500, 600, 700, 800, 900]) need.push(`${w} 50px IDisp`, `${w} 50px IText`);
    await Promise.all(need.map((f) => document.fonts.load(f)));
    for (const k of Object.keys(ICONS)) for (const c of [M.C.white, M.C.beige, M.C.red, M.C.grey, M.C.black, M.C.anth, M.C.dim]) M.iconPre(k, c);
    await Promise.all(Object.values(M._icons).map((i) => i.decode().catch(() => null)));
    if (!need.every((f) => document.fonts.check(f))) throw new Error("polices non chargées");
    return SH.setup(def);
  }, def);
  return { page, errors, ...res };
}

const grab = (page) => page.evaluate(async (f) => (await M.imagesJPEG(SH.renderFrame, SH.v, f))[0], 0);

async function renderShort(browser, def) {
  const html = pageHtml(def);
  const first = await openPage(browser, html, def);
  const { segs, dur } = first;
  const total = Math.round(dur * fps);
  console.log(`[${def.id}] ${def.native ? "natif vertical" : "recadrage"} — ${segs.map((s) => `${s.t0.toFixed(2)}→${s.t1.toFixed(2)}`).join(" + ")} = ${dur.toFixed(1)} s`);
  // contrôle : une image toutes les 0,4 s avant le rendu
  const bad = await first.page.evaluate((n) => { const e = []; for (let f = 0; f < n; f += 10) { try { SH.renderFrame(f); } catch (x) { e.push(`${(f / M.fps).toFixed(1)} s : ${x.message}`); } } return e; }, total);
  if (bad.length) throw new Error(`[${def.id}] erreurs :\n  ${[...new Set(bad)].slice(0, 5).join("\n  ")}`);

  const stillsArg = opt("stills");
  if (stillsArg) {
    const dir = path.join(build, "stills"); fs.mkdirSync(dir, { recursive: true });
    for (const tok of stillsArg.split(",")) {
      const [id, tt] = tok.includes(":") ? tok.split(":") : [def.id, tok];
      if (id !== def.id) continue;
      const url = await first.page.evaluate(async (f) => (await M.imagesJPEG(SH.renderFrame, SH.v, f, 1, "image/png"))[0], Math.round(+tt * fps));
      const out = path.join(dir, `short_${def.id}_${(+tt).toFixed(2)}.png`);
      fs.writeFileSync(out, Buffer.from(url.slice(url.indexOf(",") + 1), "base64"));
      console.log(out);
    }
    return null;
  }

  // un navigateur par processus (processus graphique propre), images par lots, intermédiaire rapide et quasi
  // sans perte ; la compression finale (medium, CRF 18, multi-thread) est faite une seule fois à l'assemblage
  const workers = +opt("workers", defaultWorkers());
  while (browsers.length < workers) browsers.push(chromium.launch({ args: LAUNCH }));   // gardés d'un Short à l'autre
  const extra = await Promise.all(browsers.slice(1, workers).map(async (b) => openPage(await b, html, def)));
  const pages = [first, ...extra];
  const chunk = Math.ceil(total / workers), LOT = 8;
  const t0 = Date.now();
  const segFiles = await Promise.all(pages.map(async ({ page, errors }, w) => {
    const a = w * chunk, b = Math.min(total, a + chunk);
    if (a >= b) return null;
    const out = path.join(build, `short_${def.id}_${w}.mp4`);
    const ffm = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(fps), "-c:v", "mjpeg", "-i", "-",
      "-c:v", "libx264", "-preset", "ultrafast", "-crf", "10", "-pix_fmt", "yuv420p", "-r", String(fps), "-threads", "1", out], { stdio: ["pipe", "inherit", "inherit"] });
    for (let f = a; f < b; f += LOT) {
      const urls = await page.evaluate(([f, n]) => M.imagesJPEG(SH.renderFrame, SH.v, f, n), [f, Math.min(LOT, b - f)]);
      if (errors.length) throw new Error(errors.join("\n"));
      for (const url of urls)
        if (!ffm.stdin.write(Buffer.from(url.slice(url.indexOf(",") + 1), "base64"))) await new Promise((r) => ffm.stdin.once("drain", r));
    }
    ffm.stdin.end();
    await new Promise((r, j) => ffm.on("close", (c) => (c ? j(new Error("ffmpeg")) : r())));
    return out;
  }));
  for (const p of extra) await p.page.close();
  await first.page.close();
  const list = path.join(build, `short_${def.id}.txt`);
  fs.writeFileSync(list, segFiles.filter(Boolean).map((s) => `file '${s.replace(/\\/g, "/")}'`).join("\n"));
  const video = path.join(build, `short_${def.id}_video.mp4`);
  spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", video], { stdio: "inherit" });
  segFiles.filter(Boolean).forEach((s) => fs.unlinkSync(s)); fs.unlinkSync(list);

  // son : passages du mixage final, fondus aux raccords, niveau -14 LUFS
  const mix = path.join(build, "mix.wav");
  const parts = segs.map((s, i) => {
    const d = s.t1 - s.t0, fi = i === 0 ? 0.12 : 0.06, fo = i === segs.length - 1 ? 0.5 : 0.06;
    return `[0:a]atrim=${s.t0.toFixed(3)}:${s.t1.toFixed(3)},asetpts=PTS-STARTPTS,afade=t=in:d=${fi},afade=t=out:st=${(d - fo).toFixed(3)}:d=${fo}[a${i}]`;
  });
  const graph = parts.join(";") + ";" + segs.map((_, i) => `[a${i}]`).join("") + `concat=n=${segs.length}:v=0:a=1,loudnorm=I=-14:TP=-1.5:LRA=11[out]`;
  const audio = path.join(build, `short_${def.id}.wav`);
  spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", mix, "-filter_complex", graph, "-map", "[out]", "-ar", "48000", audio], { stdio: "inherit" });
  const final = path.join(outDir, `${slug}_short_${def.id}.mp4`);
  spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", video, "-i", audio, "-map", "0:v", "-map", "1:a",
    "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "192k", "-t", dur.toFixed(3), "-movflags", "+faststart", final], { stdio: "inherit" });
  fs.unlinkSync(video); fs.unlinkSync(audio);
  console.log(`[${def.id}] terminé : ${final} (${dur.toFixed(1)} s, ${((Date.now() - t0) / 60000).toFixed(1)} min)`);
  return final;
}

const LAUNCH = ["--disable-web-security", "--allow-file-access-from-files"];
const browser = await chromium.launch({ args: LAUNCH });
const browsers = [browser];
try {
  for (const def of DEFS) {
    if (opt("only") && def.id !== opt("only")) continue;
    await renderShort(browser, def);
  }
} finally {
  await Promise.all(browsers.map(async (b) => (await b).close()));
}
