// PARTIE 01 — LA PUCE DANS VOTRE POCHE : le téléphone, 19 milliards de transistors, Apple dessine, TSMC fabrique,
// une machine que seule ASML sait construire. Puis on entre dans le tunnel (porte 02).
/* global M */
(() => {
  const C = M.C, c = M.cues("01"), S = M.scene["01"];

  // 1.1 — Prenez votre téléphone, retournez-le… une puce grande comme un ongle -----------------------------------------
  const tRet = c("retournez-le"), tPuce = c("il y a une puce"), tOng = c("grande comme l'ongle");
  M.sfx("whoosh_soft", tRet - 0.1, -10);
  M.sfx("ui_click", tPuce + 0.2, -10);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const f = M.p(t, tRet, 0.9, M.e.inOutCubic), ang = f * Math.PI;
      const sx = Math.cos(ang);
      ctx.save(); ctx.translate(M.W / 2, 500); ctx.scale(Math.max(0.02, Math.abs(sx)), 1);
      M.phone(ctx, 0, 0, 1.15, { front: sx > 0, a: M.p(t, S.start + 0.1, 0.6) });
      ctx.restore();
      const x = M.p(t, tPuce - 0.1, 0.6);                                    // vue « rayons X » : la puce apparaît
      if (x > 0 && sx <= 0) {
        M.glow(ctx, M.W / 2 + 20, 520, 260, "rgba(165,42,42,.35)", x);
        M.chip(ctx, M.W / 2 + 20, 520, 120 * (0.6 + 0.4 * x), { a: x, n: 8 });
        M.line(ctx, M.W / 2 + 110, 520, 1290, 520, M.p(t, tOng - 0.2, 0.5), { col: C.beige, w: 2 });
        M.txt(ctx, "GRANDE COMME", 1310, 505, { size: 30, w: 600, fam: "t", ls: 5, col: C.beige, a: M.p(t, tOng, 0.5) });
        M.txt(ctx, "UN ONGLE", 1310, 565, { size: 64, w: 900, ls: 3, a: M.p(t, tOng + 0.2, 0.5) });
      }
    },
  });

  // 1.2 — iPhone 15 Pro : 19 milliards de transistors, plus que 2 × le nombre d'humains --------------------------------------
  const tIph = c("Dans celle de l'iPhone"), t19 = c("19 milliards de transistors"), tInt = c("interrupteurs microscopiques"), tHum = c("deux fois le nombre d'humains");
  M.sfx("tick_roll", t19 - 0.1, -12, { len: 1.4, fo: 0.4 });
  M.sfx("impact", t19 + 1.2, -9);
  M.shot({
    t0: tIph - 0.3, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0e0e0e" });
      const z = M.p(t, tIph - 0.3, 6, M.e.inOutSine);
      M.chip(ctx, 520, 500, 420 + 60 * z, { n: 14, hot: M.p(t, tInt, 1.2) * 0.25, seed: 3 });
      M.kicker(ctx, "LA PUCE DE L'IPHONE 15 PRO", 980, 300, M.p(t, tIph, 0.5));
      const a1 = M.p(t, t19 - 0.1, 0.4);
      M.counter(ctx, 0, 19, M.p(t, t19, 1.2, M.e.outCubic), 980, 470, { size: 190, w: 900, a: a1 });
      M.txt(ctx, "MILLIARDS DE TRANSISTORS", 985, 540, { size: 44, w: 800, ls: 2, a: a1 });
      M.txt(ctx, "des interrupteurs microscopiques gravés dans le silicium", 985, 595, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tInt, 0.5) });
      const ah = M.p(t, tHum - 0.2, 0.5);
      if (ah > 0) {
        const bar = (y, lab, v, col, tm) => {
          const p = M.p(t, tm, 0.8, M.e.outCubic);
          M.rrect(ctx, 985, y, 760 * (v / 19) * p, 34, 4, { fill: col, a: ah });
          M.txt(ctx, lab, 985, y - 12, { size: 24, w: 700, fam: "t", ls: 2, col: C.beige, a: ah });
        };
        bar(700, "TRANSISTORS DANS LA PUCE · 19 MILLIARDS", 19, C.red, tHum);
        bar(790, "HUMAINS SUR TERRE · ENVIRON 8 MILLIARDS", 8.2, C.grey, tHum + 0.3);
      }
      M.source(ctx, "Source : Apple / Tom's Hardware (A17 Pro, 2023)", a1);
    },
  });

  // 1.3 — Qui a fabriqué ça ? Apple la dessine. TSMC la fabrique, à Taïwan -------------------------------------------------
  const tQui = c("qui a fabriqué ça"), tDes = c("Apple la dessine"), tTsmc = c("C'est TSMC"), tCom = c("comment elle fait");
  M.sfx("pop", tDes + 0.3, -10); M.sfx("pop", tTsmc + 0.2, -10);
  M.shot({
    t0: tQui - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "QUI A FABRIQUÉ ÇA ?", M.W / 2, 240, { size: 62, w: 900, ls: 4, al: "center", a: M.p(t, tQui, 0.5) });
      M.chain(ctx, t, [
        ["cpu", "LA PUCE", "dans votre poche", tQui + 0.2],
        ["pencil", "APPLE", "la dessine", tDes],
        ["factory", "TSMC", "la fabrique · Taïwan", tTsmc],
        ["circle-help", "?", "comment ?", tCom, true],
      ], 520, { size: 40 });
      M.txt(ctx, "COMMENT GRAVER DES MOTIFS AUSSI PETITS ?", M.W / 2, 820, { size: 36, w: 800, ls: 3, al: "center", col: C.beige, a: M.p(t, tCom, 0.5) });
    },
  });

  // 1.4 — Une machine grande comme un bus, ~200 millions d'euros --------------------------------------------------------------
  const tMach = c("elle utilise une machine"), tBus = c("grande comme un bus"), t200 = c("200 millions d'euros");
  M.sfx("machine_hum", tMach, -14, { len: 6, fo: 1.5 });
  M.sfx("cash_register", t200 + 0.4, -12);
  M.shot({
    t0: tMach - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      const a = M.p(t, tMach, 0.7);
      M.machine(ctx, 700, 520, 0.95, t, { a, beam: M.p(t, tMach + 0.6, 2.4, M.e.inOutSine) });
      const ab = M.p(t, tBus - 0.1, 0.6);                                        // silhouette de bus à l'échelle
      ctx.save(); ctx.globalAlpha *= ab * 0.9; ctx.setLineDash([10, 8]);
      M.rrect(ctx, 220, 190, 960, 560, 26, { stroke: C.beige, w: 2.5 });
      ctx.restore();
      M.circle(ctx, 400, 760, 46, { stroke: C.beige, w: 2.5, a: ab * 0.9 }); M.circle(ctx, 1000, 760, 46, { stroke: C.beige, w: 2.5, a: ab * 0.9 });
      M.txt(ctx, "LA TAILLE D'UN BUS", 700, 160, { size: 30, w: 700, fam: "t", ls: 5, al: "center", col: C.beige, a: ab });
      M.stat(ctx, t, t200, "200", "MILLIONS D'EUROS ENVIRON", { x: 1530, y: 500, size: 170, kicker: "PRIX D'UNE MACHINE" });
      M.source(ctx, "Estimation de presse (ASML ne publie pas ses prix)", M.p(t, t200, 0.5));
    },
  });

  // 1.5 — Une seule entreprise au monde. Ni américaine, ni chinoise, ni japonaise : néerlandaise, à Veldhoven --------------------
  const tSeule = c("Une seule entreprise"), tPas = c("Pas deux"), tNi = c("Ni américaine"), tNeer = c("Elle est néerlandaise"), tVeld = c("Veldhoven", { after: tNeer });
  M.sfx("impact_big", tSeule + 0.3, -8);
  M.sfx("whoosh_fast", tNeer - 0.3, -10);
  M.shot({
    t0: c("Et cette machine") - 0.2, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      const a0 = M.env(t, tSeule - 0.3, tNeer - 0.2, 0.3, 0.4);
      if (a0 > 0) {
        M.txt(ctx, "UNE SEULE ENTREPRISE AU MONDE", M.W / 2, 250, { size: 44, w: 300, ls: 6, al: "center", col: C.beige, a: a0 });
        M.chars(ctx, "1", M.W / 2, 600, t, tPas + 0.9, { size: 360, w: 900, al: "center", col: C.red, a: a0 });
        ["2", "3"].forEach((n, i) => {
          const a = M.p(t, tPas + i * 0.45, 0.3) * (1 - M.p(t, tPas + 0.9, 0.3));
          M.txt(ctx, n, M.W / 2, 600, { size: 360, w: 900, al: "center", col: C.dim, a: a * a0 });
        });
        ["AMÉRICAINE", "CHINOISE", "JAPONAISE"].forEach((l, i) => {
          const tm = c(["américaine", "chinoise", "japonaise"][i]), a = M.p(t, tm - 0.1, 0.35);
          const x = 480 + i * 480;
          M.txt(ctx, l, x, 790, { size: 40, w: 800, ls: 3, al: "center", col: C.grey, a: a * a0 });
          M.line(ctx, x - 150, 777, x + 150, 777, M.p(t, tm + 0.25, 0.3), { col: C.red, w: 5, a: a0 });
        });
      }
      const am = M.p(t, tNeer - 0.3, 0.6);
      if (am > 0) {
        const cam = M.camPath(t, [[tNeer - 0.3, M.cam(10, 50, 3000)], [tVeld + 0.4, M.cam(5.4, 51.45, 26000)]]);
        ctx.save(); ctx.globalAlpha *= am;
        M.map(ctx, cam, { hl: { "528": "#3a2220" }, land: "#1a1a1a" });
        const [x, y] = M.proj(5.40, 51.41, cam);
        M.glow(ctx, x, y, 180, "rgba(165,42,42,.3)");
        M.pin(ctx, x, y, t, tVeld, { label: "VELDHOVEN", sub: "Pays-Bas · près d'Eindhoven", size: 34 });
        ctx.restore();
        M.txt(ctx, "NÉERLANDAISE", 150, 220, { size: 56, w: 900, ls: 5, a: M.p(t, tNeer, 0.5) });
      }
    },
  });

  // 1.6 — Son nom : ASML. Apple, Nvidia, Samsung, Intel : tous ont besoin d'elle. Et pourtant… -----------------------------------
  const tNom = c("Son nom"), tAsml = c("c'est ASML"), tTous = c("tous ont besoin"), tJam = c("jamais entendu ce nom");
  M.sfx("impact_big", tAsml + 0.2, -6);
  M.sfx("riser_short", tAsml - 1.0, -12);
  const CL = [["APPLE", "Apple,"], ["NVIDIA", "NVIDIA,"], ["SAMSUNG", "Samsung,"], ["INTEL", "Intel,"]];
  M.shot({
    t0: tNom - 0.3, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.14)" });
      const p = M.p(t, tAsml, 0.7, M.e.outExpo);
      M.glow(ctx, M.W / 2, 480, 520, "rgba(165,42,42,.22)", p);
      M.chars(ctx, "ASML", M.W / 2, 560, t, tAsml, { size: 260, w: 900, ls: 26, al: "center", stagger: 0.07 });
      M.txt(ctx, "SON NOM", M.W / 2, 330, { size: 32, w: 600, fam: "t", ls: 10, al: "center", col: C.beige, a: M.p(t, tNom, 0.5) });
      CL.forEach(([l, w], i) => {
        const tm = c(w, { after: tAsml }), a = M.p(t, tm - 0.1, 0.4, M.e.outBack);
        const x = [380, 1540, 1540, 380][i], y = [300, 300, 720, 720][i];
        M.line(ctx, x + (x < 900 ? 140 : -140), y, M.W / 2 + (x < 900 ? -330 : 330), y < 500 ? 430 : 590, M.p(t, tTous, 0.6), { col: C.red, w: 2, a: 0.7 });
        M.rrect(ctx, x - 140, y - 46, 280, 72, 8, { fill: "#1a1a1a", stroke: "#3a3a3a", w: 1.5, a });
        M.txt(ctx, l, x, y + 4, { size: 34, w: 900, ls: 4, al: "center", a });
      });
      M.txt(ctx, "TOUS ONT BESOIN D'ELLE", M.W / 2, 860, { size: 40, w: 900, ls: 4, al: "center", col: C.red, a: M.p(t, tTous, 0.5) * (1 - M.p(t, tJam - 0.3, 0.4)) });
      M.txt(ctx, "… ET PRESQUE PERSONNE NE LA CONNAÎT", M.W / 2, 860, { size: 40, w: 900, ls: 4, al: "center", col: C.beige, a: M.p(t, tJam - 0.1, 0.5) });
    },
  });

  // 1.7 — On remonte le chemin, cran par cran, jusqu'à la machine. En route : 4 histoires -------------------------------------
  const tPart = c("On va partir de la puce"), tCran = c("cran par cran"), tRoute = c("Et en route");
  const ITEMS = [["cloud-rain", "UN HANGAR QUI PRENAIT L'EAU", c("un hangar")], ["hourglass", "UN PARI DE PLUS DE 20 ANS", c("un pari")],
    ["zap", "DES GOUTTES DE MÉTAL QUI EXPLOSENT 50 000 FOIS PAR SECONDE", c("des gouttes")], ["swords", "UNE PARTIE D'ÉCHECS ENTRE WASHINGTON ET PÉKIN", c("une partie d'échecs")]];
  M.sfx("chime_chain", tCran, -10); M.sfx("chime_chain", tCran + 0.5, -12);
  ITEMS.forEach(([, , tm]) => M.sfx("pop", tm, -11));
  M.shot({
    t0: tPart - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a0 = 1 - M.p(t, tRoute - 0.3, 0.4);
      if (a0 > 0) {                                                             // échelle de crans : puce → … → machine
        const steps = ["LA PUCE", "LE FABRICANT", "LA MACHINE", "?"];
        steps.forEach((l, i) => {
          const tm = tPart + 0.3 + i * 0.9, a = M.p(t, tm, 0.5, M.e.outBack) * a0, y = 760 - i * 150, x = 560 + i * 260;
          M.rrect(ctx, x - 150, y - 50, 300, 90, 8, { fill: i === 3 ? C.red : "#1b1b1b", stroke: "#4a4844", w: 2, a });
          M.txt(ctx, l, x, y + 10, { size: 32, w: 900, ls: 3, al: "center", a });
          if (i) M.curve(ctx, [x - 260 + 80, y + 150 - 60], [x - 70, y + 10], -0.25, M.p(t, tm - 0.4, 0.4), { col: C.beige, w: 3, arrow: true, a: a0 });
        });
        M.txt(ctx, "CRAN PAR CRAN", 150, 230, { size: 56, w: 900, ls: 5, a: M.p(t, tCran, 0.5) * a0 });
      }
      const a1 = M.p(t, tRoute - 0.2, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "EN ROUTE, ON VA CROISER…", 160, 260, { size: 34, w: 600, fam: "t", ls: 6, col: C.beige, a: a1 });
        M.facts(ctx, t, ITEMS, 160, 400, { size: 40, step: 115 });
      }
    },
  });

  // → le tunnel : on plonge dans la puce, puis on entre dans le couloir (porte 02)
})();
