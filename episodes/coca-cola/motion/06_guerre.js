// PARTIE 06 — ROBERT WOODRUFF ET LA GUERRE : « à portée de main du désir », 5 cents, 64 usines, 5 milliards ; règle n°3.
/* global M */
(() => {
  const C = M.C, c = M.cues("06"), S = M.scene["06"];
  const tR3 = c("Règle numéro trois");
  M.music("guerre", S.start + 0.2, M.scene["07"].start + 0.8, 2, 1.0, 1.5);   // partie épique : lit musical plus présent
  M.sfx("achievement", tR3 - 0.05, -2);

  // 6.1 — 1923 : joueur 3, Robert Woodruff ; « à portée de main du désir » ---------------------------------------
  const tDes = c("à la portée de main du désir"), tTrad = c("Traduction");
  M.sfx("whoosh_soft", S.start + 0.2, -10);
  M.shot({
    t0: S.start - 0.05, tin: { type: "push", dir: "left", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.player(ctx, t, c("troisième joueur"), 3, "ROBERT WOODRUFF", "le fils du banquier · 1923", 160, 200);
      M.txt(ctx, "IL LA DIRIGERA PENDANT DES DÉCENNIES", 165, 520, { size: 28, w: 700, ls: 3, col: C.beige, a: M.p(t, c("pendant des décennies"), 0.5) });
      const aq = M.p(t, tDes - 0.6, 0.6);
      if (aq > 0) {
        M.txt(ctx, "«", 1110, 400, { size: 160, w: 900, col: M.COKE, a: aq });
        M.words(ctx, "TOUJOURS À PORTÉE", 1190, 360, t, tDes - 0.4, { size: 54, w: 900, stagger: 0.12 });
        M.words(ctx, "DE MAIN DU DÉSIR »", 1190, 430, t, tDes + 0.2, { size: 54, w: 900, stagger: 0.12, hl: ["DÉSIR"] });
        M.txt(ctx, "formule qu'on lui attribue", 1192, 480, { size: 24, w: 500, fam: "t", col: C.grey, a: aq });
      }
      const at = M.p(t, tTrad, 0.4);
      ["PARTOUT", "TOUT LE TEMPS", "QUAND VOUS AVEZ SOIF"].forEach((w, i) => {
        const tm = [c("partout"), c("tout le temps"), c("au moment précis")][i];
        M.txt(ctx, w, 1190, 640 + i * 70, { size: 46, w: 900, ls: 2, col: i === 2 ? M.COKE : C.white, a: at * M.p(t, tm - 0.1, 0.4) });
      });
      M.chapter(ctx, t, S.start + 0.2, 5, "Le troisième joueur");
    },
  });

  // 6.2 — 1941 : la guerre ; 5 cents pour chaque homme en uniforme, où qu'il soit -----------------------------------------
  const t41 = c("en 1941"), tGue = c("entrent en guerre"), t5 = c("5 cents"), tCout = c("quel que soit le coût");
  M.sfx("radio_old", t41 - 0.3, -10);
  M.sfx("snare_roll", tGue - 0.4, -8);
  M.sfx("impact_big", t5 + 0.4, -6);
  M.shot({
    t0: c("Et en 1941") - 0.3, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.big(ctx, t, t41, "1941", { y: 360, size: 200, kicker: "LA MEILLEURE OCCASION POSSIBLE" });
      M.txt(ctx, "LES ÉTATS-UNIS ENTRENT EN GUERRE", M.W / 2, 450, { size: 40, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tGue, 0.4) });
      const a5 = M.p(t, c("chaque homme en uniforme") - 0.2, 0.5);
      if (a5 > 0) {
        M.icon(ctx, "medal", 560, 680, 120, { col: C.beige, a: a5 });
        M.txt(ctx, "CHAQUE HOMME EN UNIFORME", 640, 650, { size: 40, w: 900, ls: 2, a: a5 });
        M.txt(ctx, "UNE BOUTEILLE POUR", 640, 720, { size: 40, w: 300, ls: 3, col: C.beige, a: M.p(t, t5 - 0.4, 0.4) });
        M.txt(ctx, "5 ¢", 1150, 735, { size: 120, w: 900, col: M.COKE, a: M.p(t, t5, 0.4, M.e.outBack) });
        M.txt(ctx, "où qu'il soit dans le monde · quel que soit le coût", 640, 790, { size: 28, w: 500, fam: "t", col: C.grey, a: M.p(t, tCout - 0.5, 0.5) });
      }
    },
  });

  // 6.3 — Les bateaux, les fronts ; elle le fait : 64 usines, Afrique du Nord / Europe / Pacifique ; 5 milliards -----------------------
  const tBat = c("les bateaux servent"), tFait = c("elle le fait"), t64 = c("64 usines"), t5m = c("5 milliards");
  const fronts = [[[5, 34], "AFRIQUE DU NORD", c("en Afrique du Nord")], [[8, 49], "EUROPE", c("en Europe")], [[150, -8], "PACIFIQUE", c("dans le Pacifique")]];
  M.sfx("ship_horn", tBat, -12);
  M.sfx("impact", tFait + 0.2, -6);
  fronts.forEach((f) => M.sfx("pop", f[2], -9));
  M.sfx("tick_roll", t5m - 0.2, -10);
  M.shot({
    t0: c("faut bien mesurer") - 0.3, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(-30, 30, 2300)], [t64, M.cam(40, 20, 1900)]], M.e.inOutSine);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.US]: "#3a2f24" } });
      const us = [-77, 38.9];
      fronts.forEach(([ll, lab, tm]) => {
        M.route(ctx, cam, us, ll, M.p(t, tm - 0.3, 1.0), { col: M.COKE, w: 3, bend: 0.2, dot: true });
        const [x, y] = M.proj(...ll, cam);
        M.pin(ctx, x, y, t, tm + 0.5, { label: lab, size: 24, col: M.COKE });
      });
      const ab = M.env(t, tBat - 0.2, tFait, 0.4, 0.3);
      M.txt(ctx, "DES CHARS, DES MUNITIONS… ET DU SODA ?", M.W / 2, 170, { size: 40, w: 900, ls: 3, al: "center", a: ab, shadow: 14 });
      M.txt(ctx, "ELLE LE FAIT.", M.W / 2, 170, { size: 56, w: 900, ls: 6, al: "center", col: M.COKE, a: M.p(t, tFait, 0.3) * (1 - M.p(t, t64 - 0.4, 0.3)), shadow: 14 });
      const a64 = M.p(t, t64 - 0.2, 0.4);
      M.counter(ctx, 0, 64, M.p(t, t64 - 0.2, 0.9), 230, 240, { size: 120, w: 900, a: a64, shadow: 16 });
      M.txt(ctx, "USINES D'EMBOUTEILLAGE EXPÉDIÉES", 236, 290, { size: 26, w: 700, ls: 2, col: C.beige, a: a64, shadow: 8 });
      const ab5 = M.p(t, t5m - 0.3, 0.4);
      if (ab5 > 0) {
        ctx.save(); ctx.fillStyle = `rgba(16,16,16,${0.7 * ab5})`; ctx.fillRect(0, 600, M.W, 300); ctx.restore();
        M.counter(ctx, 0, 5, M.p(t, t5m - 0.3, 1.0), M.W / 2 - 40, 790, { size: 140, w: 900, al: "right", pre: "> ", a: ab5 });
        M.txt(ctx, "MILLIARDS DE BOUTEILLES", M.W / 2, 760, { size: 50, w: 900, ls: 2, a: ab5 });
        M.txt(ctx, "bues par les soldats américains (selon l'entreprise)", M.W / 2, 810, { size: 26, w: 500, fam: "t", col: C.beige, a: ab5 });
      }
    },
  });

  // 6.4 — Vous avez 20 ans… le goût de la maison ---------------------------------------------------------------------------------
  const tSol = c("mettez-vous à la place"), t20 = c("Vous avez 20 ans"), tMai = c("le goût de la maison");
  M.sfx("swell", tMai - 0.8, -10);
  M.shot({
    t0: tSol - 0.4, tin: { type: "black", dur: 0.9 }, post: { grain: 0.13 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#120f0c", glow: "rgba(200,150,100,0.16)" });
      M.dust(ctx, t, { n: 70, a: 0.3 });
      M.txt(ctx, "VOUS AVEZ 20 ANS", M.W / 2, 330, { size: 60, w: 900, ls: 6, al: "center", a: M.p(t, t20, 0.6) });
      M.txt(ctx, "à des milliers de kilomètres de chez vous", M.W / 2, 400, { size: 34, w: 300, al: "center", col: C.beige, a: M.p(t, c("des milliers de kilomètres"), 0.6) });
      M.bottle(ctx, M.W / 2, 610, 0.48, M.p(t, c("dans votre main"), 1.2, M.e.inOutSine), { col: C.beige, w: 4, ribs: 0.6 });
      M.chars(ctx, "LE GOÛT DE LA MAISON", M.W / 2, 860, t, tMai, { size: 64, w: 900, ls: 4, al: "center", stagger: 0.03, col: M.COKE });
      M.look(ctx, "warm", t, 0.5);
    },
  });

  // 6.5 — Après la guerre, les usines restent ; moitié des bénéfices à l'étranger ; règle n°3 ; « presque » -------------------
  const tFin = c("quand la guerre se termine"), tMoi = c("la moitié des bénéfices"), tPres = c("Enfin, presque");
  M.sfx("whoosh_soft", tFin - 0.4, -10);
  M.sfx("heartbeat", tPres, -8);
  M.shot({
    t0: tFin - 0.3, tin: { type: "fade", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.cam(10, 20, 2050);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { land: "#1f1f1f" });
      const r = M.rng(21), n = Math.floor(80 * M.p(t, c("aux quatre coins"), 2.0));
      for (let k = 0; k < n; k++) {
        const [x, y] = M.proj(-150 + r() * 300, -35 + r() * 95, cam);
        M.icon(ctx, "factory", x, y, 22, { col: M.COKE, a: 0.85 });
      }
      M.txt(ctx, "LES USINES SONT DÉJÀ SUR PLACE", M.W / 2, 160, { size: 42, w: 900, ls: 3, al: "center", a: M.p(t, c("déjà sur place"), 0.5), shadow: 14 });
      const am = M.env(t, tMoi - 0.2, tR3 - 0.1, 0.5, 0.3);
      if (am > 0) {
        ctx.save(); ctx.fillStyle = `rgba(16,16,16,${0.75 * am})`; ctx.fillRect(0, 560, M.W, 340); ctx.restore();
        M.circle(ctx, 560, 730, 110, { fill: "#2a2a2a", a: am });
        ctx.save(); ctx.globalAlpha *= am; ctx.fillStyle = M.COKE; ctx.beginPath(); ctx.moveTo(560, 730);
        ctx.arc(560, 730, 110, -Math.PI / 2, -Math.PI / 2 + Math.PI * M.p(t, tMoi, 0.8)); ctx.closePath(); ctx.fill(); ctx.restore();
        M.txt(ctx, "LA MOITIÉ DES BÉNÉFICES NETS", 730, 710, { size: 46, w: 900, ls: 2, a: am });
        M.txt(ctx, "vient de l'étranger · fin des années 1960", 730, 765, { size: 30, w: 500, fam: "t", col: C.beige, a: am });
      }
      M.unlock(ctx, t, tR3 - 0.05, 3, "ÊTRE PARTOUT");
      M.hud(ctx, t, { score: "5 MD BOUTEILLES", rules: t > tR3 ? 3 : 2, hot: 2, t0: tR3 - 1 });
      const ap = M.p(t, tPres - 0.1, 0.5);
      if (ap > 0) {
        ctx.save(); ctx.fillStyle = `rgba(8,8,8,${0.8 * ap})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "LA CARTE EST ENTIÈREMENT DÉCOUVERTE…", M.W / 2, 470, { size: 46, w: 300, ls: 4, al: "center", col: C.beige, a: ap });
        M.txt(ctx, "ENFIN, PRESQUE.", M.W / 2, 580, { size: 80, w: 900, ls: 6, al: "center", col: M.COKE, a: M.p(t, tPres, 0.4) });
        M.txt(ctx, "de l'autre côté du front…", M.W / 2, 670, { size: 32, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("de l'autre côté"), 0.5) });
      }
    },
  });
})();
