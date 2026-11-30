// PARTIE 08 — LA COCA-COLONISATION : la France de 1949-1950, L'Humanité, viticulteurs, loi de 1950 ; un drapeau.
/* global M */
(() => {
  const C = M.C, c = M.cues("08"), S = M.scene["08"];
  M.music("france", S.start + 0.3, M.scene["09"].start + 0.6, -2, 1.2, 1.2);   // accordéon d'espionnage

  // 8.1 — Après la guerre : partout en Europe, y compris en France ; « ça coince » --------------------------------------
  const tFr = c("y compris en France"), tCoi = c("ça coince");
  M.sfx("whoosh_soft", S.start + 0.1, -10);
  M.sfx("glitch", tCoi + 0.1, -11);
  M.shot({
    t0: S.start - 0.05, tin: { type: "zoom", dur: 0.8 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(10, 50, 5200)], [tFr, M.cam(2.4, 46.6, 9500)]], M.e.inOutCubic);
      M.graticule(ctx, cam);
      const fr = M.p(t, tFr - 0.2, 0.5);
      M.map(ctx, cam, { hl: { [M.ID.FR]: fr > 0 ? (t > tCoi ? "#5a2222" : "#3a3530") : "#1f1f1f" } });
      const eu = [[2.35, 48.85], [12.5, 41.9], [4.35, 50.85], [13.4, 52.5], [-3.7, 40.4], [4.9, 52.37]];
      eu.forEach((ll, i) => {
        const [x, y] = M.proj(...ll, cam), a = M.p(t, S.start + 0.6 + i * 0.25, 0.4, M.e.outBack);
        M.icon(ctx, "cup-soda", x, y, 34, { col: i === 0 && t > tCoi ? C.white : M.COKE, a });
      });
      M.txt(ctx, "APRÈS LA GUERRE : S'INSTALLER PARTOUT EN EUROPE", M.W / 2, 270, { size: 38, w: 900, ls: 3, al: "center", a: M.p(t, S.start + 0.3, 0.5), shadow: 14 });
      M.stampTxt(ctx, t, tCoi, "ÇA COINCE", 1450, 760, { size: 70, rot: -0.08 });
      M.chapter(ctx, t, S.start + 0.2, 7, "La Coca-colonisation");
    },
  });

  // 8.2 — 1949-1950 : la France reçoit l'aide américaine ; films, mode de vie… et leur soda -------------------------------
  const t49 = c("1949"), tAide = c("l'aide américaine"), tFilm = c("Leurs films"), tVie = c("leur mode de vie"), tSoda = c("maintenant leur soda");
  M.sfx("projector", tFilm - 0.2, -13, { len: 3, fo: 1 });
  M.sfx("pop", tVie, -10);
  M.sfx("can_open", tSoda + 0.1, -8);
  M.shot({
    t0: t49 - 0.3, tin: { type: "push", dir: "left", dur: 0.7 }, post: { grain: 0.12 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.08)" });
      M.big(ctx, t, t49, "1949 – 1950", { x: 150, y: 230, size: 100, al: "left", stagger: 0.04 });
      M.txt(ctx, "LA FRANCE SORT DE LA GUERRE ET REÇOIT L'AIDE AMÉRICAINE", 150, 300, { size: 28, w: 700, ls: 2, col: C.beige, a: M.p(t, tAide - 0.3, 0.5) });
      M.txt(ctx, "« LES ÉTATS-UNIS VEULENT TOUT NOUS VENDRE »", 150, 380, { size: 36, w: 900, ls: 1, a: M.p(t, c("tout lui vendre") - 0.3, 0.5) });
      const items = [["image-off", "LEURS FILMS", tFilm], ["house", "LEUR MODE DE VIE", tVie], ["cup-soda", "… ET LEUR SODA", tSoda]];
      items.forEach(([ic, lab, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack), x = 380 + i * 580;
        M.rrect(ctx, x - 240, 480, 480, 330, 12, { fill: i === 2 ? "#2a1413" : "#1a1a1a", stroke: i === 2 ? M.COKE : "#333", w: 2, a });
        if (i === 2) M.can(ctx, x, 620, 0.55, { a, label: "" });
        else M.icon(ctx, i === 0 ? "camera" : ic, x, 620, 110, { col: C.beige, a, sw: 1.6 });
        M.txt(ctx, lab, x, 780, { size: 34, w: 900, ls: 2, al: "center", col: i === 2 ? C.white : C.white, a });
      });
      M.look(ctx, "vintage", t, 0.5);
    },
  });

  // 8.3 — L'Humanité : « La France va-t-elle être coca-colonisée ? » ; le mot fait mouche ------------------------------------
  const tHum = c("Le journal communiste"), tQ = c("La France va-t-elle"), tMou = c("Le mot fait mouche");
  M.sfx("paper", tHum - 0.2, -9);
  M.sfx("typewriter", tQ, -11);
  M.sfx("stamp_big", tMou + 0.1, -7);
  M.shot({
    t0: tHum - 0.3, tin: { type: "whip", dur: 0.55 }, post: { grain: 0.14 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#141210" });
      const ap = M.p(t, tHum - 0.2, 0.6, M.e.outCubic);
      ctx.save(); ctx.translate(M.W / 2, 520 + (1 - ap) * 60); ctx.rotate(-0.02);
      M.rrect(ctx, -640, -360, 1280, 700, 4, { fill: "#e7e1d2", a: ap });
      ctx.restore();
      const y0 = 520 + (1 - ap) * 60;
      M.txt(ctx, "UN QUOTIDIEN COMMUNISTE · 1950", M.W / 2, y0 - 280, { size: 26, w: 700, ls: 8, al: "center", col: "#5a5248", a: ap });
      M.line(ctx, M.W / 2 - 560, y0 - 250, M.W / 2 + 560, y0 - 250, { col: "#1a1a1a", w: 3, a: ap });
      M.txt(ctx, "L'HUMANITÉ", M.W / 2, y0 - 150, { size: 110, w: 900, ls: 4, al: "center", col: "#141414", a: ap });
      M.line(ctx, M.W / 2 - 560, y0 - 110, M.W / 2 + 560, y0 - 110, { col: "#1a1a1a", w: 3, a: ap });
      M.words(ctx, "LA FRANCE VA-T-ELLE ÊTRE", M.W / 2 - 520, y0 - 20, t, tQ, { size: 54, w: 900, stagger: 0.12, col: "#141414" });
      M.chars(ctx, "« COCA-COLONISÉE » ?", M.W / 2 - 520, y0 + 80, t, c("Coca-colonisée"), { size: 78, w: 900, stagger: 0.03, col: "#9c1f1a" });
      M.txt(ctx, "la question est posée aux lecteurs", M.W / 2 - 518, y0 + 150, { size: 28, w: 500, fam: "t", col: "#5a5248", a: M.p(t, tQ, 0.5) });
      M.stampTxt(ctx, t, tMou + 0.1, "LE MOT FAIT MOUCHE", 1380, y0 + 260, { size: 44, rot: -0.07 });
      M.look(ctx, "vintage", t, 0.55);
    },
  });

  // 8.4 — Pas que la gauche : viticulteurs, santé publique, addictive, espionnage -------------------------------------------
  const tGau = c("pas que de la gauche"), tVit = c("Les viticulteurs"), tSan = c("santé publique"), tAdd = c("addictive"), tEsp = c("réseau d'espionnage");
  M.sfx("whoosh_soft", tGau - 0.4, -10);
  M.sfx("heartbeat", tEsp - 0.3, -10);
  M.shot({
    t0: tGau - 0.4, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "L'OPPOSITION NE VIENT PAS QUE DE LA GAUCHE", M.W / 2, 190, { size: 42, w: 900, ls: 2, al: "center", a: M.p(t, tGau - 0.2, 0.5) });
      const it = [["wine", "LES VITICULTEURS", "un concurrent pour le vin", tVit], ["heart-pulse", "DES POLITIQUES", "la santé publique", tSan],
        ["pill", "CERTAINS", "« addictive ? »", tAdd], ["eye", "D'AUTRES", "un réseau d'espionnage ?", tEsp]];
      it.forEach(([ic, lab, sub, tm], i) => {
        const a = M.p(t, tm - 0.3, 0.5, M.e.outBack), x = 280 + i * 455, last = i === 3;
        M.rrect(ctx, x - 205, 300, 410, 460, 12, { fill: last ? "#0b0b0b" : "#1a1a1a", stroke: last ? M.COKE : "#333", w: 2, a });
        M.circle(ctx, x, 430, 80, { fill: last ? M.COKE : "#262626", a });
        M.icon(ctx, ic, x, 430, 80, { col: C.white, a, sw: 1.6 });
        M.txt(ctx, lab, x, 590, { size: 32, w: 900, ls: 2, al: "center", a });
        M.txt(ctx, sub, x, 640, { size: 23, w: 500, fam: "t", al: "center", col: C.beige, a });
      });
      M.txt(ctx, "selon les historiens", 1645, 720, { size: 22, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("selon les historiens"), 0.5) });
    },
  });

  // 8.5 — 1950, proposition de loi au Parlement ; ne cite pas Coca-Cola ; tout le monde comprend --------------------------------
  const tLoi = c("une proposition de loi"), tCite = c("Elle ne cite pas"), tMin = c("ministre de la Santé"), tComp = c("Tout le monde comprend");
  M.sfx("gavel", tLoi + 0.3, -8);
  M.sfx("pencil", tCite, -12);
  M.shot({
    t0: c("En 1950") - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.08)" });
      M.icon(ctx, "landmark", 330, 330, 170, { col: C.beige, a: M.p(t, c("En 1950"), 0.5), sw: 1.4 });
      M.txt(ctx, "1950 · PROPOSITION DE LOI", 520, 300, { size: 52, w: 900, ls: 2, a: M.p(t, tLoi - 0.2, 0.5) });
      M.txt(ctx, "examinée au Parlement", 522, 350, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tLoi + 0.4, 0.5) });
      const ad = M.p(t, tCite - 0.2, 0.5);
      if (ad > 0) {
        M.rrect(ctx, 240, 440, 1440, 330, 8, { fill: "#e7e1d2", a: ad });
        M.txt(ctx, "Le ministre de la Santé pourra interdire les boissons", 300, 540, { size: 38, w: 500, fam: "t", col: "#222", a: M.p(t, tMin - 0.4, 0.5) });
        M.txt(ctx, "contenant certains produits d'origine végétale.", 300, 600, { size: 38, w: 500, fam: "t", col: "#222", a: M.p(t, c("d'origine végétale") - 0.6, 0.5) });
        // le nom absent : un blanc barré
        M.txt(ctx, "Nom cité :", 300, 700, { size: 30, w: 700, col: "#5a5248", a: ad });
        M.rrect(ctx, 460, 668, 300, 44, 4, { fill: "#141414", a: ad });
      }
      M.txt(ctx, "TOUT LE MONDE COMPREND DE QUI ON PARLE", M.W / 2, 860, { size: 40, w: 900, ls: 3, al: "center", col: M.COKE, a: M.p(t, tComp, 0.4) });
    },
  });

  // 8.6 — Côté américain, la stupeur ; affaire diplomatique ; l'opposition s'essouffle ; Coca s'installe ---------------------------
  const tAm = c("Côté américain"), tDip = c("affaire diplomatique"), tEss = c("s'essouffle"), tIns = c("s'installe en France");
  M.sfx("phone_ring", tDip - 0.4, -14);
  M.sfx("impact", tIns + 0.3, -8);
  M.shot({
    t0: tAm - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.cam(-35, 42, 2400);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.FR]: "#3a3530", [M.ID.US]: "#2a2a2a" } });
      const [fx, fy] = M.proj(2.35, 48.85, cam), [wx, wy] = M.proj(-77, 38.9, cam);
      M.pin(ctx, wx, wy, t, tAm, { label: "WASHINGTON", size: 22, al: "right", dx: -16 });
      M.pin(ctx, fx, fy, t, tAm + 0.3, { label: "PARIS", size: 22 });
      const ar = M.p(t, tDip - 0.5, 1.0);
      M.route(ctx, cam, [-77, 38.9], [2.35, 48.85], ar, { col: M.COKE, w: 3, dash: [10, 8], bend: -0.25 });
      M.route(ctx, cam, [2.35, 48.85], [-77, 38.9], M.p(t, tDip + 0.2, 1.0), { col: C.beige, w: 3, dash: [10, 8], bend: -0.25 });
      M.txt(ctx, "C'EST LA STUPEUR", M.W / 2, 170, { size: 44, w: 900, ls: 4, al: "center", a: M.env(t, tAm, tDip - 0.2, 0.4, 0.3), shadow: 14 });
      M.txt(ctx, "UNE HISTOIRE DE SODA DEVIENT UNE AFFAIRE DIPLOMATIQUE", M.W / 2, 170, { size: 38, w: 900, ls: 2, al: "center", a: M.env(t, tDip - 0.2, tEss - 0.2, 0.4, 0.3), shadow: 14 });
      const ai = M.p(t, tEss - 0.2, 0.4);
      M.txt(ctx, "L'OPPOSITION S'ESSOUFFLE…", M.W / 2, 170, { size: 42, w: 900, ls: 3, al: "center", col: C.beige, a: ai * (1 - M.p(t, tIns - 0.3, 0.3)), shadow: 14 });
      M.txt(ctx, "COCA-COLA S'INSTALLE EN FRANCE", M.W / 2, 170, { size: 46, w: 900, ls: 3, al: "center", col: M.COKE, a: M.p(t, tIns - 0.2, 0.4), shadow: 14 });
      if (t > tIns - 0.2) M.icon(ctx, "cup-soda", fx, fy - 60, 54 * M.p(t, tIns, 0.4, M.e.outBack), { col: M.COKE });
    },
  });

  // 8.7 — Un drapeau ; l'Amérique en bouteille ; rappel : avec un passeport ------------------------------------------------------
  const tDra = c("c'est un drapeau"), tAmB = c("l'Amérique en bouteille"), tRap = c("Rappel");
  M.sfx("swell", tDra - 0.8, -10);
  M.sfx("stamp_big", tRap + 0.05, -6);
  M.shot({
    t0: c("Je trouve cette histoire") - 0.3, tin: { type: "black", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.10)" });
      M.txt(ctx, "DÈS 1950, POUR DES MILLIONS DE GENS…", M.W / 2, 150, { size: 38, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, c("Dès 1950"), 0.5) });
      const ab = M.p(t, c("n'est déjà plus une boisson") - 0.2, 0.5);
      M.bottle(ctx, 720, 560, 0.62, ab, { col: C.white, w: 5, ribs: 0.6 });
      // le drapeau qui flotte sur la bouteille
      const af = M.p(t, tDra - 0.1, 0.6, M.e.outBack);
      if (af > 0) {
        ctx.save(); ctx.globalAlpha *= af; ctx.translate(735, 360);
        M.line(ctx, 0, 0, 0, -130, { col: C.beige, w: 5 });
        ctx.fillStyle = M.COKE; ctx.beginPath(); ctx.moveTo(0, -130);
        for (let k = 0; k <= 20; k++) { const x = k * 14, y = -130 + Math.sin(k * 0.5 + t * 4) * 8 * af; ctx.lineTo(x, y); }
        for (let k = 20; k >= 0; k--) { const x = k * 14, y = -60 + Math.sin(k * 0.5 + t * 4) * 8 * af; ctx.lineTo(x, y); }
        ctx.closePath(); ctx.fill(); ctx.restore();
      }
      M.txt(ctx, "PLUS UNE BOISSON :", 1060, 470, { size: 46, w: 300, ls: 3, a: ab });
      M.txt(ctx, "UN DRAPEAU", 1060, 560, { size: 90, w: 900, ls: 4, col: M.COKE, a: af });
      M.txt(ctx, "On ne s'opposait pas à de l'eau sucrée,", 1062, 650, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, c("On ne s'opposait pas"), 0.5) });
      M.txt(ctx, "on s'opposait à l'Amérique en bouteille.", 1062, 695, { size: 30, w: 700, fam: "t", col: C.white, a: M.p(t, tAmB - 0.5, 0.5) });
      M.rappel(ctx, t, tRap, "AVEC UN PASSEPORT", 520);
    },
  });
})();
