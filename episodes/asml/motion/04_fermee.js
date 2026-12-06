// PARTIE 04 — PRESQUE FERMÉE : PAS 2500 et Zeiss (1986), ventes en berne, ASM International se retire (1988),
// Philips envisage de fermer ; PAS 5500 (1991) chez IBM, rentabilité, 2e mondiale ; Bourse (1995).
/* global M */
(() => {
  const C = M.C, c = M.cues("04"), S = M.scene["04"];
  const tE = M.enterPart("04");

  /** Frise 1984 → 1995 en bas d'écran, avec la « santé » de l'entreprise (courbe qualitative, sans valeurs). */
  const YX = (y) => 220 + (y - 1984) / 11 * 1480;
  const frise = (ctx, t, year, a = 1) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    M.line(ctx, YX(1984), 800, YX(1995), 800, 1, { col: C.dim, w: 2 });
    for (let y = 1984; y <= 1995; y++) {
      const on = y <= year;
      M.circle(ctx, YX(y), 800, on ? 6 : 4, { fill: on ? C.beige : C.dim });
      if ([1984, 1986, 1988, 1991, 1995].includes(y)) M.txt(ctx, String(y), YX(y), 845, { size: 22, w: 700, fam: "t", al: "center", col: on ? C.beige : C.dim });
    }
    const pts = [[1984, 0.35], [1986, 0.42], [1987, 0.3], [1988, 0.12], [1990, 0.16], [1991, 0.4], [1993, 0.62], [1995, 0.85]];
    ctx.strokeStyle = C.red; ctx.lineWidth = 3; ctx.beginPath();
    let first = true;
    for (let y = 1984; y <= Math.min(year, 1995); y += 0.05) {
      let k = 0; while (k < pts.length - 2 && y > pts[k + 1][0]) k++;
      const [y0, v0] = pts[k], [y1, v1] = pts[k + 1], v = M.lerp(v0, v1, M.e.inOutSine(M.clamp((y - y0) / (y1 - y0))));
      const X = YX(y), Y = 780 - v * 90;
      first ? ctx.moveTo(X, Y) : ctx.lineTo(X, Y); first = false;
    }
    ctx.stroke(); ctx.restore();
  };

  // 4.1 — 1986 : PAS 2500 et partenariat avec Carl Zeiss (gardez ce nom en tête) -------------------------------------------------
  const tPas = c("la PAS 2500"), tZei = c("Carl Zeiss"), tGar = c("gardez ce nom en tête"), tCru = c("crucial");
  M.sfx("impact_soft", tPas + 0.3, -9); M.sfx("ui_click", tZei + 0.2, -10); M.sfx("chime_chain", tCru, -16);
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "1986", 150, 240, { size: 110, w: 900, ls: 6, a: M.p(t, tE, 0.5) });
      M.machine(ctx, 560, 520, 0.6, t, { a: M.p(t, tPas - 0.2, 0.5) });
      M.txt(ctx, "PAS 2500", 560, 680, { size: 44, w: 900, ls: 4, al: "center", a: M.p(t, tPas, 0.5) });
      const az = M.p(t, tZei - 0.2, 0.6, M.e.outBack);
      M.card(ctx, 1080, 330, 680, 300, az, { accent: C.red });
      M.icon(ctx, "search", 1170, 450, 80, { col: C.beige, a: az });
      M.kicker(ctx, "LE PARTENAIRE", 1240, 400, az);
      M.txt(ctx, "CARL ZEISS", 1240, 480, { size: 64, w: 900, ls: 3, a: az });
      M.txt(ctx, "lentilles · Allemagne", 1242, 530, { size: 28, w: 500, fam: "t", col: C.beige, a: az });
      M.txt(ctx, "GARDEZ CE NOM EN TÊTE", 1420, 700, { size: 34, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tGar, 0.5) });
      frise(ctx, t, 1986, M.p(t, tE + 0.3, 0.6));
    },
  });

  // 4.2 — Les ventes ne décollent pas. 1988 : ASM International se retire. Philips envisage de fermer -------------------------------
  const tVen = c("les ventes ne décollent pas"), t88 = c("en 1988"), tEpo = c("jette l'éponge"), tSeul = c("se retrouve seul"), tCher = c("coûte cher"),
    tRec = c("selon plusieurs récits"), tFerm = c("de fermer");
  M.sfx("whoosh_soft", tEpo, -10); M.sfx("alarm_low", tFerm - 0.2, -14); M.sfx("stamp", tFerm + 0.3, -8);
  M.shot({
    t0: tVen - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0f0e0e", glow: "rgba(165,42,42,0.08)" });
      const year = M.lerp(1986, 1988.4, M.p(t, tVen, t88 - tVen + 0.5, M.e.inOutSine));
      M.txt(ctx, "LES VENTES NE DÉCOLLENT PAS", 150, 220, { size: 50, w: 900, ls: 3, a: M.p(t, tVen, 0.5) });
      M.txt(ctx, "face aux géants japonais, les clients sont rares", 152, 275, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tVen + 1.0, 0.5) });
      const a8 = M.p(t, t88 - 0.2, 0.5);
      if (a8 > 0) {
        const fall = M.p(t, tEpo, 1.0, M.e.inCubic);
        ctx.save(); ctx.translate(1240, 470 + fall * 260); ctx.rotate(fall * 0.35); ctx.globalAlpha *= a8 * (1 - fall);
        M.card(ctx, -250, -80, 500, 160, 1); M.txt(ctx, "ASM INTERNATIONAL", 0, 15, { size: 40, w: 900, ls: 2, al: "center" });
        ctx.restore();
        M.txt(ctx, "1988 : SE RETIRE", 1240, 380, { size: 34, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tEpo, 0.4) * (1 - M.p(t, tSeul, 0.4)) });
        const ap = M.p(t, tSeul - 0.2, 0.5);
        M.card(ctx, 430, 400, 560, 200, ap);
        M.txt(ctx, "PHILIPS", 710, 495, { size: 64, w: 900, ls: 6, al: "center", a: ap });
        M.txt(ctx, "seul, avec une filiale qui coûte cher", 710, 550, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tCher, 0.5) });
        M.txt(ctx, "SELON PLUSIEURS RÉCITS, LA DIRECTION ENVISAGE…", 1420, 470, { size: 22, w: 700, fam: "t", ls: 2, al: "center", col: C.beige, a: M.p(t, tRec, 0.5) });
        M.stampTxt(ctx, t, tFerm, "FERMER", 1420, 590, { size: 84 });
      }
      frise(ctx, t, year);
    },
  });

  // 4.3 — Quatre ans après sa naissance… Sauf que Philips tient bon, encore un peu ---------------------------------------------------
  const t4 = c("Quatre ans après"), tArr = c("s'arrêter là"), tBon = c("Philips tient bon");
  M.sfx("heartbeat", t4, -10, { len: 3, fo: 1 });
  M.shot({
    t0: t4 - 0.3, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0b" });
      M.txt(ctx, "1984 → 1988", M.W / 2, 400, { size: 60, w: 300, ls: 8, al: "center", col: C.beige, a: M.p(t, t4, 0.5) });
      M.chars(ctx, "L'HISTOIRE AURAIT PU S'ARRÊTER LÀ", M.W / 2, 530, t, tArr - 0.6, { size: 70, w: 900, ls: 3, al: "center", stagger: 0.025 });
      M.txt(ctx, "… sauf que Philips tient bon, encore un peu.", M.W / 2, 640, { size: 36, w: 500, fam: "t", al: "center", col: C.red, a: M.p(t, tBon, 0.5) });
    },
  });

  // 4.4 — 1991 : la PAS 5500. La première part chez IBM, à Fishkill (New York). Précise, fiable : rentable, 2e mondiale ---------------
  const t91 = c("en 1991"), t55 = c("5500"), tIbm = c("chez IBM"), tFis = c("Fishkill"), tPre = c("Elle est"), tFia = c("elle est fiable"),
    tCom = c("commencent à commander"), tRen = c("enfin rentable"), t2e = c("deuxième place mondiale");
  M.sfx("riser_short", t91 - 0.6, -12); M.sfx("impact_big", t55 + 0.2, -7); M.sfx("ship_horn", tIbm + 0.3, -20);
  M.sfx("cash_register", tRen + 0.3, -11); M.sfx("pop", t2e + 0.2, -10);
  M.shot({
    t0: t91 - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.08)" });
      const a1 = 1 - M.p(t, tIbm - 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "1991", M.W / 2, 290, { size: 80, w: 300, ls: 10, al: "center", col: C.beige, a: M.p(t, t91, 0.5) * a1 });
        M.txt(ctx, "LA MACHINE QUI CHANGE TOUT", M.W / 2, 360, { size: 32, w: 700, fam: "t", ls: 6, al: "center", a: M.p(t, t91 + 0.5, 0.5) * a1 });
        M.machine(ctx, M.W / 2, 640, 0.75, t, { a: M.p(t, t55 - 0.4, 0.5) * a1, beam: M.p(t, t55, 1.5) });
        M.chars(ctx, "PAS 5500", M.W / 2, 860, t, t55, { size: 60, w: 900, ls: 8, al: "center", a: a1 });
      }
      const a2 = M.p(t, tIbm - 0.3, 0.5);
      if (a2 > 0) {
        const cam = M.camPath(t, [[tIbm - 0.3, M.cam(-40, 45, 2200)], [tFis + 0.6, M.cam(-74, 41.6, 22000)]]);
        ctx.save(); ctx.globalAlpha *= a2 * (1 - M.p(t, tCom - 0.3, 0.4));
        M.map(ctx, cam, { hl: { [M.ID.US]: "#22201e" }, land: "#191919" });
        const [x, y] = M.proj(-73.89, 41.53, cam);
        M.pin(ctx, x, y, t, tFis, { label: "FISHKILL · NEW YORK", sub: "la première PAS 5500 part chez IBM", size: 32 });
        ctx.restore();
        const a3 = M.p(t, tCom - 0.2, 0.5);
        if (a3 > 0) {
          M.facts(ctx, t, [["badge-check", "PRÉCISE", tPre], ["check", "FIABLE", tFia], ["shopping-cart", "LES GRANDS FABRICANTS COMMANDENT", tCom], ["trending-up", "ENFIN RENTABLE", tRen, true]], 160, 330, { size: 44, step: 105 });
          [["1", "LES JAPONAIS", 0], ["2", "ASML", 1]].forEach(([n, l, i]) => {
            const a = M.p(t, t2e + i * 0.3, 0.5, M.e.outBack), h = i ? 200 : 300, x = 1240 + i * 260;
            M.rrect(ctx, x, 760 - h * a, 220, h * a, 6, { fill: i ? C.red : "#2b2622" });
            M.txt(ctx, n, x + 110, 760 - h * a + 70, { size: 60, w: 900, al: "center", a });
            M.txt(ctx, l, x + 110, 800, { size: 26, w: 800, ls: 2, al: "center", a });
          });
        }
      }
    },
  });

  // 4.5 — 1995 : Bourse (Amsterdam, New York). Philips vend la moitié, puis le reste ------------------------------------------------
  const t95 = c("En 1995"), tAms = c("Amsterdam"), tNY = c("New York", { after: tAms }), tMoi = c("la moitié de ses actions"), tRes = c("puis le reste");
  M.sfx("stock_bell", t95 + 0.4, -9);
  M.shot({
    t0: t95 - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "1995", 150, 240, { size: 110, w: 900, ls: 6, a: M.p(t, t95, 0.5) });
      M.txt(ctx, "ENTRÉE EN BOURSE", 155, 310, { size: 36, w: 700, fam: "t", ls: 6, col: C.beige, a: M.p(t, t95 + 0.3, 0.5) });
      M.facts(ctx, t, [["landmark", "AMSTERDAM", tAms], ["landmark", "NEW YORK", tNY]], 160, 450, { size: 48, step: 110 });
      const pa = M.p(t, tMoi - 0.2, 0.5);                                        // part de Philips
      if (pa > 0) {
        const share = 1 - 0.5 * M.p(t, tMoi, 0.8) - 0.5 * M.p(t, tRes, 1.2);
        M.circle(ctx, 1380, 500, 220, { fill: "#1b1b1b", stroke: "#3a3a3a", w: 2, a: pa });
        ctx.save(); ctx.globalAlpha *= pa; ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(1380, 500);
        ctx.arc(1380, 500, 220, -Math.PI / 2, -Math.PI / 2 + share * Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.restore();
        M.txt(ctx, "PART DE PHILIPS", 1380, 790, { size: 30, w: 800, ls: 3, al: "center", a: pa });
        M.txt(ctx, share > 0.75 ? "" : share > 0.02 ? "la moitié vendue" : "puis tout le reste", 1380, 835, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: pa });
      }
      frise(ctx, t, 1995, M.p(t, t95, 0.5) * (1 - M.p(t, tMoi - 0.4, 0.3)));
    },
  });

  // 4.6 — Le petit hangar est devenu une vraie entreprise. De deuxième à seule au monde : une méthode très particulière ---------------
  const tHan = c("Le petit hangar"), tDeu = c("de deuxième à"), tSeu = c("seule au monde"), tMet = c("une méthode très particulière");
  M.sfx("riser", tDeu - 0.5, -12, { len: 3, fo: 0.6 }); M.sfx("impact", tMet + 0.4, -8);
  M.shot({
    t0: tHan - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      M.txt(ctx, "LE PETIT HANGAR EST DEVENU UNE VRAIE ENTREPRISE", M.W / 2, 290, { size: 40, w: 700, ls: 3, al: "center", col: C.beige, a: M.p(t, tHan, 0.5) });
      const p = M.p(t, tSeu - 0.2, 0.6, M.e.inOutCubic);
      M.txt(ctx, "2", 760, 600, { size: 280, w: 900, al: "center", col: C.dim, a: M.p(t, tDeu, 0.4) });
      M.txt(ctx, "E", 860, 500, { size: 80, w: 900, col: C.dim, a: M.p(t, tDeu, 0.4) });
      M.curve(ctx, [940, 520], [1100, 520], -0.2, M.p(t, tDeu + 0.5, 0.5), { col: C.beige, w: 4, arrow: true });
      M.txt(ctx, "SEULE", 1170, 560, { size: 130, w: 900, ls: 6, col: C.red, a: p });
      M.txt(ctx, "AU MONDE", 1175, 640, { size: 48, w: 900, ls: 8, a: p });
      M.txt(ctx, "IL VA FALLOIR UNE MÉTHODE TRÈS PARTICULIÈRE", M.W / 2, 800, { size: 38, w: 900, ls: 3, al: "center", a: M.p(t, tMet - 0.2, 0.5) });
    },
  });
})();
