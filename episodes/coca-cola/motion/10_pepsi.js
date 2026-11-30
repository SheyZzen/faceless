// PARTIE 10 — LE PEPSI CHALLENGE : l'adversaire, Dallas 1975, le test à l'aveugle, le biais de la gorgée ; « on ne touche pas à la recette ».
/* global M */
(() => {
  const C = M.C, c = M.cues("10"), S = M.scene["10"];
  const PEP = "#1F4FA8";
  const tSou = c("Vous vous souvenez");
  M.music("pepsi", S.start + 0.2, tSou - 0.3, 0, 1.0, 0.4);   // funk 70's, coupé net avant le rappel

  // 10.1 — Un adversaire : Pepsi, né lui aussi dans une pharmacie ; le petit frère ----------------------------------------------
  const tAdv = c("avec un adversaire"), tPep = c("Pepsi"), tFre = c("petit frère");
  M.sfx("level_start", tAdv + 0.1, -8);
  M.sfx("impact", tPep + 0.1, -8);
  M.shot({
    t0: S.start - 0.05, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "UN JEU, C'EST PLUS DRÔLE AVEC UN ADVERSAIRE", M.W / 2, 270, { size: 40, w: 900, ls: 2, al: "center", a: M.p(t, S.start + 0.2, 0.5) });
      // deux joueurs face à face
      const a1 = M.p(t, c("elle en a un") - 0.3, 0.5), a2 = M.p(t, tPep - 0.1, 0.5, M.e.outBack);
      M.can(ctx, 560, 520, 1.0, { a: a1 });
      M.txt(ctx, "JOUEUR 1", 560, 740, { size: 30, w: 900, ls: 4, al: "center", col: C.beige, a: a1 });
      M.txt(ctx, "VS", M.W / 2, 545, { size: 90, w: 900, ls: 4, al: "center", col: C.dim, a: a2 });
      M.can(ctx, 1360, 520, 1.0, { a: a2, col: PEP, label: "" });
      M.txt(ctx, "PEPSI", 1360, 740, { size: 44, w: 900, ls: 4, al: "center", a: a2 });
      M.txt(ctx, "née elle aussi dans une pharmacie · fin du XIXe siècle", 1360, 790, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, c("dans une pharmacie"), 0.5) });
      const af = M.p(t, tFre - 0.2, 0.5);
      M.txt(ctx, "LE « PETIT FRÈRE »", M.W / 2, 880, { size: 36, w: 900, ls: 4, al: "center", col: PEP, a: af });
      M.txt(ctx, "MOINS CHER · MOINS PRESTIGIEUX", M.W / 2, 935, { size: 26, w: 700, ls: 4, al: "center", col: C.grey, a: M.p(t, c("Moins cher"), 0.4) });
      M.chapter(ctx, t, S.start + 0.2, 9, "Le Pepsi Challenge");
    },
  });

  // 10.2 — 1975, Dallas : le Pepsi Challenge ; deux verres sans étiquette ; les buveurs de Coca choisissent Pepsi -------------------
  const t75 = c("en 1975"), tCh = c("le Pepsi Challenge"), tVer = c("deux verres sans étiquette"), tTele = c("à la télé"), tCho = c("choisissent le Pepsi");
  M.sfx("snare_roll", tCh - 0.6, -10);
  M.sfx("impact_big", tCh + 0.4, -7);
  M.sfx("ui_click", tVer, -10);
  M.sfx("crowd", tCho, -14, { len: 2.5, fo: 1 });
  M.shot({
    t0: c("Et puis en 1975") - 0.3, tin: { type: "whip", dur: 0.55 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(31,79,168,0.12)" });
      const am = M.env(t, s.t0, tCh - 0.2, 0.4, 0.4);
      if (am > 0) {
        const cam = M.cam(-96.8, 34, 8000);
        ctx.save(); ctx.globalAlpha *= am; M.map(ctx, cam, { hl: { [M.ID.US]: "#22262e" } }); ctx.restore();
        const [x, y] = M.proj(...M.CITY.dallas, cam);
        M.pin(ctx, x, y, t, t75, { label: "DALLAS · 1975", size: 34, a: am, col: PEP });
      }
      const ac = M.p(t, tCh - 0.2, 0.5);
      if (ac > 0) {
        M.chars(ctx, "LE PEPSI CHALLENGE", M.W / 2, 240, t, tCh, { size: 96, w: 900, ls: 6, al: "center", stagger: 0.03 });
        M.txt(ctx, "DÉGUSTATION À L'AVEUGLE", M.W / 2, 300, { size: 30, w: 700, ls: 8, al: "center", col: C.beige, a: M.p(t, c("l'aveugle"), 0.4) });
        // deux verres anonymes A / B
        [["A", 700], ["B", 1220]].forEach(([l, x], i) => {
          const a = M.p(t, tVer - 0.2 + i * 0.2, 0.5, M.e.outBack);
          ctx.save(); ctx.globalAlpha *= a;
          ctx.fillStyle = "#3b1a0e"; ctx.beginPath(); ctx.moveTo(x - 90, 450); ctx.lineTo(x + 90, 450); ctx.lineTo(x + 70, 760); ctx.lineTo(x - 70, 760); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - 100, 410); ctx.lineTo(x - 72, 770); ctx.lineTo(x + 72, 770); ctx.lineTo(x + 100, 410); ctx.stroke();
          ctx.restore();
          M.bubbles(ctx, t, x - 70, 470, 140, 280, { n: 14, a: 0.5 * a, seed: 7 + i });
          M.txt(ctx, l, x, 850, { size: 60, w: 900, al: "center", a });
        });
        const ap = M.p(t, tCho - 0.1, 0.5, M.e.outBack);
        if (ap > 0) {
          M.circle(ctx, 1220, 600, 190 * ap, { stroke: PEP, w: 6 });
          M.txt(ctx, "« LES BUVEURS DE COCA CHOISISSENT LE PEPSI »", M.W / 2, 400, { size: 32, w: 900, ls: 1, al: "center", col: C.white, a: ap });
        }
      }
    },
  });

  // 10.3 — Enlevez la marque, notre boisson gagne ; Pepsi attaque là où Coca ne joue pas : le goût, le liquide ----------------
  const tEnl = c("enlevez la marque"), tGag = c("notre boisson gagne"), tAtt = c("Pepsi attaque Coca-Cola"), tGou = c("sur le goût");
  M.sfx("stamp", tEnl + 0.1, -9);
  M.sfx("impact", tGag + 0.2, -8);
  M.sfx("whoosh_soft", tAtt - 0.3, -10);
  M.shot({
    t0: c("Le message est simple") - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a1 = M.env(t, c("Le message est simple"), tAtt - 0.3, 0.4, 0.4);
      M.can(ctx, M.W / 2, 470, 1.05, { a: a1, label: M.p(t, tEnl, 0.3) >= 1 ? "" : "COLA" });
      M.txt(ctx, "ENLEVEZ LA MARQUE,", M.W / 2, 760, { size: 56, w: 900, ls: 3, al: "center", a: a1 * M.p(t, tEnl - 0.1, 0.4) });
      M.txt(ctx, "NOTRE BOISSON GAGNE.", M.W / 2, 840, { size: 56, w: 900, ls: 3, al: "center", col: PEP, a: a1 * M.p(t, tGag - 0.1, 0.4) });
      const a2 = M.p(t, tAtt - 0.3, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "PEPSI ATTAQUE LÀ OÙ COCA-COLA NE JOUE PAS", M.W / 2, 260, { size: 42, w: 900, ls: 2, al: "center", a: a2 });
        const zs = [["LE GOÛT", tGou], ["LE LIQUIDE", c("sur le liquide")], ["L'EAU SUCRÉE", c("sur l'eau sucrée")]];
        zs.forEach(([z, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 420 + i * 540;
          M.rrect(ctx, x - 230, 420, 460, 260, 12, { fill: "#141a26", stroke: PEP, w: 2, a });
          M.icon(ctx, ["droplet", "glass-water", "candy"][i], x, 510, 70, { col: C.white, a });
          M.txt(ctx, z, x, 630, { size: 40, w: 900, ls: 2, al: "center", a });
        });
      }
    },
  });

  // 10.4 — Le biais : une seule gorgée → la plus sucrée gagne ; mais les chiffres font peur ; part de marché s'effrite -------------
  const tBia = c("ont un biais"), tGor = c("Sur une seule gorgée"), tSuc = c("la plus sucrée"), tPeur = c("les chiffres font peur"), tEff = c("s'effrite");
  M.sfx("notification", tBia, -12);
  M.sfx("heartbeat", tPeur, -9);
  M.shot({
    t0: c("Des critiques") - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = M.env(t, c("Des critiques"), tPeur - 0.3, 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "PLUS TARD, DES CRITIQUES : CES TESTS ONT UN BIAIS", M.W / 2, 220, { size: 38, w: 900, ls: 2, al: "center", a: a1 * M.p(t, tBia - 0.6, 0.5) });
        M.icon(ctx, "droplet", 560, 480, 120, { col: C.beige, a: a1 * M.p(t, tGor - 0.1, 0.4) });
        M.txt(ctx, "1 GORGÉE", 560, 640, { size: 50, w: 900, ls: 2, al: "center", a: a1 * M.p(t, tGor - 0.1, 0.4) });
        M.txt(ctx, "→ LA PLUS SUCRÉE GAGNE", 560, 710, { size: 34, w: 900, al: "center", col: M.COKE, a: a1 * M.p(t, tSuc, 0.4) });
        M.can(ctx, 1360, 480, 0.8, { a: a1 * M.p(t, c("sur une cannette entière") - 0.3, 0.4), label: "" });
        M.txt(ctx, "1 CANETTE ENTIÈRE", 1360, 680, { size: 40, w: 900, ls: 2, al: "center", a: a1 * M.p(t, c("sur une cannette entière") - 0.3, 0.4) });
        M.txt(ctx, "= ça ne dit pas grand-chose", 1360, 730, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, c("sur une cannette entière"), 0.4) });
      }
      const a2 = M.p(t, tPeur - 0.3, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "CHEZ COCA-COLA, LES CHIFFRES FONT PEUR", M.W / 2, 220, { size: 44, w: 900, ls: 2, al: "center", col: M.COKE, a: a2 });
        // courbe de part de marché qui s'effrite
        const pts = [[300, 420], [500, 430], [700, 450], [900, 470], [1100, 520], [1300, 560], [1500, 620], [1650, 690]];
        const p = M.p(t, tEff - 0.8, 1.8, M.e.inOutSine), n = (pts.length - 1) * p;
        ctx.save(); ctx.globalAlpha *= a2; ctx.strokeStyle = M.COKE; ctx.lineWidth = 6; ctx.beginPath();
        for (let i = 0; i <= Math.floor(n); i++) (i ? ctx.lineTo(...pts[i]) : ctx.moveTo(...pts[i]));
        if (n < pts.length - 1) { const k = Math.floor(n), f = n - k; ctx.lineTo(M.lerp(pts[k][0], pts[k + 1][0], f), M.lerp(pts[k][1], pts[k + 1][1], f)); }
        ctx.stroke(); ctx.restore();
        M.line(ctx, 280, 760, 1680, 760, { col: "#333", w: 2, a: a2 });
        M.txt(ctx, "PART DE MARCHÉ", 300, 800, { size: 24, w: 700, ls: 4, col: C.grey, a: a2 });
        M.txt(ctx, "illustration", 1680, 800, { size: 22, w: 500, fam: "t", al: "right", col: C.grey, a: a2 });
      }
    },
  });

  // 10.5 — Au siège d'Atlanta : toucher à la recette ? Vous vous souvenez ? ON NE TOUCHE PAS À LA RECETTE ---------------------------
  const tSie = c("au siège d'Atlanta"), tTou = c("toucher à la recette"), tOn = c("On ne touche pas à la recette");
  M.sfx("drone_low", tSie - 0.3, -14, { len: 6, fo: 1 });
  M.sfx("vault", tOn - 0.1, -6);
  M.shot({
    t0: tSie - 0.5, tin: { type: "black", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0c0c0c" });
      M.icon(ctx, "building", M.W / 2, 380, 150, { col: C.dim, a: M.p(t, tSie, 0.5), sw: 1.4 });
      M.txt(ctx, "ATLANTA, AU SIÈGE…", M.W / 2, 540, { size: 36, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tSie, 0.5) * (1 - M.p(t, tSou - 0.2, 0.3)) });
      M.txt(ctx, "« ET SI ON TOUCHAIT À LA RECETTE ? »", M.W / 2, 620, { size: 50, w: 900, ls: 2, al: "center", a: M.p(t, tTou - 0.4, 0.5) * (1 - M.p(t, tSou - 0.2, 0.3)) });
      const ar = M.p(t, tSou - 0.2, 0.3);
      if (ar > 0) {
        ctx.save(); ctx.fillStyle = `rgba(8,8,8,${0.85 * ar})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "VOUS VOUS SOUVENEZ ?", M.W / 2, 420, { size: 44, w: 300, ls: 6, al: "center", col: C.beige, a: ar });
        M.icon(ctx, "lock", M.W / 2, 560, 110, { col: M.COKE, a: M.p(t, tOn, 0.3) });
        M.txt(ctx, "ON NE TOUCHE PAS À LA RECETTE", M.W / 2, 720, { size: 72, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tOn, 0.3) });
      }
    },
  });
})();
