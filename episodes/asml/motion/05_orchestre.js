// PARTIE 05 — LE CHEF D'ORCHESTRE : ASML ne fabrique pas la plupart des pièces ; Zeiss ; ~5 000 fournisseurs ;
// concevoir, faire travailler ensemble, assembler ; 2016 : près d'un quart de Zeiss SMT ; 2003 : l'immersion.
/* global M */
(() => {
  const C = M.C, c = M.cues("05"), S = M.scene["05"];
  const tE = M.enterPart("05");

  // 5.1 — La machine éclatée : les pièces viennent d'ailleurs ---------------------------------------------------------------------
  const tPie = c("la plupart des pièces"), tLen = c("Les lentilles et les miroirs"), tUni = c("uniquement Zeiss"), tLas = c("Les lasers"),
    tMot = c("les moteurs"), tCap = c("les capteurs"), tMec = c("les pièces mécaniques"), tMil = c("des milliers d'entreprises");
  M.sfx("whoosh_soft", tPie, -11);
  [tLen, tLas, tMot, tCap, tMec].forEach((x) => M.sfx("pop", x, -12));
  const PARTS = [["search", "LENTILLES ET MIROIRS", "Zeiss · Allemagne", tLen, -1, -1, true], ["zap", "LASERS", "", tLas, 1, -1],
    ["cog", "MOTEURS", "", tMot, -1, 1], ["gauge", "CAPTEURS", "", tCap, 1, 1], ["box", "PIÈCES MÉCANIQUES", "", tMec, 0, 1.3]];
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "ASML NE FABRIQUE PAS LA PLUPART DES PIÈCES", M.W / 2, 170, { size: 44, w: 900, ls: 2, al: "center", a: M.p(t, tE, 0.5) });
      const cx = M.W / 2, cy = 500;
      M.machine(ctx, cx, cy + 40, 0.45, t, { a: 0.9, l1: "", l2: "", l3: "" });
      PARTS.forEach(([ic, l, sub, tm, dx, dy, red]) => {
        const p = M.p(t, tm - 0.2, 0.7, M.e.outCubic), x = cx + dx * 560 * p, y = cy + dy * 230 * p;
        if (p <= 0) return;
        M.line(ctx, cx, cy, x, y, 1, { col: red ? C.red : C.dim, w: 2, a: p, dash: [6, 6] });
        M.circle(ctx, x, y, 52, { fill: red ? C.red : "#1d1d1d", stroke: red ? C.red : "#4a4844", w: 2, a: p });
        M.icon(ctx, ic === "cog" ? "layers" : ic, x, y, 50, { col: C.white, a: p });
        M.txt(ctx, l, x, y + 90, { size: 28, w: 900, ls: 2, al: "center", a: p });
        if (sub) M.txt(ctx, sub, x, y + 125, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tUni - 0.5, 0.5) });
      });
      M.txt(ctx, "… et uniquement Zeiss", 400, 440, { size: 30, w: 800, al: "center", col: C.red, a: M.p(t, tUni, 0.5) });
      M.txt(ctx, "DES MILLIERS D'ENTREPRISES DIFFÉRENTES", M.W / 2, 215, { size: 28, w: 900, ls: 3, al: "center", col: C.beige, a: M.p(t, tMil, 0.5) });
    },
  });

  // 5.2 — ~5 000 fournisseurs ; son métier : concevoir, faire travailler tout le monde ensemble, assembler ----------------------------
  const t5k = c("environ 5 000 fournisseurs"), tCon = c("concevoir la machine"), tTra = c("faire travailler"), tAss = c("d'assembler le tout");
  M.sfx("data", t5k, -12); M.sfx("tick_roll", t5k + 0.2, -14, { len: 1.5 });
  M.shot({
    t0: c("Aujourd'hui, ASML travaille") - 0.3, tin: { type: "zoom", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0d0d" });
      const cx = 620, cy = 500, p = M.p(t, t5k - 0.3, 2.0, M.e.outCubic), r = M.rng(11);
      for (let i = 0; i < 420; i++) {                                            // nuage de fournisseurs (1 point ≈ 12)
        const ang = r() * Math.PI * 2, d = 110 + Math.sqrt(r()) * 330, k = i / 420;
        if (k > p) continue;
        const x = cx + Math.cos(ang) * d, y = cy + Math.sin(ang) * d * 0.8;
        if (i % 9 === 0) M.line(ctx, cx, cy, x, y, 1, { col: "rgba(200,185,157,.08)", w: 1 });
        M.circle(ctx, x, y, 3, { fill: i % 37 === 0 ? C.red : C.beige, a: 0.75 });
      }
      M.circle(ctx, cx, cy, 80, { fill: C.red });
      M.txt(ctx, "ASML", cx, cy + 14, { size: 40, w: 900, ls: 4, al: "center" });
      M.counter(ctx, 0, 5000, M.p(t, t5k, 1.6), 1180, 400, { size: 150, w: 900, pre: "≈ ", a: M.p(t, t5k - 0.1, 0.3) });
      M.txt(ctx, "FOURNISSEURS", 1185, 470, { size: 44, w: 800, ls: 6, a: M.p(t, t5k + 0.3, 0.5) });
      M.facts(ctx, t, [["pencil", "CONCEVOIR LA MACHINE", tCon], ["users", "FAIRE TRAVAILLER TOUT LE MONDE", tTra], ["boxes", "ASSEMBLER LE TOUT", tAss, true]], 1180, 600, { size: 34, step: 82 });
      M.source(ctx, "Source : ASML (environ 5 000 fournisseurs)", M.p(t, t5k, 0.5));
    },
  });

  // 5.3 — Un chef d'orchestre plutôt qu'un musicien. Risqué ? C'est sa force : le meilleur spécialiste de chaque pièce --------------
  const tChef = c("Un chef d'orchestre"), tRis = c("Ça paraît risqué"), tFor = c("c'est sa force"), tConc = c("Pendant que ses concurrents"),
    tSpe = c("le meilleur spécialiste"), tSec = c("ses risques et ses secrets");
  M.sfx("impact_soft", tChef + 0.3, -9); M.sfx("stamp", tFor + 0.2, -9);
  M.shot({
    t0: tChef - 0.4, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.08)" });
      const a1 = 1 - M.p(t, tConc - 0.3, 0.4);
      if (a1 > 0) {
        M.icon(ctx, "music", M.W / 2, 340, 170, { col: C.beige, a: M.p(t, tChef, 0.5) * a1 });
        M.txt(ctx, "UN CHEF D'ORCHESTRE", M.W / 2, 560, { size: 80, w: 900, ls: 4, al: "center", a: M.p(t, tChef, 0.5) * a1 });
        M.txt(ctx, "plutôt qu'un musicien", M.W / 2, 625, { size: 36, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tChef + 0.6, 0.5) * a1 });
        M.txt(ctx, "RISQUÉ ?", 700, 780, { size: 54, w: 900, ls: 4, al: "center", col: C.grey, a: M.p(t, tRis, 0.4) * a1 });
        M.stampTxt(ctx, t, tFor, "SA FORCE", 1230, 770, { size: 58, a: a1 });
      }
      const a2 = M.p(t, tConc - 0.2, 0.5);
      if (a2 > 0) {
        M.card(ctx, 160, 300, 760, 420, a2);
        M.kicker(ctx, "LES CONCURRENTS", 200, 370, a2);
        M.txt(ctx, "TOUT FAIRE", 200, 480, { size: 70, w: 900, ls: 2, col: C.grey, a: a2 });
        M.txt(ctx, "EUX-MÊMES", 200, 560, { size: 70, w: 900, ls: 2, col: C.grey, a: a2 });
        const a3 = M.p(t, tSpe - 0.2, 0.5);
        M.card(ctx, 1000, 300, 760, 420, a3, { accent: C.red });
        M.kicker(ctx, "ASML", 1040, 370, a3);
        M.txt(ctx, "LE MEILLEUR", 1040, 480, { size: 70, w: 900, ls: 2, a: a3 });
        M.txt(ctx, "DE CHAQUE PIÈCE", 1040, 560, { size: 70, w: 900, ls: 2, col: C.red, a: a3 });
        M.txt(ctx, "et partager avec lui risques et secrets", 1042, 640, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, tSec, 0.5) });
      }
    },
  });

  // 5.4 — 2016 : près d'un quart de la branche de Zeiss qui fabrique ses optiques ---------------------------------------------------
  const tLien = c("Le lien avec Zeiss"), t16 = c("en 2016"), tQua = c("près d'un quart"), tVit = c("aller vite");
  M.sfx("lock_click", tQua + 0.3, -8);
  M.shot({
    t0: tLien - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "UN LIEN TELLEMENT ÉTROIT…", 150, 230, { size: 40, w: 700, fam: "t", ls: 4, col: C.beige, a: M.p(t, tLien, 0.5) });
      M.txt(ctx, "2016", 150, 360, { size: 110, w: 900, ls: 6, a: M.p(t, t16, 0.5) });
      const p = M.p(t, tQua, 1.0, M.e.outCubic);
      M.circle(ctx, 1340, 500, 250, { fill: "#1b1b1b", stroke: "#3a3a3a", w: 2, a: M.p(t, t16, 0.5) });
      ctx.save(); ctx.globalAlpha *= M.p(t, tQua - 0.1, 0.3); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(1340, 500);
      ctx.arc(1340, 500, 250, -Math.PI / 2, -Math.PI / 2 + 0.249 * Math.PI * 2 * p); ctx.closePath(); ctx.fill(); ctx.restore();
      M.txt(ctx, "CARL ZEISS SMT", 1340, 810, { size: 34, w: 900, ls: 4, al: "center", a: M.p(t, t16, 0.5) });
      M.txt(ctx, "la branche qui fabrique les optiques", 1340, 850, { size: 24, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, t16 + 0.4, 0.5) });
      M.txt(ctx, "24,9 %", 150, 520, { size: 120, w: 900, ls: 2, col: C.red, a: M.p(t, tQua, 0.5) });
      M.txt(ctx, "achetés par ASML : près d'un quart", 155, 580, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tQua + 0.3, 0.5) });
      M.txt(ctx, "→ ALLER VITE. TRÈS VITE.", 150, 720, { size: 48, w: 900, ls: 3, a: M.p(t, tVit, 0.5) });
      M.source(ctx, "Source : ASML, 2016 (24,9 % de Carl Zeiss SMT)", M.p(t, tQua, 0.5));
    },
  });

  // 5.5 — 2003 : une fine couche d'eau entre la lentille et la galette → lithographie à immersion ; début 2006 : 13 livrées --------------
  const t03 = c("En 2003"), tFol = c("une idée qui paraît folle"), tEau = c("une fine couche d'eau"), tCou = c("L'eau courbe la lumière"), tImm = c("la lithographie à immersion"),
    t06 = c("Début 2006"), t13 = c("13", { after: t06 });
  M.sfx("drip", tEau, -14, { len: 1.6 }); M.sfx("impact", t13 + 0.3, -9);
  M.shot({
    t0: t03 - 0.3, tin: { type: "push", dir: "up", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0d0e10" });
      M.txt(ctx, "2003", 150, 230, { size: 90, w: 900, ls: 6, a: M.p(t, t03, 0.5) });
      M.txt(ctx, "UNE IDÉE QUI PARAÎT FOLLE", 155, 295, { size: 32, w: 700, fam: "t", ls: 5, col: C.beige, a: M.p(t, tFol, 0.5) });
      const X = 1300;
      ctx.save(); ctx.globalAlpha *= M.p(t, t03, 0.6); ctx.strokeStyle = C.beige; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(X, 430, 260, 70, 0, 0, Math.PI); ctx.stroke(); ctx.beginPath(); ctx.moveTo(X - 260, 430); ctx.lineTo(X + 260, 430); ctx.stroke(); ctx.restore();
      M.txt(ctx, "LENTILLE", X + 290, 450, { size: 24, w: 700, fam: "t", ls: 3, col: C.beige, a: M.p(t, t03, 0.5) });
      const aw = M.p(t, tEau - 0.1, 0.8);
      M.rrect(ctx, X - 220, 505, 440 * aw, 50, 4, { fill: "rgba(120,160,200,.35)" });
      M.txt(ctx, "EAU", X + 290, 538, { size: 26, w: 900, ls: 3, col: "#9cc3e0", a: aw });
      M.rrect(ctx, X - 330, 555, 660, 34, 6, { fill: "#55525a", a: M.p(t, t03, 0.5) });
      M.txt(ctx, "GALETTE DE SILICIUM", X, 630, { size: 24, w: 700, fam: "t", ls: 3, col: C.grey, a: M.p(t, t03, 0.5) });
      const ab = M.p(t, tCou - 0.2, 1.0);                                          // faisceau qui se resserre dans l'eau
      ctx.save(); ctx.globalAlpha *= 0.4 * ab; ctx.fillStyle = M.LIGHT;
      ctx.beginPath(); ctx.moveTo(X - 120, 470); ctx.lineTo(X + 120, 470); ctx.lineTo(X + 70, 505); ctx.lineTo(X - 70, 505); ctx.fill();
      ctx.beginPath(); ctx.moveTo(X - 70, 505); ctx.lineTo(X + 70, 505); ctx.lineTo(X + 14, 555); ctx.lineTo(X - 14, 555); ctx.fill(); ctx.restore();
      M.txt(ctx, "→ on grave encore plus fin", X, 700, { size: 30, w: 600, fam: "t", al: "center", col: M.LIGHT, a: ab });
      M.txt(ctx, "LA LITHOGRAPHIE À IMMERSION", 150, 450, { size: 40, w: 900, ls: 2, a: M.p(t, tImm, 0.5) });
      const a6 = M.p(t, t06 - 0.1, 0.5);
      M.txt(ctx, "DÉBUT 2006", 150, 640, { size: 36, w: 700, fam: "t", ls: 5, col: C.beige, a: a6 });
      M.counter(ctx, 0, 13, M.p(t, t13, 0.8), 150, 790, { size: 140, w: 900, col: C.red, a: a6 });
      M.txt(ctx, "MACHINES DÉJÀ LIVRÉES", 330, 780, { size: 34, w: 800, ls: 3, a: M.p(t, t13 + 0.3, 0.5) });
      M.source(ctx, "Sources : ASML 2003 ; Photonics Online 2006", a6);
    },
  });

  // 5.6 — Les clients suivent… mais l'eau ne suffira pas. Il faut changer de lumière -------------------------------------------------
  const tCli = c("Les clients suivent"), tTer = c("perdre du terrain"), tSuf = c("l'eau ne suffira"), tCha = c("changer de lumière"), tFolle = c("la plus folle");
  M.sfx("riser", tCha - 0.8, -11, { len: 3, fo: 0.5 }); M.sfx("impact_big", tFolle + 0.4, -7);
  M.shot({
    t0: tCli - 0.3, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.08)" });
      const a1 = 1 - M.p(t, tSuf - 0.3, 0.4);
      ctx.save(); ctx.globalAlpha *= a1;
      M.facts(ctx, t, [["trending-up", "LES CLIENTS SUIVENT", tCli], ["trending-down", "LES CONCURRENTS PERDENT DU TERRAIN", tTer]], 160, 420, { size: 50, step: 130, w: 900 });
      ctx.restore();
      M.veil(ctx, 1 - a1, { max: 0.97 });
      const a2 = M.p(t, tSuf - 0.2, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "L'EAU NE SUFFIRA PAS LONGTEMPS", M.W / 2, 380, { size: 44, w: 600, ls: 5, al: "center", col: C.beige, a: a2 });
        M.chars(ctx, "IL FAUT CHANGER", M.W / 2, 540, t, tCha - 0.3, { size: 96, w: 900, ls: 6, al: "center", stagger: 0.03 });
        M.chars(ctx, "DE LUMIÈRE", M.W / 2, 660, t, tCha + 0.2, { size: 96, w: 900, ls: 6, al: "center", stagger: 0.03, col: M.LIGHT });
        M.glow(ctx, M.W / 2, 620, 500, "rgba(217,201,242,.12)", M.p(t, tCha, 1));
      }
    },
  });
})();
