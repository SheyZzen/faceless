// PARTIE 12 — VOTRE PRÉNOM : Australie 2011, « Partager un Coca-Cola », 150 prénoms ; règle n°4 : effacer son nom.
/* global M */
(() => {
  const C = M.C, c = M.cues("12"), S = M.scene["12"];
  const tEff = c("l'effacer d'une face");
  M.music("prenom", S.start + 0.2, M.scene["13"].start + 0.4, -1, 1.0, 0.8);
  M.sfx("achievement", tEff + 0.1, -4);

  // 12.1 — Une dernière règle, la plus vertigineuse -----------------------------------------------------------------------------
  const tDer = c("il reste une dernière règle"), tVer = c("la plus vertigineuse");
  M.sfx("riser_short", tDer - 0.4, -10);
  M.shot({
    t0: S.start - 0.05, tin: { type: "black", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "VOUS PENSEZ QU'ON A ATTEINT LE SOMMET ?", M.W / 2, 330, { size: 40, w: 300, ls: 4, al: "center", col: C.beige, a: M.p(t, S.start + 0.3, 0.5) });
      M.hud(ctx, t, { score: "LE MONDE", rules: 3, hot: -1, t0: tDer - 0.6 });
      const a = M.p(t, tDer - 0.1, 0.5);
      // trois cadenas ouverts et un dernier fermé, au centre
      for (let i = 0; i < 4; i++) {
        const x = 600 + i * 240, last = i === 3;
        M.rrect(ctx, x - 90, 450, 180, 180, 12, { fill: last ? "#1c1c1c" : "#3a1a18", stroke: last ? C.white : M.COKE, w: last ? 3 : 1.5, a });
        M.icon(ctx, last ? "lock" : "lock-open", x, 540, 80, { col: last ? C.white : C.beige, a });
      }
      M.txt(ctx, "UNE DERNIÈRE RÈGLE", M.W / 2, 750, { size: 60, w: 900, ls: 4, al: "center", a });
      M.txt(ctx, "la plus vertigineuse", M.W / 2, 810, { size: 34, w: 500, fam: "t", al: "center", col: M.COKE, a: M.p(t, tVer, 0.5) });
      M.chapter(ctx, t, S.start + 0.2, 10, "Votre prénom");
    },
  });

  // 12.2 — 2011, Australie : « Partager un Coca-Cola » ; 150 prénoms à la place du logo -------------------------------------------
  const t11 = c("2011, en Australie"), tPar = c("Partager un Coca-Cola"), tLogo = c("à la place du logo"), t150 = c("150 prénoms");
  const names = ["EMMA", "JACK", "SARAH", "JAMES", "CHLOE", "LIAM", "OLIVIA", "NOAH", "MIA", "LUCAS", "ZOE", "TOM"];
  M.sfx("level_start", t11 + 0.1, -10);
  M.sfx("shutter", tLogo + 0.2, -10);
  M.sfx("tick_roll", t150 - 0.2, -11);
  M.shot({
    t0: t11 - 0.3, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.10)" });
      const am = M.env(t, s.t0, tPar - 0.2, 0.4, 0.4);
      if (am > 0) {
        const cam = M.cam(134, -26, 4200);
        ctx.save(); ctx.globalAlpha *= am; M.map(ctx, cam, { hl: { [M.ID.AU]: "#5a2222" } }); ctx.restore();
        M.txt(ctx, "AUSTRALIE · 2011", M.W / 2, 180, { size: 48, w: 900, ls: 6, al: "center", a: am, shadow: 14 });
      }
      const ap = M.p(t, tPar - 0.2, 0.5);
      if (ap > 0) {
        M.txt(ctx, "« PARTAGER UN COCA-COLA »", M.W / 2, 200, { size: 56, w: 900, ls: 3, al: "center", a: ap });
        // l'étiquette : le logo glisse, un prénom le remplace
        const sw = M.p(t, tLogo - 0.1, 0.7, M.e.inOutCubic);
        const k = Math.floor(Math.max(0, t - t150) * 4) % names.length;
        ctx.save(); ctx.globalAlpha *= ap;
        M.can(ctx, M.W / 2, 520, 1.35, { label: "" });
        ctx.save(); ctx.translate(M.W / 2, 540); ctx.rotate(-0.12);
        M.txt(ctx, "COLA", 0, -sw * 60, { size: 60, w: 900, al: "center", a: 1 - sw });
        M.txt(ctx, t > t150 ? names[k] : "EMMA", 0, 60 - sw * 60, { size: 60, w: 900, al: "center", a: sw });
        ctx.restore(); ctx.restore();
        const a150 = M.p(t, t150 - 0.2, 0.5);
        M.counter(ctx, 0, 150, M.p(t, t150 - 0.2, 1.0), 1500, 520, { size: 130, w: 900, al: "center", a: a150 });
        M.txt(ctx, "PRÉNOMS LES PLUS COURANTS", 1500, 580, { size: 28, w: 900, ls: 2, al: "center", a: a150 });
        M.txt(ctx, "du pays, imprimés sur l'étiquette", 1500, 620, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: a150 });
      }
    },
  });

  // 12.3 — Au supermarché : votre prénom, celui de votre pote ; 1er grand changement d'emballage ; tour du monde ----------------------
  const tSup = c("Vous allez au supermarché"), tPote = c("votre pote"), tChg = c("le premier grand changement"), tTour = c("fait le tour du monde");
  M.sfx("store", tSup - 0.2, -16, { len: 4, fo: 1.5 });
  M.sfx("whoosh_soft", tTour - 0.3, -10);
  M.shot({
    t0: tSup - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      // un rayon de canettes, la vôtre s'illumine
      const names = ["LÉA", "HUGO", "VOTRE PRÉNOM", "INÈS", "ADAM", "LOUISE", "NOAH", "CHLOÉ", "JADE", "SACHA"];
      for (let r = 0; r < 2; r++) for (let k = 0; k < 10; k++) {
        const x = 140 + k * 182, y = 380 + r * 290, hit = r === 0 && k === 2, pote = r === 1 && k === 6;
        const a = M.p(t, tSup + (k + r * 10) * 0.03, 0.4);
        const on = (hit && t > c("votre prénom") - 0.1) || (pote && t > tPote - 0.1);
        M.can(ctx, x, y, 0.55, { a: a * (on ? 1 : 0.45), label: "" });
        ctx.save(); ctx.translate(x, y + 10); ctx.rotate(-0.12);
        M.txt(ctx, hit ? "VOUS" : pote ? "VOTRE POTE" : names[(k + r * 3) % 10].slice(0, 6), 0, 0, { size: pote ? 15 : 20, w: 900, al: "center", a: a * (on ? 1 : 0.5) });
        ctx.restore();
        if (on) M.circle(ctx, x, y, 110, { stroke: C.white, w: 3, a: M.p(t, hit ? c("votre prénom") : tPote, 0.3) });
      }
      M.txt(ctx, "LE PREMIER GRAND CHANGEMENT D'EMBALLAGE DE L'HISTOIRE DE LA MARQUE", M.W / 2, 160, { size: 30, w: 900, ls: 1, al: "center", a: M.p(t, tChg - 0.2, 0.5) });
      M.txt(ctx, "… ET LA CAMPAGNE FAIT LE TOUR DU MONDE", M.W / 2, 215, { size: 30, w: 700, ls: 1, al: "center", col: M.COKE, a: M.p(t, tTour - 0.3, 0.5) });
    },
  });

  // 12.4 — Un siècle à imposer son nom → l'effacer ; on la reconnaît : couleur, écriture, forme ; règle n°4 --------------------------
  const tSie = c("a passé un siècle"), tRec = c("vous la reconnaissez quand même"), tCou = c("à la couleur"), tEcr = c("à l'écriture"), tFor = c("à la forme");
  M.sfx("whoosh_soft", tSie - 0.4, -10);
  [tCou, tEcr, tFor].forEach((tm) => M.sfx("pop", tm, -9));
  M.shot({
    t0: c("Mais prenez une seconde") - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "UN SIÈCLE À IMPOSER SON NOM PARTOUT…", M.W / 2, 290, { size: 40, w: 900, ls: 2, al: "center", a: M.p(t, tSie - 0.2, 0.5) });
      // le nom qui s'efface lettre par lettre
      const word = "COCA-COLA", e = M.p(t, tEff - 0.1, 1.1);
      const o = { size: 130, w: 900, ls: 6 };
      const wd = M.measure(ctx, word, o); let x = M.W / 2 - wd / 2;
      for (let i = 0; i < word.length; i++) {
        const a = 1 - M.clamp(e * word.length - i);
        M.txt(ctx, word[i], x, 450, { ...o, col: M.COKE, a: M.p(t, tSie, 0.5) * a });
        x += M.measure(ctx, word[i], o) + 6;
      }
      M.txt(ctx, "… PEUT MAINTENANT L'EFFACER", M.W / 2, 530, { size: 40, w: 900, ls: 2, al: "center", a: M.p(t, tEff - 0.2, 0.5) });
      const ar = M.p(t, tRec - 0.2, 0.5);
      M.txt(ctx, "ET VOUS LA RECONNAISSEZ QUAND MÊME", M.W / 2, 640, { size: 34, w: 700, ls: 3, al: "center", col: C.beige, a: ar });
      [["LA COULEUR", tCou], ["L'ÉCRITURE", tEcr], ["LA FORME", tFor]].forEach(([l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x2 = 560 + i * 400;
        if (i === 0) M.circle(ctx, x2, 740, 46, { fill: M.COKE, a });
        if (i === 1) M.txt(ctx, "Cc", x2, 760, { size: 70, w: 400, fam: "t", al: "center", a });
        if (i === 2) M.bottle(ctx, x2, 740, 0.17, a, { col: C.white, w: 4 });
        M.txt(ctx, l, x2, 840, { size: 30, w: 900, ls: 2, al: "center", a });
      });
      M.unlock(ctx, t, tEff + 0.1, 4, "EFFACER SON NOM");
      M.hud(ctx, t, { score: "LE MONDE", rules: t > tEff + 0.1 ? 4 : 3, hot: 3, t0: tEff - 0.5 });
    },
  });

  // 12.5 — Plus besoin de dire son nom : elle peut écrire le vôtre ; rappel : avec votre prénom dessus ---------------------------------
  const tBes = c("n'a même plus besoin"), tVot = c("Elle peut écrire le vôtre"), tRap = c("Pour rappel");
  M.sfx("pencil", tVot, -9);
  M.sfx("stamp_big", tRap + 0.05, -6);
  M.shot({
    t0: c("La marque est devenue si forte") - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(179,36,31,0.10)" });
      M.txt(ctx, "PLUS BESOIN DE DIRE SON NOM", M.W / 2, 300, { size: 56, w: 900, ls: 3, al: "center", a: M.p(t, tBes - 0.2, 0.5) });
      M.txt(ctx, "ELLE PEUT ÉCRIRE LE VÔTRE À SA PLACE", M.W / 2, 400, { size: 44, w: 900, ls: 2, al: "center", col: M.COKE, a: M.p(t, tVot - 0.1, 0.5) });
      M.can(ctx, M.W / 2, 640, 0.9, { label: "", a: M.p(t, tVot, 0.5) });
      ctx.save(); ctx.translate(M.W / 2, 660); ctx.rotate(-0.12);
      M.wipe(ctx, M.p(t, tVot + 0.3, 0.8), -120, -60, 240, 90, () => M.txt(ctx, "VOUS", 0, 0, { size: 46, w: 900, al: "center" }));
      ctx.restore();
      M.rappel(ctx, t, tRap, "AVEC VOTRE PRÉNOM DESSUS", 520);
    },
  });
})();
