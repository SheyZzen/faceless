// SHORT NATIF VERTICAL (1080×1920) — « -589 milliards en une seule journée » (DeepSeek, 27 janvier 2025)
// Zone utile : y 150 → 1180 (sous-titres en bas, interface YouTube).
/* global M */
(() => {
  const C = M.C, c = M.cues("12"), CX = M.W / 2, G = M.GREEN, R = M.C.redHi;

  // V1 — 27 janvier 2025 : DeepSeek, modèle performant, beaucoup moins de puces que prévu -----------------------------------------
  const t27 = c("le 27 janvier 2025"), tDS = c("DeepSeek"), tMoi = c("beaucoup moins de puces");
  M.shot({
    t0: t27 - 0.3,
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      M.txt(ctx, "27 JANVIER", CX, 330, { size: 120, w: 900, ls: 4, al: "center", a: M.p(t, t27, 0.4) });
      M.txt(ctx, "2025", CX, 450, { size: 120, w: 900, ls: 4, al: "center", col: R, a: M.p(t, t27 + 0.4, 0.4) });
      const ad = M.p(t, tDS - 0.1, 0.5, M.e.outBack);
      M.rrect(ctx, 140, 560, 800, 200, 16, { fill: "#1b1c1a", stroke: "#3a3835", w: 2, a: ad });
      M.txt(ctx, "DEEPSEEK", CX, 650, { size: 80, w: 900, ls: 6, al: "center", a: ad });
      M.txt(ctx, "start-up chinoise · un modèle d'IA performant", CX, 715, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: ad });
      const am = M.p(t, tMoi - 0.2, 0.5);
      if (am > 0) {
        for (let k = 0; k < 10; k++) M.chip(ctx, 170 + (k % 5) * 185, 820 + Math.floor(k / 5) * 150, 0.42, { a: k < 3 ? 1 : 0.15 * am + (1 - am), col: k < 3 ? G : "#4a4844" });
        M.txt(ctx, "BEAUCOUP MOINS DE PUCES", CX, 1080, { size: 56, w: 900, ls: 2, al: "center", col: G, a: am });
        M.txt(ctx, "QUE PRÉVU", CX, 1145, { size: 56, w: 900, ls: 2, al: "center", col: G, a: am });
      }
    },
  });

  // V2 — Panique en bourse : -589 Md$ en une journée ; record de Wall Street ------------------------------------------------------
  const tPan = c("panique en bourse"), t589 = c("589 milliards"), tRec = c("Le plus gros plongeon");
  M.shot({
    t0: tPan - 0.4, tin: { type: "whip", dur: 0.45, dir: "up" }, post: { grain: 0.14 },
    draw(ctx, t) {
      M.desk(ctx, t, { base: "#140b0b", glow: "rgba(194,65,58,0.2)" });
      const sh = M.env(t, tPan, tPan + 0.7, 0.02, 0.4) * 14;
      ctx.save(); ctx.translate(Math.sin(t * 70) * sh, Math.cos(t * 55) * sh);
      M.txt(ctx, "PANIQUE", CX, 330, { size: 150, w: 900, ls: 6, al: "center", col: R, a: M.p(t, tPan, 0.15) });
      M.txt(ctx, "EN BOURSE", CX, 430, { size: 70, w: 900, ls: 8, al: "center", a: M.p(t, tPan + 0.2, 0.2) });
      ctx.restore();
      const pc = M.p(t, tPan, 1.4, M.e.inCubic);
      const pts = [[0, 0.9], [0.2, 0.92], [0.4, 0.88], [0.55, 0.7], [0.7, 0.45], [0.85, 0.3], [1, 0.22]];
      const [hx, hy] = M.chartLine(ctx, pts, 100, 500, 880, 300, pc, { col: R, w: 7, fill: "rgba(194,65,58,0.12)" });
      if (pc > 0) M.circle(ctx, hx, hy, 12, { fill: R });
      const a5 = M.p(t, t589 - 0.2, 0.4, M.e.outBack);
      M.txt(ctx, "EN UNE JOURNÉE", CX, 860, { size: 40, w: 800, ls: 6, al: "center", col: C.beige, a: a5 });
      M.counter(ctx, 0, 589, M.p(t, t589 - 0.2, 0.7), CX, 1010, { pre: "-", size: 190, w: 900, al: "center", col: R, a: a5 });
      M.txt(ctx, "MILLIARDS DE DOLLARS", CX, 1080, { size: 48, w: 900, ls: 4, al: "center", a: a5 });
      M.stampTxt(ctx, t, tRec + 0.5, "RECORD HISTORIQUE", CX, 1170, { size: 46 });
    },
  });

  // V3 — Et puis la machine repart ; 9 mois plus tard : 5 000 Md$ ; les autres ont toujours besoin de NVIDIA ------------------------
  const tRep = c("la machine repart"), t9 = c("Neuf mois plus tard"), tBes = c("ont toujours besoin de NVIDIA");
  M.shot({
    t0: tRep - 0.6, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(125,182,58,0.10)" });
      M.txt(ctx, "… PUIS LA MACHINE", CX, 300, { size: 70, w: 900, ls: 3, al: "center", a: M.p(t, tRep - 0.3, 0.4) });
      M.txt(ctx, "REPART", CX, 400, { size: 110, w: 900, ls: 6, al: "center", col: G, a: M.p(t, tRep, 0.4) });
      const pts = [[0, 0.1], [0.1, 0.02], [0.3, 0.25], [0.5, 0.42], [0.7, 0.6], [1, 0.95]];
      const pc = M.p(t, tRep, Math.max(1.5, t9 - tRep + 1.5), M.e.inOutSine);
      const [hx, hy] = M.chartLine(ctx, pts, 100, 470, 880, 360, pc, { col: G, w: 7, fill: "rgba(125,182,58,0.1)" });
      if (pc > 0) M.circle(ctx, hx, hy, 12, { fill: G });
      M.txt(ctx, "9 MOIS PLUS TARD", CX, 900, { size: 44, w: 800, ls: 6, al: "center", col: C.beige, a: M.p(t, t9, 0.4) });
      M.txt(ctx, "5 000 MD$", CX, 1030, { size: 150, w: 900, al: "center", col: G, a: M.p(t, t9 + 1.0, 0.4, M.e.outBack) });
      M.txt(ctx, "TOUT LE MONDE A TOUJOURS", CX, 1110, { size: 44, w: 900, ls: 2, al: "center", a: M.p(t, tBes - 1.2, 0.4) });
      M.txt(ctx, "BESOIN DE NVIDIA", CX, 1165, { size: 44, w: 900, ls: 2, al: "center", col: G, a: M.p(t, tBes - 0.6, 0.4) });
    },
  });
})();
