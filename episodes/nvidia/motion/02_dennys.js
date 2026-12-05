// PARTIE 02 — UNE TABLE CHEZ DENNY'S : 1993, trois ingénieurs, l'idée (mondes en 3D), 5 avril 1993, « invidia »,
// née pour les jeux vidéo, a failli ne pas survivre.
/* global M */
(() => {
  const C = M.C, c = M.cues("02"), S = M.scene["02"], G = M.GREEN;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3.6, "PIÈCE N°1");

  // 2.1 — Pièce n°1 : un restaurant (pas une salle de conseil, pas un garage) ---------------------------------------------
  const tSal = c("pas une salle de conseil"), tGar = c("pas un garage"), tDen = c("un Denny's"), tSJ = c("à San José");
  M.sfx("stamp_big", S.start + 0.6, -6);
  M.sfx("strike", tSal + 0.3, -10); M.sfx("strike", tGar + 0.3, -10);
  M.sfx("diner", tDen - 0.2, -16, { len: 16, fo: 2 });
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.piece(ctx, t, S.start + 0.1, 1, "Un restaurant", { hold: 2.6 });
      const a = M.p(t, tSal - 0.2, 0.4);
      if (a > 0) {
        [["building-2", "UNE SALLE DE CONSEIL", tSal, 560], ["house", "UN GARAGE MYTHIQUE", tGar, 1360]].forEach(([ic, l, tm, x]) => {
          const ai = M.p(t, tm - 0.15, 0.35);
          M.icon(ctx, ic, x, 360, 120, { col: C.grey, a: ai });
          M.txt(ctx, l, x, 500, { size: 34, w: 800, ls: 3, al: "center", col: C.grey, a: ai });
          M.line(ctx, x - 190, 300, x + 190, 520, M.p(t, tm + 0.3, 0.25), { col: M.ACCENT, w: 8 });
        });
        const ad = M.p(t, tDen - 0.1, 0.5, M.e.outBack);
        M.icon(ctx, "coffee", M.W / 2 - 300, 720, 90, { col: C.beige, a: ad });
        M.txt(ctx, "UN DENNY'S", M.W / 2 - 220, 745, { size: 80, w: 900, ls: 3, col: C.white, a: ad });
        M.txt(ctx, "chaîne de restaurants bon marché · San José, Californie", M.W / 2 - 215, 800, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tSJ - 0.6, 0.5) });
      }
    },
  });

  // 2.2 — 1993 : une table, des cafés, trois ingénieurs ; Jensen Huang, 30 ans ; plongeur chez Denny's ado -------------------
  const t93 = c("Nous sommes en 1993"), tTab = c("à une table devant des cafés"), tCM = c("Chris Malachowsky"), tCP = c("Curtis Priem"), tJH = c("un homme de 30 ans"), tPlo = c("Il faisait la plonge");
  M.sfx("whoosh_soft", t93 - 0.4, -10);
  M.sfx("pop", tCM, -11); M.sfx("pop", tCP, -11); M.sfx("pop", tJH + 0.6, -9);
  M.sfx("pop", tPlo, -11);
  M.shot({
    t0: t93 - 0.3, tin: { type: "push", dir: "left", dur: 0.55 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(200,150,90,0.12)" });
      tag(ctx, t);
      M.big(ctx, t, t93, "1993", { x: 150, y: 300, size: 140, al: "left", stagger: 0.06 });
      // table vue de dessus : 3 tasses
      const at = M.p(t, tTab - 0.2, 0.6);
      ctx.save(); ctx.globalAlpha *= at;
      M.rrect(ctx, 220, 420, 560, 320, 30, { fill: "#2a2119", stroke: "#4a3a2a", w: 3 });
      [[340, 500], [660, 500], [500, 660]].forEach(([x, y]) => { M.circle(ctx, x, y, 44, { fill: "#e9e2d2" }); M.circle(ctx, x, y, 32, { fill: "#3b2616" }); });
      ctx.restore();
      M.txt(ctx, "TROIS INGÉNIEURS, DES CAFÉS", 500, 800, { size: 30, w: 800, ls: 3, al: "center", col: C.beige, a: at });
      const ppl = [["CHRIS MALACHOWSKY", "ingénieur", tCM], ["CURTIS PRIEM", "ingénieur", tCP], ["JENSEN HUANG", "30 ans", tJH]];
      ppl.forEach(([n, r, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.45, M.e.outBack), y = 330 + i * 150;
        M.circle(ctx, 1030, y - 14, 44, { fill: i === 2 ? "#22301a" : "#232323", stroke: i === 2 ? G : "#3a3835", w: 2, a });
        M.icon(ctx, "user-round", 1030, y - 14, 50, { col: i === 2 ? G : C.beige, a });
        M.txt(ctx, n, 1100, y, { size: 44, w: 900, ls: 2, a });
        M.txt(ctx, r, 1102, y + 40, { size: 26, w: 500, fam: "t", col: C.beige, a });
      });
      const ap = M.p(t, tPlo - 0.6, 0.5);
      M.txt(ctx, "ADOLESCENT, IL Y FAISAIT LA PLONGE", 1100, 790, { size: 30, w: 800, ls: 2, col: G, a: ap });
      M.icon(ctx, "utensils", 1060, 780, 36, { col: G, a: ap });
    },
  });

  // 2.3 — L'idée : des mondes en 3D ; le processeur ne suffira pas ; une puce spécialisée ---------------------------------------
  const tId = c("une simple idée"), t3D = c("en trois dimensions"), tJV = c("les jeux vidéo"), tSim = c("la simulation"), tGra = c("le graphisme"), tProc = c("le processeur classique"), tSpe = c("une puce spécialisée");
  M.sfx("whoosh_soft", tId - 0.4, -10);
  [tJV, tSim, tGra].forEach((tm) => M.sfx("pop", tm, -12));
  M.sfx("electric_zap", tSpe + 0.2, -8);
  M.shot({
    t0: tId - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "L'IDÉE", 150, 200, { size: 30, w: 800, ls: 10, col: C.beige, a: M.p(t, tId, 0.4) });
      // cube 3D filaire qui tourne
      const ac = M.p(t, t3D - 0.4, 0.6), an = t * 0.6;
      if (ac > 0) {
        const V = [];
        for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
          const X = x * Math.cos(an) - z * Math.sin(an), Z = x * Math.sin(an) + z * Math.cos(an);
          const Y = y * Math.cos(0.5) - Z * Math.sin(0.5), ZZ = y * Math.sin(0.5) + Z * Math.cos(0.5);
          const f = 1 / (3.2 + ZZ); V.push([560 + X * 420 * f, 470 + Y * 420 * f]);
        }
        const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
        E.forEach(([a, b]) => M.line(ctx, ...V[a], ...V[b], 1, { col: G, w: 3, a: ac }));
        M.txt(ctx, "DES MONDES EN 3D", 560, 720, { size: 40, w: 900, ls: 4, al: "center", a: ac });
      }
      M.facts(ctx, t, [["gamepad-2", "LES JEUX VIDÉO", tJV], ["plane", "LA SIMULATION", tSim], ["pencil", "LE GRAPHISME", tGra]], 1050, 330, { size: 36, step: 95 });
      const ap = M.p(t, tProc - 0.1, 0.4);
      M.txt(ctx, "LE PROCESSEUR CLASSIQUE NE SUFFIRA PAS", 1050, 680, { size: 28, w: 800, ls: 2, col: C.grey, a: ap });
      M.chip(ctx, 1180, 800, 0.38, { p: M.p(t, tSpe - 0.1, 0.5, M.e.outBack), glow: 0.5 });
      M.txt(ctx, "UNE PUCE SPÉCIALISÉE", 1270, 812, { size: 40, w: 900, ls: 2, col: G, a: M.p(t, tSpe, 0.4) });
    },
  });

  // 2.4 — 5 avril 1993 : l'entreprise ; « invidia », l'envie ; née pour les jeux vidéo ; failli ne pas survivre ------------------
  const t5 = c("Le 5 avril 1993"), tInv = c("d'après invidia"), tEnv = c("le mot latin"), tRet = c("Retenez bien"), tIA = c("n'est pas née pour l'intelligence"), tNee = c("elle est née pour les jeux"), tFail = c("a même failli");
  M.sfx("stamp_big", t5 + 0.3, -7);
  M.sfx("typewriter", tInv, -12);
  M.sfx("strike", tIA + 1.0, -9);
  M.sfx("heartbeat", tFail - 0.2, -10, { len: 3, fo: 1 });
  M.shot({
    t0: t5 - 0.3, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      tag(ctx, t);
      const a1 = M.env(t, t5 - 0.1, tRet - 0.2, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "5 AVRIL 1993", M.W / 2, 330, { size: 110, w: 900, ls: 6, al: "center", a: a1 });
        M.txt(ctx, "CRÉATION DE L'ENTREPRISE", M.W / 2, 400, { size: 32, w: 700, ls: 8, al: "center", col: C.beige, a: a1 });
        const ai = a1 * M.p(t, tInv - 0.1, 0.5);
        M.txt(ctx, "INVIDIA", M.W / 2, 600, { size: 120, w: 300, ls: 30, al: "center", col: G, a: ai });
        M.txt(ctx, "(latin) : l'envie", M.W / 2, 680, { size: 40, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, tEnv, 0.5) });
      }
      const a2 = M.p(t, tRet - 0.1, 0.4);
      if (a2 > 0) {
        M.txt(ctx, "POINT DE DÉPART", M.W / 2, 260, { size: 30, w: 800, ls: 10, al: "center", col: C.beige, a: a2 });
        const ai = M.p(t, tIA - 0.1, 0.4);
        M.icon(ctx, "brain", 640, 470, 120, { col: C.grey, a: ai });
        M.txt(ctx, "PAS POUR L'IA", 640, 620, { size: 46, w: 900, ls: 3, al: "center", col: C.grey, a: ai });
        M.line(ctx, 470, 400, 810, 640, M.p(t, tIA + 1.0, 0.25), { col: M.ACCENT, w: 9 });
        const aj = M.p(t, tNee - 0.1, 0.45, M.e.outBack);
        M.icon(ctx, "gamepad-2", 1280, 470, 130, { col: G, a: aj });
        M.txt(ctx, "POUR LES JEUX VIDÉO", 1280, 620, { size: 46, w: 900, ls: 3, al: "center", a: aj });
        M.txt(ctx, "… ET ELLE A FAILLI NE PAS SURVIVRE", M.W / 2, 790, { size: 44, w: 900, ls: 2, al: "center", col: M.C.redHi, a: M.p(t, tFail, 0.5) });
      }
    },
  });
})();
