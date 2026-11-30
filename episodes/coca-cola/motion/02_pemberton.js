// PARTIE 02 — JOHN PEMBERTON : 1886, Americana sépia, le Far West de la santé, le nom et le logo.
/* global M */
(() => {
  const C = M.C, c = M.cues("02"), S = M.scene["02"];
  M.music("pemberton", S.start + 3.4, M.scene["03"].start + 1, -2, 1.5, 1.5);
  const V = (ctx, t, a = 0.8) => M.look(ctx, "vintage", t, a);
  const P = { grain: 0.13 };

  // 2.1 — Joueur 1 : John Pemberton -------------------------------------------------------------------------------
  const t0 = S.start + 3.9;
  const bio = [["swords", "ANCIEN SOLDAT CONFÉDÉRÉ", c("Ancien soldat")], ["heart-pulse", "BLESSÉ PENDANT LA GUERRE DE SÉCESSION", c("il a été blessé")],
    ["syringe", "DÉPENDANT À LA MORPHINE", c("dépendant à la morphine"), true], ["flask-conical", "IL CHERCHE DES REMÈDES", c("chercher des remèdes")]];
  M.sfx("whoosh_soft", t0 - 0.3, -9);
  bio.forEach((b) => M.sfx("paper", b[2], -12));
  M.shot({
    t0, tin: { type: "black", dur: 0.8 }, post: P,
    draw(ctx, t) {
      M.bg(ctx, t); M.dust(ctx, t, { n: 50, a: 0.25 });
      M.player(ctx, t, c("Le premier joueur"), 1, "JOHN PEMBERTON", "pharmacien à Atlanta", 160, 200);
      M.txt(ctx, "PAS LE PROFIL IDÉAL POUR BÂTIR UN EMPIRE", 165, 530, { size: 30, w: 700, ls: 3, col: C.beige, a: M.p(t, c("pas le profil idéal"), 0.5) });
      M.facts(ctx, t, bio, 1000, 250, { size: 32, step: 110 });
      M.chapter(ctx, t, t0 + 0.1, 1, "Le premier joueur");
      V(ctx, t);
    },
  });

  // 2.2 — Le Far West de la santé ----------------------------------------------------------------------------------
  const tEp = c("comprendre l'époque"), tFW = c("le Far West de la santé");
  const claims = [["LA FATIGUE", c("la fatigue")], ["LES MAUX DE TÊTE", c("les maux de tête")], ["LA NERVOSITÉ", c("la nervosité")], ["LA TRISTESSE", c("la tristesse")]];
  const lab = ["TONIQUE", "ÉLIXIR", "SIROP MIRACLE", "TONIQUE", "ÉLIXIR", "BAUME", "SIROP", "ÉLIXIR"];
  claims.forEach((k) => M.sfx("stamp", k[1], -12));
  M.sfx("impact", tFW + 0.3, -9);
  M.shot({
    t0: tEp - 0.3, tin: { type: "push", dir: "left", dur: 0.7 }, post: P,
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#141210" });
      // étagère de pharmacie : flacons étiquetés
      for (let row = 0; row < 2; row++) {
        M.rrect(ctx, 120, 420 + row * 230, 1000, 14, 2, { fill: "#3a2e22" });
        for (let k = 0; k < 8; k++) {
          const i = row * 8 + k, x = 170 + k * 120, h = 120 + (i * 37) % 60, y = 420 + row * 230;
          const a = M.p(t, tEp + 0.1 * i, 0.4);
          ctx.save(); ctx.globalAlpha *= a;
          ctx.fillStyle = ["#5a3b22", "#2e3b2a", "#4a2622", "#3b3324"][i % 4];
          ctx.beginPath(); ctx.roundRect(x - 34, y - h, 68, h, 8); ctx.fill();
          ctx.fillRect(x - 12, y - h - 26, 24, 28);
          ctx.fillStyle = "#e9dcc2"; ctx.fillRect(x - 28, y - h * 0.62, 56, 34);
          ctx.restore();
          M.txt(ctx, lab[k], x, y - h * 0.62 + 22, { size: 11, w: 800, al: "center", col: "#3a2a1a", a });
        }
      }
      M.txt(ctx, "MÉDICAMENTS BREVETÉS", 120, 200, { size: 44, w: 900, ls: 3, a: M.p(t, c("médicaments brevetés"), 0.5) });
      M.txt(ctx, "toniques · élixirs · sirops miracles", 122, 250, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("des toniques"), 0.5) });
      M.txt(ctx, "ILS PROMETTENT DE SOIGNER :", 1270, 300, { size: 26, w: 700, ls: 3, col: C.beige, a: M.p(t, c("promettent de soigner"), 0.5) });
      claims.forEach(([s, tm], i) => M.stampTxt(ctx, t, tm, s, 1520, 400 + i * 110, { size: 40, rot: -0.06 + (i % 2) * 0.1 }));
      const af = M.p(t, tFW - 0.2, 0.6);
      if (af > 0) {
        ctx.save(); ctx.fillStyle = `rgba(14,12,10,${0.75 * af})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.chars(ctx, "LE FAR WEST", M.W / 2, 500, t, tFW - 0.1, { size: 130, w: 900, ls: 10, al: "center", stagger: 0.05 });
        M.chars(ctx, "DE LA SANTÉ", M.W / 2, 620, t, tFW + 0.3, { size: 80, w: 300, ls: 14, al: "center", stagger: 0.05, col: C.beige });
        M.txt(ctx, "personne ne vérifie ce qu'il y a dedans", M.W / 2, 700, { size: 30, w: 500, fam: "t", al: "center", col: C.grey, a: af });
      }
      V(ctx, t);
    },
  });

  // 2.3 — Vin à la coca → prohibition ---------------------------------------------------------------------------------
  const tVin = c("Pemberton, lui, s'inspire"), tPro = c("vote l'interdiction");
  M.sfx("whoosh_soft", tVin - 0.4, -10);
  M.sfx("stamp_big", tPro + 0.4, -5);
  M.shot({
    t0: tVin - 0.3, tin: { type: "zoom", dur: 0.7 }, post: P,
    draw(ctx, t, s) {
      M.bg(ctx, t);
      const cam = M.camPath(t, [[s.t0, M.cam(-30, 42, 2600)], [s.t1, M.cam(-40, 40, 2400)]], M.e.inOutSine);
      M.map(ctx, cam, { hl: { [M.ID.FR]: "#3a2f24", [M.ID.US]: "#3a2f24" }, land: "#1c1a18" });
      M.route(ctx, cam, [2.35, 48.86], M.CITY.atlanta, M.p(t, c("très à la mode en Europe"), 1.4), { col: C.beige, w: 3, dash: [8, 8], bend: -0.25, arrow: true });
      const [ex, ey] = M.proj(2.35, 48.86, cam), [ax, ay] = M.proj(...M.CITY.atlanta, cam);
      M.txt(ctx, "EUROPE", ex, ey - 30, { size: 26, w: 800, ls: 4, al: "center", col: C.beige, a: M.p(t, s.t0 + 0.3, 0.5), shadow: 8 });
      M.pin(ctx, ax, ay, t, s.t0 + 0.5, { col: M.COKE, label: "ATLANTA", size: 26, al: "right", dx: -18 });
      const aw = M.p(t, c("un vin à la coca") - 0.2, 0.5, M.e.outBack);
      M.card(ctx, 1180, 560, 560, 230, aw, { accent: M.COKE });
      M.icon(ctx, "wine", 1290, 675, 100, { col: C.white, a: aw });
      M.txt(ctx, "VIN À LA COCA", 1370, 665, { size: 44, w: 900, ls: 2, a: aw });
      M.txt(ctx, "sa propre version", 1372, 712, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, c("sa propre version"), 0.5) });
      M.txt(ctx, "1886", 1460, 500, { size: 70, w: 900, al: "center", col: M.COKE, a: M.p(t, tPro - 1.2, 0.5), shadow: 12 });
      M.stampTxt(ctx, t, tPro + 0.4, "ALCOOL INTERDIT", 1460, 680, { size: 50 });
      V(ctx, t);
    },
  });

  // 2.4 — Sirop + eau gazeuse, au verre ------------------------------------------------------------------------------
  const tRes = c("Ce qui reste"), tMel = c("eau gazeuse"), tVer = c("au verre");
  M.sfx("fizz", tMel - 0.2, -10);
  M.shot({
    t0: tRes - 0.3, tin: { type: "fade", dur: 0.6 }, post: P,
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(200,185,157,0.12)" });
      const X = M.W / 2, Y = 640;
      // verre qui se remplit : sirop puis eau gazeuse
      const fs = M.p(t, tRes + 0.4, 1.2), fw = M.p(t, tMel - 0.2, 1.6);
      ctx.save(); ctx.beginPath(); ctx.moveTo(X - 130, Y - 330); ctx.lineTo(X + 130, Y - 330); ctx.lineTo(X + 100, Y); ctx.lineTo(X - 100, Y); ctx.closePath(); ctx.clip();
      const lvl = Y - 300 * (0.25 * fs + 0.7 * fw);
      ctx.fillStyle = "#3b1a0e"; ctx.fillRect(X - 140, lvl, 280, Y - lvl);
      ctx.fillStyle = "rgba(255,240,220,.12)"; ctx.fillRect(X - 140, lvl, 280, 8);
      ctx.restore();
      M.bubbles(ctx, t, X - 100, lvl, 200, Y - lvl, { n: 45, a: fw });
      ctx.save(); ctx.strokeStyle = C.white; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X - 130, Y - 330); ctx.lineTo(X - 100, Y); ctx.lineTo(X + 100, Y); ctx.lineTo(X + 130, Y - 330); ctx.stroke(); ctx.restore();
      M.txt(ctx, "SIROP", X - 360, 450, { size: 54, w: 900, ls: 4, al: "center", a: M.p(t, c("un sirop"), 0.5) });
      M.txt(ctx, "+", X - 230, 450, { size: 54, w: 300, al: "center", col: C.beige, a: M.p(t, tMel - 0.3, 0.4) });
      M.txt(ctx, "EAU GAZEUSE", X + 380, 450, { size: 54, w: 900, ls: 4, al: "center", a: M.p(t, tMel - 0.2, 0.5) });
      M.txt(ctx, "VENDU AU VERRE, AU COMPTOIR D'UNE PHARMACIE", X, 800, { size: 32, w: 800, ls: 3, al: "center", col: C.beige, a: M.p(t, tVer - 0.1, 0.5) });
      V(ctx, t, 0.6);
    },
  });

  // 2.5 — Frank Robinson : COCA + KOLA, deux C, l'écriture penchée -----------------------------------------------------------
  const tRob = c("Son comptable"), tC = c("deux C"), tLogo = c("il dessine lui-même");
  M.sfx("whoosh_soft", tRob - 0.4, -10);
  M.sfx("pencil", tLogo, -9);
  M.shot({
    t0: tRob - 0.3, tin: { type: "push", dir: "up", dur: 0.7 }, post: P,
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      M.txt(ctx, "FRANK ROBINSON", 150, 180, { size: 46, w: 900, ls: 3, a: M.p(t, c("Frank Robinson"), 0.5) });
      M.txt(ctx, "son comptable", 152, 225, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tRob, 0.5) });
      const a1 = M.p(t, c("la feuille de coca") - 0.1, 0.5, M.e.outBack), a2 = M.p(t, c("la noix de kola") - 0.1, 0.5, M.e.outBack);
      M.icon(ctx, "leaf", 560, 420, 120, { col: C.beige, a: a1 });
      M.txt(ctx, "FEUILLE DE COCA", 560, 530, { size: 30, w: 800, ls: 2, al: "center", a: a1 });
      M.circle(ctx, 1360, 420, 58, { fill: "#5a3b22", a: a2 });
      M.txt(ctx, "NOIX DE KOLA", 1360, 530, { size: 30, w: 800, ls: 2, al: "center", a: a2 });
      // COCA + KOLA → COCA-COLA (K devient C)
      const m = M.p(t, tC - 0.2, 0.8, M.e.inOutCubic);
      const ay = M.p(t, c("deux ingrédients"), 0.5);
      if (ay > 0) {
        const o = { size: 90, w: 900 }, w1 = M.measure(ctx, "COCA-", o), wK = M.measure(ctx, "K", o), wC = M.measure(ctx, "C", o);
        const wl = M.lerp(wK, wC, m), x0 = 560;
        M.txt(ctx, "COCA-", x0, 720, { ...o, a: ay });
        M.txt(ctx, "K", x0 + w1, 720, { ...o, col: C.white, a: ay * (1 - m) });
        M.txt(ctx, "C", x0 + w1, 720, { ...o, col: M.COKE, a: ay * m });
        M.txt(ctx, "OLA", x0 + w1 + wl, 720, { ...o, a: ay });
        M.txt(ctx, "DEUX C, ÇA REND BIEN SUR UNE AFFICHE", 1160, 700, { size: 26, w: 700, ls: 2, col: C.beige, a: M.p(t, tC + 0.2, 0.5) });
      }
      // écriture penchée (style manuscrit, pas le logo officiel)
      const al = M.p(t, tLogo, 2.0, M.e.inOutSine);
      if (al > 0) {
        ctx.save(); ctx.translate(M.W / 2, 860); ctx.transform(1, 0, -0.35, 1, 0, 0);
        ctx.beginPath(); ctx.rect(-500, -90, 1000 * al, 140); ctx.clip();
        M.txt(ctx, "écriture penchée", 0, 0, { size: 84, w: 300, al: "center", col: M.COKE });
        ctx.restore();
      }
      V(ctx, t, 0.5);
    },
  });

  // 2.6 — 1888 : il ne saura jamais ; un ingrédient dans le nom ---------------------------------------------------------------
  const tM = c("meurt en 1888"), tDr = c("revendu ses droits"), tIng = c("un ingrédient");
  M.sfx("drone_low", tM - 0.3, -14);
  M.sfx("riser_short", tIng - 1.0, -10);
  M.shot({
    t0: c("Pemberton, lui, meurt") - 0.3, tin: { type: "black", dur: 0.7 }, post: P,
    draw(ctx, t) {
      M.bg(ctx, t);
      M.big(ctx, t, tM, "1888", { y: 330, size: 160, kicker: "PEMBERTON MEURT" });
      // ses droits, morceau par morceau
      const ad = M.p(t, tDr - 0.2, 0.5), sp = M.p(t, c("morceau par morceau"), 1.6, M.e.inOutCubic);
      for (let k = 0; k < 6; k++) {
        const a0 = -Math.PI / 2 + k * Math.PI / 3, dx = Math.cos(a0 + Math.PI / 6) * 160 * sp, dy = Math.sin(a0 + Math.PI / 6) * 90 * sp;
        ctx.save(); ctx.globalAlpha *= ad * (1 - 0.6 * M.p(t, c("Il ne saura jamais"), 0.8)); ctx.fillStyle = k % 2 ? "#5a2622" : "#3a2f24";
        ctx.beginPath(); ctx.moveTo(M.W / 2 + dx, 560 + dy); ctx.arc(M.W / 2 + dx, 560 + dy, 120, a0, a0 + Math.PI / 3); ctx.closePath(); ctx.fill(); ctx.restore();
      }
      M.txt(ctx, "SES DROITS, REVENDUS MORCEAU PAR MORCEAU", M.W / 2, 790, { size: 30, w: 800, ls: 3, al: "center", col: C.beige, a: M.p(t, c("morceau par morceau"), 0.5) });
      M.txt(ctx, "IL NE SAURA JAMAIS CE QU'IL A LANCÉ", M.W / 2, 860, { size: 30, w: 900, ls: 3, al: "center", a: M.p(t, c("Il ne saura jamais"), 0.5) });
      const ai = M.p(t, tIng - 0.2, 0.6);
      if (ai > 0) {
        ctx.save(); ctx.fillStyle = `rgba(12,12,12,${0.85 * ai})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.txt(ctx, "UN INGRÉDIENT…", M.W / 2, 430, { size: 40, w: 600, fam: "t", ls: 8, al: "center", col: C.beige, a: ai });
        M.txt(ctx, "COCA", M.W / 2 - 150, 620, { size: 170, w: 900, ls: 8, al: "center", col: M.COKE, a: M.p(t, c("celui qui est dans le nom"), 0.5) });
        M.txt(ctx, "-COLA", M.W / 2 + 230, 620, { size: 170, w: 900, ls: 8, al: "center", col: C.dim, a: M.p(t, c("celui qui est dans le nom"), 0.5) });
      }
      V(ctx, t, 0.6);
    },
  });
})();
