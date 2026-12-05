// Moteur de motion design (Canvas 2D, rendu image par image, déterministe).
// Une vidéo = une liste de « plans » (shots) placés sur la timeline de la narration.
/* global TIMELINE, GEO, ICONS */
const M = (window.M = {});
[M.W, M.H] = window.MOTION_SIZE || [1920, 1080]; M.fps = TIMELINE.fps;   // 1080×1920 pour les Shorts natifs
M.TAIL = 0;                                  // secondes ajoutées après la narration (écran de fin)
M.C = { black: "#101010", white: "#F2F0EA", anth: "#292929", red: "#A52A2A", beige: "#C8B99D",
  grey: "#8C8981", dim: "#4A4844", line: "#2F2F2F", redHi: "#C2413A" };
M.SFX = []; M.MUSIC = []; M.shots = [];

// ---------- maths & easing ---------------------------------------------------
M.clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
M.lerp = (a, b, p) => a + (b - a) * p;
M.e = {
  lin: (x) => x,
  outCubic: (x) => 1 - (1 - x) ** 3,
  inCubic: (x) => x ** 3,
  inOutCubic: (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2),
  outExpo: (x) => (x >= 1 ? 1 : 1 - 2 ** (-10 * x)),
  inOutSine: (x) => -(Math.cos(Math.PI * x) - 1) / 2,
  outBack: (x) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2,
  outQuart: (x) => 1 - (1 - x) ** 4,
};
/** progression 0→1 entre t0 et t0+d */
M.p = (t, t0, d, ease = M.e.outCubic) => {
  const x = M.clamp((t - t0) / Math.max(d, 1e-6));
  // avant le départ : exactement 0 (outBack(0) vaut -2e-16 ; une opacité négative est ignorée par le canvas
  // et l'élément s'affichait alors en entier avant son heure)
  return x <= 0 ? 0 : x >= 1 ? 1 : ease(x);
};
/** opacité : monte à t0 (durée fi), redescend avant t1 (durée fo) */
M.env = (t, t0, t1, fi = 0.4, fo = 0.4) =>
  Math.min(M.p(t, t0, fi, M.e.inOutSine), 1 - M.p(t, t1 - fo, fo, M.e.inOutSine));
M.rng = (seed) => () => {
  seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
M.hash = (n) => { const r = M.rng(n * 9973 + 17); return r(); };
// séparateur de milliers : espace normale (l'espace fine insécable U+202F n'existe pas dans Inter)
M.num = (v, dec = 0) => v.toLocaleString("fr-FR", { minimumFractionDigits: dec, maximumFractionDigits: dec }).replace(/[\u202f\u00a0]/g, " ");

// ---------- narration : repères (cues) ---------------------------------------
const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/œ/g, "oe").match(/[a-z0-9]+/g) || [];
M.scene = {};
for (const sc of TIMELINE.scenes) {
  const toks = [];
  sc.words.forEach((w, i) => norm(w.w).forEach((tk) => toks.push({ tk, i })));
  M.scene[sc.id] = { ...sc, toks, end: sc.start + sc.dur };
}
M.END = TIMELINE.duration;
/** Temps global (s) du début d'une expression prononcée dans une scène. Erreur si absente. */
M.cue = (sid, phrase, { end = false, occ = 0, after = 0 } = {}) => {
  const sc = M.scene[sid];
  const q = norm(phrase);
  let found = -1, n = 0;
  for (let k = 0; k + q.length <= sc.toks.length; k++) {
    if (sc.words[sc.toks[k].i].s < after) continue;
    if (q.every((tk, j) => sc.toks[k + j].tk === tk)) {
      if (n++ === occ) { found = k; break; }
    }
  }
  if (found < 0) throw new Error(`repère introuvable [${sid}] « ${phrase} »`);
  const w = sc.words[sc.toks[found + (end ? q.length - 1 : 0)].i];
  return end ? w.e : w.s;
};
M.cues = (sid) => (phrase, o) => M.cue(sid, phrase, o);

// ---------- audio (déclarés une fois, mixés par mix.py) ------------------------
/** Effet sonore à t (s). o.len : durée (boucle si le son est plus court), o.fo : fondu de sortie. */
M.sfx = (name, t, db = 0, o = {}) => { M.SFX.push({ name, t: +t.toFixed(3), db, ...o }); };
M.music = (track, t0, t1, db = 0, fi = 1.5, fo = 2) => M.MUSIC.push({ track, t0, t1, db, fi, fo });

// ---------- plans --------------------------------------------------------------
/** shot({t0, draw(ctx, t, s), tin:{type, dur, ...}}) — t1 = début du plan suivant */
M.shot = (o) => { M.shots.push({ tin: { type: "cut", dur: 0 }, ...o }); };

// ---------- texte --------------------------------------------------------------
M.font = (o) => `${o.w || 600} ${o.size || 40}px ${o.fam === "t" ? "IText" : "IDisp"}`;
M.txt = (ctx, s, x, y, o = {}) => {
  ctx.save();
  ctx.font = M.font(o);
  ctx.letterSpacing = `${o.ls || 0}px`;
  ctx.textAlign = o.al || "left";
  ctx.textBaseline = o.base || "alphabetic";
  ctx.globalAlpha *= o.a ?? 1;
  if (o.shadow) { ctx.shadowColor = "rgba(0,0,0,.75)"; ctx.shadowBlur = o.shadow; }
  if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.sw || 2; ctx.strokeText(s, x, y); }
  else { ctx.fillStyle = o.col || M.C.white; ctx.fillText(s, x, y); }
  ctx.restore();
};
M.measure = (ctx, s, o = {}) => {
  ctx.save(); ctx.font = M.font(o); ctx.letterSpacing = `${o.ls || 0}px`;
  const w = ctx.measureText(s).width; ctx.restore(); return w;
};
/**
 * Mots qui apparaissent un à un (fondu + montée). o.hl : liste de mots (ou indices) en rouge.
 * o.at : tableau de temps d'apparition par mot (sinon t0 + i*stagger).
 */
M.words = (ctx, s, x, y, t, t0, o = {}) => {
  const ws = s.split(" ");
  const sp = M.measure(ctx, " ", o);
  const widths = ws.map((w) => M.measure(ctx, w, o));
  const total = widths.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  let cx = o.al === "center" ? x - total / 2 : o.al === "right" ? x - total : x;
  const st = o.stagger ?? 0.06, d = o.dur ?? 0.5, rise = o.rise ?? 18;
  ws.forEach((w, i) => {
    const ti = o.at ? o.at[i] : t0 + i * st;
    const p = M.p(t, ti, d);
    const red = o.hl && (o.hl.includes(i) || o.hl.includes(w.replace(/[.,;:!?»«]/g, "")));
    if (p > 0) M.txt(ctx, w, cx, y + (1 - p) * rise, { ...o, al: "left", a: (o.a ?? 1) * p, col: red ? M.C.red : o.col });
    cx += widths[i] + sp;
  });
  return total;
};
/** Lettres qui entrent une à une (titres). */
M.chars = (ctx, s, x, y, t, t0, o = {}) => {
  const st = o.stagger ?? 0.035, d = o.dur ?? 0.6;
  const chs = [...s];
  const ws = chs.map((c) => M.measure(ctx, c, { ...o, ls: 0 }));
  const ls = o.ls || 0;
  const total = ws.reduce((a, b) => a + b, 0) + ls * (chs.length - 1);
  let cx = o.al === "center" ? x - total / 2 : o.al === "right" ? x - total : x;
  chs.forEach((c, i) => {
    const p = M.p(t, t0 + i * st, d, o.ease || M.e.outExpo);
    if (p > 0) M.txt(ctx, c, cx, y + (1 - p) * (o.rise ?? 40), { ...o, ls: 0, al: "left", a: (o.a ?? 1) * p });
    cx += ws[i] + ls;
  });
  return total;
};
/** Révélation par masque gauche→droite. */
M.wipe = (ctx, p, x, y, w, h, fn) => {
  if (p <= 0) return;
  ctx.save(); ctx.beginPath(); ctx.rect(x, y, w * p, h); ctx.clip(); fn(); ctx.restore();
};
/** Compteur animé (nombre formaté fr-FR). */
M.counter = (ctx, from, to, p, x, y, o = {}) => {
  const v = M.lerp(from, to, p);
  const s = (o.pre || "") + M.num(o.dec ? v : Math.round(v), o.dec || 0) + (o.suf || "");
  M.txt(ctx, s, x, y, o);
  return s;
};

// ---------- formes -------------------------------------------------------------
M.line = (ctx, x1, y1, x2, y2, p = 1, o = {}) => {
  if (p <= 0) return;
  ctx.save(); ctx.strokeStyle = o.col || M.C.white; ctx.lineWidth = o.w || 2; ctx.lineCap = "round";
  ctx.globalAlpha *= o.a ?? 1; if (o.dash) ctx.setLineDash(o.dash);
  ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(M.lerp(x1, x2, p), M.lerp(y1, y2, p)); ctx.stroke(); ctx.restore();
};
/** Courbe de Bézier quadratique dessinée progressivement (+ flèche optionnelle). Renvoie la tête. */
M.curve = (ctx, a, b, bend, p, o = {}) => {
  if (p <= 0) return a;
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const c = [mx - dy * bend, my + dx * bend];
  const pt = (u) => [(1 - u) ** 2 * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0],
    (1 - u) ** 2 * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1]];
  ctx.save(); ctx.strokeStyle = o.col || M.C.white; ctx.lineWidth = o.w || 2; ctx.lineCap = "round";
  ctx.globalAlpha *= o.a ?? 1; if (o.dash) { ctx.setLineDash(o.dash); ctx.lineDashOffset = o.dashOff || 0; }
  ctx.beginPath(); ctx.moveTo(...a);
  const n = 48; let head = a;
  for (let i = 1; i <= n * p; i++) { head = pt(i / n); ctx.lineTo(...head); }
  head = pt(p); ctx.lineTo(...head); ctx.stroke();
  if (o.arrow && p > 0.05) {
    const prev = pt(Math.max(0, p - 0.03)); const ang = Math.atan2(head[1] - prev[1], head[0] - prev[0]);
    ctx.setLineDash([]); ctx.beginPath();
    ctx.moveTo(head[0] - 14 * Math.cos(ang - 0.45), head[1] - 14 * Math.sin(ang - 0.45));
    ctx.lineTo(...head);
    ctx.lineTo(head[0] - 14 * Math.cos(ang + 0.45), head[1] - 14 * Math.sin(ang + 0.45)); ctx.stroke();
  }
  ctx.restore(); return head;
};
M.rrect = (ctx, x, y, w, h, r, o = {}) => {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r);
  if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
  if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.w || 2; if (o.dash) ctx.setLineDash(o.dash); ctx.stroke(); }
  ctx.restore();
};
M.circle = (ctx, x, y, r, o = {}) => {
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
  if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
  if (o.stroke) { ctx.strokeStyle = o.stroke; ctx.lineWidth = o.w || 2; if (o.dash) ctx.setLineDash(o.dash); ctx.stroke(); }
  ctx.restore();
};
/** Arc de cercle progressif (jauges, anneaux). */
M.ring = (ctx, x, y, r, a0, a1, p, o = {}) => {
  if (p <= 0) return;
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.strokeStyle = o.col || M.C.white; ctx.lineWidth = o.w || 6;
  ctx.lineCap = o.cap || "butt"; ctx.beginPath(); ctx.arc(x, y, r, a0, M.lerp(a0, a1, p)); ctx.stroke(); ctx.restore();
};
/** Repère pulsant (carte). */
M.pin = (ctx, x, y, t, t0, o = {}) => {
  const p = M.p(t, t0, 0.5, M.e.outBack);
  if (p <= 0) return;
  const col = o.col || M.C.red;
  const ph = ((t - t0) % 1.8) / 1.8;
  M.circle(ctx, x, y, (o.r || 7) + ph * 26, { stroke: col, w: 2, a: (1 - ph) * 0.7 * (o.a ?? 1) });
  M.circle(ctx, x, y, (o.r || 7) * p, { fill: col, a: o.a ?? 1 });
  M.circle(ctx, x, y, (o.r || 7) * p * 0.42, { fill: M.C.white, a: o.a ?? 1 });
  if (o.label) {
    const lp = M.p(t, t0 + 0.2, 0.5);
    const lx = x + (o.dx ?? 18), ly = y + (o.dy ?? 6);
    M.txt(ctx, o.label, lx, ly, { size: o.size || 26, w: 700, ls: 2, col: o.lcol || M.C.white, a: lp * (o.a ?? 1), al: o.al || "left", shadow: 8 });
    if (o.sub) M.txt(ctx, o.sub, lx, ly + 28, { size: 20, w: 500, fam: "t", ls: 1, col: M.C.beige, a: lp * (o.a ?? 1), al: o.al || "left", shadow: 8 });
  }
};

// ---------- pictogrammes (Lucide) ------------------------------------------------
M._icons = {};
M.iconPre = (name, col, sw = 1.5) => {
  const k = `${name}|${col}|${sw}`;
  if (M._icons[k]) return M._icons[k];
  const svg = ICONS[name];
  if (!svg) throw new Error(`pictogramme inconnu : ${name}`);
  const s = svg.replace(/currentColor/g, col).replace(/stroke-width="[\d.]+"/, `stroke-width="${sw}"`)
    .replace(/width="24"/, 'width="240"').replace(/height="24"/, 'height="240"');
  const img = new Image(); img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
  M._icons[k] = img; return img;
};
M.icon = (ctx, name, x, y, size, o = {}) => {
  const img = M.iconPre(name, o.col || M.C.white, o.sw || 1.5);
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  ctx.drawImage(img, x - size / 2, y - size / 2, size, size); ctx.restore();
};

// ---------- fonds & rendu « pellicule » -----------------------------------------------
M.bg = (ctx, t, o = {}) => {
  ctx.fillStyle = o.base || M.C.black; ctx.fillRect(0, 0, M.W, M.H);
  const g = ctx.createRadialGradient(M.W * (0.5 + 0.08 * Math.sin(t * 0.07)), M.H * 0.42, 50, M.W / 2, M.H / 2, M.W * 0.75);
  g.addColorStop(0, o.glow || "rgba(60,56,50,0.42)"); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g; ctx.fillRect(0, 0, M.W, M.H);
  if (o.grid) {
    ctx.save(); ctx.strokeStyle = "rgba(242,240,234,0.035)"; ctx.lineWidth = 1;
    const s = o.grid === true ? 80 : o.grid, off = (t * (o.gridSpeed ?? 6)) % s;
    ctx.beginPath();
    for (let x = -off; x < M.W; x += s) { ctx.moveTo(x, 0); ctx.lineTo(x, M.H); }
    for (let y = 0; y < M.H; y += s) { ctx.moveTo(0, y); ctx.lineTo(M.W, y); }
    ctx.stroke(); ctx.restore();
  }
};
/** Particules de poussière en suspension (profondeur). */
M.dust = (ctx, t, o = {}) => {
  const n = o.n || 60, r = M.rng(o.seed || 7);
  ctx.save();
  for (let i = 0; i < n; i++) {
    const x0 = r() * M.W, y0 = r() * M.H, z = 0.3 + r() * 0.7, sp = 6 + r() * 14;
    const x = (x0 + t * sp * z * (o.dx ?? 1)) % M.W, y = (y0 - t * sp * 0.4 * z + M.H * 10) % M.H;
    ctx.globalAlpha = (o.a ?? 0.25) * z * (0.6 + 0.4 * Math.sin(t * 0.8 + i));
    ctx.fillStyle = o.col || M.C.beige; ctx.beginPath(); ctx.arc(x, y, 1 + z * 2.2, 0, 7); ctx.fill();
  }
  ctx.restore();
};
/** Teinte d'ambiance : vintage (sépia), froid (affaire Brésil), chaud (coucher de soleil). */
M.look = (ctx, kind, t, amt = 1) => {
  ctx.save();
  if (kind === "vintage") {
    ctx.globalCompositeOperation = "color"; ctx.globalAlpha = 0.55 * amt; ctx.fillStyle = "#8a6f4b"; ctx.fillRect(0, 0, M.W, M.H);
    ctx.globalCompositeOperation = "multiply"; ctx.globalAlpha = (0.18 + 0.03 * Math.sin(t * 23)) * amt;
    ctx.fillStyle = "#C8B99D"; ctx.fillRect(0, 0, M.W, M.H);
  } else if (kind === "cold") {
    ctx.globalCompositeOperation = "color"; ctx.globalAlpha = 0.35 * amt; ctx.fillStyle = "#3f4a55"; ctx.fillRect(0, 0, M.W, M.H);
  } else if (kind === "warm") {
    ctx.globalCompositeOperation = "soft-light"; ctx.globalAlpha = 0.45 * amt; ctx.fillStyle = "#c9733f"; ctx.fillRect(0, 0, M.W, M.H);
  }
  ctx.restore();
};

// ---------- transitions entre plans -----------------------------------------------
const mk = () => { const c = document.createElement("canvas"); c.width = M.W; c.height = M.H; return c; };
M._A = mk(); M._B = mk();
const smear = (ctx, src, dx, dy, n = 8) => {
  for (let i = 0; i < n; i++) {
    const k = n === 1 ? 0 : i / (n - 1) - 0.5;
    ctx.globalAlpha = 1 / (i + 1);
    ctx.drawImage(src, dx * k, dy * k);
  }
  ctx.globalAlpha = 1;
};
M.TR = {
  fade: (ctx, A, B, p) => { ctx.drawImage(A, 0, 0); ctx.globalAlpha = p; ctx.drawImage(B, 0, 0); ctx.globalAlpha = 1; },
  black: (ctx, A, B, p) => {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, M.W, M.H);
    if (p < 0.5) { ctx.globalAlpha = 1 - p * 2; ctx.drawImage(A, 0, 0); } else { ctx.globalAlpha = p * 2 - 1; ctx.drawImage(B, 0, 0); }
    ctx.globalAlpha = 1;
  },
  zoom: (ctx, A, B, p) => {
    const sa = 1 + 0.35 * p, sb = 0.86 + 0.14 * p;
    ctx.fillStyle = M.C.black; ctx.fillRect(0, 0, M.W, M.H);
    ctx.save(); ctx.globalAlpha = 1 - p; ctx.translate(M.W / 2, M.H / 2); ctx.scale(sa, sa); ctx.drawImage(A, -M.W / 2, -M.H / 2); ctx.restore();
    ctx.save(); ctx.globalAlpha = p; ctx.translate(M.W / 2, M.H / 2); ctx.scale(sb, sb); ctx.drawImage(B, -M.W / 2, -M.H / 2); ctx.restore();
  },
  push: (ctx, A, B, p, o) => {
    const dir = o.dir || "left";
    const vx = dir === "left" ? -1 : dir === "right" ? 1 : 0, vy = dir === "up" ? -1 : dir === "down" ? 1 : 0;
    const blur = Math.sin(p * Math.PI) * 140;
    ctx.fillStyle = M.C.black; ctx.fillRect(0, 0, M.W, M.H);
    ctx.save(); ctx.translate(vx * M.W * p, vy * M.H * p); smear(ctx, A, vx * blur, vy * blur, 6); ctx.restore();
    ctx.save(); ctx.translate(-vx * M.W * (1 - p), -vy * M.H * (1 - p)); smear(ctx, B, vx * blur, vy * blur, 6); ctx.restore();
  },
  whip: (ctx, A, B, p, o) => {             // flou directionnel
    const s = Math.sin(p * Math.PI) * (o.amount || 420), v = o.dir === "up" ? [0, 1] : [1, 0];
    const src = p < 0.5 ? A : B;
    ctx.fillStyle = M.C.black; ctx.fillRect(0, 0, M.W, M.H);
    ctx.save(); const off = (p < 0.5 ? -1 : 1) * (1 - Math.abs(p - 0.5) * 2) * 120;
    ctx.translate(v[0] * off, v[1] * off); smear(ctx, src, v[0] * s, v[1] * s, 10); ctx.restore();
  },
  wipe: (ctx, A, B, p, o) => {             // masque diagonal avec liseré rouge
    ctx.drawImage(A, 0, 0);
    const x = M.lerp(-M.H * 0.4, M.W + M.H * 0.4, p), sk = M.H * 0.35;
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - sk, 0); ctx.lineTo(-10, 0); ctx.lineTo(-10, M.H); ctx.lineTo(x + sk, M.H); ctx.closePath(); ctx.clip();
    ctx.drawImage(B, 0, 0); ctx.restore();
    M.line(ctx, x - sk, 0, x + sk, M.H, 1, { col: o.col || M.C.red, w: 6 });
  },
  iris: (ctx, A, B, p, o) => {
    ctx.drawImage(A, 0, 0);
    ctx.save(); ctx.beginPath(); ctx.arc(o.x ?? M.W / 2, o.y ?? M.H / 2, p * 2300, 0, 7); ctx.clip(); ctx.drawImage(B, 0, 0); ctx.restore();
  },
};

// ---------- grain, vignette ----------------------------------------------------------
M._grain = [...Array(6)].map((_, k) => {
  const c = document.createElement("canvas"); c.width = 640; c.height = 360;
  const g = c.getContext("2d"), im = g.createImageData(640, 360), r = M.rng(k + 1);
  for (let i = 0; i < im.data.length; i += 4) { const v = r() * 255; im.data[i] = im.data[i + 1] = im.data[i + 2] = v; im.data[i + 3] = 255; }
  g.putImageData(im, 0, 0); return c;
});
M._vig = (() => {
  const c = mk(), g = c.getContext("2d");
  const gr = g.createRadialGradient(M.W / 2, M.H / 2, M.H * 0.35, M.W / 2, M.H / 2, M.W * 0.72);
  gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,0.62)");
  g.fillStyle = gr; g.fillRect(0, 0, M.W, M.H); return c;
})();
M.post = (ctx, f, o = {}) => {
  ctx.drawImage(M._vig, 0, 0);
  ctx.save(); ctx.globalCompositeOperation = "overlay"; ctx.globalAlpha = o.grain ?? 0.09;
  ctx.imageSmoothingEnabled = false; ctx.drawImage(M._grain[f % 6], 0, 0, M.W, M.H); ctx.restore();
};

// ---------- sous-titres -----------------------------------------------------------------
M.SUB = { hl: [], y: 1000, size: 40, off: [] };
/** Masque les sous-titres entre t0 et t1 (cartons titres). */
M.subOff = (t0, t1) => M.SUB.off.push([t0, t1]);
M.buildSubs = () => {
  const groups = [];
  for (const sc of TIMELINE.scenes) {
    let cur = [];
    const flush = () => { if (cur.length) groups.push(cur); cur = []; };
    sc.words.forEach((w, i) => {
      const prevEnd = i ? sc.words[i - 1].w : ".";
      const sentenceStart = /[.?!…]$/.test(prevEnd) || i === 0;
      let text = w.w.replace(/-$/, "").replace(/--$/, "");
      if (sentenceStart && /^[a-zà-ÿ]/.test(text)) text = text[0].toUpperCase() + text.slice(1);
      if (cur.length && w.s - cur[cur.length - 1].e > 0.7) flush();
      cur.push({ text, s: w.s, e: w.e });
      const len = cur.reduce((a, x) => a + x.text.length + 1, 0);
      // mots restants avant la fin de la phrase : on n'en laisse jamais 1 ou 2 orphelins
      let rest = 0;
      for (let k = i + 1; k < sc.words.length; k++) { rest++; if (/[.?!…:]$/.test(sc.words[k].w)) break; }
      const orphan = rest > 0 && rest <= 2 && len < 84;
      if (/[.?!…:]$/.test(text) || (len > 64 && !orphan) || (/[,;]$/.test(text) && len > 34 && !orphan)) flush();
    });
    flush();
  }
  groups.forEach((g, i) => {
    g.t0 = g[0].s - 0.08;
    const next = groups[i + 1];
    g.t1 = Math.min(g[g.length - 1].e + 0.45, next ? next[0].s - 0.1 : 1e9);
  });
  M._subs = groups;
};
M.isHL = (w) => /\d/.test(w) || M.SUB.hl.some((k) => w.toLowerCase().replace(/[.,;:!?«»"]/g, "").startsWith(k));
M.drawSubs = (ctx, t) => {
  if (M.SUB.off.some(([a, b]) => t >= a && t < b)) return;
  const g = M._subs.find((x) => t >= x.t0 && t < x.t1);
  if (!g) return;
  const o = { size: M.SUB.size, w: 600, fam: "t", ls: 0.2 };
  const a = M.env(t, g.t0, g.t1, 0.12, 0.15);
  // coupe en 2 lignes équilibrées si trop long
  const full = g.map((w) => w.text).join(" ");
  let lines = [g];
  if (M.measure(ctx, full, o) > 1250) {
    let best = 1, bestD = 1e9;
    for (let k = 1; k < g.length; k++) {
      const d = Math.abs(M.measure(ctx, g.slice(0, k).map((w) => w.text).join(" "), o) - M.measure(ctx, g.slice(k).map((w) => w.text).join(" "), o));
      if (d < bestD) { bestD = d; best = k; }
    }
    lines = [g.slice(0, best), g.slice(best)];
  }
  const lh = M.SUB.size * 1.28, y0 = M.SUB.y - (lines.length - 1) * lh;
  ctx.save(); ctx.globalAlpha = a;
  const grd = ctx.createLinearGradient(0, y0 - 90, 0, M.H);
  grd.addColorStop(0, "rgba(0,0,0,0)"); grd.addColorStop(1, "rgba(0,0,0,0.55)");
  ctx.fillStyle = grd; ctx.fillRect(0, y0 - 90, M.W, M.H - y0 + 90); ctx.restore();
  lines.forEach((ln, li) => {
    const sp = M.measure(ctx, " ", o);
    const ws = ln.map((w) => M.measure(ctx, w.text, o));
    let x = M.W / 2 - (ws.reduce((s, v) => s + v, 0) + sp * (ln.length - 1)) / 2;
    ln.forEach((w, k) => {
      M.txt(ctx, w.text, x, y0 + li * lh, { ...o, a, shadow: 10, col: M.isHL(w.text) ? M.C.redHi : M.C.white });
      x += ws[k] + sp;
    });
  });
};

// ---------- titre de chapitre ---------------------------------------------------------------
M.chapter = (ctx, t, t0, num, title, hold = 3.6) => {
  if (M.noChapter) return;
  const a = M.env(t, t0, t0 + hold, 0.5, 0.6);
  if (a <= 0) return;
  const x = 110, y = 150;
  const p = M.p(t, t0, 0.8, M.e.outExpo);
  M.line(ctx, x, y - 54, x + 70 * p, y - 54, 1, { col: M.C.red, w: 4, a });
  M.txt(ctx, `CHAPITRE ${num}`, x, y - 18, { size: 22, w: 600, fam: "t", ls: 6, col: M.C.beige, a });
  M.chars(ctx, title.toUpperCase(), x, y + 34, t, t0 + 0.15, { size: 46, w: 800, ls: 3, a, stagger: 0.02, rise: 20 });
};


// ---------- éléments éditoriaux communs (source, intitulé, fiche) -----------------------------------------
/** Mention de source discrète en bas à gauche (au-dessus des sous-titres). */
M.source = (ctx, s, a = 1) => M.txt(ctx, s, 110, 880, { size: 19, w: 500, fam: "t", col: M.C.grey, a: a * 0.9, ls: 0.5 });
/** Petit intitulé (trait rouge + texte espacé). */
M.kicker = (ctx, s, x, y, a = 1, o = {}) => {
  M.line(ctx, x, y - 8, x + 36, y - 8, 1, { col: M.C.red, w: 3, a });
  M.txt(ctx, s, x + 50, y, { size: 22, w: 600, fam: "t", ls: 5, col: M.C.beige, a, ...o });
};
/** Fiche : rectangle anthracite ombré + liseré optionnel. */
M.card = (ctx, x, y, w, h, a, o = {}) => {
  ctx.save(); ctx.globalAlpha *= a;
  ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
  M.rrect(ctx, x, y, w, h, o.r ?? 10, { fill: o.fill || "#1a1a1a" });
  ctx.shadowColor = "transparent";
  M.rrect(ctx, x, y, w, h, o.r ?? 10, { stroke: o.stroke || "#2f2f2f", w: 1.5 });
  if (o.accent) { ctx.fillStyle = o.accent; ctx.fillRect(x, y + 14, 4, h - 28); }
  ctx.restore();
};

// ---------- plans 3D réalistes pré-rendus (Blender : motion/blender_rendu.py → motion/clips/<nom>/) ----------
// M.clip(ctx, "immeuble", lt, { debut: 0, vitesse: 1, a: 1, x, y, w, h }) : affiche l'image du plan au temps lt (s).
// Les images sont chargées avant chaque image vidéo par M.prep (render.mjs / shorts.mjs) ; sinon : cadre d'attente.
M.CLIPS = window.CLIPS || {};
M._clipCache = new Map(); M._clipNeed = null;
M.clipFrame = (nom, lt, o = {}) => {
  const c = M.CLIPS[nom]; if (!c) return null;
  const k = Math.max(0, Math.min(c.images - 1, Math.floor(((o.debut || 0) + lt * (o.vitesse ?? 1)) * c.fps + 1e-6)));
  return k;
};
M.clipUrl = (nom, k) => { const c = M.CLIPS[nom]; return c.base + String(c.premiere + k * (c.pas || 1)).padStart(c.chiffres, "0") + ".jpg"; };
M.clip = (ctx, nom, lt, o = {}) => {
  const x = o.x ?? 0, y = o.y ?? 0, w = o.w ?? M.W, h = o.h ?? M.H, c = M.CLIPS[nom];
  const k = M.clipFrame(nom, lt, o);
  const img = k == null ? null : M._clipCache.get(M.clipUrl(nom, k));
  if (k != null && M._clipNeed) for (let j = 0; j < 3 && k + j < c.images; j++) M._clipNeed.add(M.clipUrl(nom, k + j));
  ctx.save(); ctx.globalAlpha *= o.a ?? 1;
  if (img) {
    const s = Math.max(w / img.width, h / img.height) * (o.zoom ?? 1);
    ctx.drawImage(img, x + (w - img.width * s) / 2, y + (h - img.height * s) / 2, img.width * s, img.height * s);
  } else {                                                   // pas encore rendu (ou contrôle rapide) : cadre d'attente
    ctx.fillStyle = "#0b0d12"; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#3a4256"; ctx.lineWidth = 3; ctx.setLineDash([18, 12]); ctx.strokeRect(x + 30, y + 30, w - 60, h - 60);
    ctx.setLineDash([]); ctx.fillStyle = "#8d97ad"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = "700 46px IDisp, sans-serif"; ctx.fillText(`PLAN 3D « ${nom} »`, x + w / 2, y + h / 2 - 30);
    ctx.font = "400 26px IText, sans-serif";
    ctx.fillText(c ? `image ${k + 1} / ${c.images}` : "pas encore rendu : python motion/blender_rendu.py …/motion/3d/" + nom + ".py", x + w / 2, y + h / 2 + 30);
  }
  ctx.restore();
};
// charge les images de plans 3D dont l'image f aura besoin (essai à blanc du dessin), puis garde un petit cache
M.prep = async (run) => {
  if (!Object.keys(M.CLIPS).length) return;
  M._clipNeed = new Set();
  try { run(); } finally { }
  const need = [...M._clipNeed]; M._clipNeed = null;
  await Promise.all(need.filter((u) => !M._clipCache.has(u)).map(async (u) => {
    const im = new Image(); im.src = u;
    try { await im.decode(); M._clipCache.set(u, im); } catch (e) { throw new Error("image de plan 3D illisible : " + u); }
  }));
  for (const u of need) { const v = M._clipCache.get(u); M._clipCache.delete(u); M._clipCache.set(u, v); }   // récents en dernier
  while (M._clipCache.size > 40) M._clipCache.delete(M._clipCache.keys().next().value);
};

// ---------- rendu d'une image -----------------------------------------------------------------
M.canvas = document.getElementById("c");
M.ctx = M.canvas.getContext("2d");
M.finalize = () => {
  M.shots.sort((a, b) => a.t0 - b.t0);
  M.shots.forEach((s, i) => { s.t1 = i + 1 < M.shots.length ? M.shots[i + 1].t0 : M.END + M.TAIL; });
  M.buildSubs();
};
M.shotAt = (t) => {
  let k = 0;
  while (k + 1 < M.shots.length && M.shots[k + 1].t0 <= t) k++;
  return k;
};
const drawShot = (ctx, s, t) => {
  ctx.save(); s.draw(ctx, t, { lt: t - s.t0, t0: s.t0, t1: s.t1, dur: s.t1 - s.t0 }); ctx.restore();
};
M.renderFrame = (f) => {
  const t = f / M.fps, ctx = M.ctx;
  const k = M.shotAt(t), s = M.shots[k];
  const tr = s.tin;
  const skipTr = M.trSkip && M.trSkip(s.t0, t);       // Shorts : pas de transition depuis un plan hors passage
  if (k > 0 && tr.type !== "cut" && t < s.t0 + tr.dur && !skipTr) {
    const p = M.e.inOutCubic(M.clamp((t - s.t0) / tr.dur));
    const a = M._A.getContext("2d"), b = M._B.getContext("2d");
    drawShot(a, M.shots[k - 1], t); drawShot(b, s, t);
    ctx.save(); M.TR[tr.type](ctx, M._A, M._B, p, tr); ctx.restore();
  } else {
    drawShot(ctx, s, t);
  }
  M.post(ctx, f, s.post || {});
  M.drawSubs(ctx, t);
};
