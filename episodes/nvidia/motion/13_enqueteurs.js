// PARTIE 13 — LES ENQUÊTEURS. France (perquisition sept. 2023), États-Unis (ministère de la Justice, selon la presse), Chine
// (conclusion préliminaire sept. 2025, Mellanox) ; géopolitique : puces = arme stratégique, exportations interdites, H20 : 4,5 Md$ ;
// début déc. 2026 : Jensen Huang interrogé par le Congrès ; il affirme avoir respecté la loi ; aucune poursuite.
/* global M */
(() => {
  const C = M.C, c = M.cues("13"), S = M.scene["13"], G = M.GREEN, R = M.C.redHi;
  const ID = { FR: "250", US: "840", CN: "156" };
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3, "PIÈCE N°7");

  // 13.1 — Pièce n°7 : les vrais enquêteurs ; carte : France, États-Unis, Chine ----------------------------------------------------
  const tVrai = c("les vrais enquêteurs"), tFR = c("En France"), tPer = c("sont perquisitionnés"), tUS = c("Aux États-Unis"), tDOJ = c("le ministère de la Justice"), tCN = c("En Chine"), tPre = c("une conclusion préliminaire"), tMel = c("rachat de Mellanox");
  M.sfx("stamp_big", S.start + 0.4, -6);
  M.sfx("thumbtack", tFR + 0.2, -8); M.sfx("thumbtack", tUS + 0.2, -8); M.sfx("thumbtack", tCN + 0.2, -8);
  M.sfx("camera_flash", tPer + 0.3, -9);
  M.sfx("paper", tPre, -10);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t, s) {
      const a0 = M.env(t, S.start, tFR - 0.3, 0.3, 0.5);
      ctx.fillStyle = "#0d0e0f"; ctx.fillRect(0, 0, M.W, M.H);
      const cam = M.camPath(t, [[s.t0, M.cam(20, 35, 420)], [tFR - 0.3, M.cam(20, 35, 420)], [tFR + 0.8, M.cam(2.5, 46.5, 1500)], [tUS - 0.3, M.cam(2.5, 46.5, 1500)], [tUS + 0.9, M.cam(-60, 40, 520)], [tCN - 0.3, M.cam(-60, 40, 520)], [tCN + 0.9, M.cam(80, 36, 650)]]);
      M.map(ctx, cam, { hl: { [ID.FR]: t > tFR ? "#2a2f3a" : "#1f1f1f", [ID.US]: t > tUS ? "#2a2f3a" : "#1f1f1f", [ID.CN]: t > tCN ? "#3a2020" : "#1f1f1f" }, land: "#1b1c1d" });
      if (a0 > 0) { M.veil(ctx, a0, { max: 0.97 }); M.piece(ctx, t, S.start + 0.1, 7, "Les vrais enquêteurs", { hold: Math.max(2, tFR - S.start - 0.4), stamp: "SOUS ENQUÊTE" }); }
      tag(ctx, t);
      const card = (x, y, k, l1, l2, l3, ta, a) => {
        if (a <= 0) return;
        M.card(ctx, x, y, 640, 200, a, { accent: k });
        M.txt(ctx, l1, x + 40, y + 62, { size: 36, w: 900, ls: 3, a });
        M.txt(ctx, l2, x + 40, y + 112, { size: 26, w: 500, fam: "t", col: C.beige, a });
        M.txt(ctx, l3, x + 40, y + 152, { size: 26, w: 500, fam: "t", col: C.beige, a: a * M.p(t, ta, 0.4) });
      };
      card(1180, 250, "#6a7fa8", "FRANCE · SEPT. 2023", "perquisition des locaux de NVIDIA", "enquête de l'Autorité de la concurrence", tPer, M.env(t, tFR, tUS - 0.2, 0.4, 0.3));
      card(1180, 250, "#6a7fa8", "ÉTATS-UNIS", "le ministère de la Justice s'est penché", "sur plusieurs opérations (selon la presse)", tDOJ, M.env(t, tUS, tCN - 0.2, 0.4, 0.3));
      card(1180, 600, R, "CHINE · SEPT. 2025", "conclusion préliminaire du régulateur :", "engagements Mellanox non respectés", tMel - 0.6, M.p(t, tCN, 0.4));
    },
  });

  // 13.2 — Géopolitique : arme stratégique ; exportations vers la Chine interdites ; H20 : charge de 4,5 Md$ ------------------------------
  const tGeo = c("il y a la géopolitique"), tArm = c("une arme stratégique"), tExp = c("interdits à l'exportation"), tH20 = c("la H20"), t45 = c("4,5 milliards");
  M.sfx("drone_low", tGeo, -12, { len: 4, fo: 1 });
  M.sfx("impact", tArm + 0.2, -7);
  M.sfx("stamp_big", tExp + 0.5, -6);
  M.sfx("cash_register", t45 + 0.3, -9);
  M.shot({
    t0: tGeo - 0.3, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      tag(ctx, t);
      M.kicker(ctx, "LA GÉOPOLITIQUE", 150, 220, M.p(t, tGeo, 0.4));
      M.txt(ctx, "POUR WASHINGTON : UNE ARME STRATÉGIQUE", 150, 310, { size: 50, w: 900, ls: 2, a: M.p(t, Math.min(tArm - 0.4, tGeo + 1.0), 0.4) });
      M.chip(ctx, 480, 560, 1.0, { p: M.p(t, Math.min(tArm - 0.2, tGeo + 1.2), 0.5), glow: 0.3 });
      // frontière : flèche bloquée vers la Chine
      const ae = M.p(t, tExp - 0.3, 0.8);
      if (ae > 0) {
        M.line(ctx, 680, 560, 1180, 560, ae, { col: C.beige, w: 6 });
        M.rrect(ctx, 1200, 470, 14, 180, 4, { fill: R, a: ae });
        M.txt(ctx, "CHINE", 1420, 575, { size: 54, w: 900, ls: 6, al: "center", col: C.beige, a: ae });
        M.stampTxt(ctx, t, tExp + 0.5, "EXPORTATION INTERDITE", 940, 450, { size: 30 });
      }
      const ah = M.p(t, tH20 - 0.2, 0.4);
      M.txt(ctx, "2025 · RESTRICTIONS SUR UNE SEULE PUCE (H20)", 150, 790, { size: 30, w: 800, ls: 2, col: C.beige, a: ah });
      M.txt(ctx, "CHARGE DE 4,5 MD$", 150, 860, { size: 56, w: 900, ls: 2, col: R, a: M.p(t, t45 - 0.1, 0.4) });
    },
  });

  // 13.3 — Début déc. 2026 : interrogé par le Congrès ; puces détournées vers la Chine (soupçons) ; il affirme avoir respecté la loi ;
  //        aucune poursuite ; comme un fabricant d'armes ; loin des jeux vidéo du Denny's -------------------------------------------------
  const tJrs = c("il y a quelques jours"), tCong = c("interrogé par le Congrès"), tDet = c("puces détournées"), tAff = c("Il affirme"), tAuc = c("Aucune poursuite"), tReg = c("regardez ce que ça raconte"), tArm2 = c("un fabricant d'armes"), tLoin = c("On est loin des jeux");
  M.sfx("whoosh_soft", tJrs - 0.3, -10);
  M.sfx("gavel", tCong + 0.3, -7);
  M.sfx("typewriter", tAff, -12);
  M.sfx("stamp", tAuc + 0.3, -9);
  M.sfx("impact", tArm2 + 0.3, -7);
  M.sfx("diner", tLoin, -18, { len: 3, fo: 1.5 });
  M.shot({
    t0: tJrs - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      const a1 = M.env(t, tJrs - 0.1, tReg - 0.2, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "DÉBUT DÉCEMBRE 2026", 150, 230, { size: 34, w: 800, ls: 6, col: C.beige, a: a1 });
        M.icon(ctx, "landmark", 270, 420, 150, { col: C.white, a: a1 * M.p(t, tCong - 0.4, 0.4) });
        M.txt(ctx, "JENSEN HUANG INTERROGÉ", 430, 400, { size: 54, w: 900, ls: 2, a: a1 * M.p(t, tCong - 0.4, 0.4) });
        M.txt(ctx, "PAR LE CONGRÈS AMÉRICAIN", 430, 465, { size: 54, w: 900, ls: 2, a: a1 * M.p(t, tCong, 0.4) });
        M.txt(ctx, "soupçons de puces détournées vers la Chine par des intermédiaires", 152, 580, { size: 32, w: 500, fam: "t", col: C.beige, a: a1 * M.p(t, tDet - 0.2, 0.5) });
        const aa = a1 * M.p(t, tAff - 0.1, 0.4);
        M.rrect(ctx, 150, 640, 1620, 200, 10, { fill: "#171717", stroke: "#3a3835", w: 2, a: aa });
        M.txt(ctx, "IL AFFIRME QUE NVIDIA A RESPECTÉ LA LOI", 190, 710, { size: 38, w: 900, ls: 2, a: aa });
        M.txt(ctx, "AUCUNE POURSUITE CONTRE LUI NI CONTRE L'ENTREPRISE", 190, 785, { size: 34, w: 900, ls: 2, col: G, a: a1 * M.p(t, tAuc - 0.1, 0.4) });
        M.source(ctx, "Auditions des 1er et 3 déc. 2026 (CNBC, NPR)", aa);
      }
      const a2 = M.p(t, tReg - 0.2, 0.4);
      if (a2 > 0) {
        M.txt(ctx, "UN PATRON DE CARTES GRAPHIQUES…", M.W / 2, 380, { size: 50, w: 900, ls: 3, al: "center", col: C.grey, a: a2 });
        M.txt(ctx, "INTERROGÉ COMME UN FABRICANT D'ARMES", M.W / 2, 500, { size: 64, w: 900, ls: 2, al: "center", col: R, a: M.p(t, tArm2 - 0.4, 0.4) });
        const al = M.p(t, tLoin - 0.1, 0.5);
        M.icon(ctx, "coffee", M.W / 2 - 380, 680, 70, { col: C.beige, a: al });
        M.txt(ctx, "LOIN DE LA TABLE DU DENNY'S", M.W / 2 + 40, 700, { size: 44, w: 900, ls: 3, al: "center", col: C.beige, a: al });
      }
    },
  });
})();
