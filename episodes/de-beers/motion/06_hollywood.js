// PARTIE 06 — HOLLYWOOD : illusion n°2 (l'amour) ; mémo cinéma ; film Paramount renommé (1940) ; stars ; famille royale, lycées ;
// « Hollywood Personalities » (1946) ; +55 % (1941).
/* global M */
(() => {
  const C = M.C, c = M.cues("06"), S = M.scene["06"];
  M.music("hollywood", S.start - 0.4, M.scene["07"].start + 1.0, 0, 1.0, 1.8);

  /** Bande de pellicule horizontale qui défile. */
  const film = (ctx, t, y, h, a, sp = 60) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#151515"; ctx.fillRect(0, y, M.W, h);
    const off = (t * sp) % 60;
    ctx.fillStyle = "#2c2c2c";
    for (let x = -off; x < M.W; x += 60) { ctx.fillRect(x, y + 8, 30, 18); ctx.fillRect(x, y + h - 26, 30, 18); }
    ctx.restore();
  };

  // 6.1 — Illusion n°2 : l'amour ; accrocher le diamant à l'amour partout où les gens regardent ------------------------------------------
  const tDeux = c("Deuxième illusion"), tAm = c("l'amour"), tAcc = c("accrocher le diamant"), tPart = c("partout où les gens regardent");
  M.sfx("magic_hit", tAm - 0.1, -5);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.5 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(200,170,120,0.14)" });
      const a = M.p(t, tAcc - 0.2, 0.5);
      M.diamond(ctx, 600, 470, 0.9, M.p(t, tAcc, 0.8), { fill: true, glint: t, a });
      M.curve(ctx, [780, 470], [1080, 470], -0.12, M.p(t, tAcc + 0.4, 0.6), { col: M.ACCENT, w: 4, arrow: true, a });
      M.icon(ctx, "heart", 1300, 470, 200, { col: M.ACCENT, a: M.p(t, tAcc + 0.7, 0.5) });
      const ip = M.p(t, tPart, 0.5);
      [["film", 360], ["star", 760], ["newspaper", 1160], ["school", 1560]].forEach(([ic, x], i) => M.icon(ctx, ic, x, 760, 70, { col: C.beige, a: ip * M.p(t, tPart + i * 0.15, 0.3) }));
      M.tally(ctx, t, M.p(t, tAm + 2.5, 0.1) >= 1 ? 2 : 1, { t0: tAcc });
      M.illusion(ctx, t, tDeux - 0.1, 2, (tAcc - tDeux) + 0.3);
      M.chapter(ctx, t, tAcc, 5, "Hollywood");
      void s;
    },
  });

  // 6.2 — D'abord au cinéma : le mémo ; contacter scénaristes et réalisateurs -----------------------------------------------------------
  const tCin = c("d'abord au cinéma"), tMemo = c("Dans un mémo"), tRar = c("montrent rarement une scène"), tPlan = c("Son plan"), tScen = c("contacter les scénaristes");
  M.sfx("projector", tCin - 0.3, -12, { len: 8 });
  M.sfx("typewriter", tMemo + 0.3, -11);
  M.shot({
    t0: tCin - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      film(ctx, t, 90, 120, M.p(t, tCin, 0.5));
      // mémo (feuille dactylographiée schématique, texte = paraphrase)
      const am = M.p(t, tMemo, 0.6, M.e.outBack);
      ctx.save(); ctx.translate(560, 560); ctx.rotate(-0.04); ctx.globalAlpha *= am;
      M.rrect(ctx, -330, -250, 660, 500, 4, { fill: "#E9E2D0" });
      M.txt(ctx, "MÉMO · N.W. AYER", -280, -180, { size: 26, w: 800, ls: 6, col: "#6a5a42" });
      M.txt(ctx, "(résumé)", 280, -180, { size: 22, w: 500, fam: "t", al: "right", col: "#8a7a62" });
      const lines = ["Les films montrent rarement", "une scène où un homme choisit", "ou achète une bague", "de fiançailles."];
      lines.forEach((l, i) => M.txt(ctx, l, -280, -90 + i * 56, { size: 34, w: 500, fam: "t", col: "#2a2520", a: M.p(t, tRar + i * 0.4, 0.4) }));
      ctx.restore();
      M.txt(ctx, "LE PLAN", 1350, 420, { size: 30, w: 700, fam: "t", ls: 10, al: "center", col: M.ACCENT, a: M.p(t, tPlan, 0.5) });
      M.facts(ctx, t, [["pen-line", "SCÉNARISTES", tScen], ["clapperboard", "RÉALISATEURS", tScen + 0.6], ["gem", "+ DES SCÈNES DE BAGUES", tScen + 1.4, true]], 1080, 520, { size: 34, step: 100 });
      M.source(ctx, "Source : mémo N.W. Ayer cité par E. J. Epstein (American RadioWorks, « Hollywood's Diamonds »)", M.p(t, tMemo, 0.6));
    },
  });

  // 6.3 — 1940 : la Paramount ; « Les diamants sont dangereux » → « Aventure dans les diamants » ---------------------------------------------
  const t40 = c("En 1940"), tPara = c("avec la Paramount"), tTit = c("change de titre"), tDang = c("Les diamants sont dangereux"), tAv = c("Aventure dans les diamants");
  M.sfx("strike", tAv - 0.3, -7);
  M.sfx("shimmer", tAv + 0.3, -8);
  M.shot({
    t0: t40 - 0.3, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,170,120,0.12)" });
      film(ctx, t, 900 - 140, 120, 0.6, 40);
      M.big(ctx, t, t40, "1940", { x: 150, y: 280, al: "left", size: 110 });
      M.txt(ctx, "APRÈS UNE LONGUE SÉRIE DE RÉUNIONS AVEC LA PARAMOUNT", 152, 340, { size: 26, w: 600, fam: "t", ls: 2, col: C.beige, a: M.p(t, tPara - 0.5, 0.5) });
      M.txt(ctx, "UN FILM CHANGE DE TITRE", 150, 420, { size: 40, w: 900, ls: 3, a: M.p(t, tTit, 0.5) });
      const ad = M.p(t, tDang - 0.1, 0.5);
      M.card(ctx, 150, 470, 760, 150, ad);
      M.txt(ctx, "« LES DIAMANTS SONT DANGEREUX »", 530, 560, { size: 34, w: 900, ls: 1, al: "center", col: C.grey, a: ad });
      M.line(ctx, 190, 548, 190 + 680 * M.p(t, tAv - 0.3, 0.3), 548, 1, { col: M.ACCENT, w: 5, a: ad });
      const aa = M.p(t, tAv, 0.5, M.e.outBack);
      M.card(ctx, 1000, 470, 780, 150, aa, { accent: M.ICE });
      M.txt(ctx, "« AVENTURE DANS LES DIAMANTS »", 1390, 560, { size: 34, w: 900, ls: 1, al: "center", col: M.ICE, a: aa });
      M.txt(ctx, "(Adventure in Diamonds, 1940)", 1390, 660, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAv + 0.5, 0.5) });
      M.source(ctx, "Source : rapport N.W. Ayer (1940) cité par E. J. Epstein", M.p(t, tTit, 0.6));
    },
  });

  // 6.4 — Les stars ; diamants prêtés ; selon Epstein : famille royale, lycées ----------------------------------------------------------
  const tStar = c("Ensuite, les stars"), tPret = c("prêtent des diamants"), tEp = c("Edward Jay Epstein"), tPers = c("à des personnalités"),
    tRoy = c("la famille royale britannique"), tLyc = c("dans les lycées");
  M.sfx("camera_flash", tStar + 0.2, -8);
  M.sfx("camera_flash", tPret + 0.6, -10);
  M.sfx("pop", tRoy, -10);
  M.sfx("pop", tLyc, -10);
  M.shot({
    t0: tStar - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      // projecteurs croisés + étoiles
      const as = M.env(t, tStar, tEp - 0.2, 0.4, 0.4);
      M.spot(ctx, 600, 560, 420, as); M.spot(ctx, 1320, 560, 420, as);
      for (let i = 0; i < 5; i++) M.icon(ctx, "star", 560 + i * 200, 420 + (i % 2) * 60, 90, { col: C.white, a: as * M.p(t, tStar + i * 0.12, 0.3) });
      M.txt(ctx, "DES DIAMANTS PRÊTÉS AUX ACTRICES", M.W / 2, 700, { size: 44, w: 900, ls: 3, al: "center", a: as * M.p(t, tPret, 0.5) });
      M.txt(ctx, "pour leurs apparitions publiques", M.W / 2, 750, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: as * M.p(t, tPret + 0.8, 0.5) });
      const ae = M.p(t, tEp - 0.2, 0.5);
      if (ae > 0) {
        M.kicker(ctx, "SELON LE JOURNALISTE EDWARD JAY EPSTEIN", 150, 260, ae);
        M.icon(ctx, "scroll-text", 1500, 480, 220, { col: C.beige, a: ae });
        M.txt(ctx, "LES ARCHIVES DE L'AGENCE", 1500, 680, { size: 28, w: 800, ls: 4, al: "center", col: C.beige, a: ae });
        M.facts(ctx, t, [["gift", "OFFRIR DES DIAMANTS À DES PERSONNALITÉS", tPers], ["crown", "… JUSQU'À LA FAMILLE ROYALE BRITANNIQUE", tRoy],
          ["school", "DES CONFÉRENCIERS DANS LES LYCÉES", tLyc, true]], 150, 400, { size: 36, step: 120 });
        M.source(ctx, "Source : E. J. Epstein, « Have You Ever Tried to Sell a Diamond? », The Atlantic (1982)", ae);
      }
    },
  });

  // 6.5 — 1946 : « Hollywood Personalities », 125 grands journaux ; placement de produit et influence ------------------------------------
  const t46 = c("En 1946"), tHP = c("Hollywood Personalities"), t125 = c("125 grands journaux"), tAuj = c("Aujourd'hui, on appellerait"), tInv = c("presque une invention");
  M.sfx("typewriter", t46 + 0.2, -12);
  M.sfx("tick_roll", t125 - 0.2, -11);
  M.shot({
    t0: t46 - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.big(ctx, t, t46, "1946", { x: 150, y: 290, al: "left", size: 110 });
      M.txt(ctx, "« HOLLYWOOD PERSONALITIES »", 150, 370, { size: 44, w: 900, ls: 2, col: M.ICE, a: M.p(t, tHP, 0.5) });
      M.txt(ctx, "chaque semaine : les diamants portés par les vedettes", 152, 420, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tHP + 0.6, 0.5) });
      const p = M.p(t, t125 - 0.1, 1.6, M.e.outCubic), n = Math.round(125 * p);
      for (let i = 0; i < 125; i++) {
        if (i >= n) break;
        const x = 1020 + (i % 25) * 32, y = 260 + Math.floor(i / 25) * 44;
        M.icon(ctx, "newspaper", x, y, 26, { col: i % 9 === 0 ? M.ACCENT : C.beige });
      }
      M.counter(ctx, 0, 125, p, 1400, 560, { size: 110, w: 900, al: "center", a: M.p(t, t125 - 0.1, 0.3) });
      M.txt(ctx, "GRANDS JOURNAUX", 1400, 620, { size: 30, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, t125, 0.5) });
      const ai = M.p(t, tAuj, 0.5);
      M.rrect(ctx, 150, 680, 1620, 120, 8, { fill: "rgba(165,42,42,.18)", stroke: M.ACCENT, w: 2, a: ai });
      M.txt(ctx, "AUJOURD'HUI : PLACEMENT DE PRODUIT + INFLUENCE", M.W / 2, 735, { size: 38, w: 900, ls: 3, al: "center", a: ai });
      M.txt(ctx, "à l'époque : presque une invention", M.W / 2, 780, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tInv, 0.5) });
      M.source(ctx, "Source : E. J. Epstein (1982) ; American RadioWorks", M.p(t, t125, 0.6) * (1 - ai));
    },
  });

  // 6.6 — Ça marche : +55 % de ventes aux États-Unis (1938 → 1941) ; il manque une phrase ------------------------------------------------
  const tMarche = c("Et ça marche"), t41 = c("En 1941"), t55 = c("55 %"), tPhrase = c("une phrase");
  M.sfx("impact", t55 + 0.9, -7);
  M.musicLift(tMarche, t55 + 2.0, 3.5);
  M.musicCut(tPhrase - 0.3, tPhrase + 0.1, { fi: 0.3 });
  M.sfx("typewriter", tPhrase + 0.1, -9);
  M.shot({
    t0: tMarche - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,170,120,0.14)" });
      M.txt(ctx, "ET ÇA MARCHE.", M.W / 2, 250, { size: 40, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: M.p(t, tMarche, 0.5) });
      const p = M.p(t, t55 - 0.2, 1.4, M.e.outQuart);
      M.counter(ctx, 0, 55, p, M.W / 2, 560, { size: 260, w: 900, al: "center", pre: "+", suf: " %", col: p >= 1 ? M.ICE : C.white, a: M.p(t, t55 - 0.3, 0.3) });
      M.txt(ctx, "VENTES DE DIAMANTS AUX ÉTATS-UNIS · 1938 → 1941", M.W / 2, 650, { size: 32, w: 800, ls: 4, al: "center", a: M.p(t, t41 + 0.4, 0.5) });
      M.source(ctx, "Source : rapport N.W. Ayer (1941) cité par E. J. Epstein", M.p(t, t55, 0.6));
      const ap = M.p(t, tPhrase - 0.3, 0.4);
      if (ap > 0) {
        M.veil(ctx, ap, { max: 0.97 });
        M.txt(ctx, "IL MANQUE ENCORE…", M.W / 2, 460, { size: 34, w: 600, fam: "t", ls: 10, al: "center", col: C.beige, a: ap });
        M.chars(ctx, "UNE PHRASE.", M.W / 2, 600, t, tPhrase, { size: 120, w: 900, ls: 10, al: "center", stagger: 0.05 });
      }
    },
  });
})();
