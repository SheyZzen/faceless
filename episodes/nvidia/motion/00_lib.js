// Réglages et éléments visuels propres à l'épisode NVIDIA : l'entreprise qui contrôle secrètement l'avenir de l'IA.
// Ambiance « dossier d'enquête » : fond sombre, fiches, tampons « PIÈCE N° », fils rouges ; une puce stylisée verte
// sert de fil conducteur (aucun logo reproduit). Modèles communs (M.facts, M.big, M.head…) : motion/kit.js.
/* global M */
(() => {
  const C = M.C;
  M.SUB.hl = ["cuda", "couche", "faillite", "partout", "circulaire", "dossier"];
  M.TAIL = 9;
  M.ACCENT = C.red;                 // tampons, alertes
  M.GREEN = "#7DB63A";              // la puce (fil conducteur) : vert « silicium », avec parcimonie
  M.GREEN_D = "rgba(125,182,58,0.22)";

  /** Fond « bureau d'enquête » : anthracite, grille fine, lueur. */
  M.desk = (ctx, t, o = {}) => M.bg(ctx, t, { base: o.base || "#0f1011", glow: o.glow || "rgba(70,74,66,0.38)", grid: o.grid ?? true, gridSpeed: 3 });

  /** Puce stylisée (vue de dessus) : boîtier, broches, cœur lumineux. p = apparition 0→1, o.label, o.glow (0-1). */
  M.chip = (ctx, x, y, s = 1, o = {}) => {
    const p = o.p ?? 1;
    if (p <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s * (0.85 + 0.15 * p), s * (0.85 + 0.15 * p)); ctx.globalAlpha *= p * (o.a ?? 1);
    const col = o.col || M.GREEN;
    if (o.glow) M.glow(ctx, 0, 0, 260, `rgba(125,182,58,${0.35 * o.glow})`, 1);
    ctx.strokeStyle = "#5d5a55"; ctx.lineWidth = 5;
    for (let k = -4; k <= 4; k++) {
      const d = k * 22;
      ctx.beginPath(); ctx.moveTo(d, -112); ctx.lineTo(d, -136); ctx.moveTo(d, 112); ctx.lineTo(d, 136);
      ctx.moveTo(-112, d); ctx.lineTo(-136, d); ctx.moveTo(112, d); ctx.lineTo(136, d); ctx.stroke();
    }
    M.rrect(ctx, -112, -112, 224, 224, 14, { fill: "#1b1c1a", stroke: "#4a4844", w: 2 });
    M.rrect(ctx, -70, -70, 140, 140, 8, { fill: "#141512", stroke: col, w: 3 });
    ctx.strokeStyle = col; ctx.globalAlpha *= 0.45; ctx.lineWidth = 1.5;
    for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(-60, k * 24); ctx.lineTo(60, k * 24); ctx.moveTo(k * 24, -60); ctx.lineTo(k * 24, 60); ctx.stroke(); }
    ctx.restore();
    if (o.label) M.txt(ctx, o.label, x, y + 175 * s, { size: o.lsize || 30, w: 900, ls: 4, al: "center", col: C.white, a: p * (o.a ?? 1) });
  };

  /** Étiquette « DOSSIER NVIDIA · PIÈCE N°n » en haut à droite (fil rouge de l'enquête). */
  M.dossierTag = (ctx, t, t0, txt, o = {}) => {
    const a = M.p(t, t0, 0.5) * (o.a ?? 1);
    if (a <= 0) return;
    const w = M.measure(ctx, txt, { size: 22, w: 800, ls: 5 }) + 92;
    const X = M.W - 90 - w, Y = 78;
    ctx.save(); ctx.globalAlpha *= a;
    M.rrect(ctx, X, Y, w, 56, 6, { fill: "rgba(20,20,20,.85)", stroke: "#3a3835", w: 1.5 });
    M.icon(ctx, "folder-open", X + 36, Y + 28, 28, { col: C.beige });
    M.txt(ctx, txt, X + 64, Y + 36, { size: 22, w: 800, ls: 5, col: C.white });
    ctx.restore();
  };

  /** Fiche « PIÈCE N°n » (titre de partie) : carton au centre, tampon, puis glisse et disparaît. */
  M.piece = (ctx, t, t0, n, title, o = {}) => {
    const a = M.env(t, t0, t0 + (o.hold || 3.4), 0.35, 0.5);
    if (a <= 0) return;
    const p = M.p(t, t0, 0.55, M.e.outBack);
    ctx.save(); ctx.globalAlpha *= a;
    ctx.translate(M.W / 2, 500 + (1 - p) * 60); ctx.rotate(-0.02);
    ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
    M.rrect(ctx, -430, -150, 860, 300, 8, { fill: "#d9cfba" });
    ctx.shadowColor = "transparent";
    M.rrect(ctx, -430, -150, 860, 300, 8, { stroke: "#b8ab90", w: 2 });
    M.txt(ctx, "DOSSIER NVIDIA", -390, -90, { size: 22, w: 800, ls: 6, col: "#6b604c" });
    M.txt(ctx, n ? `PIÈCE N°${n}` : "", -390, -10, { size: 64, w: 900, ls: 3, col: "#1a1918" });
    M.txt(ctx, title.toUpperCase(), -390, 70, { size: 40, w: 800, ls: 2, col: "#3a3630" });
    ctx.restore();
    if (o.stamp !== false) M.stampTxt(ctx, t, t0 + 0.55, o.stamp || "CONFIDENTIEL", M.W / 2 + 250, 420, { size: 34, a: a * 0.9 });
  };

  /** Refrain plein écran : « VOUS NE LA VOYEZ PAS. » puis « MAIS ELLE EST PARTOUT. » */
  M.refrain = (ctx, t, t0, t1, tb) => {
    const a = M.env(t, t0 - 0.2, t1, 0.3, 0.4);
    if (a <= 0) return;
    ctx.save(); ctx.fillStyle = `rgba(8,9,8,${0.97 * a})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
    M.txt(ctx, "VOUS NE LA VOYEZ PAS.", M.W / 2, 470, { size: 70, w: 900, ls: 4, al: "center", col: C.grey, a: a * M.p(t, t0, 0.4) });
    // « partout » : la puce se multiplie en fond
    const pp = M.p(t, tb - 0.1, 1.2);
    if (pp > 0) {
      const r = M.rng(7);
      for (let k = 0; k < 46; k++) {
        const x = r() * M.W, y = r() * M.H, d = r();
        if (d > pp) continue;
        M.chip(ctx, x, y, 0.16 + r() * 0.12, { a: 0.22 * a });
      }
    }
    M.chars(ctx, "MAIS ELLE EST PARTOUT.", M.W / 2, 590, t, tb, { size: 84, w: 900, ls: 4, al: "center", stagger: 0.03, col: M.GREEN });
  };

  /** Pile des 4 couches du contrôle, de haut en bas (PUCE, puis LANGUE, TUYAUX, ARGENT « en dessous ») ; y = haut de la pile.
   *  n = couches visibles, hot = index mis en avant, o.mask = couches suivantes affichées « ? ? ? ». */
  M.LAYERS = [["cpu", "LA PUCE"], ["code-xml", "LA LANGUE (CUDA)"], ["cable", "LES TUYAUX"], ["banknote", "L'ARGENT"]];
  M.layers = (ctx, t, x, y, o = {}) => {
    const n = o.n ?? 4, h = o.h || 96, gap = 14;
    for (let i = 0; i < 4; i++) {
      const yy = y + (i + 1) * (h + gap) - gap;
      const show = i < n, hot = o.hot === i;
      const a = (o.ts && o.ts[i] != null ? M.p(t, o.ts[i], 0.5, M.e.outBack) : show ? 1 : 0) * (o.a ?? 1);
      const ww = 600 + i * 60, xx = x - ww / 2;
      if (!show) {
        if (o.mask && t > (o.ts ? o.ts[0] : 0)) { M.rrect(ctx, xx, yy - h, ww, h, 8, { fill: "#151515", stroke: "#2a2a2a", w: 1.5, a: o.a ?? 1 }); M.txt(ctx, "? ? ?", x, yy - h / 2 + 12, { size: 34, w: 900, ls: 10, al: "center", col: C.dim, a: o.a ?? 1 }); }
        continue;
      }
      ctx.save(); ctx.globalAlpha *= a;
      M.rrect(ctx, xx, yy - h, ww, h, 8, { fill: hot ? "#22301a" : "#1a1a1a", stroke: hot ? M.GREEN : "#3a3835", w: hot ? 3 : 1.5 });
      M.icon(ctx, M.LAYERS[i][0], xx + 56, yy - h / 2, 44, { col: hot ? M.GREEN : C.beige });
      M.txt(ctx, `${i + 1}`, xx + ww - 36, yy - h / 2 + 12, { size: 30, w: 900, al: "center", col: hot ? M.GREEN : C.dim });
      M.txt(ctx, M.LAYERS[i][1], xx + 100, yy - h / 2 + 13, { size: 34, w: 900, ls: 3, col: C.white });
      ctx.restore();
    }
  };

  /** Salle de serveurs en perspective : rangées d'armoires, voyants qui clignotent. p = allumage 0→1. */
  M.servers = (ctx, t, p, o = {}) => {
    const r = M.rng(o.seed || 11), cx = M.W / 2, vy = o.vy ?? 470, Wc = 520, Ht = 520, Hb = 430;
    ctx.save(); ctx.globalAlpha *= o.a ?? 1;
    const g = ctx.createLinearGradient(0, vy, 0, M.H); g.addColorStop(0, "#0c0d0c"); g.addColorStop(1, "#151715");
    ctx.fillStyle = g; ctx.fillRect(0, vy, M.W, M.H - vy);
    ctx.fillStyle = "#090a09"; ctx.fillRect(0, 0, M.W, vy);
    for (let D = 14; D >= 1; D -= 1) {
      const D2 = D + 0.85, lit = M.clamp(p * 16 - (14 - D) * 0.8);
      for (const side of [-1, 1]) {
        const x1 = cx + side * Wc / D, x2 = cx + side * Wc / D2;
        const t1 = vy - Ht / D, t2 = vy - Ht / D2, b1 = vy + Hb / D, b2 = vy + Hb / D2;
        ctx.beginPath(); ctx.moveTo(x1, t1); ctx.lineTo(x2, t2); ctx.lineTo(x2, b2); ctx.lineTo(x1, b1); ctx.closePath();
        ctx.fillStyle = D % 2 ? "#151716" : "#121413"; ctx.fill(); ctx.strokeStyle = "#262926"; ctx.lineWidth = 1; ctx.stroke();
        // voyants : rangées sur la face, interpolées en perspective
        const rows = 12;
        for (let j = 0; j < rows; j++) {
          const v = (j + 0.5) / rows;
          for (let q = 0; q < 5; q++) {
            const u = 0.12 + q * 0.17, on = lit > 0 && Math.sin(t * (2 + r() * 8) + r() * 60) > -0.3;
            const red = r() > 0.93;
            if (!on) continue;
            const xa = M.lerp(x1, x2, u), ta = M.lerp(t1, t2, u), ba = M.lerp(b1, b2, u), y = M.lerp(ta, ba, v);
            const sz = Math.max(1.5, 7 / (D + u));
            ctx.fillStyle = red ? `rgba(194,65,58,${0.9 * lit})` : `rgba(125,182,58,${0.9 * lit})`;
            ctx.fillRect(xa - sz / 2, y - sz / 2, sz, sz * 0.7);
          }
        }
      }
    }
    // plafond : néons
    for (let D = 1; D <= 14; D += 2) {
      const y = vy - Ht / D - 6, w = Wc / D;
      ctx.fillStyle = `rgba(200,220,190,${0.12 * p})`; ctx.fillRect(cx - w * 0.6, y, w * 1.2, Math.max(1, 8 / D));
    }
    M.glow(ctx, cx, vy + 40, 600, `rgba(125,182,58,${0.14 * p})`, 1);
    ctx.restore();
  };

  /** Petite courbe boursière : pts = [[x01, y01]…] en coordonnées normalisées dans la boîte, tracé progressif p. */
  M.chartLine = (ctx, pts, x, y, w, h, p, o = {}) => {
    const n = pts.length - 1, L = n * M.clamp(p);
    ctx.save(); ctx.globalAlpha *= o.a ?? 1;
    ctx.strokeStyle = o.col || C.white; ctx.lineWidth = o.w || 4; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath();
    const P = (i) => [x + pts[i][0] * w, y + h - pts[i][1] * h];
    for (let i = 0; i <= Math.floor(L); i++) { const [a, b] = P(i); i ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }
    if (L < n) { const k = Math.floor(L), f = L - k, A = P(k), B = P(k + 1); ctx.lineTo(M.lerp(A[0], B[0], f), M.lerp(A[1], B[1], f)); }
    ctx.stroke();
    if (o.fill) { const k = Math.min(n, Math.ceil(L)); ctx.lineTo(P(k)[0], y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fillStyle = o.fill; ctx.fill(); }
    ctx.restore();
    const k = Math.floor(L), f = L - k, A = P(k), B = P(Math.min(n, k + 1));
    return [M.lerp(A[0], B[0], f), M.lerp(A[1], B[1], f)];
  };

  /** Fil rouge entre deux punaises (tableau d'enquête). */
  M.thread = (ctx, a, b, p, o = {}) => {
    if (p <= 0) return;
    M.curve(ctx, a, b, o.bend ?? 0.12, p, { col: o.col || "#b3302a", w: o.w || 3, a: o.a ?? 0.9 });
    M.circle(ctx, a[0], a[1], 8, { fill: "#c2413a", a: o.a ?? 1 });
    if (p >= 1) M.circle(ctx, b[0], b[1], 8, { fill: "#c2413a", a: o.a ?? 1 });
  };

  /** Petits calculs en parallèle : grille de cellules qui s'allument en même temps. */
  M.parallel = (ctx, t, x, y, cols, rows, size, p, o = {}) => {
    const r = M.rng(o.seed || 5);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const ph = r();
      const on = p > 0 && (Math.sin(t * 6 + ph * 40) > 0.2);
      M.rrect(ctx, x + i * size, y + j * size, size - 4, size - 4, 2, { fill: on ? `rgba(125,182,58,${0.25 + 0.6 * p})` : "#1c1d1b", a: o.a ?? 1 });
    }
  };
})();
