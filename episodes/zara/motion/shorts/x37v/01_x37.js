// SHORT NATIF VERTICAL (1080×1920) — « Shein sort 37 fois plus de nouveautés que Zara »
// Zone utile : y 150 → 1180 (sous-titres à 1450, bouton « histoire complète » à 1230, interface YouTube en bas).
/* global M */
(() => {
  const C = M.C, c6 = M.cues("06"), c7 = M.cues("07");
  const CX = M.W / 2;

  /** Smartphone avec une application d'achat générique qui défile (version verticale, plus grande). */
  const phone = (ctx, t, x, y, s, a, speed) => {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s);
    M.rrect(ctx, -190, -380, 380, 760, 46, { fill: "#0c0c0c", stroke: "#3a3a3a", w: 4 });
    ctx.beginPath(); ctx.roundRect(-172, -362, 344, 724, 34); ctx.clip();
    ctx.fillStyle = "#f4f2ee"; ctx.fillRect(-172, -362, 344, 724);
    const pal = ["#A52A2A", "#C8B99D", "#292929", "#d9d2c4", "#8C8981", "#b8a27a", "#5a5852", "#e6ded0"];
    const sc = (t * speed) % 220, base = Math.floor((t * speed) / 220);
    for (let r = -1; r < 6; r++) for (let k = 0; k < 2; k++) {
      const yy = -250 + r * 220 - sc, xx = -158 + k * 166, id = r + base;
      ctx.fillStyle = pal[(((id * 2 + k) % 8) + 8) % 8]; ctx.fillRect(xx, yy, 150, 170);
      ctx.fillStyle = "#c9c4ba"; ctx.fillRect(xx, yy + 180, 110, 10); ctx.fillRect(xx, yy + 196, 60, 10);
    }
    ctx.fillStyle = "#f4f2ee"; ctx.fillRect(-172, -362, 344, 92);
    M.txt(ctx, "SHEIN", 0, -300, { size: 34, w: 900, ls: 8, al: "center", col: "#111" });
    ctx.restore();
  };

  // V1 — « Le modèle qui a fait la fortune de Zara commence à poser question. » -----------------------------
  const tMod = c6("Le modèle qui a fait"), tQ = c6("poser question");
  M.shot({
    t0: tMod - 0.4,
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.14)" });
      M.dust(ctx, t, { n: 40, a: 0.18 });
      M.words(ctx, "LE MODÈLE", CX, 330, t, tMod, { size: 92, w: 900, al: "center", ls: 4 });
      M.words(ctx, "QUI A FAIT LA FORTUNE", CX, 440, t, c6("qui a fait"), { size: 64, w: 300, al: "center", ls: 3, col: C.beige, stagger: 0.1 });
      M.chars(ctx, "DE ZARA", CX, 560, t, c6("de Zara"), { size: 92, w: 900, al: "center", ls: 10 });
      const aq = M.p(t, tQ - 0.3, 0.6, M.e.outBack);
      M.txt(ctx, "?", CX, 1020, { size: 420 * (0.8 + 0.2 * aq), w: 900, al: "center", col: C.red, a: aq });
    },
  });

  // V2 — « …il a inspiré quelqu'un d'encore plus rapide. » ---------------------------------------------------
  const tIns = c6("il a inspiré");
  M.shot({
    t0: tIns - 0.25, tin: { type: "whip", dur: 0.5, dir: "up" },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0c" });
      const sp = M.p(t, tIns, 2.0, M.e.inCubic), r = M.rng(11);
      ctx.save();
      for (let i = 0; i < 110; i++) {                       // traînées de vitesse verticales
        const x = r() * M.W, len = 120 + r() * 500 * (0.3 + sp * 2);
        const y = ((r() * M.H + (t - tIns) * (700 + 3200 * sp) * (0.5 + r())) % (M.H + len)) - len;
        ctx.globalAlpha = 0.07 + 0.35 * sp * r(); ctx.fillStyle = i % 9 === 0 ? C.red : C.white;
        ctx.fillRect(x, y, 1.5 + r() * 2.5, len);
      }
      ctx.restore();
      M.txt(ctx, "IL A INSPIRÉ", CX, 420, { size: 56, w: 300, ls: 10, al: "center", col: C.beige, a: M.p(t, tIns, 0.5) });
      M.chars(ctx, "QUELQU'UN", CX, 610, t, c6("quelqu'un"), { size: 130, w: 900, al: "center", stagger: 0.03 });
      M.chars(ctx, "D'ENCORE", CX, 760, t, c6("d'encore"), { size: 130, w: 900, al: "center", stagger: 0.03 });
      M.chars(ctx, "PLUS RAPIDE", CX, 910, t, c6("plus rapide"), { size: 130, w: 900, al: "center", stagger: 0.03, col: C.red });
    },
  });

  // V3 — Shein : fondée en Chine, en ligne, la logique poussée à l'extrême -------------------------------------
  const tSh = c7("c'est Shein"), facts = [["globe", "FONDÉE EN CHINE", c7("fondée en Chine")],
    ["shopping-cart", "PRESQUE UNIQUEMENT EN LIGNE", c7("uniquement en ligne")],
    ["gauge", "LA LOGIQUE ZARA, À L'EXTRÊME", c7("à l'extrême") - 0.4]];
  M.shot({
    t0: c7("Ce quelqu'un") - 0.15, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 30 });
      M.chars(ctx, "SHEIN", CX, 270, t, tSh, { size: 150, w: 900, ls: 18, al: "center", stagger: 0.06 });
      const sp = 220 + 700 * M.p(t, facts[2][2] - 0.6, 1.4);
      phone(ctx, t - s.t0, CX, 720, 1.0, M.p(t, s.t0, 0.5), sp);
      // notifications qui jaillissent
      [facts[0][2] + 0.3, facts[1][2] + 0.3, facts[2][2]].forEach((tm, i) => {
        const a = M.env(t, tm, tm + 1.8, 0.2, 0.4), yy = 420 + i * 120 - 40 * M.p(t, tm, 0.3);
        M.rrect(ctx, 640, yy, 300, 64, 32, { fill: C.red, a });
        M.icon(ctx, "bell", 680, yy + 32, 30, { col: C.white, a });
        M.txt(ctx, "Nouveautés", 712, yy + 41, { size: 24, w: 600, fam: "t", a });
      });
      // une info à la fois, sous le téléphone
      facts.forEach(([ic, s2, tm], i) => {
        const next = facts[i + 1] ? facts[i + 1][2] : 1e9;
        const a = M.env(t, tm - 0.1, next - 0.05, 0.25, 0.2);
        if (a <= 0) return;
        const w = M.measure(ctx, s2, { size: 36, w: 900, ls: 2 }) + 120;
        M.rrect(ctx, CX - w / 2, 1120, w, 84, 42, { fill: i === 2 ? C.red : "#1d1d1d", stroke: i === 2 ? C.red : C.anth, w: 2, a });
        M.icon(ctx, ic, CX - w / 2 + 50, 1162, 40, { col: C.white, a });
        M.txt(ctx, s2, CX - w / 2 + 90, 1175, { size: 36, w: 900, ls: 2, a });
      });
    },
  });

  // V4 — ×37 ---------------------------------------------------------------------------------------------------
  const tReu = c7("selon une analyse"), t37 = c7("37 fois plus");
  M.shot({
    t0: tReu - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.16)" });
      M.txt(ctx, "NOUVEAUX PRODUITS", CX, 250, { size: 52, w: 900, ls: 4, al: "center", a: M.p(t, tReu, 0.5) });
      M.txt(ctx, "MIS EN LIGNE", CX, 315, { size: 52, w: 300, ls: 8, al: "center", col: C.beige, a: M.p(t, tReu + 0.2, 0.5) });
      const p = M.p(t, t37 - 0.2, 1.2, M.e.outQuart);
      const big = 1 + 0.06 * Math.exp(-Math.max(0, t - t37 - 1.0) * 4) * (t > t37 + 1.0 ? 1 : 0);
      ctx.save(); ctx.translate(CX, 640); ctx.scale(big, big);
      M.counter(ctx, 1, 37, p, 0, 0, { size: 330, w: 900, al: "center", pre: "×", col: p >= 1 ? C.red : C.white, a: M.p(t, t37 - 0.2, 0.2) });
      ctx.restore();
      if (p >= 1) M.glow(ctx, CX, 560, 520, "rgba(165,42,42,.25)", M.p(t, t37 + 1, 0.5));
      // 1 carré (Zara) contre 37 (Shein)
      const aZ = M.p(t, t37 + 0.6, 0.5);
      M.txt(ctx, "ZARA", 170, 790, { size: 30, w: 800, ls: 6, col: C.beige, a: aZ });
      M.rrect(ctx, 170, 812, 58, 58, 4, { fill: C.beige, a: aZ });
      M.txt(ctx, "SHEIN", 170, 930, { size: 30, w: 800, ls: 6, col: C.red, a: aZ });
      const n = Math.floor(37 * M.p(t, t37 + 0.8, 1.6));
      for (let i = 0; i < n; i++) M.rrect(ctx, 170 + (i % 10) * 76, 952 + Math.floor(i / 10) * 76, 58, 58, 4, { fill: C.red });
      M.txt(ctx, "Analyse Reuters (2023), sur la période étudiée", CX, 1290 - 40, { size: 22, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, tReu, 0.6) * (1 - M.p(t, c7("Zara a battu") - 0.8, 0.3)) });
    },
  });

  // V5 — Les géants ← Zara ← Shein -------------------------------------------------------------------------------
  const tBat = c7("Zara a battu"), tNv = c7("un nouveau venu"), tAZ = c7("à Zara", { after: tNv });
  M.shot({
    t0: tBat - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const box = (y, label, col, a, sub) => {
        M.rrect(ctx, CX - 330, y - 85, 660, 170, 12, { fill: "#1b1b1b", stroke: col, w: 3, a });
        M.txt(ctx, label, CX, y + 24, { size: 72, w: 900, ls: 6, al: "center", a });
        if (sub) M.txt(ctx, sub, CX, y + 70, { size: 26, w: 500, fam: "t", al: "center", col: C.grey, a });
      };
      box(300, "LES GÉANTS", C.anth, M.p(t, c7("les géants") - 0.2, 0.5));
      box(640, "ZARA", C.beige, M.p(t, tBat, 0.5));
      box(980, "SHEIN", C.red, M.p(t, tNv - 0.2, 0.5), "un nouveau venu");
      M.curve(ctx, [CX, 545], [CX, 400], 0, M.p(t, c7("plus rapide qu'eux") - 0.3, 0.5), { col: C.beige, w: 5, arrow: true });
      M.txt(ctx, "plus rapide", CX + 30, 480, { size: 28, w: 600, fam: "t", col: C.beige, a: M.p(t, c7("plus rapide qu'eux"), 0.5) });
      M.curve(ctx, [CX, 885], [CX, 740], 0, M.p(t, tAZ - 0.3, 0.5), { col: C.red, w: 5, arrow: true });
      const fl = Math.max(0, 1 - Math.abs(t - tAZ - 0.15) / 0.25);
      if (fl > 0) M.glow(ctx, CX, 640, 600, "rgba(165,42,42,.45)", fl);
      M.txt(ctx, "LA MÊME CHOSE… À ZARA", CX, 1150, { size: 44, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tAZ, 0.4) });
    },
  });
})();
