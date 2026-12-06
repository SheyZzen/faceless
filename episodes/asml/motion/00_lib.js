// Réglages et éléments visuels propres à l'épisode ASML : Cette entreprise inconnue contrôle le monde de la technologie.
// Les modèles communs (M.facts, M.person, M.big, M.head, M.stampTxt, M.veil) sont dans motion/kit.js.
// Le tunnel 3D (une porte par partie) est dans 00_tunnel.js.
/* global M */
(() => {
  const C = M.C;
  M.SUB.hl = ["asml", "euv", "veldhoven"];
  M.TAIL = 9;
  M.ACCENT = C.red;
  M.LIGHT = "#D9C9F2";                                  // violet très pâle : la lumière EUV (seule couleur froide de l'épisode)

  /** Puce vue de dessus (carré, broches, grille de transistors). */
  M.chip = (ctx, x, y, s, o = {}) => {
    const a = o.a ?? 1; if (a <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
    const h = s / 2;
    ctx.strokeStyle = o.pin || "#6d685f"; ctx.lineWidth = Math.max(2, s / 70);
    for (let i = 0; i < 8; i++) {
      const u = -h + s * (i + 0.5) / 8;
      for (const [x1, y1, x2, y2] of [[u, -h, u, -h - s * 0.12], [u, h, u, h + s * 0.12], [-h, u, -h - s * 0.12, u], [h, u, h + s * 0.12, u]]) {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
    }
    M.rrect(ctx, -h, -h, s, s, s * 0.06, { fill: o.fill || "#1c1c1c", stroke: o.stroke || "#5a564f", w: Math.max(1.5, s / 110) });
    const g = o.grid ?? 1;
    if (g > 0) {
      const n = o.n || 12, m = s * 0.14, cell = (s - 2 * m) / n;
      ctx.globalAlpha *= g;
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
        const hot = o.hot && M.hash(i * 31 + j * 7 + (o.seed || 0)) < o.hot;
        ctx.fillStyle = hot ? C.red : (M.hash(i * 13 + j * 5) < 0.5 ? "#2c2a27" : "#34312d");
        ctx.fillRect(-h + m + i * cell + 1, -h + m + j * cell + 1, cell - 2, cell - 2);
      }
    }
    if (o.label) M.txt(ctx, o.label, 0, h - s * 0.05, { size: s * 0.07, w: 700, fam: "t", ls: 2, al: "center", col: C.grey });
    ctx.restore();
  };

  /** Galette de silicium (disque, grille de puces, reflet irisé discret). p = remplissage de la grille 0..1 */
  M.wafer = (ctx, x, y, r, t, o = {}) => {
    const a = o.a ?? 1; if (a <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha *= a;
    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, "#3a3a40"); g.addColorStop(0.45 + 0.1 * Math.sin(t * 0.6), "#7d7a86"); g.addColorStop(1, "#2a2a2e");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r * 0.97, 0, 7); ctx.clip();
    const n = o.n || 14, cell = (2 * r) / n, p = o.p ?? 1;
    ctx.strokeStyle = "rgba(16,16,16,.55)"; ctx.lineWidth = 1.2;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const cx = -r + (i + 0.5) * cell, cy = -r + (j + 0.5) * cell;
      if (Math.hypot(cx, cy) > r * 0.92) continue;
      const k = (i + j * n) / (n * n);
      if (k > p) continue;
      ctx.fillStyle = o.hl && M.hash(i * 7 + j * 3) < o.hl ? "rgba(165,42,42,.55)" : "rgba(200,185,157,.10)";
      ctx.fillRect(cx - cell / 2 + 2, cy - cell / 2 + 2, cell - 4, cell - 4);
      ctx.strokeRect(cx - cell / 2 + 2, cy - cell / 2 + 2, cell - 4, cell - 4);
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(242,240,234,.35)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.stroke();
    ctx.fillStyle = C.black; ctx.fillRect(-r * 0.12, r - 6, r * 0.24, 8);            // méplat
    ctx.restore();
  };

  /** Dos de téléphone stylisé (rectangle arrondi + bloc photo). */
  M.phone = (ctx, x, y, s, o = {}) => {
    const a = o.a ?? 1; if (a <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s, s); ctx.globalAlpha *= a;
    M.rrect(ctx, -150, -300, 300, 600, 44, { fill: o.fill || "#1d1d1d", stroke: "#4a4844", w: 3 });
    if (!o.front) {
      M.rrect(ctx, -126, -276, 120, 120, 30, { fill: "#141414", stroke: "#3a3a3a", w: 2 });
      M.circle(ctx, -92, -242, 22, { fill: "#0b0b0b", stroke: "#4a4844", w: 2 });
      M.circle(ctx, -40, -190, 22, { fill: "#0b0b0b", stroke: "#4a4844", w: 2 });
    } else {
      M.rrect(ctx, -136, -286, 272, 572, 34, { fill: "#0d0d0d" });
      M.rrect(ctx, -40, -278, 80, 20, 10, { fill: "#1a1a1a" });
    }
    ctx.restore();
  };

  /** Machine de lithographie stylisée (profil : source, optique, plateau). parts = 0..1 dévoile les modules. */
  M.machine = (ctx, x, y, s, t, o = {}) => {
    const a = o.a ?? 1; if (a <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha *= a;
    const st = { fill: "#1b1b1b", stroke: "#55524c", w: 2 };
    M.rrect(ctx, -420, -40, 840, 200, 10, st);                         // corps
    M.rrect(ctx, -400, -230, 260, 190, 10, st);                         // source
    M.rrect(ctx, -110, -300, 260, 260, 10, st);                         // optique
    M.rrect(ctx, 180, -180, 220, 140, 10, st);                          // plateau
    for (let i = 0; i < 7; i++) M.line(ctx, -400 + i * 120, 160, -400 + i * 120, 182, 1, { col: "#55524c", w: 4 });
    M.txt(ctx, o.l1 ?? "SOURCE", -270, -120, { size: 24, w: 700, fam: "t", ls: 4, al: "center", col: C.grey });
    M.txt(ctx, o.l2 ?? "OPTIQUE", 20, -160, { size: 24, w: 700, fam: "t", ls: 4, al: "center", col: C.grey });
    M.txt(ctx, o.l3 ?? "PLAQUETTE", 290, -100, { size: 24, w: 700, fam: "t", ls: 4, al: "center", col: C.grey });
    if (o.beam) {                                                         // trajet de la lumière
      const p = o.beam;
      ctx.save(); ctx.globalAlpha *= 0.9; ctx.shadowColor = M.LIGHT; ctx.shadowBlur = 18;
      M.line(ctx, -270, -150, -30, -150, M.clamp(p * 3), { col: M.LIGHT, w: 5 });
      M.line(ctx, -30, -150, 70, -60, M.clamp(p * 3 - 1), { col: M.LIGHT, w: 5 });
      M.line(ctx, 70, -60, 290, -60, M.clamp(p * 3 - 2), { col: M.LIGHT, w: 5 });
      ctx.restore();
    }
    ctx.restore();
  };

  /** Chaîne d'approvisionnement : nœuds reliés (pictogramme + nom + rôle). nodes = [[icon, nom, rôle, t, accent?]] */
  M.chain = (ctx, t, nodes, y, o = {}) => {
    const n = nodes.length, x0 = o.x0 ?? 230, x1 = o.x1 ?? M.W - 230, step = (x1 - x0) / Math.max(1, n - 1);
    nodes.forEach(([ic, name, role, tm, acc], i) => {
      const x = x0 + i * step, a = M.p(t, tm - 0.1, 0.5, M.e.outBack);
      if (i > 0) M.curve(ctx, [x - step + 95, y], [x - 95, y], 0, M.p(t, tm - 0.5, 0.45), { col: acc ? C.red : C.grey, w: 3, arrow: true });
      if (a <= 0) return;
      M.circle(ctx, x, y, 78 * a, { fill: acc ? C.red : "#1b1b1b", stroke: acc ? C.red : "#4a4844", w: 2.5 });
      M.icon(ctx, ic, x, y, 70, { col: C.white, a });
      M.txt(ctx, name, x, y + 135, { size: o.size || 40, w: 900, ls: 2, al: "center", a });
      if (role) M.txt(ctx, role, x, y + 180, { size: 26, w: 500, fam: "t", al: "center", col: C.beige, a: M.p(t, tm + 0.2, 0.5) });
    });
  };

  /** Chiffre-choc : grand nombre + unité + source. */
  M.stat = (ctx, t, t0, val, unit, o = {}) => {
    const x = o.x ?? M.W / 2, y = o.y ?? 540, a = M.p(t, t0 - 0.1, 0.5);
    if (o.kicker) M.kicker(ctx, o.kicker, x - (o.al === "left" ? 0 : M.measure(ctx, o.kicker, { size: 22, w: 600, fam: "t", ls: 5 }) / 2 + 25), y - (o.size || 170) * 0.95, a);
    M.chars(ctx, val, x, y, t, t0, { size: o.size || 170, w: 900, ls: 3, al: o.al || "center", stagger: 0.05, col: o.col || C.white });
    if (unit) M.txt(ctx, unit, x, y + 70, { size: o.usize || 40, w: 700, ls: 2, al: o.al || "center", col: o.ucol || C.beige, a: M.p(t, t0 + 0.3, 0.5) });
    if (o.src) M.source(ctx, o.src, a);
  };

  /** Habillage vidéo IA : clip plein écran, assombri, teinte chaude, vignette. */
  M.aiClip = (ctx, nom, lt, o = {}) => {
    M.clip(ctx, nom, lt, { vitesse: o.vitesse ?? 0.85, zoom: 1.02 + 0.03 * lt, debut: o.debut || 0 });
    ctx.save(); ctx.fillStyle = `rgba(10,10,10,${o.dark ?? 0.25})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore();
    const g = ctx.createLinearGradient(0, M.H * 0.55, 0, M.H);
    g.addColorStop(0, "rgba(10,10,10,0)"); g.addColorStop(1, "rgba(10,10,10,.75)");
    ctx.fillStyle = g; ctx.fillRect(0, 0, M.W, M.H);
  };

  /** Effet « rembobinage » (VHS) : lignes, décalage, ◀◀ et compteur d'années. */
  M.rewindFx = (ctx, t, a, year, o = {}) => {
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha *= a;
    for (let i = 0; i < 6; i++) {                                           // bandes de bruit qui défilent
      const y = ((t * 900 + i * 197) % (M.H + 80)) - 40, h = 6 + (i % 3) * 5;
      ctx.fillStyle = `rgba(242,240,234,${0.05 + 0.04 * (i % 2)})`; ctx.fillRect(0, y, M.W, h);
    }
    ctx.fillStyle = "rgba(0,0,0,.18)"; for (let y = 0; y < M.H; y += 4) ctx.fillRect(0, y, M.W, 1.5);
    const bl = Math.floor(t * 4) % 2 === 0;
    M.txt(ctx, "◀◀", 110, 150, { size: 64, w: 900, col: C.white, a: bl ? 1 : 0.55 });
    M.txt(ctx, "RETOUR", 265, 146, { size: 36, w: 800, ls: 6, col: C.white });
    if (year != null) M.txt(ctx, String(year), M.W - 110, 150, { size: 72, w: 900, ls: 4, al: "right", col: C.white, shadow: 10 });
    if (o.sub) M.txt(ctx, o.sub, M.W - 110, 196, { size: 24, w: 600, fam: "t", ls: 3, al: "right", col: C.beige });
    ctx.restore();
  };

  /** Fondu au blanc (sortie / entrée par une porte du tunnel). */
  M.white = (ctx, a) => { if (a <= 0) return; ctx.save(); ctx.fillStyle = `rgba(255,248,236,${a})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore(); };

  /** Début d'une partie (02 → 13) : passage dans le tunnel juste après la dernière phrase de la partie précédente.
   *  Renvoie l'heure à laquelle le premier plan 2D de la partie peut commencer (on sort de la lumière). */
  M.enterPart = (id) => {
    const k = +id, S = M.scene[id], prev = M.scene[String(k - 1).padStart(2, "0")];
    const lastW = prev.words[prev.words.length - 1].e;
    const t0 = Math.max(lastW + 0.15, S.start - 2.4);
    M.sfx("corridor_walk", t0 + 0.6, -12, { len: 2.4, fo: 0.6 });
    M.sfx("corridor_tone", t0, -14, { len: 4.2, fo: 1.2 });
    M.sfx("door_open", t0 + 2.9, -9);
    M.sfx("whoosh_soft", t0 + 3.7, -11);
    const end = M.tunnelPass(k, t0);
    return end - 0.05;
  };
})();
