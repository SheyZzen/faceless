// PARTIE 07 — DANS LA MACHINE : la goutte d'étain (plan IA), deux impulsions laser, plasma 40 × plus chaud que la surface
// du Soleil, 13,5 nm, 50 000 fois par seconde, TRUMPF ; miroirs Zeiss (plan IA), 70 %, l'Allemagne et sa bosse de 0,1 mm ;
// 180 t, 100 000 pièces, 40 conteneurs / 3 avions-cargos / 20 camions (plan IA).
/* global M */
(() => {
  const C = M.C, c = M.cues("07"), S = M.scene["07"];
  const tE = M.enterPart("07");

  // 7.1 — Plan IA : une minuscule goutte d'étain fondu tombe dans une chambre sous vide --------------------------------------------
  const tGou = c("une minuscule goutte"), tVide = c("chambre sous vide"), tChe = c("l'épaisseur d'un cheveu");
  M.sfx("machine_hum", tE, -16, { len: 7, fo: 1.5 });
  M.sfx("drip", tGou + 0.3, -16, { len: 1.2 });
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "etain", s.lt, { dark: 0.05, vitesse: 0.75 });
      M.kicker(ctx, "DANS LA MACHINE", 150, 640, M.p(t, tE + 0.3, 0.5));
      M.txt(ctx, "UNE GOUTTE D'ÉTAIN FONDU", 150, 720, { size: 60, w: 900, ls: 3, a: M.p(t, tGou, 0.5), shadow: 20 });
      M.txt(ctx, "dans une chambre sous vide · plus petite que l'épaisseur d'un cheveu", 152, 775, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tVide, 0.5), shadow: 12 });
    },
  });

  // 7.2 — Laser 1 : aplatir comme une crêpe ; laser 2 : pulvériser → plasma, ~40 × la surface du Soleil → 13,5 nm ---------------------
  const tLas = c("Un laser la frappe"), tCre = c("comme une crêpe"), tDeu = c("une deuxième impulsion"), tPla = c("devient un plasma"), t40 = c("environ 40 fois"),
    tSol = c("surface du soleil"), tBon = c("la bonne lumière"), t135 = c("13,5 nanomètres");
  M.sfx("laser_shot", tLas + 0.3, -6); M.sfx("laser_shot", tDeu + 0.3, -5); M.sfx("plasma_burst", tDeu + 0.45, -5);
  M.sfx("impact", t40 + 0.3, -9);
  M.shot({
    t0: tLas - 0.4, tin: { type: "cut", dur: 0 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#08080a" });
      const X = 760, Y = 470;
      const fall = M.clamp((t - (tLas - 0.4)) / 0.7), dy = (1 - M.e.outCubic(fall)) * -260;
      const h1 = M.p(t, tLas + 0.3, 0.35, M.e.outCubic), h2 = M.p(t, tDeu + 0.4, 0.25);
      // tirs laser (depuis la gauche)
      const shot = (tm, col) => { const a = M.env(t, tm, tm + 0.35, 0.03, 0.25); if (a <= 0) return;
        ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 30; M.line(ctx, 0, Y, X - 40, Y, 1, { col, w: 10, a }); ctx.restore(); };
      shot(tLas + 0.3, "#ff3b30"); shot(tDeu + 0.4, "#ff3b30");
      M.txt(ctx, "LASER", 150, Y - 40, { size: 30, w: 900, ls: 6, col: "#ff6b60", a: M.p(t, tLas, 0.4) });
      if (h2 <= 0) {                                                              // goutte → crêpe
        const rx = M.lerp(34, 110, h1), ry = M.lerp(34, 12, h1);
        const g = ctx.createRadialGradient(X - 10, Y + dy - 10, 2, X, Y + dy, rx);
        g.addColorStop(0, "#f4e2c8"); g.addColorStop(0.5, "#c58a4e"); g.addColorStop(1, "#5a3a22");
        ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(X, Y + dy, rx, ry, 0, 0, 7); ctx.fill(); ctx.restore();
        M.txt(ctx, h1 > 0.5 ? "1 · APLATIE COMME UNE CRÊPE" : "LA GOUTTE", X, Y + 150, { size: 32, w: 900, ls: 3, al: "center", a: M.p(t, tLas - 0.2, 0.4) * (h1 > 0.5 ? M.p(t, tCre - 0.3, 0.4) : 1) });
      } else {                                                                    // plasma
        const r = M.lerp(20, 220, M.e.outExpo(h2)), pulse = 1 + 0.05 * Math.sin(t * 30);
        M.glow(ctx, X, Y, r * 2.6 * pulse, "rgba(217,201,242,.55)");
        M.glow(ctx, X, Y, r * 1.2 * pulse, "rgba(255,255,255,.9)");
        const rr = M.rng(5);
        for (let i = 0; i < 40; i++) { const a = rr() * 7, d = r * (0.6 + rr() * 1.2) * h2;
          M.circle(ctx, X + Math.cos(a) * d, Y + Math.sin(a) * d, 2 + rr() * 3, { fill: "#f4e2c8", a: (1 - h2) * 0.8 }); }
        M.txt(ctx, "2 · PULVÉRISÉE → UN PLASMA", X, Y + 300, { size: 32, w: 900, ls: 3, al: "center", a: M.p(t, tPla - 0.2, 0.4) });
      }
      M.white(ctx, M.env(t, tDeu + 0.4, tDeu + 0.75, 0.03, 0.3) * 0.85);
      const at = M.p(t, t40 - 0.1, 0.5);
      if (at > 0) {
        M.txt(ctx, "≈ 40 ×", 1250, 420, { size: 150, w: 900, ls: 2, col: C.red, a: at });
        M.txt(ctx, "LA TEMPÉRATURE", 1255, 490, { size: 36, w: 800, ls: 3, a: M.p(t, tSol - 0.6, 0.5) });
        M.txt(ctx, "DE LA SURFACE DU SOLEIL", 1255, 535, { size: 36, w: 800, ls: 3, a: M.p(t, tSol - 0.4, 0.5) });
        M.icon(ctx, "sun", 1320, 250, 90, { col: C.beige, a: M.p(t, tSol, 0.5) });
      }
      const al = M.p(t, tBon - 0.1, 0.5);
      M.txt(ctx, "→ ÉMET LA BONNE LUMIÈRE : 13,5 nm", 1255, 680, { size: 36, w: 900, ls: 2, col: M.LIGHT, a: al });
      M.source(ctx, "Sources : IEEE Spectrum ; TRUMPF", at);
    },
  });

  // 7.3 — Puis la goutte suivante… environ 50 000 fois par seconde. Laser TRUMPF, le plus puissant du monde ----------------------------
  const tSui = c("Puis la goutte suivante"), t50 = c("50 000 fois par seconde"), tTru = c("Trumpf"), tPui = c("le plus puissant du monde");
  M.sfx("plasma_burst", tSui + 0.3, -12); M.sfx("plasma_burst", tSui + 0.7, -13); M.sfx("tick_roll", t50, -12, { len: 1.6 });
  M.shot({
    t0: tSui - 0.3, tin: { type: "cut", dur: 0 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#08080a" });
      const X = 560, Y = 520, rate = M.lerp(2, 30, M.p(t, t50 - 0.5, 1.5, M.e.inCubic));
      const ph = ((x) => x - Math.floor(x))((t - tSui) * rate * 0.25 + 10);
      for (let k = 0; k < 6; k++) {                                              // gouttes qui tombent en file
        const y = Y - 420 + ((k + ph) / 6) * 420;
        if (y < Y - 6) M.circle(ctx, X, y, 10, { fill: "#c58a4e" });
      }
      const fl = ((x) => x - Math.floor(x))((t - tSui) * rate * 0.25 * 6 / 6 * 6);
      M.glow(ctx, X, Y, 170, "rgba(217,201,242,.6)", 0.5 + 0.5 * (1 - fl));
      M.glow(ctx, X, Y, 60, "rgba(255,255,255,.9)", 0.6 + 0.4 * (1 - fl));
      M.line(ctx, 120, Y, X - 30, Y, 1, { col: "#ff3b30", w: 5, a: 0.5 + 0.5 * (1 - fl) });
      const a5 = M.p(t, t50 - 0.2, 0.5);
      M.counter(ctx, 0, 50000, M.p(t, t50, 1.4, M.e.outCubic), 1020, 470, { size: 150, w: 900, pre: "≈ ", a: a5 });
      M.txt(ctx, "GOUTTES PAR SECONDE", 1025, 540, { size: 40, w: 800, ls: 4, a: a5 });
      const at = M.p(t, tTru - 0.1, 0.5, M.e.outBack);
      M.card(ctx, 1020, 620, 720, 170, at, { accent: C.red });
      M.kicker(ctx, "LE LASER", 1060, 680, at);
      M.txt(ctx, "TRUMPF · ALLEMAGNE", 1060, 740, { size: 46, w: 900, ls: 2, a: at });
      M.txt(ctx, "le laser industriel le plus puissant du monde", 1062, 776, { size: 24, w: 500, fam: "t", col: C.beige, a: M.p(t, tPui, 0.5) });
    },
  });

  // 7.4 — Plan IA : des miroirs fabriqués par Zeiss ---------------------------------------------------------------------------------
  const tCol = c("est collectée et guidée"), tZei = c("par Zeiss", { after: tCol });
  M.sfx("whoosh_soft", tCol - 0.4, -12); M.sfx("swell", tCol, -15, { len: 3, fo: 1.2 });
  M.shot({
    t0: c("Ensuite, cette lumière") - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "miroir", s.lt, { dark: 0.15, vitesse: 0.8 });
      M.txt(ctx, "DES MIROIRS", 150, 720, { size: 70, w: 900, ls: 4, a: M.p(t, tCol, 0.5), shadow: 20 });
      M.txt(ctx, "fabriqués par Zeiss, en Allemagne", 152, 775, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tZei, 0.5), shadow: 12 });
    },
  });

  // 7.5 — Chaque miroir ne renvoie qu'environ 70 % : le reste est perdu ----------------------------------------------------------------
  const t70 = c("qu'environ 70"), tPer = c("Le reste est perdu");
  M.shot({
    t0: c("Chaque miroir") - 0.3, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0d" });
      const n = 6, pr = M.p(t, t70 - 0.4, 3.2, M.e.linear || ((x) => x));
      let v = 100;
      for (let i = 0; i < n; i++) {
        const x = 260 + i * 270, y = i % 2 ? 640 : 420, a = M.p(t, t70 - 0.4 + i * 0.5, 0.4);
        if (i) { const px = 260 + (i - 1) * 270, py = (i - 1) % 2 ? 640 : 420;
          ctx.save(); ctx.shadowColor = M.LIGHT; ctx.shadowBlur = 12; M.line(ctx, px, py, x, y, M.p(t, t70 - 0.6 + i * 0.5, 0.4), { col: M.LIGHT, w: 2 + v / 14, a: 0.9 }); ctx.restore(); }
        ctx.save(); ctx.translate(x, y); ctx.rotate(i % 2 ? -0.25 : 0.25); M.rrect(ctx, -60, -8, 120, 16, 4, { fill: "#cfcfd6", a }); ctx.restore();
        M.txt(ctx, `${Math.round(v)} %`, x, i % 2 ? 720 : 360, { size: 36, w: 900, al: "center", col: i ? C.white : M.LIGHT, a });
        v *= 0.7;
      }
      void pr;
      M.txt(ctx, "CHAQUE MIROIR : ≈ 70 % RENVOYÉS", 150, 230, { size: 46, w: 900, ls: 2, a: M.p(t, t70, 0.5) });
      M.txt(ctx, "LE RESTE EST PERDU", 150, 820, { size: 40, w: 900, ls: 3, col: C.red, a: M.p(t, tPer, 0.5) });
      M.source(ctx, "Source : Zeiss (jusqu'à 70 % de la lumière réfléchie)", M.p(t, t70, 0.5));
    },
  });

  // 7.6 — Des miroirs parfaits : agrandi à la taille de l'Allemagne, la plus grosse bosse ≈ 0,1 mm ; plusieurs mois par miroir -----------
  const tPar = c("doivent être parfaits"), tImg = c("Zeiss donne une image"), tAll = c("la taille de l'Allemagne"), tBos = c("sa plus grosse bosse"), tDix = c("un dixième de"),
    tMoi = c("plusieurs mois");
  M.sfx("whoosh_fast", tAll - 0.3, -10); M.sfx("impact", tDix + 0.6, -8);
  M.shot({
    t0: tPar - 0.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0b0b0d" });
      const CAM = M.cam(15.5, 51.1, 20000);
      const am = M.p(t, tAll - 0.4, 0.8);
      if (am > 0) {
        const cam = CAM;
        ctx.save(); ctx.globalAlpha *= am;
        M.map(ctx, cam, { hl: { [M.ID.DE]: "#3a3940" }, land: "#151515", hlStroke: "rgba(217,201,242,.7)" });
        ctx.restore();
        M.txt(ctx, "UN MIROIR AGRANDI À LA TAILLE DE L'ALLEMAGNE", 150, 830, { size: 30, w: 800, ls: 2, col: C.beige, a: am });
      }
      M.txt(ctx, "DES MIROIRS PARFAITS", 150, 220, { size: 54, w: 900, ls: 3, a: M.p(t, tPar, 0.5), shadow: 16 });
      M.txt(ctx, "l'image donnée par Zeiss :", 152, 270, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tImg, 0.5), shadow: 10 });
      const ab = M.p(t, tBos - 0.1, 0.5);
      if (ab > 0) {
        const [x, y] = M.proj(10.4, 51.1, CAM);
        M.pin(ctx, x, y, t, tBos, { col: C.red });
        M.card(ctx, 1220, 330, 560, 300, ab, { accent: C.red });
        M.txt(ctx, "SA PLUS GROSSE BOSSE", 1260, 400, { size: 26, w: 700, fam: "t", ls: 3, col: C.beige, a: ab });
        M.txt(ctx, "≈ 0,1 mm", 1260, 520, { size: 110, w: 900, ls: 2, a: M.p(t, tDix, 0.5) });
        M.txt(ctx, "un dixième de millimètre", 1262, 580, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tDix + 0.4, 0.5) });
      }
      M.txt(ctx, "PLUSIEURS MOIS POUR EN FABRIQUER UN SEUL", 1420, 700, { size: 28, w: 900, ls: 2, al: "center", col: C.red, a: M.p(t, tMoi, 0.5) });
      M.source(ctx, "Source : Zeiss SMT", ab);
    },
  });

  // 7.7 — Au bout du trajet, la lumière dessine le circuit. 180 tonnes, 100 000 pièces ------------------------------------------------
  const tBout = c("au bout du trajet"), tDes = c("dessine le circuit"), t180 = c("180 tonnes"), t100 = c("100 000 pièces");
  M.sfx("laser_shot", tDes, -15); M.sfx("impact_big", t180 + 0.3, -8);
  M.shot({
    t0: tBout - 0.5, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.machine(ctx, 640, 560, 0.85, t, { beam: M.p(t, tBout - 0.4, 2.2, M.e.inOutSine), l1: "PLASMA D'ÉTAIN", l2: "MIROIRS ZEISS", l3: "GALETTE" });
      M.wafer(ctx, 890, 300, 60, t, { p: M.p(t, tDes, 1.2), a: M.p(t, tDes - 0.3, 0.4), n: 8, hl: 0.3 });
      M.txt(ctx, "LA LUMIÈRE DESSINE LE CIRCUIT", 640, 190, { size: 40, w: 900, ls: 3, al: "center", a: M.p(t, tDes, 0.5) });
      M.stat(ctx, t, t180, "180", "TONNES ENVIRON", { x: 1500, y: 420, size: 150 });
      M.stat(ctx, t, t100, "100 000", "PIÈCES ENVIRON", { x: 1500, y: 720, size: 110 });
      M.source(ctx, "Source : Intel (machine EUV)", M.p(t, t180, 0.5));
    },
  });

  // 7.8 — Plan IA : pour la livrer, 40 conteneurs, 3 avions-cargos, 20 camions --------------------------------------------------------
  const tLiv = c("Pour la livrer"), t40c = c("40 conteneurs"), t3 = c("trois avions"), t20 = c("20", { after: t3 });
  M.sfx("cargo_plane", tLiv - 0.3, -12, { len: 5, fo: 1.5 });
  [t40c, t3, t20].forEach((x) => M.sfx("pop", x + 0.1, -10));
  M.shot({
    t0: tLiv - 0.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "cargo", s.lt, { dark: 0.35 });
      M.txt(ctx, "POUR LA LIVRER :", 150, 250, { size: 40, w: 700, fam: "t", ls: 6, col: C.beige, a: M.p(t, tLiv, 0.5), shadow: 16 });
      [["container", "40", "CONTENEURS", t40c], ["plane", "3", "AVIONS-CARGOS", t3], ["truck", "20", "CAMIONS", t20]].forEach(([ic, n, l, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 340 + i * 560;
        M.icon(ctx, ic, x - 90, 560, 90, { col: C.white, a });
        M.txt(ctx, n, x, 590, { size: 130, w: 900, a, shadow: 20 });
        M.txt(ctx, l, x, 650, { size: 30, w: 800, ls: 3, col: C.beige, a, shadow: 12 });
      });
    },
  });

  // 7.9 — Voilà ce que veut dire inventer une lumière. Mais ce monstre coûte une fortune… ASML n'a plus les moyens -----------------------
  const tVoi = c("Voilà ce que veut dire"), tFor = c("coûte une fortune"), tMoy = c("n'a plus les moyens");
  M.sfx("coins", tFor + 0.2, -12); M.sfx("heartbeat", tMoy - 0.5, -9);
  M.shot({
    t0: tVoi - 0.3, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.txt(ctx, "VOILÀ CE QUE VEUT DIRE", M.W / 2, 380, { size: 40, w: 300, ls: 8, al: "center", col: C.beige, a: M.p(t, tVoi, 0.5) });
      M.chars(ctx, "INVENTER UNE LUMIÈRE", M.W / 2, 500, t, tVoi + 0.6, { size: 96, w: 900, ls: 6, al: "center", stagger: 0.03, col: M.LIGHT });
      M.txt(ctx, "… mais ce monstre coûte une fortune", M.W / 2, 640, { size: 38, w: 500, fam: "t", al: "center", a: M.p(t, tFor - 0.3, 0.5) });
      M.txt(ctx, "ET ASML N'A PLUS LES MOYENS DE SON PARI", M.W / 2, 760, { size: 44, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tMoy - 0.3, 0.5) });
    },
  });
})();
