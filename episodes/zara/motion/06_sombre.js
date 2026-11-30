// PARTIE 06 — LA FACE SOMBRE : ton froid, journalistique, factuel (affaire du Brésil, limites du modèle).
/* global M */
(() => {
  const C = M.C, c = M.cues("06"), S = M.scene["06"];
  M.music("sombre", S.start - 0.3, M.scene["07"].start + 0.5, -1, 1.5, 1.0);
  const COLD = (ctx, t, a = 1) => M.look(ctx, "cold", t, a);

  // 6.1 — Août 2011, São Paulo ; travailleurs boliviens ; « analogues à l'esclavage » -------------------------------
  const tTr = c("Ils y trouvent"), tBol = c("en majorité boliviens"), tEsc = c("analogues à l'esclavage");
  M.sfx("drone_low", S.start, -10, { len: 12, fo: 3 });
  M.sfx("typewriter", S.start + 0.4, -12);
  M.sfx("impact_soft", tEsc + 0.6, -8);
  M.shot({
    t0: S.start - 0.05, tin: { type: "black", dur: 1.0 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(70,80,90,0.25)" });
      const cam = M.camPath(t, [[s.t0, M.cam(-55, -15, 2600)], [s.t0 + 4.5, M.cam(-50, -21, 9000)], [tBol + 1.0, M.cam(-57, -20, 7000)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.BR]: "#2e3338", [M.ID.BO]: t > tBol - 0.2 ? "#2a2f33" : undefined }, land: "#1a1b1c" });
      const [x, y] = M.proj(...M.CITY.saopaulo, cam);
      M.glow(ctx, x, y, 160, "rgba(165,42,42,.3)");
      M.pin(ctx, x, y, t, c("à São Paulo") - 0.3, { label: "SÃO PAULO", sub: "ateliers clandestins", size: 30 });
      M.route(ctx, cam, M.CITY.lapaz, M.CITY.saopaulo, M.p(t, tBol - 0.2, 1.2), { col: C.beige, w: 2, dash: [6, 8], bend: -0.2, arrow: true });
      const [bx, by] = M.proj(...M.CITY.lapaz, cam);
      M.txt(ctx, "BOLIVIE", bx, by - 20, { size: 24, w: 800, ls: 4, al: "center", col: C.beige, a: M.p(t, tBol, 0.5), shadow: 8 });
      // fiche d'inspection
      const aD = M.env(t, S.start + 0.3, tEsc - 0.4, 0.6, 0.5);
      M.card(ctx, 1140, 260, 640, 330, aD, { fill: "rgba(22,24,26,.93)", accent: C.red });
      M.txt(ctx, "AOÛT 2011 · BRÉSIL", 1180, 330, { size: 40, w: 900, ls: 3, a: aD });
      M.txt(ctx, "Inspection du travail", 1180, 380, { size: 28, w: 500, fam: "t", col: C.beige, a: aD * M.p(t, c("des inspecteurs du travail"), 0.5) });
      M.txt(ctx, "dans des ateliers clandestins", 1180, 420, { size: 28, w: 500, fam: "t", col: C.beige, a: aD * M.p(t, c("ateliers clandestins"), 0.5) });
      M.txt(ctx, "Travailleurs immigrés,", 1180, 490, { size: 28, w: 600, fam: "t", a: aD * M.p(t, c("travailleurs immigrés"), 0.5) });
      M.txt(ctx, "en majorité boliviens", 1180, 530, { size: 28, w: 600, fam: "t", a: aD * M.p(t, tBol, 0.5) });
      // citation
      const aQ = M.p(t, c("dans des conditions jugées") - 0.2, 0.8);
      if (aQ > 0) {
        ctx.save(); ctx.fillStyle = `rgba(12,12,13,${0.82 * aQ})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "DES CONDITIONS JUGÉES", M.W / 2, 450, { size: 36, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: aQ });
        M.words(ctx, "« ANALOGUES À L'ESCLAVAGE »", M.W / 2, 580, t, tEsc - 0.3, { size: 84, w: 900, ls: 2, al: "center", stagger: 0.16, hl: ["L'ESCLAVAGE"] });
        M.source(ctx, "Source : inspection du travail brésilienne (2011), rapportée par la presse et des ONG", M.p(t, tEsc + 0.4, 0.6));
      }
      M.chapter(ctx, t, S.start + 0.3, 5, "La face sombre");
      COLD(ctx, t);
    },
  });

  // 6.2 — Le dossier : faits, position d'Inditex, amendes, justice -----------------------------------------------------
  const facts = [
    ["2011", "Ateliers d'un sous-traitant : des vêtements Zara, pour un fournisseur du groupe", c("Ces ateliers fabriquaient"), "shirt", C.white],
    ["", "Inditex : sous-traitance non autorisée, contraire à son code de conduite", c("Inditex affirme"), "file-text", C.beige],
    ["", "Le groupe promet de renforcer ses contrôles", c("promet de renforcer"), "search", C.beige],
    ["", "Les autorités brésiliennes infligent des amendes", c("infligent des amendes"), "receipt-euro", C.white],
    ["", "Zara Brésil les conteste en justice", c("conteste en justice"), "scale", C.white],
    ["2014", "… et perd", c("Et perd en 2014"), "gavel", C.red],
  ];
  M.sfx("sewing", facts[0][2] - 0.4, -20, { len: 18, fo: 3 });
  facts.forEach((f, i) => M.sfx(i === 5 ? "gavel" : "paper", f[2] + (i === 5 ? 0.5 : 0), i === 5 ? -5 : -12));
  M.shot({
    t0: facts[0][2] - 0.4, tin: { type: "fade", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0f1011", glow: "rgba(60,66,72,0.25)" });
      // machines à coudre en filigrane
      for (let i = 0; i < 6; i++) M.icon(ctx, "scissors", 1500 + (i % 3) * 140, 260 + Math.floor(i / 3) * 520, 120, { col: C.anth, a: 0.5 });
      M.kicker(ctx, "LE DOSSIER", 140, 150, M.p(t, facts[0][2], 0.5));
      const X = 200;
      M.line(ctx, X, 210, X, 880, M.p(t, facts[0][2], 1.2), { col: C.anth, w: 3 });
      facts.forEach(([yr, txt, tm, ic, col], i) => {
        const a = M.p(t, tm - 0.15, 0.5), y = 250 + i * 118;
        M.circle(ctx, X, y, 10 * a, { fill: col === C.red ? C.red : C.beige });
        M.icon(ctx, ic, X + 70, y, 44, { col, a });
        if (yr) M.txt(ctx, yr, X + 120, y - 18, { size: 24, w: 900, ls: 3, col: col === C.red ? C.red : C.beige, a });
        M.txt(ctx, txt, X + 120, y + (yr ? 18 : 10), { size: 34, w: i === 5 ? 900 : 600, fam: i === 5 ? "d" : "t", col: i === 5 ? C.red : C.white, a });
      });
      M.source(ctx, "Sources : presse et ONG (2011-2015) ; position d'Inditex", M.p(t, facts[1][2], 0.6));
      COLD(ctx, t);
    },
  });

  // 6.3 — La limite du modèle : la pression descend la chaîne ---------------------------------------------------------
  const tLim = c("Cette affaire révèle"), tPres = c("la pression descend"), tFrag = c("les plus fragiles");
  const chain = ["LA MARQUE", "FOURNISSEUR", "SOUS-TRAITANT", "ATELIER"];
  M.sfx("whoosh_soft", tLim - 0.4, -10);
  M.sfx("riser_short", tPres, -12);
  M.sfx("impact", tFrag + 0.3, -9);
  M.shot({
    t0: tLim - 0.3, tin: { type: "push", dir: "up", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0f1011", glow: "rgba(60,66,72,0.2)" });
      M.txt(ctx, "LA LIMITE DU MODÈLE", 140, 190, { size: 50, w: 900, ls: 4, a: M.p(t, tLim, 0.6) });
      M.txt(ctx, "des nouveautés toutes les semaines", 142, 240, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("des nouveautés"), 0.5) });
      const X = 1180;
      chain.forEach((lab, i) => {
        const y = 210 + i * 175, a = M.p(t, tLim + 0.3 + i * 0.25, 0.5);
        const last = i === 3, shake = last ? Math.sin(t * 40) * 4 * M.p(t, tFrag, 0.3) * (1 - M.p(t, tFrag + 1.2, 0.5)) : 0;
        M.rrect(ctx, X - 230 + shake, y, 460, 110, 6, { fill: last && t > tFrag ? "#2a1616" : "#1a1b1c", stroke: last && t > tFrag ? C.red : C.grey, w: 2, a });
        M.txt(ctx, lab, X + shake, y + 68, { size: 36, w: 800, ls: 4, al: "center", a, col: last && t > tFrag ? C.red : C.white });
        if (i < 3) M.icon(ctx, "arrow-down", X, y + 142, 40, { col: C.dim, a });
      });
      // flèche de pression
      const pp = M.p(t, tPres, 2.6, M.e.inOutCubic);
      if (pp > 0) {
        const y0 = 210, y1 = 210 + 3 * 175 + 60, yh = M.lerp(y0, y1, pp);
        ctx.save(); const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, "rgba(165,42,42,0.15)"); g.addColorStop(1, "rgba(165,42,42,0.9)");
        ctx.fillStyle = g; ctx.fillRect(X + 290, y0, 26, yh - y0);
        ctx.beginPath(); ctx.moveTo(X + 278, yh); ctx.lineTo(X + 328, yh); ctx.lineTo(X + 303, yh + 34); ctx.fillStyle = C.red; ctx.fill(); ctx.restore();
        M.txt(ctx, "PRESSION", X + 350, 420, { size: 28, w: 800, ls: 6, col: C.red, a: pp });
      }
      COLD(ctx, t);
    },
  });

  // 6.4 — Environnement : toujours plus, portés moins longtemps ; le modèle pose question ------------------------------
  const tEnv = c("Et plus largement"), tProd = c("Produire toujours plus"), tPort = c("portés de moins"), tQ = c("commence à poser question");
  M.sfx("whoosh_soft", tEnv - 0.4, -10);
  M.shot({
    t0: tEnv - 0.3, tin: { type: "fade", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0f1011" });
      const aT = M.p(t, tEnv, 0.6);
      M.icon(ctx, "leaf", 190, 175, 70, { col: C.beige, a: aT });
      M.txt(ctx, "IMPACT SUR L'ENVIRONNEMENT", 250, 195, { size: 44, w: 900, ls: 3, a: aT });
      M.txt(ctx, "la fast fashion est critiquée", 252, 240, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("fast fashion") , 0.5) });
      // schéma : deux tendances qui divergent
      const X0 = 300, X1 = 1500, Y0 = 760, H = 380;
      const aA = M.p(t, tProd - 0.3, 0.5);
      M.line(ctx, X0, Y0, X1, Y0, aA, { col: C.anth, w: 2 });
      M.line(ctx, X0, Y0, X0, Y0 - H, aA, { col: C.anth, w: 2 });
      const curve = (fn, p, col) => {
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineCap = "round"; ctx.beginPath();
        for (let k = 0; k <= 60 * p; k++) { const u = k / 60, x = M.lerp(X0, X1, u), y = Y0 - fn(u) * H; k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke(); ctx.restore();
      };
      const p1 = M.p(t, tProd, 1.8, M.e.inOutSine), p2 = M.p(t, tPort, 1.8, M.e.inOutSine);
      curve((u) => 0.15 + 0.8 * u ** 1.6, p1, C.red);
      curve((u) => 0.85 - 0.7 * u ** 0.8, p2, C.beige);
      M.txt(ctx, "VÊTEMENTS PRODUITS", X1 + 20, Y0 - 0.95 * H + 10, { size: 26, w: 800, ls: 2, col: C.red, a: M.p(t, tProd + 1.4, 0.5) });
      M.txt(ctx, "DURÉE PENDANT LAQUELLE ILS SONT PORTÉS", X1 + 20, Y0 - 0.15 * H + 10, { size: 22, w: 700, ls: 1, col: C.beige, a: M.p(t, tPort + 1.4, 0.5), al: "left" });
      M.txt(ctx, "schéma illustratif", X0, Y0 + 40, { size: 20, w: 500, fam: "t", col: C.dim, a: aA });
      const aq = M.p(t, tQ - 0.4, 0.8);
      if (aq > 0) {
        ctx.save(); ctx.fillStyle = `rgba(12,12,13,${0.85 * aq})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "?", M.W / 2, 560, { size: 300, w: 900, al: "center", col: C.red, a: aq });
        M.txt(ctx, "LE MODÈLE COMMENCE À POSER QUESTION", M.W / 2, 700, { size: 34, w: 800, ls: 5, al: "center", a: aq });
      }
      COLD(ctx, t);
    },
  });

  // 6.5 — Quelqu'un d'encore plus rapide -----------------------------------------------------------------------------------
  const tIns = c("il a inspiré"), tRap = c("encore plus rapide");
  M.sfx("riser_short", tIns - 0.2, -8);
  M.sfx("whoosh_fast", tRap + 0.4, -6);
  M.sfx("notification", tRap + 0.9, -6);
  M.shot({
    t0: tIns - 0.5, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0c" });
      const sp = M.p(t, tIns, 2.6, M.e.inCubic), r = M.rng(11);
      ctx.save();
      for (let i = 0; i < 120; i++) {
        const y = r() * M.H, len = 80 + r() * 400 * (0.3 + sp * 2), x = ((r() * M.W + (t - tIns) * (600 + 3000 * sp) * (0.5 + r())) % (M.W + len)) - len;
        ctx.globalAlpha = 0.08 + 0.35 * sp * r(); ctx.fillStyle = i % 9 === 0 ? C.red : C.white; ctx.fillRect(x, y, len, 1.5 + r() * 2);
      }
      ctx.restore();
      M.words(ctx, "QUELQU'UN D'ENCORE PLUS RAPIDE", M.W / 2, 560, t, tIns + 0.4, { size: 76, w: 900, ls: 3, al: "center", stagger: 0.1, hl: ["RAPIDE"], at: [c("quelqu'un") - 0.05, c("d'encore"), c("plus rapide"), c("rapide")] });
    },
  });
})();
