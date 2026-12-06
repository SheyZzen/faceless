// PARTIE 14 — RETOUR AU POINT DE DÉPART : le tunnel se rembobine (◀◀ 2026 → 1984), le chemin de la puce à l'envers, le hangar de 1984,
// aujourd'hui (44 000 salariés), « tout est vrai et documenté », la question finale, le hangar qui prenait l'eau, écran de fin.
/* global M */
(() => {
  const C = M.C, c = M.cues("14"), S = M.scene["14"];
  const VINT = (ctx, t, a = 0.35) => M.look(ctx, "vintage", t, a);

  // 14.0 — Rembobinage du tunnel : on ressort à reculons, toutes les portes se referment ---------------------------------------------
  const tTel = c("Votre téléphone"), tChe = c("connaissez le chemin"), t84 = c("1984");
  const tR0 = S.start - 2.3, tR1 = tChe + 0.6;
  const YEAR = (t) => Math.round(t < tR1 ? M.lerp(2026, 2019, M.clamp((t - tR0) / (tR1 - tR0))) : M.lerp(2019, 1984, M.e.inCubic(M.clamp((t - tR1) / (t84 - tR1)))));
  M.sfx("rewind", tR0, -9, { len: 3, fo: 0.8 }); M.sfx("tape_stop", t84 - 0.25, -6);
  M.tunnelRewind(tR0, tR1 - tR0, {
    tin: { type: "cut", dur: 0 },
    overlay(ctx, t) {
      M.rewindFx(ctx, t, 1, YEAR(t));
      M.txt(ctx, "VOTRE TÉLÉPHONE EST TOUJOURS LÀ", M.W / 2, 860, { size: 34, w: 900, ls: 3, al: "center", a: M.p(t, tTel, 0.5), shadow: 16 });
    },
  });

  // 14.1 — Le chemin, à l'envers : Apple dessine, TSMC grave, Veldhoven assemble ; miroirs, laser, lumière, étain ----------------------------
  const tApp = c("dessinée par Apple"), tTs = c("gravée par TSMC"), tVel = c("assemblée à Veldhoven"), tMir = c("miroirs allemands"), tLas = c("un laser allemand"),
    tLum = c("une lumière californienne"), tEta = c("gouttes d'étain"), t50 = c("50 000 fois");
  [tApp, tTs, tVel, tMir, tLas, tLum, tEta].forEach((x) => M.sfx("pop", x, -11));
  M.shot({
    t0: tR1, tin: { type: "fade", dur: 0.3 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.phone(ctx, 200, 470, 0.42, { front: true, a: M.p(t, tR1, 0.4) });
      M.chain(ctx, t, [["cpu", "APPLE", "dessine la puce", tApp], ["factory", "TSMC", "la grave", tTs], ["building-2", "VELDHOVEN", "assemble la machine", tVel, true]], 380, { x0: 520, x1: 1700 });
      M.chain(ctx, t, [["sparkles", "MIROIRS", "allemands", tMir], ["zap", "LASER", "allemand", tLas], ["sun", "LUMIÈRE", "californienne", tLum], ["droplet", "ÉTAIN", "50 000 gouttes / s", tEta, true]], 640, { x0: 520, x1: 1700 });
      M.rewindFx(ctx, t, 0.75, YEAR(t), { sub: "on remonte le chemin" });
      M.white(ctx, M.env(t, t84 - 0.3, t84 + 0.1, 0.25, 0.1) * 0.9);
      void t50;
    },
  });

  // 14.2 — 1984 : une trentaine de personnes, un préfabriqué qui prend l'eau, à côté de chez Philips (plan IA « hangar ») -------------------
  const tTre = c("une trentaine"), tEau = c("qui prend l'eau"), tPhi = c("chez Philips");
  M.sfx("drip", tEau + 0.2, -12, { len: 2.5 }); M.sfx("rain", t84, -20, { len: 5, fo: 1.5 });
  M.shot({
    t0: t84 - 0.05, tin: { type: "cut", dur: 0 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "hangar", s.lt, { dark: 0.25, vitesse: 0.7 });
      VINT(ctx, t, 0.45);
      M.txt(ctx, "1984", 150, 300, { size: 140, w: 900, ls: 8, a: 1 - M.p(t, t84 + 0.1, 0.01) * 0, shadow: 24 });
      M.txt(ctx, "UNE TRENTAINE DE PERSONNES", 150, 680, { size: 50, w: 900, ls: 3, a: M.p(t, tTre, 0.5), shadow: 20 });
      M.txt(ctx, "dans un préfabriqué qui prend l'eau, à côté de chez Philips", 152, 740, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tEau - 0.6, 0.5), shadow: 14 });
      void tPhi;
    },
  });

  // 14.3 — Aujourd'hui : plus de 44 000 salariés, des dizaines de milliards d'euros, les seuls au bout de la chaîne --------------------------
  const tAuj = c("Aujourd'hui"), t44 = c("44 000"), tDiz = c("des dizaines de milliards"), tSeu = c("les seuls noms");
  M.sfx("whoosh_fast", tAuj - 0.3, -8); M.sfx("tick_roll", t44 - 0.2, -12, { len: 1.2 }); M.sfx("impact", tSeu + 0.3, -9);
  M.shot({
    t0: tAuj - 0.2, tin: { type: "whip", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(217,201,242,0.06)" });
      M.txt(ctx, "AUJOURD'HUI", 150, 250, { size: 80, w: 900, ls: 6, a: M.p(t, tAuj, 0.4) });
      M.counter(ctx, 0, 44000, M.p(t, t44, 1.2, M.e.outCubic), 150, 480, { size: 140, w: 900, pre: "+ de ", a: M.p(t, t44 - 0.1, 0.3) });
      M.txt(ctx, "SALARIÉS", 155, 545, { size: 36, w: 800, ls: 4, a: M.p(t, t44 + 0.3, 0.5) });
      M.txt(ctx, "DES DIZAINES DE MILLIARDS D'EUROS DE VENTES", 150, 680, { size: 40, w: 900, ls: 2, col: C.beige, a: M.p(t, tDiz, 0.5) });
      M.txt(ctx, "LES SEULS AU MONDE AU BOUT DE LA CHAÎNE", 150, 790, { size: 46, w: 900, ls: 2, col: C.red, a: M.p(t, tSeu, 0.5) });
      M.source(ctx, "Source : ASML, rapport annuel 2025", M.p(t, t44, 0.5));
    },
  });

  // 14.4 — Tout est vrai et documenté : 1er avril 1984, fermeture évitée, clients qui payent, licence bloquée, opération Beethoven ----------
  const tTou = c("Tout ce que vous venez"), tVra = c("vrai et documenté"), tAvr = c("Le 1er avril"), tFer = c("fermeture évitée"), tCli = c("les clients qui payent"),
    tLic = c("la licence bloquée"), tBee = c("l'opération Beethoven");
  M.sfx("stamp", tVra + 0.3, -8); [tAvr, tFer, tCli, tLic, tBee].forEach((x) => M.sfx("pencil", x + 0.2, -12, { len: 0.5 }));
  M.shot({
    t0: tTou - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "TOUT CE QUE VOUS VENEZ D'ENTENDRE EST", 150, 230, { size: 36, w: 600, fam: "t", ls: 4, col: C.beige, a: M.p(t, tTou, 0.5) });
      M.stampTxt(ctx, t, tVra, "VRAI ET DOCUMENTÉ", 480, 330, { size: 60 });
      [["1ER AVRIL 1984", "la naissance", tAvr], ["LA FERMETURE ÉVITÉE", "de justesse", tFer], ["LES CLIENTS QUI PAIENT", "pour sauver leur fournisseur", tCli],
        ["LA LICENCE BLOQUÉE", "par Washington", tLic], ["L'OPÉRATION BEETHOVEN", "pour garder ASML", tBee]].forEach(([l, s, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4), y = 470 + i * 85;
        M.icon(ctx, "check", 190, y - 12, 40, { col: C.red, a });
        M.txt(ctx, l, 240, y, { size: 38, w: 900, ls: 2, a });
        M.txt(ctx, s, 250 + M.measure(ctx, l, { size: 38, w: 900, ls: 2 }) + 20, y - 2, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tm + 0.3, 0.4) });
      });
      M.txt(ctx, "sources détaillées en description", M.W - 150, 880, { size: 24, w: 500, fam: "t", al: "right", col: C.grey, a: M.p(t, tVra + 1, 0.5) });
    },
  });

  // 14.5 — ASML contrôle-t-elle le monde de la technologie ? Elle ne décide pas… mais aucun d'eux n'avance sans elle. Le vrai pouvoir -------
  const tCtr = c("contrôle-t-elle"), tDec = c("Elle ne décide pas"), tAuc = c("aucun d'eux"), tPou = c("le vrai pouvoir"), tCon = c("connu de tous"), tInd = c("indispensable à tous");
  M.sfx("whoosh_soft", tCtr - 0.5, -11); M.sfx("impact", tAuc + 0.6, -8); M.sfx("swell", tPou, -12, { len: 4, fo: 1.5 }); M.sfx("impact_big", tInd + 0.3, -7);
  M.shot({
    t0: tCtr - 1.2, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      const a1 = 1 - M.p(t, tPou - 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "ASML CONTRÔLE-T-ELLE VRAIMENT", M.W / 2, 280, { size: 50, w: 900, ls: 3, al: "center", a: M.p(t, tCtr - 1, 0.5) * a1 });
        M.txt(ctx, "LE MONDE DE LA TECHNOLOGIE ?", M.W / 2, 350, { size: 50, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tCtr, 0.5) * a1 });
        ["APPLE", "NVIDIA", "LES GOUVERNEMENTS"].forEach((l, i) => {
          const a = M.p(t, tDec + 0.6 + i * 0.4, 0.4) * a1, x = 460 + i * 500;
          M.rrect(ctx, x - 200, 450, 400, 90, 8, { fill: "#1b1b1b", stroke: "#4a4844", w: 1.5, a });
          M.txt(ctx, l, x, 508, { size: 34, w: 900, ls: 3, al: "center", a });
          M.line(ctx, x, 545, x, 660, M.p(t, tAuc, 0.6), { col: C.red, w: 2, dash: [8, 8] });
        });
        M.txt(ctx, "elle ne décide pas de ce qu'ils font…", M.W / 2, 420, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tDec, 0.5) * a1 });
        const aa = M.p(t, tAuc - 0.1, 0.5, M.e.outBack) * a1;
        M.rrect(ctx, M.W / 2 - 220, 680, 440, 110, 10, { fill: C.red, a: aa });
        M.txt(ctx, "ASML", M.W / 2, 757, { size: 64, w: 900, ls: 10, al: "center", a: aa });
        M.txt(ctx, "… mais aucun d'eux ne peut avancer sans elle", M.W / 2, 850, { size: 30, w: 500, fam: "t", al: "center", a: M.p(t, tAuc, 0.5) * a1 });
      }
      const a2 = M.p(t, tPou + 0.05, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "LE VRAI POUVOIR ?", M.W / 2, 330, { size: 40, w: 300, ls: 10, al: "center", col: C.beige, a: a2 });
        M.txt(ctx, "NE PAS ÊTRE CONNU DE TOUS…", M.W / 2, 500, { size: 64, w: 900, ls: 3, al: "center", col: C.grey, a: M.p(t, tCon - 0.6, 0.5) });
        M.chars(ctx, "MAIS ÊTRE INDISPENSABLE À TOUS", M.W / 2, 640, t, tInd - 0.9, { size: 76, w: 900, ls: 3, al: "center", stagger: 0.025, col: C.red });
      }
    },
  });

  // 14.6 — La prochaine fois que vous déverrouillerez votre téléphone… pensez à un hangar qui prenait l'eau. C'est de là que tout est parti ----
  const tPro = c("la prochaine fois"), tDev = c("déverrouillerez"), tHan = c("un hangar"), tPB = c("aux Pays-Bas"), tPar = c("tout est parti");
  M.sfx("ui_click", tDev + 0.3, -8); M.sfx("drip", tHan + 0.6, -12, { len: 3 }); M.sfx("swell", tPar - 0.6, -12, { len: 3, fo: 1.5 });
  M.shot({
    t0: tPro - 0.4, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t, s) {
      const ah = M.p(t, tHan - 0.3, 1.0);
      if (ah < 1) {
        M.bg(ctx, t, { grid: true });
        M.phone(ctx, M.W / 2, 500, 1.0, { front: true });
        const un = M.p(t, tDev + 0.2, 0.3);
        M.icon(ctx, un > 0.5 ? "lock-open" : "lock", M.W / 2, 470, 90, { col: un > 0.5 ? C.white : C.beige });
        M.glow(ctx, M.W / 2, 470, 300 * un, "rgba(242,240,234,.25)", 1 - un * 0.5);
      }
      if (ah > 0) {
        ctx.save(); ctx.globalAlpha *= ah;
        M.aiClip(ctx, "hangar", s.lt + 6, { dark: 0.3, vitesse: 0.6 });
        VINT(ctx, t, 0.5);
        ctx.restore();
        M.txt(ctx, "UN HANGAR QUI PRENAIT L'EAU", 150, 690, { size: 54, w: 900, ls: 3, a: M.p(t, tHan, 0.5), shadow: 20 });
        M.txt(ctx, "quelque part aux Pays-Bas", 152, 745, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tPB - 0.4, 0.5), shadow: 14 });
        M.chars(ctx, "C'EST DE LÀ QUE TOUT EST PARTI.", M.W / 2, 300, t, tPar - 0.8, { size: 64, w: 900, ls: 4, al: "center", stagger: 0.03 });
      }
    },
  });

  // 14.7 — Écran de fin --------------------------------------------------------------------------------------------------------------
  const tEnd = S.start + S.dur + 0.3;
  M.subOff(tEnd, M.END + M.TAIL);
  M.sfx("impact_soft", tEnd + 0.4, -12);
  M.shot({
    t0: tEnd, tin: { type: "fade", dur: 1.0 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.chip(ctx, M.W / 2, 420, 200, { a: M.p(t, tEnd + 0.3, 0.8), n: 10, hot: 0.4, seed: 2 });
      M.txt(ctx, "ABONNEZ-VOUS", M.W / 2, 700, { size: 64, w: 900, ls: 8, al: "center", a: M.p(t, tEnd + 0.8, 0.6) });
      M.txt(ctx, "une nouvelle histoire de marque chaque semaine", M.W / 2, 770, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tEnd + 1.3, 0.6) });
      M.veil(ctx, M.p(t, M.END + M.TAIL - 1.2, 1.2), { max: 1 });
    },
  });
})();
