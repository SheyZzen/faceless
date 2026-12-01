// PARTIE 12 — L'ENVERS DU DÉCOR : justice américaine (1994 → 2004, 10 M$), diamants de sang (Sierra Leone, Angola),
// processus de Kimberley (2003) ; la vraie menace : un laboratoire.
/* global M */
(() => {
  const C = M.C, c = M.cues("12"), S = M.scene["12"];
  M.music("envers", S.start - 0.4, M.scene["13"].start + 1.0, 0, 1.0, 1.6);

  // 12.1 — L'envers du tour ; la justice américaine : 1994 inculpation ; intermédiaires ; 2004 plaide coupable, 10 M$ ; retour direct --------------
  const tEnv = c("un envers"), tJust = c("la justice américaine"), t94 = c("En 1994"), tInd = c("diamants industriels"), tInter = c("que par des intermédiaires"),
    t04 = c("En 2004"), t10 = c("10 millions de dollars"), tRev = c("revenir vendre directement");
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  M.sfx("gavel", t94 + 0.4, -6);
  M.sfx("gavel", t04 + 0.4, -6);
  M.sfx("tick_roll", t10 - 0.3, -11);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(70,70,90,0.16)" });
      M.txt(ctx, "L'ENVERS DU DÉCOR", M.W / 2, 520, { size: 70, w: 900, ls: 8, al: "center", a: M.env(t, S.start + 0.2, tJust, 0.4, 0.4) });
      const a = M.p(t, tJust - 0.2, 0.5);
      if (a > 0) {
        M.icon(ctx, "scale", 360, 470, 200, { col: C.beige, a });
        M.txt(ctx, "LA JUSTICE AMÉRICAINE", 360, 650, { size: 30, w: 900, ls: 3, al: "center", a });
        const ev = [["1994", "INCULPÉE AUX ÉTATS-UNIS", "entente sur les prix de diamants industriels", t94], ["…", "VENTES PAR INTERMÉDIAIRES", "sur le premier marché du monde", tInter - 0.5],
          ["2004", "PLAIDE COUPABLE", "amende de 10 millions de dollars", t04], ["→", "RETOUR DIRECT AUX ÉTATS-UNIS", "", tRev - 0.3]];
        ev.forEach(([y, l, d, tm], i) => {
          const ai = M.p(t, tm, 0.5, M.e.outBack), yy = 300 + i * 140;
          M.txt(ctx, y, 820, yy, { size: 48, w: 900, al: "center", col: i === 2 ? M.ACCENT : C.white, a: ai });
          M.txt(ctx, l, 930, yy - 8, { size: 34, w: 900, ls: 2, a: ai });
          if (d) M.txt(ctx, d, 932, yy + 30, { size: 24, w: 500, fam: "t", col: C.beige, a: ai });
        });
        M.source(ctx, "Source : Département de la Justice des États-Unis, communiqué du 13 juillet 2004", M.p(t, t04, 0.6));
      }
      M.chapter(ctx, t, tJust, 11, "L'envers du décor");
      void s; void tInd; void t10;
    },
  });

  // 12.2 — Les diamants de sang : années 90, Sierra Leone, Angola ; guerres civiles ; « le symbole de l'amour éternel finance des massacres » ----------------
  const tSang = c("les diamants de sang"), t90 = c("Dans les années 90"), tSL = c("en Sierra Leone"), tAng = c("en Angola"), tGuer = c("des guerres civiles"),
    tSym = c("Symbole de l'amour éternel"), tMass = c("des massacres");
  M.sfx("drone_low", tSang, -10, { len: 6 });
  M.musicCut(tSym - 0.3, tMass + 0.9, { fi: 1.0 });
  M.sfx("heartbeat", tSym, -10);
  M.shot({
    t0: tSang - 0.4, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { base: "#0c0c0c" });
      const cam = M.camPath(t, [[s.t0, M.cam(10, 0, 3200)], [tAng, M.cam(5, -2, 3600)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.SL]: M.p(t, tSL, 0.4) > 0 ? "#5a1e1e" : "#222", [M.ID.AO]: M.p(t, tAng, 0.4) > 0 ? "#5a1e1e" : "#222" } });
      const sl = M.proj(-11.8, 8.5, cam), ao = M.proj(17.5, -12.3, cam);
      M.pin(ctx, sl[0], sl[1], t, tSL, { label: "SIERRA LEONE", col: M.ACCENT, al: "right", dx: -20 });
      M.pin(ctx, ao[0], ao[1], t, tAng, { label: "ANGOLA", col: M.ACCENT });
      M.txt(ctx, "LES DIAMANTS DE SANG", 150, 260, { size: 54, w: 900, ls: 4, a: M.p(t, tSang, 0.5), shadow: 14 });
      M.txt(ctx, "ANNÉES 1990 · GUERRES CIVILES FINANCÉES PAR LES DIAMANTS", 152, 310, { size: 26, w: 700, fam: "t", ls: 3, col: C.beige, a: M.p(t, tGuer - 0.5, 0.5), shadow: 10 });
      const am = M.p(t, tSym - 0.2, 0.5);
      if (am > 0) {
        M.veil(ctx, am, { max: 0.94 });
        M.diamond(ctx, M.W / 2, 400, 0.8, 1, { a: am, col: "#8a4a4a" });
        M.txt(ctx, "LE SYMBOLE DE L'AMOUR ÉTERNEL", M.W / 2, 640, { size: 50, w: 900, ls: 3, al: "center", a: am });
        M.txt(ctx, "FINANCE DES MASSACRES", M.W / 2, 720, { size: 50, w: 900, ls: 3, al: "center", col: M.ACCENT, a: M.p(t, tMass - 0.3, 0.5) });
      }
    },
  });

  // 12.3 — 2003 : processus de Kimberley ; certificats ; un vrai progrès, jugé trop limité par des ONG ---------------------------------------------
  const t03 = c("En 2003"), tKP = c("le processus de Kimberley"), tCert = c("un système de certificats"), tProg = c("Un vrai progrès"), tONG = c("trop limité");
  M.sfx("stamp", tCert + 0.6, -7);
  M.shot({
    t0: t03 - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.big(ctx, t, t03, "2003", { x: 150, y: 300, al: "left", size: 110 });
      M.txt(ctx, "LE PROCESSUS DE KIMBERLEY", 150, 380, { size: 44, w: 900, ls: 3, a: M.p(t, tKP, 0.5) });
      M.txt(ctx, "certificats d'origine pour les diamants bruts", 152, 430, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tCert, 0.5) });
      // certificat schématique
      const ac = M.p(t, tCert, 0.6, M.e.outBack);
      ctx.save(); ctx.translate(1400, 520); ctx.rotate(0.03); ctx.globalAlpha *= ac;
      M.rrect(ctx, -280, -220, 560, 440, 6, { fill: "#E9E2D0" });
      M.txt(ctx, "CERTIFICAT", 0, -140, { size: 34, w: 900, ls: 8, al: "center", col: "#3a3228" });
      for (let i = 0; i < 4; i++) M.line(ctx, -200, -60 + i * 50, 200, -60 + i * 50, 1, { col: "#b9ab8e", w: 2 });
      M.icon(ctx, "shield-check", 160, 150, 80, { col: "#3a5a3a" });
      ctx.restore();
      M.facts(ctx, t, [["check", "UN VRAI PROGRÈS", tProg], ["circle-help", "TROP LIMITÉ, SELON DES ONG", tONG - 0.6, true]], 150, 560, { size: 34, step: 100 });
      M.source(ctx, "Sources : Encyclopædia Britannica ; Commission européenne ; Global Witness", M.p(t, tKP, 0.6));
    },
  });

  // 12.4 — Aucun scandale n'a cassé le tour ; la vraie menace… d'un laboratoire -----------------------------------------------------------------
  const tPour = c("Et pourtant"), tCont = c("continuent à acheter"), tMen = c("la vraie menace"), tTrib = c("ni des tribunaux"), tLab = c("d'un laboratoire");
  M.musicCut(tLab - 0.45, tLab + 0.2, { fi: 0.3 });
  M.sfx("lab_hum", tLab, -10, { len: 3 });
  M.sfx("impact_big", tLab + 0.15, -7);
  M.shot({
    t0: tPour - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "AUCUN SCANDALE N'A CASSÉ LE TOUR", M.W / 2, 380, { size: 54, w: 900, ls: 3, al: "center", a: M.env(t, tPour, tLab - 0.3, 0.4, 0.3) });
      M.txt(ctx, "LES GENS CONTINUENT D'ACHETER", M.W / 2, 450, { size: 32, w: 700, ls: 5, al: "center", col: C.beige, a: M.env(t, tCont, tLab - 0.3, 0.4, 0.3) });
      M.txt(ctx, "LA VRAIE MENACE NE VIENDRA NI DES TRIBUNAUX, NI DES ONG…", M.W / 2, 560, { size: 32, w: 800, ls: 2, al: "center", col: M.ICE, a: M.env(t, tMen, tLab - 0.3, 0.4, 0.3) });
      const al = M.p(t, tLab, 0.4);
      if (al > 0) {
        M.glow(ctx, M.W / 2, 450, 300, "rgba(207,227,234,.18)", al);
        M.icon(ctx, "microscope", M.W / 2, 420, 200, { col: M.ICE, a: al });
        M.chars(ctx, "D'UN LABORATOIRE", M.W / 2, 680, t, tLab, { size: 100, w: 900, ls: 8, al: "center", stagger: 0.03 });
      }
      void tTrib;
    },
  });
})();
