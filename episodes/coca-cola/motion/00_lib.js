// Éléments visuels de l'épisode Coca-Cola : HUD de « jeu », bandeau Rappel, canette, bouteille, sucre, bulles.
/* global M */
(() => {
  const C = M.C;
  M.SUB.hl = ["eau", "sucrée", "règle", "débloquée", "cocaïne", "recette", "dollar", "fanta"];
  M.TAIL = 9;
  M.COKE = "#B3241F";                                   // rouge « soda » légèrement plus vif, avec parcimonie

  /** HUD de jeu (coin haut droit) : score + règles débloquées. o = {score: "9 VERRES / JOUR", rules: n (0..4), t0} */
  M.RULES = ["VENDRE LE NOM", "ÊTRE INIMITABLE", "ÊTRE PARTOUT", "EFFACER SON NOM"];
  M.hud = (ctx, t, o = {}) => {
    const a = (o.a ?? 1) * M.p(t, o.t0 ?? -1e9, 0.5);
    if (a <= 0) return;
    const X = M.W - 520, Y = 70;
    ctx.save(); ctx.globalAlpha *= a;
    M.rrect(ctx, X, Y, 450, 150, 10, { fill: "rgba(16,16,16,.82)", stroke: "#2f2f2f", w: 1.5 });
    M.icon(ctx, "gamepad-2", X + 36, Y + 38, 32, { col: C.beige });
    M.txt(ctx, "SCORE", X + 64, Y + 47, { size: 20, w: 700, fam: "t", ls: 4, col: C.beige });
    M.txt(ctx, o.score || "", X + 425, Y + 49, { size: 26, w: 900, al: "right", col: C.white });
    for (let i = 0; i < 4; i++) {
      const un = i < (o.rules || 0), hot = o.hot === i;
      const x = X + 28 + i * 104, y = Y + 74;
      M.rrect(ctx, x, y, 92, 56, 6, { fill: un ? (hot ? M.COKE : "#3a1a18") : "#1c1c1c", stroke: un ? M.COKE : "#333", w: 1.5 });
      M.icon(ctx, un ? "lock-open" : "lock", x + 46, y + 28, 26, { col: un ? C.white : C.dim });
    }
    ctx.restore();
  };

  /** Bandeau refrain « RAPPEL : C'EST DE L'EAU SUCRÉE » (+ complément éventuel). */
  M.rappel = (ctx, t, t0, extra = "", y = 520) => {
    const p = M.p(t, t0 - 0.1, 0.45, M.e.outBack);
    if (p <= 0) return;
    const txt = "RAPPEL : C'EST DE L'EAU SUCRÉE" + (extra ? " " + extra : "");
    const o = { size: 44, w: 900, ls: 2 };
    const w = M.measure(ctx, txt, o) + 110;
    ctx.save(); ctx.fillStyle = `rgba(12,12,12,${0.72 * p})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
    ctx.save(); ctx.translate(M.W / 2, y); ctx.rotate(-0.025); ctx.scale(0.85 + 0.15 * p, 0.85 + 0.15 * p); ctx.globalAlpha *= p;
    M.rrect(ctx, -w / 2, -52, w, 92, 6, { fill: M.COKE });
    M.icon(ctx, "droplet", -w / 2 + 50, -6, 40, { col: C.white });
    M.txt(ctx, txt, -w / 2 + 85, 9, o);
    ctx.restore();
  };

  /** Canette (vue de face). */
  M.can = (ctx, x, y, s = 1, o = {}) => {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a ?? 1;
    const w = 150, h = 280;
    const g = ctx.createLinearGradient(-w / 2, 0, w / 2, 0);
    g.addColorStop(0, "#6e1512"); g.addColorStop(0.35, o.col || M.COKE); g.addColorStop(0.55, "#d23a33"); g.addColorStop(1, "#5a110f");
    ctx.fillStyle = g; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 14); ctx.fill();
    ctx.fillStyle = "#bdbdbd"; ctx.fillRect(-w / 2 + 6, -h / 2 - 8, w - 12, 14); ctx.fillRect(-w / 2 + 6, h / 2 - 6, w - 12, 12);
    if (o.label !== "") {
      ctx.save(); ctx.rotate(-0.12);
      M.txt(ctx, o.label || "COLA", 0, 14, { size: 40, w: 900, ls: 1, al: "center", col: C.white, a: 0.92 });
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-w / 2 + 28, -h / 2 + 20); ctx.lineTo(-w / 2 + 28, h / 2 - 20); ctx.stroke();
    ctx.restore();
  };

  /** Contour de la bouteille galbée (tracé progressif p 0→1, remplissage optionnel). */
  const BOT = [[0, -300], [22, -300], [24, -255], [30, -205], [52, -150], [66, -80], [58, -20], [50, 30], [60, 90], [70, 160], [66, 250], [56, 300]];
  M.bottle = (ctx, x, y, s, p = 1, o = {}) => {
    const pts = [...BOT.map(([a, b]) => [-a, b]).reverse(), ...BOT.slice(1)];
    // contour : côté gauche de haut en bas, puis droit de bas en haut
    const outline = [...BOT.map(([a, b]) => [-a, b]), ...BOT.slice().reverse().map(([a, b]) => [a, b])];
    void pts;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= o.a ?? 1;
    if (o.fill && p >= 1) {
      ctx.beginPath(); outline.forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b))); ctx.closePath();
      ctx.fillStyle = o.fill; ctx.fill();
    }
    ctx.strokeStyle = o.col || C.white; ctx.lineWidth = (o.w || 4) / s; ctx.lineJoin = "round"; ctx.lineCap = "round";
    ctx.beginPath();
    const n = outline.length - 1, L = n * M.clamp(p);
    for (let i = 0; i <= Math.floor(L); i++) (i ? ctx.lineTo(...outline[i]) : ctx.moveTo(...outline[i]));
    if (L < n) { const k = Math.floor(L), f = L - k; ctx.lineTo(M.lerp(outline[k][0], outline[k + 1][0], f), M.lerp(outline[k][1], outline[k + 1][1], f)); }
    ctx.stroke();
    if (o.ribs && p >= 1) {                              // cannelures (inspirées de la cabosse de cacao)
      ctx.globalAlpha *= o.ribs; ctx.lineWidth = 2 / s;
      for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(k * 16, -120); ctx.quadraticCurveTo(k * 22, 10, k * 14, 140); ctx.stroke(); }
    }
    ctx.restore();
  };

  /** Morceau de sucre. */
  M.cube = (ctx, x, y, s = 40, a = 1) => {
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "#f2f0ea"; ctx.fillRect(x - s / 2, y - s / 2, s, s);
    ctx.fillStyle = "#d8d4ca"; ctx.beginPath(); ctx.moveTo(x - s / 2, y - s / 2); ctx.lineTo(x - s / 2 + s * 0.25, y - s / 2 - s * 0.25);
    ctx.lineTo(x + s / 2 + s * 0.25, y - s / 2 - s * 0.25); ctx.lineTo(x + s / 2, y - s / 2); ctx.fill();
    ctx.fillStyle = "#bfbab0"; ctx.beginPath(); ctx.moveTo(x + s / 2, y - s / 2); ctx.lineTo(x + s / 2 + s * 0.25, y - s / 2 - s * 0.25);
    ctx.lineTo(x + s / 2 + s * 0.25, y + s / 2 - s * 0.25); ctx.lineTo(x + s / 2, y + s / 2); ctx.fill();
    ctx.restore();
  };

  /** Bulles qui montent dans une zone. */
  M.bubbles = (ctx, t, x, y, w, h, o = {}) => {
    const r = M.rng(o.seed || 3);
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    for (let i = 0; i < (o.n || 40); i++) {
      const bx = x + r() * w, sp = 40 + r() * 120, sz = 2 + r() * 7, ph = r() * h;
      const by = y + h - ((t * sp + ph) % h);
      M.circle(ctx, bx + Math.sin(t * 2 + i) * 4, by, sz, { stroke: o.col || "rgba(242,240,234,.55)", w: 1.5, a: o.a ?? 1 });
    }
    ctx.restore();
  };

  /** Carton « RÈGLE N°X DÉBLOQUÉE » plein écran (succès de jeu). */
  M.unlock = (ctx, t, t0, n, rule) => {
    const a = M.env(t, t0, t0 + 3.2, 0.25, 0.5);
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = "rgba(10,10,10,.78)"; ctx.fillRect(0, 0, M.W, M.H);
    const p = M.p(t, t0, 0.5, M.e.outBack);
    M.glow(ctx, M.W / 2, 430, 420, "rgba(179,36,31,.45)", p);
    M.icon(ctx, M.p(t, t0 + 0.35, 0.1) >= 1 ? "lock-open" : "lock", M.W / 2, 400, 130 * (0.8 + 0.2 * p), { col: C.white, sw: 1.8 });
    M.txt(ctx, `RÈGLE N°${n} DÉBLOQUÉE`, M.W / 2, 580, { size: 64, w: 900, ls: 6, al: "center", a: p });
    M.txt(ctx, rule, M.W / 2, 650, { size: 36, w: 300, ls: 10, al: "center", col: C.beige, a: M.p(t, t0 + 0.3, 0.4) });
    ctx.restore();
  };

  M.chapterNum = {};
})();

// ---------- modèles de plans réutilisables -----------------------------------------------------------
(() => {
  const C = M.C;
  /** Liste de faits (pictogramme + texte) qui apparaissent chacun à son repère. items = [[icon, texte, t, rouge?]] */
  M.facts = (ctx, t, items, x, y, o = {}) => {
    const step = o.step || 92, size = o.size || 38;
    items.forEach(([ic, txt, tm, red], i) => {
      const a = M.p(t, tm - 0.1, 0.45, M.e.outBack);
      if (a <= 0) return;
      const yy = y + i * step + (1 - a) * 14;
      M.circle(ctx, x + 32, yy - size * 0.32, 30, { fill: red ? M.COKE : "#1d1d1d", stroke: red ? M.COKE : "#3a3a3a", w: 1.5, a });
      M.icon(ctx, ic, x + 32, yy - size * 0.32, 32, { col: C.white, a });
      M.txt(ctx, txt, x + 82, yy, { size, w: o.w || 800, ls: o.ls ?? 1.5, col: red ? C.white : (o.col || C.white), a, fam: o.fam });
    });
  };
  /** Carte « joueur » (jeu) : JOUEUR N + nom + rôle, silhouette neutre (aucun portrait inventé). */
  M.player = (ctx, t, t0, n, name, role, x = 160, y = 230) => {
    const a = M.p(t, t0, 0.6, M.e.outBack);
    if (a <= 0) return;
    M.card(ctx, x, y, 760, 250, a, { accent: M.COKE });
    ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = "#2a2826";
    ctx.beginPath(); ctx.arc(x + 120, y + 105, 46, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + 120, y + 230, 82, 70, 0, Math.PI, 0); ctx.fill(); ctx.restore();
    M.txt(ctx, `JOUEUR ${n}`, x + 240, y + 80, { size: 24, w: 700, fam: "t", ls: 7, col: M.COKE, a });
    M.txt(ctx, name, x + 240, y + 145, { size: 58, w: 900, ls: 1, a });
    M.txt(ctx, role, x + 242, y + 192, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, t0 + 0.3, 0.5) });
  };
  /** Date ou chiffre géant lettre à lettre, avec un petit intitulé. */
  M.big = (ctx, t, t0, txt, o = {}) => {
    const y = o.y ?? 520;
    if (o.kicker) M.txt(ctx, o.kicker, o.x ?? M.W / 2, y - (o.size || 180) * 0.85, { size: 26, w: 600, fam: "t", ls: 8, al: o.al || "center", col: C.beige, a: M.p(t, t0 - 0.2, 0.5) });
    M.chars(ctx, txt, o.x ?? M.W / 2, y, t, t0, { size: o.size || 180, w: 900, ls: o.ls ?? 6, al: o.al || "center", stagger: o.stagger ?? 0.06, col: o.col || C.white });
    if (o.sub) M.txt(ctx, o.sub, o.x ?? M.W / 2, y + 70, { size: o.subSize || 34, w: 500, fam: "t", al: o.al || "center", col: o.subCol || C.beige, a: M.p(t, (o.subT ?? t0) + 0.3, 0.5) });
  };
  /** Bandeau-titre de plan, en haut à gauche. */
  M.head = (ctx, t, t0, title, sub, o = {}) => {
    M.txt(ctx, title, 150, o.y ?? 180, { size: o.size || 48, w: 900, ls: 3, a: M.p(t, t0, 0.6), shadow: o.shadow });
    if (sub) M.txt(ctx, sub, 152, (o.y ?? 180) + 46, { size: 28, w: 500, fam: "t", col: C.beige, a: M.p(t, o.subT ?? t0 + 0.3, 0.6) });
  };
  /** Tampon rouge incliné (« INTERDIT », « DROGUE »…). */
  M.stampTxt = (ctx, t, t0, txt, x, y, o = {}) => {
    const p = M.p(t, t0, 0.25, M.e.outCubic);
    if (p <= 0) return;
    const sz = o.size || 80, w = M.measure(ctx, txt, { size: sz, w: 900, ls: 6 }) + 60;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot ?? -0.12); const sc = 1.6 - 0.6 * p; ctx.scale(sc, sc); ctx.globalAlpha *= p * (o.a ?? 1);
    M.rrect(ctx, -w / 2, -sz * 0.8, w, sz * 1.3, 8, { stroke: o.col || M.COKE, w: 9 });
    M.txt(ctx, txt, 0, sz * 0.3, { size: sz, w: 900, ls: 6, al: "center", col: o.col || M.COKE });
    ctx.restore();
  };
})();
