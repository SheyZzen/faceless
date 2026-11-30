// PARTIE 02 — LE MONDE AVANT ZARA : le modèle traditionnel, expliqué en infographies.
/* global M */
(() => {
  const C = M.C, c = M.cues("02"), S = M.scene["02"];
  const t0 = c("Pendant des décennies") - 0.4;
  M.music("avant", t0 - 0.5, M.scene["03"].start + 1, -3, 1.5, 2);

  // 2.1 — Des décennies, deux collections par an -------------------------------------------------
  const tDec = c("Pendant des décennies"), tCol = c("Deux grandes collections");
  M.sfx("whoosh_soft", t0 - 0.2, -8);
  M.sfx("impact_soft", tCol + 0.1, -8);
  M.shot({
    t0, tin: { type: "black", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.chapter(ctx, t, t0 + 0.3, 1, "Le monde avant Zara");
      // années qui défilent
      const ay = M.env(t, tDec, tCol + 0.3, 0.5, 0.6);
      const years = [1950, 1960, 1970, 1980, 1990];
      const shift = M.lerp(0, -300, M.p(t, tDec, 5, M.e.lin));
      years.forEach((y, i) => {
        const x = 420 + i * 300 + shift;
        M.txt(ctx, String(y), x, 600, { size: 110, w: 800, al: "center", col: i === 4 ? C.beige : C.white, a: ay * M.p(t, tDec + i * 0.15, 0.5) * (0.35 + 0.13 * i) });
        M.line(ctx, x, 640, x, 660, 1, { col: C.grey, w: 2, a: ay });
      });
      M.line(ctx, 200, 650, 1720, 650, M.p(t, tDec, 1.2), { col: C.anth, w: 2, a: ay });
      M.txt(ctx, "LES GRANDES MARQUES JOUENT AU MÊME JEU", M.W / 2, 760, { size: 30, w: 700, ls: 6, al: "center", col: C.beige, a: ay * M.p(t, c("jouent au même jeu"), 0.6) });
      // anneau annuel : deux collections
      const ar = M.env(t, tCol - 0.1, 1e9, 0.6);
      if (ar > 0) {
        const cx = 1240, cy = 560, R = 230;
        M.circle(ctx, cx, cy, R, { stroke: C.anth, w: 26, a: ar });
        const mois = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
        mois.forEach((m, i) => {
          const ang = -Math.PI / 2 + (i + 0.5) * (Math.PI * 2 / 12);
          M.txt(ctx, m, cx + Math.cos(ang) * (R + 48), cy + Math.sin(ang) * (R + 48) + 9, { size: 24, w: 600, fam: "t", al: "center", col: C.grey, a: ar });
        });
        const a0 = -Math.PI / 2 + 2 * (Math.PI / 6), mid = a0 + Math.PI;
        M.ring(ctx, cx, cy, R, a0, mid - 0.04, M.p(t, c("printemps-été"), 0.9), { col: C.beige, w: 26, a: ar });
        M.ring(ctx, cx, cy, R, mid, a0 + Math.PI * 2 - 0.04, M.p(t, c("automne-hiver"), 0.9), { col: C.grey, w: 26, a: ar });
        M.counter(ctx, 0, 2, M.p(t, tCol, 0.8), cx, cy + 40, { size: 150, w: 900, al: "center", a: ar });
        M.txt(ctx, "COLLECTIONS PAR AN", cx, cy + 90, { size: 22, w: 600, fam: "t", ls: 5, al: "center", col: C.beige, a: ar });
        M.txt(ctx, "PRINTEMPS-ÉTÉ", 380, 500, { size: 40, w: 800, ls: 3, col: C.beige, a: ar * M.p(t, c("printemps-été"), 0.5) });
        M.txt(ctx, "AUTOMNE-HIVER", 380, 570, { size: 40, w: 800, ls: 3, col: C.grey, a: ar * M.p(t, c("automne-hiver"), 0.5) });
      }
    },
  });

  // 2.2 — La chaîne traditionnelle : dessin → usines lointaines ------------------------------------
  const tSty = c("Les stylistes"), tUs = c("usines lointaines"), tQty = c("énorme quantité"), tPrix = c("baisser le prix");
  const steps = [["pencil", "DESSIN"], ["factory", "USINES LOINTAINES"], ["ship", "TRANSPORT"], ["store", "RAYON"]];
  const nodeX = (i) => 360 + i * 400;
  M.sfx("pencil", tSty + 0.2, -10);
  M.sfx("pop", tUs, -10);
  M.sfx("boxes", tQty + 0.2, -10);
  const pipeline = (ctx, t, reveal, y = 430, sc = 1) => {
    M.line(ctx, nodeX(0), y, nodeX(3), y, M.p(t, reveal[0], 2.5, M.e.inOutCubic), { col: C.anth, w: 3, dash: [10, 10] });
    steps.forEach(([ic, lab], i) => {
      const a = M.p(t, reveal[i], 0.6, M.e.outBack);
      if (a <= 0) return;
      M.circle(ctx, nodeX(i), y, 78 * sc * a, { fill: "#1c1c1c", stroke: i === 3 ? C.beige : C.grey, w: 2 });
      M.icon(ctx, ic, nodeX(i), y, 70 * sc, { col: C.white, a });
      M.txt(ctx, lab, nodeX(i), y + 130 * sc, { size: 26 * sc, w: 700, ls: 3, al: "center", a });
    });
  };
  M.shot({
    t0: tSty - 0.35, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      pipeline(ctx, t, [tSty, tUs, 1e9, 1e9]);
      // croquis : silhouette de robe dessinée au trait
      const sp = M.p(t, tSty + 0.2, 2.2, M.e.inOutSine);
      if (sp > 0) {
        const pts = [[0, -90], [-22, -80], [-30, -40], [-18, 0], [-70, 110], [70, 110], [18, 0], [30, -40], [22, -80], [0, -90]];
        ctx.save(); ctx.translate(nodeX(0), 760); ctx.strokeStyle = C.beige; ctx.lineWidth = 2.5; ctx.beginPath();
        const n = Math.floor(sp * (pts.length - 1));
        ctx.moveTo(...pts[0]);
        for (let i = 1; i <= n; i++) ctx.lineTo(...pts[i]);
        if (n < pts.length - 1) {
          const f = sp * (pts.length - 1) - n, a = pts[n], b = pts[n + 1];
          ctx.lineTo(M.lerp(a[0], b[0], f), M.lerp(a[1], b[1], f));
        }
        ctx.stroke(); ctx.restore();
        M.txt(ctx, "des mois à l'avance", nodeX(0), 905, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("des mois à l'avance"), 0.5) });
      }
      // énormes quantités : cartons qui s'empilent
      const q = M.p(t, tQty, 1.6, M.e.outCubic);
      const nBox = Math.floor(q * 21);
      for (let i = 0; i < nBox; i++) {
        const row = Math.floor(i / 6), col = i % 6;
        const bx = nodeX(1) - 150 + col * 50 + (row % 2) * 25, by = 820 - row * 44;
        M.rrect(ctx, bx, by, 44, 38, 3, { fill: "#2a2723", stroke: C.beige, w: 1.2 });
      }
      M.txt(ctx, "ÉNORMES QUANTITÉS", nodeX(1), 905, { size: 24, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, tQty + 0.3, 0.5) });
      const ap = M.p(t, tPrix, 0.6);
      M.icon(ctx, "tag", nodeX(2) - 30, 790, 70, { col: C.beige, a: ap });
      M.icon(ctx, "arrow-down", nodeX(2) + 40, 790, 60, { col: C.red, a: ap, sw: 2 });
      M.txt(ctx, "prix de chaque pièce", nodeX(2), 905, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a: ap });
    },
  });

  // 2.3 — Carte : les vêtements traversent les océans ---------------------------------------------------
  const tOc = c("traversent les océans");
  const way = [[121.5, 31.2], [113, 18], [104.5, 1.6], [80, 6], [60, 13], [45, 12.5], [38, 21], [32.5, 30], [25, 34], [12, 37.5], [-5.6, 36], [-10, 43], [-5, 48.5], [4.5, 51.9]];
  M.sfx("ship_horn", tOc + 0.2, -8);
  M.sfx("whoosh_soft", tOc - 0.5, -8);
  M.shot({
    t0: tOc - 0.4, tin: { type: "zoom", dur: 0.8 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(100, 22, 3400)], [s.t1, M.cam(30, 32, 2700)]], M.e.inOutSine);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.CN]: "#3a3530", [M.ID.BD]: "#3a3530", [M.ID.VN]: "#3a3530", [M.ID.IN]: "#2b2926" } });
      const p = M.p(t, s.t0 + 0.4, s.dur - 0.6, M.e.inOutSine);
      const P = way.map((w) => M.proj(...w, cam));
      ctx.save(); ctx.setLineDash([8, 9]); ctx.strokeStyle = C.beige; ctx.lineWidth = 2.5; ctx.globalAlpha = 0.85; ctx.beginPath();
      const L = (P.length - 1) * p, n = Math.floor(L);
      ctx.moveTo(...P[0]);
      for (let i = 1; i <= n; i++) ctx.lineTo(...P[i]);
      let head = P[n];
      if (n < P.length - 1) { head = [M.lerp(P[n][0], P[n + 1][0], L - n), M.lerp(P[n][1], P[n + 1][1], L - n)]; ctx.lineTo(...head); }
      ctx.stroke(); ctx.restore();
      M.glow(ctx, head[0], head[1], 90, "rgba(200,185,157,.35)");
      M.icon(ctx, "ship", head[0], head[1] - 34, 52, { col: C.white });
      M.pin(ctx, ...M.proj(121.47, 31.23, cam), t, s.t0 + 0.2, { col: C.beige, label: "ASIE", sub: "usines", al: "right", dx: -20 });
      M.pin(ctx, ...M.proj(4.48, 51.92, cam), t, s.t0 + 1.2, { col: C.beige, label: "EUROPE", sub: "magasins" });
      M.txt(ctx, "PAR BATEAU", M.W / 2, 170, { size: 54, w: 900, ls: 10, al: "center", a: M.p(t, c("en bateau"), 0.6) });
    },
  });

  // 2.4 — 5 à 6 mois, parfois beaucoup plus ------------------------------------------------------------------
  const tEnt = c("Entre le dessin"), tMois = c("cinq, six mois"), tPlus = c("parfois beaucoup plus");
  M.sfx("tick_roll", tMois - 0.2, -11);
  M.sfx("impact", tMois + 0.6, -7);
  M.sfx("whoosh_fast", tPlus, -10);
  M.shot({
    t0: tEnt - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      pipeline(ctx, t, [-9, -9, -9, -9], 280, 0.7);
      const X0 = 240, X1 = 1680, Y = 640, mw = (X1 - X0) / 12;
      M.line(ctx, X0, Y, X1, Y, M.p(t, tEnt, 1.0), { col: C.anth, w: 2 });
      for (let m = 0; m <= 12; m++) {
        const a = M.p(t, tEnt + m * 0.04, 0.4);
        M.line(ctx, X0 + m * mw, Y - 10, X0 + m * mw, Y + 10, 1, { col: C.grey, w: 2, a });
        if (m > 0) M.txt(ctx, `M${m}`, X0 + (m - 0.5) * mw, Y + 50, { size: 20, w: 600, fam: "t", al: "center", col: C.dim, a });
      }
      M.txt(ctx, "DESSIN", X0, Y - 40, { size: 22, w: 700, ls: 3, col: C.beige, a: M.p(t, tEnt, 0.5) });
      const fill = M.p(t, tMois - 0.3, 1.4, M.e.inOutCubic);
      M.rrect(ctx, X0, Y - 26, Math.max(1, 6 * mw * fill), 52, 4, { fill: C.beige, a: 0.9 * M.p(t, tMois - 0.3, 0.2) });
      const ext = M.p(t, tPlus, 1.2, M.e.outCubic);
      if (ext > 0) M.rrect(ctx, X0 + 6 * mw, Y - 26, 3.5 * mw * ext, 52, 4, { stroke: C.red, w: 3, dash: [10, 8] });
      M.txt(ctx, "RAYON", X0 + 6 * mw, Y - 40, { size: 22, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, tMois + 0.9, 0.5) });
      M.chars(ctx, "5 À 6", M.W / 2 - 30, 860, t, tMois - 0.1, { size: 120, w: 900, al: "right", stagger: 0.12 });
      M.chars(ctx, "MOIS", M.W / 2 + 10, 860, t, tMois + 0.35, { size: 120, w: 300, col: C.beige, stagger: 0.06 });
      M.txt(ctx, "PARFOIS BEAUCOUP PLUS", X0 + 9.5 * mw, Y - 40, { size: 22, w: 700, ls: 3, al: "right", col: C.red, a: ext });
    },
  });

  // 2.5 — Un pari, un an à l'avance --------------------------------------------------------------------------
  const tPari = c("font un pari"), tAn = c("presque un an"), tPorter = c("envie de porter");
  M.sfx("impact", tPari + 0.25, -6);
  M.sfx("whoosh_soft", tAn - 0.2, -10);
  M.shot({
    t0: c("Autrement dit") - 0.2, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      M.dust(ctx, t, { n: 40 });
      M.txt(ctx, "CHAQUE SAISON", M.W / 2, 300, { size: 28, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, c("chaque saison"), 0.5) });
      const s = 1 + 0.05 * M.p(t, tPari, 4, M.e.lin);
      ctx.save(); ctx.translate(M.W / 2, 430); ctx.scale(s, s);
      M.chars(ctx, "UN PARI", 0, 40, t, tPari, { size: 170, w: 900, ls: 14, al: "center" });
      ctx.restore();
      M.icon(ctx, "dices", M.W / 2 - 470, 420, 110, { col: C.red, a: M.p(t, tPari + 0.3, 0.5) });
      // frise : aujourd'hui → ~1 an plus tard
      const a = M.p(t, tAn - 0.1, 0.6), X0 = 560, X1 = 1360, Y = 700;
      M.circle(ctx, X0, Y, 9, { fill: C.white, a });
      M.txt(ctx, "AUJOURD'HUI", X0, Y + 50, { size: 22, w: 700, ls: 3, al: "center", a });
      M.curve(ctx, [X0 + 20, Y], [X1 - 20, Y], -0.18, M.p(t, tAn, 1.3), { col: C.red, w: 3, arrow: true, a });
      M.circle(ctx, X1, Y, 9, { fill: C.red, a: M.p(t, tAn + 1.1, 0.4) });
      M.txt(ctx, "≈ 1 AN PLUS TARD", X1, Y + 50, { size: 22, w: 700, ls: 3, al: "center", col: C.red, a: M.p(t, tAn + 1.1, 0.4) });
      for (let i = 0; i < 3; i++) {
        const ai = M.p(t, tPorter - 0.2 + i * 0.15, 0.5, M.e.outBack);
        M.icon(ctx, "shirt", 760 + i * 200, 860, 64, { col: C.grey, a: ai });
        M.txt(ctx, "?", 800 + i * 200, 840, { size: 40, w: 900, col: C.beige, a: ai });
      }
    },
  });

  // 2.6 — Raison / erreur → invendus → soldes → marges -------------------------------------------------------
  const tOk = c("Quand elles ont raison"), tKo = c("Quand elles se trompent"), tInv = c("montagnes d'invendus");
  const tSol = c("les soldes"), tRab = c("rabais énormes");
  M.sfx("pop", tOk + 0.1, -9);
  M.sfx("boxes", tInv - 0.2, -7);
  M.sfx("impact", tSol + 0.1, -5);
  M.sfx("swell", tRab - 0.3, -14);
  M.shot({
    t0: tOk - 0.25, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const fadeTop = 1 - M.p(t, tSol - 0.6, 0.6);
      // colonne gauche : raison
      const aL = M.p(t, tOk, 0.6) * fadeTop;
      M.circle(ctx, 520, 330, 70, { stroke: C.beige, w: 3, a: aL });
      M.icon(ctx, "check", 520, 330, 70, { col: C.beige, a: aL, sw: 2.5 });
      M.txt(ctx, "ELLES ONT RAISON", 520, 470, { size: 34, w: 800, ls: 3, al: "center", a: aL });
      M.txt(ctx, "tout va bien", 520, 520, { size: 28, w: 500, fam: "t", al: "center", col: C.grey, a: aL * M.p(t, c("tout va bien"), 0.5) });
      // colonne droite : erreur → montagne d'invendus
      const aR = M.p(t, tKo, 0.6) * fadeTop;
      M.circle(ctx, 1400, 330, 70, { stroke: C.red, w: 3, a: aR });
      M.icon(ctx, "x", 1400, 330, 70, { col: C.red, a: aR, sw: 2.5 });
      M.txt(ctx, "ELLES SE TROMPENT", 1400, 470, { size: 34, w: 800, ls: 3, al: "center", a: aR });
      const q = M.p(t, tInv - 0.3, 1.6, M.e.outCubic);
      const rows = [9, 8, 7, 6, 5, 4, 3, 2, 1];
      let k = 0; const nb = Math.floor(q * 45);
      rows.forEach((n, row) => {
        for (let i = 0; i < n; i++, k++) {
          if (k >= nb) return;
          M.rrect(ctx, 1400 - n * 24 + i * 48, 820 - row * 34, 44, 30, 3, { fill: "#2a2723", stroke: C.beige, w: 1, a: fadeTop });
        }
      });
      M.txt(ctx, "INVENDUS", 1400, 900, { size: 30, w: 800, ls: 8, al: "center", col: C.red, a: M.p(t, tInv + 0.4, 0.5) * fadeTop });
      // soldes : étiquette qui se balance
      const aS = M.p(t, tSol - 0.1, 0.5);
      if (aS > 0) {
        const sw = Math.sin((t - tSol) * 4) * Math.exp(-(t - tSol) * 1.2) * 0.35;
        ctx.save(); ctx.translate(640, 300); ctx.rotate(sw - 0.08); ctx.globalAlpha = aS;
        M.line(ctx, 0, -120, 0, -10, 1, { col: C.grey, w: 2 });
        ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(170, 0); ctx.lineTo(170, 260); ctx.lineTo(-170, 260); ctx.closePath();
        ctx.fillStyle = C.red; ctx.fill();
        M.circle(ctx, 0, 30, 12, { fill: C.black });
        M.txt(ctx, "SOLDES", 0, 160, { size: 80, w: 900, ls: 4, al: "center" });
        M.txt(ctx, "rabais énormes", 0, 215, { size: 26, w: 500, fam: "t", al: "center", a: M.p(t, tRab, 0.5) });
        ctx.restore();
      }
      // marge qui fond
      const aM = M.p(t, tRab - 0.2, 0.5);
      if (aM > 0) {
        const shrink = M.p(t, c("mangent les marges"), 1.4, M.e.inOutCubic);
        M.txt(ctx, "MARGE", 1000, 380, { size: 28, w: 700, ls: 6, col: C.beige, a: aM });
        M.rrect(ctx, 1000, 410, 700, 60, 4, { stroke: C.anth, w: 2, a: aM });
        M.rrect(ctx, 1000, 410, M.lerp(700, 170, shrink), 60, 4, { fill: shrink > 0.5 ? C.red : C.beige, a: aM });
        M.icon(ctx, "trending-down", 1760, 440, 70, { col: C.red, a: shrink });
      }
    },
  });

  // 2.7 — Tout le monde… sauf un ------------------------------------------------------------------------------
  const tTous = c("Tout le monde accepte"), tSauf = c("sauf un ancien commis");
  M.sfx("heartbeat", tSauf - 0.6, -10);
  M.sfx("whoosh_soft", tSauf + 0.4, -10);
  M.shot({
    t0: tTous - 0.3, tin: { type: "fade", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const zoom = 1 + 1.6 * M.p(t, tSauf + 0.2, 2.6, M.e.inOutCubic);
      const fx = 960, fy = 520;
      ctx.save(); ctx.translate(fx, fy); ctx.scale(zoom, zoom); ctx.translate(-fx, -fy);
      const cols = 13, rows = 6;
      for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
        const x = 240 + k * 120, y = 220 + r * 120;
        const him = r === 2 && k === 6;
        const bob = Math.sin(t * 3 + r * 0.4 + k * 0.3) * 3 * (1 - M.p(t, tSauf, 0.5));
        const a = M.p(t, tTous - 0.2 + (r + k) * 0.02, 0.4) * (him ? 1 : 1 - 0.75 * M.p(t, tSauf, 0.6));
        M.icon(ctx, "user-round", x, y + bob, 76, { col: him && t > tSauf ? C.red : C.grey, a });
      }
      ctx.restore();
      M.txt(ctx, "TOUT LE MONDE ACCEPTE CE SYSTÈME", M.W / 2, 140, { size: 34, w: 800, ls: 5, al: "center", a: M.env(t, tTous, tSauf + 0.2, 0.5, 0.4) });
      const aL = M.p(t, tSauf + 1.2, 0.7);
      M.txt(ctx, "SAUF UN ANCIEN COMMIS", M.W / 2, 820, { size: 40, w: 800, ls: 5, al: "center", a: aL, shadow: 20 });
      M.txt(ctx, "DE LA COROGNE", M.W / 2, 870, { size: 30, w: 400, ls: 10, al: "center", col: C.beige, a: aL, shadow: 20 });
    },
  });
})();
