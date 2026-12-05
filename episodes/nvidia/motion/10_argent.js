// PARTIE 10 — COUCHE N°4 : L'ARGENT. Investir chez ses clients : OpenAI (jusqu'à 100 Md$, sept. 2025) ; la boucle du
// « financement circulaire » ; CoreWeave (rachat de capacité invendue) ; Groq (licence + dirigeants, ~20 Md$ selon la presse) ;
// rien d'illégal ni de secret ; fournisseur, banquier, actionnaire ; le point faible est sur une île.
/* global M */
(() => {
  const C = M.C, c = M.cues("10"), S = M.scene["10"], G = M.GREEN, R = M.C.redHi;
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3, "COUCHE N°4 · L'ARGENT");

  // 10.1 — Couche n°4 ; la pièce la plus surprenante ; NVIDIA gagne tant qu'elle investit chez ses propres clients ---------------
  const tSur = c("la plus surprenante"), tGag = c("gagne tellement d'argent"), tCli = c("chez ses propres clients");
  M.sfx("impact", S.start + 0.3, -7);
  M.sfx("cash_register", tGag + 0.3, -9);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.layers(ctx, t, M.W / 2, 230, { n: 4, hot: 3, ts: [S.start - 2, S.start - 2, S.start - 2, S.start + 0.2] });
      M.txt(ctx, "COUCHE N°4 : L'ARGENT", M.W / 2, 750, { size: 50, w: 900, ls: 4, al: "center", col: G, a: M.p(t, S.start + 0.3, 0.4) });
      M.txt(ctx, "INVESTIR CHEZ SES PROPRES CLIENTS", M.W / 2, 830, { size: 38, w: 900, ls: 3, al: "center", a: M.p(t, tCli - 0.2, 0.4) });
      void tSur;
    },
  });

  // 10.2 — Septembre 2025 : jusqu'à 100 Md$ dans OpenAI ; en échange : des centres de données équipés de NVIDIA ; la boucle -----------
  const tSep = c("En septembre 2025"), t100 = c("jusqu'à 100 milliards"), tOAI = c("dans OpenAI"), tEch = c("En échange"), tBou = c("Vous voyez la boucle"), tDon = c("NVIDIA donne de l'argent"), tAch = c("pour acheter des puces"), tNom = c("ont un nom pour ça"), tCir = c("Le financement circulaire");
  M.sfx("whoosh_soft", tSep - 0.3, -10);
  M.sfx("tick_roll", t100, -10);
  M.sfx("server_hum", tEch + 0.3, -18, { len: 3, fo: 1 });
  M.sfx("riser_short", tBou - 0.3, -10);
  M.sfx("stamp_big", tCir + 0.2, -6);
  M.shot({
    t0: tSep - 0.3, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "SEPTEMBRE 2025 · ANNONCE", 150, 220, { size: 30, w: 800, ls: 6, col: C.beige, a: M.p(t, tSep, 0.4) });
      M.txt(ctx, "JUSQU'À", 150, 300, { size: 34, w: 800, ls: 4, a: M.p(t, t100 - 0.2, 0.4) });
      M.counter(ctx, 0, 100, M.p(t, t100, 0.8), 150, 420, { suf: " MD$", size: 120, w: 900, col: G, a: M.p(t, t100 - 0.2, 0.3) });
      M.txt(ctx, "INVESTIS DANS OPENAI (L'ENTREPRISE DE CHATGPT)", 152, 480, { size: 28, w: 800, ls: 2, a: M.p(t, tOAI - 0.1, 0.4) });
      // la boucle : NVIDIA → $ → OpenAI → achats de puces → NVIDIA
      const ab = M.p(t, tEch - 0.3, 0.6);
      if (ab > 0) {
        const A = [1180, 560], B = [1660, 560];
        M.circle(ctx, A[0], A[1], 110, { fill: "#22301a", stroke: G, w: 3, a: ab });
        M.txt(ctx, "NVIDIA", A[0], A[1] + 12, { size: 34, w: 900, ls: 3, al: "center", col: G, a: ab });
        M.circle(ctx, B[0], B[1], 110, { fill: "#1b1c1a", stroke: C.beige, w: 3, a: ab });
        M.txt(ctx, "OPENAI", B[0], B[1] + 12, { size: 34, w: 900, ls: 3, al: "center", a: ab });
        const p1 = M.p(t, tDon - 0.2, 0.9), p2 = M.p(t, tAch - 0.2, 0.9);
        M.curve(ctx, [A[0] + 60, A[1] - 100], [B[0] - 60, B[1] - 100], 0.35, p1, { col: G, w: 5, arrow: true });
        M.txt(ctx, "$ INVESTISSEMENT", (A[0] + B[0]) / 2, A[1] - 250, { size: 26, w: 900, ls: 2, al: "center", col: G, a: p1 });
        M.curve(ctx, [B[0] - 60, B[1] + 100], [A[0] + 60, A[1] + 100], 0.35, p2, { col: C.beige, w: 5, arrow: true });
        M.txt(ctx, "ACHATS DE SYSTÈMES NVIDIA", (A[0] + B[0]) / 2, A[1] + 270, { size: 26, w: 900, ls: 2, al: "center", col: C.beige, a: p2 });
        // jeton qui tourne dans la boucle
        if (p2 >= 1) {
          const u = (t * 0.45) % 1, an = u * Math.PI * 2;
          M.circle(ctx, 1420 + Math.cos(an) * 300, 560 + Math.sin(an) * 190, 12, { fill: G });
        }
      }
      M.stampTxt(ctx, t, tCir + 0.1, "FINANCEMENT CIRCULAIRE", 560, 680, { size: 46 });
      M.txt(ctx, "selon des analystes", 560, 780, { size: 28, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, tNom, 0.5) });
      M.source(ctx, "Lettre d'intention NVIDIA-OpenAI, sept. 2025 (Fortune, Axios)", M.p(t, t100, 0.5));
    },
  });

  // 10.3 — Pas un cas isolé : CoreWeave (racheter la capacité invendue) ; Groq : licence + dirigeants, ~20 Md$ ; pas un rachat ---------
  const tIso = c("Ce n'est pas un cas isolé"), tCW = c("Avec CoreWeave"), tRac = c("s'est engagé à racheter"), tGroq = c("comme Groq"), tLic = c("un accord de licence"), tEmb = c("embauche ses dirigeants"), t20 = c("environ 20 milliards"), tOff = c("Officiellement");
  M.sfx("whoosh_fast", tIso - 0.2, -10);
  M.sfx("paper", tCW, -10);
  M.sfx("paper", tLic, -10);
  M.sfx("tick_roll", t20, -10);
  M.sfx("stamp", tOff + 0.4, -10);
  M.shot({
    t0: tIso - 0.3, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.txt(ctx, "PAS UN CAS ISOLÉ", M.W / 2, 220, { size: 44, w: 900, ls: 6, al: "center", a: M.p(t, tIso, 0.4) });
      const a1 = M.p(t, tCW - 0.2, 0.5, M.e.outBack);
      M.card(ctx, 160, 300, 760, 480, a1, { accent: G });
      M.txt(ctx, "COREWEAVE", 210, 380, { size: 50, w: 900, ls: 3, a: a1 });
      M.txt(ctx, "loueur de puces pour l'IA", 212, 425, { size: 28, w: 500, fam: "t", col: C.beige, a: a1 });
      M.icon(ctx, "server", 280, 560, 90, { col: C.grey, a: a1 });
      M.txt(ctx, "NVIDIA S'ENGAGE À RACHETER", 360, 545, { size: 28, w: 900, ls: 1, a: M.p(t, tRac - 0.1, 0.4) });
      M.txt(ctx, "LA CAPACITÉ QUI NE TROUVERAIT", 360, 585, { size: 28, w: 900, ls: 1, a: M.p(t, tRac + 0.4, 0.4) });
      M.txt(ctx, "PAS PRENEUR (PLUSIEURS MD$)", 360, 625, { size: 28, w: 900, ls: 1, col: G, a: M.p(t, tRac + 0.8, 0.4) });
      M.source(ctx, "Accord de 6,3 Md$ (Fortune, sept. 2025) · Groq : montant rapporté par la presse", M.p(t, tCW, 0.5));
      const a2 = M.p(t, tGroq - 0.2, 0.5, M.e.outBack);
      M.card(ctx, 1000, 300, 760, 480, a2, { accent: G });
      M.txt(ctx, "GROQ", 1050, 380, { size: 50, w: 900, ls: 3, a: a2 });
      M.txt(ctx, "jeune entreprise de puces d'IA", 1052, 425, { size: 28, w: 500, fam: "t", col: C.beige, a: a2 });
      M.facts(ctx, t, [["file-text", "ACCORD DE LICENCE", tLic], ["users", "EMBAUCHE DES DIRIGEANTS", tEmb]], 1050, 530, { size: 28, step: 70 });
      M.txt(ctx, "≈ 20 MD$", 1050, 720, { size: 70, w: 900, col: G, a: M.p(t, t20 - 0.1, 0.4) });
      M.stampTxt(ctx, t, tOff + 0.4, "« PAS UN RACHAT »", 1560, 700, { size: 30, col: C.beige });
    },
  });

  // 10.4 — Rien d'illégal, rien de secret ; mis bout à bout : fournisseur, banquier, actionnaire ; le point faible : une île ------------
  const tIll = c("Rien de tout ça n'est illégal"), tSec = c("n'est secret non plus"), tBab = c("mis bout à bout"), tFou = c("le fournisseur"), tBan = c("le banquier"), tAct = c("l'actionnaire"), tFai = c("un point faible"), tIle = c("sur une île");
  M.sfx("pop", tIll + 0.3, -10); M.sfx("pop", tSec + 0.3, -10);
  [tFou, tBan, tAct].forEach((tm) => M.sfx("stamp", tm, -10));
  M.sfx("riser", tFai - 1.2, -10);
  M.sfx("impact", tIle + 0.2, -7);
  M.shot({
    t0: tIll - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      [["RIEN D'ILLÉGAL", tIll, 560], ["RIEN DE SECRET : TOUT EST ANNONCÉ", tSec, 1320]].forEach(([s, tm, x]) => {
        const a = M.p(t, tm - 0.1, 0.4);
        M.icon(ctx, "check", x - M.measure(ctx, s, { size: 32, w: 900, ls: 2 }) / 2 - 40, 250, 40, { col: C.beige, a });
        M.txt(ctx, s, x, 262, { size: 32, w: 900, ls: 2, al: "center", col: C.beige, a });
      });
      M.txt(ctx, "MIS BOUT À BOUT, NVIDIA EST À LA FOIS…", M.W / 2, 380, { size: 40, w: 800, ls: 3, al: "center", a: M.p(t, tBab - 0.1, 0.4) });
      [["cpu", "LE FOURNISSEUR", tFou], ["landmark", "LE BANQUIER", tBan], ["briefcase", "L'ACTIONNAIRE", tAct]].forEach(([ic, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 480 + i * 480;
        M.circle(ctx, x, 540, 90, { fill: "#22301a", stroke: G, w: 2, a });
        M.icon(ctx, ic, x, 540, 80, { col: G, a });
        M.txt(ctx, l, x, 680, { size: 36, w: 900, ls: 2, al: "center", a });
      });
      M.txt(ctx, "… DE SES CLIENTS", M.W / 2, 760, { size: 34, w: 800, ls: 4, al: "center", col: C.beige, a: M.p(t, tAct + 0.6, 0.4) });
      const af = M.p(t, tFai - 0.2, 0.4);
      if (af > 0) {
        M.veil(ctx, af, { max: 0.97 });
        M.txt(ctx, "UN POINT FAIBLE ?", M.W / 2, 460, { size: 70, w: 900, ls: 4, al: "center", a: af });
        M.chars(ctx, "IL SE TROUVE SUR UNE ÎLE", M.W / 2, 590, t, tIle - 0.1, { size: 70, w: 900, ls: 3, al: "center", stagger: 0.03, col: R });
      }
    },
  });
})();
