// PARTIE 05 — MISSION AMÉRIQUE : le marché américain, l'antitrust, Harry Oppenheimer et N.W. Ayer (1938), « vendez l'idée ».
/* global M */
(() => {
  const C = M.C, c = M.cues("05"), S = M.scene["05"];
  M.music("amerique", S.start - 0.4, M.scene["06"].start + 1.0, 0, 1.0, 1.6);

  // 5.1 — Fin des années 1930 : premier marché du monde, les États-Unis ; ventes en chute, petits diamants ---------------------------------
  const tUS = c("ce sont les États-Unis"), tSouci = c("il y a un souci"), tChute = c("les ventes ont chuté"), tPetit = c("un petit, pas cher");
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  M.sfx("price_drop", tChute + 0.2, -9);
  M.shot({
    t0: S.start, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(-30, 30, 2400)], [tUS + 0.5, M.cam(-96, 39, 5200)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.US]: "#3a2a22" } });
      M.txt(ctx, "1er MARCHÉ DU MONDE", 1500, 300, { size: 44, w: 900, ls: 4, al: "center", a: M.p(t, tUS, 0.5), shadow: 12 });
      const a = M.p(t, tSouci, 0.5);
      M.card(ctx, 1150, 380, 680, 380, a, { accent: M.ACCENT });
      M.txt(ctx, "LE SOUCI", 1200, 450, { size: 28, w: 700, fam: "t", ls: 8, col: M.ACCENT, a });
      M.facts(ctx, t, [["trending-down", "VENTES EN CHUTE (LA CRISE)", tChute], ["gem", "DES PETITS DIAMANTS PAS CHERS", tPetit]], 1190, 540, { size: 30, step: 100, w: 800 });
      M.chapter(ctx, t, s.t0 + 0.3, 4, "Mission Amérique");
    },
  });

  // 5.2 — L'antitrust : De Beers ne peut pas s'installer tranquillement --------------------------------------------------------------
  const tPlus = c("En plus, De Beers"), tLois = c("Les lois antitrust"), tCart = c("un cartel qui fixe"), tVis = c("exactement ce qu'elles visent");
  M.sfx("gavel", tLois + 0.4, -6);
  M.sfx("stamp_big", tVis + 0.4, -8);
  M.shot({
    t0: tPlus - 0.3, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(70,70,90,0.18)" });
      M.icon(ctx, "gavel", 520, 470, 240, { col: C.beige, a: M.p(t, tLois, 0.5) });
      M.txt(ctx, "LOIS ANTITRUST", 520, 680, { size: 46, w: 900, ls: 6, al: "center", a: M.p(t, tLois, 0.5) });
      M.txt(ctx, "ÉTATS-UNIS", 520, 730, { size: 26, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, tLois + 0.3, 0.5) });
      M.txt(ctx, "DE BEERS NE PEUT PAS S'INSTALLER", 1350, 380, { size: 38, w: 900, ls: 2, al: "center", a: M.p(t, tPlus, 0.5) });
      M.txt(ctx, "« TRANQUILLEMENT »", 1350, 440, { size: 34, w: 500, fam: "t", ls: 4, al: "center", col: C.beige, a: M.p(t, tPlus + 0.6, 0.5) });
      M.txt(ctx, "UN CARTEL QUI FIXE LES PRIX", 1350, 560, { size: 38, w: 900, ls: 2, al: "center", col: M.ICE, a: M.p(t, tCart, 0.5) });
      M.txt(ctx, "DU MONDE ENTIER", 1350, 610, { size: 38, w: 900, ls: 2, al: "center", col: M.ICE, a: M.p(t, tCart + 0.5, 0.5) });
      M.stampTxt(ctx, t, tVis + 0.4, "INTERDIT", 1350, 750, { size: 70 });
    },
  });

  // 5.3 — Septembre 1938 : Harry Oppenheimer, 29 ans, à New York ; N.W. Ayer (Philadelphie) ------------------------------------------------
  const t38 = c("Septembre 1938"), tHO = c("Harry Oppenheimer"), tNY = c("est à New York"), tPat = c("Il rencontre le patron"), tAyer = c("Ayer");
  M.sfx("whoosh_soft", t38 - 0.4, -9);
  M.sfx("typewriter", tAyer, -12);
  M.shot({
    t0: t38 - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(-40, 30, 2600)], [tNY, M.cam(-74.5, 40.4, 30000)]]);
      M.map(ctx, cam, { a: 0.55 });
      const [nx, ny] = M.proj(...M.CITY.newyork, cam), [px, py] = M.proj(...M.CITY.philadelphie, cam);
      M.pin(ctx, nx, ny, t, tNY, { label: "NEW YORK", col: M.ACCENT });
      M.pin(ctx, px, py, t, tPat + 0.5, { label: "PHILADELPHIE", sub: "agence N.W. Ayer", col: C.beige, lcol: C.beige });
      M.big(ctx, t, t38, "SEPTEMBRE 1938", { x: 150, y: 270, al: "left", size: 80 });
      M.person(ctx, t, tHO - 0.2, "LE FILS D'ERNEST", "HARRY OPPENHEIMER", "29 ans", 150, 330);
      const aa = M.p(t, tAyer - 0.2, 0.5, M.e.outBack);
      M.card(ctx, 150, 640, 760, 150, aa, { accent: C.beige });
      M.txt(ctx, "N.W. AYER", 200, 720, { size: 48, w: 900, ls: 4, a: aa });
      M.txt(ctx, "agence de publicité · Philadelphie", 200, 762, { size: 26, w: 500, fam: "t", col: C.beige, a: aa });
      M.source(ctx, "Sources : E. J. Epstein (The Atlantic, 1982) ; Star Tribune ; PhillyVoice", M.p(t, tHO, 0.6));
    },
  });

  // 5.4 — La mission : « Ne vendez pas notre marque. Vendez l'idée même du diamant. » ------------------------------------------------
  const tMis = c("une mission très étrange"), tNe = c("Ne vendez pas notre marque"), tIdee = c("vendez l'idée même du diamant"),
    tFai = c("Faites en sorte"), tSans = c("sans un diamant"), tGros = c("un plus gros"), tVoi = c("celui du voisin");
  M.sfx("strike", tNe + 0.8, -8);
  M.sfx("shimmer", tIdee + 0.3, -8);
  M.sfx("pop", tGros + 0.2, -10);
  M.shot({
    t0: tMis - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.kicker(ctx, "LA MISSION", 150, 230, M.p(t, tMis, 0.5));
      const a1 = M.p(t, tNe, 0.4);
      M.txt(ctx, "NE VENDEZ PAS NOTRE MARQUE.", 150, 340, { size: 56, w: 900, ls: 2, col: C.grey, a: a1 });
      M.line(ctx, 140, 322, 140 + 1000 * M.p(t, tNe + 0.8, 0.4), 322, 1, { col: M.ACCENT, w: 6, a: a1 });
      M.words(ctx, "VENDEZ L'IDÉE MÊME DU DIAMANT.", 150, 440, t, tIdee, { size: 66, w: 900, ls: 2, hl: ["L'IDÉE"] });
      M.txt(ctx, "ON NE SE FIANCE PAS SANS UN DIAMANT", 150, 560, { size: 38, w: 800, ls: 2, col: M.ICE, a: M.p(t, tSans - 0.6, 0.5) });
      // deux bagues : la mienne > celle du voisin
      const ag = M.p(t, tGros, 0.5, M.e.outBack);
      M.diamond(ctx, 1250, 740, 0.45, M.p(t, tVoi - 0.3, 0.5), { a: M.p(t, tVoi - 0.3, 0.4) });
      M.txt(ctx, "LE VOISIN", 1250, 860, { size: 22, w: 700, fam: "t", ls: 4, al: "center", col: C.grey, a: M.p(t, tVoi, 0.4) });
      M.diamond(ctx, 1600, 700, 0.85 * ag, ag, { fill: true, glint: t, a: ag });
      M.txt(ctx, "PLUS GROS", 1600, 860, { size: 26, w: 900, ls: 4, al: "center", col: M.ACCENT, a: ag });
      void tFai;
    },
  });

  // 5.5 — Le cœur du tour : on ne vend plus un caillou, on vend un sentiment ---------------------------------------------------------
  const tCoeur = c("C'est le cœur du tour"), tCaill = c("On ne vend plus un caillou"), tSent = c("on vend un sentiment"), tPlan = c("l'agence a un plan");
  M.musicCut(tSent - 0.25, tSent + 0.15, { fi: 0.3 });
  M.sfx("magic_hit", tSent + 0.05, -6);
  M.sfx("whoosh_soft", tPlan, -11);
  M.shot({
    t0: tCoeur - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.spot(ctx, M.W / 2, 560, 480, M.p(t, tCoeur, 0.6));
      M.txt(ctx, "LE CŒUR DU TOUR", M.W / 2, 260, { size: 30, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: M.p(t, tCoeur, 0.5) });
      const a1 = M.p(t, tCaill, 0.4), sw = M.p(t, tSent, 0.6, M.e.outCubic);
      M.txt(ctx, "UN CAILLOU", M.W / 2, 500 - 60 * sw, { size: 80, w: 900, ls: 8, al: "center", col: C.grey, a: a1 * (1 - 0.6 * sw) });
      M.line(ctx, M.W / 2 - 300, 475 - 60 * sw, M.W / 2 + 300, 475 - 60 * sw, M.p(t, tCaill + 0.6, 0.3), { col: M.ACCENT, w: 6, a: a1 });
      M.icon(ctx, "heart", M.W / 2, 560, 110, { col: M.ACCENT, a: sw });
      M.chars(ctx, "UN SENTIMENT", M.W / 2, 720, t, tSent, { size: 110, w: 900, ls: 10, al: "center", stagger: 0.04 });
      M.txt(ctx, "… ET L'AGENCE A UN PLAN", M.W / 2, 820, { size: 30, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tPlan, 0.5) });
    },
  });
})();
