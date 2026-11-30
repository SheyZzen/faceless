// Modèles de plans réutilisables, chargés après engine.js et map.js (rendu long et Shorts).
// Couleur d'accent : M.ACCENT (rouge de la chaîne par défaut ; un épisode peut la changer dans 00_lib.js).
// Un épisode peut redéfinir n'importe lequel de ces modèles dans son 00_lib.js.
/* global M */
(() => {
  const C = M.C;
  const A = () => M.ACCENT || C.red;

  /** Liste de faits (pictogramme + texte) qui apparaissent chacun à son repère. items = [[icon, texte, t, accent?]] */
  M.facts = (ctx, t, items, x, y, o = {}) => {
    const step = o.step || 92, size = o.size || 38;
    items.forEach(([ic, txt, tm, red], i) => {
      const a = M.p(t, tm - 0.1, 0.45, M.e.outBack);
      if (a <= 0) return;
      const yy = y + i * step + (1 - a) * 14;
      M.circle(ctx, x + 32, yy - size * 0.32, 30, { fill: red ? A() : "#1d1d1d", stroke: red ? A() : "#3a3a3a", w: 1.5, a });
      M.icon(ctx, ic, x + 32, yy - size * 0.32, 32, { col: C.white, a });
      M.txt(ctx, txt, x + 82, yy, { size, w: o.w || 800, ls: o.ls ?? 1.5, col: o.col || C.white, a, fam: o.fam });
    });
  };

  /** Carte personnage : kicker (ex. « LE FONDATEUR ») + nom + rôle, silhouette neutre (jamais de portrait inventé). */
  M.person = (ctx, t, t0, kicker, name, role, x = 160, y = 230) => {
    const a = M.p(t, t0, 0.6, M.e.outBack);
    if (a <= 0) return;
    M.card(ctx, x, y, 760, 250, a, { accent: A() });
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#2a2826";
    ctx.beginPath(); ctx.arc(x + 120, y + 105, 46, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 120, y + 230, 82, 70, 0, Math.PI, 0); ctx.fill(); ctx.restore();
    M.txt(ctx, kicker, x + 240, y + 80, { size: 24, w: 700, fam: "t", ls: 7, col: A(), a });
    M.txt(ctx, name, x + 240, y + 145, { size: 58, w: 900, ls: 1, a });
    M.txt(ctx, role, x + 242, y + 192, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, t0 + 0.3, 0.5) });
  };

  /** Date ou chiffre géant lettre à lettre, avec un petit intitulé (kicker) et un sous-titre (sub). */
  M.big = (ctx, t, t0, txt, o = {}) => {
    const y = o.y ?? 520;
    if (o.kicker) M.txt(ctx, o.kicker, o.x ?? M.W / 2, y - (o.size || 180) * 0.85, { size: 26, w: 600, fam: "t", ls: 8, al: o.al || "center", col: C.beige, a: M.p(t, t0 - 0.2, 0.5) });
    M.chars(ctx, txt, o.x ?? M.W / 2, y, t, t0, { size: o.size || 180, w: 900, ls: o.ls ?? 6, al: o.al || "center", stagger: o.stagger ?? 0.06, col: o.col || C.white });
    if (o.sub) M.txt(ctx, o.sub, o.x ?? M.W / 2, y + 70, { size: o.subSize || 34, w: 500, fam: "t", al: o.al || "center", col: o.subCol || C.beige, a: M.p(t, (o.subT ?? t0) + 0.3, 0.5) });
  };

  /** Bandeau-titre de plan, en haut à gauche (y ≥ 250 pendant les 4 s où le titre de chapitre est affiché). */
  M.head = (ctx, t, t0, title, sub, o = {}) => {
    M.txt(ctx, title, 150, o.y ?? 180, { size: o.size || 48, w: 900, ls: 3, a: M.p(t, t0, 0.6), shadow: o.shadow });
    if (sub) M.txt(ctx, sub, 152, (o.y ?? 180) + 46, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, o.subT ?? t0 + 0.3, 0.6) });
  };

  /** Tampon incliné (« INTERDIT », « FAUX »…). */
  M.stampTxt = (ctx, t, t0, txt, x, y, o = {}) => {
    const p = M.p(t, t0, 0.25, M.e.outCubic);
    if (p <= 0) return;
    const sz = o.size || 80, w = M.measure(ctx, txt, { size: sz, w: 900, ls: 6 }) + 60;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.12); const sc = 1.6 - 0.6 * p; ctx.scale(sc, sc); ctx.globalAlpha *= p * (o.a ?? 1);
    M.rrect(ctx, -w / 2, -sz * 0.8, w, sz * 1.3, 8, { stroke: o.col || A(), w: 9 });
    M.txt(ctx, txt, 0, sz * 0.3, { size: sz, w: 900, ls: 6, al: "center", col: o.col || A() });
    ctx.restore();
  };

  /** Fond assombri plein écran (pour une phrase-choc par-dessus un plan chargé). Opacité ≥ 0.95 conseillée. */
  M.veil = (ctx, a, o = {}) => {
    if (a <= 0) return;
    ctx.save(); ctx.fillStyle = o.col || "rgb(14,14,14)"; ctx.globalAlpha *= a * (o.max ?? 0.96); ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
  };
})();
