// PARTIE 03 — LA FEUILLE DE COCA : cocaïne, dates floues, Stepan à Maywood, « on ne touche pas à la recette ».
/* global M */
(() => {
  const C = M.C, c = M.cues("03"), S = M.scene["03"];
  M.music("coca", S.start - 0.5, M.scene["04"].start + 0.8, -1, 1.2, 1.5);
  const COLD = (ctx, t, a = 0.55) => M.look(ctx, "cold", t, a);

  // 3.1 — Coca → cocaïne ; un argument, pas un scandale ------------------------------------------------------------
  const tTr = c("des traces de cocaïne"), tArg = c("c'est un argument"), tLeg = c("vendue légalement");
  M.sfx("heartbeat", S.start + 0.2, -10);
  M.sfx("impact", tTr + 0.4, -8);
  M.shot({
    t0: S.start - 0.05, tin: { type: "zoom", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0e0f" });
      M.chapter(ctx, t, S.start + 0.2, 2, "La feuille de coca");
      const sl = 1 + 0.08 * Math.sin(t * 1.4);
      M.glow(ctx, 560, 500, 380, "rgba(90,120,80,.18)");
      M.icon(ctx, "leaf", 560, 500, 300 * sl, { col: "#7d9a6a", sw: 1.2 });
      M.txt(ctx, "FEUILLE DE COCA", 560, 760, { size: 34, w: 800, ls: 4, al: "center", a: M.p(t, S.start + 0.3, 0.5) });
      M.curve(ctx, [800, 500], [1060, 500], 0, M.p(t, c("dont on extrait"), 0.7), { col: M.COKE, w: 4, arrow: true });
      M.txt(ctx, "COCAÏNE", 1330, 520, { size: 110, w: 900, ls: 6, al: "center", col: M.COKE, a: M.p(t, c("la cocaïne"), 0.5) });
      M.txt(ctx, "des traces, dans la boisson des débuts", 1330, 590, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tTr, 0.5) });
      const aa = M.p(t, tArg - 0.2, 0.5);
      if (aa > 0) {
        ctx.save(); ctx.fillStyle = `rgba(13,14,15,${0.94 * aa})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "À L'ÉPOQUE : PAS UN SCANDALE", M.W / 2, 380, { size: 40, w: 600, fam: "t", ls: 4, al: "center", col: C.grey, a: aa });
        M.chars(ctx, "UN ARGUMENT", M.W / 2, 520, t, tArg, { size: 120, w: 900, ls: 8, al: "center", stagger: 0.04 });
        M.facts(ctx, t, [["badge-check", "VENDUE LÉGALEMENT", tLeg], ["pill", "UTILISÉE EN MÉDECINE", c("utilisée en médecine")], ["zap", "UN STIMULANT COMME UN AUTRE", c("un stimulant")]], 640, 640, { size: 32, step: 76 });
      }
      COLD(ctx, t);
    },
  });

  // 3.2 — L'opinion change → drogue ; quand ? 1901 / 1903 / 1904 / fin des années 1920 -----------------------------------
  const tOp = c("l'opinion change"), tDr = c("devient une drogue"), tQ = c("Quand exactement"), tSrc = c("Selon les sources");
  M.sfx("stamp_big", tDr + 0.2, -5);
  ["1901", "1903", "1904"].forEach((y, i) => M.sfx("pop", c(y) , -9));
  M.shot({
    t0: tOp - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0e0f", grid: true });
      const a1 = M.env(t, tOp, tQ, 0.4, 0.4);
      M.txt(ctx, "PUIS L'OPINION CHANGE", M.W / 2, 340, { size: 44, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: a1 });
      if (a1 > 0) M.stampTxt(ctx, t, tDr, "DROGUE", M.W / 2, 560, { size: 130, a: a1 });
      M.txt(ctx, "COCA-COLA DOIT LA RETIRER DE SA RECETTE", M.W / 2, 780, { size: 32, w: 800, ls: 3, al: "center", a: a1 * M.p(t, c("faire disparaître"), 0.5) });
      // frise des dates possibles
      const a2 = M.p(t, tQ - 0.2, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "QUAND EXACTEMENT ?", 150, 190, { size: 50, w: 900, ls: 3, a: a2 });
        M.txt(ctx, "personne n'est vraiment d'accord", 152, 240, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("personne n'est vraiment d'accord"), 0.5) });
        const X0 = 200, X1 = 1720, Y = 560, yx = (y) => X0 + (y - 1895) / 40 * (X1 - X0);
        M.line(ctx, X0, Y, X1, Y, M.p(t, tSrc - 0.3, 1.0), { col: C.anth, w: 3 });
        for (let y = 1900; y <= 1930; y += 10) M.txt(ctx, String(y), yx(y), Y + 50, { size: 22, w: 500, fam: "t", al: "center", col: C.dim, a: M.p(t, tSrc - 0.2, 0.5) });
        ["1901", "1903", "1904"].forEach((y, i) => {
          const a = M.p(t, c(y) - 0.1, 0.4, M.e.outBack);
          M.circle(ctx, yx(+y), Y, 12 * a, { fill: M.COKE });
          M.txt(ctx, y, yx(+y) + (i - 1) * 42, Y - 40 - i * 46, { size: 40, w: 900, al: "center", a });
          M.txt(ctx, "?", yx(+y) + (i - 1) * 42 + 62, Y - 40 - i * 46, { size: 30, w: 900, col: M.COKE, a });
        });
        const ah = M.p(t, c("la fin des années 1920"), 0.6);
        M.rrect(ctx, yx(1926), Y - 22, yx(1930) - yx(1926), 44, 4, { stroke: C.beige, w: 2, dash: [8, 6], a: ah });
        M.txt(ctx, "FIN DES ANNÉES 1920 : DERNIÈRES TRACES", yx(1928), Y + 110, { size: 24, w: 700, ls: 2, al: "center", col: C.beige, a: ah });
        M.txt(ctx, "CE QUI EST SÛR : AU DÉBUT DU XXᵉ SIÈCLE", M.W / 2, 820, { size: 34, w: 900, ls: 3, al: "center", col: M.COKE, a: M.p(t, c("Ce qui est sûr"), 0.5) });
      }
      COLD(ctx, t);
    },
  });

  // 3.3 — Le truc étrange : Maywood, New Jersey, usine Stepan -----------------------------------------------------------
  const tEtr = c("le truc vraiment étrange"), tNJ = c("Dans le New Jersey"), tDEA = c("autorisés par l'agence antidrogue");
  M.sfx("riser_short", tEtr - 1.0, -10);
  M.sfx("impact", tEtr + 0.3, -8);
  M.sfx("whoosh_soft", tNJ - 0.4, -10);
  M.shot({
    t0: c("Mais voilà le truc") - 0.3, tin: { type: "black", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { base: "#0d0e0f" });
      const at = M.env(t, s.t0, tNJ - 0.2, 0.4, 0.5);
      M.txt(ctx, "LA FEUILLE DE COCA, ELLE,", M.W / 2, 450, { size: 50, w: 300, ls: 6, al: "center", col: C.beige, a: at });
      M.txt(ctx, "N'AURAIT JAMAIS QUITTÉ LA RECETTE", M.W / 2, 560, { size: 64, w: 900, ls: 3, al: "center", a: at * M.p(t, c("n'aurait jamais complètement quitté"), 0.5) });
      const am = M.p(t, tNJ - 0.3, 0.6);
      if (am > 0) {
        const cam = M.camPath(t, [[tNJ - 0.3, M.cam(-90, 39, 2600)], [tNJ + 2.2, M.cam(-74.4, 40.7, 52000)]]);
        ctx.save(); ctx.globalAlpha *= am;
        M.map(ctx, cam, { hl: { [M.ID.US]: "#222831" }, land: "#18191b" });
        const [x, y] = M.proj(...M.CITY.maywood, cam);
        M.glow(ctx, x, y, 200, "rgba(179,36,31,.3)");
        M.pin(ctx, x, y, t, tNJ + 1.6, { label: "MAYWOOD · NEW JERSEY", sub: "usine chimique de la société Stepan", size: 32 });
        ctx.restore();
        const ad = M.p(t, tDEA - 0.2, 0.5, M.e.outBack);
        M.card(ctx, 1200, 640, 600, 170, ad, { fill: "rgba(18,19,20,.94)", accent: M.COKE });
        M.icon(ctx, "shield-alert", 1270, 725, 64, { col: C.white, a: ad });
        M.txt(ctx, "AUTORISÉE PAR L'AGENCE", 1320, 715, { size: 28, w: 900, ls: 1, a: ad });
        M.txt(ctx, "antidrogue américaine à importer de la coca", 1322, 755, { size: 22, w: 500, fam: "t", col: C.beige, a: ad });
      }
      COLD(ctx, t);
    },
  });

  // 3.4 — Le circuit : coca → Stepan → cocaïne (pharmacie) / extrait sans cocaïne → Coca-Cola ------------------------------------
  const tEnq = c("Selon plusieurs enquêtes"), tRet = c("en retire la cocaïne"), tPh = c("industrie pharmaceutique"), tExt = c("l'extrait restant");
  M.sfx("data", tRet, -12);
  M.shot({
    t0: tEnq - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0e0f", grid: true });
      M.txt(ctx, "SELON PLUSIEURS ENQUÊTES DE PRESSE", M.W / 2, 160, { size: 30, w: 700, ls: 5, al: "center", col: C.beige, a: M.p(t, tEnq, 0.5) });
      const node = (x, y, ic, lab, tm, col) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack);
        M.circle(ctx, x, y, 80 * a, { fill: "#1b1c1e", stroke: col || C.grey, w: 2.5 });
        M.icon(ctx, ic, x, y, 74, { col: col || C.white, a });
        M.txt(ctx, lab, x, y + 125, { size: 26, w: 800, ls: 2, al: "center", a });
      };
      node(330, 480, "leaf", "FEUILLES DE COCA", tEnq + 0.2, "#7d9a6a");
      node(900, 480, "factory", "USINE STEPAN", tEnq + 0.6);
      node(1520, 300, "pill", "INDUSTRIE PHARMACEUTIQUE", tPh, C.beige);
      node(1520, 680, "cup-soda", "COCA-COLA", tExt, M.COKE);
      M.curve(ctx, [420, 480], [810, 480], 0, M.p(t, tEnq + 0.4, 0.6), { col: C.grey, w: 3, arrow: true });
      M.curve(ctx, [985, 450], [1430, 310], -0.1, M.p(t, tRet, 0.8), { col: C.beige, w: 3, arrow: true });
      M.txt(ctx, "la cocaïne", 1200, 340, { size: 24, w: 600, fam: "t", al: "center", col: C.beige, a: M.p(t, tRet + 0.4, 0.4) });
      M.curve(ctx, [985, 510], [1430, 670], 0.1, M.p(t, tExt - 0.1, 0.8), { col: M.COKE, w: 4, arrow: true });
      M.txt(ctx, "l'extrait sans cocaïne", 1180, 650, { size: 24, w: 600, fam: "t", al: "center", col: M.COKE, a: M.p(t, tExt + 0.3, 0.4) });
      M.txt(ctx, "pour donner son goût à la boisson", 1520, 850, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("donner son goût"), 0.5) });
      COLD(ctx, t);
    },
  });

  // 3.5 — Coca-Cola ne commente pas… on ne touche pas à la recette --------------------------------------------------------
  const tNC = c("ne commente pas"), tRet2 = c("Retenez bien cette idée"), tTou = c("on ne touche pas à la recette"), tRev = c("ça va très mal se passer");
  M.sfx("vault", tTou + 0.1, -6);
  M.sfx("heartbeat", tRev - 0.8, -8);
  M.shot({
    t0: c("Coca-Cola, évidemment") - 0.3, tin: { type: "fade", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0e0f", glow: "rgba(179,36,31,0.10)" });
      const a1 = M.env(t, tNC - 0.2, tRet2 - 0.2, 0.4, 0.4);
      M.icon(ctx, "eye-off", M.W / 2, 380, 120, { col: C.grey, a: a1 });
      M.txt(ctx, "COCA-COLA NE COMMENTE PAS SA RECETTE", M.W / 2, 560, { size: 48, w: 900, ls: 3, al: "center", a: a1 });
      M.txt(ctx, "un circuit surveillé par l'agence antidrogue… pour garder un goût d'origine", M.W / 2, 630, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, c("Pour garder un goût"), 0.5) });
      const a2 = M.p(t, tRet2 - 0.1, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "RETENEZ BIEN CETTE IDÉE", M.W / 2, 330, { size: 30, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: a2 });
        const pl = M.p(t, tTou - 0.2, 0.5, M.e.outBack);
        M.icon(ctx, "lock-keyhole", M.W / 2, 450, 110 * (0.7 + 0.3 * pl), { col: M.COKE, a: pl });
        M.chars(ctx, "ON NE TOUCHE PAS", M.W / 2, 630, t, tTou, { size: 96, w: 900, ls: 6, al: "center", stagger: 0.03 });
        M.chars(ctx, "À LA RECETTE", M.W / 2, 740, t, tTou + 0.4, { size: 96, w: 900, ls: 6, al: "center", stagger: 0.03, col: M.COKE });
        M.txt(ctx, "elle va revenir…", M.W / 2, 840, { size: 30, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("Elle va revenir"), 0.5) });
      }
      COLD(ctx, t, 0.4);
    },
  });
})();
