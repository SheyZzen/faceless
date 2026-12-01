// PARTIE 04 — LE ROBINET : Ernest Oppenheimer (1929), mines fermées (1932), stock, Diamond Trading Company (1934), les « sights ».
/* global M */
(() => {
  const C = M.C, c = M.cues("04"), S = M.scene["04"];
  M.music("robinet", S.start - 0.4, M.scene["05"].start + 1.0, 0, 1.0, 1.6);

  // 4.1 — 1929 : Ernest Oppenheimer ; Anglo American (1917) ; la crise --------------------------------------------------------------
  const tMag = c("Un nouveau magicien"), tEO = c("Ernest Oppenheimer"), t17 = c("En 1917"), tAA = c("Anglo American"), tCrise = c("la crise de 1929");
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  M.sfx("price_drop", tCrise + 0.3, -8);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(70,70,80,0.2)" });
      M.look(ctx, "vintage", t, 0.3);
      M.big(ctx, t, s.t0 + 0.2, "1929", { x: 1500, y: 300, size: 150 });
      M.person(ctx, t, tEO - 0.2, "LE NOUVEAU MAGICIEN", "ERNEST OPPENHEIMER", "président de De Beers à partir de 1929", 150, 280);
      M.facts(ctx, t, [["factory", "1917 : FONDE ANGLO AMERICAN", t17]], 190, 640, { size: 34 });
      const ac = M.p(t, tCrise, 0.5);
      if (ac > 0) {
        M.curve(ctx, [1150, 480], [1800, 780], 0.18, M.p(t, tCrise, 1.4), { col: M.ACCENT, w: 6, arrow: true });
        M.txt(ctx, "LA CRISE", 1500, 560, { size: 54, w: 900, ls: 8, al: "center", col: M.ACCENT, a: ac });
        M.txt(ctx, "PLUS PERSONNE N'ACHÈTE DE DIAMANTS", 1500, 860, { size: 26, w: 700, ls: 2, al: "center", col: C.beige, a: M.p(t, c("Plus personne"), 0.5) });
      }
      M.chapter(ctx, t, s.t0 + 0.3, 3, "Le robinet");
      void tMag; void tAA;
    },
  });

  // 4.2 — Que fait-il ? Il ne baisse pas les prix. 1932 : il ferme les mines. Stock : près de 4 ans de ventes -----------------------------
  const tQue = c("que fait Oppenheimer"), tBaisse = c("Il ne baisse pas les prix"), t32 = c("En 1932"), tFerme = c("il ferme les mines"),
    tPlutot = c("Plutôt vendre moins"), tStock = c("il les garde en stock"), t35 = c("Fin 1935"), t4 = c("quatre ans de vente");
  M.musicCut(c("que fait Oppenheimer", { end: true }) + 0.05, tBaisse + 0.1, { fi: 0.3 });
  M.sfx("stamp_big", tBaisse + 0.6, -8);
  M.sfx("vault", tFerme + 0.3, -8);
  M.sfx("boxes", tStock, -12);
  M.sfx("impact", t4 + 0.3, -9);
  M.shot({
    t0: tQue - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a1 = M.env(t, tQue, tStock - 0.2, 0.4, 0.4);
      ctx.save(); ctx.globalAlpha *= a1;
      M.txt(ctx, "QUE FAIT OPPENHEIMER ?", M.W / 2, 260, { size: 44, w: 900, ls: 4, al: "center", a: M.p(t, tQue, 0.4) });
      M.stampTxt(ctx, t, tBaisse + 0.6, "BAISSER LES PRIX : NON", M.W / 2, 420, { size: 56, rot: -0.06 });
      // mines qui s'éteignent
      for (let i = 0; i < 5; i++) {
        const x = 520 + i * 220, off = M.p(t, tFerme + i * 0.15, 0.4);
        M.icon(ctx, "pickaxe", x, 620, 90, { col: off > 0 ? C.dim : C.beige, a: M.p(t, t32, 0.5) });
        M.icon(ctx, "lock", x + 40, 660, 40, { col: M.ACCENT, a: off });
      }
      M.txt(ctx, "1932 : LES MINES FERMENT", M.W / 2, 790, { size: 40, w: 900, ls: 3, al: "center", a: M.p(t, tFerme, 0.5) });
      M.txt(ctx, "PLUTÔT VENDRE MOINS QUE VENDRE MOINS CHER", M.W / 2, 850, { size: 28, w: 700, ls: 3, al: "center", col: M.ICE, a: M.p(t, tPlutot, 0.5) });
      ctx.restore();
      const a2 = M.p(t, tStock - 0.2, 0.5);
      if (a2 > 0) {
        M.kicker(ctx, "FIN 1935 · STOCK CONTRE VENTES ANNUELLES", 300, 250, a2 * M.p(t, t35, 0.5));
        const g = M.p(t, t35, 1.6, M.e.outCubic), base = 780;
        M.rrect(ctx, 420, base - 420 * g, 300, 420 * g, 4, { fill: M.ACCENT, a: a2 });
        M.rrect(ctx, 900, base - 112, 300, 112, 4, { fill: C.beige, a: a2 * M.p(t, t35 + 0.4, 0.4) });
        M.txt(ctx, "STOCK", 570, base + 50, { size: 30, w: 800, ls: 4, al: "center", a: a2 });
        M.txt(ctx, "~12,4 M£", 570, base - 420 * g - 20, { size: 34, w: 900, al: "center", a: a2 * M.p(t, t35 + 0.8, 0.4) });
        M.txt(ctx, "VENTES", 1050, base + 50, { size: 30, w: 800, ls: 4, al: "center", a: a2 });
        M.txt(ctx, "~3,3 M£", 1050, base - 132, { size: 34, w: 900, al: "center", a: a2 * M.p(t, t35 + 0.8, 0.4) });
        M.txt(ctx, "≈ 4 ANS", 1550, 500, { size: 110, w: 900, al: "center", col: M.ICE, a: M.p(t, t4, 0.5) });
        M.txt(ctx, "DE VENTES EN RÉSERVE", 1550, 570, { size: 30, w: 700, ls: 4, al: "center", col: C.beige, a: M.p(t, t4 + 0.3, 0.5) });
        M.source(ctx, "Source : IDEX Online (histoire de la Diamond Corporation) — chiffres de fin 1935", M.p(t, t35, 0.6));
      }
    },
  });

  // 4.3 — 1934 : guichet unique à Londres, la Diamond Trading Company --------------------------------------------------------------
  const t34 = c("en 1934"), tGui = c("un guichet unique"), tDTC = c("Diamond Trading Company"), tPres = c("Presque tous les diamants bruts");
  M.sfx("whoosh_soft", t34 - 0.4, -9);
  M.sfx("impact_soft", tDTC + 0.2, -8);
  M.shot({
    t0: t34 - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(10, 10, 2200)], [tPres + 1.5, M.cam(10, 10, 2400)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.GB]: "#4a1e1e" }, a: 0.8 });
      const L = M.CITY.londres, srcs = [[24.77, -28.74], [25.9, -24.6], [24, -12], [-13, 8.5], [17, -22], [113.9, 62.5], [-60, 5]];
      const pr = M.p(t, tPres, 2.2, M.e.inOutSine);
      srcs.forEach((a, i) => M.route(ctx, cam, a, L, M.clamp(pr * 1.3 - i * 0.05), { col: M.ICE, w: 2, dot: true, bend: 0.25 }));
      const [x, y] = M.proj(...L, cam);
      M.pin(ctx, x, y, t, tGui, { label: "LONDRES", col: M.ACCENT });
      M.big(ctx, t, t34, "1934", { x: 150, y: 300, al: "left", size: 110 });
      M.txt(ctx, "UN GUICHET UNIQUE", 150, 380, { size: 40, w: 900, ls: 3, a: M.p(t, tGui, 0.5), shadow: 10 });
      M.txt(ctx, "DIAMOND TRADING COMPANY", 150, 440, { size: 34, w: 800, ls: 3, col: M.ICE, a: M.p(t, tDTC, 0.5), shadow: 10 });
      M.txt(ctx, "PRESQUE TOUT LE DIAMANT BRUT DU MONDE PASSE PAR LÀ", M.W / 2, 840, { size: 30, w: 800, ls: 2, al: "center", a: M.p(t, tPres, 0.5), shadow: 12 });
    },
  });

  // 4.4 — Les sights : on vous tend une boîte, prix fixé, on ne négocie pas ----------------------------------------------------------
  const tFacon = c("la façon de vendre"), tSight = c("sightholders"), tBoite = c("On leur tend une boîte"), tChoisis = c("choisis par De Beers"),
    tFixe = c("au prix fixé"), tNeg = c("On ne négocie pas"), tPren = c("Vous prenez la boîte"), tVides = c("les mains vides");
  M.sfx("box_slide", tBoite + 0.1, -6);
  M.sfx("stamp_big", tNeg + 0.1, -6);
  M.musicCut(tNeg - 0.15, tNeg + 1.4, { fi: 0.5 });
  M.sfx("vault", tVides + 0.3, -11);
  M.shot({
    t0: tFacon - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.txt(ctx, "LES « SIGHTS »", 150, 250, { size: 54, w: 900, ls: 6, a: M.p(t, tFacon, 0.5) });
      M.txt(ctx, "PLUSIEURS FOIS PAR AN · NÉGOCIANTS TRIÉS SUR LE VOLET", 152, 300, { size: 24, w: 600, fam: "t", ls: 3, col: C.beige, a: M.p(t, tSight - 1, 0.5) });
      for (let i = 0; i < 5; i++) M.icon(ctx, "user", 220 + i * 110, 560, 70, { col: C.beige, a: M.env(t, tSight + i * 0.12, tChoisis - 0.3, 0.3, 0.3) });
      M.txt(ctx, "LES « SIGHTHOLDERS » CONVOQUÉS", 220, 680, { size: 30, w: 800, ls: 3, a: M.env(t, tSight, tChoisis - 0.3, 0.4, 0.3) });
      const sl = M.p(t, Math.min(tBoite, tSight + 0.8), 0.8, M.e.outCubic);
      M.sightBox(ctx, M.lerp(1900, 1250, sl), 520, 1.4, M.p(t, tChoisis - 0.2, 0.8), t, { a: sl, label: "CHOIX ET PRIX : DE BEERS" });
      M.facts(ctx, t, [["gem", "DIAMANTS CHOISIS PAR DE BEERS", tChoisis], ["tag", "PRIX FIXÉ PAR DE BEERS", tFixe]], 150, 430, { size: 34, step: 100 });
      M.stampTxt(ctx, t, tNeg, "ON NE NÉGOCIE PAS", 520, 700, { size: 56 });
      M.txt(ctx, "TOUT OU RIEN", 1250, 820, { size: 40, w: 900, ls: 8, al: "center", col: M.ACCENT, a: M.p(t, tPren, 0.5) });
      M.source(ctx, "Source : GIA, Gems & Gemology (hiver 2014) — ventes « à prendre ou à laisser »", M.p(t, tNeg, 0.6));
    },
  });

  // 4.5 — Les prix montent, ne baissent presque jamais ; le robinet est installé ; il manque des clients -----------------------------------
  const tDec = c("pendant des décennies"), tMont = c("les prix montent"), tJam = c("presque jamais"), tRob = c("Le robinet est installé"),
    tCli = c("des clients"), tAtl = c("l'autre côté de l'Atlantique");
  M.sfx("whoosh_soft", tDec - 0.4, -10);
  M.sfx("impact_soft", tRob + 0.2, -9);
  M.sfx("ship_horn", tAtl - 0.2, -14);
  M.shot({
    t0: tDec - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60 });
      const a1 = M.env(t, tDec, tRob, 0.4, 0.4), x0 = 260, y0 = 760;
      ctx.save(); ctx.globalAlpha *= a1;
      M.line(ctx, x0, y0, 1660, y0, 1, { col: "#444", w: 2 });
      const pts = [[0, 0], [0.12, 0.05], [0.2, 0.05], [0.3, 0.14], [0.42, 0.14], [0.5, 0.26], [0.62, 0.26], [0.72, 0.4], [0.84, 0.42], [1, 0.6]];
      const pp = M.p(t, tMont, 2.4, M.e.inOutSine);
      ctx.strokeStyle = M.ACCENT; ctx.lineWidth = 6; ctx.beginPath();
      pts.forEach(([u, v], i) => { if (u <= pp) { const X = x0 + u * 1400, Y = y0 - v * 500; i ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); } });
      ctx.stroke();
      M.txt(ctx, "PRIX DU DIAMANT BRUT (SCHÉMA)", x0, 250, { size: 24, w: 700, fam: "t", ls: 5, col: C.beige });
      M.txt(ctx, "ILS MONTENT…", 1000, 330, { size: 50, w: 900, ls: 4, a: M.p(t, tMont, 0.5) });
      M.txt(ctx, "ILS NE BAISSENT PRESQUE JAMAIS", 1000, 390, { size: 34, w: 800, ls: 3, col: M.ICE, a: M.p(t, tJam - 0.6, 0.5) });
      ctx.restore();
      const a2 = M.p(t, tRob - 0.1, 0.5);
      if (a2 > 0) {
        M.facts(ctx, t, [["droplets", "LE ROBINET EST INSTALLÉ", tRob], ["lock", "LA RARETÉ EST SOUS CONTRÔLE", c("sous contrôle") - 0.5]], 560, 360, { size: 46, step: 120 });
        M.txt(ctx, "IL MANQUE… DES CLIENTS", M.W / 2, 700, { size: 64, w: 900, ls: 6, al: "center", col: M.ACCENT, a: M.p(t, tCli, 0.5) });
        M.txt(ctx, "DE L'AUTRE CÔTÉ DE L'ATLANTIQUE", M.W / 2, 780, { size: 30, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tAtl, 0.5) });
      }
    },
  });
})();
