// PARTIE 04 — L'IDÉE QUI CHANGE TOUT : la boucle Zara, la proximité, la vitesse, la rareté, les chiffres.
/* global M */
(() => {
  const C = M.C, c = M.cues("04"), S = M.scene["04"];
  M.music("idee", S.start - 0.6, M.scene["05"].start + 0.8, -2, 1.2, 1.5);

  // 4.1 — « Arrêter de deviner » ---------------------------------------------------------------------------
  const tQ = c("arrêter de deviner");
  M.sfx("impact", S.start + 0.1, -8);
  M.sfx("strike", c("deviner") + 0.6, -6);
  M.shot({
    t0: S.start - 0.05, tin: { type: "zoom", dur: 0.9 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.15)" });
      M.dust(ctx, t, { n: 50, a: 0.18 });
      M.chapter(ctx, t, S.start + 0.2, 3, "L'idée qui change tout");
      M.txt(ctx, "EN UNE PHRASE", M.W / 2, 360, { size: 26, w: 600, fam: "t", ls: 9, al: "center", col: C.beige, a: M.p(t, c("en une phrase") - 0.2, 0.6) });
      M.words(ctx, "« ARRÊTER DE DEVINER »", M.W / 2, 560, t, tQ, { size: 120, w: 900, ls: 2, al: "center", stagger: 0.18, at: [tQ - 0.15, tQ, c("de deviner"), c("deviner"), c("deviner") + 0.2] });
      const w = M.measure(ctx, "DEVINER", { size: 120, w: 900, ls: 2 });
      const x1 = M.W / 2 + M.measure(ctx, "« ARRÊTER DE DEVINER »", { size: 120, w: 900, ls: 2 }) / 2 - M.measure(ctx, " »", { size: 120, w: 900, ls: 2 });
      M.line(ctx, x1 - w - 6, 520, x1 + 6, 520, M.p(t, c("deviner") + 0.6, 0.45, M.e.outExpo), { col: C.red, w: 10 });
    },
  });

  // 4.2 — Parier vs observer & réagir -------------------------------------------------------------------------
  const tPar = c("de parier"), tObs = c("Zara observe"), tReac = c("réagit en quelques semaines");
  M.sfx("whoosh_soft", tPar - 0.5, -9);
  M.sfx("pop", tObs, -8);
  M.sfx("impact_soft", tReac + 0.3, -6);
  M.shot({
    t0: tPar - 0.6, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const aL = M.p(t, tPar - 0.3, 0.6), aR = M.p(t, tObs - 0.2, 0.6);
      M.card(ctx, 150, 220, 760, 560, aL, { fill: "#171717" });
      M.txt(ctx, "LES AUTRES", 200, 300, { size: 28, w: 700, ls: 6, col: C.grey, a: aL });
      M.icon(ctx, "dices", 530, 450, 150, { col: C.grey, a: aL });
      M.txt(ctx, "PARIER", 530, 620, { size: 60, w: 900, ls: 4, al: "center", col: C.grey, a: aL });
      M.txt(ctx, "des mois à l'avance", 530, 675, { size: 30, w: 500, fam: "t", al: "center", col: C.dim, a: aL * M.p(t, c("des mois à l'avance"), 0.5) });
      M.card(ctx, 1010, 220, 760, 560, aR, { accent: C.red });
      M.txt(ctx, "ZARA", 1060, 300, { size: 28, w: 800, ls: 8, col: C.red, a: aR });
      M.icon(ctx, "eye", 1230, 450, 130, { col: C.white, a: aR });
      M.txt(ctx, "OBSERVER", 1230, 620, { size: 52, w: 900, ls: 3, al: "center", a: aR });
      M.txt(ctx, "ce qui se vend vraiment", 1230, 675, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, c("vend vraiment"), 0.5) });
      const aRe = M.p(t, tReac - 0.1, 0.6);
      M.curve(ctx, [1370, 450], [1500, 450], 0, aRe, { col: C.red, w: 4, arrow: true });
      M.icon(ctx, "zap", 1600, 450, 120, { col: C.red, a: aRe });
      M.txt(ctx, "RÉAGIR", 1600, 620, { size: 52, w: 900, ls: 3, al: "center", col: C.red, a: aRe });
      M.txt(ctx, "en quelques semaines", 1600, 675, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: aRe });
    },
  });

  // 4.3 — La boucle Zara (7 étapes) -------------------------------------------------------------------------------
  const tCtl = c("tout contrôler"), tRem = c("font remonter"), tSiege = c("Au siège"), tTrans = c("transforment ces informations");
  const CX = 960, CY = 520, R = 300;
  const nodes = [
    ["store", "MAGASIN", "le client entre", c("la vente")],
    ["network", "REMONTÉE", "des informations", tRem],
    ["building-2", "SIÈGE", "Galice · analyse", tSiege],
    ["pencil", "CRÉATION", "nouveau modèle", c("le dessin")],
    ["factory", "FABRICATION", "", c("la fabrication")],
    ["truck", "TRANSPORT", "", c("la logistique")],
    ["shirt", "EN RAYON", "", c("la vente") + 0.25],
  ];
  const ang = (i) => -Math.PI / 2 + (i * Math.PI * 2) / 7;
  const pos = (i) => [CX + Math.cos(ang(i)) * R, CY + Math.sin(ang(i)) * R];
  [c("le dessin"), c("la fabrication"), c("la logistique"), c("la vente")].forEach((tm) => M.sfx("pop", tm, -9));
  M.sfx("data", tRem + 0.2, -8);
  M.sfx("impact_soft", tTrans + 0.4, -8);
  M.sfx("swell", tTrans + 1.2, -12);
  M.shot({
    t0: tCtl - 0.4, tin: { type: "zoom", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "TOUT CONTRÔLER", 110, 150, { size: 46, w: 900, ls: 4, a: M.p(t, tCtl, 0.6) });
      M.txt(ctx, "du dessin à la vente", 112, 195, { size: 26, w: 500, fam: "t", col: C.beige, a: M.p(t, tCtl + 0.3, 0.6) });
      // anneau
      M.ring(ctx, CX, CY, R, -Math.PI / 2, Math.PI * 1.5, M.p(t, tCtl, 1.6, M.e.inOutCubic), { col: C.anth, w: 3 });
      // flux d'informations magasin → remontée → siège
      const fl = M.p(t, tRem, 0.6);
      if (fl > 0) for (let k = 0; k < 7; k++) {
        const u = ((t - tRem) * 0.5 + k / 7) % 1;
        const a0 = ang(0), a1 = ang(2);
        const a = M.lerp(a0, a1, u);
        M.circle(ctx, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 6, { fill: C.red, a: fl * Math.sin(u * Math.PI) });
      }
      // cycle complet une fois la boucle bouclée
      const cyc = M.p(t, tTrans + 1.0, 0.8);
      if (cyc > 0) for (let k = 0; k < 3; k++) {
        const a = -Math.PI / 2 + ((t - tTrans) * 1.1 + k * 2.1) % (Math.PI * 2);
        M.circle(ctx, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 9, { fill: C.beige, a: cyc });
        M.glow(ctx, CX + Math.cos(a) * R, CY + Math.sin(a) * R, 40, "rgba(200,185,157,.5)", cyc);
      }
      nodes.forEach(([ic, lab, sub, tm], i) => {
        const [x, y] = pos(i), p = M.p(t, tm - 0.15, 0.55, M.e.outBack);
        const hot = (i <= 2 && t > tRem) || (i === 3 && t > tTrans);
        M.circle(ctx, x, y, 62 * p, { fill: "#1d1d1d", stroke: hot ? C.red : C.grey, w: hot ? 3 : 2 });
        M.icon(ctx, ic, x, y, 56, { col: hot ? C.white : C.beige, a: p });
        const lx = x + (Math.cos(ang(i)) > 0.2 ? 84 : Math.cos(ang(i)) < -0.2 ? -84 : 0);
        const al = Math.cos(ang(i)) > 0.2 ? "left" : Math.cos(ang(i)) < -0.2 ? "right" : "center";
        const ly = y + (Math.abs(Math.cos(ang(i))) <= 0.2 ? -86 : 0);
        M.txt(ctx, `${i + 1}  ${lab}`, lx, ly, { size: 24, w: 800, ls: 2, al, a: p });
        if (sub) M.txt(ctx, sub, lx, ly + 30, { size: 20, w: 500, fam: "t", al, col: C.grey, a: p });
      });
      // centre
      const chips = [["demandent", c("clients demandent")], ["essaient", c("qu'ils essaient")], ["laissent", c("qu'ils laissent")]];
      const ac = M.env(t, tRem, tTrans + 0.2, 0.4, 0.4);
      chips.forEach(([w, tm], i) => {
        const a = M.p(t, tm, 0.4) * ac;
        M.rrect(ctx, CX - 120, CY - 95 + i * 66, 240, 50, 25, { fill: "#2a1717", stroke: C.red, w: 1.5, a });
        M.txt(ctx, `ce qu'ils ${w}`, CX, CY - 62 + i * 66, { size: 22, w: 600, fam: "t", al: "center", a });
      });
      const am = M.p(t, tTrans + 0.3, 0.6);
      M.txt(ctx, "LA BOUCLE", CX, CY - 6, { size: 50, w: 900, ls: 6, al: "center", a: am });
      M.txt(ctx, "ZARA", CX, CY + 50, { size: 50, w: 300, ls: 18, al: "center", col: C.red, a: am });
    },
  });

  // 4.4 — Carte : produire tout près ------------------------------------------------------------------------------------
  const tCI = c("la plus contre-intuitive"), tPres = c("tout près");
  const prod = [[M.ID.ES, "ESPAGNE", [-3.2, 39.6], c("En Espagne")], [M.ID.PT, "PORTUGAL", [-8.1, 39.6], c("au Portugal")],
    [M.ID.MA, "MAROC", [-6.5, 32.5], c("au Maroc")], [M.ID.TR, "TURQUIE", [34.5, 39.2], c("en Turquie")]];
  const tCher = c("plus cher que l'Asie"), tVite = c("beaucoup plus vite");
  prod.forEach((p) => M.sfx("pop", p[3], -7));
  M.sfx("riser_short", tCI - 1.3, -10);
  M.sfx("impact", tCI + 0.5, -8);
  M.sfx("whoosh_soft", tCher - 0.4, -10);
  M.shot({
    t0: c("et c'est là") - 0.3, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(2, 41, 7600)], [tPres, M.cam(2, 41, 7600)], [prod[3][3] + 0.5, M.cam(10, 38, 6400)],
        [tCher + 0.2, M.cam(10, 38, 6400)], [tCher + 2.2, M.cam(55, 30, 2600)]]);
      const hl = {}, hlA = {};
      prod.forEach(([id, , , tm]) => { if (t > tm - 0.2) { hl[id] = "#5a2222"; hlA[id] = M.p(t, tm - 0.2, 0.5); } });
      if (t > tCher) { hl[M.ID.CN] = "#2f2b26"; hl[M.ID.BD] = "#2f2b26"; hl[M.ID.VN] = "#2f2b26"; }
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl, hlA });
      const hq = M.CITY.arteixo, [hx, hy] = M.proj(...hq, cam);
      const ap = M.p(t, tPres - 0.3, 0.7);
      M.circle(ctx, hx, hy, 0.022 * cam.z * ap, { stroke: C.beige, w: 1.5, dash: [6, 8], a: 0.6 * (1 - M.p(t, tCher, 1)) });
      prod.forEach(([, lab, ll, tm]) => {
        M.route(ctx, cam, ll, hq, M.p(t, tm, 0.8), { col: C.red, w: 3, bend: 0.2, a: 0.9 });
        const [x, y] = M.proj(...ll, cam);
        const left = lab === "PORTUGAL";
        M.txt(ctx, lab, x + (left ? -40 : 0), y + 8, { size: 26, w: 800, ls: 3, al: left ? "right" : "center", a: M.p(t, tm, 0.5), shadow: 10 });
      });
      M.glow(ctx, hx, hy, 140);
      M.pin(ctx, hx, hy, t, s.t0 + 0.3, { label: "SIÈGE", sub: "Galice", al: "right", dx: -22, dy: -26, size: 28 });
      // Asie : la route longue
      if (t > tCher) {
        M.route(ctx, cam, [113.3, 23.1], hq, M.p(t, tCher + 0.6, 1.8, M.e.inOutSine), { col: C.grey, w: 2, dash: [8, 10], bend: -0.12 });
        const [ax, ay] = M.proj(113.3, 23.1, cam);
        M.txt(ctx, "ASIE", ax, ay + 50, { size: 26, w: 800, ls: 4, al: "center", col: C.grey, a: M.p(t, tCher + 0.6, 0.5) });
      }
      // titre + verdict coût / vitesse
      const aT = M.env(t, tCI - 0.3, c("Une grande partie") + 1.2, 0.5, 0.5);
      M.txt(ctx, "LA DÉCISION LA PLUS CONTRE-INTUITIVE", M.W / 2, 160, { size: 44, w: 900, ls: 4, al: "center", a: aT, shadow: 16 });
      M.txt(ctx, "FABRIQUER TOUT PRÈS", M.W / 2, 160, { size: 44, w: 900, ls: 6, al: "center", a: M.env(t, tPres - 0.2, tCher - 0.2, 0.5, 0.4), shadow: 16 });
      M.txt(ctx, "les pièces les plus à la mode", M.W / 2, 205, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.env(t, c("les plus à la mode"), tCher - 0.2, 0.5, 0.4), shadow: 10 });
      const ac = M.p(t, tCher, 0.5), av = M.p(t, tVite, 0.5);
      if (ac > 0) {
        M.card(ctx, 1260, 660, 520, 200, ac, { fill: "rgba(20,20,20,.92)" });
        M.icon(ctx, "euro", 1320, 715, 46, { col: C.beige, a: ac });
        M.txt(ctx, "PLUS CHER", 1365, 728, { size: 32, w: 800, ls: 2, a: ac });
        M.icon(ctx, "zap", 1320, 800, 46, { col: C.red, a: av });
        M.txt(ctx, "BEAUCOUP PLUS VITE", 1365, 813, { size: 32, w: 900, ls: 2, col: C.red, a: av });
      }
    },
  });

  // 4.5 — Plusieurs mois vs 2 à 3 semaines ; 2 livraisons par semaine ------------------------------------------------------------
  const tRes = c("Résultat"), tMois = c("mettent des mois"), tSem = c("deux ou trois semaines"), tLiv = c("livrées environ");
  M.sfx("whoosh_fast", tRes - 0.4, -9);
  M.sfx("impact_big", tSem + 0.4, -5);
  M.sfx("truck", tLiv + 0.3, -10);
  M.shot({
    t0: tRes - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const fade1 = 1 - M.p(t, tLiv - 0.5, 0.5);
      const X0 = 200, Xmax = 1700;
      // concurrents
      const a1 = M.p(t, tMois - 0.3, 0.5) * fade1;
      M.txt(ctx, "CONCURRENTS", X0, 300, { size: 30, w: 800, ls: 5, col: C.grey, a: a1 });
      M.rrect(ctx, X0, 325, (Xmax - X0) * M.p(t, tMois - 0.2, 2.6, M.e.inOutSine), 70, 4, { fill: "#3a3936", a: a1 });
      M.txt(ctx, "PLUSIEURS MOIS", Xmax, 300, { size: 30, w: 800, ls: 3, al: "right", col: C.grey, a: a1 * M.p(t, tMois + 1.5, 0.5) });
      // Zara
      const a2 = M.p(t, c("Zara peut faire") - 0.2, 0.5) * fade1;
      M.txt(ctx, "ZARA", X0, 520, { size: 30, w: 900, ls: 8, col: C.red, a: a2 });
      M.txt(ctx, "du croquis au magasin", X0 + 130, 520, { size: 26, w: 500, fam: "t", col: C.beige, a: a2 * M.p(t, c("du croquis"), 0.5) });
      M.rrect(ctx, X0, 545, (Xmax - X0) * 0.13 * M.p(t, tSem - 0.1, 0.6, M.e.outExpo), 70, 4, { fill: C.red, a: a2 });
      const big = M.p(t, tSem, 0.2);
      if (big > 0) {
        M.chars(ctx, "2 À 3", X0 + 260, 800, t, tSem, { size: 190, w: 900, stagger: 0.08, a: fade1 });
        M.chars(ctx, "SEMAINES", X0 + 760, 800, t, tSem + 0.3, { size: 120, w: 300, ls: 8, col: C.red, stagger: 0.04, a: fade1 });
      }
      // livraisons : 2 fois par semaine
      const a3 = M.p(t, tLiv - 0.3, 0.6);
      if (a3 > 0) {
        M.txt(ctx, "LES BOUTIQUES SONT LIVRÉES", M.W / 2, 300, { size: 32, w: 800, ls: 5, al: "center", col: C.beige, a: a3 });
        M.chars(ctx, "2×", M.W / 2 - 40, 560, t, c("deux fois par semaine"), { size: 240, w: 900, al: "right", stagger: 0.1 });
        M.txt(ctx, "PAR SEMAINE", M.W / 2, 520, { size: 70, w: 300, ls: 8, a: M.p(t, c("par semaine"), 0.5) });
        M.txt(ctx, "environ", M.W / 2 + 4, 575, { size: 30, w: 500, fam: "t", col: C.grey, a: M.p(t, c("par semaine"), 0.5) });
        for (let k = 0; k < 2; k++) {
          const u = ((t - tLiv) * 0.28 + k * 0.5) % 1;
          M.icon(ctx, "truck", M.lerp(-100, M.W + 100, u), 760, 90, { col: k ? C.red : C.white, a: a3 });
        }
        M.line(ctx, 0, 812, M.W, 812, 1, { col: C.anth, w: 2, a: a3 });
      }
    },
  });

  // 4.6 — Le vrai génie : petites quantités ; on refait / on arrête ------------------------------------------------------------------
  const tGen = c("le vrai génie"), tProd = c("Zara produit chaque"), tPet = c("petite quantité"), tMar = c("Quand un vêtement marche"), tArr = c("Quand il ne marche pas");
  M.sfx("drone_low", tGen - 0.6, -12);
  M.sfx("impact", tGen + 0.4, -9);
  M.sfx("boxes", tPet + 0.2, -10);
  M.sfx("ui_click", tMar + 0.4, -8);
  M.sfx("ui_click", tArr + 0.4, -8);
  M.shot({
    t0: tGen - 0.6, tin: { type: "black", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.1)" });
      const aG = M.env(t, tGen - 0.1, tProd + 0.1, 0.8, 0.5);
      const sg = 1 + 0.06 * M.p(t, tGen, 5, M.e.lin);
      ctx.save(); ctx.translate(M.W / 2, 260); ctx.scale(sg, sg);
      M.chars(ctx, "LE VRAI GÉNIE EST AILLEURS", 0, 0, t, tGen, { size: 60, w: 900, ls: 6, al: "center", a: aG, stagger: 0.03 });
      ctx.restore();
      // petites quantités vs grandes
      const aQ = M.env(t, tProd - 0.1, tMar + 0.6, 0.5, 0.5);
      M.txt(ctx, "LES AUTRES", 560, 470, { size: 28, w: 800, ls: 6, al: "center", col: C.grey, a: aQ });
      M.txt(ctx, "ZARA", 1360, 470, { size: 28, w: 900, ls: 8, al: "center", col: C.red, a: aQ });
      const grow = M.p(t, tProd + 0.2, 1.6);
      for (let i = 0; i < Math.floor(grow * 40); i++) {
        const r = Math.floor(i / 8), k = i % 8;
        M.rrect(ctx, 380 + k * 46, 800 - r * 40, 42, 36, 3, { fill: "#2a2723", stroke: C.grey, w: 1, a: aQ });
      }
      for (let i = 0; i < Math.min(3, Math.floor(grow * 6)); i++) M.rrect(ctx, 1290 + i * 48, 800, 42, 36, 3, { fill: "#3a1b1b", stroke: C.red, w: 1.5, a: aQ });
      M.txt(ctx, "PETITES QUANTITÉS · VOLONTAIREMENT", 1360, 900, { size: 24, w: 700, ls: 3, al: "center", col: C.beige, a: aQ * M.p(t, c("volontairement"), 0.5) });
      // deux fiches produit
      const card = (x, tm, ok) => {
        const a = M.p(t, tm - 0.1, 0.6);
        if (a <= 0) return;
        M.card(ctx, x, 260, 640, 520, a, { accent: ok ? C.beige : C.red });
        M.icon(ctx, "shirt", x + 130, 400, 140, { col: C.white, a });
        M.txt(ctx, ok ? "IL SE VEND" : "IL NE SE VEND PAS", x + 250, 370, { size: 34, w: 800, ls: 2, a });
        // courbe des ventes
        ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = ok ? C.beige : C.red; ctx.lineWidth = 4; ctx.beginPath();
        const pr = M.p(t, tm + 0.2, 1.2);
        for (let k = 0; k <= 30 * pr; k++) {
          const u = k / 30, v = ok ? u ** 1.6 : Math.exp(-3 * u) * 0.9;
          const px = x + 250 + u * 330, py = 470 - v * 70;
          k ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
        }
        ctx.stroke(); ctx.restore();
        const ad = M.p(t, tm + (ok ? 1.0 : 1.4), 0.5, M.e.outBack);
        M.icon(ctx, ok ? "refresh-cw" : "x", x + 130, 640, 90, { col: ok ? C.beige : C.red, a: ad, sw: 2 });
        M.txt(ctx, ok ? "ON EN REFAIT" : "ON ARRÊTE", x + 220, 655, { size: 48, w: 900, ls: 2, col: ok ? C.white : C.red, a: ad });
        if (!ok) {
          const aw = M.p(t, c("sans avoir rempli"), 0.5);
          M.icon(ctx, "warehouse", x + 130, 730, 60, { col: C.grey, a: aw });
          M.txt(ctx, "pas d'entrepôts remplis", x + 220, 742, { size: 28, w: 500, fam: "t", col: C.grey, a: aw });
        }
      };
      card(250, tMar + 0.45, true);
      card(1030, tArr + 0.2, false);
    },
  });

  // 4.7 — Et pour vous ? rayons renouvelés, rareté, visites fréquentes -----------------------------------------------------------------
  const tVous = c("Et pour vous"), tRay = c("se renouvellent"), tPiece = c("une pièce vous plaît"), tSix = c("dans six mois"), tSouv = c("Vous repassez souvent");
  M.sfx("store", tVous - 0.3, -16, { len: tSouv - tVous + 1, fo: 1 });
  M.sfx("whoosh_soft", tVous - 0.4, -10);
  M.sfx("cash_register", c("tout de suite") + 0.2, -7);
  M.shot({
    t0: tVous - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const aA = 1 - M.p(t, tSix - 0.5, 0.5);
      M.txt(ctx, "ET POUR VOUS ?", M.W / 2, 170, { size: 56, w: 900, ls: 6, al: "center", a: M.p(t, tVous, 0.5) * aA });
      // portant qui défile
      const ar = M.p(t, tRay - 0.5, 0.6) * aA;
      if (ar > 0) {
        M.line(ctx, 120, 330, 1800, 330, 1, { col: C.grey, w: 5, a: ar });
        const sp = (t - tRay) * 140, cols = ["#C8B99D", "#F2F0EA", "#5a5852", "#A52A2A", "#8C8981", "#292929"];
        for (let i = -2; i < 16; i++) {
          const k = i + Math.floor(sp / 120), x = 120 + i * 120 - (sp % 120);
          if (x < 80 || x > 1840) continue;
          const fav = k === 9;
          const vis = fav ? 1 - M.p(t, c("plus là la semaine"), 1.2) : 1;
          M.line(ctx, x, 330, x, 360, 1, { col: C.grey, w: 2, a: ar * vis });
          ctx.save(); ctx.globalAlpha = ar * vis;
          ctx.fillStyle = cols[((k % 6) + 6) % 6]; ctx.beginPath();
          ctx.moveTo(x - 40, 370); ctx.lineTo(x + 40, 370); ctx.lineTo(x + 46, 560); ctx.lineTo(x - 46, 560); ctx.fill(); ctx.restore();
          if (fav && t > tPiece) {
            M.icon(ctx, "heart", x, 460, 40, { col: C.red, a: ar * M.p(t, tPiece, 0.4) });
            M.txt(ctx, "PLUS LÀ LA SEMAINE PROCHAINE ?", x, 640, { size: 24, w: 800, ls: 2, al: "center", col: C.red, a: ar * M.p(t, c("ne sera peut-être"), 0.5) });
          }
        }
        M.txt(ctx, "LES RAYONS SE RENOUVELLENT SANS ARRÊT", M.W / 2, 760, { size: 30, w: 700, ls: 4, al: "center", col: C.beige, a: ar * M.p(t, tRay, 0.5) });
      }
      // fréquence de visite
      const aB = M.p(t, tSix - 0.4, 0.6);
      if (aB > 0) {
        const X0 = 220, X1 = 1700, Y1 = 420, Y2 = 700, mw = (X1 - X0) / 6;
        M.txt(ctx, "AVANT", X0, Y1 - 60, { size: 26, w: 800, ls: 5, col: C.grey, a: aB });
        M.txt(ctx, "AVEC ZARA", X0, Y2 - 60, { size: 26, w: 900, ls: 5, col: C.red, a: M.p(t, tSouv - 0.2, 0.5) });
        [Y1, Y2].forEach((y) => {
          M.line(ctx, X0, y, X1, y, aB, { col: C.anth, w: 2 });
          for (let m = 0; m <= 6; m++) M.txt(ctx, m ? `${m} mois` : "", X0 + m * mw, y + 40, { size: 18, w: 500, fam: "t", al: "center", col: C.dim, a: aB });
        });
        M.circle(ctx, X0, Y1, 10, { fill: C.grey, a: aB });
        M.circle(ctx, X1, Y1, 10, { fill: C.grey, a: M.p(t, tSix, 0.5) });
        M.txt(ctx, "on repasse dans 6 mois", X1, Y1 - 24, { size: 22, w: 500, fam: "t", al: "right", col: C.grey, a: M.p(t, tSix, 0.5) });
        for (let k = 0; k < 26; k++) {
          const a = M.p(t, tSouv + k * 0.05, 0.3, M.e.outBack);
          M.circle(ctx, X0 + k * ((X1 - X0) / 25), Y2, 8 * a, { fill: C.red });
        }
        const ab = M.p(t, c("tout de suite"), 0.5);
        M.icon(ctx, "shopping-bag", M.W / 2 - 170, 870, 54, { col: C.white, a: ab });
        M.txt(ctx, "ON ACHÈTE TOUT DE SUITE", M.W / 2 - 120, 885, { size: 32, w: 900, ls: 3, a: ab });
      }
    },
  });

  // 4.8 — Les chiffres : soldes 15-20 % vs 30-40 % -----------------------------------------------------------------------------------
  const tCh = c("les chiffres le montrent"), tZ = c("15 à 20"), tCo = c("30 à 40"), tMoins = c("Moins d'erreurs");
  M.sfx("whoosh_soft", tCh - 0.4, -10);
  M.sfx("tick_roll", tZ - 0.1, -12);
  M.sfx("impact_soft", tZ + 0.9, -7);
  M.sfx("tick_roll", tCo - 0.1, -12);
  M.sfx("impact_soft", tCo + 0.9, -7);
  [c("Moins d'erreurs"), c("moins de rabais"), c("plus de marge")].forEach((tm) => M.sfx("pop", tm, -8));
  M.shot({
    t0: tCh - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.kicker(ctx, "LES CHIFFRES LE MONTRENT", 110, 140, M.p(t, tCh, 0.5));
      M.txt(ctx, "Part des soldes dans les ventes", 110, 200, { size: 44, w: 800, a: M.p(t, c("les soldes représentaient"), 0.6) });
      const X0 = 420, X1 = 1700, Y = 420, pct = (v) => X0 + (v / 50) * (X1 - X0);
      const aAx = M.p(t, c("les soldes représentaient"), 0.6);
      for (let v = 0; v <= 50; v += 10) {
        M.line(ctx, pct(v), Y - 40, pct(v), Y + 260, 1, { col: "#252525", w: 1.5, a: aAx });
        M.txt(ctx, `${v} %`, pct(v), Y + 300, { size: 20, w: 500, fam: "t", al: "center", col: C.dim, a: aAx });
      }
      const band = (y, lo, hi, tm, col, label, labCol) => {
        const p = M.p(t, tm - 0.1, 1.0, M.e.outQuart);
        M.txt(ctx, label, X0 - 30, y + 46, { size: 34, w: 900, ls: 3, al: "right", col: labCol, a: M.p(t, tm - 0.3, 0.4) });
        M.rrect(ctx, X0, y, (pct(lo) - X0) * p, 70, 3, { fill: col, a: 0.35 });
        M.rrect(ctx, pct(lo), y, (pct(hi) - pct(lo)) * M.p(t, tm + 0.6, 0.5), 70, 3, { fill: col });
        const v1 = Math.round(lo * p), v2 = Math.round(M.lerp(lo, hi, M.p(t, tm + 0.6, 0.5)));
        if (p > 0) M.txt(ctx, `${v1} à ${v2} %`, pct(hi) + 30, y + 52, { size: 54, w: 900, col: labCol });
      };
      band(Y, 15, 20, tZ, C.red, "ZARA", C.red);
      band(Y + 150, 30, 40, tCo, "#8C8981", "CONCURRENTS", C.white);
      M.txt(ctx, "européens", X0 - 30, Y + 230, { size: 22, w: 500, fam: "t", al: "right", col: C.grey, a: M.p(t, c("concurrents européens"), 0.5) });
      M.source(ctx, "Source : étude universitaire (Caro & Gallien), estimations", M.p(t, tZ, 0.6));
      const items = [["MOINS D'ERREURS", c("Moins d'erreurs"), "arrow-down"], ["MOINS DE RABAIS", c("moins de rabais"), "arrow-down"], ["PLUS DE MARGE", c("plus de marge"), "arrow-up"]];
      const aI = M.p(t, tMoins - 0.3, 0.4);
      if (aI > 0) {
        ctx.save(); ctx.fillStyle = `rgba(16,16,16,${0.86 * aI})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        items.forEach(([s, tm, ic], i) => {
          const a = M.p(t, tm - 0.05, 0.4, M.e.outBack), y = 330 + i * 150;
          M.icon(ctx, ic, 640, y - 18, 80, { col: i === 2 ? C.red : C.beige, a, sw: 2.5 });
          M.txt(ctx, s, 720, y, { size: 74, w: 900, ls: 3, a, col: i === 2 ? C.red : C.white });
        });
      }
    },
  });
})();
