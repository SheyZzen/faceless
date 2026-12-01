// PARTIE 10 — LE JAPON : aucune tradition, mariages arrangés, < 5 % ; 1967 J. Walter Thompson ; modernité occidentale ;
// 27 % (1972), 50 % (1978), 60 % (1981) ; une tradition créée en 14 ans.
/* global M */
(() => {
  const C = M.C, c = M.cues("10"), S = M.scene["10"];
  M.music("japon", S.start - 0.4, M.scene["11"].start + 1.0, 0, 1.0, 1.6);

  // 10.1 — Japon, fin des années 60 : aucune place dans la tradition ; mariages arrangés ; moins de 5 % -------------------------------------
  const tJap = c("Japon"), tTrad = c("aucune place dans la tradition"), tArr = c("arrangés par les familles"), tBag = c("Une bague de fiançailles"), t5 = c("Moins de 5");
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  M.sfx("impact_soft", t5 + 0.3, -8);
  M.shot({
    t0: S.start, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(110, 30, 2600)], [tTrad, M.cam(137, 37, 9000)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.JP]: "#4a1e1e" } });
      const [x, y] = M.proj(...M.CITY.tokyo, cam);
      M.pin(ctx, x, y, t, tJap + 0.3, { label: "TOKYO", col: M.ACCENT });
      M.txt(ctx, "FIN DES ANNÉES 1960", 150, 300, { size: 44, w: 900, ls: 4, a: M.p(t, tJap, 0.5), shadow: 12 });
      M.facts(ctx, t, [["ban", "AUCUNE TRADITION DU DIAMANT", tTrad], ["users", "DES MARIAGES SOUVENT ARRANGÉS", tArr]], 150, 420, { size: 32, step: 100, w: 800 });
      const a5 = M.p(t, t5 - 0.1, 0.5);
      M.card(ctx, 150, 640, 640, 190, a5, { accent: M.ACCENT });
      M.txt(ctx, "< 5 %", 200, 760, { size: 90, w: 900, col: M.ACCENT, a: a5 });
      M.txt(ctx, "des mariées reçoivent", 480, 730, { size: 26, w: 500, fam: "t", col: C.beige, a: a5 });
      M.txt(ctx, "une bague en diamant", 480, 765, { size: 26, w: 500, fam: "t", col: C.beige, a: a5 });
      M.chapter(ctx, t, s.t0 + 0.3, 9, "Le Japon");
      void tBag;
    },
  });

  // 10.2 — 1967 : J. Walter Thompson ; stratégie : modernité, Occident ; publicités dans les magazines (schéma) ; le message ----------------------
  const t67 = c("En 1967"), tJWT = c("J. Walter Thompson"), tStrat = c("La stratégie"), tOcc = c("un signe d'Occident"), tMag = c("Dans les magazines japonais"),
    tTen = c("en tenue européenne"), tMess = c("Le message est clair"), tHier = c("le Japon d'hier"), tMod = c("le Japon moderne");
  M.sfx("whoosh_fast", t67 - 0.3, -10);
  M.sfx("camera_flash", tMag + 0.6, -10);
  M.sfx("diamond_ting", tTen + 1.0, -9);
  M.shot({
    t0: t67 - 0.3, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      const a1 = M.env(t, t67, tMess - 0.1, 0.4, 0.4);
      ctx.save(); ctx.globalAlpha *= a1;
      M.big(ctx, t, t67, "1967", { x: 150, y: 290, al: "left", size: 110 });
      M.txt(ctx, "J. WALTER THOMPSON", 150, 360, { size: 40, w: 900, ls: 3, a: M.p(t, tJWT, 0.5) });
      M.txt(ctx, "autre agence américaine", 152, 400, { size: 26, w: 500, fam: "t", col: C.beige, a: M.p(t, tJWT, 0.5) });
      M.facts(ctx, t, [["sparkles", "UN SIGNE DE MODERNITÉ", tStrat + 0.5], ["globe", "UN SIGNE D'OCCIDENT", tOcc, true]], 150, 500, { size: 34, step: 100 });
      // page de magazine schématique : silhouette neutre (aucun visage)
      const am = M.p(t, tMag, 0.6, M.e.outBack);
      ctx.save(); ctx.translate(1380, 520); ctx.rotate(0.04); ctx.globalAlpha *= am;
      M.rrect(ctx, -250, -330, 500, 660, 6, { fill: "#E9E2D0" });
      M.rrect(ctx, -220, -300, 440, 440, 4, { fill: "#cfc6b0" });
      ctx.fillStyle = "#3a3630"; ctx.beginPath(); ctx.arc(0, -150, 60, 0, 7); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, 60, 130, 120, 0, Math.PI, 0); ctx.fill();
      ctx.restore();
      M.gem(ctx, 1380 + 90, 520 - 30, 16, { col: M.ICE, fill: "rgba(207,227,234,.5)", a: am * M.p(t, tTen + 1.0, 0.4), w: 2 });
      M.txt(ctx, "PUBLICITÉ (SCHÉMA)", 1380, 930 - 40, { size: 20, w: 600, fam: "t", ls: 4, al: "center", col: C.grey, a: am });
      M.txt(ctx, "TRAITS OCCIDENTAUX", 1380, 740, { size: 26, w: 800, ls: 2, al: "center", col: "#1a1a1a", a: am * M.p(t, tTen - 1.2, 0.5) });
      M.txt(ctx, "TENUE EUROPÉENNE", 1380, 780, { size: 26, w: 800, ls: 2, al: "center", col: "#1a1a1a", a: am * M.p(t, tTen, 0.5) });
      ctx.restore();
      const a2 = M.p(t, tMess - 0.1, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "LE MESSAGE", M.W / 2, 260, { size: 28, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: a2 });
        M.card(ctx, 180, 340, 740, 380, M.p(t, tHier - 0.1, 0.5));
        M.txt(ctx, "LE JAPON D'HIER", 550, 460, { size: 40, w: 900, ls: 3, al: "center", col: C.grey, a: M.p(t, tHier, 0.5) });
        M.icon(ctx, "users", 550, 580, 110, { col: C.grey, a: M.p(t, tHier, 0.5) });
        M.txt(ctx, "mariages arrangés", 550, 680, { size: 26, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, tHier + 0.4, 0.5) });
        M.card(ctx, 1000, 340, 740, 380, M.p(t, tMod - 0.1, 0.5), { accent: M.ACCENT });
        M.txt(ctx, "LE JAPON MODERNE", 1370, 460, { size: 40, w: 900, ls: 3, al: "center", a: M.p(t, tMod, 0.5) });
        M.diamond(ctx, 1370, 560, 0.45, M.p(t, tMod + 0.3, 0.8), { fill: true, glint: t, a: M.p(t, tMod, 0.4) });
        M.txt(ctx, "fiançailles avec un diamant", 1370, 680, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tMod + 0.5, 0.5) });
      }
      M.source(ctx, "Sources : E. J. Epstein (1982) ; encyclopedia.com (Diamond Trading Company)", M.p(t, tJWT, 0.6) * (1 - a2));
    },
  });

  // 10.3 — Les chiffres s'emballent : 27 % (1972), 50 % (1978), ~60 % (1981) ; 14 ans ; plus de 100 millions d'habitants ----------------------------
  const tChif = c("Et les chiffres s'emballent"), t72 = c("En 1972"), t78 = c("En 1978"), t81 = c("En 1981"), t14 = c("En 14 ans"), tNorme = c("devient la norme"),
    t100 = c("100 millions d'habitants");
  M.musicLift(tChif, t14 + 1.0, 3.5);
  [t72, t78, t81].forEach((x) => M.sfx("impact_soft", x + 0.4, -8));
  M.sfx("impact_big", t14 + 0.3, -8);
  M.shot({
    t0: tChif - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 5 });
      M.txt(ctx, "JAPON · MARIÉES AVEC UNE BAGUE EN DIAMANT", 200, 230, { size: 26, w: 700, fam: "t", ls: 5, col: C.beige, a: M.p(t, tChif, 0.5) });
      const x0 = 200, y0 = 780, w = 1150, h = 480, yr = (y) => x0 + (y - 1967) / 14 * w, pc = (v) => y0 - v / 70 * h;
      M.line(ctx, x0, y0, x0 + w, y0, M.p(t, tChif, 0.6), { col: "#555", w: 2 });
      [[50, "50 %"], [25, "25 %"]].forEach(([v, l]) => { M.line(ctx, x0, pc(v), x0 + w, pc(v), 1, { col: "#2a2a2a", w: 1, a: M.p(t, tChif, 0.6) }); M.txt(ctx, l, x0 - 20, pc(v) + 8, { size: 20, w: 600, fam: "t", al: "right", col: C.grey, a: M.p(t, tChif, 0.6) }); });
      const pts = [[1967, 4, tChif], [1972, 27, t72], [1978, 50, t78], [1981, 60, t81]];
      for (let i = 1; i < pts.length; i++) {
        const [ya, va] = pts[i - 1], [yb, vb, tb] = pts[i];
        M.line(ctx, yr(ya), pc(va), yr(yb), pc(vb), M.p(t, tb - 0.2, 0.6), { col: M.ACCENT, w: 6 });
      }
      pts.forEach(([y, v, tm], i) => {
        const a = M.p(t, tm + (i ? 0.3 : 0.2), 0.4, M.e.outBack);
        M.circle(ctx, yr(y), pc(v), 10, { fill: i === 3 ? M.ACCENT : C.white, a });
        M.txt(ctx, i ? `${v} %` : "< 5 %", yr(y), pc(v) - 30, { size: i === 3 ? 56 : 40, w: 900, al: "center", col: i === 3 ? M.ICE : C.white, a });
        M.txt(ctx, `${y}`, yr(y), y0 + 40, { size: 26, w: 700, al: "center", col: C.beige, a });
      });
      const a14 = M.p(t, t14, 0.5);
      M.txt(ctx, "14 ANS", 1720, 420, { size: 110, w: 900, al: "center", a: a14 });
      M.txt(ctx, "POUR CRÉER", 1720, 480, { size: 28, w: 700, ls: 5, al: "center", col: C.beige, a: M.p(t, tNorme - 0.4, 0.5) });
      M.txt(ctx, "UNE « TRADITION »", 1720, 520, { size: 28, w: 700, ls: 5, al: "center", col: C.beige, a: M.p(t, tNorme - 0.4, 0.5) });
      M.txt(ctx, "PAYS DE + DE 100 MILLIONS", 1720, 600, { size: 22, w: 700, fam: "t", ls: 2, al: "center", col: C.grey, a: M.p(t, t100 - 0.5, 0.5) });
      M.txt(ctx, "D'HABITANTS", 1720, 630, { size: 22, w: 700, fam: "t", ls: 2, al: "center", col: C.grey, a: M.p(t, t100 - 0.5, 0.5) });
      M.source(ctx, "Sources : E. J. Epstein (The Atlantic, 1982), repris par Al Jazeera (2025) — chiffres d'époque", M.p(t, t72, 0.6));
    },
  });

  // 10.4 — Le tour marche partout. Enfin, presque. Au même moment, à l'autre bout du monde… trop de diamants ------------------------------------------
  const tTour = c("Le tour marche partout"), tPres = c("Enfin, presque"), tBout = c("à l'autre bout du monde"), tTrop = c("beaucoup trop de diamants");
  M.musicCut(tPres - 0.2, tBout, { fi: 0.6 });
  M.sfx("wind_ice", tBout - 0.2, -12, { len: 4 });
  M.shot({
    t0: tTour - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(137, 37, 3000)], [tTrop, M.cam(110, 62, 3800)]]);
      M.map(ctx, cam, { hl: { [M.ID.JP]: "#4a1e1e", [M.ID.RU]: M.p(t, tBout, 0.8) > 0 ? "#1e2a36" : "#222" } });
      M.txt(ctx, "LE TOUR MARCHE PARTOUT.", M.W / 2, 300, { size: 54, w: 900, ls: 4, al: "center", a: M.env(t, tTour, tBout, 0.4, 0.4), shadow: 14 });
      M.txt(ctx, "ENFIN… PRESQUE.", M.W / 2, 380, { size: 40, w: 700, ls: 8, al: "center", col: M.ACCENT, a: M.env(t, tPres, tBout + 0.6, 0.3, 0.4), shadow: 14 });
      const [x, y] = M.proj(...M.CITY.mirny, cam);
      M.pin(ctx, x, y, t, tTrop - 0.4, { col: M.ICE, label: "SIBÉRIE", lcol: M.ICE });
      const r = M.rng(2), pt = M.p(t, tTrop, 1.5);
      for (let i = 0; i < 80 * pt; i++) M.gem(ctx, x - 160 + r() * 320, y - 120 + r() * 240, 7, { col: M.ICE, a: 0.7 });
      M.txt(ctx, "BEAUCOUP TROP DE DIAMANTS", M.W / 2, 820, { size: 40, w: 900, ls: 4, al: "center", col: M.ICE, a: M.p(t, tTrop, 0.5), shadow: 14 });
    },
  });
})();
