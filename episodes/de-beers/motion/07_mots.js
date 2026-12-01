// PARTIE 07 — QUATRE MOTS : 1947, Frances Gerety, « A Diamond Is Forever », 1948, slogan du siècle (1999), jamais mariée ;
// illusion n°3 (l'éternité) : le double sens.
/* global M */
(() => {
  const C = M.C, c = M.cues("07"), S = M.scene["07"];
  M.music("mots", S.start - 0.4, M.scene["08"].start + 1.0, 0, 1.0, 1.6);

  // 7.1 — 1947 : une rédactrice, Frances Gerety ; un soir, tard ----------------------------------------------------------------------
  const tFG = c("Frances Gerety"), tSoir = c("un soir, tard"), tSig = c("une signature");
  M.sfx("whoosh_soft", S.start - 0.2, -10);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.6 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { glow: "rgba(200,170,120,0.12)" });
      M.look(ctx, "warm", t, 0.3);
      M.big(ctx, t, s.t0 + 0.2, "1947", { x: 1450, y: 330, size: 150 });
      M.person(ctx, t, tFG - 0.2, "LA RÉDACTRICE", "FRANCES GERETY", "agence N.W. Ayer · compte De Beers", 150, 300);
      // lampe de bureau + horloge tardive
      const al = M.p(t, tSoir, 0.6);
      M.glow(ctx, 1450, 640, 260, "rgba(232,190,120,.22)", al);
      M.icon(ctx, "clock", 1450, 620, 110, { col: C.beige, a: al });
      M.txt(ctx, "UN SOIR, TARD", 1450, 760, { size: 36, w: 800, ls: 6, al: "center", a: al });
      M.txt(ctx, "il lui faut une signature pour les publicités", 1450, 810, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tSig, 0.5) });
      M.chapter(ctx, t, s.t0 + 0.3, 6, "Quatre mots");
    },
  });

  // 7.2 — Épuisée, elle griffonne quatre mots : « A DIAMOND IS FOREVER » -------------------------------------------------------------
  const tEp = c("Épuisée"), tQ = c("quatre mots"), tA = c("A diamond is forever"), tUn = c("Un diamant est éternel");
  M.sfx("pencil", tQ, -8);
  M.sfx("shimmer", tA + 0.2, -6);
  M.musicCut(tA - 0.35, tA + 0.05, { fi: 0.15 });
  M.musicLift(tA, tUn + 2.0, 3);
  M.shot({
    t0: tEp - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      ctx.save(); ctx.translate(M.W / 2, 500); ctx.rotate(-0.03); ctx.globalAlpha *= M.p(t, tEp, 0.6);
      M.rrect(ctx, -620, -230, 1240, 440, 4, { fill: "#EDE7D6" });
      for (let i = 0; i < 7; i++) M.line(ctx, -520, -150 + i * 56, 520, -150 + i * 56, 1, { col: "rgba(120,140,170,.25)", w: 2 });
      ctx.restore();
      const words = ["A", "DIAMOND", "IS", "FOREVER"];
      M.words(ctx, words.join(" "), M.W / 2, 500, t, tA, { size: 84, w: 900, ls: 2, al: "center", col: "#1a1a1a", stagger: 0.28, dur: 0.4 });
      M.txt(ctx, "QUATRE MOTS", M.W / 2, 250, { size: 30, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: M.p(t, tQ, 0.5) });
      M.txt(ctx, "« UN DIAMANT EST ÉTERNEL »", M.W / 2, 820, { size: 44, w: 900, ls: 4, al: "center", col: M.ICE, a: M.p(t, tUn, 0.5) });
    },
  });

  // 7.3 — Le lendemain : collègues sceptiques ; retenue ; à partir de 1948 ; 1999 : slogan du siècle -------------------------------------
  const tLend = c("Le lendemain"), tHom = c("tous des hommes"), tGrand = c("ne veut pas dire grand-chose"), tRet = c("Elle est quand même retenue"),
    t48 = c("À partir de 1948"), tDec = c("pendant des décennies"), t99 = c("en 1999"), tSiec = c("slogan du siècle");
  M.sfx("whoosh_soft", tLend - 0.4, -10);
  M.sfx("stamp", tRet + 0.4, -8);
  M.sfx("impact", tSiec + 0.4, -8);
  M.shot({
    t0: tLend - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const a1 = M.env(t, tLend, t48 - 0.2, 0.4, 0.4);
      ctx.save(); ctx.globalAlpha *= a1;
      M.txt(ctx, "LE LENDEMAIN", M.W / 2, 250, { size: 30, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: M.p(t, tLend, 0.5) });
      for (let i = 0; i < 5; i++) {
        const x = M.W / 2 - 480 + i * 240, a = M.p(t, tHom + i * 0.1, 0.4);
        ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#2a2826";
        ctx.beginPath(); ctx.arc(x, 400, 44, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(x, 530, 80, 70, 0, Math.PI, 0); ctx.fill(); ctx.restore();
        M.icon(ctx, "circle-help", x + 55, 360, 44, { col: C.beige, a: M.p(t, tGrand + i * 0.1, 0.3) });
      }
      M.txt(ctx, "« ÇA NE VEUT PAS DIRE GRAND-CHOSE »", M.W / 2, 640, { size: 40, w: 800, ls: 2, al: "center", col: C.grey, a: M.p(t, tGrand, 0.5) });
      M.stampTxt(ctx, t, tRet + 0.4, "RETENUE", M.W / 2, 770, { size: 64 });
      ctx.restore();
      const a2 = M.p(t, t48 - 0.2, 0.5);
      if (a2 > 0) {
        M.line(ctx, 200, 520, 1720, 520, M.p(t, t48, 1.5), { col: "#444", w: 3 });
        [["1948", "PREMIÈRES PUBLICITÉS", 300, t48], ["DES DÉCENNIES", "LE SLOGAN NE LES QUITTE PLUS", 960, tDec], ["1999", "« SLOGAN DU SIÈCLE »", 1620, t99]].forEach(([d, l, x, tm], i) => {
          const a = M.p(t, tm, 0.5, M.e.outBack);
          M.circle(ctx, x, 520, 14, { fill: i === 2 ? M.ACCENT : C.beige, a });
          M.txt(ctx, d, x, 450, { size: i === 1 ? 40 : 72, w: 900, al: "center", a });
          M.txt(ctx, l, x, 600, { size: 26, w: 700, ls: 3, al: "center", col: i === 2 ? M.ICE : C.beige, a });
        });
        M.txt(ctx, "ADVERTISING AGE", 1620, 645, { size: 22, w: 600, fam: "t", ls: 5, al: "center", col: C.grey, a: M.p(t, tSiec, 0.5) });
        M.source(ctx, "Sources : Advertising Age (1999) ; Sotheby's ; Wikipedia (Mary Frances Gerety)", M.p(t, t99, 0.6));
      }
    },
  });

  // 7.4 — Petit détail : elle ne s'est jamais mariée ------------------------------------------------------------------------------
  const tDet = c("petit détail que j'adore"), tFem = c("des millions de femmes"), tJam = c("ne s'est jamais mariée");
  M.musicCut(tJam - 0.45, tJam + 0.2, { fi: 0.6 });
  M.sfx("diamond_ting", tJam + 0.4, -6);
  M.shot({
    t0: tDet - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,170,120,0.12)" });
      M.txt(ctx, "PETIT DÉTAIL", M.W / 2, 240, { size: 30, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: M.p(t, tDet, 0.5) });
      const r = M.rng(4), pm = M.p(t, tFem - 1.5, 1.8);
      for (let i = 0; i < 220 * pm; i++) M.gem(ctx, 120 + r() * 1680, 300 + r() * 260, 8 + r() * 5, { col: M.ICE, a: 0.5 });
      M.txt(ctx, "UN DIAMANT AU DOIGT DE MILLIONS DE FEMMES", M.W / 2, 640, { size: 38, w: 800, ls: 2, al: "center", a: M.p(t, tFem, 0.5) });
      const aj = M.p(t, tJam, 0.5);
      if (aj > 0) {
        M.veil(ctx, aj, { max: 0.9 });
        M.txt(ctx, "FRANCES GERETY", M.W / 2, 440, { size: 40, w: 700, fam: "t", ls: 12, al: "center", col: C.beige, a: aj });
        M.chars(ctx, "NE S'EST JAMAIS MARIÉE.", M.W / 2, 580, t, tJam, { size: 100, w: 900, ls: 4, al: "center", stagger: 0.03 });
      }
    },
  });

  // 7.5 — Illusion n°3 : l'éternité ; double sens : on le garde, on ne le revend pas, jamais ----------------------------------------------
  const tLis = c("Mais lisez bien"), tTroi = c("Troisième illusion"), tEter = c("l'éternité"), tOff = c("Officiellement"), tDeux = c("un deuxième sens"),
    tGarde = c("donc on le garde"), tRev = c("ne le revend pas"), tJamais = c("jamais", { occ: 1 });
  M.sfx("magic_hit", tEter - 0.1, -5);
  M.musicCut(tJamais - 0.3, tJamais + 0.9, { fi: 0.8 });
  M.sfx("stamp_big", tJamais, -5);
  M.shot({
    t0: tLis - 0.3, tin: { type: "black", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.txt(ctx, "A DIAMOND IS FOREVER", M.W / 2, 300, { size: 70, w: 900, ls: 6, al: "center", a: M.p(t, tLis, 0.5) });
      const a1 = M.p(t, tOff, 0.5), a2 = M.p(t, tDeux, 0.5);
      M.card(ctx, 180, 400, 740, 330, a1, { accent: C.beige });
      M.txt(ctx, "SENS OFFICIEL", 230, 470, { size: 24, w: 700, fam: "t", ls: 6, col: C.beige, a: a1 });
      M.icon(ctx, "heart", 300, 590, 90, { col: M.ACCENT, a: a1 });
      M.txt(ctx, "L'AMOUR EST ÉTERNEL", 380, 605, { size: 40, w: 900, a: a1 });
      M.card(ctx, 1000, 400, 740, 330, a2, { accent: M.ACCENT });
      M.txt(ctx, "SENS DISCRET", 1050, 470, { size: 24, w: 700, fam: "t", ls: 6, col: M.ACCENT, a: a2 });
      M.facts(ctx, t, [["lock", "ON LE GARDE", tGarde], ["ban", "ON NE LE REVEND PAS", tRev, true]], 1040, 580, { size: 38, step: 90 });
      M.stampTxt(ctx, t, tJamais, "JAMAIS", M.W / 2, 820, { size: 70, rot: -0.05 });
      M.tally(ctx, t, M.p(t, tEter + 2.5, 0.1) >= 1 ? 3 : 2, { t0: tOff });
      M.illusion(ctx, t, tTroi - 0.1, 3, (tOff - tTroi) + 0.2);
    },
  });
})();
