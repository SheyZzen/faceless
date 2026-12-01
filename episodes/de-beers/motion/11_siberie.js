// PARTIE 11 — LES DIAMANTS DE SIBÉRIE : Mir, l'accord URSS–De Beers, petits diamants et bague d'éternité (selon Epstein),
// Argyle (1996), stock ~5 Md$ (1998), fin du rôle de gardien (2000).
/* global M */
(() => {
  const C = M.C, c = M.cues("11"), S = M.scene["11"];
  M.music("siberie", S.start - 0.4, M.scene["12"].start + 1.0, 0, 1.0, 1.6);
  const SIB = (z) => M.cam(112, 60, z);

  // 11.1 — Années 1950 : gisements en Sibérie ; la mine Mir dans la taïga --------------------------------------------------------------
  const t50 = c("Dans les années 1950"), tSib = c("en Sibérie"), tMir = c("Mir"), tTaig = c("au milieu de la taïga");
  M.sfx("wind_ice", S.start, -12, { len: 6 });
  M.sfx("impact", tMir + 0.2, -9);
  M.shot({
    t0: S.start, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(150,180,200,0.10)" });
      M.look(ctx, "cold", t, 0.5);
      const cam = M.camPath(t, [[s.t0, M.cam(80, 55, 2400)], [tSib + 0.6, SIB(6000)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.RU]: "#1e2a36" } });
      const [x, y] = M.proj(...M.CITY.mirny, cam);
      M.pin(ctx, x, y, t, tMir - 0.2, { label: "MIR", sub: "Sibérie orientale", col: M.ICE, lcol: M.ICE });
      M.txt(ctx, "ANNÉES 1950", 150, 300, { size: 54, w: 900, ls: 4, a: M.p(t, t50, 0.5), shadow: 12 });
      M.txt(ctx, "D'ÉNORMES GISEMENTS EN SIBÉRIE", 150, 360, { size: 32, w: 800, ls: 3, col: M.ICE, a: M.p(t, tSib, 0.5), shadow: 12 });
      // le trou de Mir (vue de dessus, cercles concentriques)
      const am = M.p(t, tTaig - 0.6, 0.8);
      for (let k = 0; k < 6; k++) M.circle(ctx, 1500, 650, 160 - k * 24, { stroke: k % 2 ? "#3a4652" : "#5a6672", w: 6, a: am });
      M.txt(ctx, "UN TROU IMMENSE DANS LA TAÏGA", 1500, 860, { size: 26, w: 800, ls: 3, al: "center", a: am, shadow: 10 });
      M.chapter(ctx, t, s.t0 + 0.3, 10, "Les diamants de Sibérie");
    },
  });

  // 11.2 — Danger mortel : si l'URSS inonde le marché… ; guerre froide : un terrain d'entente ; début des années 1960 --------------------------------
  const tDang = c("un danger mortel"), tInon = c("inonde le marché"), tGF = c("en pleine guerre froide"), tEnt = c("un terrain d'entente"), t60 = c("Au début des années 1960"),
    tTient = c("Le cartel tient");
  M.sfx("drone_low", tDang, -11, { len: 4 });
  M.sfx("price_drop", tInon + 0.3, -9);
  M.sfx("stamp_big", tEnt + 0.5, -8);
  M.shot({
    t0: tDang - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.cam(70, 15, 1500);
      M.map(ctx, cam, { hl: { [M.ID.RU]: "#1e2a36", [M.ID.ZA]: "#3a2c22" }, a: 0.9 });
      const R = M.proj(100, 62, cam), Z = M.proj(24.5, -29, cam);
      M.txt(ctx, "URSS", R[0], R[1], { size: 40, w: 900, ls: 6, al: "center", col: M.ICE, a: M.p(t, s.t0, 0.5), shadow: 12 });
      M.txt(ctx, "DE BEERS", Z[0], Z[1] + 10, { size: 36, w: 900, ls: 4, al: "center", a: M.p(t, s.t0, 0.5), shadow: 12 });
      M.txt(ctx, "UN DANGER MORTEL POUR LE ROBINET", M.W / 2, 150, { size: 40, w: 900, ls: 3, al: "center", col: M.ACCENT, a: M.env(t, tDang, tGF, 0.4, 0.4), shadow: 14 });
      M.txt(ctx, "EN PLEINE GUERRE FROIDE…", M.W / 2, 150, { size: 40, w: 900, ls: 3, al: "center", a: M.env(t, tGF, tTient, 0.5, 0.3), shadow: 14 });
      M.route(ctx, cam, [100, 62], [24.5, -29], M.p(t, t60, 1.6), { col: M.ICE, w: 4, arrow: true, bend: -0.25 });
      M.stampTxt(ctx, t, tEnt + 0.5, "ACCORD", M.W / 2 + 60, 520, { size: 70 });
      M.txt(ctx, "DÉBUT DES ANNÉES 1960 : LES DIAMANTS SOVIÉTIQUES VENDUS VIA DE BEERS", M.W / 2, 840, { size: 28, w: 800, ls: 2, al: "center", a: M.p(t, t60, 0.5), shadow: 12 });
      M.txt(ctx, "LE CARTEL TIENT", M.W / 2, 150, { size: 40, w: 900, ls: 6, al: "center", col: C.beige, a: M.p(t, tTient, 0.5), shadow: 14 });
      M.source(ctx, "Sources : ALROSA (historique) ; GIA, Gems & Gemology (2017)", M.p(t, t60, 0.6) * (1 - M.p(t, tTient, 0.3)));
    },
  });

  // 11.3 — Ils sont petits ; selon Epstein : la bague d'éternité ---------------------------------------------------------------------
  const tPart = c("une particularité"), tPet = c("Ils sont souvent petits"), tPlace = c("leur trouver une place"), tEp = c("Selon Edward Jay Epstein"),
    tBag = c("la bague d'éternité"), tAnn = c("Un anneau serti"), tFem = c("à sa femme"), tEcoul = c("qu'il fallait écouler");
  M.sfx("pop", tPet + 0.3, -9);
  M.sfx("shimmer", tBag + 0.2, -6);
  M.shot({
    t0: tPart - 0.4, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(150,180,200,0.10)" });
      const a1 = M.env(t, tPart, tEp, 0.4, 0.4);
      M.diamond(ctx, 600, 460, 1.2, 1, { a: a1 * (1 - M.p(t, tPet, 0.6)) });
      const r = M.rng(6), ap = M.p(t, tPet, 0.6);
      for (let i = 0; i < 60; i++) M.gem(ctx, 380 + r() * 440, 360 + r() * 220, 9, { col: M.ICE, a: a1 * ap });
      M.txt(ctx, "SOUVENT PETITS", 600, 700, { size: 50, w: 900, ls: 4, al: "center", a: a1 * ap });
      M.txt(ctx, "IL FAUT LEUR TROUVER UNE PLACE", 600, 770, { size: 28, w: 700, ls: 3, al: "center", col: C.beige, a: a1 * M.p(t, tPlace, 0.5) });
      const a2 = M.p(t, tEp - 0.2, 0.5);
      if (a2 > 0) {
        M.kicker(ctx, "SELON EDWARD JAY EPSTEIN", 150, 250, a2);
        // bague d'éternité : anneau de petits diamants
        const pr = M.p(t, tAnn - 0.3, 1.6), cx = 1300, cy = 520;
        M.circle(ctx, cx, cy, 200, { stroke: "#b9a37a", w: 18, a: M.p(t, tBag - 0.2, 0.5) });
        for (let i = 0; i < 24; i++) {
          if (i / 24 > pr) break;
          const an = -Math.PI / 2 + i / 24 * Math.PI * 2;
          M.gem(ctx, cx + Math.cos(an) * 200, cy + Math.sin(an) * 200, 12, { col: M.ICE, fill: "rgba(207,227,234,.4)", w: 1.5 });
        }
        M.txt(ctx, "LA BAGUE", 450, 420, { size: 70, w: 900, ls: 4, al: "center", a: M.p(t, tBag, 0.5) });
        M.txt(ctx, "D'ÉTERNITÉ", 450, 500, { size: 70, w: 900, ls: 4, al: "center", col: M.ICE, a: M.p(t, tBag + 0.3, 0.5) });
        M.txt(ctx, "plein de petits diamants", 450, 580, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAnn, 0.5) });
        M.txt(ctx, "offerte à sa femme après des années de mariage", 450, 625, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tFem, 0.5) });
        M.txt(ctx, "TAILLÉE POUR LES PIERRES À ÉCOULER", M.W / 2, 830, { size: 34, w: 900, ls: 3, al: "center", col: M.ACCENT, a: M.p(t, tEcoul - 0.5, 0.5) });
        M.source(ctx, "Source : E. J. Epstein, The Diamond Invention, chap. 22 (« The Great Overhang ») — version d’Epstein", a2 * (1 - M.p(t, tEcoul - 0.6, 0.3)));
      }
    },
  });

  // 11.4 — Le cartel prend l'eau : Argyle (1996), ventes directes, stock ~5 Md$ (1998), 2000 : fin du gardien ; le monopole, c'est fini ----------------
  const tAdap = c("Le tour s'adapte"), tEau = c("prendre l'eau"), t96 = c("En 1996"), tArg = c("d'Argyle"), tDir = c("vendent en direct"), tStock = c("achète et stocke"),
    t98 = c("En 1998"), t5 = c("5 milliards"), tCher = c("de plus en plus cher"), t2000 = c("en 2000"), tGard = c("gardien du marché"), tFini = c("c'est fini"),
    tTete = c("installée dans les têtes");
  M.sfx("whoosh_soft", tAdap - 0.4, -10);
  M.sfx("pop", t96 + 0.3, -9);
  M.sfx("tick_roll", t5 - 0.3, -11);
  M.sfx("impact", t5 + 0.6, -8);
  M.musicCut(c("Le monopole") - 0.25, tFini + 0.7, { fi: 0.7 });
  M.sfx("impact_big", tFini, -6);
  M.shot({
    t0: tAdap - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60 });
      M.txt(ctx, "LE TOUR S'ADAPTE…", M.W / 2, 520, { size: 70, w: 900, ls: 6, al: "center", a: M.env(t, tAdap - 0.2, tEau - 0.6, 0.4, 0.3) });
      M.txt(ctx, "LE CARTEL PREND L'EAU", 150, 250, { size: 50, w: 900, ls: 4, a: M.p(t, tEau - 0.5, 0.5) });
      const ev = [["1996", "ARGYLE (AUSTRALIE) QUITTE LE CIRCUIT", t96], ["…", "D'AUTRES PRODUCTEURS VENDENT EN DIRECT", tDir - 0.5], ["1998", "STOCK DE DE BEERS : PRÈS DE 5 MD$", t98],
        ["2000", "DE BEERS RENONCE AU RÔLE DE « GARDIEN »", t2000]];
      ev.forEach(([y, l, tm], i) => {
        const a = M.p(t, tm, 0.5, M.e.outBack), yy = 360 + i * 120;
        M.txt(ctx, y, 260, yy, { size: 52, w: 900, al: "center", col: i === 3 ? M.ACCENT : C.white, a });
        M.txt(ctx, l, 380, yy - 6, { size: 32, w: 800, ls: 2, a });
      });
      const pv = M.p(t, t5 - 0.2, 1.4, M.e.outQuart);
      M.counter(ctx, 0, 4.8, pv, 1650, 560, { size: 90, w: 900, al: "center", dec: 1, suf: " MD$", a: M.env(t, t5 - 0.3, t2000, 0.3, 0.4) });
      M.txt(ctx, "STOCK EN 1998", 1650, 620, { size: 24, w: 700, fam: "t", ls: 5, al: "center", col: C.beige, a: M.env(t, t98, t2000, 0.3, 0.4) });
      M.source(ctx, "Sources : GIA (2014) ; Global Policy Forum / presse 2000 (stock ~4,8 Md$ en 1998)", M.p(t, t96, 0.6) * (1 - M.p(t, tFini - 0.4, 0.3)));
      const af = M.p(t, tFini - 0.3, 0.4);
      if (af > 0) {
        M.veil(ctx, af, { max: 0.95 });
        M.chars(ctx, "LE MONOPOLE, C'EST FINI.", M.W / 2, 520, t, tFini - 0.2, { size: 100, w: 900, ls: 6, al: "center", stagger: 0.03 });
        M.txt(ctx, "MAIS L'ILLUSION EST DÉJÀ DANS LES TÊTES", M.W / 2, 650, { size: 40, w: 800, ls: 4, al: "center", col: M.ICE, a: M.p(t, tTete - 1.2, 0.5) });
      }
      void tArg; void tStock; void tCher; void tGard;
    },
  });
})();
