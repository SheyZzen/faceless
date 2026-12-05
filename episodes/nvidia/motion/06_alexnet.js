// PARTIE 06 — UNE CHAMBRE À TORONTO : 2012, Krizhevsky, Sutskever, Hinton ; ImageNet ; réseaux de neurones méprisés ;
// deux GTX 580 ; la chambre (récit souvent raconté) ; 5-6 jours ; 15 % contre 26 % ; tout le monde veut des cartes CUDA.
/* global M */
(() => {
  const C = M.C, c = M.cues("06"), S = M.scene["06"], G = M.GREEN, R = M.C.redHi;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3.0, "PIÈCE N°5");

  // 6.1 — Pièce n°5 ; 2012, Université de Toronto ; trois chercheurs -------------------------------------------------------------
  const tTor = c("Université de Toronto"), tAK = c("Alex Krizhevsky"), tIS = c("Ilya Sutskever"), tGH = c("Geoffrey Hinton");
  M.sfx("stamp_big", S.start + 0.4, -6);
  [tAK, tIS, tGH].forEach((tm) => M.sfx("pop", tm, -11));
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.piece(ctx, t, S.start + 0.1, 5, "Un concours", { hold: Math.max(2, tTor - S.start - 0.4) });
      const a = M.p(t, tTor - 0.2, 0.5);
      if (a <= 0) return;
      tag(ctx, t);
      M.txt(ctx, "2012", 150, 300, { size: 110, w: 900, ls: 4, a });
      M.txt(ctx, "UNIVERSITÉ DE TORONTO", 152, 370, { size: 36, w: 800, ls: 5, col: C.beige, a });
      [["ALEX KRIZHEVSKY", "étudiant", tAK], ["ILYA SUTSKEVER", "étudiant", tIS], ["GEOFFREY HINTON", "leur professeur", tGH]].forEach(([n, r, tm], i) => {
        const ai = M.p(t, tm - 0.1, 0.45, M.e.outBack), x = 330 + i * 630, y = 620;
        M.circle(ctx, x, y - 20, 56, { fill: "#232323", stroke: "#3a3835", w: 2, a: ai });
        M.icon(ctx, "user-round", x, y - 20, 60, { col: C.beige, a: ai });
        M.txt(ctx, n, x, y + 90, { size: 40, w: 900, ls: 2, al: "center", a: ai });
        M.txt(ctx, r, x, y + 132, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: ai });
      });
    },
  });

  // 6.2 — ImageNet : reconnaître ce qu'il y a sur une photo (chat, voiture, fleur) ; réseaux de neurones regardés de haut ----------
  const tIN = c("ImageNet"), tChat = c("un chat"), tVoi = c("une voiture"), tFle = c("une fleur"), tRes = c("les réseaux de neurones"), tLen = c("Trop lente"), tGou = c("trop gourmande");
  M.sfx("camera_flash", tIN, -10);
  [tChat, tVoi, tFle].forEach((tm) => M.sfx("ui_click", tm, -10));
  M.sfx("strike", tLen, -11); M.sfx("strike", tGou, -11);
  M.shot({
    t0: tIN - 0.4, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "LE CONCOURS IMAGENET", 150, 220, { size: 54, w: 900, ls: 4, a: M.p(t, tIN, 0.4) });
      M.txt(ctx, "apprendre à une machine à reconnaître une photo", 152, 275, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tIN + 0.5, 0.5) });
      [["cat", "CHAT", tChat], ["car", "VOITURE", tVoi], ["flower", "FLEUR", tFle]].forEach(([ic, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 330 + i * 330, y = 520;
        M.rrect(ctx, x - 130, y - 150, 260, 260, 10, { fill: "#1c1d1b", stroke: "#3a3835", w: 2, a });
        M.icon(ctx, ic, x, y - 20, 140, { col: C.beige, a });
        // cadre de détection
        M.rrect(ctx, x - 100, y - 120, 200, 200, 4, { stroke: G, w: 3, a: a * M.p(t, tm + 0.3, 0.3) });
        M.txt(ctx, l, x, y + 160, { size: 32, w: 900, ls: 4, al: "center", col: G, a: M.p(t, tm + 0.3, 0.3) });
      });
      const an = M.p(t, tRes - 0.1, 0.5);
      if (an > 0) {
        // petit réseau de neurones
        const L = [[1350, [380, 480, 580]], [1520, [330, 430, 530, 630]], [1690, [430, 530]]];
        for (let a = 0; a < 2; a++) for (const y1 of L[a][1]) for (const y2 of L[a + 1][1]) M.line(ctx, L[a][0], y1, L[a + 1][0], y2, 1, { col: C.dim, w: 1.5, a: an });
        for (const [x, ys] of L) for (const y of ys) M.circle(ctx, x, y, 16, { fill: "#232323", stroke: C.beige, w: 2, a: an });
        M.txt(ctx, "LES RÉSEAUX DE NEURONES", 1520, 740, { size: 32, w: 900, ls: 2, al: "center", a: an });
        M.txt(ctx, "TROP LENTS · TROP GOURMANDS", 1520, 800, { size: 28, w: 800, ls: 3, al: "center", col: R, a: M.p(t, tLen - 0.1, 0.4) });
      }
    },
  });

  // 6.3 — L'idée : deux cartes NVIDIA GTX 580 (pour joueurs) ; la chambre chez ses parents (récit) ; 5 à 6 jours ; grâce à CUDA ----
  const tIdee = c("a une idée"), tUt = c("utiliser des cartes graphiques"), t580 = c("GTX 580"), tJou = c("des cartes pour joueurs"), tCha = c("dans sa chambre"), tJrs = c("Cinq à six jours"), tGra = c("grâce à CUDA");
  M.sfx("whoosh_soft", tIdee - 0.3, -10);
  M.sfx("electric_zap", t580, -9);
  M.sfx("server_hum", tJrs - 0.2, -18, { len: 4, fo: 1 });
  M.sfx("tick_roll", tJrs + 0.2, -11);
  M.sfx("impact_soft", tGra + 0.2, -8);
  M.shot({
    t0: tIdee - 0.4, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(200,150,90,0.10)" });
      tag(ctx, t);
      // deux cartes graphiques
      const ac = M.p(t, tUt - 0.2, 0.6, M.e.outBack);
      [0, 1].forEach((k) => {
        const x = 330 + k * 470, y = 470;
        ctx.save(); ctx.globalAlpha *= M.p(t, tUt - 0.2 + k * 0.25, 0.5);
        M.rrect(ctx, x - 200, y - 110, 400, 220, 12, { fill: "#16241a", stroke: "#2f4a2f", w: 3 });
        for (let q = 0; q < 12; q++) M.rrect(ctx, x - 170 + q * 28, y + 110, 16, 26, 3, { fill: "#b59b4c" });
        ctx.restore();
        M.chip(ctx, x, y - 6, 0.5, { p: M.p(t, tUt - 0.2 + k * 0.25, 0.5), glow: M.p(t, tGra, 0.6) * 0.8 });
      });
      M.txt(ctx, "2 × NVIDIA GTX 580", 565, 700, { size: 50, w: 900, ls: 3, al: "center", a: ac });
      M.txt(ctx, "des cartes pour joueurs", 565, 750, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tJou - 0.1, 0.5) });
      const ab = M.p(t, tCha - 0.3, 0.5);
      if (ab > 0) {
        M.icon(ctx, "bed", 1300, 360, 120, { col: C.beige, a: ab });
        M.txt(ctx, "DANS SA CHAMBRE", 1400, 375, { size: 40, w: 900, ls: 2, a: ab });
        M.txt(ctx, "chez ses parents (récit souvent raconté)", 1400, 420, { size: 26, w: 500, fam: "t", col: C.grey, a: ab });
      }
      const aj = M.p(t, tJrs - 0.1, 0.4);
      M.txt(ctx, "5 À 6 JOURS", 1240, 560, { size: 70, w: 900, ls: 3, a: aj });
      M.txt(ctx, "D'ENTRAÎNEMENT", 1243, 610, { size: 30, w: 800, ls: 6, col: C.beige, a: aj });
      M.txt(ctx, "GRÂCE À CUDA, ÇA FONCTIONNE", 1240, 740, { size: 40, w: 900, ls: 2, col: G, a: M.p(t, tGra - 0.1, 0.4) });
    },
  });

  // 6.4 — Le choc : AlexNet se trompe dans 15 % des cas, le 2e dans 26 % ; changement d'époque --------------------------------------
  const tCho = c("Le résultat est un choc"), t15 = c("dans 15"), t26 = c("dans 26"), tVic = c("Ce n'est pas une victoire"), tEpo = c("un changement d'époque");
  M.sfx("riser", tCho - 1.4, -10);
  M.sfx("impact_big", t15 + 0.4, -6);
  M.sfx("impact_soft", t26 + 0.4, -9);
  M.sfx("swell", tEpo - 0.2, -8);
  M.subOff(tEpo - 0.1, tEpo + 2.0);
  M.shot({
    t0: tCho - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.desk(ctx, t, { grid: false });
      tag(ctx, t);
      M.txt(ctx, "TAUX D'ERREUR · IMAGENET 2012", M.W / 2, 220, { size: 32, w: 800, ls: 6, al: "center", col: C.beige, a: M.p(t, tCho, 0.5) });
      const bars = [["ALEXNET", 15.3, t15, G], ["LE 2E DU CONCOURS", 26.2, t26, C.grey]];
      bars.forEach(([l, v, tm, col], i) => {
        const y = 360 + i * 200, p = M.p(t, tm - 0.2, 0.9, M.e.outCubic);
        M.txt(ctx, l, 200, y + 10, { size: 40, w: 900, ls: 2, a: M.p(t, tm - 0.3, 0.3) });
        M.rrect(ctx, 200, y + 40, 1300 * (v / 30) * p, 80, 6, { fill: col, a: M.p(t, tm - 0.3, 0.3) });
        M.counter(ctx, 0, v, p, 220 + 1300 * (v / 30) * p, y + 102, { dec: 1, suf: " %", size: 60, w: 900, col: col, a: M.p(t, tm - 0.3, 0.3) });
      });
      const av = M.p(t, tVic - 0.2, 0.4);
      if (av > 0) {
        M.veil(ctx, av, { max: 0.97 });
        M.txt(ctx, "PAS UNE VICTOIRE…", M.W / 2, 430, { size: 54, w: 800, ls: 3, al: "center", col: C.grey, a: av });
        M.chars(ctx, "UN CHANGEMENT D'ÉPOQUE", M.W / 2, 580, t, tEpo, { size: 96, w: 900, ls: 3, al: "center", stagger: 0.03, col: G });
      }
      M.source(ctx, "Krizhevsky, Sutskever, Hinton (NIPS 2012), erreur top-5", M.p(t, t15, 0.5) * (1 - av));
    },
  });

  // 6.5 — Du jour au lendemain, tous veulent des cartes graphiques… qui parlent CUDA ; six ans de pari moqué ; NVIDIA pas dans la pièce
  const tLen2 = c("Du jour au lendemain"), tTous = c("Tous les chercheurs"), tPar = c("celles qui parlent CUDA"), tSix = c("Six ans de pari"), tPie = c("d'être dans la pièce");
  M.sfx("whoosh_fast", tLen2 - 0.2, -9);
  for (let k = 0; k < 10; k++) M.sfx("pop", tTous + 0.2 + k * 0.12, -16);
  M.sfx("stamp_big", tPar + 0.2, -7);
  M.sfx("impact", tPie, -8);
  M.shot({
    t0: tLen2 - 0.3, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "DU JOUR AU LENDEMAIN", M.W / 2, 210, { size: 40, w: 800, ls: 8, al: "center", col: C.beige, a: M.p(t, tLen2, 0.4) });
      // des chercheurs (silhouettes) qui se tournent vers la puce
      const r = M.rng(21), n = Math.floor(28 * M.p(t, tTous, 1.4));
      for (let k = 0; k < n; k++) {
        const an = (k / 28) * Math.PI * 2, rad = 330 + r() * 40;
        M.icon(ctx, "user-round", M.W / 2 + Math.cos(an) * rad * 1.5, 450 + Math.sin(an) * rad * 0.58, 44, { col: C.beige, a: 0.8 });
      }
      M.chip(ctx, M.W / 2, 450, 0.8, { p: M.p(t, tTous, 0.5), glow: 0.6 + 0.2 * Math.sin(t * 4) });
      M.txt(ctx, "… QUI PARLENT CUDA", M.W / 2, 735, { size: 40, w: 900, ls: 3, al: "center", col: G, a: M.p(t, tPar - 0.1, 0.4) });
      const as = M.p(t, tSix - 0.1, 0.4);
      M.txt(ctx, "6 ANS DE PARI MOQUÉ → PAYÉS EN UNE COMPÉTITION", M.W / 2, 830, { size: 36, w: 900, ls: 2, al: "center", a: as });
      M.stampTxt(ctx, t, tPie, "NVIDIA N'ÉTAIT MÊME PAS LÀ", 1450, 270, { size: 34, col: G });
    },
  });
})();
