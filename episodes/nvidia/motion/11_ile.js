// PARTIE 11 — LE POINT FAIBLE : UNE ÎLE. NVIDIA conçoit mais ne fabrique pas : TSMC à Taïwan ; un peu d'Arizona,
// mais l'assemblage le plus pointu reste à Taïwan ; mémoire de Corée du Sud (SK hynix, Samsung) ; 23 millions d'habitants ;
// tensions Chine / États-Unis ; si la chaîne se bloque… ; le maître des clés n'a pas toutes les clés.
/* global M */
(() => {
  const C = M.C, c = M.cues("11"), S = M.scene["11"], G = M.GREEN, R = M.C.redHi;
  const ID = { TW: "158", KR: "410", CN: "156", US: "840" };
  const tag = (ctx, t) => M.dossierTag(ctx, t, S.start + 3, "LA FAILLE");

  // 11.1 — Cinquième couche, ou plutôt la faille : NVIDIA conçoit ses puces mais ne les fabrique pas ----------------------------
  const tFai = c("ou plutôt la faille"), tCon = c("NVIDIA conçoit ses puces"), tFab = c("elle ne les fabrique pas");
  M.sfx("glitch", tFai, -8);
  M.sfx("pencil", tCon, -11);
  M.sfx("impact", tFab + 0.3, -7);
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.txt(ctx, "CINQUIÈME COUCHE ?", M.W / 2, 330, { size: 70, w: 900, ls: 4, al: "center", col: C.grey, a: M.env(t, S.start, tFai + 0.15, 0.3, 0.15) });
      const af = M.p(t, tFai + 0.3, 0.4);
      if (af > 0) {
        const j = Math.sin(t * 80) * 8 * M.env(t, tFai + 0.3, tFai + 0.9, 0.05, 0.3);
        M.txt(ctx, "LA FAILLE", M.W / 2 + j, 360, { size: 140, w: 900, ls: 10, al: "center", col: R, a: af });
      }
      const ac = M.p(t, tCon - 0.1, 0.4);
      M.icon(ctx, "pencil", 640, 600, 100, { col: G, a: ac });
      M.txt(ctx, "ELLE CONÇOIT", 640, 730, { size: 44, w: 900, ls: 3, al: "center", a: ac });
      const ab = M.p(t, tFab - 0.1, 0.4);
      M.icon(ctx, "factory", 1280, 600, 100, { col: C.grey, a: ab });
      M.txt(ctx, "ELLE NE FABRIQUE PAS", 1280, 730, { size: 44, w: 900, ls: 3, al: "center", col: R, a: ab });
    },
  });

  // 11.2 — La carte : TSMC à Taïwan ; Arizona (certaines puces) ; assemblage pointu encore à Taïwan ; mémoire : Corée du Sud --------
  const tTSMC = c("TSMC à Taïwan"), tAri = c("en Arizona"), tAss = c("l'étape d'assemblage"), tMem = c("sa mémoire ultra-rapide"), tCor = c("de Corée du Sud"), tSK = c("SK Hynix");
  M.sfx("whoosh_soft", tTSMC - 0.6, -10);
  M.sfx("thumbtack", tTSMC + 0.3, -8);
  M.sfx("thumbtack", tAri + 0.2, -9);
  M.sfx("thumbtack", tCor + 0.2, -8);
  M.shot({
    t0: tTSMC - 1.0, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t, s) {
      ctx.fillStyle = "#0d0e0f"; ctx.fillRect(0, 0, M.W, M.H);
      const cam = M.camPath(t, [[s.t0, M.cam(-10, 30, 520)], [tTSMC - 0.2, M.cam(122, 28, 2300)], [tAri - 0.3, M.cam(122, 28, 2300)], [tAri + 1.2, M.cam(5, 32, 520)], [tAss - 0.2, M.cam(5, 32, 520)], [tAss + 1.4, M.cam(124, 31, 2100)]]);
      M.map(ctx, cam, { hl: { [ID.TW]: "#3a1a18", [ID.KR]: "#3a3a2a" }, land: "#1b1c1d" });
      tag(ctx, t);
      const [tx, ty] = M.proj(121, 23.8, cam), [kx, ky] = M.proj(127.8, 36.3, cam), [ax, ay] = M.proj(-112, 33.4, cam);
      M.glow(ctx, tx, ty, 160, "rgba(194,65,58,.35)", M.p(t, tTSMC, 0.5));
      M.pin(ctx, tx, ty, t, tTSMC + 0.2, { col: R, label: "TAÏWAN · TSMC", sub: "gravure + assemblage le plus pointu", size: 30, dx: 22 });
      M.pin(ctx, ax, ay, t, tAri + 0.1, { col: C.beige, label: "ARIZONA · TSMC", sub: "certaines puces (depuis peu)", size: 26, a: M.env(t, tAri, tAss, 0.3, 0.4) });
      M.pin(ctx, kx, ky, t, tCor + 0.1, { col: G, label: "CORÉE DU SUD", sub: "mémoire : SK hynix, Samsung", size: 28, dx: 22 });
      const am = M.p(t, tMem - 0.2, 0.5);
      if (am > 0) {
        M.rrect(ctx, 120, 680, 760, 150, 10, { fill: "rgba(14,14,14,.92)", stroke: "#3a3835", w: 2, a: am });
        M.txt(ctx, "PUCE + MÉMOIRE ULTRA-RAPIDE", 160, 740, { size: 32, w: 900, ls: 2, a: am });
        M.txt(ctx, "collées ensemble… encore à Taïwan", 160, 790, { size: 28, w: 500, fam: "t", col: C.beige, a: am });
      }
      void tSK;
    },
  });

  // 11.3 — Quelques usines, une île de 23 millions d'habitants, tensions Chine / États-Unis ; si la chaîne se bloque ----------------
  const tQue = c("dépend elle-même de quelques usines"), t23 = c("23 millions d'habitants"), tTen = c("des tensions entre la Chine"), tBlo = c("Si cette chaîne se bloque"), tGra = c("une grande partie de l'IA mondiale");
  M.sfx("drone_low", tQue, -12, { len: 5, fo: 1.5 });
  M.sfx("chain_tension", tTen + 0.2, -8);
  M.sfx("market_crash", tBlo + 0.6, -9);
  M.shot({
    t0: tQue - 0.3, tin: { type: "push", dir: "left", dur: 0.5 },
    draw(ctx, t, s) {
      ctx.fillStyle = "#0d0e0f"; ctx.fillRect(0, 0, M.W, M.H);
      const cam = M.camPath(t, [[s.t0, M.cam(118, 26, 1500)], [tTen + 0.5, M.cam(150, 30, 420)]]);
      const at = M.p(t, tTen - 0.1, 0.6);
      M.map(ctx, cam, { hl: { [ID.TW]: "#5a1f1b", [ID.CN]: at > 0 ? "#2a2020" : "#1f1f1f", [ID.US]: at > 0 ? "#20232a" : "#1f1f1f" }, land: "#1b1c1d" });
      tag(ctx, t);
      const [tx, ty] = M.proj(121, 23.8, cam);
      M.glow(ctx, tx, ty, 120, "rgba(194,65,58,.4)", 1);
      M.counter(ctx, 0, 23, M.p(t, t23 - 0.2, 0.8), 150, 300, { suf: " MILLIONS", size: 80, w: 900, a: M.p(t, t23 - 0.3, 0.3) });
      M.txt(ctx, "D'HABITANTS SUR L'ÎLE", 152, 350, { size: 30, w: 800, ls: 4, col: C.beige, a: M.p(t, t23, 0.4) });
      if (at > 0) {
        const [cx, cy] = M.proj(104, 35, cam), [ux, uy] = M.proj(-100, 40, cam);
        M.txt(ctx, "CHINE", cx, cy, { size: 34, w: 900, ls: 4, al: "center", col: C.beige, a: at, shadow: 8 });
        M.txt(ctx, "ÉTATS-UNIS", Math.min(ux, M.W - 200), uy, { size: 34, w: 900, ls: 4, al: "center", col: C.beige, a: at, shadow: 8 });
        // chaîne tendue au-dessus de l'île
        const sh = Math.sin(t * 30) * 2 * at;
        for (let k = 0; k < 14; k++) M.circle(ctx, tx - 210 + k * 30, ty - 120 + sh * (k % 2 ? 1 : -1), 11, { stroke: C.grey, w: 4, a: at });
      }
      const ab = M.p(t, tBlo - 0.2, 0.4);
      if (ab > 0) {
        M.veil(ctx, ab, { max: 0.97 });
        M.txt(ctx, "SI CETTE CHAÎNE SE BLOQUE…", M.W / 2, 430, { size: 64, w: 900, ls: 3, al: "center", a: ab });
        M.txt(ctx, "CE N'EST PAS SEULEMENT NVIDIA QUI S'ARRÊTE", M.W / 2, 540, { size: 40, w: 800, ls: 2, al: "center", col: C.beige, a: M.p(t, tBlo + 1.2, 0.4) });
        M.txt(ctx, "C'EST UNE GRANDE PARTIE DE L'IA MONDIALE", M.W / 2, 620, { size: 48, w: 900, ls: 2, al: "center", col: R, a: M.p(t, tGra - 0.3, 0.4) });
      }
    },
  });

  // 11.4 — Le paradoxe : le maître des clés n'a pas toutes les clés ; les clients préparent leur évasion ---------------------------
  const tPar = c("le paradoxe de notre dossier"), tMai = c("Le maître des clés"), tTou = c("n'a pas toutes les clés"), tEva = c("préparer leur évasion");
  M.sfx("thumbtack", tPar, -9);
  M.sfx("electric_zap", tTou + 0.3, -9);
  M.sfx("whoosh_soft", tEva + 0.1, -10);
  M.shot({
    t0: tPar - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.desk(ctx, t);
      tag(ctx, t);
      M.kicker(ctx, "LE PARADOXE DU DOSSIER", 150, 220, M.p(t, tPar, 0.4));
      // trousseau de clés : certaines manquent
      const ak = M.p(t, tPar + 0.2, 0.6);
      M.circle(ctx, M.W / 2, 330, 60, { stroke: C.beige, w: 6, a: ak });
      for (let k = 0; k < 6; k++) {
        const miss = k === 1 || k === 4, x = M.W / 2 + (k - 2.5) * 140;
        const am = miss ? ak * (1 - M.p(t, tTou, 0.5)) : ak;
        M.line(ctx, M.W / 2 + (k - 2.5) * 16, 388, x, 445, 1, { col: C.beige, w: 3, a: am });
        ctx.save(); ctx.translate(x, 500); ctx.rotate(Math.PI / 2 + Math.sin(t * 1.5 + k) * 0.06); ctx.globalAlpha *= am;
        M.icon(ctx, "key", 0, 0, 110, { col: miss ? R : G });
        ctx.restore();
      }
      M.txt(ctx, "LE MAÎTRE DES CLÉS…", M.W / 2, 700, { size: 54, w: 900, ls: 3, al: "center", a: M.p(t, tMai, 0.4) });
      M.txt(ctx, "… N'A PAS TOUTES LES CLÉS", M.W / 2, 780, { size: 54, w: 900, ls: 3, al: "center", col: R, a: M.p(t, tTou, 0.4) });
      M.txt(ctx, "ET SES PLUS GROS CLIENTS PRÉPARENT LEUR ÉVASION", M.W / 2, 860, { size: 32, w: 800, ls: 3, al: "center", col: G, a: M.p(t, tEva - 0.3, 0.4) });
    },
  });
})();
