// PARTIE 08 — LE PRIX DU PARI : 2012, les clients paient (23 % pour 3,85 Md€ + 1,38 Md€), Cymer (2013, ~3,1 Md€),
// août 2019 : première puce de smartphone gravée en EUV ; 1997 → 2019 : plus de vingt ans ; personne d'autre à l'arrivée.
/* global M */
(() => {
  const C = M.C, c = M.cues("08"), S = M.scene["08"];
  const tE = M.enterPart("08");

  // 8.1 — 2012 : l'EUV engloutit des milliards ; la machine n'est toujours pas prête. ASML demande à ses clients de payer ---------------
  const tEng = c("engloutit des milliards"), tPre = c("toujours pas prête"), tInh = c("assez inhabituel"), tPay = c("de payer");
  M.sfx("coins", tEng + 0.3, -13); M.sfx("impact", tPay + 0.2, -8);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.08)" });
      M.txt(ctx, "2012", 150, 250, { size: 110, w: 900, ls: 6, a: M.p(t, tE, 0.5) });
      const p = M.p(t, tEng - 0.4, 3.0, M.e.inOutSine);                    // jauge de dépenses qui se vide
      M.rrect(ctx, 150, 360, 760, 40, 6, { stroke: "#4a4844", w: 2 });
      M.rrect(ctx, 154, 364, 752 * (1 - 0.85 * p), 32, 4, { fill: C.red });
      M.txt(ctx, "L'EUV ENGLOUTIT DES MILLIARDS", 150, 460, { size: 40, w: 900, ls: 2, a: M.p(t, tEng, 0.5) });
      M.txt(ctx, "et la machine n'est toujours pas prête pour les usines", 152, 510, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tPre, 0.5) });
      const ai = M.p(t, tInh - 0.2, 0.5);
      M.txt(ctx, "UNE IDÉE INHABITUELLE :", 1100, 420, { size: 30, w: 600, fam: "t", ls: 4, col: C.beige, a: ai });
      M.txt(ctx, "FAIRE PAYER", 1100, 540, { size: 84, w: 900, ls: 3, a: M.p(t, tPay - 0.3, 0.5) });
      M.txt(ctx, "SES CLIENTS", 1100, 640, { size: 84, w: 900, ls: 3, col: C.red, a: M.p(t, tPay, 0.5) });
    },
  });

  // 8.2 — Intel, TSMC, Samsung acceptent : 23 % pour 3,85 Md€ + 1,38 Md€ pour la recherche -----------------------------------------------
  const tAcc = c("Intel, TSMC et Samsung"), t23 = c("23 %"), t385 = c("3,85"), t138 = c("1,38");
  M.sfx("chime_chain", tAcc + 0.2, -10); M.sfx("cash_register", t385 + 0.6, -9); M.sfx("coins", t138 + 0.4, -11);
  M.shot({
    t0: tAcc - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      ["INTEL", "TSMC", "SAMSUNG"].forEach((l, i) => {
        const a = M.p(t, tAcc + i * 0.35, 0.4, M.e.outBack), y = 290 + i * 120;
        M.rrect(ctx, 150, y - 50, 360, 84, 8, { fill: "#1b1b1b", stroke: "#4a4844", w: 1.5, a });
        M.txt(ctx, l, 330, y + 6, { size: 40, w: 900, ls: 4, al: "center", a });
        M.curve(ctx, [520, y - 8], [800, 470], 0.1, M.p(t, t23 - 0.4 + i * 0.1, 0.6), { col: C.red, w: 3, arrow: i === 1 });
      });
      M.txt(ctx, "ACCEPTENT", 330, 700, { size: 40, w: 900, ls: 6, al: "center", col: C.red, a: M.p(t, tAcc + 1.2, 0.5) });
      const ap = M.p(t, t23 - 0.2, 0.5);
      M.circle(ctx, 1040, 470, 210, { fill: "#1b1b1b", stroke: "#3a3a3a", w: 2, a: ap });
      ctx.save(); ctx.globalAlpha *= ap; ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(1040, 470);
      ctx.arc(1040, 470, 210, -Math.PI / 2, -Math.PI / 2 + 0.23 * Math.PI * 2 * M.p(t, t23, 0.8)); ctx.closePath(); ctx.fill(); ctx.restore();
      M.txt(ctx, "23 %", 1040, 490, { size: 80, w: 900, al: "center", a: M.p(t, t23, 0.5) });
      M.txt(ctx, "D'ASML", 1040, 720, { size: 30, w: 800, ls: 4, al: "center", col: C.beige, a: ap });
      M.stat(ctx, t, t385, "3,85", "MILLIARDS D'EUROS", { x: 1330, y: 420, size: 120, al: "left" });
      M.stat(ctx, t, t138, "+ 1,38", "MILLIARD POUR LA RECHERCHE", { x: 1330, y: 680, size: 90, al: "left", col: C.beige, usize: 28 });
      M.source(ctx, "Source : ASML, 2012 (déclaration à la SEC)", ap);
    },
  });

  // 8.3 — Trois géants concurrents sauvent le projet de leur fournisseur. Pourquoi ? Sans cette machine, la loi de Moore s'arrête -------------
  const tRef = c("Réfléchissez"), tConc = c("concurrents entre eux"), tSau = c("pour sauver"), tPou = c("Pourquoi"), tSans = c("Sans cette machine"), tAve = c("leur avenir avec");
  M.sfx("impact_big", tSans + 0.2, -7);
  M.shot({
    t0: tRef - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      const a1 = 1 - M.p(t, tPou - 0.3, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "3 GÉANTS DES PUCES", M.W / 2, 330, { size: 70, w: 900, ls: 4, al: "center", a: M.p(t, tRef + 0.5, 0.5) * a1 });
        M.txt(ctx, "CONCURRENTS ENTRE EUX", M.W / 2, 430, { size: 44, w: 800, ls: 4, al: "center", col: C.grey, a: M.p(t, tConc, 0.5) * a1 });
        M.txt(ctx, "PAIENT POUR SAUVER LEUR FOURNISSEUR", M.W / 2, 560, { size: 54, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tSau, 0.5) * a1 });
      }
      const a2 = M.p(t, tPou - 0.2, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "POURQUOI ?", M.W / 2, 300, { size: 44, w: 300, ls: 10, al: "center", col: C.beige, a: a2 });
        M.txt(ctx, "SANS CETTE MACHINE", M.W / 2, 450, { size: 70, w: 900, ls: 4, al: "center", a: M.p(t, tSans, 0.5) });
        M.chars(ctx, "LA LOI DE MOORE S'ARRÊTE", M.W / 2, 580, t, tSans + 1.0, { size: 84, w: 900, ls: 4, al: "center", stagger: 0.03, col: C.red });
        M.txt(ctx, "… et leur avenir avec", M.W / 2, 680, { size: 38, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAve, 0.5) });
      }
    },
  });

  // 8.4 — 2013 : rachat de Cymer (San Diego), la source de lumière, ~3,1 Md€ : la pièce la plus difficile --------------------------------------
  const tArg = c("Avec cet argent"), t13 = c("en 2013"), tCym = c("Cymer"), tSD = c("San Diego"), t31 = c("3,1 milliards"), tDif = c("la pièce la plus difficile");
  M.sfx("whoosh_fast", tCym - 0.3, -10); M.sfx("lock_click", t31 + 0.8, -8);
  M.shot({
    t0: tArg - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      const cam = M.camPath(t, [[tArg, M.cam(-40, 40, 1900)], [tSD + 0.8, M.cam(-117.16, 32.9, 14000)]]);
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.map(ctx, cam, { hl: { [M.ID.US]: "#22201e" }, land: "#191919" });
      const [x, y] = M.proj(-117.16, 32.72, cam);
      M.pin(ctx, x, y, t, tSD, { label: "SAN DIEGO", sub: "Californie", size: 34, al: "right", dx: -24 });
      M.txt(ctx, "2013", 150, 250, { size: 100, w: 900, ls: 6, a: M.p(t, t13, 0.5) });
      const ac = M.p(t, tCym - 0.1, 0.5, M.e.outBack);
      M.card(ctx, 1080, 300, 680, 360, ac, { accent: C.red });
      M.kicker(ctx, "RACHAT", 1120, 370, ac);
      M.txt(ctx, "CYMER", 1120, 460, { size: 84, w: 900, ls: 6, a: ac });
      M.txt(ctx, "le fabricant de la source de lumière", 1122, 510, { size: 28, w: 500, fam: "t", col: C.beige, a: ac });
      M.txt(ctx, "≈ 3,1 MD€", 1120, 610, { size: 60, w: 900, ls: 2, col: C.red, a: M.p(t, t31, 0.5) });
      M.txt(ctx, "LA PIÈCE LA PLUS DIFFICILE DE TOUTE LA MACHINE", 150, 830, { size: 32, w: 900, ls: 2, a: M.p(t, tDif, 0.5) });
      M.source(ctx, "Source : ASML, 2013", ac);
    },
  });

  // 8.5 — Encore six ans. Août 2019 : Samsung (Galaxy Note 10), puis TSMC avec Huawei ---------------------------------------------------
  const t6 = c("il faut encore six ans"), t19 = c("En août 2019"), tNote = c("Galaxy Note 10"), tHua = c("TSMC suit avec Huawei");
  M.sfx("tick_roll", t6, -13, { len: 2 }); M.sfx("notification", tNote, -10); M.sfx("notification", tHua + 0.4, -12);
  M.shot({
    t0: t6 - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const y = Math.round(M.lerp(2013, 2019, M.p(t, t6, t19 - t6 + 0.2, M.e.inOutSine)));
      M.txt(ctx, String(y), M.W / 2, 330, { size: 150, w: 900, ls: 8, al: "center", a: M.p(t, t6, 0.4) });
      M.txt(ctx, "AOÛT 2019", M.W / 2, 400, { size: 34, w: 700, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, t19, 0.5) });
      M.phone(ctx, 700, 640, 0.45, { front: true, a: M.p(t, tNote - 0.6, 0.5) });
      M.chip(ctx, 700, 640, 70, { a: M.p(t, tNote - 0.3, 0.5), n: 6, hot: 0.4 });
      M.txt(ctx, "PREMIÈRE PUCE DE SMARTPHONE", 920, 560, { size: 30, w: 700, fam: "t", ls: 3, col: C.beige, a: M.p(t, tNote - 0.8, 0.5) });
      M.txt(ctx, "GRAVÉE À L'EUV", 920, 630, { size: 60, w: 900, ls: 3, col: M.LIGHT, a: M.p(t, tNote - 0.6, 0.5) });
      M.txt(ctx, "Samsung · Galaxy Note 10", 922, 680, { size: 30, w: 600, fam: "t", a: M.p(t, tNote, 0.5) });
      M.txt(ctx, "+ quelques semaines plus tard : TSMC, pour Huawei", 922, 740, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tHua, 0.5) });
      M.source(ctx, "Sources : AnandTech ; Engadget (2019)", M.p(t, tNote, 0.5));
    },
  });

  // 8.6 — 1997 → 2019 : plus de vingt ans de pari ; personne d'autre sur la ligne d'arrivée ------------------------------------------------
  const t97 = c("1997"), t2019 = c("2019", { after: t97 }), tPlus = c("Plus de 20 ans"), tImp = c("disait impossible"), tPers = c("plus personne d'autre"), tArr = c("ligne d'arrivée");
  M.sfx("whoosh_soft", t97, -11); M.sfx("impact", t2019 + 0.2, -9); M.sfx("impact_big", tArr + 0.2, -7);
  M.shot({
    t0: t97 - 0.4, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      const a1 = 1 - M.p(t, tPers - 0.5, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "1997", 360, 470, { size: 140, w: 900, ls: 4, al: "center", a: M.p(t, t97, 0.4) * a1 });
        M.line(ctx, 560, 430, 1360, 430, M.p(t, t97 + 0.3, t2019 - t97, M.e.inOutSine), { col: M.LIGHT, w: 6, a: a1 });
        M.txt(ctx, "2019", 1560, 470, { size: 140, w: 900, ls: 4, al: "center", a: M.p(t, t2019, 0.4) * a1 });
        M.txt(ctx, "PLUS DE 20 ANS", M.W / 2, 620, { size: 80, w: 900, ls: 6, al: "center", col: C.red, a: M.p(t, tPlus, 0.5) * a1 });
        M.txt(ctx, "à miser sur une lumière que tout le monde disait impossible", M.W / 2, 690, { size: 34, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tImp - 1.2, 0.5) * a1 });
      }
      const a2 = M.p(t, tPers - 0.4, 0.6);
      if (a2 > 0) {
        M.line(ctx, 1500, 220, 1500, 820, a2, { col: C.white, w: 4, dash: [16, 12] });
        M.txt(ctx, "ARRIVÉE", 1500, 200, { size: 26, w: 700, fam: "t", ls: 6, al: "center", col: C.beige, a: a2 });
        M.circle(ctx, 1500, 520, 30 * a2, { fill: C.red });
        M.txt(ctx, "ASML", 1430, 530, { size: 44, w: 900, ls: 4, al: "right", a: a2 });
        M.txt(ctx, "PERSONNE D'AUTRE", 160, 470, { size: 70, w: 900, ls: 3, a: M.p(t, tPers, 0.5) });
        M.txt(ctx, "SUR LA LIGNE D'ARRIVÉE", 160, 550, { size: 54, w: 900, ls: 3, col: C.red, a: M.p(t, tArr, 0.5) });
      }
    },
  });
})();
