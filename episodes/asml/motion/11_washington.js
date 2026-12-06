// PARTIE 11 — WASHINGTON S'EN MÊLE : 2018, licence accordée puis non renouvelée (Reuters : Pompeo, Maison-Blanche, Mark Rutte) ;
// aucune EUV vendue à la Chine ; 2023 restrictions élargies ; 2024 : Chine = 41 % des ventes de machines ; avril 2026 : projet de loi,
// refus néerlandais, « pas le patron de Veldhoven » (selon la presse). Pas de portraits : noms en texte seulement.
/* global M */
(() => {
  const C = M.C, c = M.cues("11"), S = M.scene["11"];
  const tE = M.enterPart("11");
  const WAS = [-77.04, 38.9], HAY = [4.3, 52.08], PEK = [116.4, 39.9];

  // 11.1 — 2018 : un fabricant chinois commande une EUV ; La Haye accorde la licence ; Washington s'en mêle ---------------------------------
  const t18 = c("2018"), tCmd = c("commande une machine"), tLic = c("licence d'exportation"), tMel = c("s'en mêle"), tReu = c("Reuters"), tPom = c("Mike Pompeo"),
    tPre = c("fait pression"), tMai = c("Maison Blanche"), tRen = c("renseignements confidentiels"), tRut = c("Mark Rutte");
  M.sfx("typewriter", t18 + 0.3, -15, { len: 1 }); M.sfx("stamp", tLic + 0.6, -9); M.sfx("alarm_low", tMel, -12, { len: 1.6 });
  M.sfx("whoosh_fast", tPre - 0.2, -10); M.sfx("paper", tRen + 0.3, -11);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      const cam = M.camPath(t, [[tE, M.cam(60, 32, 2200)], [tMel, M.cam(20, 30, 1750)]]);
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.map(ctx, cam, { hl: { "156": "#2a1c1c", "528": "#3a2a2a", "840": M.p(t, tMel, 0.6) > 0 ? "#22201e" : "#181818" }, land: "#171717" });
      const P = (ll) => M.proj(...ll, cam);
      const [xp, yp] = P(PEK), [xh, yh] = P(HAY), [xw, yw] = P(WAS);
      M.pin(ctx, xp, yp, t, tE + 0.4, { label: "PÉKIN", size: 26 });
      M.pin(ctx, xh, yh, t, tE + 0.8, { label: "LA HAYE", size: 26 });
      M.route(ctx, cam, PEK, HAY, M.p(t, tCmd, 1.0), { col: C.beige, w: 2.5, dash: [10, 8], arrow: true, bend: 0.18 });
      M.pin(ctx, xw, yw, t, tMel, { label: "WASHINGTON", size: 30, col: C.red });
      M.route(ctx, cam, WAS, HAY, M.p(t, tPre - 0.3, 0.9), { col: C.red, w: 5, arrow: true, bend: -0.2 });
      M.txt(ctx, "2018", 150, 230, { size: 100, w: 900, ls: 6, a: M.p(t, t18, 0.5) });
      M.txt(ctx, "un fabricant chinois de puces commande une machine EUV", 152, 285, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tCmd, 0.5) });
      const al = M.p(t, tLic, 0.4) * (1 - M.p(t, tMel - 0.2, 0.4));
      M.stampTxt(ctx, t, tLic + 0.4, "LICENCE ACCORDÉE", 1500, 860, { size: 40, col: C.beige, a: al });
      const ar = M.p(t, tReu - 0.1, 0.5, M.e.outBack);
      M.card(ctx, 1080, 600, 700, 260, ar, { accent: C.red });
      M.kicker(ctx, "SELON REUTERS", 1120, 660, ar);
      M.txt(ctx, "Mike Pompeo fait pression sur La Haye", 1120, 720, { size: 28, w: 700, fam: "t", a: M.p(t, tPom, 0.5) });
      M.txt(ctx, "La Maison-Blanche montre des renseignements", 1120, 770, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tMai, 0.5) });
      M.txt(ctx, "confidentiels au Premier ministre, Mark Rutte", 1120, 810, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tRut - 0.6, 0.5) });
      M.source(ctx, "Source : Reuters, janvier 2020", ar);
    },
  });

  // 11.2 — La licence n'est pas renouvelée ; la machine ne part jamais ; aucune EUV vendue à la Chine depuis ----------------------------------
  const tNon = c("n'est pas renouvelée"), tJam = c("ne part jamais"), tAuc = c("aucune machine EUV");
  M.sfx("door_close", tNon + 0.2, -8); M.sfx("lock_click", tJam + 0.3, -7);
  M.shot({
    t0: tNon - 0.4, tin: { type: "cut", dur: 0 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      const slide = M.p(t, tNon, 1.6, M.e.outCubic);
      const x = M.lerp(560, 860, slide);
      M.machine(ctx, x, 470, 0.55, t, { l1: "", l2: "", l3: "" });
      M.line(ctx, 1080, 260, 1080, 680, M.p(t, tJam, 0.3), { col: C.red, w: 8 });
      M.icon(ctx, "lock", 1080, 220, 70, { col: C.red, a: M.p(t, tJam + 0.1, 0.3) });
      M.txt(ctx, "CHINE →", 1220, 480, { size: 50, w: 900, ls: 4, col: C.grey, a: M.p(t, tNon, 0.5) });
      M.stampTxt(ctx, t, tNon + 0.2, "LICENCE NON RENOUVELÉE", 560, 220, { size: 46 });
      M.txt(ctx, "LA MACHINE NE PART JAMAIS", M.W / 2, 800, { size: 50, w: 900, ls: 3, al: "center", a: M.p(t, tJam, 0.5) });
      M.txt(ctx, "et depuis, aucune machine EUV n'a jamais été vendue à la Chine", M.W / 2, 860, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAuc, 0.5) });
    },
  });

  // 11.3 — Pour Washington : sans EUV, pas de puces de pointe (IA, armée). Les machines d'ASML sont devenues une arme --------------------------
  const tSim = c("c'est simple"), tSans = c("Sans EUV"), tIA = c("celles de l'IA"), tArm = c("une arme");
  M.sfx("impact_big", tArm + 0.2, -7);
  M.shot({
    t0: tSim - 1.2, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.txt(ctx, "POUR WASHINGTON, C'EST SIMPLE", M.W / 2, 260, { size: 36, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tSim - 0.8, 0.5) });
      M.txt(ctx, "SANS EUV → PAS DE PUCES DE POINTE CHINOISES", M.W / 2, 400, { size: 52, w: 900, ls: 2, al: "center", a: M.p(t, tSans, 0.5) });
      [["brain", "IA", -1], ["shield", "ARMÉE", 1]].forEach(([ic, l, k]) => {
        const a = M.p(t, tIA - 0.1 + (k > 0 ? 0.8 : 0), 0.4, M.e.outBack), x = M.W / 2 + k * 220;
        M.icon(ctx, ic === "shield" ? "swords" : ic, x, 540, 70, { col: C.white, a });
        M.txt(ctx, l, x, 640, { size: 34, w: 900, ls: 4, al: "center", a });
      });
      M.chars(ctx, "LES MACHINES D'ASML SONT DEVENUES UNE ARME", M.W / 2, 800, t, tArm - 1.4, { size: 56, w: 900, ls: 2, al: "center", stagger: 0.02, col: C.red });
    },
  });

  // 11.4 — 2023 : restrictions élargies ; les clients chinois achètent massivement ; 2024 : 41 % ; T1 : presque la moitié ----------------------
  const t23 = c("En 2023"), tAnc = c("plus anciennes"), tMas = c("massivement"), t24 = c("En 2024"), t41 = c("41"), tMoi = c("presque la moitié");
  M.sfx("stamp", tAnc + 0.2, -10); M.sfx("boxes", tMas, -12); M.sfx("tick_roll", t41 - 0.3, -12, { len: 1.2 }); M.sfx("impact", tMoi + 0.4, -9);
  M.shot({
    t0: t23 - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "2023", 150, 230, { size: 80, w: 900, ls: 6, a: M.p(t, t23, 0.5) });
      M.txt(ctx, "les Pays-Bas restreignent aussi certaines machines plus anciennes", 152, 285, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tAnc - 0.8, 0.5) });
      M.txt(ctx, "→ LES CLIENTS CHINOIS ACHÈTENT MASSIVEMENT CE QUI RESTE AUTORISÉ", 150, 360, { size: 32, w: 900, ls: 2, a: M.p(t, tMas - 0.3, 0.5) });
      const bars = [["2023", 29, t24 - 0.2], ["2024", 41, t41], ["T1 2024 · RECORD", 49, tMoi]];
      bars.forEach(([l, v, tm], i) => {
        const a = M.p(t, tm, 0.8, M.e.outCubic), x = 760 + i * 400, h = v / 50 * 320 * a;
        M.rrect(ctx, x - 80, 830 - h, 160, h, 4, { fill: i >= 1 ? C.red : "#3a3a3a" });
        M.txt(ctx, `${Math.round(v * a)} %`, x, 810 - h, { size: i >= 1 ? 54 : 40, w: 900, al: "center", a: M.p(t, tm, 0.3) });
        M.txt(ctx, l, x, 875, { size: 26, w: 800, ls: 2, al: "center", col: C.beige, a: M.p(t, tm, 0.3) });
      });
      M.txt(ctx, "PART DE LA CHINE DANS LES VENTES DE MACHINES D'ASML", 1770, 415, { size: 22, w: 700, fam: "t", ls: 3, al: "right", col: C.beige, a: M.p(t, t24, 0.5) });
      M.source(ctx, "Sources : Counterpoint ; SCMP (ventes de systèmes)", M.p(t, t24, 0.5));
    },
  });

  // 11.5 — Avril 2026 : projet de loi américain ; La Haye le rejette ; « pas le patron de Veldhoven » ----------------------------------------
  const tBra = c("bras de fer"), tAvr = c("En avril 2026"), tAli = c("aligner leurs restrictions"), tRej = c("le rejette"), tPrs = c("selon la presse"), tPat = c("le patron de");
  M.sfx("gavel", tAvr + 0.6, -10); M.sfx("stamp", tRej + 0.2, -8); M.sfx("whoosh_soft", tPat - 1.2, -11);
  M.shot({
    t0: tBra - 0.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      const a1 = 1 - M.p(t, tPrs - 0.3, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "LE BRAS DE FER CONTINUE", 150, 230, { size: 40, w: 900, ls: 3, a: M.p(t, tBra, 0.5) * a1 });
        M.kicker(ctx, "AVRIL 2026 · WASHINGTON", 150, 360, M.p(t, tAvr, 0.5) * a1);
        M.icon(ctx, "landmark", 210, 470, 90, { col: C.white, a: M.p(t, tAvr, 0.5) * a1 });
        M.txt(ctx, "Des élus américains proposent une loi : les alliés", 300, 460, { size: 32, w: 600, fam: "t", a: M.p(t, tAvr + 0.4, 0.5) * a1 });
        M.txt(ctx, "devraient aligner leurs restrictions sur Washington", 300, 505, { size: 32, w: 600, fam: "t", a: M.p(t, tAli - 0.5, 0.5) * a1 });
        M.stampTxt(ctx, t, tRej, "LA HAYE REFUSE", 1350, 700, { size: 60, a: a1 });
      }
      const a2 = M.p(t, tPrs - 0.2, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "LE MINISTRE NÉERLANDAIS DU COMMERCE, SELON LA PRESSE :", M.W / 2, 330, { size: 28, w: 700, fam: "t", ls: 3, al: "center", col: C.beige, a: a2 });
        M.chars(ctx, "« LES ÉTATS-UNIS NE SONT PAS", M.W / 2, 480, t, c("résume tout") + 0.5, { size: 70, w: 900, ls: 2, al: "center", stagger: 0.02 });
        M.chars(ctx, "LE PATRON DE VELDHOVEN »", M.W / 2, 580, t, tPat - 0.4, { size: 70, w: 900, ls: 2, al: "center", stagger: 0.02, col: C.red });
      }
    },
  });

  // 11.6 — Un sujet de diplomatie entre trois puissances… et quand on ne peut pas acheter, il reste une autre option -------------------------
  const tDip = c("sujet de diplomatie"), tTro = c("trois puissances"), tOpt = c("une autre option");
  M.sfx("riser", tTro, -12, { len: 3, fo: 0.4 }); M.sfx("heartbeat", tOpt - 0.6, -9);
  M.shot({
    t0: tDip - 1.8, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      const pts = [["ÉTATS-UNIS", 560, 640], ["PAYS-BAS", M.W / 2, 330], ["CHINE", 1360, 640]];
      const a = M.p(t, tTro - 0.4, 0.6);
      for (let i = 0; i < 3; i++) { const [, x1, y1] = pts[i], [, x2, y2] = pts[(i + 1) % 3]; M.line(ctx, x1, y1, x2, y2, a, { col: C.red, w: 2, dash: [10, 8] }); }
      pts.forEach(([l, x, y], i) => { const b = M.p(t, tDip - 1.4 + i * 0.4, 0.5, M.e.outBack);
        M.circle(ctx, x, y, 16 * b, { fill: l === "PAYS-BAS" ? C.red : C.beige }); M.txt(ctx, l, x, y + (y < 500 ? -40 : 70), { size: 36, w: 900, ls: 4, al: "center", a: b }); });
      M.txt(ctx, "UNE MACHINE DEVENUE UN SUJET DE DIPLOMATIE", M.W / 2, 830, { size: 34, w: 900, ls: 2, al: "center", a: M.p(t, tDip, 0.5) * (1 - M.p(t, tOpt - 1, 0.4)) });
      const ao = M.p(t, tOpt - 0.6, 0.5);
      M.veil(ctx, ao, { max: 0.85 });
      M.txt(ctx, "IL RESTE UNE AUTRE OPTION…", M.W / 2, 560, { size: 70, w: 900, ls: 4, al: "center", a: ao });
    },
  });
})();
