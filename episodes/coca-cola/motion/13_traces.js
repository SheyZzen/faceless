// PARTIE 13 — LES TRACES SUR LA CARTE : le sucre (NYT 2015), l'eau (Plachimada, Kerala), la géopolitique (Russie, 8 mars 2022).
/* global M */
(() => {
  const C = M.C, c = M.cues("13"), S = M.scene["13"];
  M.music("traces", S.start - 0.3, M.scene["14"].start + 0.4, -3, 1.6, 1.4);    // nappes sombres, plus discrètes
  const DARK = (ctx, t) => M.look(ctx, "cold", t, 0.5);

  // 13.1 — La version brillante → les traces sur la carte -----------------------------------------------------------------------
  const tTra = c("des traces sur la carte");
  M.sfx("drone_low", S.start, -12, { len: 8, fo: 2 });
  M.sfx("impact_soft", tTra + 0.2, -8);
  M.shot({
    t0: S.start - 0.05, tin: { type: "black", dur: 0.9 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0c0d" });
      const cam = M.cam(20, 15, 1700);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { land: "#1a1b1c" });
      const pts = [[[78.5, 22], "LE SUCRE"], [[76.7, 10.7], "L'EAU"], [[37.6, 55.7], "LA GÉOPOLITIQUE"]];
      const r = M.rng(4), n = Math.floor(50 * M.p(t, tTra - 0.4, 2.0));
      for (let k = 0; k < n; k++) { const [x, y] = M.proj(-150 + r() * 300, -40 + r() * 100, cam); M.circle(ctx, x, y, 6 + r() * 10, { fill: M.COKE, a: 0.35 }); }
      void pts;
      M.txt(ctx, "LA VERSION BRILLANTE DU JEU…", M.W / 2, 330, { size: 40, w: 300, ls: 5, al: "center", col: C.beige, a: M.env(t, S.start + 0.2, tTra - 0.6, 0.5, 0.4), shadow: 12 });
      M.txt(ctx, "UN JEU QUI RECOUVRE LA PLANÈTE", M.W / 2, 330, { size: 40, w: 700, ls: 4, al: "center", a: M.p(t, tTra - 0.5, 0.5), shadow: 12 });
      M.txt(ctx, "LAISSE DES TRACES", M.W / 2, 430, { size: 76, w: 900, ls: 6, al: "center", col: M.COKE, a: M.p(t, tTra, 0.4), shadow: 14 });
      M.chapter(ctx, t, S.start + 0.2, 11, "Les traces sur la carte");
      DARK(ctx, t);
    },
  });

  // 13.2 — Problème n°1 : le sucre ; NYT 2015 ; Global Energy Balance Network ; exercice ≫ alimentation -----------------------------
  const tSuc = c("Premier problème"), tNYT = c("En 2015"), tGEB = c("Global Energy Balance Network"), tExe = c("le manque d'exercice"), tAli = c("l'alimentation");
  const tChe = c("Les chercheurs ont assuré"), tPes = c("assez puissante pour peser");
  M.sfx("whoosh_soft", tSuc - 0.4, -10);
  M.sfx("paper", tNYT, -9);
  M.sfx("typewriter", tGEB - 0.1, -12);
  M.shot({
    t0: tSuc - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0c0d", grid: true });
      M.txt(ctx, "PROBLÈME N°1", 150, 170, { size: 28, w: 700, ls: 8, col: M.COKE, a: M.p(t, tSuc, 0.4) });
      M.txt(ctx, "LE SUCRE", 150, 260, { size: 90, w: 900, ls: 4, a: M.p(t, c("le sucre"), 0.4) });
      M.txt(ctx, "au centre des débats sur l'obésité et le diabète", 152, 310, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("l'obésité"), 0.5) });
      // cubes de sucre
      for (let k = 0; k < 7; k++) M.cube(ctx, 1240 + (k % 4) * 110, 210 + Math.floor(k / 4) * 100, 70, M.p(t, c("le sucre") + k * 0.08, 0.4, M.e.outBack));
      const an = M.p(t, tNYT - 0.2, 0.5);
      if (an > 0) {
        M.card(ctx, 150, 400, 1620, 220, an, { fill: "rgba(20,21,22,.95)", accent: M.COKE });
        M.icon(ctx, "newspaper", 240, 510, 70, { col: C.white, a: an });
        M.txt(ctx, "2015 · LE NEW YORK TIMES RÉVÈLE", 320, 480, { size: 30, w: 700, ls: 3, col: C.beige, a: an });
        M.txt(ctx, "COCA-COLA FINANÇAIT UN RÉSEAU DE SCIENTIFIQUES", 320, 540, { size: 40, w: 900, ls: 1, a: M.p(t, c("finançait un réseau"), 0.4) });
        M.txt(ctx, "« Global Energy Balance Network »", 322, 590, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tGEB, 0.4) });
      }
      // la balance : exercice (lourd) vs alimentation (léger)
      const ab = M.p(t, tExe - 0.3, 0.5);
      if (ab > 0) {
        const tilt = 0.18 * M.p(t, tAli, 0.8, M.e.outBack);
        ctx.save(); ctx.globalAlpha *= ab; ctx.translate(M.W / 2, 760); ctx.rotate(-tilt);
        M.line(ctx, -420, 0, 420, 0, { col: C.beige, w: 5 });
        M.txt(ctx, "LE MANQUE D'EXERCICE", -420, -20, { size: 30, w: 900, ls: 1, a: 1 });
        M.txt(ctx, "L'ALIMENTATION", 420, -20, { size: 30, w: 700, ls: 1, al: "right", col: C.grey, a: M.p(t, tAli - 0.1, 0.4) });
        ctx.restore();
        ctx.save(); ctx.globalAlpha *= ab; ctx.fillStyle = C.beige; ctx.beginPath(); ctx.moveTo(M.W / 2, 770); ctx.lineTo(M.W / 2 - 30, 830); ctx.lineTo(M.W / 2 + 30, 830); ctx.fill(); ctx.restore();
      }
      const ac = M.p(t, tChe - 0.2, 0.5);
      if (ac > 0) {
        ctx.save(); ctx.fillStyle = `rgba(11,12,13,${0.97 * ac})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "Les chercheurs : l'entreprise ne contrôlait pas leur travail.", M.W / 2, 400, { size: 34, w: 500, fam: "t", al: "center", col: C.beige, a: ac });
        M.txt(ctx, "MAIS L'IMAGE EST RESTÉE", M.W / 2, 520, { size: 56, w: 900, ls: 4, al: "center", a: M.p(t, c("l'image est restée"), 0.4) });
        M.txt(ctx, "une marque assez puissante pour peser sur le débat autour de son propre produit", M.W / 2, 600, { size: 30, w: 500, fam: "t", al: "center", col: M.COKE, a: M.p(t, tPes - 0.3, 0.5) });
      }
      DARK(ctx, t);
    },
  });

  // 13.3 — Problème n°2 : l'eau ; Plachimada, Kerala ; nappes ; 2004 sécheresse ; 2017 licence ; indemnisation ------------------------
  const tEau = c("Deuxième problème"), tIl = c("il faut de l'eau"), tPla = c("Plachimada"), tNap = c("les nappes phréatiques"), t04 = c("en 2004"), t17 = c("En 2017"), tInd = c("une indemnisation");
  M.sfx("whoosh_soft", tEau - 0.4, -10);
  M.sfx("pop", tPla, -9);
  M.sfx("stamp", t04 + 0.2, -9);
  M.sfx("stamp", t17 + 0.2, -9);
  M.shot({
    t0: tEau - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { base: "#0b0c0d" });
      const a1 = M.env(t, s.t0, tPla - 0.4, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "PROBLÈME N°2", M.W / 2, 330, { size: 28, w: 700, ls: 8, al: "center", col: M.COKE, a: a1 });
        M.txt(ctx, "L'EAU", M.W / 2, 460, { size: 140, w: 900, ls: 8, al: "center", a: a1 });
        M.txt(ctx, "pour vendre de l'eau sucrée, il faut de l'eau", M.W / 2, 540, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, tIl - 0.6, 0.5) });
      }
      const am = M.p(t, tPla - 0.4, 0.6);
      if (am > 0) {
        const cam = M.camPath(t, [[tPla - 0.4, M.cam(78, 20, 6000)], [tPla + 1.2, M.cam(76.5, 10.5, 16000)]], M.e.inOutCubic);
        ctx.save(); ctx.globalAlpha *= am; M.map(ctx, cam, { hl: { [M.ID.IN]: "#262a2c" } }); ctx.restore();
        const [x, y] = M.proj(...M.CITY.kerala, cam);
        M.pin(ctx, x, y, t, tPla, { label: "PLACHIMADA", sub: "Kerala, Inde", size: 32, col: M.COKE, a: am });
        // nappe phréatique qui baisse (coupe)
        const ag = M.p(t, tNap - 0.4, 0.5);
        if (ag > 0) {
          M.rrect(ctx, 1300, 330, 520, 380, 10, { fill: "rgba(14,15,16,.94)", stroke: "#333", w: 2, a: ag });
          const lvl = 420 + 180 * M.p(t, tNap, 1.6, M.e.inOutSine);
          ctx.save(); ctx.globalAlpha *= ag; ctx.fillStyle = "#3a3026"; ctx.fillRect(1320, 350, 480, 340);
          ctx.fillStyle = "#2b5a78"; ctx.fillRect(1320, lvl, 480, 690 - lvl); ctx.restore();
          M.icon(ctx, "factory", 1560, 380, 56, { col: M.COKE, a: ag });
          M.line(ctx, 1560, 410, 1560, lvl + 20, { col: C.beige, w: 3, a: ag });
          M.txt(ctx, "ACCUSATIONS : NAPPES QUI BAISSENT, EAU POLLUÉE", 1560, 750, { size: 22, w: 800, al: "center", a: ag });
          M.txt(ctx, "début des années 2000", 1560, 785, { size: 22, w: 500, fam: "t", al: "center", col: C.beige, a: ag });
        }
        const tl = [["2004", "L'USINE CESSE SA PRODUCTION", "en pleine sécheresse", t04], ["2017", "L'ENTREPRISE RENONCE À SA LICENCE", "", t17], ["AUJOURD'HUI", "DES HABITANTS ATTENDENT UNE INDEMNISATION", "selon la presse indienne", tInd - 0.8]];
        tl.forEach(([y0, l, sub, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4);
          if (a <= 0) return;
          ctx.save(); ctx.fillStyle = `rgba(11,12,13,${0.85 * a})`; ctx.fillRect(100, 720 + i * 0, 0, 0); ctx.restore();
          M.txt(ctx, y0, 150, 170 + i * 80, { size: 34, w: 900, col: M.COKE, a, shadow: 10 });
          M.txt(ctx, l, 420, 170 + i * 80, { size: 30, w: 800, ls: 1, a, shadow: 10 });
          if (sub) M.txt(ctx, sub, 422, 200 + i * 80, { size: 20, w: 500, fam: "t", col: C.beige, a, shadow: 8 });
        });
      }
      DARK(ctx, t);
    },
  });

  // 13.4 — Troisième chose : géopolitique ; 8 mars 2022, Russie ; un message politique -----------------------------------------------
  const tGeo = c("la géopolitique"), t22 = c("Le 8 mars 2022"), tSus = c("suspendre ses activités"), tMsg = c("c'est un message politique");
  M.sfx("radio_old", tGeo - 0.2, -12);
  M.sfx("stamp_big", tSus + 0.4, -7);
  M.sfx("impact", tMsg + 0.3, -8);
  M.shot({
    t0: c("Troisième chose") - 0.3, tin: { type: "whip", dur: 0.55 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0c0d" });
      const cam = M.cam(60, 55, 2600);
      M.graticule(ctx, cam);
      const out = M.p(t, tSus + 0.3, 0.6);
      M.map(ctx, cam, { hl: { [M.ID.UA]: "#2f3a4a" }, land: "#1a1b1c" });
      M.txt(ctx, "PROBLÈME N°3 · LA GÉOPOLITIQUE", 150, 170, { size: 34, w: 900, ls: 4, a: M.p(t, tGeo - 0.2, 0.4), shadow: 12 });
      M.txt(ctx, "8 MARS 2022", 150, 270, { size: 80, w: 900, ls: 4, col: M.COKE, a: M.p(t, t22, 0.4), shadow: 14 });
      M.txt(ctx, "après l'invasion de l'Ukraine", 152, 320, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, c("l'invasion de l'Ukraine") - 0.2, 0.4), shadow: 10 });
      const [mx, my] = M.proj(37.6, 55.75, cam);
      M.glow(ctx, mx, my, 260, "rgba(179,36,31,.45)", out);
      M.pin(ctx, mx, my, t, t22 + 0.6, { label: "RUSSIE", size: 26, col: M.COKE });
      const [rx, ry] = M.proj(85, 64, cam);
      M.stampTxt(ctx, t, tSus + 0.4, "ACTIVITÉS SUSPENDUES", rx, ry, { size: 54, rot: -0.07 });
      const am = M.p(t, tMsg - 0.4, 0.5);
      if (am > 0) {
        ctx.save(); ctx.fillStyle = `rgba(11,12,13,${0.85 * am})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "QUAND UNE MARQUE DE SODA QUITTE UN PAYS…", M.W / 2, 400, { size: 40, w: 300, ls: 3, al: "center", col: C.beige, a: am });
        M.txt(ctx, "PAS UNE DÉCISION COMMERCIALE", M.W / 2, 510, { size: 50, w: 900, ls: 3, al: "center", col: C.dim, a: am });
        M.txt(ctx, "UN MESSAGE POLITIQUE", M.W / 2, 610, { size: 76, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tMsg + 0.2, 0.4) });
      }
      DARK(ctx, t);
    },
  });

  // 13.5 — Le paradoxe : plus le jeu réussit, moins elle peut prétendre ne vendre qu'une boisson -----------------------------------
  const tPar = c("Vous voyez le paradoxe"), tPlus = c("Plus le jeu réussit");
  M.sfx("heartbeat", tPar, -9);
  M.shot({
    t0: tPar - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0c0d", glow: "rgba(179,36,31,0.10)" });
      M.txt(ctx, "LE PARADOXE", M.W / 2, 300, { size: 44, w: 700, ls: 10, al: "center", col: C.beige, a: M.p(t, tPar, 0.5) });
      const p = M.p(t, tPlus, 2.2, M.e.inOutSine);
      // deux barres : réussite ↑, « juste une boisson » ↓
      M.rrect(ctx, 640, 760 - 360 * p, 180, 360 * p + 1, 6, { fill: M.COKE, a: M.p(t, tPlus - 0.1, 0.4) });
      M.rrect(ctx, 1100, 760 - 360 * (1 - p), 180, 360 * (1 - p) + 1, 6, { fill: C.beige, a: M.p(t, tPlus - 0.1, 0.4) });
      M.txt(ctx, "LE JEU RÉUSSIT", 730, 820, { size: 30, w: 900, ls: 2, al: "center", a: M.p(t, tPlus, 0.4) });
      M.txt(ctx, "« JUSTE UNE BOISSON »", 1190, 820, { size: 30, w: 900, ls: 2, al: "center", a: M.p(t, c("ne vendre qu'une boisson") - 0.5, 0.4) });
    },
  });
})();
