// Miniatures YouTube (1280×720) : pages HTML écrites par Claude d'après un modèle → PNG.
//   node motion/miniature.mjs <slug>               toutes les pages episodes/<slug>/miniature/*.html
//   node motion/miniature.mjs <slug> choc-v2       une seule (nom sans .html)
//
// Dans la page : polices IDisp (Inter Display) et IText (Inter), graisses 300 à 900, chargées automatiquement ;
// images de l'épisode en chemin relatif (ex. <img src="fond.jpg"> pour episodes/<slug>/miniature/fond.jpg) ;
// pictogrammes et cartes : <script src="../../../motion/build/static.js"></script> → window.ICONS (SVG lucide), window.GEO
// Sorties : episodes/<slug>/out/miniatures/<nom>.png (ou .jpg si le PNG dépasse 2 Mo, limite YouTube)
//          + <nom>_petit.png : la miniature à la taille où on la voit sur YouTube (lisibilité).
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const [slug, only] = process.argv.slice(2);
if (!slug) { console.error("usage : node motion/miniature.mjs <slug> [nom]"); process.exit(1); }
const src = path.join(root, "episodes", slug, "miniature");
const out = path.join(root, "episodes", slug, "out", "miniatures");
const pages = fs.existsSync(src) ? fs.readdirSync(src).filter((f) => f.endsWith(".html") && (!only || f === `${only}.html`)).sort() : [];
if (!pages.length) { console.error(`aucune page ${only ? only + ".html" : "*.html"} dans ${path.relative(root, src)}`); process.exit(1); }
fs.mkdirSync(out, { recursive: true });

const FONT_DIR = path.join(root, "assets", "fonts", "inter");
const FONTS = [[300, "Light"], [400, "Regular"], [500, "Medium"], [600, "SemiBold"], [700, "Bold"], [800, "ExtraBold"], [900, "Black"]];
const css = [["IDisp", "InterDisplay"], ["IText", "Inter"]].flatMap(([fam, file]) => FONTS.map(([w, n]) =>
  `@font-face{font-family:${fam};font-weight:${w};src:url("${pathToFileURL(path.join(FONT_DIR, `${file}-${n}.otf`)).href}")}`)).join("\n");
const LIMIT = 2 * 1024 * 1024;

const browser = await chromium.launch({ args: ["--disable-web-security", "--allow-file-access-from-files"] });
let failed = 0;
for (const f of pages) {
  const name = f.replace(/\.html$/, "");
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  page.on("requestfailed", (r) => errors.push(`fichier introuvable : ${decodeURIComponent(r.url())}`));
  await page.addInitScript((c) => {
    document.addEventListener("DOMContentLoaded", () => { const s = document.createElement("style"); s.textContent = c; document.head.prepend(s); });
  }, css);
  await page.goto(pathToFileURL(path.join(src, f)).href, { waitUntil: "load" });
  await page.evaluate(async () => {
    for (const w of [300, 400, 500, 600, 700, 800, 900]) await Promise.all([document.fonts.load(`${w} 50px IDisp`), document.fonts.load(`${w} 50px IText`)]);
    await document.fonts.ready;
    if (window.MINIATURE_READY) await window.MINIATURE_READY;         // promesse facultative (dessin asynchrone)
  });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > 1280 || document.documentElement.scrollHeight > 720);
  let file = path.join(out, `${name}.png`);
  await page.screenshot({ path: file, clip: { x: 0, y: 0, width: 1280, height: 720 } });
  if (fs.statSync(file).size > LIMIT) {
    fs.unlinkSync(file);
    file = path.join(out, `${name}.jpg`);
    await page.screenshot({ path: file, type: "jpeg", quality: 90, clip: { x: 0, y: 0, width: 1280, height: 720 } });
  }
  for (const old of [`${name}.png`, `${name}.jpg`].map((x) => path.join(out, x))) if (old !== file && fs.existsSync(old)) fs.unlinkSync(old);
  // aperçu à la taille d'une miniature dans les suggestions YouTube (≈ 246×138) puis agrandi ×2 pour l'examiner
  const small = await browser.newPage({ viewport: { width: 492, height: 276 } });
  await small.setContent(`<body style="margin:0;background:#0f0f0f"><img src="data:image/${file.endsWith(".jpg") ? "jpeg" : "png"};base64,${fs.readFileSync(file).toString("base64")}"
    style="width:246px;height:138px;transform:scale(2);transform-origin:0 0;border-radius:4px"></body>`);
  await small.waitForLoadState("load");
  await small.screenshot({ path: path.join(out, `${name}_petit.png`) });
  await small.close();
  await page.close();
  const kb = Math.round(fs.statSync(file).size / 1024);
  if (errors.length) { failed++; console.log(`✗ ${f} :\n  ${errors.join("\n  ")}`); }
  else console.log(`✓ ${path.relative(root, file)} (${kb} Ko)${overflow ? "  ⚠ du contenu dépasse le cadre 1280×720" : ""}`);
}
await browser.close();
process.exit(failed ? 1 : 0);
