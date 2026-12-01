// PARTIE 14 — LE TOUR EST DÉVOILÉ : récapitulatif des 4 illusions ; Lavoisier (1772) : le diamant brûle ; le tour continue sans le magicien ;
// « regardez la main du magicien » ; rappel ; écran de fin.
/* global M */
(() => {
  const C = M.C, c = M.cues("14"), S = M.scene["14"];
  const tEnd = c("c'est du carbone", { end: true });
  M.music("devoile", S.start - 0.4, tEnd + M.TAIL, 0, 1.0, 3.0);

  // 14.1 — Refaisons le tour, lentement : les 4 illusions ----------------------------------------------------------------------------------
  const tRef = c("refaisons le tour"), items = [["LA RARETÉ", "un robinet fermé par une entreprise", c("La rareté")],
    ["L'AMOUR", "un plan d'agence, des films, des stars", c("L'amour")], ["L'ÉTERNITÉ", "quatre mots qui disent : ne revendez jamais", c("L'éternité")],
    ["LE PRIX", "deux mois de salaire, sortis d'une publicité", c("Le prix")]];
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  items.forEach((k) => M.sfx("diamond_ting", k[2], -9));
  M.shot({
    t0: S.start, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(90,26,26,0.16)" });
      M.txt(ctx, "REFAISONS LE TOUR, LENTEMENT", M.W / 2, 300, { size: 40, w: 700, fam: "t", ls: 10, al: "center", col: C.beige, a: M.p(t, tRef, 0.5) });
      items.forEach(([n, d, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack), x = 330 + i * 420;
        M.card(ctx, x - 190, 360, 380, 460, a, { accent: M.ACCENT });
        M.gem(ctx, x, 460, 40, { col: M.ACCENT, fill: "rgba(165,42,42,.45)", w: 3, a });
        M.txt(ctx, `ILLUSION N°${i + 1}`, x, 560, { size: 22, w: 700, fam: "t", ls: 5, al: "center", col: C.beige, a });
        M.txt(ctx, n, x, 620, { size: 40, w: 900, ls: 3, al: "center", a });
        const ws = d.split(" "), mid = Math.ceil(ws.length / 2);
        M.txt(ctx, ws.slice(0, mid).join(" "), x, 690, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a });
        M.txt(ctx, ws.slice(mid).join(" "), x, 724, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a });
      });
      M.chapter(ctx, t, s.t0 + 0.3, 13, "Le tour est dévoilé");
      M.curtain(ctx, M.p(t, s.t0, 1.6, M.e.inOutCubic));
    },
  });

  // 14.2 — Dernière révélation : pas éternel ; Lavoisier 1772 ; brûle et disparaît ; gaz carbonique ; ~900 °C dans l'air ------------------------------
  const tDern = c("une dernière révélation"), tPas = c("n'est même pas éternel"), t1772 = c("1772"), tLav = c("Antoine Lavoisier"), tOx = c("dans de l'oxygène"),
    tBrule = c("Le diamant brûle"), tGaz = c("gaz carbonique"), t900 = c("900 degrés");
  M.musicCut(tPas - 0.3, tPas + 0.4, { fi: 0.5 });
  M.sfx("magic_hit", tPas + 0.1, -6);
  M.sfx("fire_ignite", tBrule, -5);
  M.sfx("tick_roll", t900 - 0.3, -11);
  M.shot({
    t0: tDern - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a0 = M.env(t, tDern, t1772 - 0.2, 0.4, 0.4);
      M.txt(ctx, "DERNIÈRE RÉVÉLATION", M.W / 2, 420, { size: 34, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: a0 });
      M.txt(ctx, "LE DIAMANT N'EST MÊME PAS ÉTERNEL", M.W / 2, 530, { size: 64, w: 900, ls: 3, al: "center", a: a0 * M.p(t, tPas, 0.4) });
      const a1 = M.p(t, t1772 - 0.2, 0.5);
      if (a1 > 0) {
        M.big(ctx, t, t1772, "1772", { x: 150, y: 300, al: "left", size: 110 });
        M.person(ctx, t, tLav - 0.2, "LE CHIMISTE FRANÇAIS", "ANTOINE LAVOISIER", "chauffe un diamant dans de l'oxygène", 150, 360);
        // le diamant qui brûle et disparaît
        const pb = M.p(t, tBrule, 2.2, M.e.inCubic), fl = 1 + 0.07 * Math.sin(t * 17);
        M.diamond(ctx, 1400, 430, 1.0 * (1 - 0.8 * pb), 1, { fill: true, a: M.p(t, tOx - 0.3, 0.5) * (1 - pb) });
        M.glow(ctx, 1400, 470, 260 * fl, "rgba(230,130,50,.45)", M.p(t, tBrule - 0.1, 0.4) * (1 - 0.5 * M.p(t, tGaz, 1)));
        M.icon(ctx, "flame", 1400, 560, 200 * fl, { col: "#E8A35A", a: M.p(t, tBrule - 0.1, 0.4) * (1 - 0.6 * M.p(t, tGaz + 0.5, 1)) });
        M.txt(ctx, "CO₂", 1400, 380 - 80 * M.p(t, tGaz, 1.5), { size: 90, w: 900, al: "center", col: C.grey, a: M.p(t, tGaz, 0.6) });
        M.txt(ctx, "IL NE RESTE QUE DU GAZ CARBONIQUE", 1400, 760, { size: 28, w: 800, ls: 2, al: "center", a: M.p(t, tGaz, 0.5) });
        const p = M.p(t, t900 - 0.2, 1.2, M.e.outQuart);
        M.counter(ctx, 0, 900, p, 1400, 860, { size: 60, w: 900, al: "center", pre: "≈ ", suf: " °C DANS L'AIR", col: M.ACCENT, a: M.p(t, t900 - 0.2, 0.3) });
        M.source(ctx, "Sources : IFLScience ; West Texas A&M University (combustion du diamant)", M.p(t, tGaz, 0.6));
      }
    },
  });

  // 14.3 — Le magicien quitte la scène ; le tour continue tout seul ; des millions choisissent un diamant de labo… mais un diamant ----------------
  const tFasc = c("ce qui me fascine le plus"), tSeul = c("continue tout seul"), tMil = c("des millions de couples"), tQuand = c("ils choisissent quand même un diamant"),
    tTouj = c("Pour se fiancer, pour toujours");
  M.sfx("whoosh_soft", tFasc - 0.4, -10);
  M.musicLift(tQuand, tTouj + 2.0, 2.5);
  M.shot({
    t0: tFasc - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(207,227,234,0.08)" });
      const a1 = M.env(t, tFasc, tMil - 0.1, 0.4, 0.4);
      M.spot(ctx, M.W / 2, 560, 480, a1 * 0.6);
      M.txt(ctx, "LE MAGICIEN QUITTE LA SCÈNE…", M.W / 2, 440, { size: 50, w: 900, ls: 4, al: "center", col: C.grey, a: a1 });
      M.txt(ctx, "… ET LE TOUR CONTINUE TOUT SEUL", M.W / 2, 540, { size: 50, w: 900, ls: 4, al: "center", a: a1 * M.p(t, tSeul, 0.5) });
      const a2 = M.p(t, tMil - 0.1, 0.5);
      if (a2 > 0) {
        const r = M.rng(21);
        for (let i = 0; i < 70; i++) M.gem(ctx, 200 + r() * 1520, 280 + r() * 330, 14, { col: M.ICE, fill: "rgba(207,227,234,.25)", a: a2 * M.p(t, tMil + r() * 2, 0.4) });
        M.txt(ctx, "DES MILLIONS DE COUPLES · DIAMANT DE LABORATOIRE", M.W / 2, 700, { size: 32, w: 800, ls: 3, al: "center", col: C.beige, a: a2 });
        M.txt(ctx, "MAIS QUAND MÊME UN DIAMANT.", M.W / 2, 790, { size: 56, w: 900, ls: 4, al: "center", col: M.ICE, a: M.p(t, tQuand + 1.0, 0.5) });
      }
    },
  });

  // 14.4 — Perdu le contrôle des pierres, pas de l'idée ; « regardez la main du magicien » ; rappel ---------------------------------------------
  const tPerdu = c("perdu le contrôle des pierres"), tIdee = c("pas le contrôle de l'idée"), tProch = c("la prochaine fois"), tPierre = c("ne regardez pas la pierre"),
    tMain = c("regardez la main du magicien"), tRap = c("Pour rappel");
  M.musicCut(tMain - 0.35, tMain + 0.1, { fi: 0.3 });
  M.sfx("magic_hit", tMain + 0.05, -6);
  M.sfx("stamp_big", tRap + 0.1, -6);
  M.shot({
    t0: tPerdu - 0.5, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(90,26,26,0.14)" });
      const a1 = M.env(t, tPerdu - 0.3, tProch - 0.1, 0.4, 0.4);
      M.txt(ctx, "DE BEERS A PEUT-ÊTRE PERDU LE CONTRÔLE DES PIERRES", M.W / 2, 440, { size: 44, w: 900, ls: 2, al: "center", col: C.grey, a: a1 });
      M.txt(ctx, "MAIS PAS LE CONTRÔLE DE L'IDÉE", M.W / 2, 540, { size: 64, w: 900, ls: 4, al: "center", col: M.ICE, a: a1 * M.p(t, tIdee, 0.5) });
      const a2 = M.p(t, tProch - 0.1, 0.5);
      if (a2 > 0) {
        M.spot(ctx, M.W / 2, 560, 480, a2);
        M.diamond(ctx, M.W / 2, 400, 0.8, 1, { fill: true, glint: t, a: a2 * (1 - 0.8 * M.p(t, tMain, 0.6)) });
        M.txt(ctx, "NE REGARDEZ PAS LA PIERRE…", M.W / 2, 640, { size: 46, w: 900, ls: 4, al: "center", col: C.beige, a: M.p(t, tPierre, 0.5) });
        M.icon(ctx, "hand", M.W / 2, 420, 200, { col: C.white, a: M.p(t, tMain, 0.6) });
        M.chars(ctx, "REGARDEZ LA MAIN DU MAGICIEN.", M.W / 2, 760, t, tMain + 0.1, { size: 70, w: 900, ls: 4, al: "center", stagger: 0.025 });
      }
      M.rappel(ctx, t, tRap);
    },
  });

  // 14.5 — Écran de fin : titre, abonnez-vous, le prochain tour ------------------------------------------------------------------------------
  M.sfx("shimmer", tEnd + 0.4, -8);
  M.shot({
    t0: tEnd + 0.3, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(207,227,234,0.08)" });
      M.dust(ctx, t, { n: 60, a: 0.2, col: M.ICE });
      M.diamond(ctx, M.W / 2, 260, 0.6, M.p(t, tEnd + 0.4, 1.2), { fill: true, glint: t - tEnd });
      M.txt(ctx, "LE DIAMANT ÉTERNEL", M.W / 2, 470, { size: 70, w: 900, ls: 8, al: "center", a: M.p(t, tEnd + 0.6, 0.6) });
      M.txt(ctx, "UNE HISTOIRE DE BUSINESS ET DE MARQUES", M.W / 2, 530, { size: 26, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, tEnd + 0.9, 0.6) });
      const ab = M.p(t, tEnd + 1.6, 0.5, M.e.outBack);
      M.rrect(ctx, M.W / 2 - 290, 620, 580, 96, 48, { fill: M.ACCENT, a: ab });
      M.icon(ctx, "bell", M.W / 2 - 220, 668, 44, { col: C.white, a: ab });
      M.txt(ctx, "ABONNEZ-VOUS", M.W / 2 + 30, 682, { size: 40, w: 900, ls: 4, al: "center", a: ab });
      M.txt(ctx, "LE PROCHAIN TOUR ARRIVE BIENTÔT", M.W / 2, 800, { size: 30, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, tEnd + 2.4, 0.6) });
    },
  });
  M.subOff(tEnd + 0.3, tEnd + M.TAIL);
})();
