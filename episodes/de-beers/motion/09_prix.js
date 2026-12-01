// PARTIE 09 — LE PRIX DE L'AMOUR : illusion n°4 (le prix), un mois puis deux mois de salaire, prix indexé sur le salaire, fausse tradition.
/* global M */
(() => {
  const C = M.C, c = M.cues("09"), S = M.scene["09"];
  M.music("prix", S.start - 0.4, M.scene["10"].start + 1.0, 0, 1.0, 1.6);

  /** Calendrier : n mois cochés (sur 12). */
  const cal = (ctx, t, x, y, n, t0, o = {}) => {
    for (let i = 0; i < 12; i++) {
      const xx = x + (i % 6) * 110, yy = y + Math.floor(i / 6) * 110, on = i < n;
      const a = on ? M.p(t, t0 + i * 0.25, 0.4, M.e.outBack) : 1;
      M.rrect(ctx, xx, yy, 96, 96, 8, { fill: on ? "rgba(165,42,42,.85)" : "#1c1c1c", stroke: on ? M.ACCENT : "#333", w: 2, a: (o.a ?? 1) * (on ? Math.max(a, 0) : 1) });
      M.txt(ctx, ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][i], xx + 48, yy + 62, { size: 30, w: 800, al: "center", col: on ? C.white : C.dim, a: o.a ?? 1 });
    }
  };

  // 9.1 — Illusion n°4 : le prix ; combien dépenser ? personne ne se posait la question ; De Beers répond -----------------------------------
  const tQ = c("Quatrième illusion"), tPrix = c("le prix"), tComb = c("Combien faut-il dépenser"), tPers = c("personne ne se posait"), tRep = c("va y répondre");
  M.sfx("magic_hit", tPrix - 0.1, -5);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.5 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(200,170,120,0.12)" });
      M.diamond(ctx, M.W / 2, 330, 0.7, M.p(t, tComb, 0.8), { fill: true, glint: t });
      M.words(ctx, "COMBIEN FAUT-IL DÉPENSER POUR UNE BAGUE ?", M.W / 2, 600, t, tComb, { size: 54, w: 900, ls: 2, al: "center", stagger: 0.08 });
      M.txt(ctx, "AVANT : PERSONNE NE SE POSAIT VRAIMENT LA QUESTION", M.W / 2, 690, { size: 30, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, tPers, 0.5) });
      M.txt(ctx, "DE BEERS RÉPOND À VOTRE PLACE", M.W / 2, 780, { size: 40, w: 900, ls: 4, al: "center", col: M.ACCENT, a: M.p(t, tRep, 0.5) });
      M.tally(ctx, t, M.p(t, tPrix + 2.4, 0.1) >= 1 ? 4 : 3, { t0: tComb });
      M.illusion(ctx, t, tQ - 0.1, 4, (tComb - tQ) + 0.2);
      M.chapter(ctx, t, tComb, 8, "Le prix de l'amour");
      void s;
    },
  });

  // 9.2 — Un mois de salaire, puis deux dans les années 1980 : « Comment faire durer deux mois de salaire pour toujours ? » -----------------------
  const tPrem = c("Dans ses premières publicités"), tUn = c("un mois de salaire"), t80 = c("dans les années 1980"), tDbl = c("la règle double"),
    tPub = c("Une publicité américaine"), tComm = c("Comment faire durer");
  M.sfx("cash_register", tUn + 0.4, -9);
  M.sfx("cash_register", tDbl + 0.3, -8);
  M.musicLift(tDbl, tComm + 3, 2.5);
  M.shot({
    t0: tPrem - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60 });
      const n = t < tDbl ? (t >= tUn ? 1 : 0) : 2;
      cal(ctx, t, 200, 330, n, n === 2 ? tDbl - 0.25 : tUn);
      M.txt(ctx, "UN AN DE SALAIRE", 200, 290, { size: 24, w: 700, fam: "t", ls: 6, col: C.beige, a: M.p(t, tPrem, 0.5) });
      M.txt(ctx, n < 2 ? "1 MOIS" : "2 MOIS", 1300, 430, { size: 150, w: 900, al: "center", col: n < 2 ? C.white : M.ACCENT, a: M.p(t, tUn, 0.5) });
      M.txt(ctx, "DE SALAIRE", 1300, 500, { size: 36, w: 700, ls: 8, al: "center", col: C.beige, a: M.p(t, tUn, 0.5) });
      M.txt(ctx, "ANNÉES 1980 : LA RÈGLE DOUBLE", 1300, 580, { size: 32, w: 900, ls: 3, al: "center", a: M.p(t, t80, 0.5) });
      const ap = M.p(t, tComm - 0.2, 0.5, M.e.outBack);
      M.rrect(ctx, 200, 640, 1520, 150, 10, { fill: "#E9E2D0", a: ap });
      M.txt(ctx, "« COMMENT FAIRE DURER DEUX MOIS DE SALAIRE POUR TOUJOURS ? »", M.W / 2, 725, { size: 38, w: 900, ls: 1, al: "center", col: "#1a1a1a", a: ap });
      M.txt(ctx, "Publicité De Beers, États-Unis (années 1980), traduction", M.W / 2, 770, { size: 20, w: 500, fam: "t", al: "center", col: "#6a5a42", a: ap });
      M.source(ctx, "Sources : Al Jazeera (2025) ; JCK, « The Two-Month Salary Guideline »", M.p(t, tPub, 0.6));
    },
  });

  // 9.3 — Le génie du truc : un prix calculé sur votre salaire ; il monte avec vous ---------------------------------------------------------
  const tGen = c("Remarquez le génie du truc"), tDol = c("un prix en dollars"), tCalc = c("un prix calculé sur votre salaire"), tGagn = c("Vous gagnez bien votre vie"),
    tAug = c("Votre salaire augmente"), tAussi = c("La bague aussi");
  M.sfx("whoosh_soft", tGen - 0.4, -10);
  M.sfx("strike", tDol + 0.6, -9);
  M.sfx("pop", tGagn + 1.2, -9);
  M.sfx("pop", tAussi, -9);
  M.shot({
    t0: tGen - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "LE GÉNIE DU TRUC", 150, 250, { size: 50, w: 900, ls: 4, a: M.p(t, tGen, 0.5) });
      const ad = M.p(t, tDol, 0.4);
      M.txt(ctx, "UN PRIX EN DOLLARS", 150, 360, { size: 40, w: 800, ls: 2, col: C.grey, a: ad });
      M.line(ctx, 140, 346, 140 + 520 * M.p(t, tDol + 0.6, 0.3), 346, 1, { col: M.ACCENT, w: 5, a: ad });
      M.txt(ctx, "UN PRIX CALCULÉ SUR VOTRE SALAIRE", 150, 440, { size: 44, w: 900, ls: 2, col: M.ICE, a: M.p(t, tCalc, 0.5) });
      // deux courbes parallèles : salaire et bague
      const pg = M.p(t, tGagn, 4.0, M.e.inOutSine), x0 = 220, y0 = 820, w = 1500;
      M.line(ctx, x0, y0, x0 + w, y0, M.p(t, tGagn - 0.2, 0.3), { col: "#444", w: 2 });
      M.curve(ctx, [x0, y0 - 60], [x0 + w, y0 - 260], 0.05, pg, { col: C.beige, w: 5 });
      M.curve(ctx, [x0, y0 - 20], [x0 + w, y0 - 200], 0.05, pg, { col: M.ACCENT, w: 5, arrow: true });
      M.txt(ctx, "VOTRE SALAIRE", x0 + w, y0 - 290, { size: 26, w: 800, ls: 3, al: "right", col: C.beige, a: M.p(t, tAug, 0.5) });
      M.txt(ctx, "LE PRIX DE LA BAGUE", x0 + w, y0 - 160, { size: 26, w: 800, ls: 3, al: "right", col: M.ACCENT, a: M.p(t, tAussi, 0.5) });
    },
  });

  // 9.4 — La question n'est plus « est-ce que j'achète ? » mais « assez cher ? » ; en dessous de deux mois, que dit-on de votre amour ? ------------
  const tSurt = c("Et surtout"), tAch = c("Est-ce que j'achète un diamant"), tAssez = c("un assez cher"), tDess = c("en dessous de deux mois"), tAmour = c("de votre amour");
  M.sfx("strike", tAssez - 0.4, -9);
  M.sfx("heartbeat", tDess + 0.2, -10);
  M.shot({
    t0: tSurt - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      const a1 = M.p(t, tAch - 0.1, 0.4);
      M.txt(ctx, "« EST-CE QUE J'ACHÈTE UN DIAMANT ? »", M.W / 2, 330, { size: 50, w: 900, ls: 1, al: "center", col: C.grey, a: a1 });
      M.line(ctx, M.W / 2 - 520, 314, M.W / 2 - 520 + 1040 * M.p(t, tAssez - 0.4, 0.3), 314, 1, { col: M.ACCENT, w: 6, a: a1 });
      M.txt(ctx, "« EST-CE QUE J'EN ACHÈTE UN ASSEZ CHER ? »", M.W / 2, 440, { size: 56, w: 900, ls: 1, al: "center", a: M.p(t, tAssez - 0.2, 0.5) });
      const ad = M.p(t, tDess, 0.5);
      M.icon(ctx, "heart", M.W / 2, 610, 130 * (1 + 0.05 * Math.sin(t * 6)), { col: M.ACCENT, a: ad });
      M.txt(ctx, "MOINS DE 2 MOIS = MOINS D'AMOUR ?", M.W / 2, 780, { size: 44, w: 900, ls: 3, al: "center", col: M.ICE, a: M.p(t, tAmour, 0.5) });
    },
  });

  // 9.5 — Une « vieille tradition »… qui vient d'une publicité ; et dans un pays, encore plus loin -----------------------------------------------
  const tReg = c("Cette règle"), tTrad = c("une vieille tradition"), tVient = c("Elle vient d'une publicité"), tPays = c("Et dans un pays"), tRien = c("à partir de rien");
  M.musicCut(tVient - 0.3, tVient + 0.15, { fi: 0.25 });
  M.sfx("stamp_big", tVient + 0.5, -6);
  M.sfx("whoosh_soft", tPays, -10);
  M.shot({
    t0: tReg - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.look(ctx, "vintage", t, M.env(t, tTrad - 0.5, tVient, 0.5, 0.3) * 0.6);
      M.txt(ctx, "LA RÈGLE DES 2 MOIS DE SALAIRE…", M.W / 2, 420, { size: 54, w: 900, ls: 3, al: "center", a: M.env(t, tReg, tTrad - 0.1, 0.4, 0.3) });
      M.txt(ctx, "« UNE VIEILLE TRADITION »", M.W / 2, 420, { size: 70, w: 900, ls: 3, al: "center", col: C.beige, a: M.p(t, tTrad, 0.5) });
      M.stampTxt(ctx, t, tVient + 0.5, "VIENT D'UNE PUBLICITÉ", M.W / 2, 600, { size: 60 });
      const ap = M.p(t, tPays, 0.5);
      if (ap > 0) {
        M.veil(ctx, ap, { max: 0.95 });
        M.txt(ctx, "DANS UN PAYS, DE BEERS VA PLUS LOIN :", M.W / 2, 460, { size: 40, w: 700, ls: 3, al: "center", col: C.beige, a: ap });
        M.chars(ctx, "UNE TRADITION À PARTIR DE RIEN", M.W / 2, 580, t, tRien - 0.6, { size: 72, w: 900, ls: 4, al: "center", stagger: 0.025 });
      }
    },
  });
})();
