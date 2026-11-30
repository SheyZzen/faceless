// PARTIE 07 — AUJOURD'HUI ET LA LEÇON : Shein, ×37, nouvelle stratégie, Marta Ortega, la leçon.
/* global M */
(() => {
  const C = M.C, c = M.cues("07"), S = M.scene["07"];
  M.music("shein", S.start - 0.4, M.scene["08"].start + 0.8, -2, 0.8, 2);

  /** Smartphone avec une application d'achat générique qui défile. */
  const phone = (ctx, t, x, y, a, o = {}) => {
    ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y);
    M.rrect(ctx, -190, -380, 380, 760, 46, { fill: "#0c0c0c", stroke: "#3a3a3a", w: 4 });
    ctx.beginPath(); ctx.roundRect(-172, -362, 344, 724, 34); ctx.clip();
    ctx.fillStyle = "#f4f2ee"; ctx.fillRect(-172, -362, 344, 724);
    const sc = ((t - (o.t0 || 0)) * (o.speed || 220)) % 220;
    const pal = ["#A52A2A", "#C8B99D", "#292929", "#d9d2c4", "#8C8981", "#b8a27a", "#5a5852", "#e6ded0"];
    for (let r = -1; r < 6; r++) for (let k = 0; k < 2; k++) {
      const yy = -250 + r * 220 - sc, xx = -158 + k * 166;
      const id = r + Math.floor(((t - (o.t0 || 0)) * (o.speed || 220)) / 220);
      ctx.fillStyle = pal[(((id * 2 + k) % 8) + 8) % 8]; ctx.fillRect(xx, yy, 150, 170);
      ctx.fillStyle = "#c9c4ba"; ctx.fillRect(xx, yy + 180, 110, 10); ctx.fillRect(xx, yy + 196, 60, 10);
    }
    ctx.fillStyle = "#f4f2ee"; ctx.fillRect(-172, -362, 344, 92);
    M.txt(ctx, "SHEIN", 0, -300, { size: 34, w: 900, ls: 8, al: "center", col: "#111" });
    ctx.restore();
  };

  // 7.1 — Shein : fondée en Chine, en ligne, la logique poussée à l'extrême ------------------------------------------
  const tSh = c("c'est Shein"), tCN = c("fondée en Chine"), tOn = c("uniquement en ligne"), tExt = c("à l'extrême");
  M.sfx("glitch", S.start - 0.1, -8);
  M.sfx("notification", tSh + 0.3, -8);
  M.sfx("notification", tOn + 0.3, -9);
  M.sfx("ui_click", tCN, -10);
  M.sfx("riser_short", tExt - 1.2, -11);
  M.shot({
    t0: S.start - 0.1, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 25 });
      M.chapter(ctx, t, S.start + 0.2, 6, "Aujourd'hui, et la leçon");
      phone(ctx, t, 1380, 560, M.p(t, tSh - 0.3, 0.6), { t0: tSh, speed: 240 + 400 * M.p(t, tExt - 1, 1.5) });
      // notifications
      [["Nouveautés", tSh + 0.3], ["Nouveautés", tOn + 0.3], ["+ de nouveautés", tExt - 0.6]].forEach(([s, tm], i) => {
        const a = M.env(t, tm, tm + 2.4, 0.25, 0.4);
        const yy = 300 + i * 90 - 30 * M.p(t, tm, 0.3);
        M.rrect(ctx, 1560, yy, 300, 64, 32, { fill: C.red, a });
        M.icon(ctx, "bell", 1600, yy + 32, 30, { col: C.white, a });
        M.txt(ctx, s, 1630, yy + 41, { size: 24, w: 600, fam: "t", a });
      });
      M.chars(ctx, "SHEIN", 180, 470, t, tSh, { size: 170, w: 900, ls: 14, stagger: 0.06 });
      const items = [["globe", "fondée en Chine", tCN], ["shopping-cart", "vend presque uniquement en ligne", tOn], ["gauge", "la logique de Zara, poussée à l'extrême", tExt - 0.5]];
      items.forEach(([ic, s, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5);
        M.icon(ctx, ic, 215, 600 + i * 90, 50, { col: i === 2 ? C.red : C.beige, a });
        M.txt(ctx, s, 270, 613 + i * 90, { size: 34, w: 600, fam: "t", a, col: i === 2 ? C.white : C.white });
      });
    },
  });

  // 7.2 — ×37 -----------------------------------------------------------------------------------------------------------
  const tReu = c("selon une analyse"), t37 = c("37 fois plus");
  M.sfx("tick_roll", t37 - 0.2, -8);
  M.sfx("impact_big", t37 + 0.9, -5);
  M.shot({
    t0: tReu - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      M.txt(ctx, "NOUVEAUX PRODUITS MIS EN LIGNE", 150, 190, { size: 40, w: 900, ls: 3, a: M.p(t, c("nouveaux produits") - 0.4, 0.6) });
      M.txt(ctx, "sur la période étudiée", 152, 235, { size: 26, w: 500, fam: "t", col: C.beige, a: M.p(t, c("période étudiée"), 0.5) });
      const p = M.p(t, t37 - 0.2, 1.2, M.e.outQuart);
      M.counter(ctx, 1, 37, p, 640, 620, { size: 300, w: 900, al: "right", pre: "×", col: p >= 1 ? C.red : C.white, a: M.p(t, t37 - 0.2, 0.2) });
      // pictogramme : 1 carré Zara, 37 carrés Shein
      const aZ = M.p(t, t37 + 0.5, 0.5);
      M.txt(ctx, "ZARA", 860, 400, { size: 26, w: 800, ls: 6, col: C.beige, a: aZ });
      M.rrect(ctx, 860, 420, 44, 44, 3, { fill: C.beige, a: aZ });
      M.txt(ctx, "SHEIN", 860, 540, { size: 26, w: 800, ls: 6, col: C.red, a: aZ });
      const n = Math.floor(37 * M.p(t, t37 + 0.7, 1.4));
      for (let i = 0; i < n; i++) M.rrect(ctx, 860 + (i % 13) * 56, 560 + Math.floor(i / 13) * 56, 44, 44, 3, { fill: C.red });
      M.source(ctx, "Source : analyse de l'agence Reuters (2023), sur la période étudiée", M.p(t, tReu, 0.6));
    },
  });

  // 7.3 — Les géants ← Zara ← Shein (écho de l'accroche) -----------------------------------------------------------------
  const tBat = c("Zara a battu"), tNv = c("un nouveau venu"), tAZ = c("à Zara", { after: tNv });
  M.sfx("whoosh_fast", tBat + 0.6, -9);
  M.sfx("whoosh_fast", tAZ - 0.2, -7);
  M.sfx("impact", tAZ + 0.1, -7);
  M.shot({
    t0: tBat - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const box = (x, label, col, a, sub) => {
        M.rrect(ctx, x - 190, 420, 380, 170, 10, { fill: "#1b1b1b", stroke: col, w: 2, a });
        M.txt(ctx, label, x, 525, { size: label.length > 6 ? 40 : 58, w: 900, ls: label.length > 6 ? 3 : 6, al: "center", a });
        if (sub) M.txt(ctx, sub, x, 640, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a });
      };
      box(460, "LES GÉANTS", C.anth, M.p(t, c("les géants") - 0.2, 0.5), "");
      box(960, "ZARA", C.beige, M.p(t, tBat, 0.5), "");
      box(1460, "SHEIN", C.red, M.p(t, tNv - 0.2, 0.5), "un nouveau venu");
      M.curve(ctx, [750, 470], [670, 470], 0, M.p(t, c("plus rapide qu'eux") - 0.3, 0.5), { col: C.beige, w: 4, arrow: true });
      M.txt(ctx, "plus rapide", 710, 440, { size: 22, w: 600, fam: "t", al: "center", col: C.beige, a: M.p(t, c("plus rapide qu'eux"), 0.5) });
      M.curve(ctx, [1250, 470], [1170, 470], 0, M.p(t, tAZ - 0.2, 0.5), { col: C.red, w: 4, arrow: true });
      M.txt(ctx, "LA MÊME CHOSE… À ZARA", M.W / 2, 300, { size: 36, w: 900, ls: 6, al: "center", col: C.red, a: M.p(t, tAZ, 0.5) });
    },
  });

  // 7.4 — Nouvelle stratégie : monter en gamme ; Lefties --------------------------------------------------------------------
  const tStr = c("change de stratégie"), tGam = c("monte en gamme"), tLef = c("Lefties");
  const cards = [["sparkles", "COLLECTIONS PLUS TRAVAILLÉES", c("collections plus travaillées")], ["tag", "PRIX PLUS ÉLEVÉS", c("prix plus élevés")], ["store", "MAGASINS PLUS SOIGNÉS", c("magasins plus soignés")]];
  M.sfx("whoosh_soft", tStr - 0.6, -10);
  M.sfx("whoosh_soft", tGam, -8);
  cards.forEach((k) => M.sfx("pop", k[2], -9));
  M.sfx("pop", tLef, -6);
  M.shot({
    t0: c("Alors Zara change") - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "UNE NOUVELLE STRATÉGIE", 150, 180, { size: 46, w: 900, ls: 4, a: M.p(t, tStr - 0.2, 0.6) });
      const X0 = 300, X1 = 1560, Y = 400, ax = M.p(t, c("prix le plus bas") - 0.4, 0.6);
      M.line(ctx, X0, Y, X1, Y, ax, { col: C.grey, w: 3 });
      M.txt(ctx, "PRIX BAS", X0 - 24, Y + 8, { size: 20, w: 700, ls: 3, al: "right", col: C.grey, a: ax });
      M.txt(ctx, "HAUT DE GAMME", X1 + 24, Y + 8, { size: 20, w: 700, ls: 3, col: C.grey, a: ax });
      const dot = (u, lab, col, a, up = true) => {
        const x = M.lerp(X0, X1, u);
        M.circle(ctx, x, Y, 16, { fill: col, a });
        M.txt(ctx, lab, x, Y + (up ? -34 : 64), { size: 30, w: 900, ls: 4, al: "center", col, a });
      };
      dot(0.08, "SHEIN", C.grey, ax);
      const zu = M.lerp(0.35, 0.72, M.p(t, tGam - 0.2, 1.6, M.e.inOutCubic));
      dot(zu, "ZARA", C.white, ax);
      if (t > tGam) M.curve(ctx, [M.lerp(X0, X1, 0.36), Y - 70], [M.lerp(X0, X1, zu) - 30, Y - 70], -0.1, M.p(t, tGam, 1.0), { col: C.red, w: 3, arrow: true, a: 1 - M.p(t, cards[0][2], 0.6) });
      dot(0.2, "LEFTIES", C.red, M.p(t, tLef - 0.1, 0.5), false);
      M.txt(ctx, "pour les petits budgets", M.lerp(X0, X1, 0.2), Y + 100, { size: 22, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tLef, 0.5) });
      cards.forEach(([ic, lab, tm], i) => {
        const a = M.p(t, tm - 0.15, 0.5, M.e.outBack), x = 260 + i * 480;
        M.card(ctx, x, 600, 440, 200, a);
        M.icon(ctx, ic, x + 70, 700, 60, { col: C.beige, a });
        const words = lab.split(" "), l1 = words.slice(0, 2).join(" "), l2 = words.slice(2).join(" ");
        M.txt(ctx, l1, x + 120, 690, { size: 28, w: 800, ls: 1, a });
        M.txt(ctx, l2, x + 120, 728, { size: 28, w: 800, ls: 1, col: C.beige, a });
      });
    },
  });

  // 7.5 — 4e année record ; Marta Ortega ------------------------------------------------------------------------------------
  const tFn = c("Pour l'instant"), tRec = c("quatrième année record"), tMarta = c("Marta Ortega");
  M.sfx("whoosh_soft", tFn - 0.4, -10);
  [0, 1, 2, 3].forEach((i) => M.sfx("pop", c("En 2025") + i * 0.25, -11));
  M.sfx("impact_soft", tRec + 0.6, -6);
  M.sfx("whoosh_soft", tMarta - 0.5, -9);
  M.shot({
    t0: tFn - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "POUR L'INSTANT, ÇA FONCTIONNE", 150, 180, { size: 42, w: 900, ls: 3, a: M.p(t, tFn, 0.6) });
      const yrs = [2022, 2023, 2024, 2025];
      yrs.forEach((y, i) => {
        const tm = c("En 2025") + i * 0.25, p = M.p(t, tm, 0.8, M.e.outCubic), h = (240 + i * 70) * p, x = 220 + i * 170;
        const last = i === 3;
        M.rrect(ctx, x, 800 - h, 120, h, 4, { fill: last ? C.red : "#4a4844" });
        M.txt(ctx, String(y), x + 60, 845, { size: 26, w: 800, al: "center", col: last ? C.white : C.grey, a: p });
        M.icon(ctx, "star", x + 60, 800 - h - 40, 36, { col: last ? C.red : C.beige, a: M.p(t, tm + 0.6, 0.4) });
      });
      M.txt(ctx, "4 ANNÉES RECORD D'AFFILÉE", 220, 300, { size: 30, w: 800, ls: 3, col: C.beige, a: M.p(t, tRec, 0.6) });
      M.txt(ctx, "schéma illustratif", 220, 890, { size: 18, w: 500, fam: "t", col: C.dim, a: M.p(t, tRec, 0.6) });
      // Marta Ortega
      const a = M.p(t, tMarta - 0.4, 0.7);
      if (a > 0) {
        const X = 1000 + (1 - a) * 60;
        M.txt(ctx, "AMANCIO ORTEGA", X + 30, 330, { size: 30, w: 800, ls: 3, col: C.grey, a });
        M.txt(ctx, "fondateur", X + 30, 368, { size: 24, w: 500, fam: "t", col: C.dim, a });
        M.line(ctx, X + 40, 390, X + 40, 470, M.p(t, c("la fille du fondateur"), 0.6), { col: C.beige, w: 2, a });
        M.card(ctx, X, 480, 700, 280, a, { accent: C.red });
        M.icon(ctx, "user-round", X + 100, 590, 110, { col: C.beige, a });
        M.txt(ctx, "MARTA ORTEGA", X + 190, 585, { size: 52, w: 900, ls: 2, a });
        M.txt(ctx, "sa fille", X + 192, 630, { size: 26, w: 500, fam: "t", col: C.beige, a: a * M.p(t, c("la fille du fondateur"), 0.5) });
        M.txt(ctx, "PRÉSIDE LE GROUPE DEPUIS 2022", X + 50, 720, { size: 28, w: 800, ls: 2, col: C.red, a: a * M.p(t, c("qui préside"), 0.5) });
      }
    },
  });

  // 7.6 — La leçon : arrêter de deviner, s'organiser ----------------------------------------------------------------------------
  const tLec = c("Et la leçon"), tDev = c("devinait mieux"), tOrg = c("s'est organisée");
  M.sfx("swell", tLec - 0.3, -10);
  M.sfx("strike", tDev + 0.3, -6);
  M.sfx("impact_soft", tOrg + 0.3, -6);
  M.shot({
    t0: tLec - 0.3, tin: { type: "black", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.dust(ctx, t, { n: 50, a: 0.18 });
      M.kicker(ctx, "LA LEÇON", M.W / 2 - 90, 220, M.p(t, tLec, 0.6));
      M.txt(ctx, "dépasse largement la mode", M.W / 2, 280, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, c("dépasse largement"), 0.6) });
      const aD = M.p(t, c("Zara n'a pas gagné") - 0.2, 0.6);
      M.txt(ctx, "Zara n'a pas gagné parce qu'elle", M.W / 2 - 40, 430, { size: 36, w: 500, fam: "t", al: "right", col: C.grey, a: aD });
      M.txt(ctx, "DEVINAIT MIEUX", M.W / 2, 430, { size: 54, w: 900, ls: 2, col: C.grey, a: aD });
      const w = M.measure(ctx, "DEVINAIT MIEUX", { size: 54, w: 900, ls: 2 });
      M.line(ctx, M.W / 2 - 6, 412, M.W / 2 + w + 6, 412, M.p(t, tDev + 0.3, 0.4, M.e.outExpo), { col: C.red, w: 6 });
      const aO = M.p(t, tOrg - 0.2, 0.6);
      M.txt(ctx, "mais parce qu'elle s'est", M.W / 2 - 40, 590, { size: 36, w: 500, fam: "t", al: "right", col: C.white, a: aO });
      M.chars(ctx, "ORGANISÉE", M.W / 2, 600, t, tOrg, { size: 84, w: 900, ls: 4, stagger: 0.04, col: C.white });
      M.txt(ctx, "pour ne plus avoir besoin de deviner", M.W / 2, 680, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, c("plus avoir besoin"), 0.5) });
    },
  });

  // 7.7 — Écouter, produire petit, réagir vite ----------------------------------------------------------------------------------
  const pill = [["ear", "ÉCOUTER", "le terrain", c("Écouter le terrain")], ["boxes", "PRODUIRE", "petit", c("produire petit")], ["zap", "RÉAGIR", "vite", c("réagir vite")]];
  pill.forEach((p) => M.sfx("impact_soft", p[3] + 0.05, -8));
  M.shot({
    t0: pill[0][3] - 0.35, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      pill.forEach(([ic, a1, a2, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack), x = 360 + i * 600;
        M.circle(ctx, x, 440, 120 * a, { fill: "#1d1d1d", stroke: i === 2 ? C.red : C.beige, w: 3 });
        M.icon(ctx, ic, x, 440, 110, { col: i === 2 ? C.red : C.white, a });
        M.txt(ctx, a1, x, 660, { size: 56, w: 900, ls: 4, al: "center", a });
        M.txt(ctx, a2, x, 715, { size: 34, w: 400, al: "center", col: C.beige, a });
      });
    },
  });

  // 7.8 — La phrase-clé --------------------------------------------------------------------------------------------------------
  const tKey = c("Dans beaucoup de métiers"), tAd = c("s'adapte le plus vite"), tPr = c("prévoit le mieux");
  M.sfx("whoosh_soft", tKey - 0.4, -9);
  M.sfx("impact", tPr + 0.5, -8);
  M.shot({
    t0: tKey - 0.3, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      M.txt(ctx, "DANS BEAUCOUP DE MÉTIERS", M.W / 2, 330, { size: 26, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, tKey, 0.6) });
      M.words(ctx, "Celui qui s'adapte le plus vite", M.W / 2, 480, t, c("celui qui s'adapte"), { size: 78, w: 900, al: "center", stagger: 0.12, hl: [2, 3, 4, 5] });
      M.words(ctx, "bat celui qui prévoit le mieux.", M.W / 2, 590, t, c("bat celui"), { size: 78, w: 300, al: "center", stagger: 0.12 });
      void tAd;
    },
  });
})();
