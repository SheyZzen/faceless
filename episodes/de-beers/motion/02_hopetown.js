// PARTIE 02 — LE CAILLOU D'HOPETOWN : Eureka (1867), Étoile d'Afrique du Sud (1869), la ruée, la ferme De Beer, le Big Hole, le problème.
/* global M */
(() => {
  const C = M.C, c = M.cues("02"), S = M.scene["02"];
  M.music("hopetown", S.start - 0.3, M.scene["03"].start + 1.0, 0, 1.2, 1.6);
  const SA = (z) => M.cam(24.5, -29.2, z);

  // 2.1 — Afrique du Sud, Hopetown, fleuve Orange -----------------------------------------------------------------------
  const tAf = c("Afrique du Sud"), tHope = c("Hopetown"), tOr = c("fleuve Orange");
  M.sfx("whoosh_soft", S.start - 0.2, -9);
  M.sfx("pop", tHope + 0.1, -9);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(20, 5, 2600)], [tHope, SA(14000)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.ZA]: "#3a2c22" } });
      const [x, y] = M.proj(...M.CITY.hopetown, cam);
      M.pin(ctx, x, y, t, tHope, { label: "HOPETOWN", sub: "Afrique du Sud", col: M.ACCENT });
      M.txt(ctx, "FLEUVE ORANGE", x - 40, y + 90, { size: 24, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tOr, 0.5), shadow: 8 });
      M.chapter(ctx, t, s.t0 + 0.3, 1, "Le caillou d'Hopetown");
    },
  });

  // 2.2 — Vers 1867 : Erasmus Jacobs, 15 ans ; un jouet → un diamant de plus de 21 carats : l'Eureka ------------------------------
  const t67 = c("Vers 1867"), tEr = c("Erasmus Jacobs"), tJou = c("un jouet"), tGeo = c("pour le géologue"), t21 = c("21 carats"), tEu = c("l'Eureka");
  M.sfx("whoosh_fast", t67 - 0.3, -10);
  M.sfx("diamond_ting", t21, -7);
  M.sfx("shimmer", tEu, -9);
  M.shot({
    t0: t67 - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(120,90,60,0.18)" });
      M.look(ctx, "warm", t, 0.4);
      M.big(ctx, t, t67, "VERS 1867", { x: 150, y: 330, al: "left", size: 120 });
      M.person(ctx, t, tEr - 0.2, "LE GARÇON", "ERASMUS JACOBS", "15 ans · près de Hopetown", 150, 420);
      // caillou → diamant
      const g = M.p(t, tGeo, 0.7);
      ctx.save(); ctx.globalAlpha *= M.p(t, tJou - 0.4, 0.5) * (1 - g); ctx.fillStyle = "#5a5650";
      ctx.beginPath(); ctx.ellipse(1400, 450, 110, 80, 0.3, 0, 7); ctx.fill(); ctx.restore();
      M.txt(ctx, "UN JOUET ?", 1400, 650, { size: 46, w: 900, ls: 4, al: "center", col: C.beige, a: M.env(t, tJou, tGeo + 0.3, 0.4, 0.3) });
      M.diamond(ctx, 1400, 400, 1.1, M.p(t, tGeo, 0.9), { fill: true, a: g, glint: t - tGeo });
      M.txt(ctx, "PLUS DE 21 CARATS", 1400, 660, { size: 56, w: 900, ls: 3, al: "center", a: M.p(t, t21 - 0.1, 0.5) });
      M.txt(ctx, "« L'EUREKA »", 1400, 740, { size: 44, w: 700, ls: 8, al: "center", col: M.ICE, a: M.p(t, tEu, 0.5) });
      M.source(ctx, "Sources : GIA ; Wikipedia (Eureka Diamond) — date discutée : 1866 ou 1867", M.p(t, t21, 0.6));
    },
  });

  // 2.3 — 1869 : l'Étoile d'Afrique du Sud ; la ruée ---------------------------------------------------------------------------
  const t69 = c("en 1869"), tBerg = c("un berger"), tEt = c("L'étoile d'Afrique du Sud"), tRuee = c("c'est la ruée"), tMil = c("des milliers de chercheurs");
  M.sfx("diamond_ting", tEt, -8);
  M.sfx("impact", tRuee + 0.2, -8);
  M.sfx("crowd", tMil, -16, { len: 4 });
  M.musicLift(tRuee, tMil + 2.5, 3);
  M.shot({
    t0: t69 - 0.4, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a1 = M.env(t, t69, tRuee - 0.1, 0.4, 0.4);
      M.big(ctx, t, t69, "1869", { y: 380, size: 160 });
      M.facts(ctx, t, [["user", "UN BERGER", tBerg]], 760, 520, { size: 36 });
      M.diamond(ctx, M.W / 2, 700, 0.6, M.p(t, tEt - 0.1, 0.8), { fill: true, glint: t, a: a1 });
      M.txt(ctx, "L'ÉTOILE D'AFRIQUE DU SUD", M.W / 2, 860, { size: 42, w: 900, ls: 4, al: "center", col: M.ICE, a: a1 * M.p(t, tEt, 0.5) });
      M.veil(ctx, M.p(t, tRuee - 0.1, 0.3), { max: 1 });
      const a2 = M.p(t, tRuee - 0.1, 0.4);
      if (a2 > 0) {
        const r = M.rng(5), pr = M.p(t, tRuee, 3.5, M.e.inOutSine);
        for (let i = 0; i < 260; i++) {
          const ang = r() * 6.283, d0 = 900 + r() * 500, d = d0 * (1 - pr * (0.6 + r() * 0.35));
          M.circle(ctx, M.W / 2 + Math.cos(ang) * d, 520 + Math.sin(ang) * d * 0.55, 3, { fill: C.beige, a: a2 * 0.8 });
        }
        M.glow(ctx, M.W / 2, 520, 160, "rgba(207,227,234,.35)", a2);
        M.chars(ctx, "LA RUÉE", M.W / 2, 560, t, tRuee, { size: 140, w: 900, ls: 14, al: "center" });
        M.txt(ctx, "DES MILLIERS DE CHERCHEURS", M.W / 2, 660, { size: 38, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tMil, 0.5) });
      }
    },
  });

  // 2.4 — La ferme des frères De Beer ; vendue en 1871 ; il ne reste que leur nom --------------------------------------------------
  const tNord = c("Un peu plus au nord"), tFr = c("deux frères"), tTrouve = c("On trouve des diamants"), t71 = c("En 1871"),
    tDisp = c("Ils disparaissent"), tNom = c("Il ne reste que leur nom");
  M.sfx("whoosh_soft", tNord - 0.4, -10);
  M.sfx("stamp", t71 + 0.6, -9);
  M.sfx("magic_hit", tNom + 0.8, -10);
  M.shot({
    t0: tNord - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, SA(14000)], [tFr, M.cam(26.5, -29.0, 16000)]]);
      M.map(ctx, cam, { hl: { [M.ID.ZA]: "#2e2620" }, a: 0.5 });
      const [x, y] = M.proj(...M.CITY.kimberley, cam);
      M.pin(ctx, x, y, t, tNord + 0.3, { col: M.ACCENT });
      const a = M.p(t, tFr - 0.2, 0.6, M.e.outBack);
      M.card(ctx, 1000, 250, 760, 420, a, { accent: M.ACCENT });
      M.txt(ctx, "LA FERME DES FRÈRES DE BEER", 1050, 320, { size: 30, w: 900, ls: 3, a });
      [["DIEDERIK", 1180], ["JOHANNES", 1560]].forEach(([n, xx], i) => {
        const ai = M.p(t, tFr + 0.4 + i * 0.4, 0.5) * (1 - 0.7 * M.p(t, tDisp, 0.8));
        ctx.save(); ctx.globalAlpha *= ai; ctx.fillStyle = "#2a2826";
        ctx.beginPath(); ctx.arc(xx, 400, 38, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(xx, 510, 70, 60, 0, Math.PI, 0); ctx.fill(); ctx.restore();
        M.txt(ctx, n, xx, 560, { size: 26, w: 800, ls: 3, al: "center", a: ai });
      });
      M.txt(ctx, "ON Y TROUVE DES DIAMANTS", 1380, 630, { size: 30, w: 700, ls: 3, al: "center", col: M.ICE, a: M.env(t, tTrouve, t71, 0.4, 0.3) });
      M.stampTxt(ctx, t, t71 + 0.6, "VENDUE · 1871", 1380, 620, { size: 46 });
      const an = M.p(t, tNom, 0.5);
      if (an > 0) {
        M.veil(ctx, an * 0.9, { max: 1 });
        const o = { size: 160, w: 900, ls: 14 }, wDB = M.measure(ctx, "DE BEER", o), wS = M.measure(ctx, "S", o), x0 = M.W / 2 - (wDB + wS) / 2;
        M.chars(ctx, "DE BEER", x0, 560, t, tNom, { ...o, stagger: 0.04 });
        M.txt(ctx, "S", x0 + wDB, 560, { size: 160, w: 900, col: M.ACCENT, a: M.p(t, tNom + 0.9, 0.4) });
        M.txt(ctx, "IL NE RESTE QUE LEUR NOM", M.W / 2, 680, { size: 32, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, tNom + 0.4, 0.5) });
      }
    },
  });

  // 2.5 — Le Big Hole : creusé à la main 1871-1914, environ 2 700 kg de diamants ---------------------------------------------------
  const tCol = c("une petite colline"), tTrou = c("devient un trou"), tPioche = c("à la pioche"), tEntre = c("Entre 1871 et 1914"),
    tBig = c("le Big Hole"), t2700 = c("2 700 kilos");
  M.sfx("pickaxe", tPioche - 0.2, -9);
  M.sfx("pickaxe", tPioche + 1.8, -12);
  M.sfx("tick_roll", t2700 - 0.3, -11);
  M.sfx("impact", t2700 + 1.0, -8);
  M.shot({
    t0: tCol - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(120,90,60,0.12)" });
      const ground = 360, cx = 700;
      const dig = M.p(t, tTrou, 0.6) * 0.15 + M.p(t, tEntre, 5.5, M.e.inOutSine) * 0.85;
      // colline puis trou (coupe)
      ctx.save(); ctx.fillStyle = "#3a3229";
      ctx.beginPath(); ctx.moveTo(100, ground); ctx.lineTo(cx - 420, ground);
      const hill = 1 - M.p(t, tTrou, 0.8);
      ctx.quadraticCurveTo(cx, ground - 160 * hill, cx + 420, ground);
      ctx.lineTo(1300, ground); ctx.lineTo(1300, 860); ctx.lineTo(100, 860); ctx.closePath(); ctx.fill();
      if (dig > 0) {
        ctx.fillStyle = C.black; ctx.beginPath(); ctx.moveTo(cx - 330 * Math.min(1, dig * 1.4), ground);
        ctx.lineTo(cx - 140 * dig, ground + 470 * dig); ctx.lineTo(cx + 140 * dig, ground + 470 * dig); ctx.lineTo(cx + 330 * Math.min(1, dig * 1.4), ground); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#6a5a48"; ctx.lineWidth = 2; ctx.stroke();
      }
      ctx.restore();
      const r = M.rng(9);
      for (let i = 0; i < 40; i++) M.icon(ctx, "pickaxe", 160 + r() * 1100, ground - 30 - r() * 20, 30, { col: C.beige, a: M.p(t, tPioche + r(), 0.4) * 0.8 });
      M.txt(ctx, "DES DIZAINES DE MILLIERS D'HOMMES", 700, 230, { size: 34, w: 800, ls: 3, al: "center", a: M.p(t, c("Des dizaines de milliers"), 0.5) });
      M.txt(ctx, "1871 → 1914", 1600, 330, { size: 64, w: 900, al: "center", a: M.p(t, tEntre, 0.5) });
      M.txt(ctx, "LE BIG HOLE", 1600, 420, { size: 54, w: 900, ls: 6, al: "center", col: M.ICE, a: M.p(t, tBig, 0.5) });
      M.txt(ctx, "KIMBERLEY · CREUSÉ À LA MAIN", 1600, 470, { size: 24, w: 600, fam: "t", ls: 4, al: "center", col: C.beige, a: M.p(t, tBig + 0.3, 0.5) });
      const p = M.p(t, t2700 - 0.2, 1.4, M.e.outQuart);
      M.counter(ctx, 0, 2700, p, 1600, 640, { size: 110, w: 900, al: "center", suf: " KG", a: M.p(t, t2700 - 0.2, 0.3) });
      M.txt(ctx, "DE DIAMANTS (ENVIRON)", 1600, 700, { size: 30, w: 700, ls: 5, al: "center", col: C.beige, a: M.p(t, t2700 + 0.6, 0.5) });
      M.source(ctx, "Source : Encyclopædia Britannica (Big Hole) — ~2 722 kg", M.p(t, t2700, 0.6));
    },
  });

  // 2.6 — Le problème : cher parce que rare… mais beaucoup, trop ; plus on creuse, plus les prix baissent ; fermer le robinet ----------
  const tPb = c("le premier problème"), tCher = c("c'est cher parce que"), tBeau = c("il y en a beaucoup", { end: true }), tTrop = c("trop"),
    tPlus = c("Plus on creuse"), tBais = c("les prix baissent"), tPierre = c("une pierre comme une autre"), tRob = c("fermer le robinet");
  M.sfx("whoosh_soft", tPb - 0.5, -10);
  M.musicCut(tBeau + 0.05, tTrop + 0.15, { fi: 0.4 });
  M.sfx("impact_big", tTrop + 0.05, -8);
  M.sfx("price_drop", tBais - 0.1, -8);
  M.sfx("vault", tRob + 0.5, -10);
  M.shot({
    t0: tPb - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 5 });
      M.txt(ctx, "PROBLÈME N°1", 150, 250, { size: 28, w: 700, fam: "t", ls: 8, col: M.ACCENT, a: M.p(t, tPb, 0.5) });
      M.words(ctx, "CHER PARCE QUE RARE", 150, 340, t, tCher, { size: 64, w: 900, ls: 3, hl: ["RARE"] });
      // gemmes qui inondent la zone droite
      const flood = M.p(t, tBeau - 0.6, 2.8, M.e.inCubic), r = M.rng(3);
      for (let i = 0; i < 160 * flood; i++) M.gem(ctx, 1000 + r() * 800, 220 + r() * 300, 10 + r() * 8, { col: M.ICE, a: 0.7 });
      M.txt(ctx, "TROP.", 1400, 600, { size: 120, w: 900, ls: 10, al: "center", col: M.ACCENT, a: M.p(t, tTrop, 0.3) });
      // courbe des prix
      const pc = M.p(t, tPlus, 2.5, M.e.inOutCubic), x0 = 150, y0 = 470, w = 700, h = 300;
      M.line(ctx, x0, y0 + h, x0 + w, y0 + h, M.p(t, tPlus - 0.2, 0.4), { col: "#444", w: 2 });
      M.curve(ctx, [x0, y0 + 30], [x0 + w, y0 + h - 30], -0.12, pc, { col: M.ACCENT, w: 6, arrow: true });
      M.txt(ctx, "PRIX", x0, y0 + 10, { size: 22, w: 700, fam: "t", ls: 5, col: C.grey, a: M.p(t, tPlus, 0.4) });
      M.txt(ctx, "PLUS ON CREUSE, PLUS LES PRIX BAISSENT", x0, y0 + h + 60, { size: 30, w: 800, ls: 2, a: M.p(t, tBais, 0.5) });
      const ar = M.p(t, tPierre - 0.2, 0.5);
      if (ar > 0) {
        M.veil(ctx, ar, { max: 0.94 });
        M.txt(ctx, "UNE PIERRE COMME UNE AUTRE ?", M.W / 2, 380, { size: 40, w: 600, fam: "t", ls: 4, al: "center", col: C.beige, a: ar * M.p(t, tPierre, 0.4) });
        M.icon(ctx, "droplets", M.W / 2, 520, 120, { col: M.ICE, a: M.p(t, tRob - 0.2, 0.5) });
        M.chars(ctx, "FERMER LE ROBINET", M.W / 2, 720, t, tRob, { size: 90, w: 900, ls: 8, al: "center", stagger: 0.03 });
      }
    },
  });
})();
