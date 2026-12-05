// PARTIE 08 — COUCHE N°2 : LA LANGUE (le logiciel CUDA). Écosystème, des millions de développeurs, l'IA a grandi dans
// cette langue ; l'expérience du patron qui veut changer de puce ; le vrai verrou : une habitude ; l'Autorité de la concurrence.
/* global M */
(() => {
  const C = M.C, c = M.cues("08"), S = M.scene["08"], G = M.GREEN, R = M.C.redHi;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3, "COUCHE N°2 · LA LANGUE");

  // 8.1 — Couche n°2 : le logiciel ; vingt ans plus tard, un écosystème ; bibliothèques, outils, programmes ; des millions de devs ---
  const tLog = c("c'est le logiciel"), tVin = c("Vingt ans plus tard"), tEco = c("C'est un écosystème"), tBib = c("des centaines de bibliothèques"), tDev = c("des millions de développeurs");
  M.sfx("impact", S.start + 0.3, -7);
  M.sfx("data", tEco, -10);
  M.sfx("pop", tDev + 0.3, -9);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      const a0 = M.env(t, S.start, tVin - 0.1, 0.4, 0.4);
      if (a0 > 0) {
        M.layers(ctx, t, M.W / 2, 330, { n: 2, hot: 1, mask: true, ts: [S.start - 1, S.start + 0.2], a: a0 });
        M.txt(ctx, "COUCHE N°2 : LE LOGICIEL", M.W / 2, 840, { size: 50, w: 900, ls: 4, al: "center", col: G, a: a0 * M.p(t, tLog - 0.2, 0.4) });
      }
      const a1 = M.p(t, tVin - 0.1, 0.5);
      if (a1 <= 0) return;
      tag(ctx, t);
      M.txt(ctx, "CUDA, 20 ANS PLUS TARD", 150, 220, { size: 50, w: 900, ls: 4, a: a1 });
      // écosystème : CUDA au centre, nœuds autour
      const ae = M.p(t, tEco - 0.2, 0.6);
      const nodes = ["BIBLIOTHÈQUES", "OUTILS", "PROGRAMMES OPTIMISÉS", "MODÈLES D'IA", "RECHERCHE", "FORMATIONS"];
      nodes.forEach((n, i) => {
        const an = (i / nodes.length) * Math.PI * 2 - Math.PI / 2, x = 760 + Math.cos(an) * 420, y = 540 + Math.sin(an) * 250;
        const a = M.p(t, tBib - 0.3 + i * 0.25, 0.4);
        M.line(ctx, 760, 540, x, y, a, { col: G, w: 2, a: 0.5 });
        M.rrect(ctx, x - 150, y - 34, 300, 64, 32, { fill: "#1b1c1a", stroke: "#3a3835", w: 1.5, a });
        M.txt(ctx, n, x, y + 9, { size: 22, w: 800, ls: 2, al: "center", a });
      });
      M.circle(ctx, 760, 540, 90, { fill: "#22301a", stroke: G, w: 3, a: ae });
      M.txt(ctx, "CUDA", 760, 556, { size: 46, w: 900, ls: 4, al: "center", col: G, a: ae });
      const ad = M.p(t, tDev - 0.1, 0.5);
      M.icon(ctx, "users", 1520, 470, 110, { col: G, a: ad });
      M.txt(ctx, "DES MILLIONS", 1520, 600, { size: 54, w: 900, ls: 2, al: "center", a: ad });
      M.txt(ctx, "DE DÉVELOPPEURS", 1520, 650, { size: 30, w: 800, ls: 4, al: "center", col: C.beige, a: ad });
      M.source(ctx, "NVIDIA revendique de 4 à plus de 6 millions de développeurs selon les années", ad);
    },
  });

  // 8.2 — Toute l'IA moderne a grandi dans cette langue ; pensés, réglés, optimisés d'abord pour NVIDIA -------------------------------
  const tGra = c("a grandi dans cette langue"), tPen = c("pensés"), tReg = c("réglés"), tOpt = c("optimisés d'abord");
  M.sfx("typewriter", tGra - 0.3, -12);
  [tPen, tReg, tOpt].forEach((tm) => M.sfx("stamp", tm, -11));
  M.shot({
    t0: tGra - 0.5, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "TOUTE L'IA MODERNE A GRANDI", M.W / 2, 330, { size: 60, w: 900, ls: 3, al: "center", a: M.p(t, tGra - 0.3, 0.4) });
      M.txt(ctx, "DANS CETTE LANGUE", M.W / 2, 410, { size: 60, w: 900, ls: 3, al: "center", col: G, a: M.p(t, tGra + 0.3, 0.4) });
      [["PENSÉS", tPen], ["RÉGLÉS", tReg], ["OPTIMISÉS", tOpt]].forEach(([s, tm], i) => M.stampTxt(ctx, t, tm, s, 520 + i * 440, 600, { size: 48, col: G, rot: -0.06 + i * 0.05 }));
      M.txt(ctx, "… D'ABORD POUR LES PUCES NVIDIA", M.W / 2, 790, { size: 40, w: 900, ls: 3, al: "center", col: C.beige, a: M.p(t, tOpt + 0.6, 0.4) });
    },
  });

  // 8.3 — Imaginez : un concurrent propose une puce moins chère ; il faudra réécrire, retester, réoptimiser, recruter, risquer ---------
  const tIma = c("imaginez que vous"), tMoi = c("une puce moins chère"), tRien = c("Rien ne vous empêche"), tRee = c("réécrire"), tRet = c("retester"), tReo = c("réoptimiser"), tRecr = c("recruter des gens"), tRis = c("prendre le risque"), tSur = c("la solution sûre");
  M.sfx("whoosh_soft", tIma - 0.3, -10);
  M.sfx("pop", tMoi, -9);
  [tRee, tRet, tReo, tRecr, tRis].forEach((tm) => M.sfx("ui_click", tm, -9));
  M.sfx("impact_soft", tSur + 0.2, -8);
  M.shot({
    t0: tIma - 0.3, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.kicker(ctx, "EXPÉRIENCE : VOUS DIRIGEZ UNE ENTREPRISE D'IA", 150, 210, M.p(t, tIma, 0.4));
      // deux puces : NVIDIA vs concurrente moins chère
      M.chip(ctx, 400, 450, 0.75, { p: M.p(t, tIma + 0.3, 0.5), glow: 0.3, label: "VOTRE PUCE ACTUELLE", lsize: 24 });
      M.chip(ctx, 900, 450, 0.75, { p: M.p(t, tMoi - 0.2, 0.5), col: "#6aa9c9", label: "CONCURRENTE · MOINS CHÈRE", lsize: 24 });
      const steps = [["RÉÉCRIRE LE CODE", tRee], ["TOUT RETESTER", tRet], ["RÉOPTIMISER", tReo], ["RECRUTER D'AUTRES PROFILS", tRecr], ["RISQUER QUE ÇA MARCHE MOINS BIEN", tRis]];
      steps.forEach(([s, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.35, M.e.outBack), y = 300 + i * 92;
        M.circle(ctx, 1200, y - 12, 22, { fill: "#2a1c1b", stroke: R, w: 2, a });
        M.txt(ctx, `${i + 1}`, 1200, y - 2, { size: 24, w: 900, al: "center", col: R, a });
        M.txt(ctx, s, 1240, y, { size: 28, w: 800, ls: 1, a });
      });
      const as = M.p(t, tSur - 0.2, 0.4);
      if (as > 0) {
        M.rrect(ctx, 260, 680, 800, 110, 10, { fill: "rgba(20,28,16,.95)", stroke: G, w: 2, a: as });
        M.icon(ctx, "check", 330, 735, 54, { col: G, a: as });
        M.txt(ctx, "LA PLUPART RESTENT CHEZ NVIDIA", 380, 750, { size: 38, w: 900, ls: 2, a: as });
      }
    },
  });

  // 8.4 — Le vrai verrou : pas un contrat, pas une interdiction, une habitude ; l'Autorité de la concurrence ; refrain de couche --------
  const tVer = c("le vrai verrou"), tCon = c("Pas un contrat"), tInt = c("Pas une interdiction"), tHab = c("une habitude"), tAut = c("l'Autorité de la concurrence"), tVou = c("Vous ne la voyez pas cette couche"), tRet2 = c("qui retient tout le monde"), tTro = c("une troisième");
  M.sfx("stamp_big", tVer + 0.2, -7);
  M.sfx("strike", tCon + 0.3, -10); M.sfx("strike", tInt + 0.3, -10);
  M.sfx("impact", tHab + 0.3, -7);
  M.sfx("gavel", tAut + 0.4, -9);
  M.sfx("whoosh_soft", tTro - 0.2, -10);
  M.shot({
    t0: tVer - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(125,182,58,0.08)" });
      tag(ctx, t);
      const a1 = M.env(t, tVer - 0.1, tAut - 0.3, 0.4, 0.4);
      if (a1 > 0) {
        M.icon(ctx, "lock", M.W / 2, 290, 120, { col: G, a: a1 });
        M.txt(ctx, "LE VRAI VERROU", M.W / 2, 420, { size: 56, w: 900, ls: 6, al: "center", a: a1 });
        [["UN CONTRAT", tCon, 560], ["UNE INTERDICTION", tInt, 1360]].forEach(([s, tm, x]) => {
          M.txt(ctx, s, x, 560, { size: 44, w: 900, ls: 3, al: "center", col: C.grey, a: a1 * M.p(t, tm - 0.1, 0.3) });
          M.line(ctx, x - 200, 545, x + 200, 545, M.p(t, tm + 0.3, 0.25), { col: R, w: 7, a: a1 });
        });
        M.chars(ctx, "UNE HABITUDE DEVENUE INDISPENSABLE", M.W / 2, 720, t, tHab, { size: 64, w: 900, ls: 2, al: "center", stagger: 0.02, col: G });
      }
      const a2 = M.env(t, tAut - 0.2, tVou - 0.2, 0.4, 0.4);
      if (a2 > 0) {
        M.icon(ctx, "scale", 340, 470, 140, { col: C.beige, a: a2 });
        M.txt(ctx, "EN FRANCE, L'AUTORITÉ DE LA CONCURRENCE", 480, 430, { size: 40, w: 900, ls: 2, a: a2 });
        M.txt(ctx, "relève l'inquiétude du secteur face à la dépendance", 482, 490, { size: 32, w: 500, fam: "t", col: C.beige, a: a2 });
        M.txt(ctx, "au logiciel de NVIDIA (CUDA)", 482, 535, { size: 32, w: 500, fam: "t", col: C.beige, a: a2 });
        M.source(ctx, "Autorité de la concurrence, avis sur l'IA générative (2024)", a2);
      }
      const a3 = M.p(t, tVou - 0.2, 0.4);
      if (a3 > 0) {
        M.layers(ctx, t, M.W / 2, 300, { n: 2, hot: 1, mask: true, ts: [tVou - 2, tVou - 2], a: a3 });
        M.txt(ctx, "C'EST ELLE QUI RETIENT TOUT LE MONDE", M.W / 2, 830, { size: 44, w: 900, ls: 3, al: "center", col: G, a: M.p(t, tRet2 - 0.2, 0.4) });
        // la 3e couche clignote
        const blink = M.p(t, tTro - 0.1, 0.3) * (0.5 + 0.5 * Math.sin(t * 10));
        M.rrect(ctx, M.W / 2 - 360, 300 + 2 * 110, 720, 96, 8, { stroke: G, w: 3, a: blink });
      }
    },
  });
})();
