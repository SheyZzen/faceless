// PARTIE 03 — LE CHÈQUE DE CECIL RHODES : rachat des parcelles, De Beers Consolidated (1888), Barnato, le chèque, 90 % (1891),
// illusion n°1 (la rareté), l'autre face (Rhodésie, compounds).
/* global M */
(() => {
  const C = M.C, c = M.cues("03"), S = M.scene["03"];
  M.music("rhodes", S.start - 0.4, M.scene["04"].start + 1.0, 0, 1.2, 1.6);

  // 3.1 — Cecil Rhodes, arrivé à 17 ans ; il rachète les parcelles une par une --------------------------------------------------------
  const tRh = c("Cecil Rhodes"), t17 = c("17 ans"), tKim = c("À Kimberley"), tPar = c("il rachète des parcelles"), tUne = c("une par une");
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  M.shot({
    t0: S.start, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      M.person(ctx, t, tRh - 0.2, "LE BÂTISSEUR", "CECIL RHODES", "arrivé en Afrique du Sud à 17 ans", 150, 300);
      // grille de parcelles : elles passent une à une au rouge
      const gx = 1050, gy = 230, n = 9, sz = 62;
      const own = M.p(t, tPar, (tUne + 3.5) - tPar, M.e.inOutSine);
      const r = M.rng(11), order = [...Array(n * n).keys()].map((i) => [r(), i]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      const rank = []; order.forEach((idx, k) => { rank[idx] = k; });
      const ag = M.p(t, tKim, 0.6);
      for (let i = 0; i < n * n; i++) {
        const x = gx + (i % n) * (sz + 6), y = gy + Math.floor(i / n) * (sz + 6), mine = rank[i] / (n * n) < own;
        M.rrect(ctx, x, y, sz, sz, 4, { fill: mine ? "rgba(165,42,42,.75)" : "#1c1c1c", stroke: mine ? M.ACCENT : "#333", w: 1.5, a: ag });
      }
      M.txt(ctx, "PARCELLES DE KIMBERLEY", gx, gy - 30, { size: 24, w: 700, fam: "t", ls: 6, col: C.beige, a: ag });
      M.txt(ctx, "RACHETÉES UNE PAR UNE", gx, gy + 9 * (sz + 6) + 50, { size: 34, w: 900, ls: 3, col: M.ACCENT, a: M.p(t, tUne, 0.5) });
      M.chapter(ctx, t, s.t0 + 0.3, 2, "Le chèque de Cecil Rhodes");
      void t17;
    },
  });

  // 3.2 — Son idée : un seul propriétaire décide combien de diamants sortent de terre ----------------------------------------------------
  const tId = c("Son idée est simple"), tSeul = c("un seul propriétaire"), tDec = c("c'est lui qui décide");
  M.sfx("whoosh_fast", tId - 0.3, -11);
  M.sfx("vault", tDec + 0.6, -12);
  M.shot({
    t0: tId - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60 });
      M.txt(ctx, "SON IDÉE", M.W / 2, 260, { size: 34, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: M.p(t, tId, 0.5) });
      const a = M.p(t, tSeul, 0.5);
      M.icon(ctx, "user", 520, 480, 200, { col: M.ACCENT, a });
      M.txt(ctx, "1 SEUL PROPRIÉTAIRE", 520, 680, { size: 40, w: 900, ls: 3, al: "center", a });
      M.curve(ctx, [700, 480], [1100, 480], -0.1, M.p(t, tDec - 0.3, 0.8), { col: C.beige, w: 4, arrow: true });
      const ad = M.p(t, tDec, 0.5);
      M.txt(ctx, "DÉCIDE", 1400, 400, { size: 34, w: 700, fam: "t", ls: 10, al: "center", col: C.beige, a: ad });
      M.txt(ctx, "COMBIEN DE DIAMANTS", 1400, 480, { size: 54, w: 900, ls: 3, al: "center", a: ad });
      M.txt(ctx, "SORTENT DE TERRE", 1400, 550, { size: 54, w: 900, ls: 3, al: "center", col: M.ICE, a: M.p(t, tDec + 0.6, 0.5) });
    },
  });

  // 3.3 — 13 mars 1888 : De Beers Consolidated Mines ---------------------------------------------------------------------------
  const t88 = c("Le 13 mars 1888"), tCons = c("il fonde De Beers");
  M.sfx("stamp_big", tCons + 0.6, -8);
  M.shot({
    t0: t88 - 0.3, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(120,90,60,0.14)" });
      M.look(ctx, "vintage", t, 0.35);
      M.big(ctx, t, t88, "13 MARS 1888", { y: 420, size: 130 });
      const a = M.p(t, tCons + 0.2, 0.5, M.e.outBack);
      M.card(ctx, M.W / 2 - 620, 520, 1240, 170, a, { accent: M.ACCENT });
      M.txt(ctx, "DE BEERS CONSOLIDATED MINES", M.W / 2, 625, { size: 56, w: 900, ls: 4, al: "center", a });
    },
  });

  // 3.4 — Le rival Barney Barnato ; Rhodes le rachète ; le chèque de 5 338 650 livres ----------------------------------------------------
  const tRiv = c("Il lui reste un rival"), tBar = c("Barney Barnato"), tRach = c("Rhodes le rachète"), tChq = c("Le chèque fait"), tVert = c("une somme vertigineuse");
  M.sfx("whoosh_soft", tRiv - 0.4, -10);
  M.sfx("pen_sign", tChq + 0.2, -7);
  M.sfx("tick_roll", tChq + 0.4, -11);
  M.sfx("impact_big", tVert, -8);
  M.musicCut(c("Rhodes le rachète", { end: true }) + 0.05, tChq + 0.1, { fi: 0.3 });
  M.musicLift(tChq, tVert + 2.5, 3);
  M.shot({
    t0: tRiv - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a0 = M.env(t, tRiv, tChq - 0.1, 0.4, 0.4);
      ctx.save(); ctx.globalAlpha *= a0;
      M.person(ctx, t, tBar - 0.2, "LE RIVAL", "BARNEY BARNATO", "ex-artiste de music-hall, « roi du diamant »", 150, 330);
      M.icon(ctx, "swords", 1340, 450, 150, { col: C.beige, a: M.p(t, tRiv, 0.5) });
      M.txt(ctx, "RHODES LE RACHÈTE", 1340, 640, { size: 44, w: 900, ls: 3, al: "center", col: M.ACCENT, a: M.p(t, tRach, 0.5) });
      ctx.restore();
      const ac = M.p(t, tChq - 0.1, 0.5, M.e.outCubic);
      if (ac > 0) {
        ctx.save(); ctx.translate(M.W / 2, 480); ctx.rotate(-0.03); ctx.globalAlpha *= ac;
        M.rrect(ctx, -640, -200, 1280, 400, 8, { fill: "#E9E2D0" });
        M.rrect(ctx, -620, -180, 1240, 360, 6, { stroke: "#b9ab8e", w: 2 });
        M.txt(ctx, "LE CHÈQUE DE RHODES À BARNATO", -580, -120, { size: 26, w: 800, ls: 6, col: "#6a5a42" });
        M.txt(ctx, "MONTANT (INFOGRAPHIE)", -580, -30, { size: 24, w: 600, fam: "t", ls: 4, col: "#6a5a42" });
        const p = M.p(t, tChq + 0.4, 1.6, M.e.outQuart);
        M.counter(ctx, 0, 5338650, p, 560, 60, { size: 92, w: 900, al: "right", suf: " £", col: "#1a1a1a" });
        M.line(ctx, -580, 100, 560, 100, 1, { col: "#b9ab8e", w: 2 });
        ctx.restore();
        M.txt(ctx, "UNE SOMME VERTIGINEUSE POUR L'ÉPOQUE", M.W / 2, 790, { size: 34, w: 800, ls: 3, al: "center", col: C.beige, a: M.p(t, tVert, 0.5) });
        M.source(ctx, "Sources : Wikipedia (Barney Barnato) ; The Solomon (histoire de Kimberley)", M.p(t, tChq + 1, 0.6));
      }
    },
  });

  // 3.5 — 1891 : environ 90 % de la production mondiale --------------------------------------------------------------------------
  const t91 = c("En 1891"), t90 = c("90 %"), tMond = c("production mondiale");
  M.sfx("whoosh_soft", t91 - 0.4, -10);
  M.sfx("impact", t90 + 0.8, -8);
  M.shot({
    t0: t91 - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const p = M.p(t, t90 - 0.2, 1.4, M.e.outCubic);
      M.ring(ctx, 620, 480, 230, -Math.PI / 2, Math.PI * 1.5, 1, { col: "#262626", w: 46 });
      M.ring(ctx, 620, 480, 230, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.9, p, { col: M.ACCENT, w: 46 });
      M.counter(ctx, 0, 90, p, 620, 520, { size: 120, w: 900, al: "center", suf: " %", a: M.p(t, t90 - 0.2, 0.3) });
      M.big(ctx, t, t91, "1891", { x: 1050, y: 380, al: "left", size: 120 });
      M.txt(ctx, "DE BEERS CONTRÔLE ENVIRON", 1050, 470, { size: 34, w: 700, ls: 3, col: C.beige, a: M.p(t, t91 + 0.5, 0.5) });
      M.txt(ctx, "90 % DE LA PRODUCTION", 1050, 540, { size: 50, w: 900, ls: 2, a: M.p(t, t90, 0.5) });
      M.txt(ctx, "MONDIALE DE DIAMANTS", 1050, 600, { size: 50, w: 900, ls: 2, col: M.ICE, a: M.p(t, tMond, 0.5) });
      M.source(ctx, "Source : Encyclopædia Britannica (Cecil Rhodes)", M.p(t, t90, 0.6));
    },
  });

  // 3.6 — Illusion n°1 : la rareté ------------------------------------------------------------------------------------------------
  const tIll = c("Voilà la première illusion"), tRar = c("La rareté"), tNat = c("pas rares par nature"), tDecide = c("une entreprise décide");
  M.musicCut(tRar - 0.5, tRar + 0.05, { fo: 0.1, fi: 0.2 });
  M.sfx("magic_hit", tRar, -5);
  M.sfx("strike", tNat + 0.6, -9);
  M.shot({
    t0: tIll - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "VOILÀ LA PREMIÈRE ILLUSION…", M.W / 2, 520, { size: 50, w: 900, ls: 6, al: "center", col: C.beige, a: M.env(t, tIll, tRar - 0.1, 0.3, 0.2) });
      const a2 = M.p(t, tNat, 0.5);
      M.txt(ctx, "LES DIAMANTS NE SONT PAS RARES", M.W / 2, 440, { size: 54, w: 900, ls: 3, al: "center", a: a2 });
      M.txt(ctx, "PAR NATURE", M.W / 2, 510, { size: 54, w: 900, ls: 3, al: "center", col: C.beige, a: a2 });
      M.line(ctx, M.W / 2 - 230, 495, M.W / 2 + 230, 495, M.p(t, tNat + 0.6, 0.3), { col: M.ACCENT, w: 6, a: a2 });
      M.txt(ctx, "ILS SONT RARES PARCE QU'UNE ENTREPRISE LE DÉCIDE", M.W / 2, 640, { size: 40, w: 900, ls: 2, al: "center", col: M.ACCENT, a: M.p(t, tDecide, 0.5) });
      M.tally(ctx, t, M.p(t, tRar + 1.5, 0.1) >= 1 ? 1 : 0, { t0: tNat });
      M.illusion(ctx, t, tRar - 0.15, 1, Math.min(3.2, tNat - tRar + 0.15));
    },
  });

  // 3.7 — L'autre face : Rhodésie ; compounds (1885) -----------------------------------------------------------------------------
  const tAut = c("l'autre face de Rhodes"), tCol = c("un colonisateur convaincu"), tRhd = c("la Rhodésie"), t85 = c("à partir de 1885"),
    tEnf = c("sont enfermés"), tVol = c("empêcher le vol");
  M.musicCut(tAut - 0.6, tAut + 0.2, { fi: 0.8 });
  M.sfx("drone_low", tAut, -10, { len: 6 });
  M.shot({
    t0: tAut - 0.4, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.look(ctx, "cold", t, 0.4);
      const a1 = M.env(t, tAut - 0.3, t85 - 0.2, 0.3, 0.4);
      M.txt(ctx, "L'AUTRE FACE DE RHODES", M.W / 2, 840, { size: 34, w: 800, ls: 8, al: "center", col: C.beige, a: M.env(t, tAut - 0.2, tCol, 0.3, 0.4), shadow: 12 });
      if (a1 > 0) {
        const cam = M.camPath(t, [[s.t0, M.cam(24, -24, 5000)], [tRhd, M.cam(28, -17, 7000)]]);
        ctx.save(); ctx.globalAlpha *= a1;
        M.map(ctx, cam, { hl: { [M.ID.ZW]: "#4a1e1e", [M.ID.ZM]: "#4a1e1e", [M.ID.ZA]: "#2a2a2a" } });
        const [x, y] = M.proj(29, -16, cam);
        M.txt(ctx, "« RHODÉSIE »", x, y, { size: 44, w: 900, ls: 6, al: "center", a: M.p(t, tRhd, 0.5), shadow: 12 });
        M.txt(ctx, "(aujourd'hui Zambie et Zimbabwe)", x, y + 40, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tRhd + 0.4, 0.5), shadow: 10 });
        ctx.restore();
        M.txt(ctx, "UN COLONISATEUR CONVAINCU", 150, 250, { size: 40, w: 900, ls: 3, a: a1 * M.p(t, tCol, 0.5), shadow: 12 });
      }
      const a2 = M.p(t, t85 - 0.2, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "KIMBERLEY · À PARTIR DE 1885", M.W / 2, 260, { size: 30, w: 700, fam: "t", ls: 8, al: "center", col: C.beige, a: a2 });
        // enclos : clôture schématique
        const pe = M.p(t, t85, 1.0);
        M.rrect(ctx, M.W / 2 - 420, 330, 840, 380, 6, { stroke: C.grey, w: 3, dash: [14, 10], a: a2 * pe });
        for (let i = 0; i < 18; i++) M.icon(ctx, "user", M.W / 2 - 340 + (i % 9) * 85, 450 + Math.floor(i / 9) * 130, 60, { col: C.dim, a: a2 * M.p(t, t85 + 0.5 + i * 0.05, 0.3) });
        M.txt(ctx, "DES « COMPOUNDS » : MINEURS NOIRS ENFERMÉS PENDANT LEUR CONTRAT", M.W / 2, 790, { size: 30, w: 800, ls: 2, al: "center", a: M.p(t, tEnf + 0.3, 0.5) });
        M.txt(ctx, "officiellement, contre le vol de diamants", M.W / 2, 840, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tVol, 0.5) });
        M.source(ctx, "Source : R. Turrell, « Kimberley's Model Compounds », Journal of African History (1984)", M.p(t, tEnf, 0.6) * (1 - M.p(t, tVol, 0.3)));
      }
    },
  });

  // 3.8 — Contrôler les mines ne suffit pas : contrôler la vente -------------------------------------------------------------------
  const tMono = c("le monopole est en place"), tVente = c("contrôler la vente");
  M.sfx("whoosh_soft", tMono - 0.4, -10);
  M.sfx("impact_soft", tVente + 0.2, -8);
  M.shot({
    t0: tMono - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60 });
      M.facts(ctx, t, [["pickaxe", "CONTRÔLER LES MINES", tMono], ["store", "CONTRÔLER LA VENTE", tVente, true]], 640, 470, { size: 50, step: 130 });
      M.icon(ctx, "check", 1460, 455, 60, { col: C.beige, a: M.p(t, tMono + 0.8, 0.4) });
      M.icon(ctx, "circle-help", 1460, 585, 60, { col: M.ACCENT, a: M.p(t, tVente + 0.3, 0.4) });
    },
  });
})();
