// PARTIE 13 — LA MACHINE À DIAMANTS : GE (années 1950), diamants cultivés identiques ; Lightbox (2018, 800 $/ct → 500 $ en 2024, fermée en 2025,
// prix de gros −90 %) ; The Knot : 61 % ; pertes, vente, consortium et Botswana.
/* global M */
(() => {
  const C = M.C, c = M.cues("13"), S = M.scene["13"];
  M.music("machine", S.start - 0.4, M.scene["14"].start + 1.0, 0, 1.0, 1.6);

  // 13.1 — Années 50 : General Electric ; minuscules, pour l'industrie ; aujourd'hui en quelques semaines --------------------------------------
  const t50 = c("dès les années 50"), tGE = c("General Electric"), tMin = c("ils sont minuscules"), tProg = c("la technique progresse"), tSem = c("en quelques semaines");
  M.sfx("lab_hum", S.start, -12, { len: 6 });
  M.sfx("data", tSem, -10);
  M.shot({
    t0: S.start, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(150,200,220,0.10)", grid: 60, gridSpeed: 4 });
      M.txt(ctx, "ANNÉES 1950", 150, 300, { size: 54, w: 900, ls: 4, a: M.p(t, t50, 0.5) });
      M.txt(ctx, "GENERAL ELECTRIC FABRIQUE DES DIAMANTS", 150, 360, { size: 32, w: 800, ls: 2, col: M.ICE, a: M.p(t, tGE, 0.5) });
      M.facts(ctx, t, [["factory", "MINUSCULES, POUR L'INDUSTRIE", tMin], ["trending-up", "LA TECHNIQUE PROGRESSE", tProg]], 150, 470, { size: 32, step: 100 });
      // diamant qui « pousse » couche par couche
      const g = M.p(t, tSem - 0.6, 2.2, M.e.inOutSine);
      M.rrect(ctx, 1180, 260, 520, 520, 16, { stroke: "#3a4a52", w: 3, a: M.p(t, tProg, 0.5) });
      M.diamond(ctx, 1440, 470, 0.25 + 0.75 * g, 1, { fill: true, a: M.p(t, tSem - 0.6, 0.4), glint: t });
      M.txt(ctx, "QUELQUES SEMAINES", 1440, 740, { size: 34, w: 900, ls: 4, al: "center", a: M.p(t, tSem, 0.5) });
      M.chapter(ctx, t, s.t0 + 0.3, 12, "La machine à diamants");
    },
  });

  // 13.2 — Pas des imitations : du carbone, même structure ; impossible à l'œil nu ; il faut un appareil ------------------------------------------
  const tImit = c("ce ne sont pas des imitations"), tCarb = c("c'est du carbone"), tStruct = c("la même structure"), tOeil = c("À l'œil nu"), tApp = c("un appareil de laboratoire");
  M.sfx("stamp_big", tImit + 0.6, -9);
  M.sfx("diamond_ting", tOeil + 0.4, -8);
  M.shot({
    t0: tImit - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.lattice(ctx, t, 520, 470, 220, { a: M.p(t, tImit - 0.2, 0.6), n: 4 });
      M.lattice(ctx, t, 1400, 470, 220, { a: M.p(t, tStruct, 0.6), n: 4 });
      M.txt(ctx, "DIAMANT DE MINE", 520, 760, { size: 32, w: 900, ls: 4, al: "center", a: M.p(t, tCarb, 0.5) });
      M.txt(ctx, "DIAMANT DE LABORATOIRE", 1400, 760, { size: 32, w: 900, ls: 4, al: "center", col: M.ICE, a: M.p(t, tStruct, 0.5) });
      M.txt(ctx, "=", M.W / 2, 500, { size: 140, w: 900, al: "center", col: M.ACCENT, a: M.p(t, tStruct + 0.4, 0.4) });
      M.stampTxt(ctx, t, tImit + 0.6, "PAS UNE IMITATION", M.W / 2, 260, { size: 46, rot: -0.04 });
      M.txt(ctx, "MÊME CARBONE · MÊME STRUCTURE · MÊMES PROPRIÉTÉS", M.W / 2, 840, { size: 28, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, tStruct + 0.8, 0.5) * (1 - M.p(t, tOeil, 0.3)) });
      M.txt(ctx, "À L'ŒIL NU : IMPOSSIBLE DE FAIRE LA DIFFÉRENCE", M.W / 2, 840, { size: 30, w: 900, ls: 2, al: "center", a: M.p(t, tOeil, 0.5) });
      M.icon(ctx, "microscope", M.W / 2, 680, 80, { col: C.beige, a: M.p(t, tApp, 0.5) });
    },
  });

  // 13.3 — 2018 : De Beers lance Lightbox, 800 $ le carat, prix unique ; « bijou amusant, pas symbole d'amour » -------------------------------------
  const t18 = c("Alors en 2018"), tCoup = c("De Beers tente un coup"), tLB = c("Lightbox"), t800 = c("800 dollars le carat"), tMeme = c("Tous au même prix"),
    tAmus = c("un bijou amusant"), tPas = c("pas un symbole d'amour");
  M.sfx("whoosh_fast", t18 - 0.3, -10);
  M.sfx("cash_register", t800 + 0.4, -9);
  M.shot({
    t0: t18 - 0.3, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(220,180,200,0.10)" });
      M.big(ctx, t, t18, "2018", { x: 150, y: 290, al: "left", size: 110 });
      M.txt(ctx, "DE BEERS TENTE UN COUP", 150, 360, { size: 36, w: 900, ls: 3, a: M.p(t, tCoup, 0.5) });
      const al = M.p(t, Math.min(tLB - 0.2, tCoup + 0.9), 0.5, M.e.outBack);
      M.card(ctx, 150, 420, 760, 300, al, { accent: M.ICE });
      M.txt(ctx, "LIGHTBOX", 200, 520, { size: 64, w: 900, ls: 8, col: M.ICE, a: al });
      M.txt(ctx, "marque de diamants de laboratoire de De Beers", 202, 565, { size: 24, w: 500, fam: "t", col: C.beige, a: al });
      M.txt(ctx, "800 $", 200, 680, { size: 90, w: 900, a: M.p(t, t800, 0.5) });
      M.txt(ctx, "LE CARAT · TOUS AU MÊME PRIX", 470, 670, { size: 26, w: 700, ls: 3, col: C.beige, a: M.p(t, tMeme, 0.5) });
      M.facts(ctx, t, [["sparkles", "UN BIJOU AMUSANT", tAmus], ["heart", "PAS UN SYMBOLE D'AMOUR", tPas, true]], 1050, 480, { size: 40, step: 120 });
      M.source(ctx, "Sources : National Jeweler ; Rapaport", M.p(t, t800, 0.6));
    },
  });

  // 13.4 — Les prix s'effondrent : 2024 500 $ ; 2025 fermeture ; prix de gros −90 % ---------------------------------------------------------------
  const tEff = c("les prix s'effondrent"), t24 = c("En 2024"), t500 = c("500 dollars"), t25 = c("en 2025"), tFerm = c("la fermeture de la marque"), t90 = c("environ 90 %");
  M.sfx("price_drop", tEff, -7);
  M.sfx("price_drop", t500, -9);
  M.sfx("vault", tFerm + 0.3, -9);
  M.sfx("impact_big", t90 + 0.6, -7);
  M.musicLift(tEff, t90 + 1.5, 3);
  M.shot({
    t0: tEff - 0.4, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 6 });
      M.txt(ctx, "PRIX LIGHTBOX (LE CARAT)", 150, 250, { size: 24, w: 700, fam: "t", ls: 5, col: C.beige, a: M.p(t, tEff, 0.5) });
      const bars = [["2018", 800, tEff], ["2024", 500, t24]], base = 760;
      bars.forEach(([y, v, tm], i) => {
        const a = M.p(t, tm, 0.6, M.e.outCubic), x = 220 + i * 280, h = v / 800 * 420 * a;
        M.rrect(ctx, x, base - h, 200, h, 4, { fill: i ? M.ACCENT : C.beige });
        M.txt(ctx, `${v} $`, x + 100, base - h - 20, { size: 40, w: 900, al: "center", a });
        M.txt(ctx, y, x + 100, base + 45, { size: 30, w: 800, al: "center", col: C.beige, a });
      });
      M.stampTxt(ctx, t, tFerm + 0.3, "FERMÉE · 2025", 950, 480, { size: 46, rot: -0.1 });
      const p = M.p(t, t90 - 0.2, 1.4, M.e.outQuart);
      M.counter(ctx, 0, -90, p, 1520, 600, { size: 180, w: 900, al: "center", suf: " %", col: M.ACCENT, a: M.p(t, t90 - 0.2, 0.3) });
      M.txt(ctx, "PRIX DE GROS DU DIAMANT DE LABO", 1520, 670, { size: 26, w: 800, ls: 3, al: "center", a: M.p(t, t90 + 0.4, 0.5) });
      M.txt(ctx, "depuis 2018, selon De Beers", 1520, 710, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, t90 + 0.6, 0.5) });
      M.source(ctx, "Sources : De Beers (mai 2025) ; Rapaport ; Mining.com", M.p(t, tFerm, 0.6));
      void t500; void t25;
    },
  });

  // 13.5 — Les fiancés choisissent : The Knot, 61 % des bagues (couples mariés en 2025) ---------------------------------------------------------
  const tFian = c("les fiancés font leur choix"), tKnot = c("The Knot"), t61 = c("61 %"), tLabo = c("portaient un diamant de laboratoire");
  M.sfx("whoosh_soft", tFian - 0.4, -10);
  M.sfx("impact", t61 + 0.8, -8);
  M.shot({
    t0: tFian - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "ÉTATS-UNIS · BAGUES DE FIANÇAILLES", M.W / 2, 240, { size: 28, w: 700, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tFian, 0.5) });
      const p = M.p(t, t61 - 0.2, 1.6, M.e.outCubic), n = Math.round(61 * p);
      for (let i = 0; i < 100; i++) {
        const x = 180 + (i % 20) * 60, y = 330 + Math.floor(i / 20) * 72, lab = i < n;
        M.gem(ctx, x, y, 22, { col: lab ? M.ICE : C.dim, fill: lab ? "rgba(207,227,234,.35)" : null, w: 2, a: M.p(t, tFian + i * 0.004, 0.4) });
      }
      M.counter(ctx, 0, 61, p, 1640, 470, { size: 120, w: 900, al: "center", suf: " %", col: M.ICE, a: M.p(t, t61 - 0.2, 0.3) });
      M.txt(ctx, "DIAMANT DE LABORATOIRE", 1640, 530, { size: 26, w: 800, ls: 3, al: "center", a: M.p(t, tLabo, 0.5) });
      M.txt(ctx, "couples mariés en 2025", 1640, 570, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tLabo, 0.5) });
      M.txt(ctx, "ÉTUDE ANNUELLE THE KNOT", M.W / 2, 760, { size: 26, w: 700, ls: 4, al: "center", col: C.grey, a: M.p(t, tKnot, 0.5) });
      M.source(ctx, "Source : The Knot, Real Weddings Study 2026 (via JCK, Rapaport)", M.p(t, t61, 0.6));
    },
  });

  // 13.6 — Prix naturels en baisse ; pertes 2025 ; Anglo American vend ; consortium + Botswana ; le magicien quitte la scène ----------------------------
  const tNat = c("Les prix des diamants naturels"), tPert = c("de lourdes pertes"), tAA = c("Anglo American"), tVend = c("cherche à le vendre"), tRep = c("Le repreneur choisi"),
    tAnc = c("un ancien patron de De Beers"), tBots = c("avec le Botswana"), tDbl = c("doit doubler sa part"), tScene = c("quitter la scène");
  M.sfx("price_drop", tNat + 0.3, -9);
  M.sfx("stamp", tVend + 0.3, -8);
  M.sfx("pop", tBots + 0.2, -9);
  M.musicCut(tScene - 1.6, tScene + 0.2, { fo: 0.8, fi: 0.8 });
  M.sfx("magic_hit", tScene + 0.2, -9);
  M.shot({
    t0: tNat - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a1 = M.env(t, tNat, tScene - 1.4, 0.4, 0.5);
      ctx.save(); ctx.globalAlpha *= a1;
      M.facts(ctx, t, [["trending-down", "PRIX DU NATUREL EN BAISSE AUSSI", tNat], ["chart-line", "2025 : DE LOURDES PERTES", tPert], ["tag", "ANGLO AMERICAN CHERCHE À VENDRE", tVend]], 150, 300, { size: 34, step: 100, w: 800 });
      M.txt(ctx, "(propriétaire à 85 %)", 230, 560, { size: 24, w: 500, fam: "t", col: C.beige, a: M.p(t, tAA, 0.5) });
      const ar = M.p(t, tRep, 0.5, M.e.outBack);
      M.card(ctx, 1000, 260, 780, 520, ar, { accent: M.ACCENT });
      M.txt(ctx, "LE REPRENEUR CHOISI", 1050, 330, { size: 24, w: 700, fam: "t", ls: 6, col: M.ACCENT, a: ar });
      M.txt(ctx, "UN CONSORTIUM", 1050, 400, { size: 44, w: 900, ls: 2, a: ar });
      M.txt(ctx, "mené par un ancien patron de De Beers", 1052, 445, { size: 26, w: 500, fam: "t", col: C.beige, a: M.p(t, tAnc, 0.5) });
      const ab = M.p(t, tBots, 0.5);
      M.txt(ctx, "BOTSWANA", 1050, 560, { size: 40, w: 900, ls: 3, a: ab });
      M.txt(ctx, "15 %", 1050, 660, { size: 70, w: 900, col: C.grey, a: ab });
      M.curve(ctx, [1230, 640], [1440, 640], -0.2, M.p(t, tDbl, 0.6), { col: M.ACCENT, w: 4, arrow: true, a: ab });
      M.txt(ctx, "30 %", 1470, 660, { size: 70, w: 900, col: M.ICE, a: M.p(t, tDbl + 0.4, 0.5) });
      M.txt(ctx, "prévu · accord non finalisé à ce jour", 1050, 730, { size: 22, w: 500, fam: "t", col: C.grey, a: M.p(t, tDbl + 0.6, 0.5) });
      ctx.restore();
      M.source(ctx, "Sources : Anglo American ; Engineering News (fév. 2026) ; Mining.com, US News (juil. 2026)", a1 * M.p(t, tPert, 0.6));
      const as = M.p(t, tScene - 1.4, 0.6);
      if (as > 0) {
        M.spot(ctx, M.W / 2, 560, 480, as * (1 - M.p(t, tScene + 0.6, 1.5)));
        M.icon(ctx, "wand-sparkles", M.W / 2, 420, 140, { col: C.beige, a: as * (1 - M.p(t, tScene + 0.4, 1.2)) });
        M.txt(ctx, "LE MAGICIEN QUITTE LA SCÈNE", M.W / 2, 640, { size: 60, w: 900, ls: 6, al: "center", a: as });
        M.curtain(ctx, 1 - M.p(t, tScene + 0.3, 2.0, M.e.inOutCubic));
      }
    },
  });
})();
