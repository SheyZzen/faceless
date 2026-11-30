// PARTIE 04 — ASA CANDLER : le nom vaut plus que le liquide ; le dollar de 1899 ; le système des embouteilleurs ; règle n°1.
/* global M */
(() => {
  const C = M.C, c = M.cues("04"), S = M.scene["04"];
  const tUn = c("Règle numéro 1");
  M.music("candler", S.start - 0.5, tUn - 0.6, 0, 1.2, 0.4);             // coupure dramatique juste avant le déblocage
  M.sfx("achievement", tUn - 0.05, -2);
  M.sfx("impact_big", tUn - 0.05, -9);

  // 4.1 — Joueur 2 : Asa Candler ; ~2 300 $ ; la valeur, c'est le nom -------------------------------------------------
  const t23 = c("2 300 dollars"), tVal = c("Ce qui a de la valeur");
  M.sfx("coin", t23 + 0.3, -7);
  M.shot({
    t0: S.start - 0.05, tin: { type: "push", dir: "left", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.player(ctx, t, S.start + 0.2, 2, "ASA CANDLER", "homme d'affaires d'Atlanta", 160, 200);
      M.big(ctx, t, t23 - 0.3, "≈ 2 300 $", { x: 1400, y: 360, size: 120, kicker: "VERS 1891 · TOUS LES DROITS", al: "center" });
      const av = M.p(t, tVal - 0.1, 0.5);
      if (av > 0) {
        M.txt(ctx, "CE QUI A DE LA VALEUR", M.W / 2, 610, { size: 30, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: av });
        M.txt(ctx, "LE LIQUIDE", 640, 760, { size: 80, w: 900, al: "center", col: C.dim, a: M.p(t, c("ce n'est pas le liquide"), 0.4) });
        M.line(ctx, 420, 735, 860, 735, M.p(t, c("ce n'est pas le liquide") + 0.5, 0.3, M.e.outExpo), { col: M.COKE, w: 8 });
        M.txt(ctx, "LE NOM", 1300, 760, { size: 110, w: 900, al: "center", col: M.COKE, a: M.p(t, c("c'est le nom"), 0.4, M.e.outBack) });
      }
      M.chapter(ctx, t, S.start + 0.3, 3, "Le deuxième joueur");
    },
  });

  // 4.2 — Le logo partout : bons gratuits, horloges, calendriers, éventails ------------------------------------------------
  const tBon = c("il distribue des bons"), tPart = c("le logo partout");
  const objs = [["clock", "HORLOGES", c("des horloges")], ["calendar", "CALENDRIERS", c("des calendriers")], ["sparkles", "ÉVENTAILS", c("des éventails")]];
  objs.forEach((o) => M.sfx("pop", o[2], -10));
  M.sfx("whoosh_soft", tBon - 0.4, -10);
  M.shot({
    t0: c("Alors, il distribue") - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      // bons « verre gratuit » qui pleuvent
      const ab = M.p(t, tBon, 0.4), r = M.rng(5);
      for (let k = 0; k < 16; k++) {
        const x = 120 + r() * 640, y0 = -100 - r() * 400, sp = 160 + r() * 120;
        const y = Math.min(y0 + (t - tBon) * sp, 560 + r() * 280), rot = (r() - 0.5) * 0.6;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= ab;
        M.rrect(ctx, -110, -40, 220, 80, 6, { fill: "#e9dcc2", stroke: M.COKE, w: 3, dash: [6, 4] });
        M.txt(ctx, "1 VERRE GRATUIT", 0, 10, { size: 22, w: 900, al: "center", col: M.COKE });
        ctx.restore();
      }
      M.txt(ctx, "DES BONS POUR DES VERRES GRATUITS", 450, 180, { size: 34, w: 900, ls: 2, al: "center", a: ab });
      M.txt(ctx, "LE LOGO PARTOUT", 1380, 180, { size: 44, w: 900, ls: 3, al: "center", a: M.p(t, tPart, 0.5) });
      objs.forEach(([ic, lab, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), y = 330 + i * 170;
        M.icon(ctx, ic, 1180, y, 90, { col: C.white, a });
        M.txt(ctx, lab, 1260, y + 14, { size: 40, w: 900, ls: 2, a });
        M.txt(ctx, "COLA", 1640, y + 14, { size: 28, w: 900, col: M.COKE, a: a * 0.9 });
      });
      M.txt(ctx, "FAIRE GOÛTER, PUIS FAIRE VOIR. ENCORE ET ENCORE.", M.W / 2, 860, { size: 32, w: 800, ls: 2, al: "center", col: C.beige, a: M.p(t, c("faire goûter"), 0.5) });
    },
  });

  // 4.3 — 21 juillet 1899 : deux avocats de Chattanooga ; les droits pour un dollar --------------------------------------
  const tDate = c("21 juillet 1899"), tAv = c("Deux avocats"), tDol = c("pour un dollar"), tSeul = c("Un seul dollar"), tRec = c("jamais allé le réclamer");
  M.sfx("typewriter", tDate, -9);
  M.sfx("impact", tDol + 0.4, -6);
  M.sfx("coin", tSeul + 0.2, -5);
  M.shot({
    t0: c("Et puis arrive") - 0.3, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const am = M.env(t, s.t0, tDol - 0.4, 0.5, 0.5);
      if (am > 0) {
        const cam = M.camPath(t, [[s.t0, M.cam(-95, 38, 4200)], [tAv + 0.6, M.cam(-85.3, 35.2, 30000)]]);
        ctx.save(); ctx.globalAlpha *= am;
        M.map(ctx, cam, { hl: { [M.ID.US]: "#2a2a2a" } });
        const [x, y] = M.proj(...M.CITY.chattanooga, cam);
        M.pin(ctx, x, y, t, tAv, { label: "CHATTANOOGA", sub: "Tennessee · deux avocats", size: 34 });
        ctx.restore();
        M.big(ctx, t, tDate, "21 JUILLET 1899", { x: 150, y: 220, size: 70, al: "left", stagger: 0.03 });
        M.txt(ctx, "ILS VEULENT METTRE COCA-COLA EN BOUTEILLE", 150, 290, { size: 28, w: 700, ls: 2, col: C.beige, a: M.p(t, c("en bouteille"), 0.5) * am, shadow: 8 });
        M.txt(ctx, "CANDLER, LUI, CROIT À LA FONTAINE", 150, 340, { size: 28, w: 700, ls: 2, col: C.grey, a: M.p(t, c("Son truc, c'est la fontaine"), 0.5) * am, shadow: 8 });
      }
      const ad = M.p(t, tDol - 0.3, 0.5);
      if (ad > 0) {
        M.txt(ctx, "LES DROITS D'EMBOUTEILLAGE · PRESQUE TOUS LES ÉTATS-UNIS", M.W / 2, 300, { size: 30, w: 700, ls: 3, al: "center", col: C.beige, a: ad });
        const sc = 0.7 + 0.3 * M.p(t, tDol, 0.5, M.e.outBack);
        ctx.save(); ctx.translate(M.W / 2, 560); ctx.scale(sc, sc);
        M.txt(ctx, "1 $", 0, 90, { size: 300, w: 900, al: "center", col: M.COKE, a: ad });
        ctx.restore();
        M.txt(ctx, "UN SEUL DOLLAR", M.W / 2, 760, { size: 50, w: 900, ls: 6, al: "center", a: M.p(t, tSeul, 0.4) });
        M.txt(ctx, "et, selon certains récits, jamais réclamé", M.W / 2, 830, { size: 30, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, tRec - 0.5, 0.5) });
      }
    },
  });

  // 4.4 — Une bêtise ? Non : la règle la plus importante. Le système des embouteilleurs -------------------------------------
  const tBet = c("énorme bêtise"), tReg = c("la règle la plus importante"), tSir = c("du sirop concentré"), tEmb = c("les embouteilleurs");
  const risk = [["factory", "LES USINES", c("les usines")], ["truck", "LES CAMIONS", c("les camions")], ["cup-soda", "LES BOUTEILLES", c("les bouteilles", { after: tEmb })],
    ["users", "ILS EMBAUCHENT", c("qui embauchent")], ["shield-alert", "ILS PRENNENT LES RISQUES", c("qui prennent les")]];
  M.sfx("boo", tBet - 0.1, -14);
  M.sfx("impact", tReg + 0.2, -7);
  risk.forEach((r) => M.sfx("pop", r[2], -12));
  M.shot({
    t0: c("à sa place, vous auriez") - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = M.env(t, c("à sa place"), c("Coca-Cola arrête de vendre") + 0.1, 0.4, 0.4);
      M.txt(ctx, "VOUS AURIEZ FAIT QUOI ?", M.W / 2, 360, { size: 50, w: 900, ls: 3, al: "center", a: a1 * (1 - M.p(t, tBet - 0.2, 0.3)) });
      M.txt(ctx, "UNE ÉNORME BÊTISE ?", M.W / 2, 500, { size: 80, w: 900, ls: 3, al: "center", col: C.dim, a: a1 * M.p(t, tBet - 0.3, 0.4) * (1 - M.p(t, tReg - 0.2, 0.3)) });
      M.txt(ctx, "LA RÈGLE LA PLUS IMPORTANTE DU JEU", M.W / 2, 520, { size: 70, w: 900, ls: 3, al: "center", col: M.COKE, a: a1 * M.p(t, tReg - 0.1, 0.4) });
      const a2 = M.p(t, c("Coca-Cola arrête de vendre") - 0.2, 0.5);
      if (a2 > 0) {
        M.card(ctx, M.W / 2 - 360, 150, 720, 170, a2, { accent: M.COKE });
        M.txt(ctx, "COCA-COLA", M.W / 2, 225, { size: 54, w: 900, ls: 4, al: "center", col: M.COKE, a: a2 });
        M.txt(ctx, "vend du sirop concentré… et un nom", M.W / 2, 280, { size: 30, w: 500, fam: "t", al: "center", a: M.p(t, tSir, 0.5) });
        M.txt(ctx, "LES EMBOUTEILLEURS", M.W / 2, 450, { size: 40, w: 900, ls: 4, al: "center", a: M.p(t, tEmb - 0.1, 0.5) });
        M.curve(ctx, [M.W / 2, 330], [M.W / 2, 400], 0, M.p(t, tEmb - 0.1, 0.4), { col: C.beige, w: 3, arrow: true });
        risk.forEach(([ic, lab, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 260 + i * 350;
          M.circle(ctx, x, 600, 70 * a, { fill: "#1d1d1d", stroke: i === 4 ? M.COKE : C.grey, w: 2 });
          M.icon(ctx, ic, x, 600, 64, { col: C.white, a });
          M.txt(ctx, lab, x, 720, { size: 24, w: 800, ls: 1, al: "center", a });
        });
        M.txt(ctx, "COCA-COLA, ELLE, GARDE LA MARQUE", M.W / 2, 840, { size: 38, w: 900, ls: 3, al: "center", col: M.COKE, a: M.p(t, c("garde la marque"), 0.5) });
      }
    },
  });

  // 4.5 — Le gâteau ; ≈ 85 % de concentré ; fabrique très peu de Coca-Cola -----------------------------------------------------
  const tGat = c("une recette de gâteau"), t85 = c("85 %"), tPeu = c("fabrique très peu");
  M.sfx("whoosh_soft", tGat - 0.4, -10);
  M.sfx("tick_roll", t85 - 0.2, -11);
  M.sfx("impact_soft", t85 + 1.0, -7);
  M.shot({
    t0: c("C'est un peu comme si") - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a1 = M.env(t, tGat - 0.2, t85 - 0.6, 0.4, 0.5);
      M.icon(ctx, "scroll-text", 420, 470, 160, { col: M.COKE, a: a1 });
      M.txt(ctx, "UNE RECETTE", 420, 640, { size: 40, w: 900, ls: 3, al: "center", a: a1 });
      M.curve(ctx, [560, 470], [820, 470], 0, M.p(t, c("des milliers de pâtissiers"), 0.6) * a1, { col: C.beige, w: 3, arrow: true, a: a1 });
      const np = Math.floor(M.p(t, c("des milliers de pâtissiers"), 1.4) * 60);
      for (let k = 0; k < np; k++) M.icon(ctx, "user-round", 900 + (k % 12) * 75, 290 + Math.floor(k / 12) * 85, 52, { col: C.grey, a: a1 });
      M.txt(ctx, "DES MILLIERS DE PÂTISSIERS", 1310, 760, { size: 34, w: 900, ls: 2, al: "center", a: a1 * M.p(t, c("des milliers de pâtissiers"), 0.5) });
      M.txt(ctx, "qui vous paient pour cuisiner sous votre nom", 1310, 810, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, c("vous payaient"), 0.5) });
      const a2 = M.p(t, t85 - 0.5, 0.5);
      if (a2 > 0) {
        const p = M.p(t, t85 - 0.2, 1.2, M.e.outQuart);
        M.circle(ctx, 620, 480, 210, { stroke: C.anth, w: 46, a: a2 });
        M.ring(ctx, 620, 480, 210, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.85, p, { col: M.COKE, w: 46, a: a2 });
        M.counter(ctx, 0, 85, p, 620, 520, { size: 120, w: 900, al: "center", suf: " %", pre: "≈ ", a: a2 });
        M.txt(ctx, "DES VOLUMES DU GROUPE :", 1000, 420, { size: 34, w: 700, ls: 2, col: C.beige, a: a2 });
        M.txt(ctx, "DU CONCENTRÉ", 1000, 500, { size: 70, w: 900, ls: 2, a: a2 });
        M.txt(ctx, "(2025, environ)", 1000, 550, { size: 26, w: 500, fam: "t", col: C.grey, a: a2 });
        M.txt(ctx, "COCA-COLA FABRIQUE TRÈS PEU DE COCA-COLA", M.W / 2, 840, { size: 36, w: 900, ls: 2, al: "center", col: M.COKE, a: M.p(t, tPeu, 0.5) });
      }
    },
  });

  // 4.6 — 1919 : 25 millions $ ; 30 ans plus tôt 2 300 $ ; règle n°1 débloquée ---------------------------------------------------
  const t19 = c("En 1919"), t25 = c("25 millions"), t30 = c("Trente ans plus tôt");
  M.sfx("whoosh_soft", t19 - 0.6, -10);
  M.sfx("coins_rain", t25 + 0.2, -10);
  M.shot({
    t0: c("Candler, lui, finit") - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "CANDLER FINIT PAR VENDRE", 150, 170, { size: 40, w: 900, ls: 3, a: M.p(t, c("finit par vendre"), 0.5) });
      M.txt(ctx, "1919 · ERNEST WOODRUFF, BANQUIER D'ATLANTA", 152, 220, { size: 28, w: 600, fam: "t", col: C.beige, a: M.p(t, c("Ernest Woodruff"), 0.5) });
      const X0 = 300, base = 820;
      const h25 = 520 * M.p(t, t25, 1.2, M.e.outCubic), h23 = Math.max(2, 520 * 2300 / 25000000) * M.p(t, t30, 0.5);
      M.rrect(ctx, X0, base - 4, 260, Math.max(4, h23), 2, { fill: C.beige, a: M.p(t, t30, 0.4) });
      M.txt(ctx, "2 300 $", X0 + 130, base + 50, { size: 40, w: 900, al: "center", col: C.beige, a: M.p(t, t30, 0.4) });
      M.txt(ctx, "vers 1891", X0 + 130, base - 30, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, t30, 0.4) });
      M.rrect(ctx, 1200, base - h25, 300, h25, 4, { fill: M.COKE });
      M.counter(ctx, 0, 25, M.p(t, t25, 1.2, M.e.outQuart), 1350, base - h25 - 30, { size: 70, w: 900, al: "center", suf: " M$", a: M.p(t, t25, 0.3) });
      M.txt(ctx, "1919", 1350, base + 50, { size: 40, w: 900, al: "center", a: M.p(t, t19, 0.4) });
      M.unlock(ctx, t, tUn - 0.05, 1, "VENDRE LE NOM, PAS LE LIQUIDE");
      M.hud(ctx, t, { score: "≈ 2 300 $ → 25 M$", rules: t > tUn ? 1 : 0, hot: 0, t0: tUn - 1 });
    },
  });
})();
