// PARTIE 01 — LE TOUR : un caillou de carbone devient le symbole de l'amour éternel ; les chiffres ; les 3 paradoxes ; titre.
/* global M */
(() => {
  const C = M.C, c = M.cues("01"), S = M.scene["01"];
  Object.assign(M.ID, { ZA: "710", BW: "072", JP: "392", RU: "643", AU: "036", SL: "694", AO: "024", ZW: "716", ZM: "894", NA: "516" });
  Object.assign(M.CITY, { hopetown: [24.08, -29.62], kimberley: [24.77, -28.74], capetown: [18.42, -33.92], philadelphie: [-75.16, 39.95],
    mirny: [113.96, 62.54], argyle: [128.4, -16.71], gaborone: [25.91, -24.65], londres: [-0.13, 51.51], newyork: [-74.0, 40.71], tokyo: [139.69, 35.69] });
  const tEnd = c("c'est du carbone", { end: true });
  M.music("tour", 0, M.scene["02"].start + 1.2, 0, 0.5, 1.6);

  // 1.1 — Rideau : « Mesdames et messieurs » ----------------------------------------------------------------
  const tMes = c("Mesdames"), tTour = c("plus grand tour"), tXX = c("XXe siècle");
  M.sfx("shimmer", tMes + 0.1, -9);
  M.sfx("whoosh_soft", tMes + 0.4, -12);
  M.sfx("magic_hit", tXX, -9);
  M.shot({
    t0: 0,
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(90,26,26,0.22)" });
      M.spot(ctx, M.W / 2, 560, 520, M.p(t, 0.3, 1.2));
      M.dust(ctx, t, { n: 50, a: 0.22 });
      M.chars(ctx, "MESDAMES ET MESSIEURS", M.W / 2, 440, t, tMes + 0.1, { size: 74, w: 900, ls: 10, al: "center", stagger: 0.03 });
      M.txt(ctx, "APPROCHEZ.", M.W / 2, 520, { size: 34, w: 500, fam: "t", ls: 14, al: "center", col: C.beige, a: M.p(t, c("approchez"), 0.5) });
      M.words(ctx, "LE PLUS GRAND TOUR DE MAGIE", M.W / 2, 680, t, tTour, { size: 56, w: 900, ls: 3, al: "center", stagger: 0.07 });
      M.txt(ctx, "DU XXe SIÈCLE", M.W / 2, 760, { size: 40, w: 300, ls: 16, al: "center", col: M.ICE, a: M.p(t, tXX, 0.6) });
      M.curtain(ctx, M.p(t, 0.2, 2.6, M.e.inOutCubic));
    },
  });

  // 1.2 — Dans la main : un petit caillou, du carbone, comme le crayon et le charbon -------------------------------------
  const tMain = c("Regardez bien ma main"), tCail = c("un petit caillou"), tCarb = c("du carbone"), tCray = c("votre crayon"),
    tChar = c("charbon"), tRange = c("Simplement rangé");
  M.sfx("whoosh_soft", tMain - 0.4, -10);
  M.sfx("pop", tCail + 0.1, -8);
  M.sfx("impact_soft", tCarb + 0.1, -8);
  M.sfx("pop", tCray, -11);
  M.sfx("pop", tChar, -11);
  M.shot({
    t0: tMain - 0.3, tin: { type: "iris", dur: 0.8, x: M.W / 2, y: 560 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.spot(ctx, 640, 560, 420, 1);
      M.lattice(ctx, t, 1400, 460, 300, { a: M.p(t, tRange - 0.2, 1.0), n: 5 });
      M.txt(ctx, "REGARDEZ BIEN MA MAIN…", 640, 300, { size: 34, w: 700, ls: 8, al: "center", col: C.beige, a: M.env(t, tMain - 0.2, tCarb, 0.3, 0.4) });
      // caillou gris (forme irrégulière)
      const pa = M.p(t, tCail, 0.6, M.e.outBack);
      if (pa > 0) {
        ctx.save(); ctx.translate(640, 560); ctx.scale(pa, pa);
        ctx.fillStyle = "#4a4743"; ctx.beginPath();
        [[-90, -20], [-50, -70], [30, -78], [92, -30], [86, 40], [20, 72], [-60, 60], [-98, 18]].forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.closePath(); ctx.fill(); ctx.strokeStyle = "#6a6660"; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
      }
      M.txt(ctx, "C", 640, 600, { size: 110, w: 900, al: "center", col: C.white, a: M.p(t, tCarb, 0.4) * 0.9 });
      M.txt(ctx, "CARBONE", 640, 720, { size: 40, w: 900, ls: 12, al: "center", col: C.beige, a: M.p(t, tCarb + 0.2, 0.5) });
      M.facts(ctx, t, [["pencil", "LA MINE D'UN CRAYON", tCray], ["flame", "LE CHARBON D'UN BARBECUE", tChar]], 1130, 300, { size: 34, step: 90 });
      const ar = M.p(t, tRange, 0.5);
      M.txt(ctx, "… SIMPLEMENT RANGÉ AUTREMENT", 1400, 820, { size: 34, w: 800, ls: 3, al: "center", col: M.ICE, a: ar });
    },
  });

  // 1.3 — Je referme la main : le caillou devient diamant, amour éternel, obligatoire, héritage, placement, symbole ------------
  const tRef = c("Maintenant, regardez"), tPreuve = c("la preuve d'un amour"), tOblig = c("presque obligatoire"), tHer = c("un héritage"),
    tPlac = c("un placement"), tSym = c("Un symbole");
  M.sfx("riser_short", tRef + 0.6, -10);
  M.sfx("shimmer", tPreuve - 0.2, -6);
  [tOblig, tHer, tPlac, tSym].forEach((x) => M.sfx("diamond_ting", x, -12));
  M.shot({
    t0: tRef - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(207,227,234,0.10)" });
      M.spot(ctx, 560, 520, 460, 1);
      const close = M.p(t, tRef + 0.3, 0.8, M.e.inOutCubic), open = M.p(t, tPreuve - 0.5, 0.6, M.e.outBack);
      // main qui se referme : simple voile qui couvre le caillou, puis le diamant apparaît
      if (open <= 0) {
        ctx.save(); ctx.fillStyle = "#4a4743"; ctx.beginPath(); ctx.arc(560, 520, 80, 0, 7); ctx.fill(); ctx.restore();
        M.veil(ctx, close * 0.6, { max: 1 });
        M.icon(ctx, "hand", 560, 520, 260 * (0.9 + 0.1 * close), { col: C.beige, a: close });
      }
      M.diamond(ctx, 560, 470, 1.25 * (0.6 + 0.4 * open), M.p(t, tPreuve - 0.5, 1.2), { fill: true, glint: t - tPreuve, a: open });
      M.glow(ctx, 560, 500, 300, "rgba(207,227,234,.16)", open);
      M.facts(ctx, t, [["heart", "LA PREUVE D'UN AMOUR ÉTERNEL", tPreuve, true], ["badge-check", "PRESQUE OBLIGATOIRE POUR SE FIANCER", tOblig],
        ["landmark", "UN HÉRITAGE", tHer], ["piggy-bank", "UN PLACEMENT", tPlac], ["gem", "UN SYMBOLE, TOUTE UNE VIE", tSym]], 960, 290, { size: 34, step: 104, w: 800 });
    },
  });

  // 1.4 — Les chiffres : USA 1939 1 sur 10 → 8 sur 10 ; Japon < 5 % → 60 % en 14 ans ---------------------------------------------
  const tUS = c("Aux États-Unis"), t39 = c("en 1939"), t50 = c("Cinquante ans plus tard"), tHuit = c("huit sur dix"), tJap = c("Au Japon"),
    t60 = c("à 60"), t14 = c("14 ans");
  M.sfx("whoosh_soft", tUS - 0.4, -9);
  M.sfx("tick_roll", t50 + 0.3, -11);
  M.sfx("impact", tHuit + 0.2, -9);
  M.sfx("whoosh_fast", tJap - 0.2, -11);
  M.sfx("impact", t60 + 0.3, -9);
  M.musicLift(t50, tHuit + 1.2, 2.5);
  M.musicLift(tJap, t14 + 1.0, 2.5);
  M.shot({
    t0: tUS - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 6 });
      // États-Unis : 10 bagues
      M.kicker(ctx, "ÉTATS-UNIS · FIANCÉES AVEC UN DIAMANT", 150, 230, M.p(t, tUS, 0.5));
      const lit = t < tHuit ? 1 : 8, a1 = M.p(t, t39, 0.5);
      for (let i = 0; i < 10; i++) {
        const on = i < lit, pi = on && i > 0 ? M.p(t, tHuit + i * 0.08, 0.3, M.e.outBack) : 1;
        M.gem(ctx, 190 + i * 72, 330, 26, { col: on ? M.ICE : C.dim, fill: on ? "rgba(207,227,234,.25)" : null, w: 2, a: a1 * (on ? Math.max(0.3, pi) : 1) });
      }
      M.txt(ctx, "1939", 160, 450, { size: 64, w: 900, a: a1 });
      M.txt(ctx, "1 SUR 10", 330, 450, { size: 64, w: 900, col: C.beige, a: a1 });
      const a2 = M.p(t, t50, 0.5);
      M.txt(ctx, "50 ANS PLUS TARD", 160, 530, { size: 28, w: 600, fam: "t", ls: 6, col: C.grey, a: a2 });
      M.txt(ctx, "8 SUR 10", 160, 625, { size: 64, w: 900, col: M.ACCENT, a: M.p(t, tHuit, 0.5) });
      // Japon
      const aj = M.p(t, tJap, 0.5);
      M.kicker(ctx, "JAPON · MARIÉES AVEC UNE BAGUE EN DIAMANT", 1010, 230, aj);
      const pj = M.p(t, t60 - 0.2, 1.4, M.e.outQuart);
      M.rrect(ctx, 1030, 300, 700, 46, 6, { fill: "#1c1c1c", stroke: "#333", a: aj });
      M.rrect(ctx, 1030, 300, 700 * M.lerp(0.045, 0.6, pj), 46, 6, { fill: M.ACCENT, a: aj });
      M.txt(ctx, "MOINS DE 5 %", 1030, 420, { size: 56, w: 900, col: C.beige, a: aj });
      M.counter(ctx, 5, 60, pj, 1730, 420, { size: 80, w: 900, al: "right", suf: " %", a: M.p(t, t60 - 0.2, 0.3) });
      M.txt(ctx, "EN À PEINE 14 ANS", 1030, 500, { size: 36, w: 800, ls: 4, col: C.white, a: M.p(t, t14, 0.5) });
      M.source(ctx, "Sources : Bain & Company (via Statista) ; E. J. Epstein, The Atlantic (1982)", M.p(t, t39, 0.6));
    },
  });

  // 1.5 — Et pourtant : pas si rare, se revend mal, pas éternel… il brûle -----------------------------------------------------------
  const tPt = c("Et pourtant"), tRare = c("pas si rare"), tRev = c("Il se revend mal"), tEt = c("même pas éternel"),
    tEtEnd = c("même pas éternel", { end: true }), tBrule = c("il brûle");
  M.sfx("stamp_big", tRare + 0.3, -9);
  M.sfx("stamp_big", tRev + 0.4, -9);
  M.sfx("stamp_big", tEt + 0.4, -9);
  M.musicCut(tEtEnd + 0.05, tBrule + 0.1, { fi: 0.6 });
  M.sfx("fire_ignite", tBrule - 0.1, -6);
  M.shot({
    t0: tPt - 0.3, tin: { type: "whip", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "ET POURTANT…", M.W / 2, 220, { size: 40, w: 700, fam: "t", ls: 14, al: "center", col: C.beige, a: M.p(t, tPt, 0.5) });
      const items = [["PAS SI RARE", tRare], ["SE REVEND MAL", tRev], ["PAS ÉTERNEL", tEt]];
      items.forEach(([s, tm], i) => {
        const x = 400 + i * 560, a = M.p(t, tm, 0.45, M.e.outBack);
        M.diamond(ctx, x, 420, 0.65, M.p(t, tm - 0.1, 0.7), { a, glint: t });
        M.stampTxt(ctx, t, tm + 0.35, s, x, 650, { size: 50 });
      });
      const ab = M.p(t, tBrule - 0.1, 0.4);
      if (ab > 0) {
        M.veil(ctx, ab * 0.85, { max: 1 });
        const fl = 1 + 0.06 * Math.sin(t * 18);
        M.glow(ctx, M.W / 2, 470, 260 * fl, "rgba(220,120,40,.45)", ab);
        M.icon(ctx, "flame", M.W / 2, 450, 220 * fl, { col: "#E8A35A", a: ab });
        M.txt(ctx, "IL BRÛLE.", M.W / 2, 720, { size: 90, w: 900, ls: 8, al: "center", a: ab });
      }
    },
  });

  // 1.6 — Comment ? Derrière ce tour, un magicien : une entreprise, De Beers -------------------------------------------------------
  const tCom = c("Alors, comment"), tDer = c("Derrière ce tour"), tMag = c("un magicien"), tEnt = c("une entreprise"), tDB = c("une entreprise", { end: true });
  M.sfx("whoosh_soft", tCom - 0.4, -10);
  M.musicCut(tEnt - 0.05, tDB + 0.35, { fi: 0.25 });
  M.sfx("magic_hit", tDB + 0.25, -6);
  M.shot({
    t0: tCom - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(90,26,26,0.18)" });
      const a1 = M.env(t, tCom, tDer, 0.4, 0.4);
      M.words(ctx, "COMMENT CE CAILLOU EST-IL DEVENU", M.W / 2, 450, t, tCom, { size: 56, w: 900, ls: 2, al: "center", a: a1 });
      M.words(ctx, "LE SYMBOLE DE L'AMOUR POUR TOUJOURS ?", M.W / 2, 540, t, c("le symbole de l'amour"), { size: 56, w: 900, ls: 2, al: "center", col: M.ICE, a: a1 });
      const a2 = M.p(t, tDer, 0.5);
      if (a2 > 0) {
        M.spot(ctx, M.W / 2, 560, 480, a2);
        M.icon(ctx, "wand-sparkles", M.W / 2, 360, 140, { col: C.beige, a: M.p(t, tMag, 0.5) });
        M.txt(ctx, "UN MAGICIEN", M.W / 2, 520, { size: 44, w: 700, fam: "t", ls: 14, al: "center", col: C.beige, a: M.p(t, tMag, 0.5) });
        M.chars(ctx, "DE BEERS", M.W / 2, 680, t, tDB + 0.2, { size: 150, w: 900, ls: 16, al: "center", stagger: 0.05 });
      }
    },
  });

  // 1.7 — Quelques illusions, dévoilées une par une ---------------------------------------------------------------------------
  const tIll = c("quelques illusions"), tUne = c("une par une");
  M.sfx("whoosh_fast", tIll - 0.2, -11);
  [0, 1, 2, 3].forEach((i) => M.sfx("pop", tIll + 0.4 + i * 0.15, -12));
  M.shot({
    t0: tIll - 0.6, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "QUELQUES ILLUSIONS", M.W / 2, 260, { size: 64, w: 900, ls: 8, al: "center", a: M.p(t, tIll, 0.5) });
      for (let i = 0; i < 4; i++) {
        const a = M.p(t, tIll + 0.4 + i * 0.15, 0.4, M.e.outBack), x = M.W / 2 - 540 + i * 360;
        M.card(ctx, x - 150, 360, 300, 380, a);
        M.txt(ctx, "?", x, 600, { size: 160, w: 900, al: "center", col: C.dim, a });
        M.txt(ctx, `ILLUSION N°${i + 1}`, x, 710, { size: 22, w: 700, fam: "t", ls: 4, al: "center", col: C.beige, a });
      }
      M.txt(ctx, "DÉVOILÉES UNE PAR UNE", M.W / 2, 830, { size: 34, w: 700, ls: 6, al: "center", col: M.ACCENT, a: M.p(t, tUne, 0.5) });
      M.tally(ctx, t, 0, { t0: tUne });
    },
  });

  // 1.8 — En chemin : adolescent, chèque, stars, publicitaire, diamants soviétiques, machines ---------------------------------------
  const tChe = c("En chemin");
  const teas = [["user", "UN ADOLESCENT", "AU BORD D'UN FLEUVE", c("un adolescent")], ["banknote", "UN CHÈQUE", "RECORD", c("Un chèque record")],
    ["star", "DES STARS", "D'HOLLYWOOD", c("des stars")], ["pen-line", "UNE PUBLICITAIRE", "JAMAIS MARIÉE", c("une publicitaire")],
    ["snowflake", "DES DIAMANTS", "SOVIÉTIQUES", c("des diamants soviétiques")], ["microscope", "DES MACHINES", "À DIAMANTS", c("des machines")]];
  teas.forEach((k) => M.sfx("whoosh_fast", k[3] - 0.1, -13));
  M.shot({
    t0: tChe - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "EN CHEMIN, ON VA CROISER…", M.W / 2, 210, { size: 36, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tChe, 0.5) });
      teas.forEach(([ic, l1, l2, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 220 + (i % 6) * 296, y = 470;
        M.rrect(ctx, x - 130, y - 150, 260, 330, 10, { fill: "#1a1a1a", stroke: i === 5 ? M.ACCENT : "#333", w: 2, a });
        M.icon(ctx, ic, x, y - 40, 100, { col: i === 5 ? M.ACCENT : C.white, a });
        M.txt(ctx, l1, x, y + 80, { size: 26, w: 900, ls: 1, al: "center", a });
        M.txt(ctx, l2, x, y + 116, { size: 22, w: 700, ls: 1, al: "center", col: C.beige, a });
      });
    },
  });

  // 1.9 — Rappel, puis titre ---------------------------------------------------------------------------------------------------
  const tRap = c("Pour rappel");
  M.sfx("stamp_big", tRap + 0.1, -6);
  M.shot({
    t0: tRap - 0.4, tin: { type: "cut", dur: 0 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.lattice(ctx, t, M.W / 2, 520, 460, { a: 0.6, n: 6 });
      M.rappel(ctx, t, tRap);
    },
  });
  M.sfx("riser", tEnd - 0.4, -10);
  M.sfx("impact_big", tEnd + 0.4, -5);
  M.musicLift(tEnd + 0.3, S.start + S.dur, 4, { fi: 0.6, fo: 1.0 });
  M.shot({
    t0: tEnd + 0.35, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(207,227,234,0.10)" });
      M.dust(ctx, t, { n: 70, a: 0.22, col: M.ICE });
      const s = 1 + 0.025 * M.p(t, tEnd, 5, M.e.lin);
      ctx.save(); ctx.translate(M.W / 2, M.H / 2); ctx.scale(s, s); ctx.translate(-M.W / 2, -M.H / 2);
      M.diamond(ctx, M.W / 2, 250, 0.7, M.p(t, tEnd + 0.4, 1.2), { fill: true, glint: t - tEnd });
      M.chars(ctx, "COMMENT UNE ENTREPRISE NOUS A CONVAINCUS", M.W / 2, 520, t, tEnd + 0.6, { size: 58, w: 900, ls: 4, al: "center", stagger: 0.02 });
      M.chars(ctx, "QUE LE DIAMANT ÉTAIT ÉTERNEL", M.W / 2, 630, t, tEnd + 1.0, { size: 84, w: 900, ls: 6, al: "center", stagger: 0.025, col: M.ICE });
      ctx.restore();
    },
  });
  M.subOff(tEnd + 0.3, S.start + S.dur);
})();
