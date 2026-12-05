// PARTIE 04 — LE MOT INVENTÉ : Bourse (22 janv. 1999, 12 $), GeForce 256 « premier GPU du monde » (terme déjà utilisé,
// Sony), la méthode (définir le terrain de jeu), des milliers de petits calculs en même temps.
/* global M */
(() => {
  const C = M.C, c = M.cues("04"), S = M.scene["04"], G = M.GREEN;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3.4, "PIÈCE N°3");

  // 4.1 — Pièce n°3 : un mot ; 22 janvier 1999, Bourse à 12 $ -----------------------------------------------------------------
  const tMot = c("un mot"), t22 = c("Le 22 janvier 1999"), t12 = c("à 12 dollars");
  M.sfx("stamp_big", S.start + 0.5, -6);
  M.sfx("stock_bell", t22 + 0.4, -9);
  M.sfx("cash_register", t12 + 0.2, -11);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.piece(ctx, t, S.start + 0.1, 3, "Un mot", { hold: Math.max(2.2, t22 - S.start - 0.5) });
      const a = M.p(t, t22 - 0.2, 0.5);
      if (a <= 0) return;
      tag(ctx, t);
      M.txt(ctx, "22 JANVIER 1999", 150, 330, { size: 90, w: 900, ls: 4, a });
      M.txt(ctx, "NVIDIA ENTRE EN BOURSE", 152, 400, { size: 36, w: 800, ls: 4, col: C.beige, a: M.p(t, t22 + 0.6, 0.4) });
      M.counter(ctx, 0, 12, M.p(t, t12 - 0.1, 0.7), 150, 620, { size: 180, w: 900, suf: " $", col: G, a: M.p(t, t12 - 0.2, 0.3) });
      M.txt(ctx, "L'ACTION", 156, 690, { size: 36, w: 800, ls: 6, a: M.p(t, t12, 0.4) });
      M.chartLine(ctx, [[0, 0.1], [0.2, 0.15], [0.4, 0.12], [0.6, 0.3], [0.8, 0.25], [1, 0.4]], 1000, 400, 760, 340, M.p(t, t22, 2.5, M.e.lin), { col: G, w: 4, fill: "rgba(125,182,58,0.08)" });
      M.source(ctx, "Prix d'introduction (NVIDIA, relations investisseurs)", M.p(t, t12, 0.5));
    },
  });

  // 4.2 — Octobre : GeForce 256, présentée comme « le premier GPU du monde » ; GPU = processeur graphique -------------------------
  const tOct = c("en octobre"), tGF = c("la GeForce 256"), tPre = c("le premier GPU du monde"), tProc = c("processeur graphique");
  M.sfx("whoosh_soft", tOct - 0.3, -10);
  M.sfx("electric_zap", tGF, -9);
  M.sfx("stamp_big", tPre + 0.4, -6);
  M.shot({
    t0: tOct - 0.4, tin: { type: "push", dir: "left", dur: 0.55 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      // carte graphique stylisée
      const ac = M.p(t, tGF - 0.2, 0.6, M.e.outBack);
      const aq = M.env(t, tOct - 0.3, tGF - 0.1, 0.4, 0.3);
      M.txt(ctx, "QUELQUES MOIS PLUS TARD…", M.W / 2, 520, { size: 64, w: 900, ls: 4, al: "center", col: C.beige, a: aq });
      ctx.save(); ctx.globalAlpha *= ac; ctx.translate(560, 500);
      M.rrect(ctx, -330, -170, 660, 340, 14, { fill: "#16241a", stroke: "#2f4a2f", w: 3 });
      for (let k = 0; k < 18; k++) M.rrect(ctx, -280 + k * 30, 170, 18, 34, 3, { fill: "#b59b4c" });
      ctx.restore();
      M.chip(ctx, 560, 490, 0.75, { p: ac, glow: 0.4 });
      M.txt(ctx, "GEFORCE 256", 560, 760, { size: 50, w: 900, ls: 4, al: "center", a: ac });
      M.txt(ctx, "OCTOBRE 1999", 560, 810, { size: 28, w: 700, ls: 6, al: "center", col: C.beige, a: ac });
      const ap = M.p(t, tPre - 0.1, 0.4);
      M.txt(ctx, "PRÉSENTÉE COMME", 1150, 380, { size: 30, w: 700, ls: 6, col: C.beige, a: ap });
      M.txt(ctx, "« LE PREMIER", 1150, 470, { size: 70, w: 900, ls: 2, a: ap });
      M.txt(ctx, "GPU DU MONDE »", 1150, 560, { size: 70, w: 900, ls: 2, col: G, a: ap });
      M.txt(ctx, "GPU = processeur graphique", 1152, 640, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tProc - 0.6, 0.5) });
    },
  });

  // 4.3 — Vraiment le premier ? Pas vraiment (Sony) ; NVIDIA s'en empare : marque, catégorie, répété partout ; ça marche -----------
  const tVra = c("est-ce vraiment le premier"), tPas = c("Pas vraiment"), tSony = c("par Sony notamment"), tMar = c("en fait une marque"), tCat = c("une catégorie"), tRep = c("le répète partout"), tDit = c("quand quelqu'un dit GPU");
  M.sfx("pop", tVra, -10);
  M.sfx("strike", tPas + 0.2, -8);
  [tMar, tCat, tRep].forEach((tm) => M.sfx("stamp", tm, -11));
  M.sfx("impact", tDit + 1.2, -8);
  M.shot({
    t0: tVra - 0.3, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      const a1 = M.env(t, tVra - 0.1, tMar - 0.3, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "VRAIMENT LE PREMIER ?", M.W / 2, 360, { size: 80, w: 900, ls: 3, al: "center", a: a1 });
        M.stampTxt(ctx, t, tPas + 0.2, "PAS VRAIMENT", M.W / 2, 540, { size: 70, a: a1 });
        M.txt(ctx, "le terme existait déjà (Sony notamment)", M.W / 2, 700, { size: 38, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, tSony - 0.8, 0.5) });
      }
      const a2 = M.p(t, tMar - 0.2, 0.4);
      if (a2 > 0) {
        // le mot GPU tamponné partout
        const r = M.rng(4), n = Math.floor(24 * M.p(t, tRep, 1.5));
        for (let k = 0; k < n; k++) M.txt(ctx, "GPU", 120 + r() * 1680, 220 + r() * 640, { size: 40 + r() * 40, w: 900, ls: 4, col: G, a: 0.1 + r() * 0.14 });
        [["UNE MARQUE", tMar], ["UNE CATÉGORIE", tCat], ["RÉPÉTÉ PARTOUT", tRep]].forEach(([s, tm], i) =>
          M.stampTxt(ctx, t, tm, s, 400 + i * 560, 360, { size: 38, rot: -0.08 + i * 0.05 }));
        const ad = M.p(t, tDit - 0.1, 0.5);
        if (ad > 0) {
          M.rrect(ctx, 360, 520, 1200, 260, 12, { fill: "rgba(16,16,16,.92)", stroke: "#3a3835", w: 2, a: ad });
          M.txt(ctx, "QUELQU'UN DIT « GPU »", M.W / 2, 620, { size: 50, w: 900, ls: 3, al: "center", a: ad });
          M.txt(ctx, "TOUT LE MONDE PENSE NVIDIA", M.W / 2, 720, { size: 60, w: 900, ls: 3, al: "center", col: G, a: M.p(t, tDit + 1.0, 0.4) });
        }
      }
    },
  });

  // 4.4 — Premier indice sur la méthode : définir le terrain de jeu avec ses propres mots, s'installer au centre -------------------
  const tInd = c("notre premier indice"), tVen = c("de vendre un produit"), tTer = c("le terrain de jeu"), tCen = c("s'installe au centre");
  M.sfx("thumbtack", tInd, -8);
  M.sfx("pencil", tTer - 0.3, -11);
  M.sfx("impact_soft", tCen + 0.2, -8);
  M.shot({
    t0: tInd - 0.3, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.kicker(ctx, "INDICE N°1 · LA MÉTHODE", 150, 220, M.p(t, tInd, 0.5));
      M.txt(ctx, "NE PAS SEULEMENT VENDRE UN PRODUIT…", 150, 320, { size: 44, w: 900, ls: 2, col: C.grey, a: M.p(t, tVen - 0.6, 0.4) });
      // terrain de jeu dessiné, puce au centre
      const at = M.p(t, tTer - 0.3, 1.0);
      if (at > 0) {
        M.rrect(ctx, 560, 420, 800, 380, 12, { stroke: C.beige, w: 3, a: at, dash: [14, 10] });
        M.line(ctx, 960, 420, 960, 800, at, { col: C.beige, w: 2, a: 0.6 });
        M.circle(ctx, 960, 610, 90 * at, { stroke: C.beige, w: 2, a: 0.6 });
        M.txt(ctx, "… DÉFINIR LE TERRAIN DE JEU", 150, 395, { size: 44, w: 900, ls: 2, a: at });
      }
      M.chip(ctx, 960, 610, 0.5, { p: M.p(t, tCen - 0.2, 0.5, M.e.outBack), glow: 0.7 });
      M.txt(ctx, "ET S'INSTALLER AU CENTRE", 960, 870, { size: 38, w: 900, ls: 3, al: "center", col: G, a: M.p(t, tCen, 0.4) });
    },
  });

  // 4.5 — 1999 : un détail que personne ne voit ; des milliers de petits calculs en même temps ; « et si… pour autre chose ? » ------
  const tDet = c("un détail que personne ne voit"), tMil = c("des milliers de petits calculs"), tPix = c("pour dessiner des pixels"), tAut = c("n'importe quoi d'autre"), tSi = c("Et si on s'en servait");
  M.sfx("data", tMil, -10);
  M.sfx("riser", tSi - 1.6, -10);
  M.sfx("impact", tSi + 1.4, -7);
  M.shot({
    t0: tDet - 0.4, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t, { grid: false });
      tag(ctx, t);
      M.txt(ctx, "UN DÉTAIL QUE PERSONNE NE VOIT", M.W / 2, 200, { size: 40, w: 800, ls: 5, al: "center", col: C.beige, a: M.p(t, tDet, 0.5) });
      const ag = M.p(t, tMil - 0.2, 0.6);
      if (ag > 0) {
        M.parallel(ctx, t, 300, 280, 44, 14, 30, ag);
        M.txt(ctx, "DES MILLIERS DE PETITS CALCULS EN MÊME TEMPS", M.W / 2, 760, { size: 44, w: 900, ls: 2, al: "center", a: ag });
      }
      M.txt(ctx, "POUR DESSINER DES PIXELS…", 640, 850, { size: 34, w: 800, ls: 2, al: "center", col: C.beige, a: M.p(t, tPix - 0.1, 0.4) });
      M.txt(ctx, "… OU N'IMPORTE QUOI D'AUTRE ?", 1300, 850, { size: 34, w: 900, ls: 2, al: "center", col: G, a: M.p(t, tAut - 0.1, 0.4) });
      const as = M.p(t, tSi - 0.2, 0.4);
      if (as > 0) {
        M.veil(ctx, as, { max: 0.97 });
        M.chars(ctx, "« ET SI ON S'EN SERVAIT POUR AUTRE CHOSE ? »", M.W / 2, 540, t, tSi, { size: 64, w: 900, ls: 2, al: "center", stagger: 0.025, col: G });
      }
    },
  });
})();
