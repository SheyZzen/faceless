// PARTIE 07 — FANTA : l'Allemagne en guerre, plus de sirop, Max Keith invente une boisson ; nuance historique.
/* global M */
(() => {
  const C = M.C, c = M.cues("07"), S = M.scene["07"];
  M.music("fanta", S.start - 0.4, M.scene["08"].start + 0.8, -1, 1.0, 1.5);
  const COLD = (ctx, t, a = 0.6) => M.look(ctx, "cold", t, a);

  // 7.1 — Coca-Cola en Allemagne ; Max Keith ; échanges coupés ; plus de sirop ---------------------------------------------
  const tKei = c("Max Keith"), tCoup = c("sont coupés"), tSir = c("Et sans sirop"), tPas = c("Pas de Coca-Cola");
  M.sfx("drone_low", S.start, -12, { len: 10, fo: 2 });
  M.sfx("stamp_big", tCoup + 0.1, -6);
  M.sfx("impact", tPas + 0.2, -7);
  M.shot({
    t0: S.start - 0.05, tin: { type: "black", dur: 0.9 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { base: "#0d0e0f" });
      const cam = M.camPath(t, [[s.t0, M.cam(-30, 45, 2300)], [tCoup, M.cam(-30, 45, 2300)]], M.e.inOutSine);
      M.map(ctx, cam, { hl: { [M.ID.DE]: "#2f3338", [M.ID.US]: "#2a2a2a" }, land: "#18191b" });
      const [gx, gy] = M.proj(10.4, 51.2, cam), [ax, ay] = M.proj(...M.CITY.atlanta, cam);
      M.txt(ctx, "ALLEMAGNE", gx, gy - 30, { size: 28, w: 900, ls: 4, al: "center", a: M.p(t, S.start + 0.4, 0.5), shadow: 8 });
      M.txt(ctx, "depuis la fin des années 1920", gx, gy + 5, { size: 22, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, S.start + 0.8, 0.5), shadow: 8 });
      M.pin(ctx, ax, ay, t, S.start + 0.6, { label: "ATLANTA", size: 22, al: "right", dx: -16, col: M.COKE });
      const ar = M.p(t, c("les échanges") - 0.3, 0.8);
      const cut = M.p(t, tCoup, 0.3);
      M.route(ctx, cam, M.CITY.atlanta, [10.4, 51.2], ar, { col: cut > 0 ? C.dim : C.beige, w: 3, dash: [10, 8], bend: -0.2 });
      if (cut > 0) { const [mx, my] = M.proj(-38, 48, cam); M.icon(ctx, "x", mx, my, 90 * cut, { col: M.COKE, sw: 3 }); }
      M.card(ctx, 1200, 620, 560, 170, M.p(t, tKei - 0.2, 0.5), { fill: "rgba(18,19,20,.94)", accent: M.COKE });
      M.txt(ctx, "MAX KEITH", 1250, 700, { size: 50, w: 900, ls: 2, a: M.p(t, tKei - 0.2, 0.5) });
      M.txt(ctx, "dirige la filiale allemande", 1252, 750, { size: 26, w: 500, fam: "t", col: C.beige, a: M.p(t, tKei, 0.5) });
      const an = M.p(t, tSir - 0.1, 0.4);
      if (an > 0) {
        ctx.save(); ctx.fillStyle = `rgba(13,14,15,${0.9 * an})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "SANS SIROP…", M.W / 2, 440, { size: 70, w: 300, ls: 8, al: "center", col: C.beige, a: an });
        M.txt(ctx, "PAS DE COCA-COLA", M.W / 2, 580, { size: 100, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tPas, 0.3) });
      }
      M.chapter(ctx, t, S.start + 0.2, 6, "De l'autre côté du front");
      COLD(ctx, t);
    },
  });

  // 7.2 — Le problème : usines, employés, camions… rien à mettre dedans ; des restes -----------------------------------------
  const tPb = c("un problème très simple"), tVous = c("Qu'est-ce que vous faites");
  const has = [["factory", "DES USINES", c("des usines")], ["users", "DES EMPLOYÉS", c("des employés")], ["truck", "DES CAMIONS", c("des camions")]];
  const rest = [["droplet", "DU PETIT-LAIT", c("du petit lait")], ["leaf", "DE LA PULPE DE POMME", c("pulpe de pomme")], ["candy", "DU SUCRE DE BETTERAVE", c("sucre de betterave")]];
  rest.forEach((r) => M.sfx("pop", r[2], -10));
  M.sfx("sewing", tPb, -20, { len: 9, fo: 2 });
  M.shot({
    t0: c("Alors, Max Keith") - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0e0f", grid: true });
      M.txt(ctx, "IL A…", 150, 200, { size: 40, w: 900, ls: 4, a: M.p(t, c("Il a des usines"), 0.4) });
      M.facts(ctx, t, has, 150, 300, { size: 40, step: 100 });
      M.txt(ctx, "ET PLUS RIEN À METTRE DANS LES BOUTEILLES", 150, 640, { size: 34, w: 900, ls: 2, col: M.COKE, a: M.p(t, c("plus rien à mettre"), 0.5) });
      M.txt(ctx, "QU'EST-CE QUE VOUS FAITES À SA PLACE ?", 1160, 200, { size: 32, w: 700, ls: 2, col: C.beige, a: M.p(t, tVous, 0.5) * (1 - M.p(t, rest[0][2] - 0.8, 0.4)) });
      const ai = M.p(t, c("il invente une autre boisson") - 0.2, 0.5);
      M.txt(ctx, "IL INVENTE UNE AUTRE BOISSON", 1060, 200, { size: 40, w: 900, ls: 2, a: ai * M.p(t, rest[0][2] - 0.8, 0.4) });
      M.txt(ctx, "avec les restes de l'industrie alimentaire", 1062, 250, { size: 26, w: 500, fam: "t", col: C.beige, a: M.p(t, c("des restes"), 0.5) });
      M.facts(ctx, t, rest, 1060, 360, { size: 34, step: 100 });
      COLD(ctx, t, 0.45);
    },
  });

  // 7.3 — Début des années 1940 : il lui faut un nom ; Fantasie → FANTA ; 3 millions de caisses en 1943 -------------------------
  const tNom = c("Il lui faut un nom"), tFtz = c("leur Fantasie"), tFan = c("ça donne Fanta"), t3 = c("3 millions de caisses");
  M.sfx("typewriter", tFtz - 0.1, -9);
  M.sfx("impact_big", tFan + 0.4, -6);
  M.sfx("tick_roll", t3 - 0.2, -11);
  M.shot({
    t0: c("Au début des années 1940") - 0.3, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0f0d0c", glow: "rgba(220,120,40,0.12)" });
      M.txt(ctx, "DÉBUT DES ANNÉES 1940 · LA BOISSON SORT", M.W / 2, 200, { size: 30, w: 700, ls: 5, al: "center", col: C.beige, a: M.p(t, c("Au début des années 1940"), 0.5) });
      M.txt(ctx, "IL LUI FAUT UN NOM", M.W / 2, 300, { size: 44, w: 900, ls: 4, al: "center", a: M.p(t, tNom, 0.4) * (1 - M.p(t, tFtz - 0.3, 0.3)) });
      // FANTASIE → FANTA
      const af = M.p(t, tFtz - 0.1, 0.4), m = M.p(t, tFan - 0.1, 0.8, M.e.inOutCubic);
      if (af > 0) {
        M.txt(ctx, "« fantaisie », en allemand", M.W / 2, 330, { size: 28, w: 500, fam: "t", al: "center", col: C.grey, a: af });
        const o = { size: 170, w: 900, ls: 8 };
        const wF = M.measure(ctx, "FANTA", o), wS = M.measure(ctx, "SIE", o);
        const x0 = M.W / 2 - (wF + wS * (1 - m)) / 2;
        M.txt(ctx, "FANTA", x0, 560, { ...o, col: m > 0.5 ? "#E07A1F" : C.white, a: af });
        M.txt(ctx, "SIE", x0 + wF, 560, { ...o, col: C.dim, a: af * (1 - m) });
      }
      const a3 = M.p(t, t3 - 0.3, 0.5);
      if (a3 > 0) {
        M.txt(ctx, "≈ 3", M.W / 2 - 30, 790, { size: 110, w: 900, al: "right", a: a3 });
        M.txt(ctx, "MILLIONS DE CAISSES · 1943", M.W / 2, 770, { size: 42, w: 900, ls: 2, a: a3 });
        M.txt(ctx, "selon plusieurs sources", M.W / 2 + 2, 815, { size: 26, w: 500, fam: "t", col: C.grey, a: a3 });
      }
    },
  });

  // 7.4 — Être précis : non, pas inventé par les nazis ; jamais adhéré ; mais sous le régime ; le système a survécu -----------------
  const tPre = c("il faut être précis"), tNon = c("n'a pas été inventé"), tEnq = c("Une enquête commandée"), tMais = c("Mais il a fait tourner"), tSurv = c("a survécu à la guerre"), tDeux = c("des deux côtés du front");
  M.sfx("whoosh_soft", tPre - 0.4, -10);
  M.sfx("stamp", tNon + 0.3, -8);
  M.sfx("impact", tDeux + 0.4, -8);
  M.shot({
    t0: c("Alors, il faut être précis") - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0e0f", grid: true });
      M.txt(ctx, "SOYONS PRÉCIS", 150, 180, { size: 46, w: 900, ls: 4, a: M.p(t, tPre, 0.5) });
      M.txt(ctx, "une histoire souvent déformée", 152, 225, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("souvent déformée"), 0.5) });
      const rows = [
        ["x", "FANTA N'A PAS ÉTÉ INVENTÉ PAR LES NAZIS", tNon, C.white],
        ["file-text", "ENQUÊTE D'APRÈS-GUERRE : KEITH N'A JAMAIS ADHÉRÉ AU PARTI", tEnq, C.white],
        ["shield-alert", "MAIS IL A FAIT TOURNER L'ENTREPRISE SOUS LE RÉGIME NAZI", tMais, M.COKE],
        ["factory", "LA BOISSON EST BIEN NÉE DANS L'ALLEMAGNE EN GUERRE", c("la boisson est bien"), C.white],
      ];
      rows.forEach(([ic, s, tm, col], i) => {
        const a = M.p(t, tm - 0.1, 0.5), y = 340 + i * 110;
        M.icon(ctx, ic, 190, y - 12, 44, { col: col === M.COKE ? M.COKE : C.beige, a });
        M.txt(ctx, s, 240, y, { size: 32, w: 800, ls: 1, col, a });
      });
      const as = M.p(t, tSurv - 0.4, 0.5);
      if (as > 0) {
        ctx.save(); ctx.fillStyle = `rgba(13,14,15,${0.97 * as})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "LE SYSTÈME COCA-COLA A SURVÉCU À LA GUERRE", M.W / 2, 380, { size: 44, w: 900, ls: 2, al: "center", a: as });
        M.txt(ctx, "LE JEU A DES USINES", M.W / 2, 540, { size: 70, w: 900, ls: 4, al: "center", a: M.p(t, c("Le jeu a des usines"), 0.4) });
        M.txt(ctx, "DES DEUX CÔTÉS DU FRONT", M.W / 2, 640, { size: 70, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tDeux, 0.4) });
        M.txt(ctx, "il a juste changé de bouteille le temps que ça passe", M.W / 2, 730, { size: 30, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("changé de bouteille"), 0.5) });
      }
      COLD(ctx, t, 0.4);
    },
  });
})();
