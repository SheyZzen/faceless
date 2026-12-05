// PARTIE 03 — À TRENTE JOURS DE LA FAILLITE : le NV1 (échec), le contrat Sega, la vérité dite à Sega, 5 M$,
// la RIVA 128 (1997, 1 million en 4 mois), « nous sommes à 30 jours de la faillite ».
/* global M */
(() => {
  const C = M.C, c = M.cues("03"), S = M.scene["03"], G = M.GREEN, R = M.C.redHi;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3.2, "PIÈCE N°2");

  // 3.1 — Pièce n°2 ; le NV1, milieu des années 90 : un échec ; technique différente ; les jeux et les ventes ne suivent pas --
  const tNV1 = c("s'appelle le NV1"), tEch = c("c'est un échec"), tTec = c("une technique de dessin"), tJeu = c("Les jeux ne suivent pas"), tVen = c("les ventes non plus");
  M.sfx("stamp_big", S.start + 0.5, -6);
  M.sfx("impact", tEch, -7);
  M.sfx("market_crash", tVen, -10);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.piece(ctx, t, S.start + 0.1, 2, "Le premier produit", { hold: 2.4 });
      const a = M.p(t, tNV1 - 0.2, 0.5);
      if (a <= 0) return;
      tag(ctx, t);
      M.chip(ctx, 520, 470, 1.1, { p: a, col: "#8a8780", label: "NV1" });
      M.txt(ctx, "MILIEU DES ANNÉES 90", 520, 760, { size: 28, w: 700, ls: 5, al: "center", col: C.beige, a });
      M.stampTxt(ctx, t, tEch, "ÉCHEC", 520, 470, { size: 90 });
      M.facts(ctx, t, [["pencil", "UNE TECHNIQUE DE DESSIN À PART", tTec], ["gamepad-2", "LES JEUX NE SUIVENT PAS", tJeu], ["trending-down", "LES VENTES NON PLUS", tVen, true]], 1000, 360, { size: 34, step: 110 });
    },
  });

  // 3.2 — Contrat Sega (console) ; la puce part dans la mauvaise direction ; il dit la vérité ; « ne nous laissez pas mourir » -
  const tSeg = c("un contrat avec Sega"), tMau = c("la mauvaise direction"), tRar = c("quelque chose de rare"), tVer = c("la vérité"), tMar = c("ne marchera pas pour vous"), tMou = c("ne nous laissez pas mourir");
  M.sfx("paper", tSeg, -10);
  M.sfx("glitch", tMau, -10);
  M.sfx("typewriter", tMar - 0.1, -12);
  M.sfx("heartbeat", tMou - 0.2, -9, { len: 3, fo: 1 });
  M.shot({
    t0: tSeg - 0.4, tin: { type: "push", dir: "left", dur: 0.55 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      // contrat
      const ac = M.p(t, tSeg - 0.2, 0.5, M.e.outBack);
      ctx.save(); ctx.globalAlpha *= ac; ctx.translate(480, 500); ctx.rotate(-0.04);
      M.rrect(ctx, -250, -300, 500, 600, 6, { fill: "#e7e1d3" });
      M.txt(ctx, "CONTRAT", -200, -220, { size: 44, w: 900, ls: 6, col: "#1a1918" });
      M.txt(ctx, "NVIDIA × SEGA", -200, -160, { size: 32, w: 800, ls: 2, col: "#3a3630" });
      M.txt(ctx, "puce graphique d'une future console", -200, -115, { size: 22, w: 500, fam: "t", col: "#5b5448" });
      for (let k = 0; k < 9; k++) M.rrect(ctx, -200, -60 + k * 34, 400 - (k % 3) * 60, 10, 5, { fill: "#c4bba8" });
      ctx.restore();
      // flèche qui part de travers
      const am = M.p(t, tMau - 0.2, 0.8);
      if (am > 0) {
        M.curve(ctx, [900, 640], [1400, 300], -0.35, am, { col: R, w: 6, arrow: true });
        M.txt(ctx, "MAUVAISE DIRECTION", 1080, 720, { size: 34, w: 900, ls: 3, col: R, a: am });
      }
      const av = M.p(t, tRar - 0.2, 0.4);
      if (av > 0) {
        M.veil(ctx, av, { max: 0.97 });
        M.txt(ctx, "IL VA VOIR SEGA ET DIT LA VÉRITÉ", M.W / 2, 300, { size: 44, w: 900, ls: 3, al: "center", col: C.beige, a: M.p(t, tVer - 0.6, 0.4) });
        M.txt(ctx, "« Notre technologie ne marchera pas pour vous.", M.W / 2, 470, { size: 54, w: 800, al: "center", a: M.p(t, tMar - 0.4, 0.5) });
        M.txt(ctx, "Mais s'il vous plaît, ne nous laissez pas mourir. »", M.W / 2, 560, { size: 54, w: 800, al: "center", col: G, a: M.p(t, tMou - 0.9, 0.5) });
        M.txt(ctx, "(récit de Jensen Huang)", M.W / 2, 650, { size: 26, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, tMou, 0.5) });
      }
    },
  });

  // 3.3 — Sega investit 5 M$ ; la RIVA 128 (1997) ; 1 million d'unités en 4 mois ; NVIDIA est sauvée -----------------------------
  const t5 = c("d'investir 5 millions"), tVie = c("maintient l'entreprise en vie"), tRiva = c("la RIVA 128"), t97 = c("Sortie en 1997"), tMil = c("Plus d'un million"), tSau = c("NVIDIA est sauvée");
  M.sfx("cash_register", t5 + 0.4, -8);
  M.sfx("heartbeat", tVie, -12, { len: 2.5, fo: 1 });
  M.sfx("electric_zap", tRiva, -9);
  M.sfx("tick_roll", tMil, -10);
  M.sfx("impact_big", tSau, -6);
  M.shot({
    t0: t5 - 0.6, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(125,182,58,0.08)" });
      tag(ctx, t);
      const a1 = M.env(t, t5 - 0.3, tRiva - 0.3, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "SEGA INVESTIT", M.W / 2, 300, { size: 40, w: 800, ls: 8, al: "center", col: C.beige, a: a1 });
        M.counter(ctx, 0, 5, M.p(t, t5, 0.8), M.W / 2, 520, { size: 220, w: 900, al: "center", suf: " M$", col: G, a: a1 });
        // électrocardiogramme qui repart
        const pe = M.p(t, tVie - 0.3, 1.6, M.e.lin);
        if (pe > 0) {
          const pts = []; for (let i = 0; i <= 60; i++) { const u = i / 60, k = (u * 6) % 1; pts.push([u, 0.5 + (k > 0.45 && k < 0.5 ? 0.45 : k > 0.5 && k < 0.55 ? -0.35 : 0)]); }
          M.chartLine(ctx, pts, 460, 640, 1000, 160, pe, { col: G, w: 4, a: a1 });
        }
      }
      const a2 = M.p(t, tRiva - 0.2, 0.5);
      if (a2 > 0) {
        M.chip(ctx, 520, 460, 1.1, { p: a2, glow: 0.5, label: "RIVA 128" });
        M.txt(ctx, "1997", 1050, 370, { size: 110, w: 900, ls: 4, a: M.p(t, t97 - 0.1, 0.4) });
        M.txt(ctx, "+ D'1 MILLION", 1050, 520, { size: 80, w: 900, ls: 2, col: G, a: M.p(t, tMil - 0.1, 0.4) });
        M.txt(ctx, "D'UNITÉS EN 4 MOIS", 1052, 580, { size: 36, w: 800, ls: 3, a: M.p(t, tMil + 0.4, 0.4) });
        M.stampTxt(ctx, t, tSau, "SAUVÉE", 1240, 740, { size: 70, col: G });
      }
    },
  });

  // 3.4 — « Nous sommes à 30 jours de la faillite » ; depuis plus de 30 ans ; même à 5 000 milliards ; obsession --------------------
  const tPhr = c("la même phrase"), t30 = c("à 30 jours de la faillite"), tAns = c("depuis plus de 30 ans"), t5000 = c("même à 5 000 milliards"), tObs = c("Notez cette obsession");
  M.sfx("clock_tick", tPhr, -10, { len: 8, fo: 1.5 });
  M.sfx("impact", t30 + 0.2, -7);
  M.sfx("stamp_big", tObs + 0.3, -7);
  M.subOff(t30 - 0.1, t30 + 2.2);
  M.shot({
    t0: tPhr - 0.4, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      tag(ctx, t);
      M.txt(ctx, "LA PHRASE QUE JENSEN HUANG RÉPÈTE À SES ÉQUIPES", M.W / 2, 250, { size: 32, w: 800, ls: 4, al: "center", col: C.beige, a: M.p(t, tPhr, 0.5) });
      const a = M.p(t, t30 - 0.3, 0.4);
      // compte à rebours J-30
      const d = Math.max(0, 30 - Math.floor(M.p(t, t30 + 2.4, 6, M.e.lin) * 0));
      M.txt(ctx, `J-${d}`, M.W / 2, 520, { size: 240, w: 900, ls: 6, al: "center", col: R, a });
      M.txt(ctx, "« NOUS SOMMES À 30 JOURS DE LA FAILLITE »", M.W / 2, 640, { size: 50, w: 900, ls: 2, al: "center", a: M.p(t, t30, 0.4) });
      M.txt(ctx, "DEPUIS PLUS DE 30 ANS", 560, 780, { size: 38, w: 900, ls: 3, al: "center", col: C.beige, a: M.p(t, tAns - 0.1, 0.4) });
      M.txt(ctx, "MÊME À 5 000 MILLIARDS", 1360, 780, { size: 38, w: 900, ls: 3, al: "center", col: G, a: M.p(t, t5000 - 0.1, 0.4) });
      M.stampTxt(ctx, t, tObs + 0.3, "OBSESSION", 1500, 380, { size: 54 });
      M.source(ctx, "Jensen Huang, cité par Fortune (déc. 2025)", M.p(t, t30 + 0.5, 0.5));
    },
  });
})();
