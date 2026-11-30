// PARTIE 01 — ACCROCHE : nuit, pluie, le premier magasin ferme ; 1975 ; le paradoxe ; la question.
/* global M */
(() => {
  const C = M.C, c = M.cues("01"), S = M.scene["01"];
  const tTitle = c("aux autres", { end: true }) + 0.15;
  M.music("intro", 0, tTitle + 1.2, -1, 0.3, 1.2);
  M.sfx("rain", 0, -8, { len: c("Sauf que") + 0.8, fo: 0.8 });
  M.sfx("city_night", 0, -14, { len: c("Sauf que") + 0.8, fo: 0.8 });

  // 1.1 — Rue de nuit, la boutique ferme --------------------------------------------------
  const tShut = c("ferme définitivement") - 0.2;
  M.sfx("shutter", tShut, -4);
  M.shot({
    t0: 0,
    draw(ctx, t) {
      M.street(ctx, t, { mode: "night", shutter: M.p(t, tShut, 2.6, M.e.inOutSine), zoom: 1.02 + t * 0.012, cy: -t * 2 });
      const a = M.env(t, c("30 janvier") - 0.2, c("Rien d'extraordinaire") + 0.4, 0.6, 0.8);
      M.wipe(ctx, M.p(t, c("30 janvier") - 0.2, 1.1), 100, 70, 800, 90, () =>
        M.txt(ctx, "30 JANVIER 2026", 110, 140, { size: 64, w: 800, ls: 6, a, shadow: 16 }));
      M.kicker(ctx, "LA COROGNE · ESPAGNE", 110, 195, a * M.p(t, c("La Corogne"), 0.8));
      const b = M.env(t, c("Rien d'extraordinaire"), c("Sauf que") + 0.3, 0.6, 0.4);
      M.words(ctx, "Rien d'extraordinaire…", M.W / 2, 470, t, c("Rien d'extraordinaire"), { size: 54, w: 300, al: "center", a: b, stagger: 0.18, shadow: 20 });
    },
  });

  // 1.2 — ZARA, 1975 -----------------------------------------------------------------------
  const tZ = c("magasin Zara", { end: true }) - 0.45, t50 = c("50 ans");
  M.sfx("whoosh_soft", c("Sauf que") - 0.3, -6);
  M.sfx("impact", tZ + 0.05, -4);
  M.sfx("tick_roll", t50 - 0.1, -10);
  M.sfx("impact_soft", t50 + 0.7, -6);
  M.shot({
    t0: c("Sauf que") - 0.1, tin: { type: "zoom", dur: 0.9 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.18)" });
      M.dust(ctx, t, { n: 50, a: 0.18 });
      M.txt(ctx, "LE TOUT PREMIER MAGASIN", M.W / 2, 330, { size: 24, w: 600, fam: "t", ls: 8, col: C.beige, al: "center", a: M.p(t, c("tout premier") - 0.2, 0.6) });
      const zs = 1 + 0.04 * M.p(t, tZ, 8, M.e.lin);
      ctx.save(); ctx.translate(M.W / 2, 540); ctx.scale(zs, zs);
      M.chars(ctx, "ZARA", 0, 80, t, tZ, { size: 250, w: 900, ls: 60, al: "center", stagger: 0.07, rise: 60 });
      ctx.restore();
      M.line(ctx, M.W / 2 - 300, 660, M.W / 2 + 300, 660, M.p(t, tZ + 0.4, 0.9, M.e.outExpo), { col: C.red, w: 5 });
      // 2026 → 1975
      const p = M.p(t, t50 - 0.25, 0.95, M.e.outQuart);
      if (p > 0) {
        const done = p >= 1;
        M.counter(ctx, 2026, 1975, p, M.W / 2, 800, { size: 120, w: 800, al: "center", col: done ? C.red : C.beige, a: M.p(t, t50 - 0.1, 0.3), ls: 4 });
        M.txt(ctx, "50 ANS PLUS TÔT", M.W / 2, 850, { size: 24, w: 600, fam: "t", ls: 8, col: C.grey, al: "center", a: M.p(t, t50 + 0.5, 0.4) });
      }
    },
  });

  // 1.3 — sans diplôme → homme le plus riche du monde -----------------------------------------------
  const tMan = c("sans diplôme") - 0.15, tRich = c("le plus riche du monde");
  M.sfx("whoosh_fast", tMan - 0.35, -8);
  M.sfx("riser_short", tRich - 1.6, -10);
  M.sfx("impact", tRich + 0.35, -6);
  M.shot({
    t0: tMan - 0.3, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      // gauche : un homme sans diplôme, une idée
      const a1 = M.p(t, tMan, 0.6);
      M.icon(ctx, "graduation-cap", 400, 400, 170, { col: C.white, a: a1 });
      const px = M.p(t, c("sans diplôme"), 0.5, M.e.outExpo);
      M.line(ctx, 300, 300, M.lerp(300, 500, px), M.lerp(300, 500, px), 1, { col: C.red, w: 9 });
      M.words(ctx, "UN HOMME SANS DIPLÔME", 400, 560, t, tMan, { size: 40, w: 800, al: "center", ls: 2, hl: ["DIPLÔME"] });
      const ai = M.p(t, c("une idée"), 0.6);
      M.icon(ctx, "lightbulb", 400, 690, 90, { col: C.beige, a: ai });
      M.txt(ctx, "UNE IDÉE", 400, 790, { size: 30, w: 700, al: "center", ls: 6, col: C.beige, a: ai });
      // droite : classement des fortunes — sa ligne grimpe jusqu'au n°1
      const X = 900, Y0 = 250, rowH = 104, rows = 5;
      M.txt(ctx, "CLASSEMENT MONDIAL DES FORTUNES", X, Y0 - 50, { size: 22, w: 600, fam: "t", ls: 5, col: C.beige, a: M.p(t, c("une idée"), 0.6) });
      const climb = M.p(t, c("qui allait faire"), tRich + 0.4 - c("qui allait faire"), M.e.inOutCubic);
      for (let i = 0; i < rows; i++) {
        const ar = M.p(t, c("une idée") + 0.1 * i, 0.5);
        const y = Y0 + i * rowH;
        M.txt(ctx, `N°${i + 1}`, X, y + 58, { size: 30, w: 700, col: C.dim, a: ar });
        M.rrect(ctx, X + 100, y + 22, 640 - i * 70, 52, 4, { fill: "#232323", a: ar });
      }
      const pos = M.lerp(rows - 1 + 0.9, 0, climb), y = Y0 + pos * rowH;
      const ar = M.p(t, c("une idée") + 0.5, 0.5);
      const top = climb > 0.98;
      M.rrect(ctx, X + 100, y + 22, M.lerp(320, 700, climb), 52, 4, { fill: top ? C.red : C.beige, a: ar });
      M.txt(ctx, "AMANCIO ORTEGA", X + 124, y + 58, { size: 26, w: 800, ls: 2, col: top ? C.white : C.black, a: ar });
      if (top) {
        const pa = M.p(t, tRich + 0.35, 0.5);
        M.glow(ctx, X + 450, Y0 + 48, 380, "rgba(165,42,42,.35)", pa);
        M.txt(ctx, "PENDANT QUELQUES HEURES", X + 100, Y0 + rows * rowH + 40, { size: 28, w: 700, ls: 4, col: C.white, a: pa });
      }
    },
  });

  // 1.4 — Le paradoxe : tout ce qu'on déconseille en école de commerce ----------------------------
  const tE = c("Et le plus étrange");
  const rules = [
    ["Produire là où c'est le moins cher", c("en Europe"), "produit en grande partie en Europe"],
    ["Investir massivement en publicité", c("presque pas de publicité"), "presque pas de publicité"],
    ["Produire en grandes quantités", c("volontairement trop peu"), "volontairement trop peu"],
  ];
  rules.forEach((r) => M.sfx("strike", r[1] + 0.1, -9));
  M.sfx("whoosh_soft", tE - 0.4, -8);
  M.shot({
    t0: tE - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a0 = M.p(t, tE, 0.6);
      M.icon(ctx, "graduation-cap", 170, 190, 64, { col: C.beige, a: a0 });
      M.txt(ctx, "CE QU'ON ENSEIGNE EN ÉCOLE DE COMMERCE", 230, 202, { size: 34, w: 800, ls: 3, a: a0 });
      M.line(ctx, 140, 250, 1780, 250, M.p(t, tE + 0.2, 1.2, M.e.outExpo), { col: C.anth, w: 2 });
      rules.forEach(([rule, ts, zara], i) => {
        const y = 370 + i * 175, ti = c("fait presque tout") + 0.3 + i * 0.35;
        const ar = M.p(t, ti, 0.6);
        M.txt(ctx, `0${i + 1}`, 150, y, { size: 30, w: 700, col: C.dim, a: ar });
        M.txt(ctx, rule, 230, y, { size: 50, w: 700, a: ar * (1 - 0.55 * M.p(t, ts + 0.1, 0.5)), rise: 0 });
        const w = M.measure(ctx, rule, { size: 50, w: 700 });
        M.line(ctx, 222, y - 16, 238 + w, y - 16, M.p(t, ts + 0.1, 0.45, M.e.outExpo), { col: C.red, w: 6 });
        const az = M.p(t, ts + 0.3, 0.6);
        M.txt(ctx, "ZARA →", 230, y + 56, { size: 28, w: 800, ls: 3, col: C.red, a: az });
        M.txt(ctx, zara, 360, y + 56, { size: 30, w: 500, fam: "t", col: C.white, a: az });
      });
    },
  });

  // 1.5 — Comment une boutique de province a-t-elle changé toute l'industrie ? --------------------------
  const tQ = c("Alors, comment");
  const cities = ["paris", "londres", "newyork", "milan", "tokyo", "shanghai", "dubai", "mexico", "seoul", "moscou", "sydney", "saopaulo"];
  M.sfx("whoosh_soft", tQ - 0.3, -8);
  M.sfx("swell", c("toute l'industrie") - 0.3, -10);
  M.shot({
    t0: tQ - 0.25, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[tQ, M.cam(-8.41, 43.36, 26000)], [tQ + 1.2, M.cam(-8.41, 43.36, 26000)],
        [c("toute l'industrie") + 0.6, M.cam(10, 25, 2100)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.ES]: "#3a3530" } });
      const [x, y] = M.proj(...M.CITY.corogne, cam);
      M.glow(ctx, x, y, 200);
      cities.forEach((k, i) => M.route(ctx, cam, M.CITY.corogne, M.CITY[k], M.p(t, c("toute l'industrie") + 0.05 * i, 1.1), { col: C.red, w: 2, a: 0.8, bend: 0.18 }));
      M.pin(ctx, x, y, t, tQ + 0.2, { label: "LA COROGNE", sub: "une boutique de province", size: 30 });
      M.chars(ctx, "COMMENT ?", M.W / 2, 175, t, c("obligé"), { size: 84, w: 900, ls: 10, al: "center", stagger: 0.05 });
    },
  });

  // 1.6 — Et pourquoi quelqu'un fait-il subir à Zara… ----------------------------------------------------
  const tW = c("Et pourquoi");
  M.sfx("notification", c("quelqu'un est-il") + 0.2, -10);
  M.sfx("whoosh_fast", c("faire subir à Zara") , -9);
  M.sfx("whoosh_fast", c("a fait subir aux autres"), -9);
  M.shot({
    t0: tW - 0.2, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const box = (x, label, col, a, sub) => {
        M.rrect(ctx, x - 190, 420, 380, 170, 10, { fill: "#1b1b1b", stroke: col, w: 2, a });
        M.txt(ctx, label, x, 525, { size: label.length > 6 ? 40 : 58, w: 900, ls: label.length > 6 ? 3 : 6, al: "center", col: C.white, a });
        if (sub) M.txt(ctx, sub, x, 640, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a });
      };
      const aQ = M.p(t, c("quelqu'un est-il"), 0.6), aZ = M.p(t, tW, 0.6), aO = M.p(t, c("a fait subir aux autres") - 0.3, 0.6);
      box(1460, "?", C.red, aQ, "quelqu'un");
      box(960, "ZARA", C.beige, aZ, "");
      box(460, "LES AUTRES", C.anth, aO, "");
      M.curve(ctx, [1250, 470], [1170, 470], 0, M.p(t, c("faire subir à Zara"), 0.6), { col: C.red, w: 4, arrow: true });
      M.curve(ctx, [750, 470], [670, 470], 0, M.p(t, c("a fait subir aux autres"), 0.6), { col: C.beige, w: 4, arrow: true });
      M.txt(ctx, "EXACTEMENT LA MÊME CHOSE", M.W / 2, 300, { size: 30, w: 700, ls: 8, al: "center", col: C.beige, a: M.p(t, c("exactement"), 0.6) });
    },
  });

  // 1.7 — Titre ----------------------------------------------------------------------------------
  M.sfx("riser", tTitle - 2.2, -9);
  M.sfx("impact_big", tTitle + 0.05, -3);
  M.shot({
    t0: tTitle, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.16)" });
      M.dust(ctx, t, { n: 70, a: 0.2 });
      const s = 1 + 0.03 * M.p(t, tTitle, 6, M.e.lin);
      ctx.save(); ctx.translate(M.W / 2, M.H / 2); ctx.scale(s, s); ctx.translate(-M.W / 2, -M.H / 2);
      M.chars(ctx, "COMMENT ZARA", M.W / 2, 480, t, tTitle + 0.1, { size: 120, w: 900, ls: 10, al: "center", stagger: 0.04 });
      M.chars(ctx, "A DÉTRUIT LA CONCURRENCE", M.W / 2, 610, t, tTitle + 0.35, { size: 76, w: 300, ls: 14, al: "center", stagger: 0.025, col: C.beige });
      M.line(ctx, M.W / 2 - 120, 680, M.W / 2 + 120, 680, M.p(t, tTitle + 0.8, 0.8, M.e.outExpo), { col: C.red, w: 5 });
      ctx.restore();
    },
  });
  M.subOff(tTitle, tTitle + 2.6);
})();
