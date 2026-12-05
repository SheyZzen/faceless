// PARTIE 12 — L'ÉVASION. Les clients (Google, Amazon, Microsoft, Meta) dépensent des dizaines de milliards et construisent
// leurs puces (TPU — Anthropic jusqu'à 1 million —, Trainium, Maia, MTIA) ; 27 janv. 2025 : DeepSeek, -589 Md$ en un jour ;
// la machine repart ; 9 mois plus tard, 5 000 Md$ ; ceux qui font les lois.
/* global M */
(() => {
  const C = M.C, c = M.cues("12"), S = M.scene["12"], G = M.GREEN, R = M.C.redHi;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3, "PIÈCE N°6");

  // 12.1 — Pièce n°6 : les clients ; des dizaines de milliards ; un seul fournisseur qui fixe ses prix ; leurs propres puces ----------
  const tCli = c("Les clients de NVIDIA"), tDiz = c("des dizaines de milliards"), tSeul = c("un seul fournisseur"), tPro = c("leurs propres puces");
  M.sfx("stamp_big", S.start + 0.4, -6);
  M.sfx("cash_register", tDiz + 0.3, -10);
  M.sfx("electric_zap", tPro + 0.2, -9);
  const CL = ["GOOGLE", "AMAZON", "MICROSOFT", "META"];
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.piece(ctx, t, S.start + 0.1, 6, "Les clients", { hold: Math.max(1.6, tCli - S.start + 0.6) });
      const a = M.p(t, tCli + 0.5, 0.5);
      if (a <= 0) return;
      tag(ctx, t);
      M.chip(ctx, M.W / 2, 470, 0.8, { p: a, glow: 0.4 });
      CL.forEach((n, i) => {
        const an = M.p(t, tCli + 0.8 + i * 0.35, 0.4, M.e.outBack), x = 300 + i * 440 + (i > 1 ? 0 : 0), y = i % 2 ? 760 : 250;
        M.line(ctx, M.W / 2, 470, x, y, an, { col: C.dim, w: 2 });
        M.rrect(ctx, x - 160, y - 44, 320, 80, 40, { fill: "#1b1c1a", stroke: "#3a3835", w: 2, a: an });
        M.txt(ctx, n, x, y + 12, { size: 32, w: 900, ls: 4, al: "center", a: an });
      });
      const ad = M.p(t, tDiz - 0.1, 0.4);
      M.txt(ctx, "DES DIZAINES DE MILLIARDS $ / AN EN PUCES", M.W / 2, 880, { size: 30, w: 900, ls: 2, al: "center", col: C.beige, a: ad * (1 - M.p(t, tSeul - 0.2, 0.3)) });
      M.txt(ctx, "PAS ENVIE D'UN SEUL FOURNISSEUR QUI FIXE SES PRIX", M.W / 2, 880, { size: 30, w: 900, ls: 2, al: "center", col: R, a: M.p(t, tSeul - 0.1, 0.4) * (1 - M.p(t, tPro - 0.3, 0.3)) });
      M.txt(ctx, "ALORS ILS CONSTRUISENT LEURS PROPRES PUCES", M.W / 2, 880, { size: 30, w: 900, ls: 2, al: "center", col: G, a: M.p(t, tPro - 0.2, 0.4) });
    },
  });

  // 12.2 — Les puces maison : TPU (Anthropic, jusqu'à 1 million), Trainium, Maia, MTIA ; chacun ouvre une porte de sortie -------------
  const tTPU = c("Google a ses TPU"), tAnt = c("Anthropic"), tMil = c("jusqu'à un million"), tTra = c("Trainium"), tMaia = c("Microsoft a Maia"), tMTIA = c("Meta a MTIA"), tSor = c("une porte de sortie");
  [tTPU, tTra, tMaia, tMTIA].forEach((tm) => M.sfx("pop", tm, -9));
  M.sfx("tick_roll", tMil, -10);
  M.sfx("whoosh_soft", tSor, -10);
  M.shot({
    t0: tTPU - 0.4, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "LEURS PUCES MAISON", M.W / 2, 210, { size: 44, w: 900, ls: 6, al: "center", a: M.p(t, tTPU - 0.2, 0.4) });
      const chips = [["GOOGLE", "TPU", tTPU], ["AMAZON", "TRAINIUM", tTra], ["MICROSOFT", "MAIA", tMaia], ["META", "MTIA", tMTIA]];
      chips.forEach(([co, n, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.45, M.e.outBack), x = 300 + i * 440;
        M.chip(ctx, x, 430, 0.62, { p: a, col: ["#6aa9c9", "#d0a24a", "#9b8fd6", "#c97a6a"][i] });
        M.txt(ctx, n, x, 600, { size: 44, w: 900, ls: 3, al: "center", a });
        M.txt(ctx, co, x, 645, { size: 26, w: 700, ls: 5, al: "center", col: C.beige, a });
      });
      const am = M.p(t, tAnt - 0.1, 0.4) * (1 - M.p(t, tTra - 0.3, 0.3));
      if (am > 0) {
        M.rrect(ctx, 120, 690, 900, 120, 10, { fill: "rgba(14,14,14,.94)", stroke: "#6aa9c9", w: 2, a: am });
        M.txt(ctx, "ANTHROPIC (CLAUDE) : JUSQU'À 1 MILLION DE TPU", 160, 762, { size: 32, w: 900, ls: 1, a: am });
      }
      M.txt(ctx, "CHACUN CHERCHE UNE PORTE DE SORTIE", M.W / 2, 800, { size: 40, w: 900, ls: 3, al: "center", col: G, a: M.p(t, tSor - 0.2, 0.4) });
    },
  });

  // 12.3 — 27 janvier 2025 : DeepSeek ; moins de puces que prévu ; panique : -589 Md$ en un jour, record de Wall Street --------------
  const t27 = c("le 27 janvier 2025"), tDS = c("DeepSeek"), tMoi = c("beaucoup moins de puces"), tPan = c("panique en bourse"), t589 = c("589 milliards"), tRec = c("Le plus gros plongeon");
  M.sfx("whoosh_fast", t27 - 0.3, -9);
  M.sfx("notification", tDS + 0.2, -9);
  M.sfx("market_crash", tPan, -6);
  M.sfx("impact_big", t589 + 0.3, -5);
  M.sfx("stamp_big", tRec + 0.6, -7);
  M.shot({
    t0: t27 - 0.3, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(165,42,42,0.14)" });
      tag(ctx, t);
      M.txt(ctx, "27 JANVIER 2025", 150, 230, { size: 70, w: 900, ls: 4, a: M.p(t, t27, 0.4) });
      M.txt(ctx, "DEEPSEEK (CHINE) : UN MODÈLE D'IA PERFORMANT…", 152, 300, { size: 32, w: 800, ls: 2, col: C.beige, a: M.p(t, tDS - 0.1, 0.4) });
      M.txt(ctx, "… ENTRAÎNÉ AVEC BEAUCOUP MOINS DE PUCES QUE PRÉVU", 152, 350, { size: 32, w: 800, ls: 2, col: C.beige, a: M.p(t, tMoi - 0.2, 0.4) });
      // courbe : d'abord le plateau (dès DeepSeek), puis la chute à la panique
      const pc = 0.45 * M.p(t, t27 + 0.3, 1.5) + 0.55 * M.p(t, tPan - 0.2, 1.4, M.e.inCubic);
      if (pc > 0) {
        const pts = [[0, 0.85], [0.15, 0.88], [0.3, 0.84], [0.45, 0.86], [0.55, 0.7], [0.65, 0.45], [0.8, 0.3], [1, 0.25]];
        const [hx, hy] = M.chartLine(ctx, pts, 150, 420, 900, 380, pc, { col: R, w: 6, fill: "rgba(194,65,58,0.1)" });
        M.circle(ctx, hx, hy, 10, { fill: R });
      }
      const a5 = M.p(t, t589 - 0.2, 0.4, M.e.outBack);
      M.txt(ctx, "EN UNE JOURNÉE", 1480, 470, { size: 32, w: 800, ls: 5, al: "center", col: C.beige, a: a5 });
      M.counter(ctx, 0, 589, M.p(t, t589 - 0.2, 0.7), 1480, 620, { pre: "-", suf: " MD$", size: 120, w: 900, al: "center", col: R, a: a5 });
      M.stampTxt(ctx, t, tRec + 0.6, "RECORD DE WALL STREET", 1480, 760, { size: 38 });
      M.source(ctx, "Perte de valeur boursière du 27 janv. 2025 (Bloomberg)", a5);
    },
  });

  // 12.4 — La machine repart ; neuf mois plus tard, 5 000 Md$ ; puces maison réservées à leurs fabricants ; ceux qui font les lois -----
  const tRep = c("la machine repart"), tCom = c("Les commandes continuent"), t9 = c("Neuf mois plus tard"), tRes = c("restent surtout réservées"), tBes = c("ont toujours besoin de NVIDIA"), tLoi = c("ceux qui font les lois");
  M.sfx("power_on", tRep - 0.2, -9);
  M.sfx("impact", t9 + 1.2, -7);
  M.sfx("gavel", tLoi + 0.3, -6);
  M.shot({
    t0: tRep - 0.3, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(125,182,58,0.08)" });
      tag(ctx, t);
      M.txt(ctx, "… ET LA MACHINE REPART", 150, 230, { size: 54, w: 900, ls: 3, col: G, a: M.p(t, tRep - 0.1, 0.4) });
      const pts = [[0, 0.1], [0.08, 0.02], [0.2, 0.18], [0.35, 0.3], [0.5, 0.42], [0.65, 0.58], [0.8, 0.72], [1, 0.92]];
      const pc = M.p(t, tRep, Math.max(1.5, t9 - tRep + 1.5), M.e.inOutSine);
      if (pc > 0) {
        const [hx, hy] = M.chartLine(ctx, pts, 150, 320, 1000, 440, pc, { col: G, w: 6, fill: "rgba(125,182,58,0.08)" });
        M.circle(ctx, hx, hy, 10, { fill: G });
      }
      const a9 = M.p(t, t9 + 1.0, 0.4, M.e.outBack);
      M.txt(ctx, "9 MOIS PLUS TARD", 1500, 420, { size: 34, w: 800, ls: 4, al: "center", col: C.beige, a: M.p(t, t9, 0.4) });
      M.txt(ctx, "5 000 MD$", 1500, 540, { size: 100, w: 900, al: "center", col: G, a: a9 });
      const ar = M.p(t, tRes - 0.2, 0.4);
      M.txt(ctx, "les puces maison restent surtout réservées à ceux qui les fabriquent", M.W / 2, 830, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: ar * (1 - M.p(t, tLoi - 0.4, 0.3)) });
      const al = M.p(t, tLoi - 0.3, 0.4);
      if (al > 0) {
        M.veil(ctx, al, { max: 0.95 });
        M.icon(ctx, "landmark", M.W / 2, 420, 140, { col: C.beige, a: al });
        M.txt(ctx, "CEUX QUI FONT LES LOIS", M.W / 2, 610, { size: 70, w: 900, ls: 4, al: "center", a: al });
      }
    },
  });
})();
