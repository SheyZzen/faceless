// Intro de l'épisode (~15 s) : œuvres du domaine public animées + musique et bruitages, sans voix.
//   node motion/intro.mjs <slug>              rendu → episodes/<slug>/motion/build/intro.mp4 (image + son)
//   node motion/intro.mjs <slug> --planche    planche de contrôle (une image par plan) → build/intro/planche.jpg
//   node motion/intro.mjs <slug> --stills 1,4.5   images fixes PNG → build/intro/stills/
//   node motion/intro.mjs <slug> --si-besoin  ne refait le rendu que si intro.json, les images ou le moteur ont changé
//   node motion/intro.mjs <slug> --muet       sans le son (contrôle visuel rapide)
// Configuration : episodes/<slug>/intro/intro.json (voir .claude/skills/intro/SKILL.md).
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const FONT_DIR = path.join(root, "assets", "fonts", "inter");
const furl = (p) => pathToFileURL(p).href;
const args = process.argv.slice(2);
const slug = args[0];
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const flag = (k) => args.includes(`--${k}`);
if (!slug || slug.startsWith("--")) { console.error("usage : node motion/intro.mjs <slug> [--planche | --stills 1,2 | --si-besoin | --muet]"); process.exit(2); }
const ep = path.join(root, "episodes", slug);
const dir = path.join(ep, "intro");
const confPath = path.join(dir, "intro.json");
if (!fs.existsSync(confPath)) { console.error(`pas d'intro pour cet épisode (${path.relative(root, confPath)} absent)`); process.exit(3); }
const conf = JSON.parse(fs.readFileSync(confPath, "utf8"));
const build = path.join(ep, "motion", "build");
const bi = path.join(build, "intro");
fs.mkdirSync(bi, { recursive: true });
const out = path.join(build, "intro.mp4");
// même cadence que le rendu de l'épisode (timeline.json, 25 i/s) : sans conversion à la livraison, les coupes
// calées sur la musique restent à l'image près (le « fps » de config.json n'est pas celui du rendu)
const FPS = (() => { try { return JSON.parse(fs.readFileSync(path.join(ep, "motion", "build", "timeline.json"), "utf8")).fps || 25; } catch { return 25; } })();

// images utilisées → chemins ; erreur claire si l'une manque
const names = [...new Set([...(conf.plans || []), conf.titre || {}].flatMap((p) => p.rafale || [p.image]).filter(Boolean))];
const missing = names.filter((n) => !fs.existsSync(path.join(dir, "images", `${n}.jpg`)));
if (missing.length) {
  console.error(`images manquantes dans intro/images/ : ${missing.join(", ")}
  (autre PC ou session neuve : python tools/intro_images.py restaurer ${slug})`);
  process.exit(1);
}

// empreinte : configuration + images + moteur + bruitages → rendu inutile si rien n'a changé
const h = createHash("sha256");
const tempsPath = path.join(dir, "temps.json");   // temps forts de la musique (intro_audio.py --temps) → coupes calées
const temps = conf.musique_duree && fs.existsSync(tempsPath) ? JSON.parse(fs.readFileSync(tempsPath, "utf8")) : null;
if (conf.musique_duree && !temps) console.log(`⚠ coupes non calées : lancez d'abord python motion/intro_audio.py ${slug} --temps`);
for (const f of [confPath, ...(temps ? [tempsPath] : []), path.join(here, "intro.js"), path.join(here, "intro_audio.py"),
  ...names.map((n) => path.join(dir, "images", `${n}.jpg`))]) { h.update(path.basename(f) + "\0"); h.update(fs.readFileSync(f)); }
h.update(`fps=${FPS}`);
const hash = h.digest("hex");
const stamp = path.join(bi, "rendu.json");
if (flag("si-besoin") && fs.existsSync(out) && fs.existsSync(stamp) && JSON.parse(fs.readFileSync(stamp, "utf8")).hash === hash) {
  console.log("intro à jour (rien n'a changé)"); process.exit(0);
}

const FONTS = [[300, "Light"], [400, "Regular"], [500, "Medium"], [600, "SemiBold"], [700, "Bold"], [800, "ExtraBold"], [900, "Black"]];
const ff = (fam, file) => FONTS.map(([w, n]) =>
  `@font-face{font-family:${fam};font-weight:${w};src:url("${furl(path.join(FONT_DIR, `${file}-${n}.otf`))}")}`).join("\n");
const C = { ...conf, temps, fps: FPS, images: Object.fromEntries(names.map((n) => [n, furl(path.join(dir, "images", `${n}.jpg`))])) };
const pageHtml = path.join(bi, "index.html");
fs.writeFileSync(pageHtml, `<!doctype html><html><head><meta charset="utf-8"><style>
${ff("IDisp", "InterDisplay")}
${ff("IText", "Inter")}
html,body{margin:0;background:#000}canvas{display:block}</style></head><body>
<canvas id="c" width="1920" height="1080"></canvas>
<script>window.INTRO_CONF=${JSON.stringify(C)};</script>
<script src="${furl(path.join(here, "intro.js"))}"></script>
</body></html>`);

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto(furl(pageHtml));
  await page.evaluate(async () => {
    const need = [];
    for (const w of [300, 400, 500, 600, 700, 800, 900]) need.push(`${w} 50px IDisp`, `${w} 50px IText`);
    await Promise.all(need.map((f) => document.fonts.load(f)));
    await window.INTRO.ready;
  });
  if (errors.length) throw new Error("erreur dans la page de l'intro :\n" + errors.join("\n"));
  return { page, errors };
}

const browser = await chromium.launch({ args: ["--disable-web-security", "--allow-file-access-from-files"] });
const { page: p0, errors: e0 } = await openPage(browser);
const meta = await p0.evaluate(() => ({ duree: INTRO.duree, sons: INTRO.sons, plans: INTRO.plans, calage: INTRO.calage }));
if (meta.calage) console.log(`calage musique : ${meta.calage.cales}/${meta.calage.coupes} coupes sur un temps fort (${meta.calage.attaques} sur une attaque), écart moyen ${meta.calage.ecart} s`);
const total = Math.round(meta.duree * FPS);
console.log(`intro : ${meta.plans.length} plans, ${meta.duree.toFixed(1)} s, ${meta.sons.length} bruitages`);
if (meta.duree < 8 || meta.duree > 25) console.log(`⚠ durée inhabituelle (${meta.duree.toFixed(1)} s ; visé : ~15 s)`);

if (flag("planche")) {
  // une image au milieu de chaque plan (après la transition), 4 colonnes, avec temps et transition
  const url = await p0.evaluate(() => {
    const P = INTRO.plans, cols = P.length > 20 ? 6 : 4, w = cols === 6 ? 320 : 480, h = cols === 6 ? 180 : 270, rows = Math.ceil(P.length / cols);
    const sheet = document.createElement("canvas"); sheet.width = cols * w; sheet.height = rows * (h + 28);
    const s = sheet.getContext("2d"); s.fillStyle = "#111"; s.fillRect(0, 0, sheet.width, sheet.height);
    const cv = document.getElementById("c");
    P.forEach((p, i) => {
      INTRO.frame(p.t0 + p.duree * 0.6);
      const x = (i % cols) * w, y = Math.floor(i / cols) * (h + 28);
      s.drawImage(cv, x + 2, y + 26, w - 4, h - 4);
      s.fillStyle = "#e8382b"; s.fillRect(x, y, 44, 24);
      s.fillStyle = "#fff"; s.font = "600 15px IText";
      s.fillText(String(i + 1).padStart(2, "0"), x + 10, y + 17);
      s.fillStyle = "#ccc";
      s.fillText(`${p.t0.toFixed(2)} s · ${p.duree.toFixed(2)} s · ${p.transition} · ${p.image || ""}${p.texte ? " « " + p.texte.slice(0, 24) + " »" : ""}`, x + 52, y + 17);
    });
    return sheet.toDataURL("image/jpeg", 0.88);
  });
  const f = path.join(bi, "planche.jpg");
  fs.writeFileSync(f, Buffer.from(url.slice(url.indexOf(",") + 1), "base64"));
  console.log(f);
  await browser.close(); process.exit(0);
}

if (opt("stills")) {
  const sd = path.join(bi, "stills"); fs.mkdirSync(sd, { recursive: true });
  for (const s of opt("stills").split(",")) {
    await p0.evaluate((t) => INTRO.frame(t), +s);
    const f = path.join(sd, `t${(+s).toFixed(2).padStart(5, "0")}.png`);
    await p0.locator("#c").screenshot({ path: f });
    console.log(f);
  }
  await browser.close(); process.exit(0);
}

// rendu : quelques processus en parallèle (375 images, c'est court)
const t0 = Date.now();
const workers = Math.min(+process.env.FACELESS_WORKERS || Math.max(2, Math.floor(os.availableParallelism() / 2)), 6);   // chaque processus garde toutes les images en mémoire
const chunk = Math.ceil(total / workers);
let done = 0;
async function work(w, page, errors) {
  const a = w * chunk, b = Math.min(total, a + chunk);
  if (a >= b) return null;
  const seg = path.join(bi, `seg_${w}.mp4`);
  const enc = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-",
    "-c:v", "libx264", "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-r", String(FPS), "-threads", "1", seg],
  { stdio: ["pipe", "inherit", "inherit"] });
  for (let f = a; f < b; f++) {
    const url = await page.evaluate((t) => { INTRO.frame(t); return document.getElementById("c").toDataURL("image/jpeg", 0.95); }, f / FPS);
    if (errors.length) throw new Error(`image ${f} : ${errors.join("\n")}`);
    if (!enc.stdin.write(Buffer.from(url.slice(url.indexOf(",") + 1), "base64"))) await new Promise((r) => enc.stdin.once("drain", r));
    if (++done % 100 === 0) console.log(`  ${done}/${total} images`);
  }
  enc.stdin.end();
  await new Promise((r, j) => enc.on("close", (c) => (c ? j(new Error("ffmpeg " + c)) : r())));
  return seg;
}
const pages = [{ page: p0, errors: e0 }];
for (let w = 1; w < workers; w++) pages.push(await openPage(browser));
const segs = (await Promise.all(pages.map((p, w) => work(w, p.page, p.errors)))).filter(Boolean);
await browser.close();
const lst = path.join(bi, "segs.txt");
fs.writeFileSync(lst, segs.map((s) => `file '${s.replace(/\\/g, "/")}'`).join("\n"));
const video = path.join(bi, "image.mp4");
const run = (cmd, a) => { const r = spawnSync(cmd, a, { stdio: "inherit" }); if (r.status) { console.error(`✗ ${cmd} ${a.slice(0, 3).join(" ")}…`); process.exit(1); } };
run("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", video]);
segs.forEach((s) => fs.unlinkSync(s)); fs.unlinkSync(lst);
console.log(`image : ${total} images en ${((Date.now() - t0) / 1000).toFixed(0)} s`);

// son : musique de l'épisode + bruitages calés sur les coupes
if (flag("muet")) {
  run("ffmpeg", ["-y", "-loglevel", "error", "-i", video, "-f", "lavfi", "-t", String(meta.duree), "-i", "anullsrc=r=48000:cl=stereo",
    "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-shortest", out]);
} else {
  fs.writeFileSync(path.join(bi, "evenements.json"), JSON.stringify({ duree: total / FPS, sons: meta.sons }, null, 1));
  run(process.platform === "win32" ? "python" : "python3", [path.join(here, "intro_audio.py"), slug]);
  run("ffmpeg", ["-y", "-loglevel", "error", "-i", video, "-i", path.join(bi, "intro.wav"),
    "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-ac", "2", "-shortest", out]);
  fs.writeFileSync(stamp, JSON.stringify({ hash, duree: total / FPS }));
}
fs.unlinkSync(video);
console.log(`✓ intro : ${out} (${(total / FPS).toFixed(1)} s)`);
