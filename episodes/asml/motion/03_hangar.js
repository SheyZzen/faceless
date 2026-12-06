// PARTIE 03 — LE HANGAR QUI PRENAIT L'EAU : Philips et sa machine, ASM International, 1er avril 1984,
// une trentaine de salariés dans une baraque qui fuit (plan IA), 1985 : Veldhoven.
/* global M */
(() => {
  const C = M.C, c = M.cues("03"), S = M.scene["03"];
  const tE = M.enterPart("03");
  const VINT = (ctx, t, a = 0.35) => M.look(ctx, "vintage", t, a);

  // 3.1 — Philips, géant des ampoules, radios, téléviseurs, a un problème : une machine dont il ne sait que faire ---------------
  const tGea = c("le géant néerlandais"), tAmp = c("des ampoules"), tRad = c("radios"), tTel = c("des téléviseurs"), tPb = c("a un problème"),
    tLab = c("Dans ses laboratoires"), tPro = c("Elle est prometteuse"), tQuoi = c("ne sait pas trop quoi");
  M.sfx("pop", tAmp, -11); M.sfx("pop", tRad, -11); M.sfx("pop", tTel, -11);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#100f0d" });
      M.txt(ctx, "DÉBUT DES ANNÉES 80 · PAYS-BAS", 150, 200, { size: 28, w: 600, fam: "t", ls: 6, col: C.beige, a: M.p(t, tE, 0.5) });
      const a1 = 1 - M.p(t, tLab - 0.3, 0.4);
      M.txt(ctx, "PHILIPS", 150, 330, { size: 110, w: 900, ls: 10, a: M.p(t, tE + 0.2, 0.6) * a1 });
      M.txt(ctx, "le géant néerlandais", 155, 390, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tGea, 0.5) * a1 });
      ctx.save(); ctx.globalAlpha *= a1;
      M.facts(ctx, t, [["lightbulb", "AMPOULES", tAmp], ["radio", "RADIOS", tRad], ["monitor", "TÉLÉVISEURS", tTel]], 160, 500, { size: 44, step: 100 });
      ctx.restore();
      M.stampTxt(ctx, t, tPb, "UN PROBLÈME", 1350, 520, { size: 60, a: a1 });
      const a2 = M.p(t, tLab - 0.2, 0.5);
      if (a2 > 0) {
        M.machine(ctx, 760, 560, 0.8, t, { a: a2, beam: M.p(t, tLab + 0.4, 1.5) });
        M.txt(ctx, "UNE MACHINE DE LITHOGRAPHIE", 760, 330, { size: 40, w: 900, ls: 3, al: "center", a: a2 });
        M.txt(ctx, "PROMETTEUSE…", 1460, 470, { size: 44, w: 900, ls: 3, a: M.p(t, tPro, 0.5) });
        M.txt(ctx, "… MAIS QU'EN FAIRE ?", 1460, 540, { size: 44, w: 900, ls: 3, col: C.red, a: M.p(t, tQuoi, 0.5) });
      }
      VINT(ctx, t);
    },
  });

  // 3.2 — Le marché tenu par les Japonais (Nikon, Canon) et quelques Américains --------------------------------------------------
  const tMar = c("Le marché"), tJap = c("par les Japonais"), tNik = c("Nikon et Canon", { after: tJap }), tAm = c("quelques Américains");
  M.sfx("whoosh_soft", tMar - 0.3, -12); M.sfx("impact_soft", tNik + 0.3, -9);
  M.shot({
    t0: tMar - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#100f0d", grid: true });
      M.head(ctx, t, tMar, "LE MARCHÉ DE LA LITHOGRAPHIE", "au début des années 80", { y: 210 });
      const blk = (x, y, w, h, lab, sub, tm, col) => {
        const p = M.p(t, tm, 0.6, M.e.outBack);
        M.rrect(ctx, x, y + h * (1 - p), w, h * p, 8, { fill: col, stroke: "#4a4844", w: 1.5 });
        M.txt(ctx, lab, x + w / 2, y + h / 2 + 6, { size: 52, w: 900, ls: 4, al: "center", a: M.p(t, tm + 0.2, 0.4) });
        if (sub) M.txt(ctx, sub, x + w / 2, y + h / 2 + 56, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tm + 0.3, 0.4) });
      };
      blk(160, 330, 700, 480, "NIKON", "Japon", tNik, "#2b2622");
      blk(890, 380, 560, 430, "CANON", "Japon", tNik + 0.4, "#26221f");
      blk(1480, 560, 280, 250, "USA", "quelques Américains", tAm, "#1e1e1e");
      M.txt(ctx, "LES JAPONAIS DOMINENT", 160, 870, { size: 30, w: 800, ls: 3, col: C.red, a: M.p(t, tJap, 0.5) });
      VINT(ctx, t);
    },
  });

  // 3.3 — Philips + ASM International → 1er avril 1984 : ASM Lithography. Oui, le 1er avril… ----------------------------------
  const tPart = c("cherche un partenaire"), tAsm = c("chez ASM International"), t84 = c("le 1er avril 1984"), tCoe = c("une coentreprise"),
    tLit = c("ASM Lithography"), tOui = c("Oui, le 1er avril"), tBla = c("croire à une blague");
  M.sfx("whoosh_soft", tAsm - 0.2, -11); M.sfx("impact", tCoe + 0.3, -8); M.sfx("stamp", t84 + 0.6, -10);
  M.shot({
    t0: tPart - 0.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#100f0d" });
      const m = M.p(t, tCoe - 0.2, 0.8, M.e.inOutCubic);                      // les deux cartes se rejoignent
      const card = (x, lab, sub, tm) => {
        const a = M.p(t, tm, 0.5, M.e.outBack) * (1 - M.p(t, tLit, 0.4));
        M.card(ctx, x - 270, 300, 540, 200, a, { accent: C.red });
        M.txt(ctx, lab, x, 400, { size: 54, w: 900, ls: 3, al: "center", a });
        M.txt(ctx, sub, x, 450, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a });
      };
      card(M.lerp(560, 760, m), "PHILIPS", "la machine", tPart);
      card(M.lerp(1360, 1160, m), "ASM INTERNATIONAL", "matériel pour semi-conducteurs", tAsm);
      const al = M.p(t, tLit - 0.1, 0.6, M.e.outBack);
      if (al > 0) {
        M.glow(ctx, M.W / 2, 400, 420, "rgba(165,42,42,.25)", al);
        M.chars(ctx, "ASM LITHOGRAPHY", M.W / 2, 430, t, tLit, { size: 100, w: 900, ls: 6, al: "center", stagger: 0.03 });
        M.txt(ctx, "coentreprise Philips + ASM International", M.W / 2, 495, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a: al });
      }
      const ad = M.p(t, t84, 0.6);
      M.txt(ctx, "1ER AVRIL 1984", M.W / 2, 700, { size: 90, w: 900, ls: 8, al: "center", col: M.p(t, tOui, 0.3) > 0.5 ? C.red : C.white, a: ad });
      M.txt(ctx, "… on aurait pu croire à une blague", M.W / 2, 780, { size: 34, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tBla - 0.2, 0.5) });
      VINT(ctx, t);
    },
  });

  // 3.4 — Une trentaine de salariés, une baraque provisoire à côté de Philips, à Eindhoven -----------------------------------------
  const tTre = c("une trentaine de salariés"), tBar = c("une baraque provisoire"), tEin = c("À Eindhoven");
  M.sfx("tick_roll", tTre, -14, { len: 1 });
  M.shot({
    t0: tTre - 0.6, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#100f0d" });
      const ap = M.p(t, tTre - 0.2, 0.5);                                     // une trentaine de silhouettes
      for (let i = 0; i < 31; i++) {
        const x = 200 + (i % 11) * 62, y = 360 + Math.floor(i / 11) * 120, a = M.p(t, tTre + i * 0.03, 0.3) * ap;
        M.icon(ctx, "user-round", x, y, 54, { col: C.beige, a });
      }
      M.txt(ctx, "UNE TRENTAINE", 200, 760, { size: 70, w: 900, ls: 3, a: ap });
      M.txt(ctx, "de salariés", 202, 815, { size: 32, w: 500, fam: "t", col: C.beige, a: ap });
      const ab = M.p(t, tBar - 0.1, 0.6, M.e.outBack);                       // la baraque à côté du grand bâtiment
      ctx.save(); ctx.globalAlpha *= ab;
      M.rrect(ctx, 1180, 260, 520, 470, 4, { fill: "#1e1d1b", stroke: "#4a4844", w: 2 });
      for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) M.rrect(ctx, 1210 + i * 125, 290 + j * 82, 90, 50, 2, { fill: "#2c2a26" });
      M.txt(ctx, "BÂTIMENT PHILIPS", 1440, 245, { size: 22, w: 700, fam: "t", ls: 3, al: "center", col: C.grey });
      M.rrect(ctx, 1000, 600, 170, 130, 3, { fill: "#2a2520", stroke: C.beige, w: 2 });
      ctx.beginPath(); ctx.moveTo(990, 604); ctx.lineTo(1085, 560); ctx.lineTo(1180, 604); ctx.strokeStyle = C.beige; ctx.lineWidth = 2; ctx.stroke();
      M.rrect(ctx, 1030, 640, 40, 50, 2, { fill: "#141414" });
      ctx.restore();
      M.line(ctx, 1085, 540, 1085, 470, M.p(t, tBar + 0.4, 0.4), { col: C.red, w: 2 });
      M.txt(ctx, "UNE BARAQUE PROVISOIRE", 1085, 455, { size: 28, w: 900, ls: 2, al: "center", col: C.red, a: M.p(t, tBar + 0.5, 0.4) });
      M.txt(ctx, "EINDHOVEN", 1440, 800, { size: 40, w: 900, ls: 8, al: "center", a: M.p(t, tEin, 0.5) });
      VINT(ctx, t);
    },
  });

  // 3.5 — Plan IA : et le toit fuit. C'est ASML elle-même qui le raconte -----------------------------------------------------------
  const tFuit = c("Et le toit fuit"), tLeg = c("ce n'est pas une légende"), tElle = c("ASML elle-même");
  M.sfx("drip", tFuit - 0.4, -8, { len: 5.5, fo: 1.2 });
  M.shot({
    t0: tFuit - 0.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "hangar", s.lt, { dark: 0.2 });
      M.txt(ctx, "ET LE TOIT FUIT.", 150, 760, { size: 76, w: 900, ls: 4, a: M.p(t, tFuit, 0.5), shadow: 24 });
      M.txt(ctx, "ce n'est pas une légende : c'est ASML elle-même qui le raconte", 152, 815, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tLeg, 0.5), shadow: 14 });
      M.source(ctx, "Source : ASML, histoire de l'entreprise", M.p(t, tElle, 0.5));
      VINT(ctx, t, 0.2);
    },
  });

  // 3.6 — Une poignée d'ingénieurs face à Nikon et Canon : un garage de quartier contre Toyota --------------------------------------
  const tImag = c("imaginez la scène"), tFace = c("face à Nikon et Canon"), tGar = c("un garage de quartier"), tToy = c("concurrencer Toyota");
  M.sfx("impact", tToy + 0.5, -9);
  M.shot({
    t0: tImag - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#100f0d", grid: true });
      const a1 = 1 - M.p(t, tGar - 0.3, 0.4);
      if (a1 > 0) {
        M.rrect(ctx, 260, 560, 200, 150, 4, { fill: "#2a2520", stroke: C.beige, w: 2, a: M.p(t, tImag, 0.5) * a1 });
        M.txt(ctx, "ASML", 360, 650, { size: 40, w: 900, ls: 4, al: "center", a: a1 });
        [["NIKON", 760, 420], ["CANON", 1300, 360]].forEach(([l, x, h], i) => {
          const p = M.p(t, tFace + i * 0.3, 0.7, M.e.outBack);
          M.rrect(ctx, x, 710 - h * p, 440, h * p, 6, { fill: "#2b2622", stroke: "#4a4844", w: 1.5, a: a1 });
          M.txt(ctx, l, x + 220, 710 - h * p + 80, { size: 60, w: 900, ls: 6, al: "center", a: p * a1 });
        });
        M.txt(ctx, "UNE POIGNÉE D'INGÉNIEURS, DANS UN PRÉFABRIQUÉ", 160, 220, { size: 40, w: 900, ls: 2, a: M.p(t, tImag + 0.5, 0.5) * a1 });
      }
      const a2 = M.p(t, tGar - 0.2, 0.5);
      if (a2 > 0) {
        M.icon(ctx, "house", 560, 480, 220, { col: C.beige, a: a2 });
        M.txt(ctx, "UN GARAGE DE QUARTIER", 560, 680, { size: 40, w: 900, ls: 2, al: "center", a: a2 });
        M.txt(ctx, "CONTRE", M.W / 2, 500, { size: 34, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: M.p(t, tToy - 0.4, 0.4) });
        M.icon(ctx, "factory", 1360, 480, 260, { col: C.white, a: M.p(t, tToy, 0.4) });
        M.txt(ctx, "TOYOTA", 1360, 680, { size: 60, w: 900, ls: 8, al: "center", col: C.red, a: M.p(t, tToy, 0.4) });
      }
      VINT(ctx, t);
    },
  });

  // 3.7 — 1985 : une centaine, déménagement à Veldhoven. Jamais repartis… mais frôler la fermeture -----------------------------------
  const t85 = c("en 1985"), tCen = c("une centaine"), tVeld = c("à Veldhoven"), tJam = c("jamais repartis"), tFer = c("frôler");
  M.sfx("whoosh_fast", tVeld - 0.4, -11); M.sfx("heartbeat", tFer - 0.6, -9); M.sfx("impact_big", c("la fermeture") + 0.2, -7);
  M.shot({
    t0: c("Un an plus tard") - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      const cam = M.camPath(t, [[t85, M.cam(5.43, 51.43, 160000)], [tVeld + 1.2, M.cam(5.43, 51.43, 260000)]]);
      M.bg(ctx, t, { base: "#100f0d" });
      M.map(ctx, cam, { hl: { "528": "#1f1c19" }, land: "#1a1a1a" });
      const E = M.proj(5.4697, 51.4416, cam), V = M.proj(5.4050, 51.4183, cam);
      M.pin(ctx, ...E, t, t85, { label: "EINDHOVEN", sub: "la baraque, 1984", size: 30, col: C.grey });
      M.route(ctx, cam, [5.4697, 51.4416], [5.4050, 51.4183], M.p(t, tVeld - 0.4, 1.0), { col: C.red, w: 4, arrow: true, bend: 0.3 });
      M.pin(ctx, ...V, t, tVeld + 0.5, { label: "VELDHOVEN", sub: "depuis 1985", size: 36, dx: -24, al: "right" });
      M.txt(ctx, "1985", 150, 260, { size: 100, w: 900, ls: 6, a: M.p(t, t85, 0.5) });
      M.counter(ctx, 30, 100, M.p(t, tCen, 1.0), 150, 360, { size: 60, w: 900, suf: " SALARIÉS", a: M.p(t, tCen - 0.1, 0.4) });
      M.txt(ctx, "ils n'en sont jamais repartis", 152, 420, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tJam, 0.5) });
      const af = M.p(t, tFer - 0.2, 0.5);
      M.veil(ctx, af, { max: 0.9 });
      M.txt(ctx, "MAIS D'ABORD…", M.W / 2, 450, { size: 36, w: 300, ls: 8, al: "center", col: C.beige, a: af });
      M.chars(ctx, "FRÔLER LA FERMETURE", M.W / 2, 580, t, tFer + 0.1, { size: 96, w: 900, ls: 6, al: "center", stagger: 0.035, col: C.red });
      VINT(ctx, t, 0.25);
    },
  });
})();
