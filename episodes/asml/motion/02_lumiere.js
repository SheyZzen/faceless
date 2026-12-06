// PARTIE 02 — GRAVER AVEC DE LA LUMIÈRE : la lithographie comme une photo, la règle de la longueur d'onde,
// la loi de Moore, « celui qui fabrique la meilleure pointe tient tout le reste ».
/* global M */
(() => {
  const C = M.C, c = M.cues("02"), S = M.scene["02"];
  const tE = M.enterPart("02");

  // 2.1 — On la photographie : la lithographie --------------------------------------------------------------------------
  const tPho = c("on la photographie"), tLit = c("Ça s'appelle la lithographie"), tArg = c("appareil photo argentique");
  M.sfx("camera_shutter", tPho + 0.5, -6);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0e0e0e" });
      const fl = M.env(t, tPho + 0.45, tPho + 0.9, 0.05, 0.4);
      M.icon(ctx, "camera", M.W / 2, 400, 230, { col: C.white, sw: 1.2, a: M.p(t, tE, 0.6) });
      M.txt(ctx, "ON LA PHOTOGRAPHIE", M.W / 2, 640, { size: 60, w: 900, ls: 5, al: "center", a: M.p(t, tPho, 0.5) * (1 - M.p(t, tLit - 0.2, 0.3)) });
      M.chars(ctx, "LITHOGRAPHIE", M.W / 2, 660, t, tLit + 0.3, { size: 110, w: 900, ls: 10, al: "center", stagger: 0.04 });
      M.txt(ctx, "le même principe qu'un vieil appareil photo argentique", M.W / 2, 740, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tArg, 0.5) });
      M.white(ctx, fl * 0.8);
    },
  });

  // 2.2 — Plan IA : une galette de silicium, bien ronde, bien plate ---------------------------------------------------------
  const tGal = c("On prend une galette"), tRes = c("On la recouvre");
  M.sfx("cleanroom_air", tGal - 0.3, -16, { len: 4.5, fo: 1 });
  M.shot({
    t0: tGal - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "wafer", s.lt);
      M.kicker(ctx, "ÉTAPE 1", 150, 660, M.p(t, tGal, 0.5));
      M.txt(ctx, "UNE GALETTE DE SILICIUM", 150, 740, { size: 64, w: 900, ls: 3, a: M.p(t, tGal + 0.2, 0.5), shadow: 20 });
      M.txt(ctx, "bien ronde, bien plate", 152, 795, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tGal + 0.8, 0.5), shadow: 12 });
    },
  });

  // 2.3 — Résine, masque, réduction, exposition… on rince, on grave, on recommence ---------------------------------------------
  const tRes2 = c("résine sensible"), tMas = c("à travers un masque"), tPoc = c("une sorte de pochoir"), tRed = c("La machine réduit"), tTou = c("Là où la lumière touche"),
    tRin = c("On rince"), tDiz = c("Des dizaines de fois"), tMil = c("des milliards de transistors", { after: tDiz });
  M.sfx("whoosh_soft", tMas - 0.2, -12); M.sfx("laser_shot", tTou, -18); M.sfx("tick_roll", tDiz, -14, { len: 2, fo: 0.5 });
  M.shot({
    t0: tRes - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const X = 700, a0 = 1 - M.p(t, tRin - 0.3, 0.4);
      // galette (vue de profil) + résine
      M.rrect(ctx, X - 330, 760, 660, 34, 6, { fill: "#55525a", a: M.p(t, tRes - 0.2, 0.4) });
      const ar = M.p(t, tRes2 - 0.2, 0.6);
      M.rrect(ctx, X - 330, 740, 660 * ar, 20, 4, { fill: "#8a5a3a", a: 0.9 });
      M.txt(ctx, "RÉSINE SENSIBLE À LA LUMIÈRE", X + 360, 758, { size: 24, w: 700, fam: "t", ls: 2, col: C.beige, a: ar * a0 });
      M.txt(ctx, "GALETTE DE SILICIUM", X + 360, 790, { size: 24, w: 700, fam: "t", ls: 2, col: C.grey, a: M.p(t, tRes, 0.4) * a0 });
      // source + masque
      const am = M.p(t, tMas - 0.2, 0.5);
      M.circle(ctx, X, 160, 34, { fill: M.LIGHT, a: am }); M.glow(ctx, X, 160, 120, "rgba(217,201,242,.5)", am);
      M.rrect(ctx, X - 230, 300, 460, 22, 3, { fill: "#2a2a2a", stroke: C.beige, w: 2, a: am });
      for (let i = 0; i < 9; i++) if (i % 2 === 0) M.rrect(ctx, X - 210 + i * 48, 300, 36, 22, 2, { fill: M.LIGHT, a: am * 0.35 });
      M.txt(ctx, "MASQUE", X + 260, 318, { size: 24, w: 700, fam: "t", ls: 2, col: C.beige, a: am * a0 });
      M.txt(ctx, "le pochoir qui porte le dessin du circuit", X + 260, 350, { size: 22, w: 500, fam: "t", col: C.grey, a: M.p(t, tPoc, 0.5) * a0 });
      // lentille de réduction
      const al = M.p(t, tRed - 0.2, 0.5);
      ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = C.beige; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.ellipse(X, 500, 200, 26, 0, 0, 7); ctx.stroke(); ctx.restore();
      M.txt(ctx, "OPTIQUE : RÉDUIT L'IMAGE", X + 260, 508, { size: 24, w: 700, fam: "t", ls: 2, col: C.beige, a: al * a0 });
      // faisceau
      const pb = M.p(t, tMas, 1.0);
      ctx.save(); ctx.globalAlpha *= 0.28 * pb; ctx.fillStyle = M.LIGHT;
      ctx.beginPath(); ctx.moveTo(X - 30, 180); ctx.lineTo(X + 30, 180); ctx.lineTo(X + 220, 300); ctx.lineTo(X - 220, 300); ctx.fill();
      if (al > 0) { ctx.globalAlpha = 0.28 * al; ctx.beginPath(); ctx.moveTo(X - 220, 322); ctx.lineTo(X + 220, 322); ctx.lineTo(X + 190, 480); ctx.lineTo(X - 190, 480); ctx.fill();
        ctx.beginPath(); ctx.moveTo(X - 190, 520); ctx.lineTo(X + 190, 520); ctx.lineTo(X + 60, 740); ctx.lineTo(X - 60, 740); ctx.fill(); }
      ctx.restore();
      const at = M.p(t, tTou, 0.6);                                              // motif imprimé dans la résine
      for (let i = 0; i < 5; i++) M.rrect(ctx, X - 55 + i * 24, 742, 12, 16, 1, { fill: M.LIGHT, a: at });
      M.txt(ctx, "LÀ OÙ LA LUMIÈRE TOUCHE, LA RÉSINE CHANGE", X, 870, { size: 30, w: 800, ls: 2, al: "center", a: at * a0 });
      // on recommence : couches empilées
      const ac = M.p(t, tRin - 0.3, 0.5);
      if (ac > 0) {
        M.veil(ctx, ac, { max: 0.92 });
        ["ON RINCE", "ON GRAVE", "ON RECOMMENCE"].forEach((w, i) => M.txt(ctx, w, 160, 330 + i * 90, { size: 60, w: 900, ls: 3, a: M.p(t, c(w.toLowerCase().replace("on ", "on ")) - 0.1, 0.4) * ac, col: i === 2 ? C.red : C.white }));
        const n = Math.round(M.lerp(1, 40, M.p(t, tDiz, 2.6, M.e.inOutSine)));
        for (let i = 0; i < n; i++) {
          const y = 760 - i * 11;
          ctx.save(); ctx.globalAlpha = ac * (0.5 + 0.5 * (i / 40));
          ctx.fillStyle = i % 3 === 0 ? "#5a4434" : i % 3 === 1 ? "#45434a" : "#3a3936";
          ctx.beginPath(); ctx.moveTo(1150, y); ctx.lineTo(1500, y - 60); ctx.lineTo(1760, y); ctx.lineTo(1410, y + 60); ctx.closePath(); ctx.fill(); ctx.restore();
        }
        M.txt(ctx, "DES DIZAINES DE COUCHES", 1455, 860, { size: 30, w: 800, ls: 3, al: "center", col: C.beige, a: M.p(t, tDiz, 0.5) });
        M.txt(ctx, "→ des milliards de transistors empilés", 160, 640, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tMil, 0.5) });
      }
    },
  });

  // 2.4 — La règle : plus la longueur d'onde est courte, plus on dessine petit (feutre / pointe fine) ----------------------------
  const tReg = c("voilà la règle"), tOnd = c("longueur d'onde courte"), tFeu = c("avec un feutre"), tPoi = c("Avec une pointe très fine");
  M.sfx("impact", tReg + 0.6, -8); M.sfx("pencil", tFeu + 0.3, -10); M.sfx("pencil", tPoi + 0.5, -12);
  M.shot({
    t0: c("Et maintenant, voilà") - 0.3, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.kicker(ctx, "LA RÈGLE LA PLUS IMPORTANTE DE CETTE HISTOIRE", 150, 200, M.p(t, tReg, 0.5));
      M.words(ctx, "LONGUEUR D'ONDE PLUS COURTE = DESSIN PLUS PETIT", 150, 290, t, tOnd - 0.2, { size: 54, w: 900, stagger: 0.12, hl: [3, 7] });
      const ow = (y, lam, col, tm, lab) => {                                   // deux ondes
        const p = M.p(t, tm, 1.2, M.e.inOutSine);
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath();
        for (let x = 0; x <= 760 * p; x += 3) { const yy = y + Math.sin((x / lam) * Math.PI * 2 - t * 4) * 36; x ? ctx.lineTo(160 + x, yy) : ctx.moveTo(160, yy); }
        ctx.stroke(); ctx.restore();
        M.txt(ctx, lab, 160, y - 60, { size: 24, w: 700, fam: "t", ls: 3, col: C.beige, a: p });
      };
      ow(450, 190, C.grey, tOnd - 0.4, "ONDE LONGUE");
      ow(640, 48, M.LIGHT, tOnd + 0.3, "ONDE COURTE");
      // feutre / pointe fine
      const af = M.p(t, tFeu - 0.1, 0.5);
      M.card(ctx, 1040, 360, 720, 220, af);
      M.txt(ctx, "FEUTRE", 1080, 410, { size: 22, w: 700, fam: "t", ls: 4, col: C.beige, a: af });
      M.wipe(ctx, M.p(t, tFeu + 0.3, 1.0), 1060, 420, 700, 150, () => M.txt(ctx, "PUCE", 1080, 545, { size: 140, w: 900, ls: 10, col: C.grey }));
      const ap = M.p(t, tPoi - 0.1, 0.5);
      M.card(ctx, 1040, 610, 720, 220, ap, { accent: C.red });
      M.txt(ctx, "POINTE TRÈS FINE", 1080, 660, { size: 22, w: 700, fam: "t", ls: 4, col: C.beige, a: ap });
      M.wipe(ctx, M.p(t, tPoi + 0.5, 1.6), 1060, 670, 700, 150, () => {
        for (let r = 0; r < 5; r++) M.txt(ctx, "PUCE PUCE PUCE PUCE PUCE PUCE PUCE PUCE PUCE PUCE PUCE", 1080, 705 + r * 22, { size: 16, w: 800, ls: 2, col: C.white });
      });
    },
  });

  // 2.5 — 1965, Gordon Moore : doublement ~ tous les deux ans. Pas une loi de la physique : un objectif -----------------------
  const t65 = c("En 1965"), tPred = c("fait une prédiction"), tDbl = c("va doubler"), t2a = c("environ deux ans"), tLoi = c("la fameuse loi de Moore"), tObj = c("c'est un objectif");
  M.sfx("typewriter", tPred, -14, { len: 1.2 });
  M.sfx("stamp", tObj + 0.2, -8);
  M.shot({
    t0: t65 - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = 1 - M.p(t, tDbl - 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "1965", M.W / 2, 330, { size: 120, w: 900, ls: 8, al: "center", a: M.p(t, t65, 0.5) * a1 });
        ctx.save(); ctx.globalAlpha *= a1; M.person(ctx, t, t65 + 0.8, "LA PRÉDICTION", "GORDON MOORE", "futur cofondateur d'Intel", 580, 420); ctx.restore();
      }
      const a2 = M.p(t, tDbl - 0.3, 0.5);
      if (a2 > 0) {
        const X0 = 220, X1 = 1280, Y0 = 800, Y1 = 230;
        M.line(ctx, X0, Y0, X1, Y0, a2, { col: C.dim, w: 2 }); M.line(ctx, X0, Y0, X0, Y1, a2, { col: C.dim, w: 2 });
        M.txt(ctx, "TRANSISTORS PAR PUCE", X0, Y1 - 24, { size: 22, w: 700, fam: "t", ls: 3, col: C.beige, a: a2 });
        const p = M.p(t, tDbl, 3.2, M.e.inOutSine);
        ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 5; ctx.beginPath();
        for (let k = 0; k <= 60 * p; k++) { const u = k / 60, x = X0 + u * (X1 - X0), y = Y0 - (Math.pow(2, u * 10) - 1) / 1023 * (Y0 - Y1); k ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke(); ctx.restore();
        for (let k = 1; k <= 5; k++) {
          const u = k / 5, a = M.p(t, tDbl + 0.5 + k * 0.45, 0.3);
          M.txt(ctx, "×2", X0 + u * (X1 - X0) - 30, Y0 - (Math.pow(2, u * 10) - 1) / 1023 * (Y0 - Y1) - 20, { size: 26, w: 900, col: C.white, a: a * 0.9 });
        }
        M.txt(ctx, "≈ TOUS LES DEUX ANS", 1360, 420, { size: 44, w: 900, ls: 2, a: M.p(t, t2a, 0.5) });
        M.txt(ctx, "LA LOI DE MOORE", 1360, 500, { size: 34, w: 700, fam: "t", ls: 4, col: C.beige, a: M.p(t, tLoi, 0.5) });
        M.stampTxt(ctx, t, tObj, "UN OBJECTIF", 1560, 680, { size: 56 });
        M.txt(ctx, "pas une loi de la physique", 1560, 790, { size: 28, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("Ce n'est pas une loi"), 0.5) });
      }
    },
  });

  // 2.6 — Depuis 60 ans : pointe plus fine, lumière plus courte, meilleure machine. Celui qui fabrique la meilleure pointe… -------
  const t60 = c("depuis 60 ans"), tFin = c("une pointe plus"), tCou = c("une lumière plus courte"), tMei = c("une meilleure machine"), tCel = c("celui qui fabrique la meilleure pointe"), tRes3 = c("tient tout le reste");
  M.sfx("pop", tFin + 0.2, -11); M.sfx("pop", tCou, -11); M.sfx("pop", tMei, -11); M.sfx("impact_big", tRes3 + 0.1, -7);
  M.shot({
    t0: t60 - 0.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.08)" });
      const a0 = 1 - M.p(t, tCel - 0.4, 0.4);
      M.txt(ctx, "DEPUIS 60 ANS, IL FAUT SANS CESSE…", 160, 260, { size: 40, w: 600, fam: "t", ls: 4, col: C.beige, a: M.p(t, t60, 0.5) * a0 });
      ctx.save(); ctx.globalAlpha *= a0;
      M.facts(ctx, t, [["pencil", "UNE POINTE PLUS FINE", tFin], ["sun", "UNE LUMIÈRE PLUS COURTE", tCou], ["factory", "UNE MEILLEURE MACHINE", tMei, true]], 160, 420, { size: 56, step: 130 });
      ctx.restore();
      const a1 = M.p(t, tCel - 0.2, 0.5);
      if (a1 > 0) {
        M.txt(ctx, "RETENEZ ÇA", M.W / 2, 330, { size: 32, w: 600, fam: "t", ls: 10, al: "center", col: C.beige, a: a1 });
        M.words(ctx, "CELUI QUI FABRIQUE LA MEILLEURE POINTE", M.W / 2 - 610, 480, t, tCel, { size: 64, w: 900, stagger: 0.1 });
        M.chars(ctx, "TIENT TOUT LE RESTE", M.W / 2, 620, t, tRes3, { size: 100, w: 900, ls: 6, al: "center", stagger: 0.04, col: C.red });
      }
    },
  });
})();
