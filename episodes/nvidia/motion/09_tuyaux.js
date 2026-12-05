// PARTIE 09 — COUCHE N°3 : LES TUYAUX. Des dizaines de milliers de puces qui se parlent ; le goulot = la communication ;
// Mellanox (2020, ~7 Md$) ; NVIDIA vend tout (puce, câbles, cartes réseau, serveurs, armoires) ; Arm (40 Md$) abandonné en 2022.
/* global M */
(() => {
  const C = M.C, c = M.cues("09"), S = M.scene["09"], G = M.GREEN, R = M.C.redHi;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3, "COUCHE N°3 · LES TUYAUX");

  // 9.1 — Couche n°3 ; pas une puce : des dizaines de milliers qui se parlent ; goulot d'étranglement = la communication ----------
  const tUne = c("ne s'entraîne pas sur une puce"), tDiz = c("des dizaines de milliers de puces"), tPar = c("se parler en permanence"), tGou = c("Le goulot d'étranglement"), tCom = c("c'est la communication");
  M.sfx("impact", S.start + 0.3, -7);
  M.sfx("data", tPar, -9, { len: 3, fo: 1 });
  M.sfx("electric_zap", tCom + 0.2, -8);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      const a0 = M.env(t, S.start, tUne - 0.2, 0.4, 0.4);
      if (a0 > 0) {
        M.layers(ctx, t, M.W / 2, 260, { n: 3, hot: 2, mask: true, ts: [S.start - 2, S.start - 2, S.start + 0.2], a: a0 });
        M.txt(ctx, "COUCHE N°3 : LES TUYAUX", M.W / 2, 840, { size: 50, w: 900, ls: 4, al: "center", col: G, a: a0 });
      }
      const a1 = M.p(t, tUne - 0.1, 0.5);
      if (a1 <= 0) return;
      tag(ctx, t);
      // grille de puces reliées
      const cols = 16, rows = 6, nShow = Math.floor(cols * rows * M.p(t, tDiz - 0.3, 1.2));
      const X0 = 260, Y0 = 250, dx = 92, dy = 80;
      const pk = M.p(t, tPar - 0.2, 0.8);
      for (let k = 0; k < Math.max(1, nShow); k++) {
        const i = k % cols, j = Math.floor(k / cols), x = X0 + i * dx, y = Y0 + j * dy;
        if (pk > 0 && i < cols - 1) M.line(ctx, x, y, x + dx, y, pk, { col: G, w: 2, a: 0.35 });
        if (pk > 0 && j < rows - 1) M.line(ctx, x, y, x, y + dy, pk, { col: G, w: 2, a: 0.35 });
        M.chip(ctx, x, y, 0.13, { a: a1 });
      }
      // paquets qui circulent
      if (pk > 0) {
        const r = M.rng(3);
        for (let q = 0; q < 40; q++) {
          const j = Math.floor(r() * rows), sp = 0.3 + r() * 0.6, u = ((t * sp + r()) % 1);
          M.circle(ctx, X0 + u * (cols - 1) * dx, Y0 + j * dy, 5, { fill: G, a: pk });
        }
      }
      const ag = M.p(t, tGou - 0.2, 0.4);
      if (ag > 0) {
        M.rrect(ctx, 360, 730, 1200, 140, 10, { fill: "rgba(14,14,14,.94)", stroke: "#3a3835", w: 2, a: ag });
        M.txt(ctx, "LE GOULOT D'ÉTRANGLEMENT :", M.W / 2, 775, { size: 34, w: 800, ls: 3, al: "center", col: C.beige, a: ag });
        M.txt(ctx, "PAS SEULEMENT LE CALCUL → LA COMMUNICATION", M.W / 2, 835, { size: 40, w: 900, ls: 2, al: "center", col: G, a: M.p(t, tCom - 0.1, 0.4) });
      }
    },
  });

  // 9.2 — NVIDIA l'a vu venir : 2020, Mellanox (Israël), réseaux ultra-rapides des supercalculateurs, ~7 Md$ -------------------------
  const tVu = c("NVIDIA l'a vu venir"), tMel = c("rachat de Mellanox"), tIsr = c("une entreprise israélienne"), tSup = c("des supercalculateurs"), t7 = c("environ 7 milliards");
  M.sfx("whoosh_soft", tVu - 0.3, -10);
  M.sfx("stamp_big", tMel + 0.3, -7);
  M.sfx("cash_register", t7 + 0.3, -9);
  M.shot({
    t0: tVu - 0.3, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "NVIDIA L'A VU VENIR", 150, 230, { size: 40, w: 800, ls: 6, col: C.beige, a: M.p(t, tVu, 0.4) });
      M.txt(ctx, "2020", 150, 380, { size: 110, w: 900, ls: 4, a: M.p(t, tVu + 1.2, 0.4) });
      M.txt(ctx, "RACHAT DE MELLANOX", 152, 470, { size: 60, w: 900, ls: 2, col: C.dim, a: M.p(t, tVu + 1.5, 0.4) * (1 - M.p(t, tMel, 0.3)) });
      M.txt(ctx, "RACHAT DE MELLANOX", 152, 470, { size: 60, w: 900, ls: 2, col: G, a: M.p(t, tMel, 0.4) });
      M.facts(ctx, t, [["flag", "ENTREPRISE ISRAÉLIENNE", tIsr], ["network", "RÉSEAUX ULTRA-RAPIDES DES SUPERCALCULATEURS", tSup]], 150, 580, { size: 30, step: 80 });
      const a7 = M.p(t, t7 - 0.1, 0.5, M.e.outBack);
      M.txt(ctx, "≈ 7 MD$", 1450, 520, { size: 130, w: 900, al: "center", a: a7 });
      M.source(ctx, "Opération finalisée le 27 avril 2020 (6,9 Md$)", a7);
    },
  });

  // 9.3 — Aujourd'hui NVIDIA vend tout : la puce, les câbles, les cartes réseau, les serveurs, les armoires ; une usine IA clé en main --
  const tPlu = c("ne vend plus seulement des puces"), tPuc = c("Elle vend la puce"), tCab = c("les câbles"), tRes = c("les cartes réseau"), tSer = c("les serveurs"), tArm = c("les armoires entières"), tUsi = c("Une usine IA"), tRem = c("remplacer une seule pièce");
  [tPuc, tCab, tRes, tSer, tArm].forEach((tm) => M.sfx("boxes", tm, -14));
  M.sfx("power_on", tUsi - 0.3, -9);
  M.sfx("chain_tension", tRem, -10);
  M.shot({
    t0: tPlu - 0.3, tin: { type: "zoom", dur: 0.55 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "AUJOURD'HUI, NVIDIA VEND…", 150, 220, { size: 44, w: 900, ls: 3, a: M.p(t, tPlu, 0.4) });
      const items = [["cpu", "LA PUCE", tPuc], ["cable", "LES CÂBLES", tCab], ["network", "LES CARTES RÉSEAU", tRes], ["server", "LES SERVEURS", tSer], ["warehouse", "LES ARMOIRES", tArm]];
      items.forEach(([ic, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 260 + i * 350, y = 430;
        M.circle(ctx, x, y, 95, { fill: "#1b1c1a", stroke: G, w: 2, a });
        M.icon(ctx, ic, x, y, 90, { col: G, a });
        M.txt(ctx, l, x, y + 150, { size: 26, w: 900, ls: 2, al: "center", a });
        if (i < 4) M.line(ctx, x + 100, y, x + 250, y, M.p(t, tm + 0.2, 0.3), { col: C.dim, w: 3 });
      });
      const au = M.p(t, tUsi - 0.2, 0.4);
      M.txt(ctx, "UNE USINE À IA CLÉ EN MAIN", M.W / 2, 720, { size: 58, w: 900, ls: 3, al: "center", col: G, a: au });
      M.txt(ctx, "tout vient du même fournisseur : remplacer une pièce devient compliqué", M.W / 2, 790, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tRem - 0.3, 0.5) });
    },
  });

  // 9.4 — La limite : 2020, Arm (plans de puces de presque tous les smartphones), 40 Md$ ; abandonné en 2022 face aux régulateurs ------
  const tLim = c("une limite que NVIDIA"), tARM = c("racheter ARM"), tSma = c("tous les smartphones"), t40 = c("40 milliards"), tAba = c("l'opération est abandonnée"), tPor = c("des portes qu'on ne laisse pas"), tArg = c("celle de l'argent");
  M.sfx("whoosh_fast", tLim - 0.2, -10);
  M.sfx("pop", tSma, -10);
  M.sfx("tick_roll", t40, -10);
  M.sfx("gavel", tAba + 0.4, -6);
  M.sfx("folder_close", tPor + 0.5, -9);
  M.sfx("cash_register", tArg + 0.2, -9);
  M.shot({
    t0: tLim - 0.3, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.kicker(ctx, "UNE LIMITE", 150, 210, M.p(t, tLim, 0.4));
      const al = M.env(t, tLim, tARM - 0.6, 0.4, 0.3);
      M.icon(ctx, "lock", M.W / 2, 430, 130, { col: C.beige, a: al });
      M.txt(ctx, "UNE LIMITE QUE NVIDIA", M.W / 2, 600, { size: 60, w: 900, ls: 3, al: "center", a: al });
      M.txt(ctx, "N'A PAS RÉUSSI À FRANCHIR", M.W / 2, 680, { size: 60, w: 900, ls: 3, al: "center", col: M.C.redHi, a: al });
      M.txt(ctx, "2020 : NVIDIA VEUT RACHETER ARM", 150, 300, { size: 54, w: 900, ls: 2, a: M.p(t, tARM - 0.4, 0.4) });
      const as = M.p(t, tSma - 0.3, 0.5);
      const r = M.rng(8);
      for (let k = 0; k < 14; k++) M.icon(ctx, "smartphone", 190 + k * 70 + r() * 10, 420, 56, { col: C.beige, a: as * (0.5 + 0.5 * r()) });
      M.txt(ctx, "ses plans de puces équipent presque tous les smartphones", 152, 510, { size: 30, w: 500, fam: "t", col: C.beige, a: as });
      M.counter(ctx, 0, 40, M.p(t, t40 - 0.1, 0.8), 1500, 400, { suf: " MD$", size: 120, w: 900, al: "center", a: M.p(t, t40 - 0.2, 0.3) });
      M.stampTxt(ctx, t, tAba + 0.3, "ABANDONNÉ · 2022", 1480, 560, { size: 48 });
      const ap = M.p(t, tPor - 0.2, 0.4);
      if (ap > 0) {
        M.icon(ctx, "door-closed", 420, 760, 90, { col: C.grey, a: ap });
        M.txt(ctx, "UNE PORTE FERMÉE…", 480, 780, { size: 40, w: 900, ls: 2, col: C.grey, a: ap });
        const aa = M.p(t, tArg - 0.2, 0.4);
        M.icon(ctx, "door-open", 1100, 760, 90, { col: G, a: aa });
        M.txt(ctx, "UNE AUTRE : L'ARGENT", 1160, 780, { size: 40, w: 900, ls: 2, col: G, a: aa });
      }
    },
  });
})();
