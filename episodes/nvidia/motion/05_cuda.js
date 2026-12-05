// PARTIE 05 — LE PARI QUE PERSONNE NE COMPRENAIT : CUDA (2006), génial sur le papier / gouffre dans les comptes,
// Wall Street sceptique, -75 % en 2008, « dix ans », la langue de NVIDIA. NB : la narration dit « un responsable d'AMD »
// (choix de l'auteur, signalé) : à l'écran, on n'attribue la phrase à personne.
/* global M */
(() => {
  const C = M.C, c = M.cues("05"), S = M.scene["05"], G = M.GREEN, R = M.C.redHi;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3.0, "PIÈCE N°4");

  // 5.1 — Pièce n°4 ; 2006 : CUDA ; programmer une carte graphique pour autre chose ; physique, chimie, finance, science ------
  const t06 = c("En 2006"), tCU = c("qui s'appelle CUDA"), tPro = c("de programmer une carte graphique"), tPhy = c("De la physique"), tChi = c("de la chimie"), tFin = c("de la finance"), tSci = c("Du calcul scientifique");
  M.sfx("stamp_big", S.start + 0.4, -6);
  M.sfx("typewriter", tCU, -11);
  [tPhy, tChi, tFin, tSci].forEach((tm) => M.sfx("pop", tm, -12));
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.piece(ctx, t, S.start + 0.1, 4, "Un logiciel", { hold: Math.max(2, t06 - S.start - 0.2) });
      const a = M.p(t, t06 - 0.1, 0.5);
      if (a <= 0) return;
      tag(ctx, t);
      M.txt(ctx, "2006", 150, 300, { size: 110, w: 900, ls: 4, a });
      M.chars(ctx, "CUDA", 150, 470, t, tCU, { size: 170, w: 900, ls: 16, stagger: 0.06, col: G });
      M.txt(ctx, "un logiciel pour programmer une carte graphique", 152, 540, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tPro - 0.2, 0.5) });
      M.txt(ctx, "… pour faire autre chose que du graphisme", 152, 590, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tPro + 1.2, 0.5) });
      M.facts(ctx, t, [["atom", "LA PHYSIQUE", tPhy], ["flask-conical", "LA CHIMIE", tChi], ["chart-line", "LA FINANCE", tFin], ["brain", "LE CALCUL SCIENTIFIQUE", tSci]], 1150, 300, { size: 38, step: 110 });
    },
  });

  // 5.2 — Génial sur le papier / un gouffre dans les comptes ; du CUDA dans toutes les puces ; argent, ingénieurs, années -------
  const tGen = c("c'est génial"), tGou = c("c'est un gouffre"), tTou = c("dans toutes ses puces"), tJou = c("y compris celles des joueurs"), tArg = c("Ça coûte de l'argent");
  M.sfx("pop", tGen, -10);
  M.sfx("impact", tGou, -7);
  M.sfx("cash_register", tArg, -11);
  M.shot({
    t0: tGen - 0.6, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      const ag = M.p(t, tGen - 0.2, 0.4);
      M.txt(ctx, "SUR LE PAPIER", 520, 250, { size: 30, w: 700, ls: 6, al: "center", col: C.beige, a: ag });
      M.txt(ctx, "GÉNIAL", 520, 360, { size: 100, w: 900, ls: 4, al: "center", col: G, a: ag });
      const ao = M.p(t, tGou - 0.2, 0.4);
      M.txt(ctx, "DANS LES COMPTES", 1400, 250, { size: 30, w: 700, ls: 6, al: "center", col: C.beige, a: ao });
      M.txt(ctx, "UN GOUFFRE", 1400, 360, { size: 100, w: 900, ls: 4, al: "center", col: R, a: ao });
      // puces de joueurs avec CUDA dedans
      const ac = M.p(t, tTou - 0.2, 0.6);
      if (ac > 0) {
        for (let k = 0; k < 6; k++) M.chip(ctx, 360 + k * 240, 600, 0.42, { p: M.p(t, tTou + k * 0.12, 0.4), col: G });
        M.txt(ctx, "DU CUDA DANS TOUTES LES PUCES… MÊME CELLES DES JOUEURS", M.W / 2, 790, { size: 34, w: 900, ls: 2, al: "center", a: M.p(t, tJou - 0.1, 0.4) });
      }
      M.txt(ctx, "ARGENT · INGÉNIEURS · DES ANNÉES DE TRAVAIL", M.W / 2, 860, { size: 28, w: 800, ls: 4, al: "center", col: R, a: M.p(t, tArg, 0.5) });
    },
  });

  // 5.3 — Wall Street ne comprend pas ; 2008 : -75 % ; « une dizaine d'années » ; dix ans ----------------------------------------
  const tWS = c("à Wall Street"), tPou = c("Pourquoi une entreprise"), t08 = c("En 2008"), tTro = c("plus des trois quarts"), tDiz = c("une dizaine d'années");
  M.sfx("crowd", tWS - 0.2, -18, { len: 4, fo: 1.5 });
  M.sfx("market_crash", t08 + 0.6, -8);
  M.sfx("impact_big", tTro + 0.3, -7);
  M.sfx("clock_tick", tDiz, -12, { len: 3.5, fo: 1 });
  M.shot({
    t0: tWS - 0.4, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      tag(ctx, t);
      M.txt(ctx, "WALL STREET", 150, 220, { size: 60, w: 900, ls: 6, a: M.p(t, tWS, 0.4) });
      M.txt(ctx, "« Pourquoi dépenser autant pour un marché qui n'existe pas ? »", 152, 280, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tPou - 0.1, 0.5) });
      // action 2007 → 2008
      const pts = [[0, 0.95], [0.1, 0.9], [0.2, 0.98], [0.3, 0.85], [0.4, 0.7], [0.5, 0.62], [0.6, 0.45], [0.7, 0.38], [0.8, 0.3], [0.9, 0.24], [1, 0.22]];
      const pc = M.p(t, t08 - 0.3, Math.max(1.2, tTro - t08 + 0.6), M.e.inOutSine);
      if (pc > 0) {
        M.txt(ctx, "ACTION NVIDIA · 2007 → 2008", 150, 380, { size: 26, w: 700, ls: 4, col: C.grey, a: M.p(t, t08 - 0.3, 0.4) });
        const [hx, hy] = M.chartLine(ctx, pts, 150, 420, 1000, 400, pc, { col: R, w: 5, fill: "rgba(194,65,58,0.08)" });
        M.circle(ctx, hx, hy, 9, { fill: R });
      }
      const at = M.p(t, tTro - 0.1, 0.4, M.e.outBack);
      M.txt(ctx, "PLUS DE", 1500, 470, { size: 34, w: 800, ls: 4, al: "center", col: C.beige, a: at });
      M.txt(ctx, "-75 %", 1500, 610, { size: 150, w: 900, al: "center", col: R, a: at });
      M.txt(ctx, "en pleine crise financière", 1500, 670, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: at });
      const ad = M.p(t, tDiz - 0.1, 0.4);
      if (ad > 0) {
        M.veil(ctx, ad, { max: 0.97 });
        M.txt(ctx, "POUR QUE WALL STREET Y CROIE", M.W / 2, 400, { size: 40, w: 800, ls: 4, al: "center", col: C.beige, a: ad });
        M.counter(ctx, 0, 10, M.p(t, tDiz, 1.4, M.e.outCubic), M.W / 2, 610, { size: 240, w: 900, al: "center", col: C.white, a: ad });
        M.txt(ctx, "ANS", M.W / 2, 700, { size: 60, w: 900, ls: 12, al: "center", col: G, a: M.p(t, tDiz + 0.6, 0.4) });
      }
      M.source(ctx, "Baisse 2008 : -76 à -80 % selon les sources", M.p(t, tTro + 0.5, 0.5) * (1 - ad));
    },
  });

  // 5.4 — À la place de Jensen Huang : tout le monde dit d'arrêter, il continue ; CUDA = la langue de NVIDIA ; une étincelle ----
  const tPla = c("Mettez-vous à la place"), tArr = c("vous dit d'arrêter"), tCon = c("vous continuez"), tEff = c("a un effet"), tLan = c("la langue de NVIDIA"), tAba = c("on ne l'abandonne pas"), tEti = c("une étincelle");
  M.sfx("whoosh_soft", tPla - 0.3, -10);
  M.sfx("stamp", tArr + 0.2, -10);
  M.sfx("impact_soft", tCon + 0.1, -8);
  M.sfx("typewriter", tLan - 0.3, -12);
  M.sfx("electric_zap", tEti + 0.2, -6);
  M.shot({
    t0: tPla - 0.3, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      const a1 = M.env(t, tPla - 0.1, tEff - 0.3, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "METTEZ-VOUS À SA PLACE", M.W / 2, 300, { size: 54, w: 900, ls: 4, al: "center", a: a1 * M.p(t, tPla, 0.4) * (1 - M.p(t, tArr - 0.3, 0.3)) });
        M.icon(ctx, "user-round", M.W / 2, 500, 160, { col: C.beige, a: a1 * M.p(t, tPla + 0.3, 0.4) * (1 - M.p(t, tArr - 0.3, 0.3)) });
        // bulles « arrêtez » tout autour, une flèche qui avance quand même
        const r = M.rng(9), n = Math.floor(10 * M.p(t, tArr - 0.2, 1));
        for (let k = 0; k < n; k++) {
          const x = 220 + r() * 1480, y = 220 + r() * 560;
          M.rrect(ctx, x - 100, y - 36, 200, 60, 20, { fill: "#2a1c1b", stroke: "#5a2c28", w: 1.5, a: a1 });
          M.txt(ctx, "ARRÊTEZ !", x, y + 4, { size: 26, w: 900, ls: 2, al: "center", col: R, a: a1 });
        }
        const ac = M.p(t, tCon - 0.1, 0.9);
        M.line(ctx, 300, 520, 1620, 520, ac, { col: G, w: 10, a: a1 });
        if (ac > 0) M.txt(ctx, "IL CONTINUE", M.W / 2, 610, { size: 70, w: 900, ls: 6, al: "center", col: G, a: a1 * ac });
      }
      const a2 = M.p(t, tEff - 0.2, 0.4);
      if (a2 > 0) {
        M.txt(ctx, "CHAQUE CHERCHEUR QUI APPREND CUDA…", M.W / 2, 300, { size: 44, w: 800, ls: 2, al: "center", col: C.beige, a: a2 });
        // code qui défile
        const lines = ["__global__ void calcul(float *x) {", "  int i = blockIdx.x * blockDim.x + threadIdx.x;", "  x[i] = x[i] * 2.0f;", "}"];
        lines.forEach((l, i) => M.txt(ctx, l, 560, 410 + i * 46, { size: 30, w: 500, fam: "t", col: G, a: M.p(t, tLan - 1.2 + i * 0.25, 0.4) * 0.85 }));
        M.txt(ctx, "… APPREND À PARLER LA LANGUE DE NVIDIA", M.W / 2, 670, { size: 50, w: 900, ls: 2, al: "center", a: M.p(t, tLan - 0.1, 0.4) });
        M.txt(ctx, "et une langue, on ne l'abandonne pas facilement", M.W / 2, 740, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAba - 0.2, 0.5) });
        const ae = M.p(t, tEti, 0.3);
        if (ae > 0) { M.glow(ctx, M.W / 2, 840, 240, "rgba(125,182,58,0.5)", ae * (0.7 + 0.3 * Math.sin(t * 20))); M.icon(ctx, "zap", M.W / 2, 840, 70, { col: G, a: ae }); }
      }
    },
  });
})();
