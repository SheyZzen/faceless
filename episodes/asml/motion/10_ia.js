// PARTIE 10 — LA RUÉE VERS L'IA : fin 2022 ChatGPT ; Blackwell 208 milliards de transistors, TSMC, ASML ; 2025 : 32,7 Md€ de ventes,
// 9,6 Md€ de bénéfice ; T3 2026 : 11,7 Md€ ; ~44 Md€ prévus ; 2027-2028 : pas assez de machines ; Mistral AI 1,3 Md€ (sept. 2025).
/* global M */
(() => {
  const C = M.C, c = M.cues("10"), S = M.scene["10"];
  const tE = M.enterPart("10");

  // 10.1 — Fin 2022, ChatGPT sort : le monde entier veut de l'IA. Ça tourne sur des puces, énormément de puces ------------------------
  const t22 = c("fin 2022"), tGpt = c("ChatGPT sort"), tMon = c("le monde entier"), tPuc = c("ça tourne sur des puces"), tEno = c("énormément");
  M.sfx("notification", tGpt + 0.2, -9); M.sfx("data", tEno, -13, { len: 2.5, fo: 1 });
  M.shot({
    t0: tE, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { base: "#0c0d0f" });
      M.txt(ctx, "FIN 2022", 150, 250, { size: 100, w: 900, ls: 6, a: M.p(t, t22, 0.5) });
      const ab = M.p(t, tGpt - 0.1, 0.5, M.e.outBack);
      M.rrect(ctx, 150, 320, 640, 110, 22, { fill: "#1d1d20", stroke: "#3a3a3a", w: 1.5, a: ab });
      M.icon(ctx, "message-square", 210, 375, 44, { col: C.white, a: ab });
      M.txt(ctx, "CHATGPT SORT", 260, 392, { size: 46, w: 900, ls: 3, a: ab });
      M.txt(ctx, "et le monde entier veut de l'intelligence artificielle", 152, 490, { size: 32, w: 500, fam: "t", col: C.beige, a: M.p(t, tMon, 0.5) });
      const n = Math.floor(M.lerp(0, 96, M.p(t, tPuc + 0.6, 2.4, M.e.inCubic)));      // les puces se multiplient
      M.txt(ctx, "ÇA TOURNE SUR DES PUCES", 1000, 250, { size: 40, w: 900, ls: 3, a: M.p(t, tPuc, 0.5) });
      M.chip(ctx, 1150, 380, 70, { a: M.p(t, tPuc, 0.5), n: 5, hot: 0.3, seed: 1 });
      for (let i = 1; i < n; i++) {
        const x = 1000 + (i % 12) * 66, y = 450 + Math.floor(i / 12) * 54;
        if (y > 860) break;
        M.chip(ctx, x + 30, y + 30, 44, { a: 0.85, n: 4, hot: 0.2, seed: i, grid: false });
      }
    },
  });

  // 10.2 — Blackwell de NVIDIA : 208 milliards de transistors ; gravées par TSMC à Taïwan ; avec des machines EUV d'ASML -----------------
  const tBlk = c("Blackwell"), t208 = c("208 milliards"), tTs = c("gravées par TSMC"), tAvq = c("Avec des machines EUV"), tNom = c("le même nom");
  M.sfx("whoosh_soft", tBlk - 0.3, -11); M.sfx("tick_roll", t208, -12, { len: 1.4 }); M.sfx("chime_chain", tAvq + 0.3, -10); M.sfx("impact", tNom + 0.2, -8);
  M.shot({
    t0: tBlk - 0.5, tin: { type: "push", dir: "left", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: true });
      const a1 = 1 - M.p(t, tTs - 0.4, 0.4);
      if (a1 > 0) {
        M.chip(ctx, 560, 500, 360, { a: M.p(t, tBlk, 0.5) * a1, n: 14, hot: 0.5, seed: 7, label: "BLACKWELL" });
        M.kicker(ctx, "UNE PUCE NVIDIA POUR L'IA", 1000, 380, M.p(t, tBlk, 0.5) * a1);
        M.counter(ctx, 0, 208, M.p(t, t208, 1.4, M.e.outCubic), 1000, 540, { size: 170, w: 900, a: M.p(t, t208 - 0.1, 0.3) * a1 });
        M.txt(ctx, "MILLIARDS DE TRANSISTORS", 1005, 610, { size: 40, w: 800, ls: 3, a: M.p(t, t208 + 0.3, 0.5) * a1 });
        M.txt(ctx, "dans une seule puce", 1005, 660, { size: 30, w: 500, fam: "t", col: C.beige, a: M.p(t, t208 + 0.8, 0.5) * a1 });
        M.source(ctx, "Source : NVIDIA (Blackwell)", M.p(t, t208, 0.5) * a1);
      }
      const a2 = M.p(t, tTs - 0.3, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "ON REMONTE LA CHAÎNE…", 150, 250, { size: 36, w: 600, fam: "t", ls: 6, col: C.beige, a: a2 });
        M.chain(ctx, t, [["cpu", "NVIDIA", "conçoit la puce", tTs - 0.2], ["factory", "TSMC", "la fabrique, à Taïwan", tTs + 0.4], ["zap", "ASML", "fournit les machines EUV", tAvq, true]], 520);
        M.txt(ctx, "… ET ON RETOMBE TOUJOURS SUR LE MÊME NOM", M.W / 2, 820, { size: 40, w: 900, ls: 3, al: "center", col: C.red, a: M.p(t, tNom - 0.4, 0.5) });
      }
    },
  });

  // 10.3 — Plan IA : les commandes explosent (centres de données) ------------------------------------------------------------------
  const tExp = c("les commandes explosent");
  M.sfx("server_hum", tExp - 0.6, -14, { len: 4, fo: 1.2 }); M.sfx("impact_big", tExp + 0.5, -8);
  M.shot({
    t0: tExp - 0.8, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t, s) {
      M.aiClip(ctx, "serveurs", s.lt, { dark: 0.3, vitesse: 0.6 });
      M.txt(ctx, "RÉSULTAT :", 150, 640, { size: 36, w: 600, fam: "t", ls: 6, col: C.beige, a: M.p(t, tExp - 0.6, 0.5), shadow: 14 });
      M.txt(ctx, "LES COMMANDES EXPLOSENT", 150, 730, { size: 80, w: 900, ls: 3, a: M.p(t, tExp, 0.5), shadow: 24 });
    },
  });

  // 10.4 — Les chiffres : 2025 = 32,7 Md€ / 9,6 Md€ ; T3 2026 = 11,7 Md€ en 3 mois ; ~44 Md€ ; 2027-2028 : pas assez de machines ------------
  const t25 = c("En 2025"), t327 = c("32,7"), t96 = c("9,6"), tT3 = c("troisième trimestre"), t117 = c("11,7"), t44 = c("44 milliards"), t27 = c("pour 2027"), tAss = c("assez de machines");
  M.sfx("cash_register", t327 + 0.6, -10); M.sfx("coins", t96 + 0.4, -12); M.sfx("cash_register", t117 + 0.6, -9); M.sfx("riser_short", t44 - 0.4, -12); M.sfx("alarm_low", tAss, -14, { len: 1.6 });
  M.shot({
    t0: t25 - 0.3, tin: { type: "fade", dur: 0.4 },
    draw(ctx, t, s) {
      M.bg(ctx, t, { grid: true });
      const a1 = 1 - M.p(t, tT3 - 0.4, 0.4);
      if (a1 > 0) { ctx.save(); ctx.globalAlpha *= a1; M.aiClip(ctx, "serveurs", s.lt + (t25 - 0.3 - (tExp - 0.8)), { dark: 0.72, vitesse: 0.6 }); ctx.restore(); }
      if (a1 > 0) {
        ctx.save(); ctx.globalAlpha *= a1;
        M.txt(ctx, "2025", 150, 250, { size: 100, w: 900, ls: 6, a: M.p(t, t25, 0.5) });
        M.stat(ctx, t, t327, "32,7 MD€", "DE VENTES", { x: 150, y: 520, size: 140, al: "left" });
        M.stat(ctx, t, t96, "9,6 MD€", "DE BÉNÉFICE", { x: 1050, y: 520, size: 140, al: "left", col: C.red });
        M.source(ctx, "Source : ASML, résultats annuels 2025", M.p(t, t327, 0.5));
        ctx.restore();
      }
      const a2 = M.p(t, tT3 - 0.3, 0.5);
      if (a2 > 0) {
        M.txt(ctx, "ET ÇA CONTINUE", 150, 230, { size: 36, w: 600, fam: "t", ls: 6, col: C.beige, a: a2 });
        M.kicker(ctx, "3E TRIMESTRE 2026", 150, 330, a2);
        M.txt(ctx, "11,7 MD€", 150, 470, { size: 130, w: 900, a: M.p(t, t117, 0.5) });
        M.txt(ctx, "EN TROIS MOIS", 155, 530, { size: 36, w: 800, ls: 3, a: M.p(t, t117 + 0.5, 0.5) });
        const ay = M.p(t, t44 - 0.2, 0.5);
        M.card(ctx, 1040, 300, 700, 260, ay, { accent: C.red });
        M.txt(ctx, "PRÉVU SUR L'ANNÉE", 1080, 370, { size: 26, w: 700, fam: "t", ls: 3, col: C.beige, a: ay });
        M.txt(ctx, "≈ 44 MD€", 1080, 490, { size: 110, w: 900, col: C.red, a: ay });
        const aw = M.p(t, t27 - 0.2, 0.5);
        M.icon(ctx, "factory", 190, 720, 60, { col: C.red, a: aw });
        M.txt(ctx, "2027 – 2028 : PAS ASSEZ DE MACHINES POUR TOUT LE MONDE", 250, 735, { size: 38, w: 900, ls: 2, a: aw });
        M.txt(ctx, "selon le patron d'ASML", 252, 785, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tAss, 0.5) });
        M.source(ctx, "Source : ASML, résultats du 3e trimestre 2026", a2);
      }
    },
  });

  // 10.5 — Plus seulement des pelles : septembre 2025, 1,3 Md€ dans Mistral AI, premier actionnaire --------------------------------------
  const tPel = c("des pelles"), tSep = c("En septembre 2025"), t13 = c("1,3 milliard"), tMis = c("Mistral"), tAct = c("premier actionnaire");
  M.sfx("whoosh_fast", tSep - 0.3, -10); M.sfx("lock_click", tAct + 0.3, -8);
  M.shot({
    t0: tPel - 1.4, tin: { type: "fade", dur: 0.5 },
    draw(ctx, t) {
      const cam = M.camPath(t, [[tSep, M.cam(10.0, 50.0, 4200)], [tMis + 0.6, M.cam(9.5, 50.0, 7000)]]);
      M.bg(ctx, t, { base: "#0d0d0d" });
      M.map(ctx, cam, { hl: { "528": "#3a2020", [M.ID.FR]: "#22201e" }, land: "#181818" });
      const [xn, yn] = M.proj(5.4, 51.4, cam), [xp, yp] = M.proj(2.35, 48.86, cam);
      M.route(ctx, cam, [5.4, 51.4], [2.35, 48.86], M.p(t, t13, 1.0), { col: C.red, w: 4, arrow: true });
      M.pin(ctx, xn, yn, t, tSep, { label: "VELDHOVEN", size: 26 });
      M.pin(ctx, xp, yp, t, tMis, { label: "PARIS", size: 26 });
      M.txt(ctx, "PLUS SEULEMENT VENDRE DES PELLES AUX CHERCHEURS D'OR", 150, 200, { size: 34, w: 900, ls: 2, a: M.p(t, tPel - 1.2, 0.5) * (1 - M.p(t, tSep - 0.3, 0.4)) });
      const ac = M.p(t, t13 - 0.1, 0.5, M.e.outBack);
      M.card(ctx, 1080, 300, 680, 360, ac, { accent: C.red });
      M.kicker(ctx, "SEPTEMBRE 2025", 1120, 370, ac);
      M.txt(ctx, "1,3 MD€", 1120, 480, { size: 100, w: 900, a: ac });
      M.txt(ctx, "dans Mistral AI, la start-up française d'IA", 1122, 540, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, tMis, 0.5) });
      M.txt(ctx, "→ PREMIER ACTIONNAIRE", 1120, 620, { size: 38, w: 900, ls: 2, col: C.red, a: M.p(t, tAct, 0.5) });
      M.source(ctx, "Source : ASML et Mistral AI, septembre 2025", ac);
    },
  });

  // 10.6 — Le petit hangar d'Eindhoven → un pilier de la technologie européenne. Mais la clé attire des gens plus puissants ----------------
  const tHan = c("Le petit hangar"), tPil = c("piliers"), tCle = c("la clé"), tPui = c("beaucoup plus puissants");
  M.sfx("swell", tHan, -14, { len: 3, fo: 1 }); M.sfx("lock_click", tCle + 0.2, -8); M.sfx("heartbeat", tPui - 0.4, -10);
  M.shot({
    t0: tHan - 0.3, tin: { type: "black", dur: 0.5 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      const a1 = 1 - M.p(t, tCle - 0.4, 0.4);
      if (a1 > 0) {
        M.txt(ctx, "UN PETIT HANGAR D'EINDHOVEN", M.W / 2, 420, { size: 40, w: 300, ls: 8, al: "center", col: C.beige, a: M.p(t, tHan, 0.5) * a1 });
        M.txt(ctx, "↓", M.W / 2, 510, { size: 50, w: 300, al: "center", col: C.beige, a: M.p(t, tHan + 0.8, 0.5) * a1 });
        M.chars(ctx, "UN PILIER DE LA TECH EUROPÉENNE", M.W / 2, 620, t, tPil - 0.6, { size: 70, w: 900, ls: 4, al: "center", stagger: 0.025, a: a1 });
      }
      const a2 = M.p(t, tCle - 0.3, 0.5);
      if (a2 > 0) {
        M.icon(ctx, "key-round", M.W / 2, 400, 160, { col: C.red, a: a2 });
        M.txt(ctx, "LA CLÉ DE TOUTES LES PUCES LES PLUS AVANCÉES", M.W / 2, 600, { size: 44, w: 900, ls: 2, al: "center", a: a2 });
        M.txt(ctx, "… attire des gens bien plus puissants que vos clients", M.W / 2, 680, { size: 34, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tPui - 0.6, 0.5) });
      }
    },
  });
})();
