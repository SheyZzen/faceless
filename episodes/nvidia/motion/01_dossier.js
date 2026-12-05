// PARTIE 01 — LE DOSSIER : la question à une IA, le bâtiment rempli de machines, 8 puces sur 10, 5 000 milliards,
// « des cartes graphiques pour les jeux vidéo », refrain, ouverture de l'enquête.
/* global M */
(() => {
  const C = M.C, c = M.cues("01"), S = M.scene["01"], G = M.GREEN;

  // 1.1 — Une question à une IA ; réponse en 2 s ; où a-t-elle été calculée ? pas dans le téléphone -----------------
  const tQ = c("posez-lui une question"), tRep = c("La réponse arrive"), tOu = c("où est-ce qu'elle a été calculée"), tTel = c("Pas dans votre téléphone");
  M.sfx("ui_click", tQ, -10);
  M.sfx("typewriter", tQ + 0.1, -14);
  M.sfx("notification", tRep + 0.6, -9);
  M.sfx("riser_short", tOu - 0.2, -12);
  M.sfx("strike", tTel + 0.3, -9);
  M.shot({
    t0: S.start, tin: { type: "black", dur: 0.6 },
    draw(ctx, t) {
      M.desk(ctx, t, { grid: false, glow: "rgba(60,64,58,0.3)" });
      // téléphone générique (aucune interface réelle reproduite)
      const ph = M.p(t, S.start + 0.2, 0.7, M.e.outBack), X = 560, Y = 130;
      ctx.save(); ctx.globalAlpha *= ph;
      M.rrect(ctx, X, Y, 400, 760, 46, { fill: "#141414", stroke: "#3a3835", w: 3 });
      M.rrect(ctx, X + 22, Y + 60, 356, 640, 20, { fill: "#1b1c1b" });
      ctx.restore();
      const q = "Où est-ce qu'on va, avec l'IA ?";
      const nq = Math.floor(q.length * M.p(t, tQ + 0.1, 1.0, M.e.lin));
      if (nq > 0) {
        M.rrect(ctx, X + 90, Y + 110, 270, 90, 18, { fill: "#2b2d2a" });
        M.txt(ctx, q.slice(0, nq), X + 108, Y + 165, { size: 21, w: 600, fam: "t" });
      }
      const ar = M.p(t, tRep + 0.5, 0.4);
      if (ar > 0) {
        M.rrect(ctx, X + 40, Y + 230, 300, 210, 18, { fill: "#1f2a17", a: ar });
        for (let k = 0; k < 5; k++) M.rrect(ctx, X + 62, Y + 262 + k * 32, 250 - (k % 2) * 70, 12, 6, { fill: "#4c5a3e", a: ar });
      }
      // chronomètre 2 s
      const ac = M.env(t, tRep - 0.1, tOu - 0.2, 0.3, 0.3);
      M.counter(ctx, 0, 2, M.p(t, tRep, 1.2, M.e.lin), 1250, 470, { dec: 1, suf: " s", size: 120, w: 900, al: "left", a: ac });
      M.txt(ctx, "POUR LA RÉPONSE", 1255, 530, { size: 30, w: 700, ls: 5, col: C.beige, a: ac });
      // où a-t-elle été calculée ?
      const aw = M.p(t, tOu - 0.1, 0.4);
      M.txt(ctx, "OÙ A-T-ELLE ÉTÉ", 1250, 420, { size: 64, w: 900, ls: 2, a: aw });
      M.txt(ctx, "CALCULÉE ?", 1250, 500, { size: 64, w: 900, ls: 2, col: G, a: aw });
      const ax = M.p(t, tTel + 0.2, 0.35);
      if (ax > 0) {
        M.line(ctx, X - 30, Y + 60, X + 430, Y + 700, ax, { col: M.ACCENT, w: 12 });
        M.txt(ctx, "PAS DANS VOTRE TÉLÉPHONE", 1250, 600, { size: 34, w: 800, ls: 3, col: C.beige, a: ax });
      }
    },
  });

  // 1.2 — Un bâtiment immense rempli de machines ; des puces d'une seule entreprise --------------------------------------
  const tBat = c("Dans un bâtiment immense"), tPuc = c("des puces fabriquées"), tSeule = c("une seule entreprise");
  M.sfx("power_on", tBat - 0.2, -6);
  M.sfx("server_hum", tBat + 1.2, -16, { len: 14, fo: 2 });
  M.sfx("impact_soft", tSeule + 0.3, -8);
  M.shot({
    t0: tBat - 0.3, tin: { type: "zoom", dur: 0.7 },
    draw(ctx, t) {
      ctx.fillStyle = "#070807"; ctx.fillRect(0, 0, M.W, M.H);
      const z = 1 + 0.06 * M.p(t, tBat, 12, M.e.lin);
      ctx.save(); ctx.translate(M.W / 2, M.H / 2); ctx.scale(z, z); ctx.translate(-M.W / 2, -M.H / 2);
      M.servers(ctx, t, M.p(t, tBat, 2.2, M.e.lin));
      ctx.restore();
      M.txt(ctx, "UN BÂTIMENT IMMENSE, QUELQUE PART", M.W / 2, 170, { size: 40, w: 800, ls: 5, al: "center", col: C.beige, a: M.env(t, tBat + 0.3, tPuc - 0.2, 0.5, 0.4) });
      const ap = M.p(t, tPuc - 0.1, 0.6, M.e.outBack);
      if (ap > 0) {
        ctx.save(); ctx.fillStyle = `rgba(7,8,7,${0.55 * ap})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
        M.chip(ctx, M.W / 2, 470, 1.25, { p: ap, glow: 0.4 + 0.3 * Math.sin(t * 3) });
        M.txt(ctx, "DES PUCES FABRIQUÉES PAR UNE SEULE ENTREPRISE", M.W / 2, 780, { size: 38, w: 900, ls: 3, al: "center", a: M.p(t, tSeule - 0.3, 0.5) });
      }
    },
  });

  // 1.3 — Environ 8 puces d'IA sur 10 dans les centres de données ; le même nom : NVIDIA --------------------------------------
  const t8 = c("Environ huit puces"), tNom = c("portent le même nom"), tNv = c("NVIDIA Le 29 octobre") ;
  M.sfx("whoosh_soft", t8 - 0.4, -10);
  for (let k = 0; k < 8; k++) M.sfx("pop", t8 + 0.5 + k * 0.16, -14);
  M.sfx("stamp_big", tNv + 0.05, -6);
  M.shot({
    t0: t8 - 0.35, tin: { type: "push", dir: "left", dur: 0.55 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.txt(ctx, "CENTRES DE DONNÉES DU MONDE ENTIER", M.W / 2, 200, { size: 32, w: 700, ls: 6, al: "center", col: C.beige, a: M.p(t, t8, 0.5) });
      for (let k = 0; k < 10; k++) {
        const x = 330 + (k % 5) * 315, y = 360 + Math.floor(k / 5) * 270;
        const on = k < 8 ? M.p(t, t8 + 0.5 + k * 0.16, 0.3) : 0;
        M.chip(ctx, x, y, 0.62, { col: on > 0 ? G : "#4a4844", a: 0.45 + 0.55 * Math.max(on, k >= 8 ? 1 : 0), glow: on * 0.25 });
      }
      M.txt(ctx, "≈ 8 PUCES D'IA SUR 10", M.W / 2, 830, { size: 58, w: 900, ls: 3, al: "center", col: G, a: M.env(t, t8 + 1.6, tNom - 0.1, 0.4, 0.3) });
      const an = M.p(t, tNom - 0.05, 0.3);
      if (an > 0) {
        M.veil(ctx, an, { max: 0.9 });
        M.txt(ctx, "LE MÊME NOM", M.W / 2, 420, { size: 34, w: 700, ls: 10, al: "center", col: C.beige, a: an });
        M.chars(ctx, "NVIDIA", M.W / 2, 590, t, tNv - 0.05, { size: 200, w: 900, ls: 20, al: "center", stagger: 0.05 });
      }
      M.source(ctx, "Part de marché estimée (IDC et analystes, 2026)", M.p(t, t8 + 1, 0.5));
    },
  });

  // 1.4 — 29 octobre 2025 : 1re entreprise à 5 000 milliards de dollars ; plus qu'Apple, plus que Microsoft ------------------
  const t29 = c("Le 29 octobre 2025"), t5000 = c("5 000 milliards"), tApp = c("Plus qu'Apple"), tMs = c("plus que Microsoft");
  M.sfx("tick_roll", t29 + 0.8, -10);
  M.sfx("impact_big", t5000 + 0.1, -6);
  M.sfx("pop", tApp, -10); M.sfx("pop", tMs, -10);
  M.shot({
    t0: t29 - 0.25, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(125,182,58,0.10)" });
      M.txt(ctx, "29 OCTOBRE 2025", M.W / 2, 220, { size: 44, w: 900, ls: 8, al: "center", col: C.beige, a: M.p(t, t29, 0.4) });
      M.txt(ctx, "1RE ENTREPRISE DE L'HISTOIRE À VALOIR PLUS DE", M.W / 2, 300, { size: 32, w: 700, ls: 3, al: "center", a: M.p(t, t29 + 0.6, 0.5) });
      M.counter(ctx, 0, 5000, M.p(t, t29 + 0.8, Math.max(0.8, t5000 - t29 - 0.4), M.e.outCubic), M.W / 2, 520, { size: 210, w: 900, ls: 2, al: "center", col: G, a: M.p(t, t29 + 0.7, 0.3) });
      M.txt(ctx, "MILLIARDS DE DOLLARS", M.W / 2, 610, { size: 52, w: 900, ls: 8, al: "center", a: M.p(t, t5000, 0.4) });
      [["PLUS QU'APPLE", tApp, 640], ["PLUS QUE MICROSOFT", tMs, 1280]].forEach(([s, tm, x]) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack);
        M.icon(ctx, "trending-up", x - 210, 760, 44, { col: G, a });
        M.txt(ctx, s, x - 170, 775, { size: 40, w: 900, ls: 3, a });
      });
      M.source(ctx, "Valeur boursière à la clôture du 29 oct. 2025 (AP, Fortune)", M.p(t, t29 + 1, 0.5));
    },
  });

  // 1.5 — Demandez autour de vous : « des cartes graphiques pour les jeux vidéo » ; refrain -------------------------------------
  const tDem = c("demandez autour de vous"), tCar = c("des cartes graphiques pour les jeux"), tVous = c("Vous ne la voyez pas"), tPart = c("Mais elle est partout");
  M.sfx("pop", tCar, -9);
  M.sfx("drone_low", tVous - 0.3, -12, { len: 3.5, fo: 1 });
  M.sfx("impact", tPart + 0.1, -7);
  M.subOff(tVous - 0.2, tPart + 1.6);
  M.shot({
    t0: tDem - 0.3, tin: { type: "push", dir: "up", dur: 0.55 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.txt(ctx, "CE QUE FAIT NVIDIA ?", M.W / 2, 260, { size: 54, w: 900, ls: 4, al: "center", a: M.p(t, tDem, 0.5) });
      const ab = M.p(t, tCar - 0.1, 0.5, M.e.outBack);
      if (ab > 0) {
        ctx.save(); ctx.globalAlpha *= ab; ctx.translate(M.W / 2, 520); ctx.scale(0.9 + 0.1 * ab, 0.9 + 0.1 * ab);
        M.rrect(ctx, -560, -110, 1120, 200, 30, { fill: "#1f1f1f", stroke: "#3a3835", w: 2 });
        ctx.fillStyle = "#1f1f1f"; ctx.beginPath(); ctx.moveTo(-380, 88); ctx.lineTo(-420, 150); ctx.lineTo(-320, 88); ctx.fill();
        M.icon(ctx, "gamepad-2", -470, -10, 80, { col: C.beige });
        M.txt(ctx, "« Des cartes graphiques", -390, -22, { size: 50, w: 800 });
        M.txt(ctx, "pour les jeux vidéo. »", -390, 44, { size: 50, w: 800 });
        ctx.restore();
      }
      M.txt(ctx, "— la plupart des gens", M.W / 2 + 320, 700, { size: 30, w: 500, fam: "t", col: C.grey, a: M.p(t, tCar + 0.6, 0.5) });
      M.refrain(ctx, t, tVous, tPart + 1.6, tPart);
    },
  });

  // 1.6 — On ouvre une enquête ; pièce par pièce ; pas ce qui est caché : ce qui est sous nos yeux ----------------------------
  const tEnq = c("on ouvre une enquête"), tCom = c("Comment une entreprise"), tPie = c("pièce par pièce"), tCach = c("ce n'est pas ce qui est caché"), tYeux = c("sous nos yeux");
  M.sfx("folder_close", tEnq - 0.1, -6);
  M.sfx("stamp_big", tEnq + 0.6, -6);
  M.sfx("paper", tPie, -10);
  M.sfx("thumbtack", tPie + 0.4, -10); M.sfx("thumbtack", tPie + 0.7, -10);
  M.sfx("impact", tYeux, -8);
  M.shot({
    t0: tEnq - 0.4, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      const ao = M.p(t, tEnq - 0.2, 0.6, M.e.outBack);
      // chemise cartonnée
      ctx.save(); ctx.globalAlpha *= ao; ctx.translate(M.W / 2, 470); ctx.rotate(-0.03);
      ctx.shadowColor = "rgba(0,0,0,.6)"; ctx.shadowBlur = 40;
      M.rrect(ctx, -380, -230, 760, 470, 10, { fill: "#c9b68e" });
      ctx.shadowColor = "transparent";
      M.rrect(ctx, -380, -270, 260, 60, 10, { fill: "#c9b68e" });
      M.txt(ctx, "DOSSIER", -340, -110, { size: 40, w: 800, ls: 10, col: "#5b4e36" });
      M.txt(ctx, "NVIDIA", -340, 0, { size: 120, w: 900, ls: 6, col: "#1a1918" });
      M.txt(ctx, "COMMENT ONT-ILS PRIS LE CONTRÔLE ?", -340, 80, { size: 28, w: 800, ls: 2, col: "#3a3630", a: M.p(t, tCom, 0.5) });
      ctx.restore();
      M.stampTxt(ctx, t, tEnq + 0.6, "ENQUÊTE OUVERTE", M.W / 2 + 200, 680, { size: 50 });
      const ap = M.p(t, tPie - 0.1, 0.5);
      if (ap > 0) {
        [[180, 260], [1560, 250], [240, 760], [1600, 740]].forEach(([x, y], i) => {
          const a = M.p(t, tPie + i * 0.25, 0.4, M.e.outBack);
          ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.rotate((i % 2 ? 1 : -1) * 0.06);
          M.rrect(ctx, -110, -70, 220, 140, 4, { fill: "#e7e1d3" });
          M.txt(ctx, `PIÈCE N°${i + 1}`, -90, -24, { size: 22, w: 900, ls: 2, col: "#3a3630" });
          for (let k = 0; k < 3; k++) M.rrect(ctx, -90, 0 + k * 18, 170 - k * 30, 8, 4, { fill: "#b9b1a0" });
          ctx.restore();
          M.circle(ctx, x, y - 62, 8, { fill: "#c2413a", a });
        });
      }
      const ay = M.p(t, tCach - 0.2, 0.4);
      if (ay > 0) {
        M.veil(ctx, ay, { max: 0.97 });
        M.txt(ctx, "LE PLUS TROUBLANT, CE N'EST PAS CE QUI EST CACHÉ…", M.W / 2, 450, { size: 44, w: 800, ls: 2, al: "center", col: C.grey, a: ay });
        M.chars(ctx, "C'EST CE QUI EST SOUS NOS YEUX", M.W / 2, 580, t, tYeux - 0.1, { size: 76, w: 900, ls: 3, al: "center", stagger: 0.025, col: G });
      }
    },
  });
})();
