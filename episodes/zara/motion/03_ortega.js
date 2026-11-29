// PARTIE 03 — AMANCIO ORTEGA : ambiance vintage, frise de vie, du commis à l'entrepreneur.
/* global M */
(() => {
  const C = M.C, c = M.cues("03"), S = M.scene["03"];
  M.music("ortega", S.start - 0.8, M.scene["04"].start + 0.8, -3, 1.5, 1.5);
  const V = (ctx, t, amt = 1) => M.look(ctx, "vintage", t, amt);
  const POST = { grain: 0.14 };

  /** Frise de vie 1930 → 1980 en bas de l'écran ; marks = [[année, label, t]]. */
  const YRS = [1930, 1980], FX0 = 200, FX1 = 1720, FY = 830;
  const yx = (y) => FX0 + (y - YRS[0]) / (YRS[1] - YRS[0]) * (FX1 - FX0);
  const frise = (ctx, t, marks, focus, a = 1) => {
    M.line(ctx, FX0, FY, FX1, FY, 1, { col: C.anth, w: 2, a });
    for (let y = 1930; y <= 1980; y += 10) {
      M.line(ctx, yx(y), FY - 6, yx(y), FY + 6, 1, { col: C.dim, w: 2, a });
      M.txt(ctx, String(y), yx(y), FY + 36, { size: 18, w: 500, fam: "t", al: "center", col: C.dim, a });
    }
    marks.forEach(([y, lab, tm]) => {
      const p = M.p(t, tm, 0.6, M.e.outBack);
      const on = y === focus;
      M.circle(ctx, yx(y), FY, (on ? 9 : 6) * p, { fill: on ? C.red : C.beige, a });
      M.txt(ctx, lab, yx(y), FY - 24, { size: on ? 22 : 18, w: 700, ls: 1, al: "center", col: on ? C.white : C.grey, a: a * p });
    });
  };
  const tBorn = c("naît en 1936"), t14 = c("Vers 14 ans"), t63 = c("En 1963"), t75 = c("en mai 1975");
  const MK = [[1936, "1936", tBorn], [1950, "≈ 14 ANS", t14], [1963, "1963 · GOA", t63], [1975, "1975 · ZARA", t75]];
  const marks = (t) => MK.filter((m) => t >= m[2] - 0.6);

  // 3.1 — Amancio Ortega, né en 1936 -------------------------------------------------------------------
  M.sfx("whoosh_soft", S.start - 0.2, -9);
  M.sfx("typewriter", tBorn + 0.2, -12);
  M.shot({
    t0: S.start - 0.05, tin: { type: "iris", dur: 1.0, x: 960, y: 520 }, post: POST,
    draw(ctx, t) {
      M.bg(ctx, t);
      M.dust(ctx, t, { n: 60, a: 0.3 });
      M.chapter(ctx, t, S.start + 0.3, 2, "Amancio Ortega");
      M.chars(ctx, "AMANCIO ORTEGA", M.W / 2, 470, t, c("Amancio Ortega"), { size: 118, w: 900, ls: 8, al: "center", stagger: 0.04 });
      M.words(ctx, "naît en 1936", M.W / 2, 560, t, tBorn, { size: 44, w: 300, al: "center", hl: ["1936"], stagger: 0.12 });
      M.txt(ctx, "DANS UNE FAMILLE MODESTE", M.W / 2, 625, { size: 24, w: 600, fam: "t", ls: 7, al: "center", col: C.beige, a: M.p(t, c("famille modeste"), 0.6) });
      frise(ctx, t, marks(t), 1936, M.p(t, tBorn, 0.8));
      V(ctx, t);
    },
  });

  // 3.2 — Son père, cheminot -----------------------------------------------------------------------------
  const tPere = c("Son père");
  M.sfx("train", tPere - 0.2, -9);
  M.shot({
    t0: tPere - 0.3, tin: { type: "push", dir: "left", dur: 0.7 }, post: POST,
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const Y = 600, sp = (t - s.t0) * 260;
      // voie ferrée
      ctx.save(); ctx.strokeStyle = "#3a3632"; ctx.lineWidth = 6;
      for (let x = -(sp % 60); x < M.W; x += 60) { ctx.beginPath(); ctx.moveTo(x, Y + 16); ctx.lineTo(x + 26, Y + 16); ctx.stroke(); }
      ctx.restore();
      M.line(ctx, 0, Y + 8, M.W, Y + 8, 1, { col: C.grey, w: 4 });
      // locomotive à vapeur (silhouette)
      const x = M.lerp(-500, 1250, M.p(t, s.t0, s.dur + 0.5, M.e.lin));
      ctx.save(); ctx.translate(x, Y); ctx.fillStyle = "#c8b99d";
      ctx.fillRect(0, -110, 230, 90); ctx.fillRect(170, -170, 90, 150); ctx.fillRect(40, -165, 34, 60);
      ctx.fillRect(-160, -90, 150, 70); ctx.fillRect(-330, -90, 150, 70);
      [[30, -18, 26], [110, -18, 26], [200, -18, 26], [-120, -18, 16], [-50, -18, 16], [-290, -18, 16], [-220, -18, 16]].forEach(([wx, wy, r]) =>
        M.circle(ctx, wx, wy, r, { fill: C.black, stroke: "#c8b99d", w: 5 }));
      ctx.restore();
      for (let i = 0; i < 9; i++) {           // fumée
        const age = ((t * 1.3 + i / 9) % 1);
        M.circle(ctx, x + 57 - age * 220, Y - 180 - age * 140, 20 + age * 60, { fill: "rgba(200,185,157,1)", a: (1 - age) * 0.18 });
      }
      M.words(ctx, "SON PÈRE TRAVAILLE POUR LES CHEMINS DE FER", M.W / 2, 270, t, tPere, { size: 42, w: 800, ls: 2, al: "center", stagger: 0.07 });
      frise(ctx, t, marks(t), 1936, 1);
      V(ctx, t);
    },
  });

  // 3.3 — La Corogne, en Galice ---------------------------------------------------------------------------
  const tFam = c("La famille finit");
  M.sfx("whoosh_soft", tFam - 0.3, -10);
  M.shot({
    t0: tFam - 0.3, tin: { type: "zoom", dur: 0.8 }, post: POST,
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(-3.5, 40.2, 9000)], [c("La Corogne") + 0.3, M.cam(-7.2, 42.9, 28000)]]);
      M.map(ctx, cam, { hl: { [M.ID.ES]: "#3a332b" }, land: "#1c1b1a" });
      const [x, y] = M.proj(...M.CITY.corogne, cam);
      M.glow(ctx, x, y, 220, "rgba(200,185,157,.3)");
      M.pin(ctx, x, y, t, c("La Corogne") - 0.2, { label: "LA COROGNE", sub: "Galice · nord-ouest de l'Espagne", size: 34 });
      M.txt(ctx, "ESPAGNE", ...M.proj(-3.7, 40.0, cam), { size: 40, w: 300, ls: 22, al: "center", col: C.beige, a: 1 - M.p(t, c("La Corogne"), 1) });
      V(ctx, t);
    },
  });

  // 3.4 — 14 ans, commis dans une chemiserie ; il observe ---------------------------------------------------------
  const tObs = c("Il observe"), tColis = c("livre des colis");
  const obs = [["ce que les clients demandent", c("clients demandent")], ["ce qu'ils achètent", c("qu'ils achètent")], ["ce qui reste sur les étagères", c("reste sur les étagères")]];
  M.sfx("paper", tColis, -8);
  M.sfx("pop", tObs, -8);
  obs.forEach((o) => M.sfx("ui_click", o[1], -14));
  M.shot({
    t0: t14 - 0.3, tin: { type: "push", dir: "up", dur: 0.7 }, post: POST,
    draw(ctx, t) {
      M.bg(ctx, t);
      // vitrine de chemiserie
      const X = 1000, Y = 230;
      const a0 = M.p(t, t14, 0.7);
      ctx.save(); ctx.globalAlpha = a0;
      ctx.fillStyle = "#2a2520"; ctx.fillRect(X, Y, 720, 470);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? "#C8B99D" : "#A52A2A"; ctx.fillRect(X - 20 + i * 95, Y - 50, 95, 60); }
      ctx.fillStyle = "#14120f"; ctx.fillRect(X + 40, Y + 70, 640, 340);
      ctx.restore();
      M.txt(ctx, "CHEMISERIE", X + 360, Y + 50, { size: 34, w: 300, ls: 18, al: "center", col: C.beige, a: a0 });
      for (let i = 0; i < 4; i++) M.icon(ctx, "shirt", X + 120 + i * 160, Y + 250, 110, { col: C.white, a: a0 * 0.85 });
      // gauche : 14 ans
      const aL = M.env(t, t14, tObs + 0.2, 0.6, 0.5);
      M.counter(ctx, 0, 14, M.p(t, t14, 0.9), 200, 470, { size: 170, w: 900, a: aL });
      M.txt(ctx, "ANS", 440, 470, { size: 60, w: 300, ls: 6, col: C.beige, a: aL });
      M.txt(ctx, "il quitte l'école", 205, 540, { size: 34, w: 400, fam: "t", col: C.grey, a: aL * M.p(t, c("quitte l'école"), 0.5) });
      M.txt(ctx, "COMMIS", 205, 610, { size: 48, w: 900, ls: 6, a: aL * M.p(t, c("devient commis"), 0.5) });
      const cp = M.p(t, tColis, 1.4, M.e.inOutCubic);
      M.icon(ctx, "package", M.lerp(240, 900, cp), 700, 70, { col: C.beige, a: aL * M.p(t, tColis, 0.3) * (1 - M.p(t, tColis + 1.3, 0.3)) });
      // il observe
      const aO = M.p(t, tObs, 0.6);
      M.icon(ctx, "eye", 260, 300, 100, { col: C.red, a: aO });
      M.txt(ctx, "IL OBSERVE", 340, 318, { size: 52, w: 900, ls: 4, a: aO });
      obs.forEach(([s, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5);
        M.line(ctx, 210, 420 + i * 90, 240, 420 + i * 90, 1, { col: C.red, w: 3, a });
        M.txt(ctx, s, 260, 432 + i * 90, { size: 38, w: 500, fam: "t", a });
      });
      V(ctx, t);
    },
  });

  // 3.5 — Prix du tissu / prix de la chemise -------------------------------------------------------------------
  const tDiff = c("la différence entre");
  M.sfx("impact_soft", c("prix de la chemise") + 0.2, -7);
  M.shot({
    t0: c("Et surtout, il voit") - 0.3, tin: { type: "whip", dur: 0.6 }, post: POST,
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const base = 760;
      const aT = M.p(t, c("prix du tissu"), 0.6), aC = M.p(t, c("prix de la chemise"), 0.6);
      const hT = 170 * M.p(t, c("prix du tissu"), 1.0), hC = 470 * M.p(t, c("prix de la chemise"), 1.2);
      M.rrect(ctx, 640, base - hT, 220, hT, 4, { fill: C.beige, a: aT });
      M.rrect(ctx, 1060, base - hC, 220, hC, 4, { fill: C.white, a: aC });
      M.icon(ctx, "layers", 750, base - hT - 70, 80, { col: C.beige, a: aT });
      M.icon(ctx, "shirt", 1170, base - hC - 70, 80, { col: C.white, a: aC });
      M.txt(ctx, "PRIX DU TISSU", 750, base + 50, { size: 26, w: 700, ls: 3, al: "center", a: aT });
      M.txt(ctx, "PRIX DE LA CHEMISE", 1170, base + 50, { size: 26, w: 700, ls: 3, al: "center", a: aC });
      const ab = M.p(t, c("prix de la chemise") + 0.9, 0.6);
      M.line(ctx, 1320, base - 170, 1320, base - 470, ab, { col: C.red, w: 4 });
      M.line(ctx, 1300, base - 170, 1340, base - 170, ab, { col: C.red, w: 4 });
      M.line(ctx, 1300, base - 470, 1340, base - 470, ab, { col: C.red, w: 4 });
      M.txt(ctx, "LA DIFFÉRENCE", 1370, base - 310, { size: 40, w: 900, ls: 3, col: C.red, a: ab });
      M.txt(ctx, "ET SURTOUT…", M.W / 2, 190, { size: 30, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, tDiff - 1.2, 0.6) });
      V(ctx, t);
    },
  });

  // 3.6 — 1963 : GOA ; Rosalía Mera ----------------------------------------------------------------------------
  const tGoa = c("entreprise, GOA") + 0.3, tRos = c("Rosalía Mera"), tFort = c("plus grandes fortunes");
  M.sfx("impact", tGoa + 0.2, -7);
  M.sfx("stamp", t63 + 0.1, -10);
  M.sfx("whoosh_soft", tRos - 0.5, -10);
  M.shot({
    t0: t63 - 0.3, tin: { type: "push", dir: "left", dur: 0.7 }, post: POST,
    draw(ctx, t) {
      M.bg(ctx, t);
      const shift = M.lerp(440, 0, M.p(t, tRos - 0.6, 1.0, M.e.inOutCubic));
      ctx.save(); ctx.translate(shift, 0);
      M.counter(ctx, 1950, 1963, M.p(t, t63 - 0.1, 0.9, M.e.outQuart), 520, 300, { size: 90, w: 800, col: C.red, al: "center" });
      M.chars(ctx, "GOA", 520, 500, t, tGoa, { size: 220, w: 900, ls: 30, al: "center", stagger: 0.09 });
      M.txt(ctx, "AVEC SON FRÈRE ANTONIO", 520, 580, { size: 26, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, c("son frère Antonio"), 0.6) });
      const aP = M.p(t, c("des peignoirs"), 0.6);
      M.icon(ctx, "shirt", 400, 690, 80, { col: C.grey, a: aP });
      M.txt(ctx, "PEIGNOIRS · ROBES", 520, 705, { size: 26, w: 700, ls: 3, col: C.white, a: aP });
      M.txt(ctx, "surtout pour d'autres marques", 520, 750, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("pour d'autres marques"), 0.6) });
      ctx.restore();
      // Rosalía Mera
      const aR = M.p(t, tRos - 0.2, 0.7);
      if (aR > 0) {
        const X = 1000 + (1 - aR) * 80;
        M.card(ctx, X, 260, 720, 430, aR, { accent: C.red });
        M.icon(ctx, "user-round", X + 110, 380, 110, { col: C.beige, a: aR });
        M.txt(ctx, "ROSALÍA MERA", X + 200, 375, { size: 54, w: 900, ls: 2, a: aR });
        M.txt(ctx, "sa femme de l'époque", X + 200, 420, { size: 26, w: 500, fam: "t", col: C.grey, a: aR });
        M.txt(ctx, "À SES CÔTÉS DÈS LE DÉBUT", X + 60, 530, { size: 28, w: 700, ls: 3, col: C.white, a: aR * M.p(t, c("depuis le début"), 0.5) });
        const aF = M.p(t, tFort, 0.6);
        M.icon(ctx, "crown", X + 85, 615, 56, { col: C.red, a: aF });
        M.txt(ctx, "l'une des plus grandes fortunes d'Espagne", X + 130, 625, { size: 28, w: 500, fam: "t", col: C.beige, a: aF });
      }
      frise(ctx, t, marks(t), 1963, 1);
      V(ctx, t);
    },
  });

  // 3.7 — 12 ans à apprendre le métier ------------------------------------------------------------------------------
  const t12 = c("Pendant 12 ans");
  const learn = [["layers", "LES TISSUS", c("les tissus")], ["scissors", "LES COUPES", c("les coupes")], ["factory", "LES ATELIERS", c("les ateliers")], ["clock", "LES DÉLAIS", c("les délais")]];
  learn.forEach((l) => M.sfx("pop", l[2], -12));
  M.shot({
    t0: t12 - 0.3, tin: { type: "fade", dur: 0.6 }, post: POST,
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.counter(ctx, 0, 12, M.p(t, t12, 1.0), 360, 380, { size: 200, w: 900, al: "center" });
      M.txt(ctx, "ANS", 360, 450, { size: 40, w: 300, ls: 14, al: "center", col: C.beige, a: M.p(t, t12, 0.6) });
      M.txt(ctx, "il apprend le métier de l'intérieur", 360, 510, { size: 26, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("apprend le métier"), 0.6) });
      learn.forEach(([ic, lab, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack);
        const x = 760 + (i % 2) * 520, y = 230 + Math.floor(i / 2) * 260;
        M.rrect(ctx, x, y, 470, 210, 8, { fill: "#1b1a18", stroke: "#34312c", w: 1.5, a });
        M.icon(ctx, ic, x + 90, y + 105, 90, { col: i === 3 ? C.red : C.beige, a });
        M.txt(ctx, lab, x + 170, y + 120, { size: 36, w: 800, ls: 2, a });
      });
      // frise : 1963 → 1975 se remplit
      const fp = M.p(t, t12, 5.5, M.e.inOutSine);
      M.line(ctx, yx(1963), FY, M.lerp(yx(1963), yx(1975), fp), FY, 1, { col: C.red, w: 4 });
      frise(ctx, t, marks(t), 1963, 1);
      V(ctx, t);
    },
  });

  // 3.8 — Mai 1975, rue Juan Flórez ---------------------------------------------------------------------------------
  M.sfx("impact", t75 + 0.3, -6);
  M.sfx("crowd", t75, -18, { len: 6, fo: 1.5 });
  M.shot({
    t0: t75 - 0.3, tin: { type: "push", dir: "left", dur: 0.7 }, post: POST,
    draw(ctx, t) {
      M.bg(ctx, t);
      M.dust(ctx, t, { n: 40, a: 0.25 });
      M.chars(ctx, "MAI 1975", M.W / 2, 330, t, c("mai 1975") - 0.1, { size: 150, w: 900, ls: 12, al: "center", stagger: 0.06, col: C.white });
      M.txt(ctx, "SA PREMIÈRE BOUTIQUE", M.W / 2, 410, { size: 28, w: 600, fam: "t", ls: 9, al: "center", col: C.beige, a: M.p(t, c("première boutique"), 0.5) });
      // plaque de rue émaillée
      const a = M.p(t, c("rue Juan Flórez") - 0.1, 0.6, M.e.outBack);
      if (a > 0) {
        ctx.save(); ctx.translate(M.W / 2, 580); ctx.scale(0.85 + 0.15 * a, 0.85 + 0.15 * a); ctx.globalAlpha = a;
        M.rrect(ctx, -380, -80, 760, 160, 14, { fill: "#1d2a3a" });
        M.rrect(ctx, -366, -66, 732, 132, 10, { stroke: C.white, w: 4 });
        M.txt(ctx, "RÚA JUAN FLÓREZ", 0, 18, { size: 58, w: 700, ls: 3, al: "center" });
        ctx.restore();
      }
      M.txt(ctx, "LA COROGNE", M.W / 2, 720, { size: 28, w: 700, ls: 10, al: "center", col: C.beige, a: M.p(t, c("à La Corogne", { after: t75 }), 0.5) });
      frise(ctx, t, marks(t), 1975, 1);
      V(ctx, t);
    },
  });

  // 3.9 — ZORBA → ZARA ------------------------------------------------------------------------------------------------
  const tZor = c("l'appeler Zorba", { end: true }) - 0.3, tPris = c("déjà pris"), tProche = c("un nom très proche"), tZara = c("retenir : Zara", { end: true }) - 0.35;
  M.sfx("typewriter", tZor - 0.1, -10);
  M.sfx("stamp", tPris + 0.05, -4);
  M.sfx("whoosh_soft", tProche + 0.2, -10);
  M.sfx("impact_big", tZara + 0.05, -5);
  M.shot({
    t0: c("Il voulait l'appeler") - 0.3, tin: { type: "whip", dur: 0.6 }, post: POST,
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      const o = { size: 210, w: 900 };
      const L = 150; // pas entre lettres
      const morph = M.p(t, tProche + 0.2, 1.6, M.e.inOutCubic);
      // ZORBA : positions 0..4 ; ZARA : positions finales 0.5..3.5
      const letters = [
        { ch: "Z", from: 0, to: 0.5, a: 1 },
        { ch: "O", from: 1, to: 1.5, a: 1 - morph },
        { ch: "R", from: 2, to: 2.5, a: 1 },
        { ch: "B", from: 3, to: 3, a: 1 - morph },
        { ch: "A", from: 4, to: 3.5, a: 1 },
        { ch: "A", from: 1.5, to: 1.5, a: morph },
      ];
      const x0 = M.W / 2 - 2 * L;
      const ap = M.p(t, tZor, 0.5);
      letters.forEach((l, i) => {
        const pos = M.lerp(l.from, l.to, morph);
        const final = t > tZara;
        M.txt(ctx, l.ch, x0 + pos * L, 600, { ...o, al: "center", a: ap * l.a, col: final ? C.white : (morph > 0 ? C.beige : C.white) });
      });
      // tampon « déjà pris »
      const sp = M.p(t, tPris, 0.25, M.e.outCubic), sa = 1 - M.p(t, tProche, 0.6);
      if (sp > 0 && sa > 0) {
        ctx.save(); ctx.translate(M.W / 2 + 60, 520); ctx.rotate(-0.16); const sc = 1.6 - 0.6 * sp; ctx.scale(sc, sc);
        ctx.globalAlpha = sp * sa;
        M.rrect(ctx, -270, -70, 540, 140, 8, { stroke: C.red, w: 10 });
        M.txt(ctx, "DÉJÀ PRIS", 0, 30, { size: 84, w: 900, ls: 8, al: "center", col: C.red });
        ctx.restore();
      }
      M.line(ctx, M.W / 2 - 280, 670, M.W / 2 + 280, 670, M.p(t, tZara, 0.8, M.e.outExpo), { col: C.red, w: 6 });
      M.txt(ctx, "COURT · PROCHE · FACILE À RETENIR", M.W / 2, 760, { size: 26, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, c("court, facile"), 0.6) });
      if (t > tZara) M.glow(ctx, M.W / 2, 540, 600, "rgba(165,42,42,.22)", M.p(t, tZara, 0.6));
      V(ctx, t, 1 - M.p(t, tZara, 1.5));
    },
  });

  // 3.10 — Ce qu'il y a derrière : on entre dans la boutique ---------------------------------------------------------------
  const tDer = c("ce qu'il y a derrière");
  M.sfx("riser", tDer - 1.6, -10);
  M.shot({
    t0: c("À ce moment-là") - 0.3, tin: { type: "fade", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const z = 1 + 7 * M.p(t, tDer - 0.3, 2.2, M.e.inCubic);
      const fx = M.W / 2, fy = 650;
      ctx.save(); ctx.translate(fx, fy); ctx.scale(z, z); ctx.translate(-fx, -fy);
      // façade simple
      ctx.fillStyle = "#1b1a19"; ctx.fillRect(560, 270, 800, 560);
      ctx.fillStyle = "#101010"; ctx.fillRect(600, 300, 720, 80);
      M.txt(ctx, "ZARA", M.W / 2, 362, { size: 64, w: 300, ls: 34, al: "center" });
      ctx.fillStyle = "rgba(242,226,196,.16)"; ctx.fillRect(610, 430, 230, 340); ctx.fillRect(1080, 430, 230, 340);
      ctx.fillStyle = "#050505"; ctx.fillRect(880, 450, 160, 370);
      ctx.restore();
      const a = M.env(t, c("personne n'imagine"), tDer + 0.4, 0.6, 0.4);
      M.words(ctx, "Personne n'imagine ce qui va suivre", M.W / 2, 130, t, c("personne n'imagine"), { size: 46, w: 300, al: "center", a, stagger: 0.09 });
      const b = M.p(t, c("la vraie révolution"), 0.6) * (1 - M.p(t, tDer + 0.6, 0.4));
      M.txt(ctx, "LA VRAIE RÉVOLUTION", M.W / 2, 960, { size: 30, w: 800, ls: 10, al: "center", col: C.red, a: b * 0 });
      M.words(ctx, "La vraie révolution, c'est ce qu'il y a derrière.", M.W / 2, 185, t, c("la vraie révolution"), { size: 32, w: 600, fam: "t", al: "center", col: C.beige, a: b, stagger: 0.08, hl: ["derrière."] });
      V(ctx, t, 0.6 * (1 - M.p(t, tDer, 1.5)));
    },
  });
})();
