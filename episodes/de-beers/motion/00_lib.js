// Éléments visuels de l'épisode De Beers : diamant taillé, carbone, bandeau « Rappel », carton « Illusion dévoilée »,
// rideau de scène (fil rouge : un tour de magie).
/* global M */
(() => {
  const C = M.C;
  M.SUB.hl = ["diamant", "carbone", "éternel", "illusion", "de beers", "rareté", "robinet", "salaire", "laboratoire"];
  M.TAIL = 9;
  M.ACCENT = C.red;
  M.ICE = "#CFE3EA";                                   // reflet « diamant » (blanc froid), discret
  M.ILLUSIONS = ["LA RARETÉ", "L'AMOUR", "L'ÉTERNITÉ", "LE PRIX"];

  /** Diamant taille brillant vu de profil. p = tracé 0→1, o = {a, fill, col, w, glint (t), rot} */
  M.diamond = (ctx, x, y, s = 1, p = 1, o = {}) => {
    const W = 150, T = 60, H = 140, tw = 70;            // demi-largeur, hauteur couronne, hauteur pavillon, demi-table
    const segs = [
      [[-tw, -T], [tw, -T]], [[tw, -T], [W, 0]], [[W, 0], [0, H]], [[0, H], [-W, 0]], [[-W, 0], [-tw, -T]],
      [[-W, 0], [W, 0]],
      [[-tw, -T], [-tw * 0.45, 0]], [[-tw * 0.45, 0], [0, -T]], [[0, -T], [tw * 0.45, 0]], [[tw * 0.45, 0], [tw, -T]],
      [[-W, 0], [-tw, -T]], [[W, 0], [tw, -T]],
      [[-tw * 0.45, 0], [0, H]], [[tw * 0.45, 0], [0, H]], [[-W * 0.75, 0], [0, H]], [[W * 0.75, 0], [0, H]],
    ];
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.globalAlpha *= o.a ?? 1;
    if (o.fill && p >= 1) {
      const g = ctx.createLinearGradient(-W, -T, W, H);
      g.addColorStop(0, "rgba(207,227,234,.20)"); g.addColorStop(0.5, "rgba(242,240,234,.06)"); g.addColorStop(1, "rgba(207,227,234,.16)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-tw, -T); ctx.lineTo(tw, -T); ctx.lineTo(W, 0); ctx.lineTo(0, H); ctx.lineTo(-W, 0); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = o.col || M.ICE; ctx.lineWidth = (o.w || 3) / s; ctx.lineJoin = "round"; ctx.lineCap = "round";
    const n = segs.length, L = n * M.clamp(p);
    for (let i = 0; i < n && i < L; i++) {
      const f = Math.min(1, L - i), [[a, b], [c2, d]] = segs[i];
      ctx.globalAlpha = (o.a ?? 1) * (i < 6 ? 1 : 0.55);
      ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(M.lerp(a, c2, f), M.lerp(b, d, f)); ctx.stroke();
    }
    ctx.restore();
    if (o.glint !== undefined && p >= 1) {               // éclat qui passe
      const g = (o.glint % 3.2) / 3.2;
      if (g < 0.35) {
        const k = g / 0.35, gx = x + s * M.lerp(-110, 110, k), gy = y - s * 40;
        M.glow(ctx, gx, gy, 60 * s, "rgba(255,255,255,.55)", Math.sin(k * Math.PI) * (o.a ?? 1));
      }
    }
  };

  /** Petit diamant stylisé (icône) pour les grilles et compteurs. */
  M.gem = (ctx, x, y, r, o = {}) => {
    ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.translate(x, y);
    ctx.beginPath(); ctx.moveTo(-r * 0.5, -r * 0.45); ctx.lineTo(r * 0.5, -r * 0.45); ctx.lineTo(r, 0); ctx.lineTo(0, r); ctx.lineTo(-r, 0); ctx.closePath();
    if (o.fill) { ctx.fillStyle = o.fill; ctx.fill(); }
    ctx.strokeStyle = o.col || M.ICE; ctx.lineWidth = o.w || 1.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke();
    ctx.restore();
  };

  /** Réseau d'atomes de carbone (fond « c'est du carbone »). */
  M.lattice = (ctx, t, cx, cy, R, o = {}) => {
    const a = o.a ?? 1; if (a <= 0) return;
    const pts = [], n = o.n || 5, step = R / n;
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const x = cx + (i + (j % 2 ? 0.5 : 0)) * step, y = cy + j * step * 0.86;
      if (Math.hypot(x - cx, y - cy) < R) pts.push([x, y]);
    }
    const rot = (o.spin ?? 0.05) * t;
    const P = pts.map(([x, y]) => { const dx = x - cx, dy = y - cy; return [cx + dx * Math.cos(rot) - dy * Math.sin(rot) * 0.4, cy + dy * Math.cos(rot * 0.7) + dx * Math.sin(rot) * 0.15]; });
    ctx.save(); ctx.globalAlpha *= a; ctx.strokeStyle = o.col || "rgba(200,185,157,.35)"; ctx.lineWidth = 1.4;
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]);
      if (d < step * 1.05) { ctx.beginPath(); ctx.moveTo(...P[i]); ctx.lineTo(...P[j]); ctx.stroke(); }
    }
    P.forEach(([x, y]) => M.circle(ctx, x, y, o.r || 5, { fill: o.dot || C.beige }));
    ctx.restore();
  };

  /** Bandeau refrain « RAPPEL : C'EST DU CARBONE ». */
  M.rappel = (ctx, t, t0, y = 520) => {
    const p = M.p(t, t0 - 0.1, 0.45, M.e.outBack);
    if (p <= 0) return;
    const txt = "RAPPEL : C'EST DU CARBONE", o = { size: 46, w: 900, ls: 3 };
    const w = M.measure(ctx, txt, o) + 120;
    ctx.save(); ctx.fillStyle = `rgba(12,12,12,${0.74 * p})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
    ctx.save(); ctx.translate(M.W / 2, y); ctx.rotate(-0.025); ctx.scale(0.85 + 0.15 * p, 0.85 + 0.15 * p); ctx.globalAlpha *= p;
    M.rrect(ctx, -w / 2, -54, w, 94, 6, { fill: M.ACCENT });
    ctx.fillStyle = C.white; ctx.font = M.font({ size: 46, w: 900 });
    M.txt(ctx, "C", -w / 2 + 52, 10, { size: 40, w: 900, al: "center" });
    M.circle(ctx, -w / 2 + 52, -6, 26, { stroke: C.white, w: 3 });
    M.txt(ctx, txt, -w / 2 + 95, 10, o);
    ctx.restore();
  };

  /** Carton « ILLUSION N°X : … » plein écran (le truc du magicien est dévoilé). */
  M.illusion = (ctx, t, t0, n, dur = 3.4) => {
    const a = M.env(t, t0, t0 + dur, 0.25, 0.5);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(10,10,10,.86)"; ctx.fillRect(0, 0, M.W, M.H);
    const p = M.p(t, t0, 0.6, M.e.outBack);
    M.glow(ctx, M.W / 2, 420, 420, "rgba(207,227,234,.18)", p);
    M.diamond(ctx, M.W / 2, 330, 0.75, M.p(t, t0, 1.0, M.e.outCubic), { fill: true, glint: t - t0 });
    M.txt(ctx, `ILLUSION N°${n}`, M.W / 2, 590, { size: 34, w: 700, fam: "t", ls: 12, al: "center", col: M.ACCENT, a: p });
    M.txt(ctx, M.ILLUSIONS[n - 1], M.W / 2, 700, { size: 104, w: 900, ls: 10, al: "center", a: M.p(t, t0 + 0.2, 0.5) });
    ctx.restore();
  };

  /** Compteur d'illusions (coin haut droit) : 4 diamants, ceux dévoilés en rouge. */
  M.tally = (ctx, t, n, o = {}) => {
    const a = (o.a ?? 1) * M.p(t, o.t0 ?? -1e9, 0.5);
    if (a <= 0) return;
    const X = M.W - 400, Y = 80;
    ctx.save(); ctx.globalAlpha *= a;
    M.rrect(ctx, X, Y, 330, 96, 10, { fill: "rgba(16,16,16,.8)", stroke: "#2f2f2f", w: 1.5 });
    M.txt(ctx, "ILLUSIONS", X + 24, Y + 36, { size: 18, w: 700, fam: "t", ls: 5, col: C.beige });
    for (let i = 0; i < 4; i++) {
      const on = i < n;
      M.gem(ctx, X + 50 + i * 76, Y + 62, 18, { col: on ? M.ACCENT : C.dim, fill: on ? "rgba(165,42,42,.45)" : null, w: 2 });
    }
    ctx.restore();
  };

  /** Rideau de scène (ouverture/fermeture) : p 0 = fermé, 1 = ouvert. */
  M.curtain = (ctx, p, o = {}) => {
    const w = (M.W / 2) * (1 - M.clamp(p));
    if (w <= 1) return;
    ctx.save(); ctx.globalAlpha *= o.a ?? 1;
    [[0, 1], [M.W, -1]].forEach(([x0, d]) => {
      const g = ctx.createLinearGradient(x0, 0, x0 + d * w, 0);
      g.addColorStop(0, "#3a1010"); g.addColorStop(1, "#5a1a1a");
      ctx.fillStyle = g; ctx.fillRect(d > 0 ? 0 : M.W - w, 0, w, M.H);
      ctx.strokeStyle = "rgba(0,0,0,.35)"; ctx.lineWidth = 3;
      for (let k = 30; k < w; k += 46) { const xx = d > 0 ? w - k : M.W - w + k; ctx.beginPath(); ctx.moveTo(xx, 0); ctx.lineTo(xx, M.H); ctx.stroke(); }
    });
    ctx.restore();
  };

  /** Projecteur de scène (cône de lumière). */
  M.spot = (ctx, x, y, r, a = 1) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "rgba(242,240,234,.16)"); g.addColorStop(1, "rgba(242,240,234,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - 60, -10); ctx.lineTo(x + 60, -10); ctx.lineTo(x + r, y + r * 0.3); ctx.lineTo(x - r, y + r * 0.3); ctx.closePath(); ctx.fill();
    M.glow(ctx, x, y + r * 0.2, r, "rgba(242,240,234,.10)", 1);
    ctx.restore();
  };

  /** Boîte de sight (diamants bruts). */
  M.sightBox = (ctx, x, y, s, open, t, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a ?? 1;
    ctx.fillStyle = "#2a2622"; ctx.fillRect(-160, -40, 320, 120);
    ctx.strokeStyle = C.beige; ctx.lineWidth = 2; ctx.strokeRect(-160, -40, 320, 120);
    const r = M.rng(o.seed || 7);
    for (let i = 0; i < 26 * open; i++) M.gem(ctx, -130 + r() * 260, -10 + r() * 70, 7 + r() * 7, { col: M.ICE, a: 0.85, w: 1.2 });
    ctx.save(); ctx.translate(-160, -40); ctx.rotate(-1.9 * open); ctx.fillStyle = "#332e29"; ctx.fillRect(0, -16, 320, 16); ctx.strokeRect(0, -16, 320, 16); ctx.restore();
    M.txt(ctx, o.label || "", 0, 115, { size: 20, w: 700, fam: "t", ls: 5, al: "center", col: C.beige });
    ctx.restore();
  };
})();
