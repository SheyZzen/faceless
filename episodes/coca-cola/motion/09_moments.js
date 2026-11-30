// PARTIE 09 — VENDRE DES MOMENTS : le Père Noël (Sundblom, 1931), la colline de 1971, 100 000 lettres ; rappel.
/* global M */
(() => {
  const C = M.C, c = M.cues("09"), S = M.scene["09"];
  const tCol = c("1971");
  M.music("moments", S.start + 0.2, M.scene["10"].start + 0.6, -1, 1.2, 1.2);   // Noël → espoir

  // 9.1 — Elle vend des moments : Noël, l'été, repas de famille, fêtes, amitié ---------------------------------------------
  const tMom = c("Elle vend des moments");
  const mom = [["gift", "NOËL", c("Noël")], ["sun", "L'ÉTÉ", c("l'été")], ["cooking-pot", "LES REPAS DE FAMILLE", c("les repas de famille")], ["sparkles", "LES FÊTES", c("les fêtes")], ["heart", "L'AMITIÉ", c("l'amitié")]];
  mom.forEach((m) => M.sfx("pop", m[2], -10));
  M.shot({
    t0: S.start - 0.05, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(220,170,90,0.10)" });
      M.txt(ctx, "PLUS VRAIMENT UNE BOISSON…", M.W / 2, 300, { size: 40, w: 300, ls: 4, al: "center", col: C.beige, a: M.p(t, S.start + 0.3, 0.5) });
      M.chars(ctx, "DES MOMENTS", M.W / 2, 410, t, tMom, { size: 110, w: 900, ls: 6, al: "center", stagger: 0.04 });
      mom.forEach(([ic, lab, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.5, M.e.outBack), x = 260 + i * 350;
        M.circle(ctx, x, 590, 95, { fill: i === 0 ? M.COKE : "#1d1d1d", stroke: "#3a3a3a", w: 1.5, a });
        M.icon(ctx, ic, x, 590, 86, { col: C.white, a, sw: 1.6 });
        M.txt(ctx, lab, x, 750, { size: 28, w: 900, ls: 2, al: "center", a });
      });
      M.chapter(ctx, t, S.start + 0.2, 8, "Vendre des moments");
    },
  });

  // 9.2 — Le Père Noël rouge ? « Euh, non. » Fin du XIXe siècle ; la marque le dit elle-même --------------------------------------
  const tPN = c("Coca-Cola aurait inventé"), tNon = c("Euh, non"), t19 = c("fin du 19e siècle"), tDit = c("Coca-Cola le dit elle-même");
  M.sfx("sleigh", tPN - 0.2, -12);
  M.sfx("boo", tNon + 0.05, -14);
  M.sfx("stamp_big", tNon + 0.25, -7);
  M.shot({
    t0: c("Il y a d'ailleurs une histoire") - 0.3, tin: { type: "whip", dur: 0.55 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0f1112", glow: "rgba(200,220,255,0.06)" });
      M.bubbles(ctx, t, 0, 0, M.W, M.H, { n: 60, a: 0.25, col: "#dfe6ee", seed: 9 });   // flocons
      M.txt(ctx, "L'HISTOIRE QUE TOUT LE MONDE CONNAÎT", M.W / 2, 220, { size: 32, w: 700, ls: 4, al: "center", col: C.beige, a: M.p(t, c("tout le monde connaît") - 0.4, 0.5) });
      M.words(ctx, "COCA-COLA AURAIT INVENTÉ LE PÈRE NOËL ROUGE", 170, 400, t, tPN, { size: 62, w: 900, stagger: 0.12, hl: ["ROUGE"] });
      M.stampTxt(ctx, t, tNon + 0.25, "FAUX", 1500, 560, { size: 120, rot: -0.12 });
      const a = M.p(t, t19 - 0.6, 0.5);
      M.facts(ctx, t, [["image-off", "LE PÈRE NOËL EN ROUGE EXISTAIT AVANT", t19 - 0.6], ["pencil", "illustrations de la fin du XIXe siècle", t19], ["badge-check", "LA MARQUE LE DIT ELLE-MÊME", tDit, true]], 170, 600, { size: 34, step: 90 });
      void a;
    },
  });

  // 9.3 — 1931 : Haddon Sundblom dessine chaque hiver ; vieil homme rond, jovial ; seule version possible ----------------------
  const t31 = c("à partir de 1931"), tSun = c("Haddon Sundblom"), tRond = c("Un vieil homme rond"), tSeul = c("la seule version possible");
  M.sfx("pencil", tSun, -10);
  M.sfx("swell", tSeul - 0.8, -11);
  M.shot({
    t0: c("Mais à partir de 1931") - 0.3, tin: { type: "push", dir: "left", dur: 0.7 }, post: { grain: 0.12 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#12100e", glow: "rgba(179,36,31,0.12)" });
      M.big(ctx, t, t31, "1931", { x: 150, y: 250, size: 130, al: "left", stagger: 0.05 });
      M.txt(ctx, "HADDON SUNDBLOM, ILLUSTRATEUR", 150, 320, { size: 36, w: 900, ls: 2, a: M.p(t, tSun - 0.1, 0.5) });
      M.txt(ctx, "dessine le Père Noël pour la marque, chaque hiver, pendant des années", 152, 370, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("chaque hiver"), 0.5) });
      // les hivers qui s'empilent : une série d'affiches (silhouettes neutres)
      const n = Math.floor(12 * M.p(t, c("pendant des années") - 0.4, 3.0));
      for (let k = 0; k < n; k++) {
        const x = 170 + k * 132, y = 470;
        M.rrect(ctx, x, y, 112, 160, 6, { fill: k % 2 ? "#2a1413" : "#3a1a18", stroke: M.COKE, w: 1.5 });
        M.icon(ctx, "gift", x + 56, y + 62, 46, { col: C.beige, a: 0.8 });
        M.txt(ctx, String(1931 + k * 3), x + 56, y + 142, { size: 18, w: 700, al: "center", col: C.beige });
      }
      const tr = [["ROND", tRond], ["JOVIAL", c("jovial")], ["CHALEUREUX", c("chaleureux")], ["UNE BOUTEILLE À LA MAIN", c("une bouteille à la main")]];
      tr.forEach(([w, tm], i) => M.txt(ctx, w, 170 + [0, 220, 470, 880][i], 740, { size: 36, w: 900, ls: 2, col: i === 3 ? M.COKE : C.white, a: M.p(t, tm - 0.1, 0.4) }));
      const as = M.p(t, tSeul - 0.3, 0.5);
      if (as > 0) {
        ctx.save(); ctx.fillStyle = `rgba(12,10,10,${0.8 * as})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "UNE IMAGE TELLEMENT RÉPÉTÉE…", M.W / 2, 440, { size: 40, w: 300, ls: 4, al: "center", col: C.beige, a: as });
        M.txt(ctx, "LA SEULE VERSION POSSIBLE", M.W / 2, 560, { size: 84, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tSeul, 0.4) });
      }
    },
  });

  // 9.4 — Plus fort que l'avoir inventé : créer ≠ absorber ---------------------------------------------------------------------
  const tFort = c("presque plus fort"), tCre = c("n'a pas créé ce symbole"), tAbs = c("elle l'a absorbé"), tPer = c("sont persuadés");
  M.sfx("whoosh_soft", tFort - 0.4, -10);
  M.sfx("impact", tAbs + 0.2, -8);
  M.shot({
    t0: tFort - 0.6, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "PRESQUE PLUS FORT QUE DE L'AVOIR INVENTÉ", M.W / 2, 220, { size: 42, w: 900, ls: 2, al: "center", a: M.p(t, tFort, 0.5) });
      const ac = M.p(t, tCre - 0.2, 0.5);
      M.txt(ctx, "CRÉÉ", 560, 520, { size: 110, w: 900, ls: 6, al: "center", col: C.dim, a: ac });
      M.line(ctx, 400, 490, 400 + 320 * M.p(t, tCre + 0.6, 0.4), 490, { col: M.COKE, w: 8, a: ac });
      const aa = M.p(t, tAbs - 0.1, 0.5, M.e.outBack);
      M.txt(ctx, "ABSORBÉ", 1360, 520, { size: 110, w: 900, ls: 6, al: "center", col: M.COKE, a: aa });
      // un symbole (cercle beige) avalé par un cercle rouge
      const m = M.p(t, tAbs, 1.4, M.e.inOutCubic);
      M.circle(ctx, 1360 - 140 + 140 * m, 680, 40 * (1 - 0.6 * m), { fill: C.beige, a: aa });
      M.circle(ctx, 1360 + 90 - 90 * m, 680, 60, { stroke: M.COKE, w: 4, a: aa });
      M.txt(ctx, "au point que des millions de gens sont persuadés qu'il lui appartient", M.W / 2, 840, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tPer - 0.4, 0.5) });
    },
  });

  // 9.5 — 1971 : une colline près de Rome ; jeunes du monde entier ; guerre du Vietnam ; tournage = enfer ----------------------------
  const tVie = c("En pleine guerre du Vietnam"), tEnf = c("Le tournage est un enfer"), tPlu = c("La pluie"), tAct = c("une actrice principale");
  M.sfx("rain", tPlu - 0.1, -14, { len: 4, fo: 1.5 });
  M.sfx("glitch", tAct + 0.4, -12);
  M.shot({
    t0: c("Et la marque va encore plus loin") - 0.3, tin: { type: "zoom", dur: 0.8 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { base: "#101214" });
      const am = M.env(t, s.t0, tCol + 2.8, 0.5, 0.6);
      if (am > 0) {
        const cam = M.camPath(t, [[s.t0, M.cam(12, 45, 5000)], [tCol + 0.3, M.cam(12.5, 41.9, 30000)]], M.e.inOutCubic);
        ctx.save(); ctx.globalAlpha *= am; M.map(ctx, cam, { hl: { [M.ID.IT]: "#2f3a33" } }); ctx.restore();
        const [x, y] = M.proj(...M.CITY.rome, cam);
        M.pin(ctx, x, y, t, tCol + 0.3, { label: "UNE COLLINE PRÈS DE ROME", sub: "1971", size: 30, a: am });
      }
      const ah = M.p(t, tCol + 2.4, 0.7);
      if (ah > 0) {
        // la colline et les jeunes (silhouettes neutres, couleurs du monde)
        ctx.save(); ctx.globalAlpha *= ah;
        const g = ctx.createLinearGradient(0, 500, 0, M.H); g.addColorStop(0, "#2d4a34"); g.addColorStop(1, "#16241a");
        ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 760); ctx.quadraticCurveTo(M.W / 2, 470, M.W, 760); ctx.lineTo(M.W, M.H); ctx.lineTo(0, M.H); ctx.fill();
        const cols = ["#e8c36a", "#d9774b", "#7fb0d6", "#c8b99d", "#e2e2e2", "#b3241f", "#8fc58a"];
        const n = Math.floor(40 * M.p(t, c("des jeunes venus du monde entier") - 0.3, 2.5));
        for (let k = 0; k < n; k++) {
          const x = 300 + k * 33, u = x / M.W, y = 760 - 580 * u * (1 - u) + 4;
          M.circle(ctx, x, y - 34, 9, { fill: cols[k % 7] });
          M.rrect(ctx, x - 10, y - 24, 20, 30, 6, { fill: cols[k % 7] });
        }
        ctx.restore();
        M.txt(ctx, "ILS CHANTENT QU'ILS AIMERAIENT OFFRIR UN COCA-COLA AU MONDE ENTIER", M.W / 2, 200, { size: 32, w: 900, ls: 1, al: "center", a: M.p(t, c("qui chantent ensemble") - 0.2, 0.5), shadow: 10 });
        M.txt(ctx, "EN PLEINE GUERRE DU VIETNAM", M.W / 2, 270, { size: 34, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tVie, 0.4), shadow: 10 });
      }
      const ae = M.p(t, tEnf - 0.1, 0.4);
      if (ae > 0) {
        ctx.save(); ctx.fillStyle = `rgba(10,12,14,${0.7 * ae})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.bubbles(ctx, t * 3, 0, 0, M.W, M.H, { n: 120, a: 0.25 * M.p(t, tPlu, 0.5), col: "#9fb3c8", seed: 3 });
        M.txt(ctx, "LE TOURNAGE EST UN ENFER", M.W / 2, 430, { size: 70, w: 900, ls: 4, al: "center", a: ae });
        M.facts(ctx, t, [["cloud-rain", "LA PLUIE", tPlu], ["user-round", "L'ACTRICE PRINCIPALE LÂCHE AU DERNIER MOMENT", tAct, true]], 380, 560, { size: 34, step: 100 });
      }
    },
  });

  // 9.6 — Triomphe : 100 000 lettres. 100 000 lettres. Elle vend la paix dans le monde ---------------------------------------
  const tTri = c("c'est un triomphe"), tL1 = c("plus de 100") + 0.2, tL2 = c("pour une publicité") - 1.0, tPaix = c("Elle vend la paix");
  M.sfx("crowd", tTri - 0.2, -12, { len: 3, fo: 1 });
  M.sfx("paper", tL1 - 0.1, -10);
  M.sfx("impact_big", tL2 + 0.2, -6);
  M.sfx("swell", tPaix - 0.8, -9);
  M.shot({
    t0: c("Mais quand la publicité passe") - 0.3, tin: { type: "push", dir: "up", dur: 0.7 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(220,170,90,0.10)" });
      M.txt(ctx, "AUX ÉTATS-UNIS : UN TRIOMPHE", M.W / 2, 200, { size: 40, w: 900, ls: 4, al: "center", a: M.p(t, tTri - 0.2, 0.5) });
      // pluie d'enveloppes
      const n = Math.floor(160 * M.p(t, tL1 - 0.2, 3.5)), r = M.rng(5);
      for (let k = 0; k < n; k++) {
        const x = 120 + r() * 1680, y = 260 + r() * 560, rot = (r() - 0.5) * 0.8;
        ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha *= 0.35 * (1 - M.p(t, tPaix - 0.4, 0.5) * 0.7);
        M.icon(ctx, "mail", 0, 0, 40, { col: C.beige }); ctx.restore();
      }
      const al = M.p(t, tL1 - 0.2, 0.5);
      M.counter(ctx, 0, 100000, M.p(t, tL1 - 0.2, 1.4, M.e.outQuart), M.W / 2, 560, { size: 170, w: 900, al: "center", pre: "+ ", a: al * (1 - M.p(t, tPaix - 0.4, 0.4)), shadow: 20 });
      M.txt(ctx, "LETTRES… POUR UNE PUBLICITÉ", M.W / 2, 650, { size: 44, w: 900, ls: 4, al: "center", col: M.COKE, a: M.p(t, tL2 + 0.3, 0.4) * (1 - M.p(t, tPaix - 0.4, 0.4)), shadow: 12 });
      const ap = M.p(t, tPaix - 0.3, 0.5);
      if (ap > 0) {
        M.txt(ctx, "PAS DU SUCRE. PAS DES BULLES.", M.W / 2, 440, { size: 44, w: 300, ls: 4, al: "center", col: C.beige, a: ap });
        M.chars(ctx, "LA PAIX DANS LE MONDE", M.W / 2, 580, t, tPaix + 0.2, { size: 96, w: 900, ls: 4, al: "center", stagger: 0.03 });
        M.txt(ctx, "rien que ça", M.W / 2, 660, { size: 34, w: 500, fam: "t", al: "center", col: C.grey, a: M.p(t, c("Rien que ça"), 0.4) });
      }
    },
  });

  // 9.7 — Qu'est-ce que vous achetez ? sucre, bulles, ou un petit bout de Noël… ; rappel ------------------------------------------
  const tAch = c("qu'est-ce que vous achetez"), tBout = c("un petit bout de Noël"), t100 = c("100 ans"), tRap = c("Pour rappel");
  M.sfx("can_open", c("quand vous ouvrez une canette") + 0.2, -8);
  M.sfx("fizz", c("quand vous ouvrez une canette") + 0.5, -12, { len: 2.5, fo: 1 });
  M.sfx("stamp_big", tRap + 0.05, -6);
  M.shot({
    t0: c("Donc, quand vous ouvrez") - 0.3, tin: { type: "fade", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t);
      M.can(ctx, 520, 520, 1.1, { label: "", a: M.p(t, c("quand vous ouvrez une canette") - 0.2, 0.5) });
      M.bubbles(ctx, t, 420, 200, 200, 230, { n: 26, a: 0.6 * M.p(t, c("quand vous ouvrez une canette") + 0.4, 0.6), seed: 2 });
      M.txt(ctx, "QU'EST-CE QUE VOUS ACHETEZ ?", 820, 300, { size: 52, w: 900, ls: 2, a: M.p(t, tAch - 0.2, 0.5) });
      const opts = [["DU SUCRE ?", c("Du sucre"), C.dim], ["DES BULLES ?", c("des bulles", { after: tAch }), C.dim],
        ["UN PETIT BOUT DE NOËL, DE VACANCES,", tBout, C.white], ["D'HARMONIE UNIVERSELLE…", c("harmonie universelle"), C.white]];
      opts.forEach(([s, tm, col], i) => M.txt(ctx, s, 820, 420 + i * 70 + (i === 3 ? -20 : 0), { size: i >= 2 ? 34 : 40, w: 900, ls: 1, col, a: M.p(t, tm - 0.1, 0.4) }));
      M.txt(ctx, "… que la marque a mis 100 ans à coller à ce liquide", 822, 690, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, t100 - 0.6, 0.5) });
      M.rappel(ctx, t, tRap, "", 520);
    },
  });
})();
