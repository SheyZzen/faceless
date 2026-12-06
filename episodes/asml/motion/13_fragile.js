// PARTIE 13 — LE POINT FAIBLE : la carte (Oberkochen, Ditzingen, San Diego, Veldhoven) ; une chaîne fragile ; mars 2024, opération
// Beethoven, 2,5 Md€ pour la région ; début 2024 Intel (Oregon) reçoit la 1re High-NA, 165 t ; fin 2025 : 8 livrées ; un seul coureur.
/* global M */
(() => {
  const C = M.C, c = M.cues("13"), S = M.scene["13"];
  const tE = M.enterPart("13");
  const OBK = [10.10, 48.78], DTZ = [9.07, 48.83], SDG = [-117.16, 32.72], VLD = [5.40, 51.42];

  // 13.1 — Regardez la carte : miroirs d'Oberkochen, lasers de Ditzingen, lumière de San Diego, assemblage à Veldhoven --------------------
  const tObk = c("Oberkochen"), tLas = c("les lasers de"), tSD = c("San Diego"), tAss = c("est assemblé"), tPoi = c("Une poignée de villes"), tPla = c("toute la planète");
  [tObk, tLas, tSD, tAss].forEach((x) => M.sfx("pop", x + 0.1, -10)); M.sfx("whoosh_soft", tSD - 0.4, -11); M.sfx("whoosh_soft", tAss - 0.3, -11);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      const EU = M.cam(7.5, 50.2, 12000), WIDE = M.cam(-52, 42, 1350);
      const cam = M.camPath(t, [[tObk - 0.6, EU], [tSD - 0.5, EU], [tSD + 0.8, WIDE], [tAss - 0.5, WIDE], [tAss + 0.6, EU], [tPoi + 0.5, EU], [tPoi + 2.2, M.cam(-40, 44, 1700)]]);
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.map(ctx, cam, { hl: { "276": "#22201e", "528": "#3a2020", "840": "#1d1c1b" }, land: "#171717" });
      const ends = [[OBK, "OBERKOCHEN", "les miroirs · Zeiss", tObk], [DTZ, "DITZINGEN", "les lasers · TRUMPF", tLas], [SDG, "SAN DIEGO", "la source de lumière · Cymer", tSD]];
      ends.forEach(([ll, , , tm]) => M.route(ctx, cam, ll, VLD, M.p(t, tAss, 0.8), { col: C.red, w: 3, bend: 0.15, a: 0.9 }));
      const wide = M.p(t, tPoi + 0.5, 1.2);
      ends.forEach(([ll, l, s, tm], i) => { const [x, y] = M.proj(...ll, cam);
        const W = wide > 0.5, lab = W ? (i === 0 ? "OBERKOCHEN · DITZINGEN" : i === 1 ? "" : l) : l;
        M.pin(ctx, x, y, t, tm, { label: lab, sub: W ? "" : s, size: W ? 20 : 30, al: i === 1 ? "right" : "left", dx: i === 1 ? -18 : 18, dy: W && i === 0 ? 30 : i === 1 ? 34 : 6 }); });
      const [xv, yv] = M.proj(...VLD, cam);
      M.pin(ctx, xv, yv, t, tAss, { label: "VELDHOVEN", sub: wide > 0.5 ? "" : "l'assemblage · ASML", size: wide > 0.5 ? 22 : 34, col: C.red, al: "right", dx: -18, dy: -10 });
      M.kicker(ctx, "REGARDEZ LA CARTE", 150, 220, M.p(t, tE + 0.3, 0.5));
      const ap = M.p(t, tPoi - 0.1, 0.5);
      M.txt(ctx, "UNE POIGNÉE DE VILLES PORTE LE PROGRÈS", 150, 820, { size: 40, w: 900, ls: 2, a: ap, shadow: 16 });
      M.txt(ctx, "TECHNOLOGIQUE DE TOUTE LA PLANÈTE", 150, 870, { size: 40, w: 900, ls: 2, col: C.red, a: M.p(t, tPla - 0.6, 0.5), shadow: 16 });
    },
  });

  // 13.2 — Une chaîne fragile : un incendie, une pénurie, une décision politique… et tout est ralenti -------------------------------------
  const tFra = c("chaîne est fragile"), tInc = c("Un incendie"), tPen = c("une pénurie"), tDec = c("une décision politique"), tRal = c("tout est ralenti");
  [tInc, tPen, tDec].forEach((x) => M.sfx("glitch", x + 0.2, -11)); M.sfx("tape_stop", tRal + 0.2, -9);
  M.shot({
    t0: tFra - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "UNE CHAÎNE FRAGILE", 150, 230, { size: 54, w: 900, ls: 3, a: M.p(t, tFra, 0.5) });
      const N = ["ZEISS", "TRUMPF", "CYMER", "ASML", "TSMC…", "VOTRE TÉLÉPHONE"], br = [[tInc, 0], [tPen, 2], [tDec, 4]];
      const slow = M.p(t, tRal, 1.2);
      N.forEach((l, i) => {
        const x = 230 + i * 292, y = 520;
        if (i < N.length - 1) {
          const hit = br.find(([tm, k]) => k === i && t > tm + 0.15);
          M.line(ctx, x + 70, y, x + 222, y, 1, { col: hit ? C.red : C.beige, w: 3, dash: hit ? [6, 10] : undefined, a: hit ? 0.8 : 0.6 });
          const flow = ((t * (1 - 0.85 * slow) * 0.8 + i * 0.2) % 1);
          if (!hit) M.circle(ctx, x + 70 + flow * 152, y, 6, { fill: M.LIGHT });
        }
        M.circle(ctx, x, y, 60, { fill: "#1b1b1b", stroke: i === 3 ? C.red : "#4a4844", w: 2 });
        M.txt(ctx, l, x, y + 110, { size: 22, w: 900, ls: 2, al: "center", a: 1 });
      });
      [["UN INCENDIE", tInc, 0], ["UNE PÉNURIE", tPen, 2], ["UNE DÉCISION POLITIQUE", tDec, 4]].forEach(([l, tm, k]) => {
        const a = M.p(t, tm, 0.3, M.e.outBack), x = 230 + k * 292 + 146;
        M.icon(ctx, "shield-alert", x, 430, 44, { col: C.red, a });
        M.txt(ctx, l, x, 380, { size: 24, w: 900, ls: 2, al: "center", col: C.red, a });
      });
      M.txt(ctx, "… ET TOUT EST RALENTI", M.W / 2, 800, { size: 48, w: 900, ls: 3, al: "center", a: M.p(t, tRal - 0.2, 0.5) });
    },
  });

  // 13.3 — Mars 2024 : « Opération Beethoven » ; logements, routes, électricité, immigration ; 2,5 Md€ pour la région ----------------------
  const tPeu = c("en ont eu peur"), tMar = c("En mars 2024"), tBee = c("Beethoven"), tEtr = c("à l'étranger"), tLog = c("Manque de logements"), tRou = c("de routes"),
    tEle = c("d'électricité"), tImm = c("politique d'immigration"), tDeb = c("débloque"), t25 = c("2,5 milliards"), tPay = c("Un pays entier"), tSeu = c("une seule entreprise", { after: tPay });
  M.sfx("paper", tMar + 0.4, -11); M.sfx("stamp", tBee + 0.3, -8); [tLog, tRou, tEle, tImm].forEach((x) => M.sfx("pop", x, -11));
  M.sfx("cash_register", t25 + 0.6, -9); M.sfx("impact", tSeu + 0.3, -8);
  M.shot({
    t0: tPeu - 1.2, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      const a1 = 1 - M.p(t, tDeb - 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "MÊME LES PAYS-BAS EN ONT EU PEUR", 150, 230, { size: 40, w: 900, ls: 2, a: M.p(t, tPeu - 0.8, 0.5) * a1 });
        M.kicker(ctx, "MARS 2024 · LA PRESSE NÉERLANDAISE RÉVÈLE", 150, 320, M.p(t, tMar, 0.5) * a1);
        M.stampTxt(ctx, t, tBee, "OPÉRATION BEETHOVEN", 560, 450, { size: 60, a: a1 });
        M.txt(ctx, "but : empêcher ASML de s'agrandir à l'étranger", 152, 560, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tEtr - 0.8, 0.5) * a1 });
        [["house", "LOGEMENTS", tLog], ["truck", "ROUTES", tRou], ["zap", "ÉLECTRICITÉ", tEle], ["users", "IMMIGRATION DURCIE", tImm]].forEach(([ic, l, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4, M.e.outBack) * a1, x = 1180 + (i % 2) * 300, y = 360 + Math.floor(i / 2) * 230;
          M.circle(ctx, x, y, 62, { fill: "#1b1b1b", stroke: C.red, w: 2, a });
          M.icon(ctx, ic, x, y, 56, { col: C.white, a });
          M.txt(ctx, l, x, y + 105, { size: 24, w: 900, ls: 2, al: "center", a });
        });
        M.txt(ctx, "CE QUI INQUIÈTE ASML AUTOUR D'EINDHOVEN", 1330, 240, { size: 22, w: 700, fam: "t", ls: 3, al: "center", col: C.beige, a: M.p(t, tLog - 0.6, 0.5) * a1 });
      }
      const a2 = M.p(t, tDeb - 0.3, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "QUELQUES SEMAINES PLUS TARD, LE GOUVERNEMENT DÉBLOQUE", M.W / 2, 300, { size: 30, w: 700, fam: "t", ls: 3, al: "center", col: C.beige, a: a2 });
        M.counter(ctx, 0, 2.5, M.p(t, t25, 1.2, M.e.outCubic), M.W / 2, 500, { size: 200, w: 900, al: "center", dec: 1, suf: " MD€", a: M.p(t, t25 - 0.1, 0.3) });
        M.txt(ctx, "POUR LA RÉGION D'EINDHOVEN", M.W / 2, 580, { size: 36, w: 800, ls: 4, al: "center", a: M.p(t, t25 + 0.6, 0.5) });
        M.txt(ctx, "UN PAYS ENTIER DÉPENSE DES MILLIARDS", M.W / 2, 730, { size: 40, w: 900, ls: 2, al: "center", a: M.p(t, tPay, 0.5) });
        M.txt(ctx, "POUR GARDER UNE SEULE ENTREPRISE", M.W / 2, 790, { size: 40, w: 900, ls: 2, al: "center", col: C.red, a: M.p(t, tSeu - 0.3, 0.5) });
        M.source(ctx, "Sources : gouvernement néerlandais (28 mars 2024) ; De Telegraaf via DutchNews", a2);
      }
    },
  });

  // 13.4 — ASML prépare la suite : début 2024, Intel (Oregon) reçoit la 1re High-NA, 165 t ; fin 2025 : 8 livrées ; un seul coureur ---------
  const tSui = c("prépare"), t24 = c("Début 2024"), tOre = c("Oregon"), t165 = c("165 tonnes"), tPre = c("encore plus précise"), tF25 = c("Fin 2025"), t8 = c("livré huit"),
    tCou = c("La course continue"), tSeul = c("un seul coureur"), tDep = c("point de départ");
  M.sfx("truck", t24 + 0.4, -15, { len: 2, fo: 0.8 }); M.sfx("impact_big", t165 + 0.3, -8); M.sfx("tick_roll", t8 - 0.3, -12, { len: 1 });
  M.sfx("heartbeat", tSeul - 0.3, -10); M.sfx("rewind", tDep + 0.3, -12, { len: 1.5 });
  M.shot({
    t0: tSui - 1.2, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = 1 - M.p(t, tCou - 0.3, 0.4);
      if (a1 > 0) {
        ctx.save(); ctx.globalAlpha *= a1;
        M.txt(ctx, "PENDANT CE TEMPS, ASML PRÉPARE LA SUITE", 150, 220, { size: 36, w: 900, ls: 2, a: M.p(t, tSui - 0.8, 0.5) });
        M.machine(ctx, 560, 500, 0.8, t, { a: M.p(t, t24 - 0.2, 0.6), l1: "", l2: "", l3: "", beam: M.p(t, tPre, 1.4) });
        M.txt(ctx, "HIGH-NA", 560, 740, { size: 50, w: 900, ls: 10, al: "center", col: M.LIGHT, a: M.p(t, t24, 0.5) });
        M.kicker(ctx, "DÉBUT 2024 · INTEL, OREGON", 1060, 330, M.p(t, tOre - 0.3, 0.5));
        M.txt(ctx, "la toute première machine High-NA", 1060, 390, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tOre, 0.5) });
        M.txt(ctx, "165 TONNES", 1060, 500, { size: 90, w: 900, a: M.p(t, t165, 0.5) });
        M.txt(ctx, "encore plus précise", 1062, 550, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tPre, 0.5) });
        const n = Math.round(8 * M.p(t, t8 - 0.2, 0.8));
        M.txt(ctx, "FIN 2025 :", 1060, 660, { size: 30, w: 900, ls: 3, a: M.p(t, tF25, 0.5) });
        for (let i = 0; i < 8; i++) M.rrect(ctx, 1060 + i * 70, 690, 54, 64, 6, { fill: i < n ? M.LIGHT : "#1b1b1b", stroke: "#3a3a3a", w: 1, a: M.p(t, tF25, 0.5) });
        M.txt(ctx, "8 LIVRÉES", 1060 + 8 * 70 + 10, 735, { size: 34, w: 900, ls: 2, col: M.LIGHT, a: M.p(t, t8 + 0.4, 0.5) });
        M.source(ctx, "Sources : Intel ; ASML", M.p(t, t165, 0.5));
        ctx.restore();
      }
      const a2 = M.p(t, tCou - 0.2, 0.5);
      if (a2 > 0) {
        const run = M.p(t, tCou, 4, M.e.inOutSine);
        M.line(ctx, 200, 520, 1720, 520, a2, { col: C.line, w: 2 });
        M.line(ctx, 1720, 420, 1720, 620, a2, { col: C.white, w: 3, dash: [10, 8] });
        M.circle(ctx, M.lerp(200, 1500, run), 520, 22, { fill: C.red, a: a2 });
        M.txt(ctx, "ASML", M.lerp(200, 1500, run), 480, { size: 30, w: 900, ls: 3, al: "center", a: a2 });
        M.txt(ctx, "LA COURSE CONTINUE…", 200, 300, { size: 50, w: 900, ls: 3, a: a2 });
        M.txt(ctx, "… ET IL N'Y A TOUJOURS QU'UN SEUL COUREUR", 200, 740, { size: 40, w: 900, ls: 2, col: C.red, a: M.p(t, tSeul - 0.5, 0.5) });
      }
      M.white(ctx, M.p(t, tDep + 0.2, 0.8) * 0);
    },
  });
})();
