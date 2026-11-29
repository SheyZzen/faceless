// Éléments visuels réutilisés dans l'épisode Zara.
/* global M */
(() => {
  const C = M.C;
  M.SUB.hl = ["esclavage", "deviner", "soldes", "invendus", "record", "fast"];
  M.TAIL = 9; // écran de fin après la narration

  /**
   * Rue de La Corogne vue depuis le trottoir d'en face : façade à galerías vitrées,
   * vitrine au rez-de-chaussée, sol mouillé, pluie.
   * o.mode : "night" | "sunset" ; o.shutter 0..1 ; o.sign : texte de l'enseigne ; o.empty : vitrine vide
   */
  M.street = (ctx, t, o = {}) => {
    const sunset = o.mode === "sunset";
    const r = M.rng(42);
    ctx.save();
    const s = o.zoom || 1;
    ctx.translate(M.W / 2 + (o.cx || 0), M.H / 2 + (o.cy || 0)); ctx.scale(s, s); ctx.translate(-M.W / 2, -M.H / 2);
    // ciel
    const sky = ctx.createLinearGradient(0, -200, 0, 260);
    if (sunset) { sky.addColorStop(0, "#3a2b25"); sky.addColorStop(0.6, "#b0764c"); sky.addColorStop(1, "#d7a877"); }
    else { sky.addColorStop(0, "#07080a"); sky.addColorStop(1, "#15171b"); }
    ctx.fillStyle = sky; ctx.fillRect(-400, -400, M.W + 800, 700);
    // façade
    const fac = ctx.createLinearGradient(0, 120, 0, 900);
    if (sunset) { fac.addColorStop(0, "#5a4434"); fac.addColorStop(1, "#2a211b"); }
    else { fac.addColorStop(0, "#141416"); fac.addColorStop(1, "#1b1b1e"); }
    ctx.fillStyle = fac; ctx.fillRect(-400, 150, M.W + 800, 760);
    // galerías (balcons vitrés blancs typiques de La Corogne), 3 étages
    for (let fl = 0; fl < 3; fl++) {
      const y = 175 + fl * 125;
      for (let k = -1; k < 6; k++) {
        const x = 110 + k * 300, w = 260, h = 105;
        const lit = r() < (sunset ? 0.0 : 0.38);
        ctx.fillStyle = lit ? `rgba(${200 + r() * 40},${150 + r() * 30},${90 + r() * 20},${0.22 + r() * 0.2})` : sunset ? "rgba(255,210,160,0.18)" : "rgba(40,44,52,0.55)";
        ctx.fillRect(x, y, w, h);
        ctx.strokeStyle = sunset ? "rgba(242,236,224,0.55)" : "rgba(200,196,188,0.22)"; ctx.lineWidth = 3;
        ctx.strokeRect(x, y, w, h);
        ctx.lineWidth = 1.5; ctx.beginPath();
        for (let i = 1; i < 6; i++) { ctx.moveTo(x + (w / 6) * i, y); ctx.lineTo(x + (w / 6) * i, y + h); }
        ctx.moveTo(x, y + h * 0.32); ctx.lineTo(x + w, y + h * 0.32); ctx.stroke();
      }
    }
    // corniche
    ctx.fillStyle = sunset ? "#3a2c22" : "#0e0e10"; ctx.fillRect(-400, 560, M.W + 800, 26);
    // enseigne
    ctx.fillStyle = sunset ? "#2a201a" : "#0b0b0c"; ctx.fillRect(470, 595, 980, 70);
    if (o.sign) M.txt(ctx, o.sign, M.W / 2, 643, { size: 44, w: 300, ls: 26, al: "center", col: sunset ? "#e9dcc6" : "#d9d4c8", a: o.signA ?? 0.9 });
    // vitrine
    const wx = 520, wy = 690, ww = 880, wh = 200;
    const lightOn = (1 - (o.shutter || 0)) * (o.empty ? 0.35 : 1);
    const vg = ctx.createLinearGradient(0, wy, 0, wy + wh);
    vg.addColorStop(0, sunset ? "#5b4a3c" : `rgba(242,226,196,${0.75 * lightOn + 0.05})`);
    vg.addColorStop(1, sunset ? "#3b3029" : `rgba(200,160,110,${0.55 * lightOn + 0.04})`);
    ctx.fillStyle = vg; ctx.fillRect(wx, wy, ww, wh);
    if (!o.empty) {               // silhouettes de mannequins
      for (let i = 0; i < 4; i++) {
        const mx = wx + 140 + i * 200;
        ctx.fillStyle = sunset ? "rgba(30,22,18,.65)" : "rgba(40,30,22,.55)";
        ctx.beginPath(); ctx.arc(mx, wy + 52, 15, 0, 7); ctx.fill();
        ctx.beginPath(); ctx.moveTo(mx - 34, wy + 74); ctx.lineTo(mx + 34, wy + 74); ctx.lineTo(mx + 48, wy + wh); ctx.lineTo(mx - 48, wy + wh); ctx.fill();
      }
    }
    // rideau métallique
    const sh = (o.shutter || 0) * wh;
    if (sh > 0) {
      ctx.fillStyle = "#2a2a2d"; ctx.fillRect(wx - 8, wy, ww + 16, sh);
      ctx.strokeStyle = "#3b3b3f"; ctx.lineWidth = 2; ctx.beginPath();
      for (let y = wy + 12; y < wy + sh; y += 13) { ctx.moveTo(wx - 8, y); ctx.lineTo(wx + ww + 8, y); }
      ctx.stroke(); ctx.fillStyle = "#4a4a4f"; ctx.fillRect(wx - 8, wy + sh - 6, ww + 16, 6);
    }
    ctx.strokeStyle = sunset ? "#4a3a2e" : "#26262a"; ctx.lineWidth = 10; ctx.strokeRect(wx - 6, wy - 6, ww + 12, wh + 12);
    // porte
    ctx.fillStyle = sunset ? "#2e241d" : "#101012"; ctx.fillRect(1460, 690, 120, 200);
    // halo de la vitrine sur le trottoir + reflets mouillés
    ctx.fillStyle = sunset ? "#1d1714" : "#0b0b0c"; ctx.fillRect(-400, 900, M.W + 800, 400);
    ctx.save(); ctx.globalAlpha = (sunset ? 0.25 : 0.42 * lightOn + 0.04);
    for (let i = 0; i < 46; i++) {
      const x = wx + (ww / 46) * i + Math.sin(t * 2 + i) * 3;
      const len = 60 + 120 * M.hash(i);
      const g = ctx.createLinearGradient(0, 905, 0, 905 + len);
      g.addColorStop(0, sunset ? "rgba(220,170,120,.8)" : "rgba(242,220,180,.9)"); g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g; ctx.fillRect(x, 905, ww / 46 - 4, len);
    }
    ctx.restore();
    // lampadaire
    ctx.fillStyle = "#08080a"; ctx.fillRect(250, 330, 12, 580);
    ctx.fillRect(250, 330, 90, 8);
    M.glow(ctx, 330, 350, 260, sunset ? "rgba(255,200,140,.10)" : "rgba(255,214,160,.28)");
    ctx.restore();
    // pluie
    if (!sunset && o.rain !== false) {
      ctx.save(); ctx.strokeStyle = "rgba(220,225,235,1)"; ctx.lineCap = "round";
      const rr = M.rng(9);
      for (let i = 0; i < 420; i++) {
        const z = 0.35 + rr() * 0.65, x0 = rr() * (M.W + 300), y0 = rr() * (M.H + 200);
        const vy = 900 + 900 * z, vx = -140 * z;
        const y = ((y0 + t * vy) % (M.H + 200)) - 100, x = ((x0 + t * vx) % (M.W + 300) + M.W + 300) % (M.W + 300) - 150;
        ctx.globalAlpha = 0.07 + 0.2 * z; ctx.lineWidth = 0.6 + 1.4 * z;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + vx * 0.03, y + vy * 0.035); ctx.stroke();
      }
      ctx.restore();
    }
    if (sunset) M.glow(ctx, M.W * 0.8, -50, 900, "rgba(255,190,120,.25)");
  };

  /** Barre de légende « source » discrète en bas à gauche (au-dessus des sous-titres). */
  M.source = (ctx, s, a = 1) => M.txt(ctx, s, 110, 880, { size: 19, w: 500, fam: "t", col: C.grey, a: a * 0.9, ls: 0.5 });

  /** Petit intitulé de section en haut (au-dessus du titre de plan). */
  M.kicker = (ctx, s, x, y, a = 1, o = {}) => {
    M.line(ctx, x, y - 8, x + 36, y - 8, 1, { col: C.red, w: 3, a });
    M.txt(ctx, s, x + 50, y, { size: 22, w: 600, fam: "t", ls: 5, col: C.beige, a, ...o });
  };

  /** Carte « fiche » : rectangle anthracite + titre + texte. */
  M.card = (ctx, x, y, w, h, a, o = {}) => {
    ctx.save(); ctx.globalAlpha *= a;
    ctx.shadowColor = "rgba(0,0,0,.5)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 10;
    M.rrect(ctx, x, y, w, h, o.r ?? 10, { fill: o.fill || "#1a1a1a" });
    ctx.shadowColor = "transparent";
    M.rrect(ctx, x, y, w, h, o.r ?? 10, { stroke: o.stroke || "#2f2f2f", w: 1.5 });
    if (o.accent) ctx.fillStyle = o.accent, ctx.fillRect(x, y + 14, 4, h - 28);
    ctx.restore();
  };
})();
