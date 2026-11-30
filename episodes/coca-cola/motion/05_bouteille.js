// PARTIE 05 — LA BOUTEILLE : les copieurs, le concours de 1915, la cabosse de cacao, le brevet ; tout grossit autour du liquide.
/* global M */
(() => {
  const C = M.C, c = M.cues("05"), S = M.scene["05"];
  M.music("bouteille", S.start + 0.4, M.scene["06"].start + 0.6, -2, 1.0, 1.2);

  // 5.1 — Les copieurs : imitations aux noms presque identiques ; nouvelle règle ------------------------------------------
  const tCop = c("les copieurs"), tImi = c("imitations"), tReg = c("une nouvelle règle"), tConf = c("impossible à confondre");
  const fakes = ["COCA-KOLA", "KOKA-NOLA", "COCA-COLE", "KOCA-COLA", "CO-COLA", "COLA-COCA", "COKO-LA", "COCA-CUBA", "TOKA-COLA"];
  M.sfx("whoosh_soft", S.start + 0.1, -10);
  M.sfx("achievement", tConf - 0.1, -8);
  M.shot({
    t0: S.start - 0.05, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.chapter(ctx, t, S.start + 0.2, 4, "La bouteille");
      M.txt(ctx, "LES COPIEURS DÉBARQUENT", M.W / 2, 260, { size: 44, w: 900, ls: 3, al: "center", a: M.p(t, tCop, 0.5) });
      fakes.forEach((f, i) => {
        const a = M.p(t, tImi - 0.2 + i * 0.12, 0.4, M.e.outBack), x = 330 + (i % 3) * 630, y = 430 + Math.floor(i / 3) * 120;
        M.txt(ctx, f, x, y, { size: 46, w: 900, ls: 2, al: "center", col: i === 4 ? C.beige : C.dim, a: a * (1 - 0.6 * M.p(t, tReg - 0.2, 0.4)) });
      });
      const ar = M.p(t, tReg - 0.2, 0.5);
      if (ar > 0) {
        M.rrect(ctx, M.W / 2 - 480, 380, 960, 260, 12, { fill: "rgba(16,16,16,.92)", stroke: M.COKE, w: 2, a: ar });
        M.txt(ctx, "NOUVELLE RÈGLE", M.W / 2, 460, { size: 30, w: 700, fam: "t", ls: 8, al: "center", col: M.COKE, a: ar });
        M.chars(ctx, "ÊTRE IMPOSSIBLE À CONFONDRE", M.W / 2, 570, t, tConf, { size: 64, w: 900, ls: 2, al: "center", stagger: 0.025 });
      }
    },
  });

  // 5.2 — Avril 1915 : 500 $, concours ; au toucher, dans le noir, même cassée ---------------------------------------------
  const tAv = c("Avril 1915"), t500 = c("500 dollars"), tCons = c("la consigne"), tTou = c("au toucher"), tNoir = c("dans le noir"), tCas = c("même cassée");
  M.sfx("typewriter", tAv, -10);
  M.sfx("coin", t500 + 0.2, -8);
  M.sfx("glitch", tCas + 0.3, -12);
  M.shot({
    t0: tAv - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.big(ctx, t, tAv, "AVRIL 1915", { x: 150, y: 220, size: 80, al: "left", stagger: 0.04 });
      M.txt(ctx, "LES EMBOUTEILLEURS VOTENT 500 $ ET LANCENT UN CONCOURS", 150, 290, { size: 28, w: 700, ls: 2, col: C.beige, a: M.p(t, t500, 0.5) });
      M.txt(ctx, "LA CONSIGNE : UNE BOUTEILLE QU'ON RECONNAÎT…", 150, 400, { size: 34, w: 900, ls: 2, a: M.p(t, tCons, 0.5) });
      const cols = [[tTou, "AU TOUCHER", "ear"], [tNoir, "DANS LE NOIR", "eye-off"], [tCas, "MÊME CASSÉE", "x"]];
      cols.forEach(([tm, lab, ic], i) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack), x = 380 + i * 580;
        M.rrect(ctx, x - 240, 470, 480, 380, 12, { fill: i === 1 ? "#0a0a0a" : "#1a1a1a", stroke: "#333", w: 2, a });
        if (i === 2) {                                   // éclats de verre
          ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#6f7f78";
          [[-60, 30, 0.4], [10, 60, -0.3], [50, 10, 0.9], [-20, 90, 1.4], [70, 80, 0.2]].forEach(([dx, dy, r]) => {
            ctx.save(); ctx.translate(x + dx, 640 + dy); ctx.rotate(r); ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(0, -18); ctx.lineTo(30, 8); ctx.closePath(); ctx.fill(); ctx.restore();
          });
          ctx.restore();
        } else M.bottle(ctx, x, 660, 0.42, a, { col: i === 1 ? "#3a3a3a" : C.white, w: 5 });
        M.icon(ctx, ic, x - 180, 520, 40, { col: M.COKE, a });
        M.txt(ctx, lab, x, 820, { size: 34, w: 900, ls: 2, al: "center", a });
      });
    },
  });

  // 5.3 — L'Indiana ; l'encyclopédie ; la cabosse du cacao → la bouteille ; brevet 16 novembre 1915 -----------------------------
  const tInd = c("verrerie de l'Indiana"), tEnc = c("une encyclopédie"), tCab = c("la cabosse du cacao"), tCot = c("ses côtes"), tBrev = c("le dessin est breveté");
  M.sfx("pencil", tCot, -9);
  M.sfx("stamp", tBrev + 0.2, -6);
  M.shot({
    t0: tInd - 0.3, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      const am = M.env(t, s.t0, tEnc + 0.8, 0.4, 0.5);
      if (am > 0) {
        const cam = M.cam(-87.4, 39.6, 26000);
        ctx.save(); ctx.globalAlpha *= am; M.map(ctx, cam, { hl: { [M.ID.US]: "#262422" } }); ctx.restore();
        const [x, y] = M.proj(...M.CITY.terrehaute, cam);
        M.pin(ctx, x, y, t, tInd, { label: "UNE PETITE VERRERIE", sub: "Indiana", size: 32, a: am });
      }
      const a2 = M.p(t, tEnc - 0.1, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "UNE ENCYCLOPÉDIE : « COLA » … « COCA » …", M.W / 2, 170, { size: 34, w: 800, ls: 3, al: "center", col: C.beige, a: a2 });
        // cabosse de cacao (ellipse côtelée) → contour de la bouteille
        const ac = M.p(t, tCab - 0.2, 0.6);
        ctx.save(); ctx.globalAlpha *= ac; ctx.translate(560, 520);
        ctx.fillStyle = "#6b3a1f"; ctx.beginPath(); ctx.ellipse(0, 0, 120, 230, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = "#8f5532"; ctx.lineWidth = 5;
        for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(0, 0, Math.abs(k) * 45 + 8, 225, 0, -Math.PI / 2, Math.PI / 2, k < 0); ctx.stroke(); }
        ctx.restore();
        M.txt(ctx, "LA CABOSSE DU CACAO", 560, 820, { size: 34, w: 900, ls: 2, al: "center", a: ac });
        M.txt(ctx, "le fruit du chocolat", 560, 865, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, c("le fruit du chocolat"), 0.5) });
        M.curve(ctx, [760, 520], [1060, 520], 0, M.p(t, tCot, 0.6), { col: M.COKE, w: 4, arrow: true });
        M.bottle(ctx, 1360, 520, 0.85, M.p(t, tCot, 2.2, M.e.inOutSine), { col: C.white, w: 5, ribs: M.p(t, c("Il s'en inspire"), 0.8), fill: "rgba(90,120,100,0.15)" });
        M.stampTxt(ctx, t, tBrev + 0.2, "BREVETÉE · 16 NOV. 1915", 1360, 860, { size: 40, rot: -0.05 });
      }
    },
  });

  // 5.4 — Le liquide n'a pas changé ; ce qui grossit, c'est tout autour ; rappel -------------------------------------------------
  const tLiq = c("Le liquide, lui, n'a pas changé"), tAut = c("tout ce qu'il y a autour"), tRap = c("Rappel");
  const layers = [["UN NOM", c("Un nom")], ["UNE ÉCRITURE", c("une écriture")], ["UNE FORME", c("une forme")], ["UNE COULEUR", c("une couleur")]];
  layers.forEach((l) => M.sfx("pop", l[1], -9));
  M.sfx("stamp_big", tRap + 0.05, -6);
  M.shot({
    t0: c("Donc la bouteille") - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a0 = M.env(t, c("Donc la bouteille"), tLiq - 0.3, 0.4, 0.4);
      M.txt(ctx, "LA BOUTEILLE LA PLUS CÉLÈBRE DE LA PLANÈTE", M.W / 2, 440, { size: 46, w: 900, ls: 2, al: "center", a: a0 });
      M.txt(ctx, "dessinée d'après une plante sans aucun rapport avec la boisson", M.W / 2, 510, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: a0 * M.p(t, c("strictement rien à voir"), 0.5) });
      const a1 = M.p(t, tLiq - 0.2, 0.5);
      if (a1 > 0) {
        // le liquide (petit cercle constant) et des anneaux qui grossissent autour
        M.circle(ctx, M.W / 2, 500, 70, { fill: "#3b1a0e", a: a1 });
        M.txt(ctx, "LE LIQUIDE", M.W / 2, 510, { size: 20, w: 800, ls: 2, al: "center", a: a1 });
        layers.forEach(([lab, tm], i) => {
          const p = M.p(t, tm - 0.1, 0.6, M.e.outBack), r = 70 + (i + 1) * 75;
          M.circle(ctx, M.W / 2, 500, r * p, { stroke: i === 3 ? M.COKE : C.beige, w: 3, a: p * 0.85 });
          M.txt(ctx, lab, M.W / 2 + r + 20, 500 - r * 0.55, { size: 28, w: 900, ls: 2, a: p });
        });
        M.txt(ctx, "N'A PAS CHANGÉ", M.W / 2, 220, { size: 40, w: 900, ls: 4, al: "center", col: C.beige, a: a1 });
        M.txt(ctx, "CE QUI GROSSIT : TOUT CE QU'IL Y A AUTOUR", M.W / 2, 870, { size: 34, w: 900, ls: 2, al: "center", a: M.p(t, tAut, 0.5) });
      }
      M.rappel(ctx, t, tRap, "", 520);
    },
  });
})();
