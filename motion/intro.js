// Moteur de l'intro (navigateur) : plans très courts d'œuvres de musées, transitions encre / filé / glitch /
// flash / zoom / fondu, grain de film, vignettage, carton titre. Piloté par episodes/<slug>/intro/intro.json
// (voir .claude/skills/intro/SKILL.md). Rendu image par image par motion/intro.mjs.
"use strict";
(() => {
  const W = 1920, H = 1080;
  const C = window.INTRO_CONF, IMG = {};
  const cv = document.getElementById("c"), ctx = cv.getContext("2d");
  const mk = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const layer = mk(W, H), lctx = layer.getContext("2d");
  const MW = 480, MH = 270, mask = mk(MW, MH), mctx = mask.getContext("2d", { willReadFrequently: true });

  // ---------- outils ----------
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, p) => a + (b - a) * p;
  const easeIO = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  const easeOut = (p) => 1 - Math.pow(1 - p, 3);
  const rng = (seed) => () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const hash = (n) => rng(n * 9973 + 17)();

  const TRANS = { coupe: 0, encre: 0.42, file: 0.24, glitch: 0.22, flash: 0.2, zoom: 0.26, fondu: 0.32 };
  const SON = { encre: "encre", file: "whoosh", zoom: "whoosh", flash: "flash", glitch: "glitch" };
  const FILTRE = {
    nb: "grayscale(1) contrast(1.35) brightness(1.0)",
    sepia: "sepia(0.75) contrast(1.15) brightness(0.9) saturate(0.9)",
    couleur: "contrast(1.2) saturate(1.15)",
    froid: "contrast(1.15) saturate(0.85) hue-rotate(-12deg) brightness(0.95)",
    chaud: "contrast(1.12) saturate(1.15) sepia(0.2)",
    sombre: "grayscale(0.4) contrast(1.35) brightness(0.7)",
  };

  // ---------- plans ----------
  // « rafale » : une liste d'images → autant de plans très courts (cadrages, couleurs, mouvements variés,
  // flash blanc régulier, accélération possible). Permet ~50 plans en 15 s sans tout écrire à la main.
  const COUL = ["nb", "couleur", "sepia", "nb", "chaud", "froid", "couleur"];
  const MOUV = ["", "", "derive-g", "derive-d", "monte", "secousse"];
  const expand = (r, ri) => {
    const R = rng(1000 + ri * 77 + (r.graine || 0)), imgs = r.rafale, n = imgs.length, out = [];
    const d0 = r.duree_plan ?? r.duree ?? 0.24, d1 = r.acceleration ? (r.duree_fin ?? 0.12) : d0;
    imgs.forEach((im, k) => {
      const f = n > 1 ? k / (n - 1) : 0, z0 = 1.05 + R() * (r.zoom_max ?? 0.6), dz = (R() < 0.5 ? -1 : 1) * (0.1 + R() * 0.2);
      out.push({
        image: im, duree: lerp(d0, d1, f),   // pas d'arrondi par plan : il s'accumulerait sur une rafale
        couleur: r.couleur && r.couleur !== "mix" ? r.couleur : COUL[Math.floor(R() * COUL.length)],
        cadre: (r.cadres || {})[im] || [0.4 + R() * 0.2, 0.36 + R() * 0.24, Math.max(1, z0), Math.max(1, z0 + dz)],   // centre de l'œuvre, sauf cadrage imposé
        mouvement: MOUV[Math.floor(R() * MOUV.length)],
        transition: k === 0 ? (r.transition || "flash") : (r.flash && k % r.flash === 0 ? "flash" : r.glitch && k % r.glitch === 0 ? "glitch" : "coupe"),
        temps_fort: k === 0 && r.temps_fort, son: k === 0 ? r.son : (r.son_plans ?? null), db: k === 0 ? r.db : (r.db_plans ?? -10), punch: true,
      });
    });
    return out;
  };
  const plans = (C.plans || []).flatMap((p, i) => (p.rafale ? expand(p, i) : [p]));
  if (C.titre) plans.push({ ...C.titre, titre: true, transition: C.titre.transition || "encre", duree: C.titre.duree || 2.6 });
  let t0 = 0;
  plans.forEach((p, i) => {
    p.i = i; p.t0 = t0; p.duree = p.duree || 0.5; t0 += p.duree;
    p.transition = p.transition || (i === 0 ? "coupe" : "coupe");
    p.T = Math.min(TRANS[p.transition] ?? 0, p.duree * 0.8);
  });
  // ---------- calage sur la musique ----------
  // Chaque coupe (début de plan) est déplacée sur l'attaque musicale la plus proche (±0,16 s), à défaut sur
  // la grille des croches ; un plan marqué "temps_fort": true (ou le 1er plan d'une rafale ainsi marquée) vise les attaques les plus fortes (±0,3 s).
  // Le dernier plan (titre) finit à musique_duree. Les durées restent ≥ 2 images.
  let calage = null;
  if (C.temps && C.musique_duree) {
    const F = C.fps || 25, q = (x) => Math.round(x * F) / F, minD = 2 / F;
    const att = C.temps.attaques || [], per = C.temps.periode, ph = C.temps.phase;
    const fmax = Math.max(...att.map((a) => a.force), 1e-6);
    const grille = [];
    for (let k = 0, x = ph; x < C.musique_duree + per; k++, x += per / 4) grille.push({ t: x, croche: k % 2 === 0 });
    const stats = { coupes: 0, cales: 0, attaques: 0, ecart: 0 };
    let prev = 0;
    plans.forEach((p, i) => {
      if (i === 0) return;
      const t = p.t0, rest = plans.length - i;                       // garder de la place pour les plans restants
      const lo = prev + minD, hi = C.musique_duree - rest * minD;
      const fort = p.temps_fort || p.titre;
      const tol = fort ? 0.3 : 0.16;
      let best = null, bs = Infinity;
      for (const a of att) {
        if (a.t < lo || a.t > hi || Math.abs(a.t - t) > tol) continue;
        const sc = Math.abs(a.t - t) - (fort ? 0.25 : 0.06) * (a.force / fmax);
        if (sc < bs) { bs = sc; best = { t: a.t, att: true }; }
      }
      if (!best) for (const g of grille) {                            // croches d'abord, doubles croches pour les plans très courts
        if (g.t < lo || g.t > hi || Math.abs(g.t - t) > tol) continue;
        const sc = Math.abs(g.t - t) + (g.croche ? 0.02 : 0.06);
        if (sc < bs) { bs = sc; best = { t: g.t, att: false }; }
      }
      stats.coupes++;
      let nt = clamp(t, lo, hi);
      if (best) { nt = best.t; stats.cales++; if (best.att) stats.attaques++; stats.ecart += Math.abs(best.t - t); }
      p.t0 = Math.max(lo, q(nt));
      prev = p.t0;
    });
    plans.forEach((p, i) => {
      p.duree = (i + 1 < plans.length ? plans[i + 1].t0 : C.musique_duree) - p.t0;
      p.T = Math.min(TRANS[p.transition] ?? 0, p.duree * 0.8);
    });
    t0 = C.musique_duree;
    stats.ecart = +(stats.ecart / Math.max(1, stats.cales)).toFixed(3);
    calage = stats;
  }
  const DUREE = t0;
  const sons = [];
  plans.forEach((p) => {
    const s = p.son === undefined ? (p.titre ? "titre" : SON[p.transition]) : p.son;
    if (s) sons.push({ t: Math.max(0, p.t0 - (s === "whoosh" ? 0.08 : 0)), son: s, db: p.db || 0 });
  });
  (C.sons || []).forEach((s) => sons.push(s));             // bruitages libres : { t, son, db }

  // ---------- grain (4 textures tirées une fois) ----------
  const grains = [0, 1, 2, 3].map((k) => {
    const g = mk(512, 512), gx = g.getContext("2d"), d = gx.createImageData(512, 512), r = rng(101 + k);
    for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() - 0.5) * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; }
    gx.putImageData(d, 0, 0); return g;
  });

  // ---------- dessin d'un plan à son temps local u ----------
  function drawImagePlan(c, p, u) {
    const im = IMG[p.image];
    const pr = clamp(u / p.duree);
    const [cx, cy, z0, z1] = p.cadre || [0.5, 0.5, 1.0, 1.15];
    let z = lerp(z0, z1, p.mouvement === "fixe" ? 0 : easeIO(pr));
    if (p.punch ?? p.duree < 0.5) z *= 1 + (C.punch ?? 0.07) * (1 - easeOut(clamp(u / 0.16)));   // à-coup à chaque coupe
    const base = Math.max(W / im.width, H / im.height);
    const s = base * z, dw = im.width * s, dh = im.height * s;
    let x = W / 2 - cx * dw, y = H / 2 - cy * dh;
    if (p.mouvement === "derive-g") x -= lerp(0, 0.06 * W, pr);
    if (p.mouvement === "derive-d") x += lerp(0, 0.06 * W, pr);
    if (p.mouvement === "monte") y -= lerp(0, 0.05 * H, pr);
    if (p.mouvement === "secousse") { const f = Math.floor(u * 25); x += (hash(f + p.i * 99) - 0.5) * 30; y += (hash(f * 7 + p.i) - 0.5) * 20; }
    x = Math.min(0, Math.max(W - dw, x)); y = Math.min(0, Math.max(H - dh, y));     // jamais de bord vide
    c.save();
    c.filter = FILTRE[p.couleur || "nb"] || FILTRE.nb;
    c.drawImage(im, x, y, dw, dh);
    c.restore();
  }

  function wrap(c, text, maxW) {
    const words = String(text).split(/\s+/), lines = [];
    let cur = "";
    for (const w of words) { const t = cur ? cur + " " + w : w; if (c.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur);
    return lines;
  }

  function drawText(c, p, u) {
    const style = p.texte_style || (p.titre ? "titre" : "grand");
    const pr = clamp(u / p.duree);
    c.save();
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillStyle = p.texte_couleur || "#f3efe8";
    c.shadowColor = "rgba(0,0,0,0.6)"; c.shadowBlur = 30;
    if (style === "titre") {
      const size = p.taille || 104;
      c.font = `800 ${size}px IDisp`;
      const sp = lerp(22, 2, easeOut(clamp(pr * 1.6)));
      c.letterSpacing = `${sp}px`;
      const lines = wrap(c, p.texte, 1560);
      const sc = lerp(1.06, 1.0, easeOut(pr));
      c.translate(W / 2, H / 2); c.scale(sc, sc);
      c.globalAlpha = clamp(pr * 4);
      lines.forEach((l, i) => c.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.08));
      if (p.surtitre) {
        c.font = "600 34px IText"; c.letterSpacing = "10px"; c.fillStyle = p.accent || "#e8382b";
        c.fillText(p.surtitre.toUpperCase(), 0, -((lines.length - 1) / 2) * size * 1.08 - size * 0.95);
      }
    } else if (style === "machine") {
      c.font = `500 ${p.taille || 64}px IText`; c.letterSpacing = "6px";
      const n = Math.floor(clamp(pr * 1.8) * p.texte.length);
      c.fillText(p.texte.slice(0, n) + (Math.floor(u * 6) % 2 && n < p.texte.length ? "▌" : ""), W / 2, H / 2);
    } else if (style === "petit") {
      c.font = `600 ${p.taille || 40}px IText`; c.letterSpacing = "12px";
      c.globalAlpha = clamp(pr * 5);
      c.fillText(p.texte.toUpperCase(), W / 2, H * 0.82);
    } else {
      const size = p.taille || 170;
      c.font = `900 ${size}px IDisp`; c.letterSpacing = "-2px";
      const sc = lerp(1.12, 1.0, easeOut(clamp(pr * 2)));
      c.translate(W / 2, H / 2); c.scale(sc, sc);
      const lines = wrap(c, p.texte, 1700);
      lines.forEach((l, i) => c.fillText(l, 0, (i - (lines.length - 1) / 2) * size * 1.0));
    }
    c.restore();
  }

  function drawPlan(c, p, u) {
    if (p.image) drawImagePlan(c, p, u);
    else { c.fillStyle = p.fond || "#050505"; c.fillRect(0, 0, W, H); }
    if (p.image && (p.titre || p.texte)) { c.fillStyle = `rgba(0,0,0,${p.assombrir ?? (p.titre ? 0.55 : 0.25)})`; c.fillRect(0, 0, W, H); }
    if (p.texte || p.titre) drawText(c, p, u);
  }

  // ---------- transitions ----------
  function inkMask(p, prog) {
    const r = rng(7 + p.i * 31);
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.filter = "none"; mctx.fillStyle = "#000"; mctx.fillRect(0, 0, MW, MH);
    mctx.filter = "blur(5px)"; mctx.fillStyle = "#fff";
    const n = 9;
    for (let k = 0; k < n; k++) {
      const bx = r() * MW, by = r() * MH, delay = r() * 0.35, maxR = (0.35 + r() * 0.5) * MW;
      const q = easeOut(clamp((prog - delay) / (1 - delay)));
      if (q <= 0) continue;
      const R = maxR * q;
      mctx.beginPath();
      for (let a = 0; a <= 24; a++) {                       // contour irrégulier
        const ang = (a / 24) * Math.PI * 2, rr = R * (0.75 + 0.25 * Math.sin(ang * 3 + k) + 0.12 * Math.sin(ang * 7 + k * 2));
        const px = bx + Math.cos(ang) * rr, py = by + Math.sin(ang) * rr;
        a ? mctx.lineTo(px, py) : mctx.moveTo(px, py);
      }
      mctx.fill();
      for (let d = 0; d < 5; d++) {                          // éclaboussures
        const ang = r() * Math.PI * 2, dd = R * (1.05 + r() * 0.35), rr = 2 + r() * 7 * q;
        mctx.beginPath(); mctx.arc(bx + Math.cos(ang) * dd, by + Math.sin(ang) * dd, rr, 0, Math.PI * 2); mctx.fill();
      }
    }
    mctx.filter = "none";
    const d = mctx.getImageData(0, 0, MW, MH), a = d.data;
    for (let i = 0; i < a.length; i += 4) {                 // seuil doux : bord net mais organique
      const v = clamp((a[i] - 90) / 60) * 255;
      a[i] = a[i + 1] = a[i + 2] = 0; a[i + 3] = v;
    }
    mctx.putImageData(d, 0, 0);
    return mask;
  }

  function drawTransition(prev, uPrev, cur, u) {
    const p = clamp(u / cur.T), type = cur.transition;
    const drawPrev = (c) => (prev ? drawPlan(c, prev, uPrev) : (c.fillStyle = C.debut || "#050505", c.fillRect(0, 0, W, H)));
    if (type === "encre") {
      drawPrev(ctx);
      lctx.globalCompositeOperation = "source-over"; lctx.clearRect(0, 0, W, H);
      drawPlan(lctx, cur, u);
      lctx.globalCompositeOperation = "destination-in";
      lctx.imageSmoothingEnabled = true; lctx.drawImage(inkMask(cur, p), 0, 0, W, H);
      lctx.globalCompositeOperation = "source-over";
      ctx.drawImage(layer, 0, 0);
    } else if (type === "fondu") {
      drawPrev(ctx); ctx.save(); ctx.globalAlpha = easeIO(p); drawPlan(ctx, cur, u); ctx.restore();
    } else if (type === "flash") {
      drawPlan(ctx, cur, u); ctx.fillStyle = `rgba(255,252,245,${1 - easeOut(p)})`; ctx.fillRect(0, 0, W, H);
    } else if (type === "file") {
      const dir = cur.sens === "droite" ? 1 : -1, e = easeIO(p), copies = 7;
      for (const [plan, uu, off] of [[null, uPrev, dir * e * W], [cur, u, dir * (e - 1) * W]]) {
        lctx.clearRect(0, 0, W, H);
        plan ? drawPlan(lctx, plan, uu) : drawPrev(lctx);
        const blur = Math.sin(p * Math.PI) * 140;
        ctx.save();
        for (let k = 0; k < copies; k++) { ctx.globalAlpha = 1 / (k + 1); ctx.drawImage(layer, off + ((k - copies / 2) * blur) / copies, 0); }
        ctx.restore();
      }
    } else if (type === "zoom") {
      drawPrev(ctx);
      lctx.clearRect(0, 0, W, H); drawPlan(lctx, cur, u);
      const s = lerp(1.45, 1, easeOut(p));
      ctx.save(); ctx.globalAlpha = clamp(p * 3); ctx.filter = `blur(${(1 - p) * 14}px)`;
      ctx.translate(W / 2, H / 2); ctx.scale(s, s); ctx.drawImage(layer, -W / 2, -H / 2); ctx.restore();
    } else if (type === "glitch") {
      lctx.clearRect(0, 0, W, H); drawPlan(lctx, cur, u);
      ctx.drawImage(layer, 0, 0);
      const r = rng(Math.floor(u * 50) + cur.i * 13), strength = 1 - p;
      for (let k = 0; k < 14; k++) {
        const y = r() * H, h = 8 + r() * 70, dx = (r() - 0.5) * 260 * strength;
        ctx.drawImage(layer, 0, y, W, h, dx, y, W, h);
      }
      ctx.save(); ctx.globalCompositeOperation = "screen"; ctx.globalAlpha = 0.35 * strength;
      ctx.fillStyle = "#ff0040"; ctx.fillRect((r() - 0.5) * 40, 0, W, H * 0.02 + r() * 20);
      ctx.drawImage(layer, 12 * strength, 0); ctx.restore();
    } else {
      drawPlan(ctx, cur, u);
    }
  }

  // ---------- image t ----------
  function frame(t) {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1; ctx.filter = "none"; ctx.globalCompositeOperation = "source-over";
    let k = plans.findIndex((p) => t < p.t0 + p.duree);
    if (k < 0) k = plans.length - 1;
    const cur = plans[k], u = t - cur.t0;
    if (u < cur.T) drawTransition(plans[k - 1], k ? t - plans[k - 1].t0 : 0, cur, u);
    else drawPlan(ctx, cur, u);
    // effets de pellicule
    const f = Math.floor(t * 25);
    ctx.save();
    ctx.fillStyle = `rgba(0,0,0,${0.04 + hash(f) * 0.05})`; ctx.fillRect(0, 0, W, H);           // scintillement
    const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, `rgba(0,0,0,${C.vignette ?? 0.65})`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = "overlay"; ctx.globalAlpha = C.grain ?? 0.16;
    const gr = grains[f % 4], ox = -Math.floor(hash(f + 3) * 512), oy = -Math.floor(hash(f + 5) * 512);
    for (let x = ox; x < W; x += 512) for (let y = oy; y < H; y += 512) ctx.drawImage(gr, x, y);
    ctx.restore();
    if (C.bandes) { ctx.fillStyle = "#000"; ctx.fillRect(0, 0, W, 110); ctx.fillRect(0, H - 110, W, 110); }
    if (t > DUREE - 0.4) { ctx.fillStyle = `rgba(0,0,0,${clamp((t - (DUREE - 0.4)) / 0.4)})`; ctx.fillRect(0, 0, W, H); }   // vers l'épisode
  }

  window.INTRO = {
    duree: DUREE, sons, calage, plans: plans.map((p) => ({ t0: p.t0, duree: p.duree, image: p.image || null, texte: p.texte || null, transition: p.transition })),
    frame,
    ready: Promise.all(Object.entries(C.images).map(([k, url]) => new Promise((ok, ko) => {
      // image réduite à 2200 px max (mémoire : jusqu'à ~40 images par processus)
      const im = new Image();
      im.onload = async () => {
        const sc = Math.min(1, 2200 / Math.max(im.naturalWidth, im.naturalHeight));
        IMG[k] = await createImageBitmap(im, { resizeWidth: Math.round(im.naturalWidth * sc), resizeHeight: Math.round(im.naturalHeight * sc), resizeQuality: "high" });
        im.src = ""; ok();
      };
      im.onerror = () => ko(new Error("image introuvable : " + k)); im.src = url;
    }))),
  };
})();
