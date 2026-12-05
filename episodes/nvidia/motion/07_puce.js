// PARTIE 07 — COUCHE N°1 : LA PUCE. Des couches empilées ; H100 à 25-40 000 $, coût estimé quelques milliers ;
// exercice 2026 : 216 Md$ de CA dont 194 Md$ centres de données, 120 Md$ de bénéfice, 71 cents par dollar ;
// un trimestre : 116 Md$ (x2) ; jeux vidéo = petite partie ; la couche du dessous.
/* global M */
(() => {
  const C = M.C, c = M.cues("07"), S = M.scene["07"], G = M.GREEN;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 6, "COUCHE N°1 · LA PUCE");

  // 7.1 — Le cœur de l'enquête : des couches empilées ; couche n°1 : la puce ----------------------------------------------------
  const tCoe = c("le cœur de l'enquête"), tCho = c("ce n'est pas une chose"), tCou = c("des couches empilées"), tN1 = c("Couche numéro un");
  M.sfx("drone_low", S.start, -14, { len: 4, fo: 1.5 });
  M.sfx("boxes", tCou + 0.2, -10);
  M.sfx("impact", tN1 + 0.2, -7);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.7 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(125,182,58,0.08)" });
      M.txt(ctx, "LE CŒUR DE L'ENQUÊTE", M.W / 2, 200, { size: 44, w: 900, ls: 8, al: "center", col: C.beige, a: M.p(t, tCoe - 0.2, 0.5) });
      M.txt(ctx, "LE CONTRÔLE N'EST PAS UNE CHOSE : CE SONT DES COUCHES", M.W / 2, 260, { size: 30, w: 700, ls: 3, al: "center", a: M.p(t, tCho, 0.5) });
      const n = t < tN1 ? 0 : 1;
      M.layers(ctx, t, M.W / 2, 360, { n, ts: [tCou], hot: t > tN1 ? 0 : -1, mask: true });
      M.txt(ctx, "COUCHE N°1 : LA PUCE", M.W / 2, 880, { size: 44, w: 900, ls: 4, al: "center", col: G, a: M.p(t, tN1, 0.4) });
    },
  });

  // 7.2 — H100 : 25 000 à 40 000 $ ; fabrication : quelques milliers (estimation) ; il faut ajouter la recherche ---------------------
  const tH = c("la H100"), tPri = c("25 000 à 40 000"), tEst = c("Selon une estimation"), tFab = c("quelques milliers de dollars"), tRec = c("des années de recherche");
  M.sfx("electric_zap", tH, -9);
  M.sfx("cash_register", tPri + 0.8, -9);
  M.sfx("impact_soft", tFab + 0.3, -8);
  M.shot({
    t0: tH - 0.6, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.chip(ctx, 480, 450, 1.3, { p: M.p(t, tH - 0.3, 0.6, M.e.outBack), glow: 0.6, label: "H100", lsize: 40 });
      const ap = M.p(t, tPri - 0.1, 0.5);
      M.txt(ctx, "PRIX DE VENTE", 960, 330, { size: 30, w: 700, ls: 6, col: C.beige, a: ap });
      M.txt(ctx, "25 000 – 40 000 $", 960, 430, { size: 90, w: 900, ls: 1, col: G, a: ap });
      M.txt(ctx, "PIÈCE", 962, 480, { size: 30, w: 800, ls: 6, a: ap });
      const af = M.p(t, tEst - 0.1, 0.5);
      M.txt(ctx, "COÛT DE FABRICATION ESTIMÉ", 960, 600, { size: 30, w: 700, ls: 6, col: C.beige, a: af });
      M.txt(ctx, "≈ 3 000 $", 960, 690, { size: 80, w: 900, ls: 1, a: M.p(t, tFab - 0.1, 0.4) });
      M.txt(ctx, "+ des années de recherche", 962, 750, { size: 30, w: 500, fam: "t", col: C.grey, a: M.p(t, tRec - 0.1, 0.5) });
      M.source(ctx, "Estimation d'analystes (Raymond James, 2023), hors R&D", af);
    },
  });

  // 7.3 — Exercice 2026 : 216 Md$ de CA, 194 Md$ centres de données, 120 Md$ de bénéfice net, 71 cents par dollar -------------------
  const tRes = c("regardez les résultats"), t216 = c("près de 216 milliards"), t194 = c("dont 194 milliards"), t120 = c("Et 120 milliards"), t71 = c("environ 71 cents");
  M.sfx("tick_roll", t216, -10);
  M.sfx("pop", t194 + 0.3, -9);
  M.sfx("cash_register", t120 + 0.3, -8);
  M.sfx("impact", t71 + 0.2, -8);
  M.shot({
    t0: tRes - 0.4, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(125,182,58,0.08)" });
      tag(ctx, t);
      M.txt(ctx, "EXERCICE 2026 (CLOS FIN JANVIER 2026)", 150, 220, { size: 30, w: 800, ls: 5, col: C.beige, a: M.p(t, tRes, 0.5) });
      const rows = [["CHIFFRE D'AFFAIRES", 216, t216, C.white], ["DONT CENTRES DE DONNÉES", 194, t194, G], ["BÉNÉFICE NET", 120, t120, C.white]];
      rows.forEach(([l, v, tm, col], i) => {
        const y = 330 + i * 150, p = M.p(t, tm - 0.1, 1.0);
        M.txt(ctx, l, 150, y, { size: 30, w: 800, ls: 4, col: C.beige, a: M.p(t, tm - 0.2, 0.3) });
        M.rrect(ctx, 150, y + 20, 1000 * (v / 216) * p, 64, 6, { fill: col === G ? G : "#3a3835", a: M.p(t, tm - 0.2, 0.3) });
        M.counter(ctx, 0, v, p, 170 + 1000 * (v / 216) * p, y + 72, { pre: "", suf: " Md$", size: 54, w: 900, col, a: M.p(t, tm - 0.2, 0.3) });
      });
      // pièce de 1 dollar : 71 cents restent
      const ad = M.p(t, t71 - 0.4, 0.5);
      if (ad > 0) {
        M.circle(ctx, 1560, 520, 170, { fill: "#1a1a1a", stroke: C.beige, w: 3, a: ad });
        M.ring(ctx, 1560, 520, 150, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.71, M.p(t, t71, 1.0), { col: G, w: 34, a: ad });
        M.txt(ctx, "71 ¢", 1560, 545, { size: 70, w: 900, al: "center", col: G, a: ad });
        M.txt(ctx, "RESTENT SUR CHAQUE DOLLAR", 1560, 750, { size: 26, w: 800, ls: 2, al: "center", a: ad });
        M.txt(ctx, "après le coût de fabrication", 1560, 790, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: ad });
      }
      M.source(ctx, "NVIDIA, résultats de l'exercice 2026 (marge brute GAAP 71,1 %)", M.p(t, t216, 0.5));
    },
  });

  // 7.4 — Ça accélère : un trimestre, automne 2026 : 116 Md$ (x2) ; jeux vidéo = petite partie ; fournisseur de l'IA mondiale -------
  const tAcc = c("Et ça continue d'accélérer"), t116 = c("près de 116 milliards"), tDeu = c("Deux fois plus"), tJV = c("Les jeux vidéo eux"), tFou = c("le fournisseur de l'IA mondiale");
  M.sfx("riser_short", tAcc, -10);
  M.sfx("impact_big", t116 + 0.3, -6);
  M.sfx("pop", tJV, -10);
  M.sfx("power_on", tFou - 0.5, -10);
  M.shot({
    t0: tAcc - 0.3, tin: { type: "zoom", dur: 0.55 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "UN SEUL TRIMESTRE · AUTOMNE 2026", M.W / 2, 220, { size: 32, w: 800, ls: 6, al: "center", col: C.beige, a: M.p(t, tAcc, 0.4) });
      M.txt(ctx, "ÇA ACCÉLÈRE", M.W / 2, 500, { size: 120, w: 900, ls: 6, al: "center", col: C.dim, a: M.env(t, tAcc, t116 - 0.3, 0.3, 0.2) });
      M.icon(ctx, "trending-up", M.W / 2, 660, 120, { col: G, a: M.env(t, tAcc + 0.3, t116 - 0.3, 0.3, 0.2) });
      M.counter(ctx, 0, 116, M.p(t, t116 - 0.3, 1.0), M.W / 2, 420, { suf: " MD$", size: 170, w: 900, al: "center", col: G, a: M.p(t, t116 - 0.4, 0.3) });
      M.txt(ctx, "× 2 EN UN AN", M.W / 2, 500, { size: 50, w: 900, ls: 6, al: "center", a: M.p(t, tDeu - 0.1, 0.4) });
      // camembert jeux vidéo vs le reste (exercice 2026 : ~11 %)
      const aj = M.p(t, tJV - 0.2, 0.5);
      if (aj > 0) {
        M.ring(ctx, 640, 700, 110, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.89, 1, { col: G, w: 40, a: aj });
        M.ring(ctx, 640, 700, 110, -Math.PI / 2 + Math.PI * 2 * 0.89, Math.PI * 1.5, 1, { col: C.beige, w: 40, a: aj });
        M.txt(ctx, "JEUX VIDÉO : ≈ 11 %", 820, 690, { size: 40, w: 900, ls: 2, col: C.beige, a: aj });
        M.txt(ctx, "du chiffre d'affaires de l'exercice 2026", 822, 735, { size: 26, w: 500, fam: "t", col: C.grey, a: aj });
      }
      M.txt(ctx, "LE FOURNISSEUR DE L'IA MONDIALE", M.W / 2, 870, { size: 40, w: 900, ls: 4, al: "center", col: G, a: M.p(t, tFou - 0.1, 0.4) });
      M.source(ctx, "NVIDIA, T3 de l'exercice 2027 (clos le 25 oct. 2026)", M.p(t, t116, 0.5) * (1 - M.p(t, tFou - 0.4, 0.3)));
    },
  });

  // 7.5 — Si NVIDIA n'avait que des puces… d'autres savent en faire ; ce qui la protège : la couche du dessous ---------------------
  const tSi = c("si NVIDIA n'avait que des puces"), tAut = c("D'autres savent faire"), tPro = c("Ce qui protège NVIDIA"), tDes = c("la couche du dessous");
  M.sfx("whoosh_soft", tSi - 0.3, -10);
  for (let k = 0; k < 3; k++) M.sfx("pop", tAut + 0.2 + k * 0.2, -12);
  M.sfx("impact", tDes + 0.2, -7);
  M.shot({
    t0: tSi - 0.3, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.chip(ctx, 560, 430, 0.9, { p: 1, glow: 0.4 });
      [0, 1, 2].forEach((k) => M.chip(ctx, 1150 + k * 250, 430, 0.6, { p: M.p(t, tAut + 0.2 + k * 0.2, 0.4), col: "#9a978e" }));
      M.txt(ctx, "D'AUTRES SAVENT FAIRE DES PUCES", 1400, 640, { size: 32, w: 900, ls: 2, al: "center", a: M.p(t, tAut, 0.4) });
      const ap = M.p(t, tPro - 0.2, 0.5);
      if (ap > 0) {
        M.veil(ctx, ap, { max: 0.9 });
        M.layers(ctx, t, M.W / 2, 400, { n: 2, hot: 1, ts: [tPro - 0.2, tDes], mask: true });
        M.txt(ctx, "CE QUI LA PROTÈGE : LA COUCHE DU DESSOUS", M.W / 2, 300, { size: 46, w: 900, ls: 3, al: "center", a: ap });
      }
    },
  });
})();
