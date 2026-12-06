// PARTIE 09 — SEULE AU MONDE : pas de plan B ; Nikon et Canon sur l'ancien ; ~200 M€ / High-NA ~350 M€ ; 48 machines EUV en 2025 ;
// toutes les puces de pointe ; si ASML s'arrêtait, le progrès s'arrêterait net.
/* global M */
(() => {
  const C = M.C, c = M.cues("09"), S = M.scene["09"];
  const tE = M.enterPart("09");

  // 9.1 — Pas de plan B : un seul fabricant de machines EUV. Nikon et Canon : technologies plus anciennes --------------------------------
  const tPlan = c("pas de plan B"), tSeul = c("qu'un seul"), tAsml = c("c'est ASML"), tNik = c("Nikon et Canon"), tAnc = c("plus anciennes");
  M.sfx("impact_big", tAsml + 0.2, -7); M.sfx("whoosh_soft", tNik - 0.2, -11);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.txt(ctx, "LES PUCES LES PLUS AVANCÉES DU MONDE", M.W / 2, 220, { size: 34, w: 700, fam: "t", ls: 5, al: "center", col: C.beige, a: M.p(t, tE, 0.5) });
      M.stampTxt(ctx, t, tPlan, "PAS DE PLAN B", M.W / 2, 340, { size: 60, rot: -0.05 });
      M.txt(ctx, "FABRICANTS DE MACHINES EUV", M.W / 2, 500, { size: 30, w: 700, fam: "t", ls: 5, al: "center", col: C.beige, a: M.p(t, tSeul, 0.5) });
      const p = M.p(t, tAsml - 0.1, 0.6, M.e.outBack);
      M.rrect(ctx, M.W / 2 - 240, 540, 480, 130, 10, { fill: C.red, a: p });
      M.txt(ctx, "ASML", M.W / 2, 630, { size: 80, w: 900, ls: 10, al: "center", a: p });
      ["NIKON", "CANON"].forEach((l, i) => {
        const a = M.p(t, tNik + i * 0.3, 0.5), x = i ? 1500 : 420;
        M.rrect(ctx, x - 170, 560, 340, 90, 8, { fill: "#1b1b1b", stroke: "#3a3a3a", w: 1.5, a: a * 0.9 });
        M.txt(ctx, l, x, 620, { size: 44, w: 900, ls: 6, al: "center", col: C.grey, a });
        M.txt(ctx, "technologies plus anciennes", x, 700, { size: 24, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, tAnc, 0.5) });
      });
    },
  });

  // 9.2 — ~200 M€ la machine ; High-NA ~350 M€. Les clients font la queue -----------------------------------------------------------------
  const t200 = c("200 millions"), tHigh = c("High-NA"), t350 = c("350 millions"), tQue = c("font la queue");
  M.sfx("cash_register", t200 + 0.4, -11); M.sfx("cash_register", t350 + 0.4, -10);
  M.shot({
    t0: c("Une machine EUV classique") - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.machine(ctx, 480, 450, 0.5, t, { a: M.p(t, t200 - 1.2, 0.5), l1: "", l2: "", l3: "" });
      M.txt(ctx, "MACHINE EUV « CLASSIQUE »", 480, 620, { size: 28, w: 800, ls: 3, al: "center", a: M.p(t, t200 - 1, 0.5) });
      M.txt(ctx, "≈ 200 M€", 480, 730, { size: 90, w: 900, al: "center", a: M.p(t, t200, 0.5) });
      M.machine(ctx, 1380, 440, 0.62, t, { a: M.p(t, tHigh - 0.3, 0.5), l1: "", l2: "", l3: "", beam: M.p(t, tHigh, 1.2) });
      M.txt(ctx, "HIGH-NA · DERNIÈRE GÉNÉRATION", 1380, 620, { size: 28, w: 800, ls: 3, al: "center", col: M.LIGHT, a: M.p(t, tHigh, 0.5) });
      M.txt(ctx, "≈ 350 M€", 1380, 730, { size: 90, w: 900, al: "center", col: C.red, a: M.p(t, t350, 0.5) });
      const aq = M.p(t, tQue - 0.1, 0.5);
      for (let i = 0; i < 9; i++) M.icon(ctx, "user-round", 660 + i * 70, 860, 46, { col: C.beige, a: M.p(t, tQue + i * 0.06, 0.3) * aq });
      M.txt(ctx, "ET LES CLIENTS FONT LA QUEUE", 150, 230, { size: 40, w: 900, ls: 3, a: aq });
      M.source(ctx, "Estimations de presse : ASML ne publie pas ses prix", M.p(t, t200, 0.5) * (1 - aq));
    },
  });

  // 9.3 — 2025 : 48 machines EUV livrées, pour toute la planète ---------------------------------------------------------------------------
  const t25 = c("En 2025"), t48 = c("48 machines EUV"), tPla = c("pour toute la planète");
  M.sfx("tick_roll", t48, -12, { len: 1.4 }); M.sfx("impact", t48 + 1.5, -9);
  M.shot({
    t0: t25 - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.txt(ctx, "2025", 150, 250, { size: 100, w: 900, ls: 6, a: M.p(t, t25, 0.5) });
      const n = Math.round(48 * M.p(t, t48, 1.4, M.e.outCubic));
      for (let i = 0; i < 48; i++) {
        const x = 760 + (i % 12) * 84, y = 330 + Math.floor(i / 12) * 110;
        M.rrect(ctx, x, y, 62, 74, 6, { fill: i < n ? (i >= 44 ? M.LIGHT : C.red) : "#1b1b1b", stroke: "#3a3a3a", w: 1 });
      }
      M.counter(ctx, 0, 48, M.p(t, t48, 1.4, M.e.outCubic), 150, 520, { size: 200, w: 900, a: M.p(t, t48 - 0.1, 0.3) });
      M.txt(ctx, "MACHINES EUV LIVRÉES", 155, 590, { size: 40, w: 800, ls: 3, a: M.p(t, t48 + 0.2, 0.5) });
      M.txt(ctx, "dans l'année, pour toute la planète", 155, 640, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tPla, 0.5) });
      M.txt(ctx, "dont 4 High-NA", 1270, 820, { size: 26, w: 600, fam: "t", al: "center", col: M.LIGHT, a: M.p(t, t48 + 1.4, 0.5) });
      M.source(ctx, "Source : ASML, rapport annuel 2025", M.p(t, t48, 0.5));
    },
  });

  // 9.4 — Depuis 2019, elles gravent quasiment toutes les puces de pointe : iPhone, Nvidia, AMD, Qualcomm, serveurs ------------------------
  const tGra = c("gravent quasiment toutes"), tIph = c("Celles des iPhones"), tNv = c("cartes graphiques NVIDIA"), tAmd = c("processeurs AMD"), tQc = c("puces Qualcomm"), tSrv = c("celles des serveurs");
  [tIph, tNv, tAmd, tQc, tSrv].forEach((x) => M.sfx("pop", x, -11));
  const tCes = c("Ces machines EUV");
  M.shot({
    t0: tCes - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "LIVRÉES ANNÉE APRÈS ANNÉE, DEPUIS 2019…", M.W / 2, 220, { size: 30, w: 700, fam: "t", ls: 5, al: "center", col: C.beige, a: M.p(t, tCes, 0.5) });
      M.txt(ctx, "ELLES GRAVENT QUASIMENT TOUTES LES PUCES DE POINTE", M.W / 2, 300, { size: 46, w: 900, ls: 2, al: "center", a: M.p(t, tGra, 0.5) });
      [["smartphone", "IPHONE", tIph], ["monitor", "CARTES GRAPHIQUES NVIDIA", tNv], ["cpu", "PROCESSEURS AMD", tAmd], ["microchip", "PUCES QUALCOMM", tQc], ["server", "SERVEURS DE VOS APPLIS", tSrv]].forEach(([ic, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack), x = 260 + i * 350;
        M.chip(ctx, x, 520, 150, { a, n: 6, hot: 0.3, seed: i });
        M.icon(ctx, ic, x, 520, 60, { col: C.white, a });
        M.txt(ctx, l, x, 680, { size: 24, w: 900, ls: 2, al: "center", a });
      });
    },
  });

  // 9.5 — Si demain ASML arrêtait de livrer : pas de pénurie tout de suite… mais le progrès s'arrêterait net ----------------------------------
  const tDem = c("Si demain"), tPen = c("pas de pénurie"), tUsi = c("Les usines existantes"), tNet = c("s'arrêterait net"), tPR = c("plus rapides"), tPP = c("plus puissants"), tPG = c("plus grosse"),
    tLoi = c("La loi de Moore se retrouverait"), tBon = c("au bon vouloir"), tPire = c("il y a pire comme monopole");
  M.sfx("tape_stop", tNet + 0.2, -7); M.sfx("impact_big", tNet + 0.6, -8);
  M.shot({
    t0: tDem - 0.3, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      const a1 = 1 - M.p(t, tNet - 0.3, 0.3);
      if (a1 > 0) {
        M.txt(ctx, "ET SI DEMAIN ASML ARRÊTAIT DE LIVRER ?", M.W / 2, 330, { size: 50, w: 900, ls: 2, al: "center", a: M.p(t, tDem, 0.5) * a1 });
        M.facts(ctx, t, [["smartphone", "PAS DE PÉNURIE DE TÉLÉPHONES TOUT DE SUITE", tPen], ["factory", "LES USINES EXISTANTES CONTINUERAIENT", tUsi]], 300, 520, { size: 40, step: 110 });
      }
      const a2 = M.p(t, tNet - 0.2, 0.3);
      if (a2 > 0) {
        const fr = M.p(t, tNet + 0.2, 0.4);                                         // la courbe de progrès s'aplatit d'un coup
        ctx.save(); ctx.strokeStyle = C.red; ctx.lineWidth = 6; ctx.beginPath();
        for (let x = 0; x <= 700; x += 4) { const y = x < 420 ? 700 - Math.pow(x / 420, 2) * 380 : 320 - (x - 420) * 0.9 * (1 - fr); x ? ctx.lineTo(160 + x, y) : ctx.moveTo(160, y); }
        ctx.stroke(); ctx.restore();
        M.txt(ctx, "LE PROGRÈS S'ARRÊTERAIT NET", 160, 230, { size: 60, w: 900, ls: 3, a: a2 });
        [["PLUS DE PUCES PLUS RAPIDES", tPR], ["PLUS DE TÉLÉPHONES PLUS PUISSANTS", tPP], ["PLUS D'IA PLUS GROSSE", tPG]].forEach(([l, tm], i) => {
          const a = M.p(t, tm - 0.5, 0.4), y = 400 + i * 90;
          M.txt(ctx, l, 1000, y, { size: 36, w: 900, ls: 2, col: C.grey, a });
          M.line(ctx, 990, y - 13, 1000 + M.measure(ctx, l, { size: 36, w: 900, ls: 2 }) + 10, y - 13, M.p(t, tm + 0.1, 0.3), { col: C.red, w: 4 });
        });
        M.txt(ctx, "LA LOI DE MOORE SUSPENDUE AU BON VOULOIR", 1000, 720, { size: 30, w: 900, ls: 2, a: M.p(t, tLoi, 0.5) });
        M.txt(ctx, "D'UNE SEULE ENTREPRISE NÉERLANDAISE", 1000, 765, { size: 30, w: 900, ls: 2, col: C.red, a: M.p(t, tBon, 0.5) });
        M.txt(ctx, "« il y a pire, comme monopole… »", 1000, 850, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tPire, 0.5) });
      }
    },
  });

  // 9.6 — Sauf qu'en 2022, la technologie a pris un virage qui a tout fait exploser ------------------------------------------------------------
  const t22 = c("Sauf qu'en 2022"), tExp = c("tout fait exploser");
  M.sfx("riser", t22 - 0.3, -11, { len: 2.5, fo: 0.4 }); M.sfx("impact_big", tExp + 0.5, -6);
  M.shot({
    t0: t22 - 0.3, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.16)" });
      const p = M.p(t, tExp + 0.4, 0.5, M.e.outExpo);
      M.chars(ctx, "2022", M.W / 2, 580, t, t22 + 0.3, { size: 260, w: 900, ls: 20, al: "center", stagger: 0.08 });
      M.glow(ctx, M.W / 2, 500, 900 * p, "rgba(165,42,42,.35)", 1 - 0.5 * p);
      M.txt(ctx, "UN VIRAGE QUI A TOUT FAIT EXPLOSER", M.W / 2, 720, { size: 44, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tExp - 0.6, 0.5) });
    },
  });
})();
