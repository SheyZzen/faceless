// PARTIE 06 — LE PARI IMPOSSIBLE : 193 nm → 13,5 nm (EUV), une lumière absorbée par tout, 1997 consortium,
// 2001 prototype, 29 août 2006 deux machines de démonstration, les retards (plan IA), les concurrents décrochent.
/* global M */
(() => {
  const C = M.C, c = M.cues("06"), S = M.scene["06"];
  const tE = M.enterPart("06");
  const COLD = (ctx, t, a = 0.4) => M.look(ctx, "cold", t, a);

  // 6.1 — 193 nm → 13,5 nm : quatorze fois plus courte. L'ultraviolet extrême (EUV) -----------------------------------------------
  const t193 = c("193 nanomètres"), t14 = c("14 fois plus courte"), t135 = c("13,5 nanomètres"), tEuv = c("l'ultraviolet");
  M.sfx("whoosh_soft", t135 - 0.3, -11); M.sfx("impact", tEuv + 0.4, -8);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0c0d0f" });
      const wave = (y, lam, col, tm, lab, sub) => {
        const p = M.p(t, tm - 0.2, 1.2, M.e.inOutSine);
        ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = col === M.LIGHT ? 14 : 0; ctx.beginPath();
        for (let x = 0; x <= 1500 * p; x += 2) { const yy = y + Math.sin((x / lam) * Math.PI * 2 - t * 3) * 44; x ? ctx.lineTo(210 + x, yy) : ctx.moveTo(210, yy); }
        ctx.stroke(); ctx.restore();
        M.txt(ctx, lab, 210, y - 80, { size: 54, w: 900, ls: 2, a: p, col });
        M.txt(ctx, sub, 210 + M.measure(ctx, lab, { size: 54, w: 900, ls: 2 }) + 30, y - 82, { size: 28, w: 500, fam: "t", col: C.beige, a: p });
      };
      wave(370, 560, C.grey, t193, "193 nm", "la lumière des meilleures machines de l'époque");
      wave(700, 40, M.LIGHT, t135, "13,5 nm", "l'ultraviolet extrême");
      M.txt(ctx, "14 × PLUS COURTE", 1710, 560, { size: 46, w: 900, ls: 2, al: "right", col: C.red, a: M.p(t, t14, 0.5) });
      M.txt(ctx, "EUV", 1710, 860, { size: 90, w: 900, ls: 12, al: "right", col: M.LIGHT, a: M.p(t, tEuv + 0.6, 0.5) });
      COLD(ctx, t, 0.3);
    },
  });

  // 6.2 — Sur le papier parfait, en pratique un cauchemar : absorbée par le verre, l'air, les miroirs ; aucune source ----------------
  const tPap = c("Sur le papier"), tCau = c("un cauchemar"), tAbs = c("absorbée par"), tVer = c("Le verre"), tAir = c("L'air"), tMir = c("même par les miroirs"),
    tSrc = c("aucune source");
  M.sfx("stamp", tCau + 0.2, -8);
  [tVer, tAir, tMir, tSrc].forEach((x) => M.sfx("glitch", x + 0.5, -15));
  M.shot({
    t0: tPap - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0c0d0f", grid: true });
      const a1 = 1 - M.p(t, tAbs - 0.3, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "SUR LE PAPIER", 560, 430, { size: 40, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tPap, 0.4) * a1 });
        M.txt(ctx, "PARFAIT", 560, 540, { size: 100, w: 900, ls: 6, al: "center", a: M.p(t, tPap + 0.5, 0.4) * a1 });
        M.txt(ctx, "EN PRATIQUE", 1360, 430, { size: 40, w: 600, fam: "t", ls: 6, al: "center", col: C.beige, a: M.p(t, tCau - 0.8, 0.4) * a1 });
        M.stampTxt(ctx, t, tCau, "CAUCHEMAR", 1360, 520, { size: 84, a: a1 });
      }
      const a2 = M.p(t, tAbs - 0.2, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "UNE LUMIÈRE ABSORBÉE PAR À PEU PRÈS TOUT", 150, 220, { size: 46, w: 900, ls: 2, a: a2 });
        const rows = [["glass-water", "LE VERRE", "→ pas de lentilles", tVer], ["cloud", "L'AIR", "→ toute la machine sous vide", tAir],
          ["image", "LES MIROIRS ORDINAIRES", "→ il faut des miroirs spéciaux", tMir], ["lightbulb", "AUCUNE SOURCE ASSEZ PUISSANTE", "→ il faut l'inventer", tSrc]];
        rows.forEach(([ic, l, s, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), y = 360 + i * 125;
          M.circle(ctx, 210, y - 14, 44, { fill: "#1b1b1b", stroke: C.red, w: 2, a });
          M.icon(ctx, ic, 210, y - 14, 46, { col: C.white, a });
          M.line(ctx, 178, y - 46, 242, y + 18, M.p(t, tm + 0.4, 0.25), { col: C.red, w: 4 });
          M.txt(ctx, l, 290, y, { size: 44, w: 900, ls: 2, a });
          M.txt(ctx, s, 300 + M.measure(ctx, l, { size: 44, w: 900, ls: 2 }) + 20, y - 2, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tm + 0.6, 0.4) });
        });
      }
      COLD(ctx, t, 0.3);
    },
  });

  // 6.3 — Autrement dit : inventer une lumière, la guider sans lentille, dans le vide, avec une précision jamais atteinte -------------
  const tAut = c("Autrement dit"), tInv = c("inventer une lumière"), tGui = c("la guider sans lentille"), tVid = c("dans le vide", { after: tGui }), tPre = c("une précision jamais atteinte");
  [tInv, tGui, tVid, tPre].forEach((x) => M.sfx("pop", x, -11));
  M.shot({
    t0: tAut - 0.3, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0d", glow: "rgba(217,201,242,0.06)" });
      M.txt(ctx, "AUTREMENT DIT, IL FAUT…", 160, 280, { size: 36, w: 600, fam: "t", ls: 6, col: C.beige, a: M.p(t, tAut, 0.5) });
      M.facts(ctx, t, [["sparkles", "INVENTER UNE LUMIÈRE QUE PERSONNE NE SAIT FABRIQUER", tInv, true], ["move-right", "LA GUIDER SANS LENTILLE", tGui],
        ["circle-help", "DANS LE VIDE", tVid], ["ruler", "AVEC UNE PRÉCISION JAMAIS ATTEINTE", tPre]], 160, 420, { size: 44, step: 115 });
      COLD(ctx, t, 0.25);
    },
  });

  // 6.4 — 1997 : consortium Intel, AMD, Motorola + labos ; ASML lance son programme ; 2001 prototype ; 29 août 2006 : 2 machines ----------
  const t97 = c("En 1997"), tCons = c("montent un consortium"), tLabo = c("laboratoires nationaux"), tPart = c("ASML fait partie"), tProg = c("son propre programme"),
    t01 = c("En 2001"), t06 = c("Le 29 août 2006"), tBel = c("en Belgique"), tLen = c("Mais elles sont lentes");
  M.sfx("typewriter", t97 + 0.4, -15, { len: 1 }); M.sfx("ui_click", tProg, -10); M.sfx("pop", t01, -10); M.sfx("truck", t06 + 0.8, -16, { len: 2, fo: 0.8 });
  const YX = (y) => 220 + (y - 1997) / 9.6 * 1480;
  M.shot({
    t0: t97 - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0c0d0f", grid: true });
      const yr = M.lerp(1997, 2006.7, M.p(t, t97, t06 + 1 - t97, M.e.inOutSine));
      M.line(ctx, YX(1997), 640, YX(2006.7), 640, M.p(t, t97, 0.8), { col: C.dim, w: 2 });
      M.line(ctx, YX(1997), 640, YX(yr), 640, 1, { col: M.LIGHT, w: 4 });
      const ev = (y, lab, sub, tm, up) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack), x = YX(y), yy = up ? 470 : 790;
        M.circle(ctx, x, 640, 10 * a, { fill: M.LIGHT });
        M.line(ctx, x, 640, x, up ? 520 : 740, a, { col: C.beige, w: 1.5 });
        M.txt(ctx, lab, x, yy, { size: 40, w: 900, ls: 2, al: "center", a });
        M.txt(ctx, sub, x, yy + 40, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tm + 0.3, 0.5) });
      };
      ev(1997, "1997", "consortium EUV aux États-Unis", t97, true);
      ev(1997.9, "", "", tProg, false);
      M.txt(ctx, "ASML LANCE SON PROGRAMME EUV", YX(1997) + 10, 790, { size: 30, w: 900, ls: 2, col: C.red, a: M.p(t, tProg, 0.5) });
      ev(2001, "2001", "une petite équipe, un prototype", t01, true);
      ev(2006.66, "29 AOÛT 2006", "", t06, true);
      M.txt(ctx, "2 MACHINES DE DÉMONSTRATION", YX(2006.66), 550, { size: 22, w: 700, fam: "t", ls: 2, al: "right", col: C.beige, a: M.p(t, t06 + 0.6, 0.5) });
      M.txt(ctx, "→ Belgique · État de New York", YX(2006.66), 790, { size: 28, w: 600, fam: "t", al: "right", col: C.beige, a: M.p(t, tBel, 0.5) });
      const ac = M.p(t, tCons - 0.1, 0.5) * (1 - M.p(t, t01 - 0.3, 0.4));
      ["INTEL", "AMD", "MOTOROLA"].forEach((l, i) => {
        M.rrect(ctx, 200 + i * 230, 230, 210, 64, 6, { fill: "#1b1b1b", stroke: "#4a4844", w: 1.5, a: ac });
        M.txt(ctx, l, 305 + i * 230, 272, { size: 28, w: 900, ls: 2, al: "center", a: ac });
      });
      M.txt(ctx, "+ des laboratoires nationaux américains", 200, 340, { size: 26, w: 500, fam: "t", col: C.beige, a: ac * M.p(t, tLabo, 0.5) });
      M.txt(ctx, "ASML parmi les participants", 200, 380, { size: 26, w: 700, fam: "t", col: C.red, a: ac * M.p(t, tPart, 0.5) });
      const al = M.p(t, tLen - 0.1, 0.5);
      M.txt(ctx, "LENTES · FRAGILES · TRÈS LOIN D'UNE USINE", 1700, 260, { size: 38, w: 900, ls: 2, al: "right", col: C.grey, a: al });
      M.source(ctx, "Sources : Intel 1997 ; ASML 2006 et « Making EUV: from lab to fab »", M.p(t, t97, 0.5));
      COLD(ctx, t, 0.3);
    },
  });

  // 6.5 — Plan IA : les années passent, les retards s'accumulent, « ça ne marchera jamais » ---------------------------------------
  const tAnn = c("Les années passent"), tRet = c("les retards s'accumulent"), tJam = c("ça ne marchera jamais");
  M.sfx("cleanroom_air", tAnn - 0.3, -14, { len: 6, fo: 1.5 }); M.sfx("machine_hum", tAnn, -16, { len: 5, fo: 1.5 });
  M.shot({
    t0: tAnn - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "salle_blanche", s.lt, { dark: 0.3, vitesse: 0.8 });
      M.txt(ctx, "LES ANNÉES PASSENT…", 150, 700, { size: 56, w: 900, ls: 3, a: M.p(t, tAnn, 0.5), shadow: 20 });
      M.txt(ctx, "LES RETARDS S'ACCUMULENT", 150, 770, { size: 40, w: 800, ls: 3, col: C.beige, a: M.p(t, tRet, 0.5), shadow: 16 });
      M.txt(ctx, "« ÇA NE MARCHERA JAMAIS »", M.W - 150, 230, { size: 44, w: 900, ls: 2, al: "right", col: C.red, a: M.p(t, tJam - 0.2, 0.5), shadow: 16 });
    },
  });

  // 6.6 — Un par un, les concurrents décrochent. ASML continue, seule. On entre dans la machine --------------------------------------
  const tUn = c("Et un par un"), tDec = c("finissent par décrocher"), tCont = c("ASML continue"), tSeu = c("seule", { after: tCont }), tDur = c("pourquoi c'est aussi dur"), tEnt = c("on entre dans la machine");
  M.sfx("whoosh_soft", tDec, -12); M.sfx("impact", tSeu + 0.2, -8);
  M.shot({
    t0: tUn - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0d" });
      const lanes = [["CONCURRENT A", tDec - 0.2], ["CONCURRENT B", tDec + 0.5], ["CONCURRENT C", tDec + 1.1], ["ASML", 1e9]];
      lanes.forEach(([l, stop], i) => {
        const y = 300 + i * 140, asml = l === "ASML";
        const run = M.clamp((Math.min(t, stop) - (tUn - 0.3)) / 7);
        const x = 380 + run * 1200;
        const fade = asml ? 1 : 1 - 0.75 * M.p(t, stop, 0.6);
        M.line(ctx, 380, y, 1700, y, 1, { col: C.line, w: 2 });
        M.txt(ctx, l, 340, y + 10, { size: 26, w: 800, ls: 2, al: "right", col: asml ? C.red : C.grey, a: fade });
        M.circle(ctx, x, y, asml ? 18 : 14, { fill: asml ? C.red : C.grey, a: fade });
        if (!asml && t > stop) M.icon(ctx, "x", x + 40, y, 30, { col: C.grey, a: M.p(t, stop, 0.3) * 0.8 });
      });
      M.txt(ctx, "SEULE.", 1720, 790, { size: 90, w: 900, ls: 6, al: "right", col: C.red, a: M.p(t, tSeu, 0.4) });
      const ae = M.p(t, tEnt - 0.4, 0.6);
      M.veil(ctx, ae, { max: 0.95 });
      M.txt(ctx, "ON ENTRE DANS LA MACHINE", M.W / 2, 560, { size: 70, w: 900, ls: 6, al: "center", a: ae });
      COLD(ctx, t, 0.3);
    },
  });
})();
