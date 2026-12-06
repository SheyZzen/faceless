// SHORT NATIF VERTICAL (1080×1920) — « Une goutte d'étain, 50 000 fois par seconde » (partie 07)
// Zone utile : y 150 → 1180 (sous-titres à 1450, bouton à 1230 ajoutés automatiquement).
/* global M */
(() => {
  const C = M.C, c = M.cues("07"), CX = M.W / 2;

  // V1 — Comment on fabrique une lumière qui n'existe pas ? Accrochez-vous ----------------------------------------------------------
  const tCom = c("comment on fabrique"), tExi = c("qui n'existe pas"), tAcc = c("Accrochez-vous");
  M.sfx("riser_short", tAcc - 0.6, -12);
  M.shot({
    t0: tCom - 0.8,
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(217,201,242,0.10)" });
      M.txt(ctx, "COMMENT", CX, 380, { size: 70, w: 300, ls: 12, al: "center", col: C.beige });
      M.txt(ctx, "FABRIQUER", CX, 520, { size: 120, w: 900, al: "center" });
      M.txt(ctx, "UNE LUMIÈRE", CX, 660, { size: 120, w: 900, al: "center", col: M.LIGHT });
      M.chars(ctx, "QUI N'EXISTE PAS ?", CX, 800, t, tExi, { size: 84, w: 900, al: "center", stagger: 0.03 });
      M.glow(ctx, CX, 1020, 260, "rgba(217,201,242,.5)", M.p(t, tAcc, 0.6) * (0.7 + 0.3 * Math.sin(t * 8)));
    },
  });

  // V2 — Plan IA : une goutte d'étain fondu, sous vide, plus petite qu'un cheveu -------------------------------------------------------
  const tGou = c("une minuscule goutte"), tChe = c("l'épaisseur d'un cheveu");
  M.sfx("drip", tGou + 0.3, -14, { len: 1.2 });
  M.shot({
    t0: tAcc + 0.6, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "etain", s.lt, { dark: 0.1, vitesse: 0.7 });
      M.txt(ctx, "DANS LA MACHINE", CX, 260, { size: 40, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, s.t0, 0.5), shadow: 14 });
      M.txt(ctx, "UNE GOUTTE", CX, 950, { size: 110, w: 900, al: "center", a: M.p(t, tGou, 0.5), shadow: 24 });
      M.txt(ctx, "D'ÉTAIN FONDU", CX, 1060, { size: 80, w: 900, al: "center", col: C.beige, a: M.p(t, tGou + 0.4, 0.5), shadow: 24 });
      M.txt(ctx, "plus petite qu'un cheveu", CX, 1140, { size: 40, w: 500, fam: "t", al: "center", a: M.p(t, tChe - 0.4, 0.5), shadow: 14 });
    },
  });

  // V3 — Laser 1 : la crêpe ; laser 2 : le plasma, ~40 × la surface du Soleil ---------------------------------------------------------
  const tLas = c("Un laser la frappe"), tCre = c("comme une crêpe"), tDeu = c("une deuxième impulsion"), tPla = c("devient un plasma"), t40 = c("environ 40 fois");
  M.sfx("laser_shot", tLas + 0.3, -6); M.sfx("laser_shot", tDeu + 0.3, -5); M.sfx("plasma_burst", tDeu + 0.45, -5); M.sfx("impact", t40 + 0.3, -9);
  M.shot({
    t0: tLas - 0.3, tin: { type: "cut", dur: 0 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#08080a" });
      const X = CX, Y = 560, h1 = M.p(t, tLas + 0.3, 0.35, M.e.outCubic), h2 = M.p(t, tDeu + 0.4, 0.25);
      const shot = (tm) => { const a = M.env(t, tm, tm + 0.35, 0.03, 0.25); if (a <= 0) return;
        ctx.save(); ctx.shadowColor = "#ff3b30"; ctx.shadowBlur = 30; M.line(ctx, 0, Y, X - 50, Y, 1, { col: "#ff3b30", w: 12, a }); ctx.restore(); };
      shot(tLas + 0.3); shot(tDeu + 0.4);
      M.txt(ctx, "LASER", 80, Y - 40, { size: 34, w: 900, ls: 6, col: "#ff6b60", a: M.p(t, tLas, 0.4) });
      if (h2 <= 0) {
        const rx = M.lerp(44, 150, h1), ry = M.lerp(44, 16, h1);
        const g = ctx.createRadialGradient(X - 12, Y - 12, 2, X, Y, rx);
        g.addColorStop(0, "#f4e2c8"); g.addColorStop(0.5, "#c58a4e"); g.addColorStop(1, "#5a3a22");
        ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(X, Y, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
        M.txt(ctx, "1 · APLATIE", CX, 300, { size: 64, w: 900, ls: 3, al: "center", a: M.p(t, tLas + 0.3, 0.4) });
        M.txt(ctx, "COMME UNE CRÊPE", CX, 380, { size: 50, w: 600, ls: 3, al: "center", col: C.beige, a: M.p(t, tCre - 0.3, 0.4) });
      } else {
        const r = M.lerp(30, 260, M.e.outExpo(h2)), pulse = 1 + 0.05 * Math.sin(t * 30);
        M.glow(ctx, X, Y, r * 2.6 * pulse, "rgba(217,201,242,.55)");
        M.glow(ctx, X, Y, r * 1.2 * pulse, "rgba(255,255,255,.9)");
        M.txt(ctx, "2 · UN PLASMA", CX, 300, { size: 64, w: 900, ls: 3, al: "center", a: M.p(t, tPla - 0.2, 0.4) });
      }
      M.white(ctx, M.env(t, tDeu + 0.4, tDeu + 0.75, 0.03, 0.3) * 0.85);
      const at = M.p(t, t40 - 0.1, 0.5);
      M.txt(ctx, "≈ 40 ×", CX, 960, { size: 170, w: 900, al: "center", col: C.red, a: at });
      M.txt(ctx, "LA TEMPÉRATURE DE LA", CX, 1050, { size: 40, w: 800, ls: 3, al: "center", a: at });
      M.txt(ctx, "SURFACE DU SOLEIL", CX, 1110, { size: 40, w: 800, ls: 3, al: "center", a: M.p(t, t40 + 0.8, 0.5) });
    },
  });

  // V4 — La bonne lumière : 13,5 nm ; la goutte suivante… 50 000 fois par seconde --------------------------------------------------------
  const tBon = c("la bonne lumière"), tSui = c("Puis la goutte suivante"), t50 = c("50 000 fois par seconde");
  M.sfx("tick_roll", t50, -12, { len: 1.6 }); M.sfx("impact", t50 + 1.5, -8);
  M.shot({
    t0: tBon - 0.6, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#08080a" });
      M.txt(ctx, "LA BONNE LUMIÈRE", CX, 260, { size: 60, w: 900, ls: 4, al: "center", a: M.p(t, tBon - 0.3, 0.5) * (1 - M.p(t, tSui - 0.2, 0.3)) });
      M.txt(ctx, "13,5 nm", CX, 400, { size: 130, w: 900, al: "center", col: M.LIGHT, a: M.p(t, tBon + 0.6, 0.5) * (1 - M.p(t, tSui - 0.2, 0.3)) });
      const rate = M.lerp(2, 30, M.p(t, t50 - 0.5, 1.5, M.e.inCubic)), fr = (x) => x - Math.floor(x);
      const X = CX, Y = 620, ph = fr((t - tSui) * rate * 0.25 + 10);
      const on = M.p(t, tSui - 0.3, 0.4);
      for (let k = 0; k < 6; k++) { const y = Y - 380 + ((k + ph) / 6) * 380; if (y < Y - 6) M.circle(ctx, X, y, 12, { fill: "#c58a4e", a: on }); }
      const fl = fr((t - tSui) * rate * 1.5);
      M.glow(ctx, X, Y, 200, "rgba(217,201,242,.6)", on * (0.5 + 0.5 * (1 - fl)));
      M.glow(ctx, X, Y, 70, "rgba(255,255,255,.9)", on * (0.6 + 0.4 * (1 - fl)));
      const a5 = M.p(t, t50 - 0.2, 0.4);
      M.counter(ctx, 0, 50000, M.p(t, t50, 1.4, M.e.outCubic), CX, 1000, { size: 170, w: 900, al: "center", pre: "≈ ", a: a5 });
      M.txt(ctx, "GOUTTES PAR SECONDE", CX, 1090, { size: 50, w: 800, ls: 4, al: "center", col: C.red, a: a5 });
    },
  });

  // V5 — TRUMPF : le laser industriel le plus puissant du monde ------------------------------------------------------------------------
  const tTru = c("Trumpf"), tPui = c("le plus puissant du monde");
  M.sfx("impact_big", tTru + 0.2, -8);
  M.shot({
    t0: c("Le laser qui fait ça") - 0.3, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.14)" });
      ctx.save(); ctx.shadowColor = "#ff3b30"; ctx.shadowBlur = 40;
      M.line(ctx, 0, 620, M.W, 620, M.p(t, c("Le laser qui fait ça"), 0.8), { col: "#ff3b30", w: 10 }); ctx.restore();
      M.txt(ctx, "LE LASER", CX, 400, { size: 56, w: 300, ls: 12, al: "center", col: C.beige, a: M.p(t, c("Le laser qui fait ça"), 0.5) });
      M.chars(ctx, "TRUMPF", CX, 860, t, tTru, { size: 170, w: 900, ls: 14, al: "center", stagger: 0.05 });
      M.txt(ctx, "ALLEMAGNE", CX, 940, { size: 40, w: 700, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, tTru + 0.4, 0.5) });
      M.txt(ctx, "LE PLUS PUISSANT", CX, 1070, { size: 60, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tPui - 0.2, 0.5) });
      M.txt(ctx, "DU MONDE", CX, 1140, { size: 60, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tPui + 0.2, 0.5) });
    },
  });
})();
