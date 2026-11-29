// PARTIE 05 — L'ASCENSION : expansion, fast fashion, Inditex, magasins-publicité, Bourse, fortune, chiffres.
/* global M */
(() => {
  const C = M.C, c = M.cues("05"), S = M.scene["05"];
  M.music("ascension", S.start - 0.6, M.scene["06"].start + 0.3, -2, 1.2, 2.5);

  // 5.1 — La conquête du monde ------------------------------------------------------------------------------
  const tConq = c("conquête du monde");
  const cities = [["paris", "PARIS"], ["londres", "LONDRES"], ["newyork", "NEW YORK"], ["milan", "MILAN"], ["mexico", "MEXICO"], ["dubai", "DUBAÏ"],
    ["moscou", "MOSCOU"], ["shanghai", "SHANGHAI"], ["tokyo", "TOKYO"], ["seoul", "SÉOUL"], ["sydney", "SYDNEY"], ["saopaulo", "SÃO PAULO"]];
  M.sfx("whoosh_soft", S.start - 0.3, -9);
  cities.forEach((_, i) => { if (i % 3 === 0) M.sfx("pop", tConq + 0.2 + i * 0.22, -12); });
  M.shot({
    t0: S.start - 0.05, tin: { type: "zoom", dur: 0.9 },
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(-6, 41, 9000)], [tConq + 0.2, M.cam(0, 30, 2200)], [s.t1, M.cam(10, 28, 2050)]]);
      M.graticule(ctx, cam);
      M.map(ctx, cam, { hl: { [M.ID.ES]: "#5a2222" } });
      cities.forEach(([k, lab], i) => {
        const tm = tConq + 0.2 + i * 0.22;
        M.route(ctx, cam, M.CITY.corogne, M.CITY[k], M.p(t, tm, 0.9), { col: C.red, w: 1.8, bend: 0.16, a: 0.75 });
        const [x, y] = M.proj(...M.CITY[k], cam);
        M.pin(ctx, x, y, t, tm + 0.8, { r: 5, col: C.beige, label: lab, size: 18, dx: 12 });
      });
      const [x, y] = M.proj(...M.CITY.corogne, cam);
      M.glow(ctx, x, y, 160);
      M.pin(ctx, x, y, t, s.t0 + 0.2, { r: 8 });
      M.chapter(ctx, t, S.start + 0.2, 4, "L'ascension");
      M.chars(ctx, "À LA CONQUÊTE DU MONDE", M.W / 2, 820, t, tConq - 0.2, { size: 52, w: 900, ls: 8, al: "center", stagger: 0.025, a: 1 });
    },
  });

  // 5.2 — « fast fashion » ----------------------------------------------------------------------------------------
  const tPr = c("la presse américaine"), tFF = c("fast fashion"), tMR = c("la mode rapide");
  M.sfx("typewriter", tFF - 0.1, -8);
  M.sfx("impact", tFF + 0.5, -7);
  M.shot({
    t0: tPr - 0.4, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.dust(ctx, t, { n: 40, a: 0.15 });
      M.kicker(ctx, "DÉBUT DES ANNÉES 1990 · PRESSE AMÉRICAINE", 420, 330, M.p(t, tPr, 0.6));
      M.txt(ctx, "UN NOUVEAU MOT", 420, 390, { size: 28, w: 600, fam: "t", ls: 5, col: C.grey, a: M.p(t, c("un nouveau mot"), 0.6) });
      const n = Math.floor(M.clamp((t - tFF + 0.1) / 0.07) * 1) ;
      const full = "fast fashion";
      const k = Math.max(0, Math.min(full.length, Math.floor((t - tFF + 0.1) / 0.06)));
      M.txt(ctx, full.slice(0, k), 410, 570, { size: 170, w: 900, ls: -2, col: C.white });
      if (k < full.length && k > 0 && Math.floor(t * 3) % 2 === 0) {
        const w = M.measure(ctx, full.slice(0, k), { size: 170, w: 900, ls: -2 });
        ctx.fillStyle = C.red; ctx.fillRect(420 + w, 450, 10, 140);
      }
      void n;
      M.txt(ctx, "(n. f.)", 1490, 570, { size: 34, w: 400, fam: "t", col: C.grey, a: M.p(t, tFF + 0.9, 0.5) });
      M.line(ctx, 420, 620, 1500, 620, M.p(t, tFF + 0.6, 0.8, M.e.outExpo), { col: C.anth, w: 2 });
      M.txt(ctx, "— la mode rapide", 420, 700, { size: 56, w: 300, col: C.beige, a: M.p(t, tMR - 0.1, 0.6) });
    },
  });

  // 5.3 — Le groupe Inditex --------------------------------------------------------------------------------------------
  const tInd = c("un groupe, Inditex", { end: true }) - 0.4;
  const brands = [["PULL & BEAR", c("Pull & Bear")], ["BERSHKA", c("Bershka")], ["STRADIVARIUS", c("Stradivarius")]];
  M.sfx("impact_soft", tInd + 0.1, -6);
  brands.forEach((b) => M.sfx("pop", b[1], -8));
  M.shot({
    t0: c("Autour de Zara") - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const ai = M.p(t, tInd, 0.6, M.e.outBack);
      M.rrect(ctx, M.W / 2 - 230, 190, 460, 120, 8, { fill: "#1d1d1d", stroke: C.beige, w: 2, a: ai });
      M.txt(ctx, "INDITEX", M.W / 2, 272, { size: 66, w: 900, ls: 12, al: "center", a: ai });
      M.txt(ctx, "LE GROUPE", M.W / 2, 170, { size: 22, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: ai });
      const all = [["ZARA", c("Autour de Zara")], ...brands];
      all.forEach(([b, tm], i) => {
        const x = 330 + i * 420, y = 560, a = M.p(t, tm - 0.1, 0.55, M.e.outBack);
        M.curve(ctx, [M.W / 2, 310], [x, y - 70], 0, M.p(t, Math.max(tm - 0.4, tInd), 0.6), { col: i === 0 ? C.red : C.anth, w: 2.5 });
        M.rrect(ctx, x - 185, y - 70, 370, 140, 8, { fill: i === 0 ? "#2a1515" : "#191919", stroke: i === 0 ? C.red : C.grey, w: 2, a });
        M.txt(ctx, b, x, y + 15, { size: b.length > 8 ? 36 : 50, w: 900, ls: 4, al: "center", a });
      });
      M.txt(ctx, "… ET D'AUTRES ENSEIGNES", M.W / 2, 760, { size: 26, w: 600, fam: "t", ls: 6, al: "center", col: C.grey, a: M.p(t, c("d'autres enseignes"), 0.6) });
    },
  });

  // 5.4 — Publicité : des fortunes vs presque pas -----------------------------------------------------------------------
  const tPub = c("Et pendant que"), tPeu = c("n'en fait presque pas");
  M.sfx("whoosh_fast", tPub - 0.35, -9);
  M.sfx("boxes", c("des fortunes") + 0.1, -14);
  M.shot({
    t0: tPub - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const aL = M.p(t, tPub, 0.6);
      M.txt(ctx, "CONCURRENTS", 520, 210, { size: 32, w: 800, ls: 6, al: "center", col: C.grey, a: aL });
      const ics = ["megaphone", "monitor", "newspaper", "smartphone"];
      const n = Math.floor(M.p(t, c("des fortunes") - 0.2, 1.4) * 24);
      for (let i = 0; i < n; i++) {
        const r = Math.floor(i / 6), k = i % 6;
        M.icon(ctx, ics[(i * 7) % 4], 300 + k * 88, 320 + r * 100, 64, { col: C.beige, a: aL });
      }
      M.txt(ctx, "des fortunes en publicité", 520, 760, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, c("en publicité"), 0.5) });
      M.line(ctx, M.W / 2, 220, M.W / 2, 800, M.p(t, tPub, 0.8), { col: C.anth, w: 2 });
      const aR = M.p(t, c("Zara, elle") - 0.2, 0.6);
      M.txt(ctx, "ZARA", 1400, 210, { size: 32, w: 900, ls: 8, al: "center", col: C.red, a: aR });
      M.icon(ctx, "megaphone", 1400, 470, 120, { col: C.dim, a: aR * 0.8 });
      M.txt(ctx, "PRESQUE PAS", 1400, 690, { size: 66, w: 900, ls: 3, al: "center", a: M.p(t, tPeu + 0.2, 0.5) });
    },
  });

  // 5.5 — Sa publicité, ce sont ses magasins (avenue) ----------------------------------------------------------------------
  const tMag = c("Sa publicité"), tAv = c("les plus belles avenues"), tVit = c("vitrines qui changent"), tEmp = c("L'emplacement");
  M.sfx("crowd", tMag - 0.3, -14, { len: tEmp - tMag + 2.4, fo: 1 });
  M.sfx("impact_soft", tEmp + 0.3, -7);
  const pal = ["#A52A2A", "#C8B99D", "#F2F0EA", "#8C8981", "#6b2f2a", "#e2d6c0"];
  M.shot({
    t0: tMag - 0.25, tin: { type: "zoom", dur: 0.8 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { base: "#0d0d0e" });
      const VX = 960, VY = 500, z = 1 + 0.07 * M.p(t, s.t0, s.dur, M.e.lin);
      ctx.save(); ctx.translate(VX, VY); ctx.scale(z, z); ctx.translate(-VX, -VY);
      // chaussée
      ctx.fillStyle = "#121213"; ctx.beginPath(); ctx.moveTo(VX - 20, VY); ctx.lineTo(VX + 20, VY); ctx.lineTo(1500, 1080); ctx.lineTo(420, 1080); ctx.fill();
      for (let i = 0; i < 9; i++) {
        const u = ((i / 9) + (t - s.t0) * 0.12) % 1, k = u ** 2.2;
        const y = VY + k * 600, w = 3 + 14 * k;
        ctx.fillStyle = "rgba(200,185,157,.25)"; ctx.fillRect(VX - w / 2, y, w, 6 + 40 * k);
      }
      // façades de part et d'autre (vitrines à intervalles réguliers)
      [-1, 1].forEach((side) => {
        for (let i = 0; i < 8; i++) {
          const u0 = i / 8, u1 = (i + 0.85) / 8;
          const d0 = u0 ** 1.8, d1 = u1 ** 1.8;
          const x0 = VX + side * (60 + d0 * 900), x1 = VX + side * (60 + d1 * 900);
          const top0 = VY - 40 - d0 * 520, top1 = VY - 40 - d1 * 520, bot0 = VY + 10 + d0 * 560, bot1 = VY + 10 + d1 * 560;
          ctx.fillStyle = "#19191a"; ctx.beginPath(); ctx.moveTo(x0, top0 - 200 * d0); ctx.lineTo(x1, top1 - 200 * d1); ctx.lineTo(x1, bot1); ctx.lineTo(x0, bot0); ctx.fill();
          const col = pal[(i * 3 + Math.floor((t - tVit) * 1.6 + (side > 0 ? 2 : 0))) % pal.length];
          const ch = t > tVit ? col : pal[(i + (side > 0 ? 1 : 0)) % 3];
          const mid0 = M.lerp(top0, bot0, 0.42), mid1 = M.lerp(top1, bot1, 0.42);
          ctx.globalAlpha = 0.85; ctx.fillStyle = ch; ctx.beginPath(); ctx.moveTo(x0, mid0); ctx.lineTo(x1, mid1); ctx.lineTo(x1, bot1 - 8 * d1); ctx.lineTo(x0, bot0 - 8 * d0); ctx.fill();
          ctx.globalAlpha = 1;
          M.glow(ctx, (x0 + x1) / 2, (mid0 + bot0) / 2, 60 + d0 * 260, "rgba(242,226,196,.10)");
        }
      });
      ctx.restore();
      M.chars(ctx, "SA PUBLICITÉ ?", M.W / 2, 190, t, tMag, { size: 60, w: 900, ls: 8, al: "center", stagger: 0.04, a: 1 - M.p(t, c("ce sont ses magasins"), 0.3) });
      M.chars(ctx, "SES MAGASINS", M.W / 2, 190, t, c("ce sont ses magasins"), { size: 76, w: 900, ls: 10, al: "center", stagger: 0.04, col: C.white });
      M.txt(ctx, "sur les plus belles avenues du monde", M.W / 2, 250, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: M.env(t, tAv, tEmp, 0.5, 0.4), shadow: 10 });
      M.txt(ctx, "des vitrines qui changent sans arrêt", M.W / 2, 250, { size: 32, w: 500, fam: "t", al: "center", col: C.beige, a: 0 });
      const ae = M.p(t, tEmp, 0.5);
      if (ae > 0) {
        ctx.save(); ctx.fillStyle = `rgba(10,10,10,${0.55 * ae})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.icon(ctx, "map-pin", M.W / 2, 450, 110, { col: C.red, a: ae });
        M.chars(ctx, "L'EMPLACEMENT FAIT LE TRAVAIL", M.W / 2, 610, t, tEmp, { size: 64, w: 900, ls: 4, al: "center", stagger: 0.02 });
      }
    },
  });

  // 5.6 — Bourse 2001 ; le visage du fondateur ; aucune photo avant 1999 -------------------------------------------------------
  const t01 = c("En 2001"), tVis = c("le visage de son fondateur"), tItw = c("jamais d'interview"), t99 = c("Jusqu'en 1999"), tPh = c("aucune photo officielle");
  M.sfx("stock_bell", t01 + 0.1, -8);
  M.sfx("whoosh_soft", tVis - 1.0, -10);
  M.sfx("camera_flash", c("de lui") + 0.25, -6);
  M.shot({
    t0: t01 - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      // bandeau boursier
      const aB = M.env(t, t01, tVis - 0.6, 0.5, 0.5);
      if (aB > 0) {
        M.icon(ctx, "landmark", M.W / 2, 330, 140, { col: C.beige, a: aB });
        M.chars(ctx, "2001", M.W / 2, 560, t, t01, { size: 170, w: 900, ls: 10, al: "center", stagger: 0.07, a: aB });
        M.txt(ctx, "INDITEX ENTRE EN BOURSE À MADRID", M.W / 2, 640, { size: 34, w: 800, ls: 4, al: "center", a: aB * M.p(t, c("entre en bourse"), 0.5) });
        ctx.save(); ctx.globalAlpha = aB; ctx.fillStyle = "#171717"; ctx.fillRect(0, 720, M.W, 60); ctx.restore();
        const off = ((t - t01) * 160) % 420;
        for (let i = -1; i < 6; i++) M.txt(ctx, "ITX · INDITEX · BOLSA DE MADRID ·", i * 420 - off, 760, { size: 22, w: 700, ls: 3, col: C.grey, a: aB });
      }
      // portraits absents
      const aP = M.p(t, tVis - 0.4, 0.6);
      if (aP > 0) {
        M.txt(ctx, "LE VISAGE DU FONDATEUR ?", M.W / 2, 170, { size: 44, w: 900, ls: 5, al: "center", a: aP });
        for (let i = 0; i < 5; i++) {
          const x = 330 + i * 315, y = 300, a = M.p(t, tVis - 0.2 + i * 0.12, 0.5);
          const last = i === 4, flash = last && t > c("de lui") + 0.25;
          M.rrect(ctx, x - 120, y, 240, 300, 6, { fill: flash ? "#262422" : "#151515", stroke: flash ? C.white : C.dim, w: 2, dash: flash ? null : [8, 8], a });
          if (flash) {
            ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = "#3a3733";
            ctx.beginPath(); ctx.arc(x, y + 120, 48, 0, 7); ctx.fill();
            ctx.beginPath(); ctx.ellipse(x, y + 260, 90, 70, 0, Math.PI, 0); ctx.fill(); ctx.restore();
          } else M.icon(ctx, "image-off", x, y + 150, 64, { col: C.dim, a });
          M.txt(ctx, flash ? "1999" : "—", x, y + 350, { size: flash ? 40 : 26, w: 900, al: "center", col: flash ? C.red : C.dim, a });
        }
        const ai = M.p(t, tItw - 0.2, 0.5) * (1 - M.p(t, t99 - 0.3, 0.4));
        M.icon(ctx, "mic-off", M.W / 2 - 330, 790, 56, { col: C.red, a: ai });
        M.txt(ctx, "PRESQUE JAMAIS D'INTERVIEW", M.W / 2 - 280, 808, { size: 40, w: 900, ls: 3, a: ai });
        const a9 = M.p(t, tPh - 0.2, 0.5);
        M.txt(ctx, "JUSQU'EN 1999 : PRATIQUEMENT AUCUNE PHOTO OFFICIELLE", M.W / 2, 808, { size: 36, w: 900, ls: 2, al: "center", a: a9 });
        // flash d'appareil photo
        const fl = Math.max(0, 1 - Math.abs(t - c("de lui") - 0.3) / 0.12);
        if (fl > 0) { ctx.save(); ctx.globalAlpha = fl * 0.8; ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, M.W, M.H); ctx.restore(); }
      }
    },
  });

  // 5.7 — L'un des plus riches de la planète : Forbes 2015 / 2016 ---------------------------------------------------------------
  const tRich = c("L'homme discret"), t15 = c("octobre 2015"), t16 = c("septembre 2016"), tGates = c("Bill Gates");
  M.sfx("whoosh_soft", tRich - 0.4, -10);
  M.sfx("impact", t15 + 0.5, -8);
  M.sfx("impact", t16 + 0.5, -8);
  M.shot({
    t0: tRich - 0.3, tin: { type: "wipe", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "L'UN DES PLUS RICHES DE LA PLANÈTE", 160, 190, { size: 46, w: 900, ls: 3, a: M.p(t, tRich, 0.6) });
      M.txt(ctx, "Classement Forbes", 162, 235, { size: 26, w: 500, fam: "t", col: C.beige, a: M.p(t, c("classement Forbes"), 0.5) });
      // frise 2015 → 2016
      const X0 = 240, X1 = 1680, FY = 720;
      M.line(ctx, X0, FY, X1, FY, M.p(t, tRich + 0.4, 1), { col: C.anth, w: 2 });
      const xm = (u) => M.lerp(X0, X1, u);
      [["OCT. 2015", 0.2, t15], ["SEPT. 2016", 0.8, t16]].forEach(([lab, u, tm]) => {
        const a = M.p(t, tm, 0.5);
        M.circle(ctx, xm(u), FY, 10, { fill: C.red, a });
        M.txt(ctx, lab, xm(u), FY + 50, { size: 28, w: 800, ls: 3, al: "center", a });
      });
      // course : deux barres ; Ortega passe brièvement devant à chaque date
      const lead = (tm) => Math.exp(-(((t - tm - 0.8) / 0.9) ** 2));
      const boost = Math.max(lead(t15), lead(t16));
      const aG = M.p(t, tGates - 0.4, 0.6) + M.p(t, tRich + 0.5, 0.6) * 0.0;
      const base = M.p(t, tRich + 0.5, 1.2);
      const gW = 1100 * base, oW = (1040 + 120 * boost) * base;
      M.txt(ctx, "BILL GATES", X0, 380, { size: 28, w: 800, ls: 3, col: C.grey, a: Math.max(aG, base) });
      M.rrect(ctx, X0, 400, gW, 56, 4, { fill: "#4a4844", a: base });
      M.txt(ctx, "AMANCIO ORTEGA", X0, 520, { size: 28, w: 800, ls: 3, a: base });
      M.rrect(ctx, X0, 540, oW, 56, 4, { fill: boost > 0.5 ? C.red : C.beige, a: base });
      if (boost > 0.5) {
        M.icon(ctx, "crown", X0 + oW + 50, 568, 54, { col: C.red, a: (boost - 0.5) * 2 });
        M.txt(ctx, "N°1 MONDIAL", X0 + oW + 90, 580, { size: 30, w: 900, ls: 3, col: C.red, a: (boost - 0.5) * 2 });
      }
      M.txt(ctx, "brièvement", X1, FY - 30, { size: 30, w: 500, fam: "t", al: "right", col: C.beige, a: M.p(t, c("dépasse brièvement"), 0.5) });
    },
  });

  // 5.8 — Aujourd'hui : 40 Md€, 6 Md€, 5 500 magasins ---------------------------------------------------------------------------
  const tAuj = c("Aujourd'hui, Inditex"), t40 = c("40 milliards"), t6 = c("6 milliards"), t55 = c("5 500 magasins");
  [t40, t6, t55].forEach((tm) => { M.sfx("tick_roll", tm - 0.15, -12); M.sfx("impact_soft", tm + 0.9, -6); });
  M.shot({
    t0: tAuj - 0.3, tin: { type: "push", dir: "left", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.kicker(ctx, "INDITEX AUJOURD'HUI", 140, 170, M.p(t, tAuj, 0.5));
      const stat = (y, from, to, tm, pre, unit, sub, col) => {
        const a = M.p(t, tm - 0.2, 0.5);
        if (a <= 0) return;
        M.counter(ctx, from, to, M.p(t, tm - 0.2, 1.1, M.e.outQuart), 140, y, { size: 120, w: 900, pre, col: col || C.white, a });
        const w = M.measure(ctx, pre + M.num(to), { size: 120, w: 900 });
        M.txt(ctx, unit, 160 + w, y, { size: 46, w: 300, col: C.beige, a, ls: 2 });
        M.txt(ctx, sub, 144, y + 46, { size: 26, w: 500, fam: "t", col: C.grey, a });
      };
      stat(370, 0, 40, t40, "≈ ", "MILLIARDS €", "de ventes par an");
      stat(570, 0, 6, t6, "> ", "MILLIARDS €", "de bénéfices", C.white);
      stat(770, 0, 5500, t55, "> ", "MAGASINS", "dans le monde", C.red);
      // grille de 5 500 points (1 point = 1 magasin)
      const p = M.p(t, t55 - 0.2, 2.2, M.e.inOutSine);
      if (p > 0) {
        const cols = 110, n = Math.floor(5500 * p), X = 1080, Y = 300, s = 6.4;
        ctx.save(); ctx.fillStyle = C.red;
        for (let i = 0; i < n; i++) ctx.fillRect(X + (i % cols) * s, Y + Math.floor(i / cols) * s, 4, 4);
        ctx.restore();
        M.txt(ctx, "1 point = 1 magasin", X, Y + 50 * s + 40, { size: 22, w: 500, fam: "t", col: C.grey, a: p });
      }
      M.source(ctx, "Source : Inditex, exercices 2024 et 2025", M.p(t, t40, 0.6));
    },
  });

  // 5.9 — Une face moins reluisante ------------------------------------------------------------------------------------------------
  const tMais = c("Mais derrière cette réussite");
  M.sfx("drone_low", tMais - 0.2, -8);
  M.sfx("glitch", c("moins reluisante") + 0.2, -10);
  M.shot({
    t0: tMais - 0.2, tin: { type: "fade", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t);
      const fade = M.p(t, tMais, 2.5, M.e.inOutSine);
      const cols = 110, X = 1080, Y = 300, s = 6.4, r = M.rng(5);
      ctx.save();
      for (let i = 0; i < 5500; i++) {
        const dead = r() < fade * 0.9;
        ctx.fillStyle = dead ? "#2a2a2a" : C.red;
        ctx.fillRect(X + (i % cols) * s, Y + Math.floor(i / cols) * s, 4, 4);
      }
      ctx.restore();
      const a = M.p(t, c("moins reluisante") - 0.3, 0.8);
      M.txt(ctx, "UNE FACE", 140, 470, { size: 64, w: 300, ls: 10, col: C.beige, a });
      M.txt(ctx, "BEAUCOUP MOINS", 140, 560, { size: 80, w: 900, ls: 4, a });
      M.txt(ctx, "RELUISANTE", 140, 650, { size: 80, w: 900, ls: 4, col: C.red, a });
      const g = Math.max(0, 1 - Math.abs(t - c("moins reluisante") - 0.3) / 0.2);
      if (g > 0) for (let k = 0; k < 6; k++) {
        const y = M.hash(Math.floor(t * 25) + k) * M.H;
        ctx.save(); ctx.globalAlpha = g * 0.5; ctx.fillStyle = k % 2 ? C.red : C.white; ctx.fillRect(0, y, M.W, 2 + 6 * M.hash(k + 3)); ctx.restore();
      }
    },
  });
})();
