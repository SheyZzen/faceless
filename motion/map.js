// Cartes : Mercator pré-projeté (coordonnées monde 0..1), caméra {x, y, z} (z = largeur du monde en px).
/* global GEO, M */
M.X = (lon) => (lon + 180) / 360;
M.Y = (lat) => {
  const φ = Math.max(-85, Math.min(85, lat)) * Math.PI / 180;
  return (1 - Math.log(Math.tan(Math.PI / 4 + φ / 2)) / Math.PI) / 2;
};
/** Caméra centrée sur (lon, lat). z = taille du monde en pixels (1920 ≈ planisphère entier). */
M.cam = (lon, lat, z) => ({ x: M.X(lon), y: M.Y(lat), z });
M.camLerp = (a, b, p) => ({ x: M.lerp(a.x, b.x, p), y: M.lerp(a.y, b.y, p), z: Math.exp(M.lerp(Math.log(a.z), Math.log(b.z), p)) });
/** Interpolation sur plusieurs étapes [[t, cam], ...] avec easing entre chaque. */
M.camPath = (t, keys, ease = M.e.inOutCubic) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i + 1 < keys.length; i++) {
    const [t0, c0] = keys[i], [t1, c1] = keys[i + 1];
    if (t < t1) return M.camLerp(c0, c1, ease(M.clamp((t - t0) / (t1 - t0))));
  }
  return keys[keys.length - 1][1];
};
M.proj = (lon, lat, cam) => [M.W / 2 + (M.X(lon) - cam.x) * cam.z, M.H / 2 + (M.Y(lat) - cam.y) * cam.z];

M.CITY = {
  corogne: [-8.4115, 43.3623], arteixo: [-8.508, 43.304], madrid: [-3.70, 40.42], porto: [-8.61, 41.15],
  tanger: [-5.80, 35.76], istanbul: [28.98, 41.01], saopaulo: [-46.63, -23.55], lapaz: [-68.15, -16.50],
  shanghai: [121.47, 31.23], guangzhou: [113.26, 23.13], newyork: [-74.0, 40.71], paris: [2.35, 48.86],
  londres: [-0.13, 51.51], tokyo: [139.69, 35.69], dubai: [55.27, 25.2], mexico: [-99.13, 19.43],
  milan: [9.19, 45.46], seoul: [126.98, 37.57], moscou: [37.62, 55.75], sydney: [151.21, -33.87],
  rotterdam: [4.48, 51.92], singapour: [103.82, 1.35], suez: [32.55, 29.97], dhaka: [90.41, 23.81],
  istanbul2: [28.98, 41.01], casablanca: [-7.59, 33.57], lisbonne: [-9.14, 38.72],
};
M.ID = { ES: "724", PT: "620", MA: "504", TR: "792", BR: "076", BO: "068", CN: "156", FR: "250", US: "840",
  BD: "050", IN: "356", VN: "704", IT: "380", GB: "826", DE: "276" };

/**
 * Dessine la carte. o.hl = {id: couleur}, o.land, o.stroke, o.a, o.hlA = {id: alpha}.
 */
M.map = (ctx, cam, o = {}) => {
  if (!M.MAP_SPAN) { let lo = 1e9, hi = -1e9; for (const c of GEO.lo) for (const r of c.r) { lo = Math.min(lo, r.b[0]); hi = Math.max(hi, r.b[2]); } M.MAP_SPAN = hi - lo; }
  const data = cam.z > 5200 ? GEO.hi : GEO.lo;
  const x0 = cam.x - M.W / 2 / cam.z, x1 = cam.x + M.W / 2 / cam.z;
  const y0 = cam.y - M.H / 2 / cam.z, y1 = cam.y + M.H / 2 / cam.z;
  const ox = M.W / 2 - cam.x * cam.z, oy = M.H / 2 - cam.y * cam.z, z = cam.z;
  const hl = o.hl || {};
  ctx.save(); ctx.globalAlpha *= o.a ?? 1; ctx.lineJoin = "round";
  const drawC = (c, fill, stroke, lw) => {
    ctx.beginPath();
    let any = false;
    for (const r of c.r) {
      const b = r.b;
      if (b[2] < x0 || b[0] > x1 || b[3] < y0 || b[1] > y1) continue;
      if ((b[2] - b[0]) * z < 1.2 && (b[3] - b[1]) * z < 1.2) continue;
      const p = r.p; any = true;
      let split = false;
      ctx.moveTo(ox + p[0] * z, oy + p[1] * z);
      for (let i = 2; i < p.length; i += 2) {
        // anneau qui traverse l'antiméridien (Russie, Fidji…) : couper au lieu de tracer un trait horizontal
        if (Math.abs(p[i] - p[i - 2]) > M.MAP_SPAN / 2) { ctx.moveTo(ox + p[i] * z, oy + p[i + 1] * z); split = true; }
        else ctx.lineTo(ox + p[i] * z, oy + p[i + 1] * z);
      }
      if (!split) ctx.closePath();             // un anneau coupé ne se referme pas (sinon trait en travers de la carte)
    }
    if (!any) return;
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  };
  for (const c of data) if (!hl[c.id]) drawC(c, o.land || "#1f1f1f", o.stroke || "#343331", o.lw || 1);
  for (const c of data) if (hl[c.id]) {
    ctx.save(); ctx.globalAlpha *= (o.hlA && o.hlA[c.id] != null) ? o.hlA[c.id] : 1;
    drawC(c, hl[c.id], o.hlStroke || "rgba(242,240,234,.55)", 1.4); ctx.restore();
  }
  ctx.restore();
};
/** Halo de lumière derrière un point (effet profondeur). */
M.glow = (ctx, x, y, r, col = "rgba(165,42,42,0.35)", a = 1) => {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, col); g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.save(); ctx.globalAlpha *= a; ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r); ctx.restore();
};
/** Graticule discret (méridiens/parallèles). */
M.graticule = (ctx, cam, step = 15, a = 0.06) => {
  ctx.save(); ctx.strokeStyle = `rgba(242,240,234,${a})`; ctx.lineWidth = 1; ctx.beginPath();
  for (let lon = -180; lon <= 180; lon += step) { const [x] = M.proj(lon, 0, cam); ctx.moveTo(x, 0); ctx.lineTo(x, M.H); }
  for (let lat = -75; lat <= 80; lat += step) { const [, y] = M.proj(0, lat, cam); ctx.moveTo(0, y); ctx.lineTo(M.W, y); }
  ctx.stroke(); ctx.restore();
};
/** Trajet animé entre deux villes (courbe + point mobile). */
M.route = (ctx, cam, a, b, p, o = {}) => {
  const A = M.proj(...a, cam), B = M.proj(...b, cam);
  const head = M.curve(ctx, A, B, o.bend ?? 0.22, p, { col: o.col || M.C.beige, w: o.w || 2.5, dash: o.dash, a: o.a, arrow: o.arrow });
  if (o.dot && p > 0 && p < 1) M.circle(ctx, head[0], head[1], 5, { fill: o.col || M.C.beige, a: o.a ?? 1 });
  return head;
};
