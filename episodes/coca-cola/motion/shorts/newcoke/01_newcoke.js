// SHORT NATIF VERTICAL (1080×1920) — « Le jour où Coca-Cola a changé sa recette » (New Coke, 1985)
// Zone utile : y 150 → 1180 (sous-titres en bas, interface YouTube).
/* global M */
(() => {
  const C = M.C, c = M.cues("11"), CX = M.W / 2;

  // V1 — 23 avril 1985 : le nouveau Coke ; plus sucré, plus doux ; sur le papier on le préfère -------------------------
  const t23 = c("Le 23 avril 1985"), tNew = c("le nouveau Coke"), tSuc = c("Plus sucré"), tDoux = c("plus doux"), tPap = c("sur le papier");
  M.shot({
    t0: t23 - 0.3,
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.12)" });
      M.txt(ctx, "23 AVRIL", CX, 300, { size: 120, w: 900, ls: 4, al: "center", a: M.p(t, t23, 0.4) });
      M.txt(ctx, "1985", CX, 420, { size: 120, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, t23 + 0.4, 0.4) });
      const ao = M.p(t, tNew - 0.1, 0.5);
      M.can(ctx, CX - 200, 720, 1.1, { a: 0.35 * ao, label: "" });
      M.line(ctx, CX - 300, 580, CX - 100, 860, { col: M.COKE, w: 8, a: M.p(t, c("remplace l'ancien"), 0.3) });
      M.can(ctx, CX + 200, 720, 1.1, { a: M.p(t, tNew, 0.5, M.e.outBack), col: "#C9302A", label: "NEW" });
      [["PLUS SUCRÉ", tSuc], ["PLUS DOUX", tDoux], ["SUR LE PAPIER, ON LE PRÉFÈRE", tPap]].forEach(([s, tm], i) =>
        M.txt(ctx, s, CX, 990 + i * 70, { size: i === 2 ? 40 : 52, w: 900, ls: 2, al: "center", col: i === 2 ? C.beige : C.white, a: M.p(t, tm - 0.1, 0.4) }));
    },
  });

  // V2 — La catastrophe : appels, lettres, stocks, « on nous a volé quelque chose » ---------------------------------------
  const tCat = c("c'est la catastrophe"), tApp = c("Des appels furieux"), tLet = c("des lettres par milliers"), tSto = c("font des stocks"), tVol = c("on leur a volé");
  M.shot({
    t0: tCat - 0.15, post: { grain: 0.14 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#140b0b", glow: "rgba(179,36,31,0.2)" });
      const sh = M.env(t, tCat, tCat + 0.6, 0.02, 0.4) * 16;
      ctx.save(); ctx.translate(Math.sin(t * 70) * sh, Math.cos(t * 55) * sh);
      M.txt(ctx, "LA", CX, 280, { size: 80, w: 300, ls: 10, al: "center", col: C.beige, a: M.p(t, tCat, 0.15) });
      M.txt(ctx, "CATASTROPHE", CX, 400, { size: 130, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tCat, 0.15) });
      ctx.restore();
      const r = M.rng(13);
      const nP = Math.floor(16 * M.p(t, tApp - 0.1, 1.5));
      for (let k = 0; k < nP; k++) M.icon(ctx, "phone-call", 100 + r() * 880, 500 + r() * 220, 50, { col: k % 3 ? C.beige : M.COKE, a: 0.8 });
      const nL = Math.floor(34 * M.p(t, tLet - 0.1, 1.5));
      for (let k = 0; k < nL; k++) M.icon(ctx, "mail", 100 + r() * 880, 760 + r() * 180, 44, { col: C.beige, a: 0.7 });
      const nS = Math.floor(14 * M.p(t, tSto - 0.1, 1.5));
      for (let k = 0; k < nS; k++) M.can(ctx, 170 + (k % 7) * 125, 1080 - Math.floor(k / 7) * 130, 0.4, { label: "" });
      const av = M.p(t, tVol - 0.6, 0.5);
      if (av > 0) {
        ctx.save(); ctx.fillStyle = `rgba(14,8,8,${0.92 * av})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        ["« ON NOUS", "A VOLÉ", "QUELQUE", "CHOSE »"].forEach((w, i) => M.txt(ctx, w, CX, 500 + i * 140, { size: 120, w: 900, ls: 2, al: "center", col: i === 1 ? M.COKE : C.white, a: M.p(t, tVol - 0.6 + i * 0.15, 0.4) }));
      }
    },
  });

  // V3 — 79 jours plus tard : marche arrière, Coca-Cola classique ------------------------------------------------------------
  const t11 = c("Le 11 juin 1985"), t79 = c("79 jours plus tard"), tMar = c("fait marche arrière"), tCla = c("Coca-Cola classique");
  M.shot({
    t0: t11 - 0.2, tin: { type: "whip", dur: 0.5, dir: "up" },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.counter(ctx, 0, 79, M.p(t, t11, Math.max(0.6, t79 - t11 + 0.4), M.e.outCubic), CX, 560, { size: 380, w: 900, al: "center", a: M.p(t, t11 - 0.1, 0.4) });
      M.txt(ctx, "JOURS PLUS TARD", CX, 680, { size: 64, w: 900, ls: 6, al: "center", col: C.beige, a: M.p(t, t79, 0.4) });
      M.txt(ctx, "JUILLET 1985", CX, 750, { size: 40, w: 500, ls: 10, al: "center", col: C.grey, a: M.p(t, t79, 0.4) });
      M.txt(ctx, "MARCHE", CX, 920, { size: 110, w: 900, ls: 6, al: "center", col: M.COKE, a: M.p(t, tMar, 0.3) });
      M.txt(ctx, "ARRIÈRE", CX, 1040, { size: 110, w: 900, ls: 6, al: "center", col: M.COKE, a: M.p(t, tMar + 0.2, 0.3) });
      M.txt(ctx, "retour de « Coca-Cola Classic »", CX, 1130, { size: 36, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tCla - 0.4, 0.5) });
    },
  });

  // V4 — On ne boit pas un goût, on boit une identité ; souvenirs ---------------------------------------------------------------
  const tVer = c("la vérité du jeu"), tGout = c("ne buvaient pas un goût"), tId = c("ils buvaient une identité"), tSie = c("Un siècle de souvenirs");
  M.shot({
    t0: c("Et c'est là qu'on comprend") - 0.3, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.12)" });
      M.txt(ctx, "LA VÉRITÉ DU JEU", CX, 260, { size: 48, w: 700, ls: 10, al: "center", col: C.beige, a: M.p(t, tVer, 0.5) });
      M.txt(ctx, "ON NE BOIT PAS", CX, 440, { size: 80, w: 900, ls: 3, al: "center", col: C.dim, a: M.p(t, tGout - 0.1, 0.4) });
      M.txt(ctx, "UN GOÛT", CX, 540, { size: 80, w: 900, ls: 3, al: "center", col: C.dim, a: M.p(t, tGout + 0.2, 0.4) });
      M.txt(ctx, "ON BOIT", CX, 700, { size: 100, w: 900, ls: 3, al: "center", a: M.p(t, tId, 0.4) });
      M.chars(ctx, "UNE IDENTITÉ", CX, 830, t, tId + 0.3, { size: 120, w: 900, ls: 4, al: "center", stagger: 0.04, col: M.COKE });
      [["medal", "LES SOLDATS", c("Les soldats")], ["gift", "NOËL", c("Noël")], ["mountain", "LA COLLINE PRÈS DE ROME", c("la colline")]].forEach(([ic, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack);
        M.icon(ctx, ic, 230, 980 + i * 70 - 12, 40, { col: C.beige, a });
        M.txt(ctx, l, 280, 980 + i * 70, { size: 36, w: 800, ls: 2, a });
      });
      M.txt(ctx, "UN SIÈCLE DE SOUVENIRS", CX, 940 - 30, { size: 30, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tSie, 0.4) * (1 - M.p(t, c("Les soldats") - 0.2, 0.3)) });
    },
  });

  // V5 — Pepsi avait raison… et tort : personne ne boit sans la marque ---------------------------------------------------------
  const tRai = c("Pepsi avait raison"), tTor = c("complètement tort"), tPers = c("personne ne boit sans la marque");
  M.shot({
    t0: tRai - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.icon(ctx, "check", CX, 330, 120, { col: "#6fbf73", a: M.p(t, tRai, 0.4) });
      M.txt(ctx, "PEPSI AVAIT RAISON", CX, 480, { size: 66, w: 900, ls: 2, al: "center", a: M.p(t, tRai, 0.4) });
      M.txt(ctx, "sans la marque, le liquide ne gagne pas forcément", CX, 540, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, c("le liquide ne gagne pas"), 0.4) });
      M.icon(ctx, "x", CX, 700, 120, { col: M.COKE, a: M.p(t, tTor - 0.1, 0.4) });
      M.txt(ctx, "… ET COMPLÈTEMENT TORT", CX, 850, { size: 62, w: 900, ls: 2, al: "center", a: M.p(t, tTor - 0.1, 0.4) });
      M.txt(ctx, "PERSONNE NE BOIT", CX, 1000, { size: 80, w: 900, ls: 3, al: "center", col: M.COKE, a: M.p(t, tPers, 0.4) });
      M.txt(ctx, "SANS LA MARQUE", CX, 1100, { size: 80, w: 900, ls: 3, al: "center", col: M.COKE, a: M.p(t, tPers + 0.4, 0.4) });
    },
  });
})();
