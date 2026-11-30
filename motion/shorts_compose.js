// Composition verticale 1080×1920 d'un Short à partir de la vidéo longue (option A : recadrage).
// La scène 16:9 est rendue par le moteur habituel (canvas #c), puis composée dans #v :
// fond flou, accroche en haut, scène au centre, gros sous-titres mot à mot, appel à la vidéo complète.
/* global M */
const SH = (window.SH = {});
SH.W = 1080; SH.H = 1920;
SH.v = document.getElementById("v") || M.canvas;      // mode natif : la scène est déjà en 1080×1920
SH.vctx = SH.v.getContext("2d");
SH.tiny = Object.assign(document.createElement("canvas"), { width: 36, height: 64 });

/** Résout les passages (repères de narration) et prépare sous-titres + correspondance des temps. */
SH.setup = (def) => {
  SH.def = def;
  SH.segs = def.ranges.map((r) => {
    const t0 = M.cue(r.from[0], r.from[1], r.from[2] || {}) - (r.pre ?? 0.15);
    const t1 = M.cue(r.to[0], r.to[1], { end: true, ...(r.to[2] || {}) }) + (r.post ?? 0.45);
    return { t0, t1 };
  });
  let acc = 0;
  SH.segs.forEach((s) => { s.o = acc; acc += s.t1 - s.t0; });
  SH.dur = acc;
  // image de départ : si un plan commence peu après le début du passage, on démarre directement dessus
  SH.segs.forEach((g) => {
    const sh = M.shots.find((x) => x.t0 >= g.t0 && x.t0 <= g.t0 + 0.9);
    g.v0 = sh ? sh.t0 + 0.02 : g.t0;
  });
  M.noChapter = true;                                   // pas de « CHAPITRE N » dans un Short
  // un plan qui commence juste avant/au début d'un passage ne fait pas de transition depuis le plan précédent
  M.trSkip = (shotT0, t) => SH.segs.some((g) => t >= g.t0 && t < g.t1 && shotT0 >= g.t0 - 1.5 && shotT0 <= g.t0 + 0.9);
  // mots du passage, sur le temps du Short
  const words = [];
  for (const sc of TIMELINE.scenes) for (const w of sc.words) {
    const s = SH.segs.find((g) => w.s >= g.t0 && w.e <= g.t1 + 0.05);
    if (!s) continue;
    const txt = w.w.replace(/-+$/, "");
    if (!/[0-9A-Za-zÀ-ÿ]/.test(txt)) {                 // ponctuation seule (« ») : collée au mot voisin
      if (words.length && /»|\.|,|!|\?/.test(txt)) words[words.length - 1].w += txt.includes("»") ? " »" : txt;
      continue;
    }
    words.push({ w: txt, s: w.s - s.t0 + s.o, e: w.e - s.t0 + s.o });
  }
  // groupes de 1 à 3 mots (≤ 18 caractères), coupés sur la ponctuation
  SH.groups = [];
  let cur = [];
  words.forEach((w, i) => {
    cur.push(w);
    const len = cur.reduce((a, x) => a + x.w.length + 1, 0);
    const next = words[i + 1];
    if (!next || /[.,;:!?…»]$/.test(w.w) || cur.length >= 3 || len > 14 || next.s - w.e > 0.35) { SH.groups.push(cur); cur = []; }
  });
  SH.groups.forEach((g, i) => { g.t0 = g[0].s; g.t1 = SH.groups[i + 1] ? SH.groups[i + 1][0].s : SH.dur; });
  return { segs: SH.segs.map(({ t0, t1 }) => ({ t0, t1 })), dur: SH.dur };
};

SH.globalTime = (t) => {
  for (const s of SH.segs) if (t < s.o + (s.t1 - s.t0)) return Math.max(s.v0, s.t0 + (t - s.o));
  const l = SH.segs[SH.segs.length - 1]; return l.t1 - 1 / M.fps;
};

const up = (w) => w.toLocaleUpperCase("fr-FR");

SH.renderFrame = (f) => {
  const t = f / M.fps, g = SH.globalTime(t);
  M.renderFrame(Math.round(g * M.fps));               // scène dans #c (sous-titres du moteur désactivés)
  const ctx = SH.vctx, C = M.C, src = M.canvas;
  if (SH.def.native) return SH.overlay(ctx, t, 1230);
  // fond : la même image, très floue et assombrie (réduction 36×64 puis agrandissement)
  const tc = SH.tiny.getContext("2d");
  tc.drawImage(src, 656, 0, 607, 1080, 0, 0, 36, 64);      // bande centrale au format 9:16
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
  ctx.drawImage(SH.tiny, 0, 0, SH.W, SH.H); ctx.fillStyle = "rgba(10,10,10,0.62)"; ctx.fillRect(0, 0, SH.W, SH.H); ctx.restore();
  // scène au centre (zoom 1,12 : on rogne légèrement les bords)
  const z = 1.12, w = SH.W * z, h = w * 1080 / 1920, x = (SH.W - w) / 2, y = 560;
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 40;
  ctx.fillStyle = "#000"; ctx.fillRect(0, y, SH.W, h); ctx.shadowColor = "transparent";
  ctx.beginPath(); ctx.rect(0, y, SH.W, h); ctx.clip();
  ctx.drawImage(src, x, y, w, h); ctx.restore();
  M.line(ctx, 0, y, SH.W, y, 1, { col: "rgba(242,240,234,.12)", w: 2 });
  M.line(ctx, 0, y + h, SH.W, y + h, 1, { col: "rgba(242,240,234,.12)", w: 2 });
  // accroche (en haut)
  const d = SH.def;
  M.line(ctx, 90, 222, 90 + 60 * M.p(t, 0.1, 0.6, M.e.outExpo), 222, 1, { col: C.red, w: 5 });
  M.txt(ctx, d.kicker, 170, 232, { size: 30, w: 700, fam: "t", ls: 6, col: C.beige, a: M.p(t, 0.1, 0.5) });
  d.title.forEach((line, i) => {
    const parts = line.split("*");                       // *mot* = en rouge
    const lw = parts.reduce((w, p2) => w + (p2 ? M.measure(ctx, p2, { size: 84, w: 900, ls: 1 }) : 0), 0);
    const fs = 84 * Math.min(1, 900 / lw);              // ligne trop longue : on réduit la taille
    let xx = 90;
    parts.forEach((p, k) => {
      if (!p) return;
      const o = { size: fs, w: 900, ls: 1, col: k % 2 ? C.redHi : C.white, a: M.p(t, 0.15 + i * 0.18 + k * 0.05, 0.5), shadow: 18 };
      M.txt(ctx, p, xx, 340 + i * 98 + (1 - M.p(t, 0.15 + i * 0.18, 0.5)) * 30, o);
      xx += M.measure(ctx, p, o);
    });
  });
  SH.overlay(ctx, t, y + h + 26);
};

/** Gros sous-titres mot à mot, appel à la vidéo complète, barre de progression. */
SH.overlay = (ctx, t, ctaY) => {
  const C = M.C;
  // sous-titres : gros, mot à mot, mot prononcé en rouge
  const gr = SH.groups.find((x) => t >= x.t0 - 0.02 && t < x.t1);
  if (gr && t < SH.dur - 0.05) {
    const o = { size: 84, w: 900, ls: 0.5 };
    const pop = 0.9 + 0.1 * M.p(t, gr.t0, 0.12, M.e.outBack);
    const txts = gr.map((x) => up(x.w));
    const sp = M.measure(ctx, " ", o), ws = txts.map((s) => M.measure(ctx, s, o));
    const tot = ws.reduce((a, b) => a + b, 0) + sp * (txts.length - 1);
    const fit = Math.min(1, 960 / tot);                 // groupe trop large : on réduit
    ctx.save(); ctx.translate(540, 1450); ctx.scale(pop * fit, pop * fit);
    let xx = -tot / 2;
    gr.forEach((x, k) => {
      const on = t >= x.s - 0.02 && t < x.e + 0.08;
      M.txt(ctx, txts[k], xx, 0, { ...o, stroke: "#000", sw: 14 });
      M.txt(ctx, txts[k], xx, 0, { ...o, col: on ? C.redHi : C.white });
      xx += ws[k] + sp;
    });
    ctx.restore();
  }
  // appel à la vidéo complète (3 dernières secondes)
  const ae = M.p(t, SH.dur - 3.2, 0.5, M.e.outBack);
  if (ae > 0) {
    ctx.save(); ctx.globalAlpha = ae;
    M.rrect(ctx, 250, ctaY, 580, 74, 37, { fill: C.red });
    M.txt(ctx, "▶  L'HISTOIRE COMPLÈTE SUR LA CHAÎNE", 540, ctaY + 47, { size: 26, w: 800, ls: 2, al: "center" });
    ctx.restore();
  }
  // barre de progression
  ctx.fillStyle = "rgba(242,240,234,.12)"; ctx.fillRect(0, 1912, SH.W, 8);
  ctx.fillStyle = C.red; ctx.fillRect(0, 1912, SH.W * Math.min(1, t / SH.dur), 8);
};
