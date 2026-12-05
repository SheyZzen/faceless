// PARTIE 14 — LE VERDICT. Pas secrètement : tout est public (rapports, conférences, presse) ; le vrai secret : personne ne
// regarde ; sous les applications, quatre couches ; depuis une table chez Denny's ; des limites ; la même porte ; le bâtiment ;
// refrain ; abonnement.
/* global M */
(() => {
  const C = M.C, c = M.cues("14"), S = M.scene["14"], G = M.GREEN, R = M.C.redHi;

  // 14.1 — Refermer le dossier ; contrôle-t-elle secrètement ? Non, pas secrètement : tout est public ---------------------------------
  const tRef = c("refermer le dossier"), tQ = c("contrôle-t-elle secrètement"), tNon = c("non pas secrètement"), tPub = c("est public"), tRap = c("Les chiffres sont dans"), tAcc = c("Les accords sont annoncés"), tEnq = c("Les enquêtes sont dans");
  M.sfx("folder_close", tRef + 0.2, -6);
  M.sfx("riser_short", tQ, -11);
  M.sfx("stamp_big", tNon + 0.4, -5);
  [tRap, tAcc, tEnq].forEach((tm) => M.sfx("paper", tm, -10));
  M.shot({
    t0: S.start - 0.1, tin: { type: "black", dur: 0.7 },
    draw(ctx, t) {
      M.desk(ctx, t, { glow: "rgba(200,185,157,0.10)" });
      M.piece(ctx, t, S.start + 0.1, 0, "Le verdict", { hold: Math.max(2, tQ - S.start), stamp: "VERDICT" });
      const aq = M.env(t, tQ - 0.1, tPub + 0.4, 0.4, 0.3);
      if (aq > 0) {
        M.txt(ctx, "NVIDIA CONTRÔLE-T-ELLE SECRÈTEMENT", M.W / 2, 420, { size: 60, w: 900, ls: 2, al: "center", a: aq });
        M.txt(ctx, "L'AVENIR DE L'IA ?", M.W / 2, 510, { size: 60, w: 900, ls: 2, al: "center", col: G, a: aq });
        M.line(ctx, 560, 400, 1080, 400, M.p(t, tNon + 0.3, 0.3), { col: R, w: 7, a: aq });
        M.stampTxt(ctx, t, tNon + 0.4, "PAS SECRÈTEMENT", M.W / 2, 700, { size: 54, a: aq });
      }
      const ap = M.p(t, tPub, 0.4);
      if (ap > 0) {
        M.txt(ctx, "TOUT EST PUBLIC", M.W / 2, 260, { size: 70, w: 900, ls: 6, al: "center", a: ap });
        [["file-text", "LES CHIFFRES", "rapports annuels", tRap], ["megaphone", "LES ACCORDS", "annoncés en conférence", tAcc], ["newspaper", "LES ENQUÊTES", "dans la presse", tEnq]].forEach(([ic, l, sub, tm], i) => {
          const a = M.p(t, tm - 0.1, 0.4, M.e.outBack), x = 420 + i * 540;
          M.icon(ctx, ic, x, 480, 110, { col: G, a });
          M.txt(ctx, l, x, 610, { size: 40, w: 900, ls: 3, al: "center", a });
          M.txt(ctx, sub, x, 655, { size: 28, w: 500, fam: "t", al: "center", col: C.beige, a });
        });
      }
    },
  });

  // 14.2 — Le vrai secret : presque personne ne regarde ; applications et visages en haut ; en dessous, quatre couches ---------------------
  const tSec = c("Le vrai secret"), tReg = c("presque personne ne regarde"), tApp = c("On parle de ChatGPT"), tDes = c("ce qu'il y a en dessous"), tQua = c("il y a quatre couches"), tPu = c("la puce, la langue"), tTuy = c("les tuyaux"), tArg = c("Et l'argent");
  M.sfx("drone_low", tSec - 0.2, -13, { len: 3, fo: 1 });
  [tApp].forEach((tm) => M.sfx("pop", tm, -10));
  M.sfx("whoosh_soft", tDes - 0.2, -9);
  M.sfx("boxes", tQua + 0.3, -10);
  M.shot({
    t0: tSec - 0.3, tin: { type: "push", dir: "up", dur: 0.5 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.txt(ctx, "LE VRAI SECRET :", M.W / 2, 220, { size: 40, w: 800, ls: 6, al: "center", col: C.beige, a: M.p(t, tSec, 0.4) });
      M.txt(ctx, "PRESQUE PERSONNE NE REGARDE", M.W / 2, 300, { size: 64, w: 900, ls: 3, al: "center", a: M.p(t, tReg - 0.1, 0.4) });
      // ce qu'on voit : les applications (bulles) ; ce qu'on ne voit pas : la pile, qui glisse depuis le bas
      const aa = M.p(t, tApp - 0.1, 0.4);
      ["CHATGPT", "CLAUDE", "GEMINI"].forEach((n, i) => {
        const a = M.p(t, tApp + i * 0.5, 0.4, M.e.outBack), x = 600 + i * 360;
        M.rrect(ctx, x - 150, 380, 300, 80, 40, { fill: "#1f1f1f", stroke: "#4a4844", w: 2, a: a * aa });
        M.txt(ctx, n, x, 432, { size: 32, w: 900, ls: 4, al: "center", a: a * aa });
      });
      const ad = M.p(t, tDes - 0.2, 0.6);
      if (ad > 0) {
        M.line(ctx, 260, 500, 1660, 500, ad, { col: C.dim, w: 2, dash: [10, 10] });
        M.txt(ctx, "EN DESSOUS", 260, 540, { size: 24, w: 800, ls: 6, col: C.grey, a: ad });
        const ts = [tPu - 0.2, tPu + 0.6, tTuy - 0.1, tArg - 0.1];
        ctx.save(); ctx.translate(0, (1 - ad) * 80);
        M.layers(ctx, t, M.W / 2, 520, { n: 4, ts, h: 76, mask: true });
        ctx.restore();
      }
    },
  });

  // 14.3 — Construite depuis une table chez Denny's ; a failli mourir ; a parié ; 30 jours ; des limites : île, clients, régulateurs ---
  const tCons = c("Construite patiemment"), tTab = c("une table chez Denny's"), tMou = c("a failli mourir"), tPar = c("a parié sur un marché"), t30 = c("à 30 jours de la faillite"), tLim = c("Ce contrôle a des limites"), tIle = c("une île"), tSor = c("qui cherchent la sortie"), tRpr = c("qui se rapprochent");
  M.sfx("pencil", tCons, -12);
  [tTab, tMou, tPar, t30].forEach((tm) => M.sfx("thumbtack", tm + 0.1, -10));
  [tIle, tSor, tRpr].forEach((tm) => M.sfx("stamp", tm + 0.1, -10));
  M.shot({
    t0: tCons - 0.3, tin: { type: "whip", dur: 0.45 },
    draw(ctx, t) {
      M.desk(ctx, t);
      M.txt(ctx, "CONSTRUIT PATIEMMENT", 150, 210, { size: 34, w: 800, ls: 6, col: C.beige, a: M.p(t, tCons, 0.4) });
      // frise du dossier : 4 punaises reliées par un fil rouge
      const pts = [[260, 380, "UNE TABLE CHEZ DENNY'S", "coffee", tTab], [700, 330, "A FAILLI MOURIR", "heart-pulse", tMou], [1140, 380, "UN PARI MOQUÉ", "dices", tPar], [1580, 330, "« À 30 JOURS DE LA FAILLITE »", "timer", t30]];
      pts.forEach(([x, y, l, ic, tm], i) => {
        const a = M.p(t, tm - 0.1, 0.4, M.e.outBack);
        if (i > 0) M.thread(ctx, [pts[i - 1][0], pts[i - 1][1] - 70], [x, y - 70], M.p(t, tm - 0.3, 0.4), { bend: 0.1 });
        M.icon(ctx, ic, x, y, 70, { col: C.beige, a });
        M.txt(ctx, l, x, y + 75, { size: 26, w: 900, ls: 1, al: "center", a });
      });
      const al = M.p(t, tLim - 0.2, 0.4);
      if (al > 0) {
        M.txt(ctx, "SES LIMITES", M.W / 2, 600, { size: 36, w: 800, ls: 8, al: "center", col: R, a: al });
        [["UNE ÎLE", tIle], ["DES CLIENTS QUI CHERCHENT LA SORTIE", tSor], ["DES RÉGULATEURS QUI SE RAPPROCHENT", tRpr]].forEach(([s, tm], i) =>
          M.txt(ctx, s, M.W / 2, 680 + i * 60, { size: 36, w: 900, ls: 2, al: "center", a: M.p(t, tm - 0.1, 0.4) }));
      }
    },
  });

  // 14.4 — La même porte ; le bâtiment immense rempli de machines ; refrain ; abonnez-vous ; le prochain dossier --------------------------
  const tPor = c("par la même porte"), tPro = c("La prochaine fois"), tBat = c("pensez à ce bâtiment"), tVous = c("Vous ne la voyez pas"), tPart = c("mais elle est partout"), tAbo = c("abonnez-vous"), tNext = c("Le prochain dossier");
  M.sfx("whoosh_soft", tPor - 0.3, -10);
  M.sfx("power_on", tBat - 0.2, -8);
  M.sfx("server_hum", tBat + 1, -17, { len: 6, fo: 2 });
  M.sfx("impact_big", tPart + 0.1, -5);
  M.sfx("folder_close", tNext + 0.2, -7);
  M.subOff(tVous - 0.2, tPart + 1.8);
  M.shot({
    t0: tPor - 0.4, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      ctx.fillStyle = "#070807"; ctx.fillRect(0, 0, M.W, M.H);
      const ap = M.env(t, tPor - 0.2, tBat - 0.3, 0.4, 0.4);
      if (ap > 0) {
        M.desk(ctx, t);
        ctx.save(); ctx.globalAlpha *= ap;
        M.rrect(ctx, M.W / 2 - 150, 260, 300, 470, 6, { fill: "#141614", stroke: G, w: 4 });
        M.glow(ctx, M.W / 2, 500, 260, "rgba(125,182,58,0.35)", 1);
        M.chip(ctx, M.W / 2, 490, 0.5, { glow: 0.6 });
        ctx.restore();
        M.txt(ctx, "POUR CONSTRUIRE L'IA, PRESQUE TOUJOURS LA MÊME PORTE", M.W / 2, 830, { size: 38, w: 900, ls: 2, al: "center", a: ap });
      }
      const ab = M.p(t, tBat - 0.4, 0.6);
      if (ab > 0) {
        const z = 1 + 0.05 * M.p(t, tBat, 10, M.e.lin);
        ctx.save(); ctx.globalAlpha *= ab; ctx.translate(M.W / 2, M.H / 2); ctx.scale(z, z); ctx.translate(-M.W / 2, -M.H / 2);
        M.servers(ctx, t, M.p(t, tBat - 0.2, 2.0, M.e.lin));
        ctx.restore();
        M.txt(ctx, "UN BÂTIMENT IMMENSE, QUELQUE PART, REMPLI DE MACHINES", M.W / 2, 170, { size: 36, w: 800, ls: 4, al: "center", col: C.beige, a: ab * (1 - M.p(t, tVous - 0.4, 0.3)) });
      }
      M.refrain(ctx, t, tVous, tAbo - 0.3, tPart);
      const aa = M.p(t, tAbo - 0.2, 0.5);
      if (aa > 0) {
        M.veil(ctx, aa, { max: 0.97 });
        M.txt(ctx, "DOSSIER NVIDIA", M.W / 2, 360, { size: 36, w: 800, ls: 10, al: "center", col: C.beige, a: aa });
        M.stampTxt(ctx, t, tAbo, "CLASSÉ", M.W / 2, 470, { size: 80, col: G });
        M.rrect(ctx, M.W / 2 - 230, 600, 460, 90, 45, { fill: M.C.red, a: M.p(t, tAbo + 0.2, 0.4) });
        M.txt(ctx, "ABONNEZ-VOUS", M.W / 2, 660, { size: 40, w: 900, ls: 4, al: "center", a: M.p(t, tAbo + 0.2, 0.4) });
        M.txt(ctx, "le prochain dossier est déjà ouvert", M.W / 2, 770, { size: 34, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tNext, 0.5) });
      }
    },
  });
})();
