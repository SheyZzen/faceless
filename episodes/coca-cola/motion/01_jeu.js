// PARTIE 01 — LE JEU : Atlanta 1886, 9 verres/jour → 2,2 milliards ; une canette = de l'eau sucrée ; les règles du jeu.
/* global M */
(() => {
  const C = M.C, c = M.cues("01"), S = M.scene["01"];
  Object.assign(M.CITY, { atlanta: [-84.39, 33.75], chattanooga: [-85.31, 35.05], maywood: [-74.06, 40.9], dallas: [-96.8, 32.78],
    rome: [12.5, 41.9], terrehaute: [-87.41, 39.47], essen: [7.01, 51.45], kerala: [76.83, 10.74], sydney: [151.21, -33.87] });
  Object.assign(M.ID, { RU: "643", AU: "036", UA: "804" });
  const tEnd = c("histoire de recette", { end: true });
  M.music("jeu", 0, M.scene["02"].start + 4.6, -1, 0.4, 1.5);

  // 1.1 — Bienvenue : niveau 1, Atlanta 1886, score 9 verres/jour --------------------------------------------
  const tB = c("Bienvenue"), tObj = c("Votre objectif"), t9 = c("Neuf verres par jour"), t9b = c("Neuf verres par jour", { occ: 1 });
  M.sfx("level_start", tB - 0.1, -6);
  M.sfx("coin", t9 + 0.2, -6);
  M.sfx("coin", t9b + 0.2, -8);
  const kit = [["cooking-pot", "UNE MARMITE", c("marmite")], ["droplets", "UN SIROP SUCRÉ", c("sirop sucré")], ["glass-water", "UNE FONTAINE D'EAU GAZEUSE", c("fontaine d'eau gazeuse")]];
  kit.forEach((k) => M.sfx("pop", k[2], -10));
  M.shot({
    t0: 0,
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 8, glow: "rgba(179,36,31,0.12)" });
      M.chars(ctx, "BIENVENUE", 150, 230, t, tB, { size: 110, w: 900, ls: 12, stagger: 0.05 });
      M.txt(ctx, "NIVEAU 1", 155, 300, { size: 28, w: 700, fam: "t", ls: 8, col: M.COKE, a: M.p(t, c("Vous êtes pharmacien"), 0.5) });
      M.txt(ctx, "PHARMACIEN · ATLANTA · 1886", 320, 300, { size: 28, w: 600, fam: "t", ls: 6, col: C.beige, a: M.p(t, c("Nous sommes en 1886"), 0.5) });
      M.facts(ctx, t, kit, 150, 430, { size: 36, step: 88 });
      const ao = M.env(t, tObj - 0.1, t9 - 0.2, 0.4, 0.4);
      M.txt(ctx, "OBJECTIF : VENDRE DES VERRES", M.W / 2 + 160, 780, { size: 40, w: 900, ls: 3, al: "center", col: C.white, a: ao });
      // score
      const as = M.p(t, t9 - 0.3, 0.5, M.e.outBack);
      if (as > 0) {
        ctx.save(); ctx.fillStyle = `rgba(16,16,16,${0.7 * as})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "SCORE ACTUEL", M.W / 2, 400, { size: 30, w: 700, fam: "t", ls: 10, al: "center", col: C.beige, a: as });
        M.txt(ctx, "9", M.W / 2, 640, { size: 300 * (0.8 + 0.2 * as), w: 900, al: "center", col: M.COKE, a: as });
        M.txt(ctx, "VERRES PAR JOUR", M.W / 2, 730, { size: 44, w: 300, ls: 12, al: "center", a: as });
        M.txt(ctx, "la première année", M.W / 2, 790, { size: 30, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("la première année"), 0.5) });
      }
      M.hud(ctx, t, { score: as > 0 ? "9 / JOUR" : "0", t0: c("Votre score") - 0.2 });
    },
  });

  // 1.2 — Une boisson parmi des centaines, une ville parmi des milliers -----------------------------------------------
  const tUne = c("Une boisson parmi"), tVil = c("une ville parmi");
  M.shot({
    t0: tUne - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const z = 1 - 0.75 * M.p(t, tVil - 0.2, 2.2, M.e.inOutCubic);
      ctx.save(); ctx.translate(M.W / 2, 520); ctx.scale(z, z); ctx.translate(-M.W / 2, -520);
      const r = M.rng(4);
      for (let k = 0; k < 26 * 12; k++) {
        const col = k % 26, row = Math.floor(k / 26), x = 160 + col * 62, y = 180 + row * 62;
        const me = col === 13 && row === 5;
        M.icon(ctx, "cup-soda", x, y, 40, { col: me ? M.COKE : C.dim, a: M.p(t, tUne + r() * 0.8, 0.4) });
      }
      ctx.restore();
      if (z < 0.6) {
        const r2 = M.rng(8), a = M.p(t, tVil + 1, 0.6);
        for (let k = 0; k < 900; k++) M.circle(ctx, r2() * M.W, r2() * 900, 2.2, { fill: C.dim, a: a * 0.8 });
        M.glow(ctx, M.W / 2, 520, 60, "rgba(179,36,31,.8)", a);
      }
      M.txt(ctx, "UNE BOISSON PARMI DES CENTAINES", M.W / 2, 130, { size: 40, w: 900, ls: 3, al: "center", a: M.env(t, tUne, tVil + 0.2, 0.4, 0.3), shadow: 16 });
      M.txt(ctx, "UNE VILLE PARMI DES MILLIERS", M.W / 2, 130, { size: 40, w: 900, ls: 3, al: "center", a: M.p(t, tVil + 0.2, 0.4), shadow: 16 });
    },
  });

  // 1.3 — 140 ans plus tard : 2,2 milliards par jour, 200 pays ----------------------------------------------------------
  const t140 = c("140 ans plus tard"), t22 = c("2 milliards"), tPays = c("200 pays");
  M.sfx("whoosh_soft", t140 - 0.4, -8);
  M.sfx("tick_roll", t22 - 0.3, -10);
  M.sfx("impact_big", t22 + 1.6, -6);
  M.shot({
    t0: t140 - 0.3, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(-84.4, 33.7, 9000)], [t22 + 0.5, M.cam(10, 25, 2000)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.US]: "#3a1a18" } });
      const r = M.rng(12), sp = M.p(t, t22 - 0.3, 3.5, M.e.inOutSine);
      for (let k = 0; k < 700 * sp; k++) {
        const lon = -170 + r() * 340, lat = -45 + r() * 110;
        const [x, y] = M.proj(lon, lat, cam);
        M.circle(ctx, x, y, 2.2, { fill: M.COKE, a: 0.75 });
      }
      M.txt(ctx, "140 ANS PLUS TARD", M.W / 2, 170, { size: 30, w: 600, fam: "t", ls: 9, al: "center", col: C.beige, a: M.p(t, t140, 0.5), shadow: 10 });
      const p = M.p(t, t22 - 0.2, 1.8, M.e.outQuart);
      if (p > 0) {
        ctx.save(); ctx.fillStyle = `rgba(16,16,16,${0.55 * M.p(t, t22 - 0.2, 0.4)})`; ctx.fillRect(0, 380, M.W, 330); ctx.restore();
        M.counter(ctx, 9, 2200000000, p, M.W / 2, 600, { size: 150, w: 900, al: "center", col: p >= 1 ? C.white : C.beige, shadow: 20 });
        M.txt(ctx, "PORTIONS PAR JOUR (ENVIRON)", M.W / 2, 670, { size: 34, w: 700, ls: 6, al: "center", a: M.p(t, c("Par jour") - 0.1, 0.5) });
      }
      M.txt(ctx, "DANS PLUS DE 200 PAYS ET TERRITOIRES", M.W / 2, 800, { size: 34, w: 800, ls: 4, al: "center", col: M.COKE, a: M.p(t, tPays, 0.5), shadow: 14 });
      M.source(ctx, "Source : The Coca-Cola Company", M.p(t, t22, 0.6));
      M.hud(ctx, t, { score: p >= 1 ? "2,2 MD / JOUR" : "9 / JOUR" });
    },
  });

  // 1.4 — Dans une canette : eau, sucre (35 g ≈ 7 morceaux), caféine, acide, arômes, bulles -------------------------------
  const tPt = c("Et pourtant"), t35 = c("35 grammes"), t7 = c("sept morceaux"), tRap = c("Rappel");
  const ing = [["droplet", "DE L'EAU", c("de l'eau")], ["candy", "DU SUCRE · ENVIRON 35 G", c("du sucre"), true],
    ["zap", "UN PEU DE CAFÉINE", c("un peu de caféine")], ["test-tube", "UN PEU D'ACIDE", c("un peu d'acide")],
    ["sparkles", "DES ARÔMES", c("des arômes")], ["circle-help", "DES BULLES", c("des bulles")]];
  M.sfx("can_open", tPt + 0.2, -6);
  ing.forEach((k) => M.sfx("pop", k[2], -11));
  for (let i = 0; i < 7; i++) M.sfx("ui_click", t7 + i * 0.12, -12);
  M.sfx("stamp_big", tRap + 0.05, -5);
  M.shot({
    t0: tPt - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.12)" });
      const cs = 1.9 + 0.05 * Math.sin(t * 0.7);
      M.can(ctx, 470, 470, cs, { a: M.p(t, tPt, 0.6) });
      M.bubbles(ctx, t, 330, 200, 280, 540, { n: 30, a: M.p(t, c("des bulles"), 0.6) });
      M.txt(ctx, "33 CL", 470, 790, { size: 30, w: 800, ls: 6, al: "center", col: C.beige, a: M.p(t, c("33 centilitres"), 0.5) });
      M.facts(ctx, t, ing.map(([a, b, tt, r]) => [a, b, tt, r]), 860, 210, { size: 36, step: 92 });
      for (let i = 0; i < 7; i++) M.cube(ctx, 950 + i * 70, 820, 46, M.p(t, t7 + i * 0.12, 0.25, M.e.outBack));
      M.txt(ctx, "≈ 7 MORCEAUX DE SUCRE", 950, 900, { size: 26, w: 700, ls: 3, col: C.beige, a: M.p(t, t7 + 0.8, 0.5) });
      void t35;
      M.rappel(ctx, t, tRap);
    },
  });

  // 1.5 — De 9 verres à 2 milliards : un jeu avec très peu de règles -------------------------------------------------
  const tCom = c("Alors comment"), tJeu = c("joué à un jeu"), tReg = c("très peu de règles"), tExp = c("le score a explosé");
  M.sfx("whoosh_soft", tCom - 0.4, -9);
  M.sfx("impact", tExp + 0.4, -8);
  M.shot({
    t0: tCom - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 10 });
      const a1 = M.env(t, tCom, tJeu, 0.4, 0.4);
      M.txt(ctx, "9 VERRES", 520, 520, { size: 110, w: 900, al: "center", col: C.beige, a: a1 });
      M.curve(ctx, [760, 480], [1080, 480], -0.15, M.p(t, tCom + 0.4, 0.7), { col: M.COKE, w: 5, arrow: true, a: a1 });
      M.txt(ctx, "2 MILLIARDS", 1440, 520, { size: 110, w: 900, al: "center", a: a1 * M.p(t, c("deux milliards") - 0.1, 0.4) });
      M.txt(ctx, "?", 1820, 520, { size: 110, w: 900, al: "center", col: M.COKE, a: a1 * M.p(t, c("deux milliards") + 0.4, 0.4) });
      const a2 = M.p(t, tJeu, 0.5);
      if (a2 > 0) {
        M.icon(ctx, "gamepad-2", M.W / 2, 260, 120, { col: C.white, a: a2 });
        M.txt(ctx, "UN JEU AVEC TRÈS PEU DE RÈGLES", M.W / 2, 420, { size: 52, w: 900, ls: 3, al: "center", a: M.p(t, tReg - 0.3, 0.5) });
        for (let i = 0; i < 4; i++) {
          const ai = M.p(t, tReg + i * 0.15, 0.4, M.e.outBack), x = M.W / 2 - 390 + i * 260;
          M.rrect(ctx, x - 100, 500, 200, 150, 10, { fill: "#1c1c1c", stroke: "#3a3a3a", w: 2, a: ai });
          M.icon(ctx, "lock", x, 575, 64, { col: C.dim, a: ai });
          M.txt(ctx, `RÈGLE ${i + 1}`, x, 700, { size: 22, w: 700, fam: "t", ls: 4, al: "center", col: C.grey, a: ai });
        }
        const pe = M.p(t, tExp, 0.8, M.e.outExpo);
        M.txt(ctx, "À CHAQUE RÈGLE : LE SCORE EXPLOSE", M.W / 2, 820, { size: 36, w: 900, ls: 3, al: "center", col: M.COKE, a: pe });
      }
    },
  });

  // 1.6 — Ce qu'on va croiser + titre ------------------------------------------------------------------------------------
  const tCr = c("On va les débloquer");
  const teas = [["leaf", "DE LA COCAÏNE", c("de la cocaïne")], ["swords", "DES NAZIS", c("des nazis")], ["newspaper", "DES COMMUNISTES FRANÇAIS", c("des communistes")],
    ["gift", "UN PÈRE NOËL", c("un Père Noël")], ["megaphone", "UNE ÉMEUTE DE CONSOMMATEURS", c("une émeute")]];
  teas.forEach((k) => M.sfx("whoosh_fast", k[2] - 0.1, -12));
  M.shot({
    t0: tCr - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "EN CHEMIN, ON VA CROISER…", M.W / 2, 200, { size: 36, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, c("en chemin"), 0.5) });
      teas.forEach(([ic, lab, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 230 + i * 365, y = 470;
        M.rrect(ctx, x - 160, y - 160, 320, 330, 10, { fill: "#1a1a1a", stroke: i === 4 ? M.COKE : "#333", w: 2, a });
        M.icon(ctx, ic, x, y - 40, 110, { col: i === 4 ? M.COKE : C.white, a });
        const words = lab.split(" "), l1 = words.slice(0, 2).join(" "), l2 = words.slice(2).join(" ");
        M.txt(ctx, l1, x, y + 90, { size: 28, w: 900, ls: 1, al: "center", a });
        if (l2) M.txt(ctx, l2, x, y + 126, { size: 24, w: 700, ls: 1, al: "center", col: C.beige, a });
      });
    },
  });
  M.sfx("riser", tEnd - 2.2, -9);
  M.sfx("impact_big", tEnd + 0.15, -4);
  M.shot({
    t0: tEnd + 0.1, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.18)" });
      M.dust(ctx, t, { n: 60, a: 0.2 });
      M.bubbles(ctx, t, 0, 0, M.W, M.H, { n: 60, a: 0.35 });
      const s = 1 + 0.025 * M.p(t, tEnd, 5, M.e.lin);
      ctx.save(); ctx.translate(M.W / 2, M.H / 2); ctx.scale(s, s); ctx.translate(-M.W / 2, -M.H / 2);
      M.chars(ctx, "COMMENT COCA-COLA A RÉUSSI", M.W / 2, 430, t, tEnd + 0.2, { size: 86, w: 900, ls: 6, al: "center", stagger: 0.025 });
      M.chars(ctx, "À VENDRE DE L'EAU SUCRÉE", M.W / 2, 545, t, tEnd + 0.5, { size: 86, w: 900, ls: 6, al: "center", stagger: 0.025, col: M.COKE });
      M.chars(ctx, "AU MONDE ENTIER", M.W / 2, 640, t, tEnd + 0.8, { size: 56, w: 300, ls: 18, al: "center", stagger: 0.03, col: C.beige });
      ctx.restore();
    },
  });
  M.subOff(tEnd + 0.1, tEnd + 4.0);
})();
