// PARTIE 08 — NE JAMAIS REVENDRE : le stock dormant, la menace de la revente, Epstein (The Atlantic, 1982), revente ≈ moitié du prix.
/* global M */
(() => {
  const C = M.C, c = M.cues("08"), S = M.scene["08"];
  M.music("revendre", S.start - 0.4, M.scene["09"].start + 1.0, 0, 1.0, 1.6);

  // 8.1 — Pourquoi ne pas revendre ? Des millions de diamants dorment : tiroirs, coffres, doigts ----------------------------------------------
  const tPq = c("pourquoi c'est si important"), tDorm = c("dorment dans des tiroirs"), tCof = c("des coffres"), tDoi = c("sur des doigts");
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  [tDorm + 0.6, tCof, tDoi].forEach((x) => M.sfx("pop", x, -10));
  M.shot({
    t0: S.start, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      M.txt(ctx, "POURQUOI NE PAS REVENDRE ?", M.W / 2, 300, { size: 54, w: 900, ls: 4, al: "center", a: M.p(t, tPq, 0.5) });
      [["box", "DANS DES TIROIRS", tDorm + 0.5], ["vault", "DANS DES COFFRES", tCof], ["hand", "SUR DES DOIGTS", tDoi]].forEach(([ic, l, tm], i) => {
        const x = 480 + i * 480, a = M.p(t, tm - 0.1, 0.4, M.e.outBack);
        M.icon(ctx, ic, x, 520, 140, { col: C.beige, a });
        const r = M.rng(i + 3);
        for (let k = 0; k < 9; k++) M.gem(ctx, x - 80 + r() * 160, 470 + r() * 100, 9, { col: M.ICE, a: a * 0.8 });
        M.txt(ctx, l, x, 680, { size: 32, w: 800, ls: 3, al: "center", a });
      });
      M.txt(ctx, "DES MILLIONS DE DIAMANTS QUI DORMENT", M.W / 2, 800, { size: 30, w: 700, ls: 4, al: "center", col: M.ICE, a: M.p(t, tDoi + 0.5, 0.5) });
      M.chapter(ctx, t, s.t0 + 0.3, 7, "Ne jamais revendre");
    },
  });

  // 8.2 — Si tout le monde revendait : concurrence aux diamants neufs ; le robinet ne servirait à rien -------------------------------------
  const tDem = c("Si demain tout le monde"), tMar = c("reviendraient sur le marché"), tNeuf = c("aux diamants neufs"), tRob = c("ne servirait plus à rien");
  M.sfx("riser_short", tDem, -10);
  M.sfx("price_drop", tRob, -7);
  M.shot({
    t0: tDem - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60 });
      // robinet (De Beers) à gauche, flux d'occasion à droite qui inonde le « marché »
      M.rrect(ctx, 760, 620, 400, 160, 8, { stroke: C.beige, w: 2, a: M.p(t, tDem, 0.5) });
      M.txt(ctx, "LE MARCHÉ", 960, 830, { size: 28, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tDem, 0.5) });
      const neuf = M.p(t, tDem, 0.5);
      M.icon(ctx, "droplets", 520, 420, 110, { col: M.ICE, a: neuf });
      M.txt(ctx, "DIAMANTS NEUFS", 520, 530, { size: 26, w: 700, ls: 3, al: "center", a: neuf });
      M.txt(ctx, "(le robinet De Beers)", 520, 570, { size: 22, w: 500, fam: "t", al: "center", col: C.grey, a: neuf });
      const fl = M.p(t, tMar - 0.3, 2.5, M.e.inQuad), r = M.rng(8);
      for (let i = 0; i < 200; i++) {
        const k = (i / 200 + t * 0.15) % 1;
        if (i / 200 > fl) continue;
        const x = M.lerp(1500 + r() * 300, 800 + r() * 320, k), y = M.lerp(260 + r() * 200, 640 + r() * 120, k);
        M.gem(ctx, x, y, 8, { col: M.ACCENT, a: 0.8 });
      }
      M.txt(ctx, "LES DIAMANTS REVENDUS", 1600, 220, { size: 26, w: 700, ls: 3, al: "center", col: M.ACCENT, a: M.p(t, tMar - 0.3, 0.5) });
      M.stampTxt(ctx, t, tRob + 0.3, "ROBINET INUTILE", 520, 760, { size: 40 });
    },
  });

  // 8.3 — Selon Epstein : tout l'intérêt du slogan ; on ne revend pas un symbole d'amour, ni la bague de sa grand-mère ------------------------
  const tSel = c("selon Edward Jay Epstein"), tInt = c("tout l'intérêt du slogan"), tSym = c("un symbole d'amour"), tGM = c("la bague de sa grand-mère");
  M.sfx("whoosh_soft", tSel - 0.4, -10);
  M.shot({
    t0: tSel - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.kicker(ctx, "SELON EDWARD JAY EPSTEIN", 150, 250, M.p(t, tSel, 0.5));
      M.txt(ctx, "TOUT L'INTÉRÊT DU SLOGAN", 150, 340, { size: 60, w: 900, ls: 3, a: M.p(t, tInt, 0.5) });
      M.facts(ctx, t, [["heart", "ON NE REVEND PAS UN SYMBOLE D'AMOUR", tSym], ["users-round", "NI LA BAGUE DE SA GRAND-MÈRE", tGM]], 150, 500, { size: 40, step: 120 });
      M.diamond(ctx, 1550, 600, 0.9, M.p(t, tSel, 1.0), { fill: true, glint: t });
    },
  });

  // 8.4 — 1982, The Atlantic : « Avez-vous déjà essayé de vendre un diamant ? » --------------------------------------------------------
  const t82 = c("En 1982"), tAtl = c("The Atlantic"), tTit = c("Avez-vous déjà essayé"), tSurp = c("une surprise");
  M.sfx("typewriter", t82 + 0.3, -11);
  M.sfx("paper", tAtl, -9);
  M.sfx("impact_soft", tSurp + 0.2, -8);
  M.shot({
    t0: t82 - 0.3, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.big(ctx, t, t82, "1982", { x: 150, y: 300, al: "left", size: 110 });
      M.txt(ctx, "ENQUÊTE PUBLIÉE DANS THE ATLANTIC", 152, 360, { size: 26, w: 700, fam: "t", ls: 4, col: C.beige, a: M.p(t, tAtl, 0.5) });
      M.txt(ctx, "PAR EDWARD JAY EPSTEIN", 152, 400, { size: 22, w: 500, fam: "t", ls: 4, col: C.grey, a: M.p(t, tAtl + 0.3, 0.5) });
      const at = M.p(t, tTit - 0.1, 0.5, M.e.outBack);
      M.card(ctx, 150, 450, 1620, 260, at, { accent: M.ACCENT });
      M.words(ctx, "« AVEZ-VOUS DÉJÀ ESSAYÉ", 220, 560, t, tTit, { size: 64, w: 900, ls: 2, stagger: 0.12 });
      M.words(ctx, "DE VENDRE UN DIAMANT ? »", 220, 650, t, tTit + 0.7, { size: 64, w: 900, ls: 2, stagger: 0.12, hl: ["VENDRE"] });
      M.txt(ctx, "(« Have You Ever Tried to Sell a Diamond? », février 1982)", 150, 770, { size: 24, w: 500, fam: "t", col: C.grey, a: M.p(t, tTit + 1.5, 0.5) });
      M.txt(ctx, "… SURPRISE.", 1770, 840, { size: 40, w: 900, ls: 6, al: "right", col: M.ACCENT, a: M.p(t, tSurp, 0.5) });
    },
  });

  // 8.5 — Une partie du prix ; revente ≈ la moitié, parfois moins ; marges ; un placement ? pas vraiment ; rappel --------------------------------
  const tBij = c("Le bijoutier qui vous l'a vendu"), tMoit = c("autour de la moitié"), tMoins = c("parfois moins"), tMarge = c("a pris sa marge"),
    tPlac = c("un placement"), tPas = c("pas vraiment"), tVal = c("sa valeur beaucoup moins"), tRap = c("Pour rappel");
  M.sfx("tick_roll", tMoit - 0.2, -11);
  M.sfx("price_drop", tMoit + 0.6, -8);
  M.musicCut(tPas - 0.3, tPas + 0.7, { fi: 0.5 });
  M.sfx("stamp_big", tPas + 0.1, -7);
  M.sfx("stamp_big", tRap + 0.1, -6);
  M.shot({
    t0: tBij - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60 });
      const x0 = 260, base = 760, h = 460;
      const a1 = M.p(t, tBij, 0.5);
      M.rrect(ctx, x0, base - h, 300, h, 4, { fill: C.beige, a: a1 });
      M.txt(ctx, "PRIX D'ACHAT", x0 + 150, base + 50, { size: 28, w: 800, ls: 3, al: "center", a: a1 });
      M.txt(ctx, "100 %", x0 + 150, base - h - 20, { size: 44, w: 900, al: "center", a: a1 });
      const pr = M.p(t, tMoit - 0.1, 1.2, M.e.outCubic), hh = h * M.lerp(1, 0.5, pr);
      M.rrect(ctx, x0 + 420, base - hh, 300, hh, 4, { fill: M.ACCENT, a: M.p(t, tMoit - 0.3, 0.4) });
      M.counter(ctx, 100, 50, pr, x0 + 570, base - hh - 20, { size: 44, w: 900, al: "center", pre: "≈ ", suf: " %", a: M.p(t, tMoit - 0.3, 0.4) });
      M.txt(ctx, "À LA REVENTE", x0 + 570, base + 50, { size: 28, w: 800, ls: 3, al: "center", a: M.p(t, tMoit - 0.3, 0.4) });
      M.txt(ctx, "PARFOIS MOINS", x0 + 570, base + 95, { size: 24, w: 600, fam: "t", ls: 4, al: "center", col: C.beige, a: M.p(t, tMoins, 0.5) });
      M.txt(ctx, "ESTIMATION", 1400, 330, { size: 24, w: 700, fam: "t", ls: 6, col: C.grey, a: M.p(t, tMoit, 0.5) });
      M.facts(ctx, t, [["hand-coins", "CHAQUE INTERMÉDIAIRE A PRIS SA MARGE", tMarge], ["piggy-bank", "UN PLACEMENT ?", tPlac]], 1100, 420, { size: 32, step: 110, w: 800 });
      M.stampTxt(ctx, t, tPas + 0.1, "PAS VRAIMENT", 1430, 690, { size: 54 });
      M.txt(ctx, "LE DIAMANT EST ÉTERNEL. SA VALEUR, BEAUCOUP MOINS.", M.W / 2, 870, { size: 30, w: 800, ls: 2, al: "center", col: M.ICE, a: M.env(t, tVal - 1.2, tRap - 0.1, 0.4, 0.2) });
      M.source(ctx, "Source : estimations citées par Al Jazeera (2025) — ordre de grandeur, variable selon la pierre", M.p(t, tMoit, 0.6) * (1 - M.p(t, tVal - 1.3, 0.3)));
      M.rappel(ctx, t, tRap);
    },
  });
})();
