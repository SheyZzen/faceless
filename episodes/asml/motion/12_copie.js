// PARTIE 12 — LA COPIE : XTAL (Silicon Valley, jury californien 2018, > 200 M$, faillite ; pas de « complot d'État » pour ASML) ;
// 2023 : données détournées par un ex-salarié en Chine ; déc. 2025 selon Reuters : prototype EUV à Shenzhen, pas encore de puce ;
// objectif 2028, experts plutôt 2030 ; copier un plan ≠ copier un écosystème.
/* global M */
(() => {
  const C = M.C, c = M.cues("12"), S = M.scene["12"];
  const tE = M.enterPart("12");

  // 12.1 — Cette autre option : tout simplement la copier ----------------------------------------------------------------------------
  const tCop = c("la copier"), tLon = c("depuis longtemps");
  M.sfx("camera_shutter", tCop + 0.1, -8); M.sfx("glitch", tCop + 0.4, -12);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d", grid: true });
      const p = M.p(t, tCop, 0.8, M.e.outCubic);
      M.machine(ctx, M.W / 2 - 330 * p, 470, 0.55, t, { l1: "", l2: "", l3: "", a: M.p(t, tE, 0.5) });
      if (p > 0) { ctx.save(); ctx.globalAlpha *= 0.55 * p; ctx.setLineDash([8, 8]);
        M.machine(ctx, M.W / 2 + 330 * p, 470, 0.55, t + Math.sin(t * 40) * 0.02, { l1: "", l2: "", l3: "" }); ctx.restore(); }
      M.txt(ctx, "L'AUTRE OPTION :", M.W / 2, 230, { size: 36, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tE + 0.3, 0.5) });
      M.stampTxt(ctx, t, tCop, "LA COPIER", M.W / 2, 760, { size: 80 });
      M.txt(ctx, "et ASML le sait depuis longtemps", M.W / 2, 860, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tLon, 0.5) });
    },
  });

  // 12.2 — Années 2010 : XTAL, Silicon Valley ; 2018 jury californien > 200 M$ ; faillite ; pas de « complot d'État » --------------------
  const t10 = c("années 2010"), tIng = c("un ancien ingénieur"), tXt = c("Xtal"), tAcc = c("l'accuse"), tJur = c("jury californien"), t200 = c("200 millions"),
    tFai = c("fait faillite"), tCpl = c("complot d'État");
  M.sfx("typewriter", t10, -15, { len: 1.2 }); M.sfx("gavel", tJur + 0.6, -8); M.sfx("cash_register", t200 + 0.5, -11); M.sfx("impact", tFai + 0.2, -9);
  M.shot({
    t0: t10 - 1.2, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "ANNÉES 2010 · SILICON VALLEY", 150, 230, { size: 40, w: 900, ls: 3, a: M.p(t, t10, 0.5) });
      M.txt(ctx, "un ancien ingénieur d'ASML fonde une société :", 152, 285, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tIng, 0.5) });
      const ax = M.p(t, tXt - 0.1, 0.5, M.e.outBack);
      M.rrect(ctx, 150, 330, 420, 120, 10, { fill: "#1b1b1b", stroke: "#4a4844", w: 2, a: ax });
      M.txt(ctx, "XTAL", 360, 412, { size: 70, w: 900, ls: 10, al: "center", a: ax });
      M.txt(ctx, "ASML l'accuse d'avoir utilisé ses secrets", 152, 520, { size: 30, w: 700, fam: "t", a: M.p(t, tAcc, 0.5) });
      const aj = M.p(t, tJur - 0.2, 0.5, M.e.outBack);
      M.card(ctx, 1000, 300, 760, 420, aj, { accent: C.red });
      M.icon(ctx, "scale", 1080, 380, 60, { col: C.white, a: aj });
      M.txt(ctx, "2018 · JURY CALIFORNIEN", 1140, 395, { size: 32, w: 900, ls: 2, a: aj });
      M.txt(ctx, "XTAL CONDAMNÉE À", 1040, 480, { size: 26, w: 700, fam: "t", ls: 3, col: C.beige, a: M.p(t, t200 - 0.6, 0.5) });
      M.txt(ctx, "> 200 M$", 1040, 590, { size: 110, w: 900, col: C.red, a: M.p(t, t200, 0.5) });
      M.txt(ctx, "→ la société fait faillite", 1040, 670, { size: 30, w: 600, fam: "t", a: M.p(t, tFai, 0.5) });
      M.txt(ctx, "ASML refuse de parler de « complot d'État »", 152, 800, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tCpl - 1, 0.5) });
      M.source(ctx, "Sources : CSET ; ASML (2019)", aj);
    },
  });

  // 12.3 — 2023 : un ancien salarié basé en Chine a détourné des données -------------------------------------------------------------
  const t23 = c("En 2023"), tDet = c("détourné des données");
  M.sfx("data", tDet - 0.4, -12, { len: 2, fo: 0.6 }); M.sfx("alarm_low", tDet + 0.6, -13, { len: 1.2 });
  M.shot({
    t0: t23 - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0d" });
      M.txt(ctx, "2023", 150, 300, { size: 110, w: 900, ls: 6, a: M.p(t, t23, 0.5) });
      M.txt(ctx, "ASML annonce qu'un ancien salarié basé en Chine", 152, 380, { size: 34, w: 600, fam: "t", a: M.p(t, t23 + 0.6, 0.5) });
      M.txt(ctx, "A DÉTOURNÉ DES DONNÉES SUR SA TECHNOLOGIE", 150, 470, { size: 46, w: 900, ls: 2, col: C.red, a: M.p(t, tDet - 0.2, 0.5) });
      const rr = M.rng(3), p = M.p(t, tDet - 0.4, 2.5);                         // flux de données qui s'échappe
      for (let i = 0; i < 60; i++) { const s0 = rr(), y = 600 + rr() * 220, x = 150 + ((s0 * 1700 + p * 900) % 1700);
        M.txt(ctx, rr() > 0.5 ? "1" : "0", x, y, { size: 22, w: 500, fam: "t", col: rr() > 0.85 ? C.red : C.grey, a: p * 0.7 }); }
      M.source(ctx, "Source : Bloomberg, février 2023", M.p(t, tDet, 0.5));
    },
  });

  // 12.4 — Décembre 2025, selon Reuters : prototype EUV à Shenzhen ; ex-ingénieurs d'ASML, faux noms ; lumière EUV, aucune puce -------------
  const tDec = c("en décembre 2025"), tShz = c("Shenzhen"), tPro = c("un prototype"), tAnc = c("anciens ingénieurs d'ASML"), tFaux = c("faux noms"), tLum = c("produirait"),
    tAuc = c("aucune puce");
  M.sfx("paper", tDec + 0.6, -11); M.sfx("whoosh_fast", tShz - 0.4, -10); M.sfx("impact", tPro + 0.3, -9);
  M.shot({
    t0: tDec - 0.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      const SZ = [114.06, 22.54];
      const cam = M.camPath(t, [[tDec, M.cam(105, 32, 2600)], [tShz + 0.6, M.cam(108, 23.5, 9000)]]);
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.map(ctx, cam, { hl: { "156": "#2a1c1c" }, land: "#181818" });
      const [x, y] = M.proj(...SZ, cam);
      M.pin(ctx, x, y, t, tShz, { label: "SHENZHEN", sub: "laboratoire ultra-sécurisé", size: 32, col: C.red });
      M.kicker(ctx, "SELON REUTERS · DÉCEMBRE 2025", 150, 230, M.p(t, tDec, 0.5));
      const ac = M.p(t, tPro - 0.1, 0.5, M.e.outBack);
      M.card(ctx, 150, 290, 720, 470, ac, { accent: C.red });
      M.txt(ctx, "UN PROTOTYPE DE MACHINE EUV", 190, 370, { size: 36, w: 900, ls: 2, a: ac });
      M.facts(ctx, t, [["user-round", "d'anciens ingénieurs d'ASML", tAnc], ["fingerprint", "certains sous de faux noms", tFaux], ["zap", "produirait de la lumière EUV", tLum],
        ["microchip", "mais aucune puce fabriquée", tAuc, true]], 200, 470, { size: 30, step: 72, w: 600 });
      M.source(ctx, "Source : Reuters, décembre 2025 (sources anonymes)", ac);
    },
  });

  // 12.5 — Pékin vise 2028, les experts parient sur 2030 ; ASML ne peut pas contrôler ses anciens salariés -----------------------------------
  const t28 = c("2028"), t30 = c("2030"), tCtr = c("ne peut pas contrôler");
  M.sfx("pop", t28 + 0.1, -10); M.sfx("pop", t30 + 0.1, -10);
  const YX = (y) => 300 + (y - 2025) / 6 * 1320;
  M.shot({
    t0: c("Pékin viserait") - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.line(ctx, YX(2025), 520, YX(2031), 520, M.p(t, t28 - 1, 0.8), { col: C.dim, w: 2 });
      for (let y = 2025; y <= 2031; y++) M.txt(ctx, String(y), YX(y), 590, { size: 26, w: 700, fam: "t", al: "center", col: C.grey, a: M.p(t, t28 - 1, 0.5) });
      const mk = (yr, lab, col, tm, up) => { const a = M.p(t, tm - 0.1, 0.5, M.e.outBack);
        M.circle(ctx, YX(yr), 520, 16 * a, { fill: col });
        M.txt(ctx, lab, YX(yr), up ? 440 : 680, { size: 40, w: 900, ls: 2, al: "center", col, a }); };
      mk(2028, "OBJECTIF DE PÉKIN", C.red, t28, true);
      mk(2030, "PARI DES EXPERTS", C.beige, t30, false);
      M.txt(ctx, "PREMIÈRES PUCES CHINOISES GRAVÉES À L'EUV ?", 150, 230, { size: 40, w: 900, ls: 2, a: M.p(t, t28 - 1, 0.5) });
      M.txt(ctx, "ASML : « impossible de contrôler où travaillent nos anciens salariés »", M.W / 2, 830, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tCtr - 0.5, 0.5) });
    },
  });

  // 12.6 — Le monopole va-t-il tomber ? Plus de 20 ans, des milliards, 5 000 fournisseurs. Copier un plan ≠ copier un écosystème -------------
  const tMon = c("le monopole"), tJou = c("Peut-être un jour"), tSou = c("souvenez-vous"), t20 = c("20 ans", { after: tSou }), tMil = c("des milliards", { after: tSou }),
    t5k = c("5 000 fournisseurs"), tPla = c("Copier un plan"), tEco = c("tout un écosystème"), tPf = c("un point faible");
  [t20, tMil, t5k].forEach((x) => M.sfx("pop", x, -10)); M.sfx("impact", tEco + 0.4, -8); M.sfx("glitch", tPf + 0.2, -10);
  M.shot({
    t0: tMon - 1.6, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.08)" });
      const a1 = 1 - M.p(t, tPla - 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "LE MONOPOLE VA-T-IL TOMBER ?", M.W / 2, 280, { size: 56, w: 900, ls: 3, al: "center", a: M.p(t, tMon - 1, 0.5) * a1 });
        M.txt(ctx, "peut-être un jour… mais souvenez-vous de ce qu'il a fallu :", M.W / 2, 350, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tJou, 0.5) * a1 });
        [["PLUS DE 20 ANS", t20], ["DES MILLIARDS", tMil], ["≈ 5 000 FOURNISSEURS", t5k]].forEach(([l, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4, M.e.outBack) * a1, x = 400 + i * 560;
          M.rrect(ctx, x - 240, 470, 480, 140, 10, { fill: "#1b1b1b", stroke: C.red, w: 1.5, a });
          M.txt(ctx, l, x, 555, { size: 42, w: 900, ls: 2, al: "center", a });
        });
      }
      const af = M.p(t, tPf - 0.3, 0.5), a2 = M.p(t, tPla - 0.3, 0.5) * (1 - af);
      if (a2 > 0 || af > 0) {
        M.txt(ctx, "COPIER UN PLAN,", M.W / 2, 380, { size: 64, w: 900, ls: 3, al: "center", col: C.grey, a: a2 });
        M.txt(ctx, "C'EST UNE CHOSE.", M.W / 2, 460, { size: 40, w: 600, fam: "t", ls: 3, al: "center", col: C.grey, a: a2 });
        M.txt(ctx, "COPIER TOUT UN ÉCOSYSTÈME,", M.W / 2, 600, { size: 64, w: 900, ls: 3, al: "center", a: M.p(t, tEco - 0.3, 0.5) * (1 - af) });
        M.txt(ctx, "C'EN EST UNE AUTRE.", M.W / 2, 680, { size: 40, w: 600, fam: "t", ls: 3, al: "center", col: C.red, a: M.p(t, tEco + 0.6, 0.5) * (1 - af) });
        M.txt(ctx, "… ET CET ÉCOSYSTÈME A UN POINT FAIBLE", M.W / 2, 560, { size: 56, w: 900, ls: 3, al: "center", col: C.red, a: af });
      }
    },
  });
})();
