// PARTIE 08 — CONCLUSION : retour au premier magasin au coucher du soleil, la question, la suite, l'abonnement.
/* global M */
(() => {
  const C = M.C, c = M.cues("08"), S = M.scene["08"];
  M.music("fin", S.start - 0.6, M.END + M.TAIL, -1, 1.2, 3.5);

  // 8.1 — Le premier magasin, au coucher du soleil ----------------------------------------------------------------------
  const tId = c("mais l'idée"), tMonde = c("le monde entier");
  M.sfx("city_night", S.start, -16, { len: 8.5, fo: 2 });
  M.sfx("swell", tMonde - 0.8, -9);
  M.shot({
    t0: S.start - 0.05, tin: { type: "black", dur: 1.2 },
    draw(ctx, t, s) {
      const z = M.lerp(1.16, 1.0, M.p(t, s.t0, s.dur, M.e.inOutSine));
      M.street(ctx, t, { mode: "sunset", empty: true, sign: "ZARA", signA: 0.35, zoom: z, rain: false, cy: 150 });
      M.look(ctx, "warm", t, 0.6);
      const gt = ctx.createLinearGradient(0, 0, 0, 330); gt.addColorStop(0, "rgba(10,8,7,.85)"); gt.addColorStop(1, "rgba(10,8,7,0)");
      ctx.fillStyle = gt; ctx.fillRect(0, 0, M.W, 330);
      const a1 = M.env(t, S.start + 0.4, tId + 0.2, 0.8, 0.5);
      M.txt(ctx, "LE PREMIER MAGASIN ZARA A FERMÉ", M.W / 2, 150, { size: 46, w: 900, ls: 5, al: "center", a: a1, shadow: 24 });
      const a2 = M.p(t, tId, 0.7);
      M.txt(ctx, "MAIS L'IDÉE NÉE DERRIÈRE SA VITRINE", M.W / 2, 130, { size: 36, w: 300, ls: 8, al: "center", a: a2, shadow: 20, col: C.white });
      M.chars(ctx, "A CHANGÉ LA FAÇON DONT LE MONDE S'HABILLE", M.W / 2, 200, t, tMonde - 0.6, { size: 48, w: 900, ls: 3, al: "center", stagger: 0.02, shadow: 24 });
    },
  });

  // 8.2 — La question ----------------------------------------------------------------------------------------------------------
  const tQ = c("Alors, il reste"), tPlus = c("encore plus rapide");
  M.sfx("whoosh_soft", tQ - 0.4, -10);
  M.sfx("impact", tPlus + 0.9, -8);
  M.shot({
    t0: tQ - 0.3, tin: { type: "fade", dur: 0.9 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.12)" });
      M.dust(ctx, t, { n: 60, a: 0.2 });
      M.txt(ctx, "IL RESTE UNE QUESTION", M.W / 2, 300, { size: 26, w: 600, fam: "t", ls: 9, al: "center", col: C.beige, a: M.p(t, c("il reste une question"), 0.6) });
      M.words(ctx, "Zara a détruit la concurrence en étant la plus rapide.", M.W / 2, 420, t, c("Zara a détruit"), { size: 44, w: 400, al: "center", stagger: 0.1, col: C.grey });
      M.words(ctx, "Mais que se passe-t-il quand quelqu'un", M.W / 2, 560, t, c("mais que se passe"), { size: 64, w: 900, al: "center", stagger: 0.1 });
      M.words(ctx, "devient encore plus rapide ?", M.W / 2, 650, t, c("devient encore"), { size: 64, w: 900, al: "center", stagger: 0.12, hl: [2, 3, 4] });
    },
  });

  // 8.3 — Prochaine vidéo -----------------------------------------------------------------------------------------------------
  const tNext = c("C'est justement"), tSh = c("comment Shein");
  M.sfx("glitch", tNext - 0.2, -8);
  M.sfx("notification", tSh, -8);
  M.sfx("riser", c("industrie de la mode") - 1.6, -12);
  M.shot({
    t0: tNext - 0.3, tin: { type: "whip", dur: 0.6 },
    draw(ctx, t) {
      M.bg(ctx, t, { grid: 60, gridSpeed: 30 });
      M.kicker(ctx, "PROCHAINE VIDÉO", 200, 330, M.p(t, c("la prochaine vidéo") - 0.3, 0.5));
      M.chars(ctx, "COMMENT SHEIN EST DEVENUE", 200, 470, t, tSh, { size: 84, w: 900, ls: 2, stagger: 0.025 });
      M.chars(ctx, "LE CAUCHEMAR", 200, 580, t, c("le cauchemar"), { size: 84, w: 900, ls: 2, stagger: 0.04, col: C.red });
      M.chars(ctx, "DE TOUTE L'INDUSTRIE DE LA MODE", 200, 670, t, c("de toute l'industrie"), { size: 54, w: 300, ls: 4, stagger: 0.02, col: C.beige });
      const g = Math.max(0, 1 - Math.abs(t - tSh - 0.1) / 0.18);
      if (g > 0) for (let k = 0; k < 7; k++) {
        const y = M.hash(Math.floor(t * 25) * 7 + k) * M.H;
        ctx.save(); ctx.globalAlpha = g * 0.45; ctx.fillStyle = k % 2 ? C.red : C.white; ctx.fillRect(0, y, M.W, 2 + 8 * M.hash(k)); ctx.restore();
      }
    },
  });

  // 8.4 — Écran de fin : abonnez-vous -------------------------------------------------------------------------------------------
  const tAb = c("Abonnez-vous");
  M.sfx("ui_click", tAb + 0.9, -4);
  M.sfx("impact_big", M.END + 0.4, -10);
  M.shot({
    t0: tAb - 0.3, tin: { type: "zoom", dur: 0.8 },
    draw(ctx, t) {
      M.bg(ctx, t, { glow: "rgba(165,42,42,0.10)" });
      M.dust(ctx, t, { n: 70, a: 0.2 });
      // bouton s'abonner (+ clic)
      const a = M.p(t, tAb - 0.1, 0.6, M.e.outBack), click = M.p(t, tAb + 0.9, 0.15) * (1 - M.p(t, tAb + 1.05, 0.25));
      const done = t > tAb + 1.0;
      const sc = 1 - 0.06 * click;
      ctx.save(); ctx.translate(M.W / 2, 330); ctx.scale(sc * a, sc * a);
      M.rrect(ctx, -230, -55, 460, 110, 55, { fill: done ? "#2a2a2a" : C.red });
      M.icon(ctx, done ? "bell-ring" : "bell", -150, 0, 44, { col: C.white });
      M.txt(ctx, done ? "ABONNÉ" : "S'ABONNER", 30, 13, { size: 38, w: 900, ls: 4, al: "center" });
      ctx.restore();
      M.txt(ctx, "pour ne pas manquer la suite", M.W / 2, 450, { size: 30, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tAb + 0.4, 0.6) });
      // emplacements pour les éléments d'écran de fin YouTube (vidéos suggérées)
      const ae = M.p(t, M.END - 0.2, 0.8);
      [[560, "PROCHAINE VIDÉO"], [1360, "À VOIR AUSSI"]].forEach(([x, lab]) => {
        M.rrect(ctx, x - 340, 560, 680, 382, 10, { stroke: "#3a3a3a", w: 2, dash: [10, 10], a: ae });
        M.txt(ctx, lab, x, 760, { size: 24, w: 700, ls: 6, al: "center", col: C.dim, a: ae });
      });
      // signature finale
      const af = M.p(t, M.END + 0.2, 1.0) * (1 - M.p(t, M.END + M.TAIL - 1.5, 1.4));
      M.line(ctx, M.W / 2 - 60, 505, M.W / 2 + 60, 505, af, { col: C.red, w: 3 });
      // fondu au noir final
      const fb = M.p(t, M.END + M.TAIL - 1.2, 1.2);
      if (fb > 0) { ctx.save(); ctx.globalAlpha = fb; ctx.fillStyle = "#000"; ctx.fillRect(0, 0, M.W, M.H); ctx.restore(); }
    },
  });
})();
