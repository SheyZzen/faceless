// PARTIE 11 — NEW COKE : la décision rationnelle, 23 avril 1985, la catastrophe, 79 jours ; une identité.
// NB : la narration dit « 11 juin » ; la date exacte est le 11 juillet 1985 → à l'écran on n'affiche que « 79 JOURS PLUS TARD · JUILLET 1985 ».
/* global M */
(() => {
  const C = M.C, c = M.cues("11"), S = M.scene["11"];
  const tCat = c("c'est la catastrophe"), tVer = c("la vérité du jeu");
  M.music("newcoke", S.start + 0.2, tCat - 0.15, -2, 1.0, 0.2);          // tension « rationnelle », coupée net
  M.music("newcoke", tCat + 0.6, M.scene["12"].start + 0.6, 0, 0.3, 1.5); // le chaos repart

  // 11.1 — Le jeu bug ; une entreprise rationnelle : elle teste, mesure, décide ----------------------------------------------
  const tBug = c("le jeu bug"), tTes = c("Elle teste"), tMes = c("elle mesure"), tDec = c("elle prend une décision");
  M.sfx("game_bug", tBug, -6);
  M.sfx("glitch", tBug + 0.1, -9);
  [tTes, tMes, tDec].forEach((tm) => M.sfx("ui_click", tm, -11));
  M.shot({
    t0: S.start - 0.05, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "LES JOUEURS PENSENT AVOIR TOUT COMPRIS…", M.W / 2, 330, { size: 42, w: 700, ls: 3, al: "center", col: C.beige, a: M.env(t, S.start + 0.2, c("Coca-Cola fait ce que") - 0.2, 0.5, 0.3) });
      const ab = M.env(t, tBug - 0.1, c("Coca-Cola fait ce que") - 0.2, 0.1, 0.3);
      if (ab > 0) {
        const j = Math.sin(t * 90) * 10 * ab;
        M.txt(ctx, "LE JEU BUG", M.W / 2 + j, 520, { size: 130, w: 900, ls: 8, al: "center", col: M.COKE, a: ab });
        M.txt(ctx, "LE JEU BUG", M.W / 2 - j * 1.5, 520 + 6, { size: 130, w: 900, ls: 8, al: "center", col: "#3ad", a: ab * 0.35 });
      }
      const a2 = M.p(t, c("Coca-Cola fait ce que") - 0.2, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "CE QUE FERAIT N'IMPORTE QUELLE ENTREPRISE RATIONNELLE", M.W / 2, 230, { size: 36, w: 900, ls: 2, al: "center", a: a2 });
        [["flask-conical", "ELLE TESTE", tTes], ["ruler", "ELLE MESURE", tMes], ["chart-column-increasing", "ELLE DÉCIDE (SUR LES CHIFFRES)", tDec]].forEach(([ic, l, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 400 + i * 560;
          M.circle(ctx, x, 470, 100, { fill: "#1d1d1d", stroke: "#3a3a3a", w: 1.5, a });
          M.icon(ctx, ic, x, 470, 90, { col: C.white, a, sw: 1.6 });
          M.txt(ctx, l, x, 650, { size: 32, w: 900, ls: 2, al: "center", a });
        });
        M.txt(ctx, "ELLE CHANGE LA RECETTE.", M.W / 2, 800, { size: 64, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, c("Elle change la recette"), 0.3) });
      }
    },
  });

  // 11.2 — 23 avril 1985 : le nouveau Coke ; plus sucré, plus doux ; sur le papier les gens le préfèrent ------------------------
  const t23 = c("Le 23 avril 1985"), tSuc = c("Plus sucré"), tPap = c("sur le papier");
  M.sfx("level_start", t23 + 0.1, -8);
  M.sfx("can_open", t23 + 0.9, -10);
  M.shot({
    t0: t23 - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.big(ctx, t, t23, "23 AVRIL 1985", { x: 150, y: 260, size: 100, al: "left", stagger: 0.04 });
      M.txt(ctx, "LE NOUVEAU COKE REMPLACE L'ANCIEN", 150, 330, { size: 34, w: 900, ls: 2, col: C.beige, a: M.p(t, c("le nouveau Coke") - 0.1, 0.5) });
      const ao = M.p(t, c("remplace l'ancien") - 0.1, 0.5);
      M.can(ctx, 420, 640, 0.95, { a: ao * 0.35, label: "" });
      M.line(ctx, 330, 520, 510, 760, { col: M.COKE, w: 6, a: ao });
      M.can(ctx, 760, 640, 0.95, { a: M.p(t, c("le nouveau Coke"), 0.5, M.e.outBack), col: "#C9302A", label: "NEW" });
      M.facts(ctx, t, [["candy", "PLUS SUCRÉ", tSuc], ["droplet", "PLUS DOUX", c("plus doux")], ["chart-line", "SUR LE PAPIER : LES GENS LE PRÉFÈRENT", tPap]], 1000, 560, { size: 30, step: 90 });
    },
  });

  // 11.3 — La catastrophe : appels furieux, lettres par milliers, stocks, « on leur a volé quelque chose » -------------------------
  const tApp = c("Des appels furieux"), tLet = c("des lettres par milliers"), tSto = c("font des stocks"), tVol = c("on leur a volé");
  M.sfx("impact_big", tCat - 0.05, -4);
  M.sfx("crowd_angry", tCat + 0.6, -10, { len: 9, fo: 2 });
  M.sfx("phone_ring", tApp, -12);
  M.sfx("paper", tLet, -10);
  M.shot({
    t0: tCat - 0.15, tin: { type: "cut", dur: 0 }, post: { grain: 0.14 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#140b0b", glow: "rgba(179,36,31,0.18)" });
      const sh = M.env(t, tCat, tCat + 0.6, 0.02, 0.4) * 14;
      ctx.save(); ctx.translate(Math.sin(t * 70) * sh, Math.cos(t * 55) * sh);
      M.txt(ctx, "LA CATASTROPHE", M.W / 2, 230, { size: 100, w: 900, ls: 8, al: "center", col: M.COKE, a: M.p(t, tCat, 0.15) });
      ctx.restore();
      const r = M.rng(13);
      // téléphones qui sonnent / lettres qui s'empilent
      const nP = Math.floor(14 * M.p(t, tApp - 0.1, 1.5));
      for (let k = 0; k < nP; k++) M.icon(ctx, "phone-call", 120 + r() * 600, 330 + r() * 420, 44, { col: k % 3 ? C.beige : M.COKE, a: 0.8 });
      const nL = Math.floor(30 * M.p(t, tLet - 0.1, 1.5));
      for (let k = 0; k < nL; k++) M.icon(ctx, "mail", 760 + r() * 520, 330 + r() * 420, 40, { col: C.beige, a: 0.7 });
      const nS = Math.floor(18 * M.p(t, tSto - 0.1, 1.5));
      for (let k = 0; k < nS; k++) M.can(ctx, 1390 + (k % 6) * 70, 720 - Math.floor(k / 6) * 120, 0.36, { label: "" });
      M.txt(ctx, "APPELS FURIEUX", 410, 820, { size: 30, w: 900, ls: 2, al: "center", a: M.p(t, tApp, 0.4) });
      M.txt(ctx, "LETTRES PAR MILLIERS", 1020, 820, { size: 30, w: 900, ls: 2, al: "center", a: M.p(t, tLet, 0.4) });
      M.txt(ctx, "STOCKS DE L'ANCIENNE", 1565, 820, { size: 30, w: 900, ls: 2, al: "center", a: M.p(t, tSto, 0.4) });
      const av = M.p(t, tVol - 0.6, 0.5);
      if (av > 0) {
        ctx.save(); ctx.fillStyle = `rgba(14,8,8,${0.85 * av})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "« ON NOUS A VOLÉ QUELQUE CHOSE »", M.W / 2, 540, { size: 70, w: 900, ls: 2, al: "center", a: av });
      }
    },
  });

  // 11.4 — 79 jours plus tard : marche arrière ; Coca-Cola classique -------------------------------------------------------------
  const t79 = c("79 jours plus tard"), tMar = c("fait marche arrière"), tCla = c("Coca-Cola classique");
  M.sfx("tick_roll", t79 - 1.4, -9);
  M.sfx("strike", tMar + 0.1, -8);
  M.sfx("achievement", tCla + 0.2, -9);
  M.shot({
    t0: c("Le 11 juin 1985") - 0.2, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const ac = M.p(t, c("Le 11 juin 1985") - 0.1, 0.4);
      M.counter(ctx, 0, 79, M.p(t, c("Le 11 juin 1985"), Math.max(0.6, t79 - c("Le 11 juin 1985") + 0.4), M.e.outCubic), M.W / 2, 470, { size: 240, w: 900, al: "center", a: ac });
      M.txt(ctx, "JOURS PLUS TARD · JUILLET 1985", M.W / 2, 560, { size: 44, w: 900, ls: 6, al: "center", col: C.beige, a: M.p(t, t79, 0.4) });
      M.txt(ctx, "MARCHE ARRIÈRE", M.W / 2, 690, { size: 70, w: 900, ls: 6, al: "center", col: M.COKE, a: M.p(t, tMar, 0.3) });
      M.txt(ctx, "L'ANCIENNE RECETTE REVIENT : « COCA-COLA CLASSIC »", M.W / 2, 790, { size: 34, w: 900, ls: 2, al: "center", a: M.p(t, tCla - 0.4, 0.5) });
    },
  });

  // 11.5 — La vérité du jeu : on ne boit pas un goût, on boit une identité ; un siècle de souvenirs ------------------------------
  const tGout = c("ne buvaient pas un goût"), tId = c("ils buvaient une identité"), tSie = c("Un siècle de souvenirs");
  M.sfx("swell", tVer - 0.6, -10);
  M.sfx("impact", tId + 0.2, -8);
  M.shot({
    t0: c("Et c'est là qu'on comprend") - 0.3, tin: { type: "black", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.10)" });
      M.txt(ctx, "LA VÉRITÉ DU JEU", M.W / 2, 220, { size: 40, w: 700, ls: 8, al: "center", col: C.beige, a: M.p(t, tVer, 0.5) });
      M.txt(ctx, "ON NE BOIT PAS UN GOÛT,", M.W / 2, 380, { size: 64, w: 900, ls: 3, al: "center", col: C.dim, a: M.p(t, tGout - 0.1, 0.4) });
      M.chars(ctx, "ON BOIT UNE IDENTITÉ", M.W / 2, 480, t, tId + 0.2, { size: 84, w: 900, ls: 4, al: "center", stagger: 0.03, col: M.COKE });
      const mem = [["medal", "LES SOLDATS", c("Les soldats")], ["gift", "NOËL", c("Noël")], ["mountain", "LA COLLINE PRÈS DE ROME", c("la colline")]];
      M.txt(ctx, "UN SIÈCLE DE SOUVENIRS", M.W / 2, 620, { size: 34, w: 900, ls: 4, al: "center", a: M.p(t, tSie, 0.4) });
      mem.forEach(([ic, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 480 + i * 480;
        M.icon(ctx, ic, x - 40 - M.measure(ctx, l, { size: 28, w: 800 }) / 2, 740, 40, { col: C.beige, a });
        M.txt(ctx, l, x, 752, { size: 28, w: 800, ls: 1, al: "center", a });
      });
      M.txt(ctx, "même l'entreprise n'avait plus le droit d'y toucher", M.W / 2, 840, { size: 28, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("même l'entreprise"), 0.5) });
    },
  });

  // 11.6 — Pepsi avait raison / tort ; la marque possède Coca-Cola ------------------------------------------------------------------
  const tRai = c("Pepsi avait raison"), tTor = c("complètement tort"), tPers = c("personne ne boit sans la marque"), tPos = c("la marque qui possède");
  M.sfx("pop", tRai, -9);
  M.sfx("pop", tTor, -9);
  M.sfx("impact_big", tPos + 0.3, -6);
  M.shot({
    t0: tRai - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = M.env(t, tRai - 0.1, c("À ce stade") - 0.2, 0.4, 0.4);
      if (a1 > 0) {
        M.icon(ctx, "check", 500, 380, 90, { col: "#6fbf73", a: a1 });
        M.txt(ctx, "PEPSI AVAIT RAISON", 500, 500, { size: 44, w: 900, ls: 2, al: "center", a: a1 });
        M.txt(ctx, "sans la marque, le liquide ne gagne pas forcément", 500, 550, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, c("le liquide ne gagne pas"), 0.4) });
        const a2 = a1 * M.p(t, tTor - 0.1, 0.4);
        M.icon(ctx, "x", 1420, 380, 90, { col: M.COKE, a: a2 });
        M.txt(ctx, "… ET COMPLÈTEMENT TORT", 1420, 500, { size: 44, w: 900, ls: 2, al: "center", a: a2 });
        M.txt(ctx, "personne ne boit sans la marque", 1420, 550, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: a1 * M.p(t, tPers, 0.4) });
      }
      const a3 = M.p(t, c("À ce stade") - 0.2, 0.5);
      if (a3 > 0) {
        M.txt(ctx, "COCA-COLA NE POSSÈDE PLUS VRAIMENT SA MARQUE", M.W / 2, 400, { size: 40, w: 700, ls: 2, al: "center", col: C.beige, a: a3 });
        M.chars(ctx, "LA MARQUE POSSÈDE COCA-COLA", M.W / 2, 540, t, tPos + 0.1, { size: 84, w: 900, ls: 3, al: "center", stagger: 0.03 });
      }
    },
  });
})();
