// SHORT NATIF VERTICAL (1080×1920) — « Une tradition inventée en 14 ans » (De Beers au Japon, 1967-1981)
// Zone utile : y 150 → 1180 (sous-titres et bouton ajoutés en bas, interface YouTube).
/* global M */
(() => {
  const C = M.C, c = M.cues("10"), CX = M.W / 2;
  Object.assign(M.ID, { JP: "392" });

  // V1 — Japon, fin des années 60 : aucune tradition du diamant ; mariages arrangés -------------------------------------------------
  const tJap = c("Japon"), tTrad = c("aucune place dans la tradition"), tArr = c("arrangés par les familles");
  M.shot({
    t0: tJap - 0.3,
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(125, 33, 4000)], [tTrad, M.cam(137, 37, 9000)]]);
      ctx.save(); ctx.beginPath(); ctx.rect(0, 150, M.W, 620); ctx.clip();
      ctx.translate(0, -M.H / 2 + 460);
      M.map(ctx, cam, { hl: { [M.ID.JP]: "#4a1e1e" } });
      ctx.restore();
      M.txt(ctx, "JAPON", CX, 260, { size: 110, w: 900, ls: 12, al: "center", a: M.p(t, tJap, 0.4), shadow: 14 });
      M.txt(ctx, "FIN DES ANNÉES 1960", CX, 330, { size: 40, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tJap + 0.3, 0.4), shadow: 12 });
      M.facts(ctx, t, [["ban", "PAS DE DIAMANT", tTrad], ["users", "MARIAGES ARRANGÉS", tArr]], 170, 880, { size: 48, step: 130, w: 900 });
    },
  });

  // V2 — Moins de 5 % des mariées -------------------------------------------------------------------------------------------
  const t5 = c("Moins de 5");
  M.shot({
    t0: c("Une bague de fiançailles") - 0.2, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      M.diamond(ctx, CX, 380, 0.9, M.p(t, c("Une bague de fiançailles"), 0.8), { fill: true, glint: t });
      M.txt(ctx, "UNE BAGUE EN DIAMANT ?", CX, 640, { size: 60, w: 900, ls: 3, al: "center", a: M.p(t, c("Une bague de fiançailles"), 0.4) });
      M.txt(ctx, "< 5 %", CX, 900, { size: 250, w: 900, al: "center", col: M.ACCENT, a: M.p(t, t5, 0.4, M.e.outBack) });
      M.txt(ctx, "DES MARIÉES", CX, 1010, { size: 54, w: 700, ls: 10, al: "center", col: C.beige, a: M.p(t, t5 + 0.3, 0.4) });
    },
  });

  // V3 — 1967 : J. Walter Thompson ; modernité, Occident -------------------------------------------------------------------------
  const t67 = c("En 1967"), tJWT = c("J. Walter Thompson"), tStrat = c("La stratégie"), tOcc = c("un signe d'Occident");
  M.shot({
    t0: t67 - 0.2, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "1967", CX, 380, { size: 220, w: 900, al: "center", a: M.p(t, t67, 0.4) });
      M.txt(ctx, "DE BEERS ENGAGE", CX, 480, { size: 40, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, t67 + 0.4, 0.4) });
      M.txt(ctx, "J. WALTER THOMPSON", CX, 560, { size: 66, w: 900, ls: 2, al: "center", a: M.p(t, tJWT, 0.4) });
      M.txt(ctx, "LA STRATÉGIE :", CX, 760, { size: 40, w: 700, ls: 8, al: "center", col: C.beige, a: M.p(t, tStrat, 0.4) });
      M.txt(ctx, "MODERNITÉ", CX, 880, { size: 96, w: 900, ls: 6, al: "center", a: M.p(t, tStrat + 0.8, 0.4) });
      M.txt(ctx, "OCCIDENT", CX, 1000, { size: 96, w: 900, ls: 6, al: "center", col: M.ACCENT, a: M.p(t, tOcc, 0.4) });
    },
  });

  // V4 — Publicités : traits occidentaux, tenue européenne (schéma, silhouette neutre) -------------------------------------------------
  const tMag = c("Dans les magazines japonais"), tTen = c("en tenue européenne");
  M.shot({
    t0: tMag - 0.2, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.12)" });
      const am = M.p(t, tMag, 0.6, M.e.outBack);
      ctx.save(); ctx.translate(CX, 640); ctx.rotate(0.03); ctx.globalAlpha *= am;
      M.rrect(ctx, -330, -440, 660, 880, 8, { fill: "#E9E2D0" });
      M.rrect(ctx, -290, -400, 580, 580, 4, { fill: "#cfc6b0" });
      ctx.fillStyle = "#3a3630"; ctx.beginPath(); ctx.arc(0, -200, 80, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, 80, 170, 160, 0, Math.PI, 0); ctx.fill();
      ctx.restore();
      M.gem(ctx, CX + 120, 600, 24, { col: M.ICE, fill: "rgba(207,227,234,.6)", w: 3, a: M.p(t, tTen + 0.8, 0.4) });
      M.txt(ctx, "TRAITS OCCIDENTAUX", CX, 960, { size: 40, w: 900, ls: 3, al: "center", col: "#1a1a1a", a: am * M.p(t, c("aux traits occidentaux"), 0.4) });
      M.txt(ctx, "TENUE EUROPÉENNE", CX, 1020, { size: 40, w: 900, ls: 3, al: "center", col: "#1a1a1a", a: am * M.p(t, tTen, 0.4) });
      M.txt(ctx, "PUBLICITÉ DANS LES MAGAZINES (SCHÉMA)", CX, 1140, { size: 26, w: 600, fam: "t", ls: 4, al: "center", col: C.grey, a: am });
    },
  });

  // V5 — Le message : hier, mariages arrangés ; moderne, diamant --------------------------------------------------------------------
  const tMess = c("Le message est clair"), tHier = c("le Japon d'hier"), tMod = c("le Japon moderne");
  M.shot({
    t0: tMess - 0.2, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "LE MESSAGE", CX, 240, { size: 40, w: 700, ls: 12, al: "center", col: C.beige, a: M.p(t, tMess, 0.4) });
      const a1 = M.p(t, tHier, 0.4);
      M.card(ctx, 110, 300, 860, 380, a1);
      M.txt(ctx, "LE JAPON D'HIER", CX, 400, { size: 58, w: 900, ls: 3, al: "center", col: C.grey, a: a1 });
      M.icon(ctx, "users", CX, 530, 130, { col: C.grey, a: a1 });
      M.txt(ctx, "mariages arrangés", CX, 640, { size: 36, w: 500, fam: "t", al: "center", col: C.grey, a: a1 });
      const a2 = M.p(t, tMod, 0.4, M.e.outBack);
      M.card(ctx, 110, 720, 860, 420, a2, { accent: M.ACCENT });
      M.txt(ctx, "LE JAPON MODERNE", CX, 820, { size: 58, w: 900, ls: 3, al: "center", a: a2 });
      M.diamond(ctx, CX, 930, 0.55, M.p(t, tMod + 0.2, 0.8), { fill: true, glint: t, a: a2 });
      M.txt(ctx, "fiançailles avec un diamant", CX, 1090, { size: 36, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tMod + 0.5, 0.4) });
    },
  });

  // V6 — Les chiffres s'emballent : < 5 % → 27 % → 50 % → 60 % ---------------------------------------------------------------------
  const tChif = c("Et les chiffres s'emballent"), t72 = c("En 1972"), t78 = c("En 1978"), t81 = c("En 1981");
  M.shot({
    t0: tChif - 0.2, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 5 });
      M.txt(ctx, "MARIÉES AVEC UN DIAMANT", CX, 240, { size: 44, w: 900, ls: 3, al: "center", a: M.p(t, tChif, 0.4) });
      const data = [["1967", 4, tChif], ["1972", 27, t72], ["1978", 50, t78], ["1981", 60, t81]], base = 1080;
      data.forEach(([y, v, tm], i) => {
        const a = M.p(t, tm + (i ? 0.3 : 0), 0.7, M.e.outCubic), x = 150 + i * 210, h = v / 60 * 680 * a;
        M.rrect(ctx, x, base - h, 150, h, 6, { fill: i === 3 ? M.ACCENT : C.beige });
        M.txt(ctx, i ? `${v} %` : "< 5 %", x + 75, base - h - 24, { size: 48, w: 900, al: "center", col: i === 3 ? M.ICE : C.white, a });
        M.txt(ctx, y, x + 75, base + 56, { size: 38, w: 800, al: "center", col: C.beige, a: M.p(t, tm, 0.3) });
      });
    },
  });

  // V7 — 14 ans ; une tradition qui n'existait pas devient la norme ; plus de 100 millions d'habitants ------------------------------------------
  const t14 = c("En 14 ans"), tNorme = c("devient la norme"), t100 = c("100 millions d'habitants");
  M.shot({
    t0: t14 - 0.2, tin: { type: "zoom", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(207,227,234,0.10)" });
      M.txt(ctx, "14", CX, 560, { size: 380, w: 900, al: "center", col: M.ICE, a: M.p(t, t14, 0.4, M.e.outBack) });
      M.txt(ctx, "ANS", CX, 680, { size: 80, w: 900, ls: 20, al: "center", a: M.p(t, t14 + 0.2, 0.4) });
      M.txt(ctx, "POUR INVENTER", CX, 840, { size: 54, w: 900, ls: 4, al: "center", a: M.p(t, tNorme - 0.6, 0.4) });
      M.txt(ctx, "UNE « TRADITION »", CX, 920, { size: 54, w: 900, ls: 4, al: "center", col: M.ACCENT, a: M.p(t, tNorme - 0.3, 0.4) });
      M.txt(ctx, "dans un pays de plus de 100 millions d'habitants", CX, 1020, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, t100 - 0.6, 0.4) });
    },
  });
})();
