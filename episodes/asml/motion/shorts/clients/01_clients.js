// SHORT NATIF VERTICAL (1080×1920) — « Ses clients ont payé pour la sauver » (partie 08)
/* global M */
(() => {
  const C = M.C, c = M.cues("08"), CX = M.W / 2;

  // V1 — 2012 : l'EUV engloutit des milliards, la machine n'est toujours pas prête ------------------------------------------------------
  const t12 = c("En 2012"), tEng = c("engloutit des milliards"), tPre = c("toujours pas prête");
  M.sfx("coins", tEng + 0.3, -13);
  M.shot({
    t0: t12 - 0.3,
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.txt(ctx, "2012", CX, 420, { size: 220, w: 900, ls: 12, al: "center" });
      const p = M.p(t, tEng - 0.4, 3.0, M.e.inOutSine);
      M.rrect(ctx, 140, 560, 800, 50, 8, { stroke: "#4a4844", w: 2, a: M.p(t, tEng - 0.4, 0.4) });
      M.rrect(ctx, 145, 565, 790 * (1 - 0.85 * p), 40, 6, { fill: C.red, a: M.p(t, tEng - 0.4, 0.4) });
      M.txt(ctx, "L'EUV ENGLOUTIT", CX, 760, { size: 70, w: 900, ls: 3, al: "center", a: M.p(t, tEng, 0.5) });
      M.txt(ctx, "DES MILLIARDS", CX, 850, { size: 70, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tEng + 0.4, 0.5) });
      M.txt(ctx, "et la machine n'est toujours pas prête", CX, 1000, { size: 40, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tPre, 0.5) });
    },
  });

  // V2 — Une idée inhabituelle : faire payer ses propres clients. Intel, TSMC, Samsung acceptent --------------------------------------------
  const tInh = c("assez inhabituel"), tPay = c("de payer"), tAcc = c("Intel, TSMC et Samsung");
  M.sfx("impact", tPay + 0.2, -8); M.sfx("chime_chain", tAcc + 0.2, -10);
  M.shot({
    t0: c("Alors ASML fait") - 0.3, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = 1 - M.p(t, tAcc - 0.3, 0.3);
      M.txt(ctx, "UNE IDÉE INHABITUELLE", CX, 330, { size: 50, w: 300, ls: 6, al: "center", col: C.beige, a: M.p(t, tInh - 0.6, 0.5) * a1 });
      M.chars(ctx, "FAIRE PAYER", CX, 560, t, tPay - 1.2, { size: 120, w: 900, al: "center", stagger: 0.03, a: a1 });
      M.chars(ctx, "SES CLIENTS", CX, 700, t, tPay - 0.6, { size: 120, w: 900, al: "center", stagger: 0.03, col: C.red, a: a1 });
      ["INTEL", "TSMC", "SAMSUNG"].forEach((l, i) => {
        const a = M.p(t, tAcc + i * 0.3, 0.4, M.e.outBack), y = 420 + i * 200;
        M.rrect(ctx, CX - 300, y - 75, 600, 140, 12, { fill: "#1b1b1b", stroke: "#4a4844", w: 2, a });
        M.txt(ctx, l, CX, y + 22, { size: 70, w: 900, ls: 8, al: "center", a });
      });
      M.txt(ctx, "ACCEPTENT", CX, 1080, { size: 70, w: 900, ls: 8, al: "center", col: C.red, a: M.p(t, tAcc + 1.1, 0.5) });
    },
  });

  // V3 — 23 % de l'entreprise pour 3,85 Md€, + 1,38 Md€ pour la recherche ----------------------------------------------------------------
  const t23 = c("23 %"), t385 = c("3,85"), t138 = c("1,38");
  M.sfx("cash_register", t385 + 0.6, -9); M.sfx("coins", t138 + 0.4, -11);
  M.shot({
    t0: c("Ensemble, ils") - 0.3, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const ap = M.p(t, c("Ensemble, ils"), 0.4);
      M.circle(ctx, CX, 470, 230, { fill: "#1b1b1b", stroke: "#3a3a3a", w: 2, a: ap });
      ctx.save(); ctx.globalAlpha *= ap; ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(CX, 470);
      ctx.arc(CX, 470, 230, -Math.PI / 2, -Math.PI / 2 + 0.23 * Math.PI * 2 * M.p(t, t23, 0.8)); ctx.closePath(); ctx.fill(); ctx.restore();
      M.txt(ctx, "23 %", CX, 500, { size: 100, w: 900, al: "center", a: M.p(t, t23, 0.5) });
      M.txt(ctx, "D'ASML", CX, 760, { size: 40, w: 800, ls: 6, al: "center", col: C.beige, a: ap });
      M.txt(ctx, "3,85 MD€", CX, 930, { size: 120, w: 900, al: "center", a: M.p(t, t385, 0.5) });
      M.txt(ctx, "+ 1,38 MD€ POUR LA RECHERCHE", CX, 1040, { size: 44, w: 900, ls: 2, al: "center", col: C.red, a: M.p(t, t138, 0.5) });
      M.txt(ctx, "Source : ASML, 2012", CX, 1120, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a: ap });
    },
  });

  // V4 — 3 géants concurrents sauvent leur fournisseur. Pourquoi ? -------------------------------------------------------------------------
  const tRef = c("Réfléchissez"), tConc = c("concurrents entre eux"), tSau = c("pour sauver"), tPou = c("Pourquoi");
  M.sfx("heartbeat", tPou - 0.3, -10);
  M.shot({
    t0: tRef - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.txt(ctx, "3 GÉANTS DES PUCES", CX, 380, { size: 80, w: 900, ls: 3, al: "center", a: M.p(t, tRef + 0.8, 0.5) });
      M.txt(ctx, "CONCURRENTS ENTRE EUX", CX, 480, { size: 54, w: 800, ls: 3, al: "center", col: C.grey, a: M.p(t, tConc, 0.5) });
      M.txt(ctx, "PAIENT POUR SAUVER", CX, 660, { size: 70, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tSau, 0.5) });
      M.txt(ctx, "LEUR FOURNISSEUR", CX, 750, { size: 70, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tSau + 0.5, 0.5) });
      const aq = M.p(t, tPou - 0.2, 0.5, M.e.outBack);
      M.txt(ctx, "?", CX, 1100, { size: 300 * (0.8 + 0.2 * aq), w: 900, al: "center", a: aq });
    },
  });

  // V5 — Sans cette machine, la loi de Moore s'arrête… et leur avenir avec ------------------------------------------------------------------
  const tSans = c("Sans cette machine"), tAve = c("leur avenir avec");
  M.sfx("impact_big", tSans + 0.2, -7); M.sfx("tape_stop", tAve + 0.4, -9);
  M.shot({
    t0: c("Tout simplement") - 0.3, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.14)" });
      M.txt(ctx, "SANS CETTE", CX, 380, { size: 90, w: 900, ls: 4, al: "center", a: M.p(t, tSans, 0.5) });
      M.txt(ctx, "MACHINE", CX, 490, { size: 90, w: 900, ls: 4, al: "center", a: M.p(t, tSans + 0.3, 0.5) });
      M.chars(ctx, "LA LOI DE MOORE", CX, 700, t, tSans + 0.9, { size: 90, w: 900, al: "center", stagger: 0.03, col: C.red });
      M.chars(ctx, "S'ARRÊTE", CX, 820, t, tSans + 1.4, { size: 110, w: 900, al: "center", stagger: 0.04, col: C.red });
      M.txt(ctx, "… et leur avenir avec", CX, 1000, { size: 48, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAve, 0.5) });
    },
  });
})();
