// PARTIE 14 — SCORE FINAL : le coffre, 48 Md$, Berkshire, 9 verres → 2,2 milliards ; elle a vendu tout le reste ; fin.
/* global M */
(() => {
  const C = M.C, c = M.cues("14"), S = M.scene["14"];
  const tSco = c("score final"), tCroi = c("Je ne crois pas");
  M.music("final", S.start + 0.2, M.END + M.TAIL, 0, 1.4, 3.5);                        // épique → réflexif, jusqu'à l'écran de fin
  M.sfx("achievement", tSco - 0.05, -3);

  // 14.1 — Le coffre : 80 ans dans une banque d'Atlanta ; depuis 2011 au musée ; personne ne voit la recette ---------------------
  const t80 = c("plus de 80 ans"), t11 = c("Depuis 2011"), tVit = c("derrière une vitre"), tPer = c("Personne ne voit la recette");
  M.sfx("vault", t80 + 0.3, -7);
  M.sfx("ui_click", tVit, -10);
  M.sfx("impact", tPer + 0.3, -8);
  M.shot({
    t0: S.start - 0.05, tin: { type: "black", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.txt(ctx, "VOILÀ OÙ EN EST LA PARTIE", M.W / 2, 250, { size: 36, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, S.start + 0.2, 0.5) });
      // coffre-fort
      const av = M.p(t, c("La formule") - 0.2, 0.5);
      ctx.save(); ctx.globalAlpha *= av;
      M.rrect(ctx, 360, 300, 480, 480, 18, { fill: "#2a2a2a", stroke: "#555", w: 4 });
      M.rrect(ctx, 400, 340, 400, 400, 10, { fill: "#222", stroke: "#444", w: 2 });
      ctx.save(); ctx.translate(600, 540); ctx.rotate(M.p(t, t80, 1.5, M.e.inOutCubic) * Math.PI * 1.5);
      M.circle(ctx, 0, 0, 80, { stroke: C.beige, w: 6 }); for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 2); M.line(ctx, 0, 0, 0, -78, { col: C.beige, w: 6 }); }
      ctx.restore(); ctx.restore();
      M.txt(ctx, "LA FORMULE", 960, 420, { size: 40, w: 900, ls: 4, a: av });
      M.counter(ctx, 0, 80, M.p(t, t80 - 0.1, 1.0), 960, 560, { size: 130, w: 900, pre: "+ ", suf: " ANS", a: M.p(t, t80 - 0.1, 0.4) });
      M.txt(ctx, "dans le coffre d'une banque d'Atlanta", 962, 610, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("d'une banque"), 0.4) });
      const am = M.p(t, t11 - 0.1, 0.4);
      M.txt(ctx, "DEPUIS 2011 : EXPOSÉ AU MUSÉE DE LA MARQUE", 962, 700, { size: 30, w: 900, ls: 1, a: am });
      // la vitre
      const ag = M.p(t, tVit - 0.1, 0.5);
      if (ag > 0) { ctx.save(); ctx.globalAlpha *= ag * 0.25; ctx.fillStyle = "#9fc0d0"; ctx.fillRect(330, 270, 540, 540); ctx.restore(); M.rrect(ctx, 330, 270, 540, 540, 4, { stroke: "#9fc0d0", w: 3, a: ag }); }
      M.txt(ctx, "VOUS VOYEZ LE COFFRE.", 962, 790, { size: 34, w: 700, ls: 2, col: C.beige, a: M.p(t, c("voir le coffre") - 0.2, 0.4) });
      M.txt(ctx, "PERSONNE NE VOIT LA RECETTE.", 962, 850, { size: 40, w: 900, ls: 2, col: M.COKE, a: M.p(t, tPer, 0.4) });
      M.chapter(ctx, t, S.start + 0.2, 12, "Score final");
    },
  });

  // 14.2 — 2025 : près de 48 milliards de $ ; Berkshire Hathaway 1988, 1,3 Md$ ; > 800 M$ de dividendes par an -------------------
  const t25 = c("En 2025"), t48 = c("48 milliards"), tBer = c("Berkshire Hathaway"), t88 = c("en 1988"), t13 = c("1,3 milliard"), t800 = c("plus de 800 millions"), tDeux = c("les deux tiers");
  M.sfx("cash_register", t48 + 0.3, -9);
  M.sfx("stock_bell", tBer, -12);
  M.sfx("coins_rain", t800 + 0.2, -10);
  M.shot({
    t0: t25 - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = M.env(t, t25 - 0.2, tBer - 0.3, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "CHIFFRE D'AFFAIRES 2025", M.W / 2, 300, { size: 40, w: 700, ls: 6, al: "center", col: C.beige, a: a1 });
        M.counter(ctx, 0, 48, M.p(t, t48 - 0.4, 1.2, M.e.outQuart), M.W / 2, 560, { size: 260, w: 900, al: "center", pre: "≈ ", suf: " MD$", a: a1 * M.p(t, t48 - 0.4, 0.25) });
        M.txt(ctx, "Source : The Coca-Cola Company, résultats annuels 2025 (47,9 Md$)", M.W / 2, 650, { size: 22, w: 500, fam: "t", al: "center", col: C.grey, a: a1 });
      }
      const a2 = M.p(t, tBer - 0.3, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "BERKSHIRE HATHAWAY", 150, 220, { size: 56, w: 900, ls: 3, a: a2 });
        M.txt(ctx, "la société de Warren Buffett", 152, 270, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, c("Warren Buffett") - 0.2, 0.4) });
        // mise de départ vs dividende annuel
        const base = 820;
        const h1 = 380 * M.p(t, t13 - 0.2, 0.8, M.e.outCubic), h2 = 380 * (0.82 / 1.3) * M.p(t, t800 - 0.2, 0.8, M.e.outCubic);
        M.txt(ctx, "1988", 520, 380, { size: 30, w: 700, ls: 4, al: "center", col: C.beige, a: M.p(t, t88, 0.4) });
        M.rrect(ctx, 420, base - h1, 200, h1 + 1, 6, { fill: C.beige, a: M.p(t, t13 - 0.2, 0.3) });
        M.txt(ctx, "≈ 1,3 MD$", 520, base - h1 - 20, { size: 40, w: 900, al: "center", a: M.p(t, t13, 0.4) });
        M.txt(ctx, "MISE DE DÉPART", 520, base + 45, { size: 24, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, t13, 0.4) });
        M.rrect(ctx, 820, base - h2, 200, h2 + 1, 6, { fill: M.COKE, a: M.p(t, t800 - 0.2, 0.3) });
        M.txt(ctx, "> 800 M$", 920, base - h2 - 20, { size: 40, w: 900, al: "center", a: M.p(t, t800, 0.4) });
        M.txt(ctx, "DIVIDENDES / AN", 920, base + 45, { size: 24, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, t800, 0.4) });
        const ad = M.p(t, tDeux - 0.2, 0.5);
        M.txt(ctx, "≈ 2/3 DE LA MISE,", 1180, 560, { size: 64, w: 900, ls: 2, a: ad });
        M.txt(ctx, "TOUS LES ANS", 1180, 650, { size: 64, w: 900, ls: 2, col: M.COKE, a: M.p(t, c("tous les ans") - 0.1, 0.4) });
        M.txt(ctx, "Source : Berkshire Hathaway, lettre aux actionnaires", 1182, 700, { size: 22, w: 500, fam: "t", col: C.grey, a: ad });
      }
    },
  });

  // 14.3 — 9 verres par jour en 1886 → 2,2 milliards de portions par jour : SCORE FINAL --------------------------------------------
  const t9 = c("Neuf verres par jour"), t22 = c("2,2 milliards");
  M.sfx("riser", t9 - 0.6, -10);
  M.sfx("impact_big", tSco + 0.4, -4);
  M.shot({
    t0: t9 - 0.4, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.14)" });
      const a1 = M.p(t, t9 - 0.2, 0.4);
      M.txt(ctx, "1886", 460, 300, { size: 40, w: 700, ls: 6, al: "center", col: C.beige, a: a1 });
      M.txt(ctx, "9", 460, 520, { size: 220, w: 900, al: "center", a: a1 });
      M.txt(ctx, "VERRES PAR JOUR", 460, 590, { size: 34, w: 900, ls: 3, al: "center", a: a1 });
      M.curve(ctx, [720, 450], [1100, 450], -0.2, M.p(t, t22 - 0.6, 0.6), { col: M.COKE, w: 5, arrow: true });
      const a2 = M.p(t, t22 - 0.2, 0.4);
      M.txt(ctx, "AUJOURD'HUI", 1440, 300, { size: 40, w: 700, ls: 6, al: "center", col: C.beige, a: a2 });
      M.txt(ctx, "2,2 MD", 1440, 520, { size: 180, w: 900, al: "center", col: M.COKE, a: a2 });
      M.txt(ctx, "PORTIONS PAR JOUR", 1440, 590, { size: 34, w: 900, ls: 3, al: "center", a: a2 });
      const as = M.p(t, tSco - 0.1, 0.4, M.e.outBack);
      if (as > 0) {
        M.glow(ctx, M.W / 2, 760, 500, "rgba(179,36,31,.35)", as);
        M.rrect(ctx, M.W / 2 - 360, 690, 720, 130, 10, { fill: "rgba(16,16,16,.92)", stroke: M.COKE, w: 3, a: as });
        M.icon(ctx, "trophy", M.W / 2 - 280, 755, 60, { col: M.COKE, a: as });
        M.txt(ctx, "SCORE FINAL", M.W / 2 + 40, 780, { size: 72, w: 900, ls: 6, al: "center", a: as });
      }
      M.hud(ctx, t, { score: "2,2 MD / JOUR", rules: 4, hot: -1, t0: tSco });
    },
  });

  // 14.4 — Tout est vrai et documenté : le récap des niveaux ----------------------------------------------------------------------
  const tVrai = c("vrai et documenté");
  const rec = [["1 $ · 1899", c("Le dollar de 1899")], ["LA CABOSSE DE CACAO", c("la bouteille dessinée")], ["LES USINES SUIVENT L'ARMÉE", c("les usines qui suivent")],
    ["FANTA", c("Fanta")], ["LA COCA-COLONISATION", c("la Coca-colonisation")], ["79 JOURS DE NEW COKE", c("les 79 jours")]];
  rec.forEach((r) => M.sfx("pop", r[1], -10));
  M.shot({
    t0: c("Tout ce que vous venez") - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "TOUT EST VRAI ET DOCUMENTÉ", M.W / 2, 220, { size: 52, w: 900, ls: 4, al: "center", a: M.p(t, tVrai - 0.3, 0.5) });
      rec.forEach(([l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 360 + (i % 3) * 600, y = 400 + Math.floor(i / 3) * 230;
        M.rrect(ctx, x - 270, y - 80, 540, 170, 12, { fill: "#1a1a1a", stroke: "#333", w: 2, a });
        M.icon(ctx, "check", x - 220, y + 4, 40, { col: M.COKE, a });
        M.txt(ctx, l, x + 20, y + 16, { size: 30, w: 900, ls: 1, al: "center", a });
      });
    },
  });

  // 14.5 — A-t-elle vendu de l'eau sucrée ? Je ne crois pas. Elle a vendu tout le reste ------------------------------------------------
  const tQ = c("Alors, Coca-Cola a-t-elle"), tRes = c("Elle a vendu tout le reste"), tVen = c("l'eau sucrée est venue avec");
  const rest = [["UNE FORME QU'ON RECONNAÎT DANS LE NOIR", c("Une forme")], ["UNE COULEUR", c("une couleur")], ["UN PÈRE NOËL", c("un Père Noël")],
    ["LE GOÛT DE LA MAISON", c("le goût de la maison")], ["UNE CHANSON SUR UNE COLLINE", c("Une chanson")], ["VOTRE PRÉNOM", c("votre prénom")]];
  M.sfx("swell", tRes - 0.8, -9);
  M.shot({
    t0: tQ - 0.3, tin: { type: "black", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.08)" });
      const a0 = M.env(t, tQ, tRes - 0.3, 0.5, 0.4);
      M.words(ctx, "A-T-ELLE VRAIMENT VENDU DE L'EAU SUCRÉE AU MONDE ENTIER ?", 160, 460, t, tQ + 0.4, { size: 50, w: 900, stagger: 0.14, a: a0 });
      M.txt(ctx, "JE NE CROIS PAS.", 160, 580, { size: 60, w: 900, ls: 4, col: M.COKE, a: a0 * M.p(t, tCroi, 0.3) });
      const a1 = M.p(t, tRes - 0.2, 0.5);
      if (a1 > 0) {
        M.txt(ctx, "ELLE A VENDU", M.W / 2, 210, { size: 44, w: 300, ls: 6, al: "center", col: C.beige, a: a1 });
        M.txt(ctx, "TOUT LE RESTE", M.W / 2, 310, { size: 90, w: 900, ls: 6, al: "center", a: a1 });
        rest.forEach(([l, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4), x = M.W / 2, y = 420 + i * 62;
          M.txt(ctx, l, x, y, { size: 32, w: 800, ls: 1, al: "center", a: a * (1 - 0.5 * M.p(t, tVen - 0.3, 0.4)) });
        });
        M.txt(ctx, "… ET L'EAU SUCRÉE EST VENUE AVEC", M.W / 2, 850, { size: 44, w: 900, ls: 3, al: "center", col: M.COKE, a: M.p(t, tVen - 0.1, 0.4) });
      }
    },
  });

  // 14.6 — La prochaine fois… regardez-la comme si vous ne l'aviez jamais vue : de l'eau, du sucre, des bulles. Impossible. ----------
  const tPro = c("La prochaine fois"), tReg = c("Regardez-la comme si"), tEau = c("Juste de l'eau"), tSucre = c("du sucre et des bulles"), tImp = c("c'est impossible");
  M.sfx("can_open", tPro + 1.0, -8);
  M.sfx("fizz", tPro + 1.3, -12, { len: 3, fo: 1.5 });
  M.sfx("impact_soft", tImp + 0.4, -8);
  M.shot({
    t0: tPro - 0.3, tin: { type: "fade", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const strip = M.p(t, tReg, 1.4, M.e.inOutCubic);          // la canette perd sa couleur
      M.can(ctx, M.W / 2, 470, 1.4, { label: strip > 0.5 ? "" : "COLA", col: strip > 0.5 ? "#7a7a7a" : M.COKE, a: M.p(t, tPro, 0.5) * (1 - 0.6 * strip) });
      M.bubbles(ctx, t, M.W / 2 - 100, 220, 200, 260, { n: 26, a: 0.6 * M.p(t, tPro + 1.3, 0.6), seed: 6 });
      M.txt(ctx, "REGARDEZ-LA COMME SI VOUS NE L'AVIEZ JAMAIS VUE", M.W / 2, 200, { size: 38, w: 900, ls: 2, al: "center", a: M.p(t, tReg - 0.1, 0.5) * (1 - M.p(t, tEau - 0.2, 0.3)) });
      const ing = [["droplet", "DE L'EAU", tEau], ["candy", "DU SUCRE", tSucre], ["sparkles", "DES BULLES", tSucre + 0.5]];
      ing.forEach(([ic, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 560 + i * 400;
        M.icon(ctx, ic, x - 90, 770, 46, { col: C.beige, a });
        M.txt(ctx, l, x - 50, 786, { size: 44, w: 900, ls: 2, a });
      });
      const ai = M.p(t, tImp - 0.1, 0.5);
      if (ai > 0) {
        ctx.save(); ctx.fillStyle = `rgba(16,16,16,${0.88 * ai})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "VOUS ALLEZ VOIR…", M.W / 2, 440, { size: 44, w: 300, ls: 6, al: "center", col: C.beige, a: ai });
        M.chars(ctx, "C'EST IMPOSSIBLE.", M.W / 2, 580, t, tImp + 0.1, { size: 110, w: 900, ls: 6, al: "center", stagger: 0.04, col: M.COKE });
      }
    },
  });

  // 14.7 — Écran de fin ---------------------------------------------------------------------------------------------------------
  const tEnd = S.start + S.dur + 0.3;
  M.subOff(tEnd, M.END + M.TAIL);
  M.shot({
    t0: tEnd, tin: { type: "fade", dur: 1.0 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.10)" });
      M.can(ctx, M.W / 2, 400, 0.9, { a: M.p(t, tEnd + 0.3, 0.8) });
      M.txt(ctx, "ABONNEZ-VOUS", M.W / 2, 700, { size: 64, w: 900, ls: 8, al: "center", a: M.p(t, tEnd + 0.8, 0.6) });
      M.txt(ctx, "une nouvelle histoire de marque chaque semaine", M.W / 2, 770, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tEnd + 1.3, 0.6) });
    },
  });
})();
