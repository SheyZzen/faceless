// Scènes 3D dans les plans du moteur (Three.js, rendu WebGL hors écran, copié dans le canvas 2D du plan).
// Style « explicatif » : immeubles procéduraux, vue en transparence (rayons X), personnages pictogrammes,
// tuyaux lumineux, ondes, rue avec arbres, sol miroir, halo lumineux (bloom). Tout dépend uniquement du temps
// → rendu image par image déterministe, compatible avec le rendu parallèle.
//
//   const S = M3.scene({ bg: "#06080b", bloom: 0.7 });
//   const B = M3.building({ floors: 6 }); S.scene.add(B.group);
//   S.update = (lt) => { B.setXray(M.p(lt, 2, 1.5)); M3.cam(S, [{ t: 0, pos: [30, 8, 30], look: [0, 8, 0] }, …], lt); };
//   M.shot({ t0, draw: (ctx, t, s) => { S.draw(ctx, s.lt); /* textes 2D par-dessus */ } });
//
// Exemple complet : motion/exemples/immeuble_xray.js (aperçu : node motion/apercu3d.mjs motion/exemples/immeuble_xray.js).
/* global M, THREE */
(() => {
  const T = window.THREE;
  if (!T) return;
  const W = M.W, H = M.H;
  const M3 = (window.M3 = { T });
  let R = null;
  const renderer = () => {
    if (R) return R;
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    R = new T.WebGLRenderer({ canvas: c, antialias: true, preserveDrawingBuffer: true, powerPreference: "high-performance" });
    R.setPixelRatio(1); R.setSize(W, H, false);
    R.outputColorSpace = T.SRGBColorSpace; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
    R.localClippingEnabled = true;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap;
    return R;
  };
  const col = (c) => new T.Color(c);
  const V = (a) => new T.Vector3(...a);
  M3.mixCol = (a, b, p) => col(a).lerp(col(b), p);
  M3.frac = (x) => x - Math.floor(x);

  // ---------- scène, caméra, rendu ----------
  M3.scene = (o = {}) => {
    const r = renderer();
    const scene = new T.Scene();
    scene.background = col(o.bg ?? "#06080b");
    if (o.fog !== false) scene.fog = new T.Fog(scene.background.clone(), o.fogNear ?? 80, o.fogFar ?? 320);
    const pm = new T.PMREMGenerator(r);
    scene.environment = pm.fromScene(new T.RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = o.env ?? 0.5;
    const camera = new T.PerspectiveCamera(o.fov ?? 38, W / H, 0.1, 3000);
    const rt = new T.WebGLRenderTarget(W, H, { samples: 4, type: T.HalfFloatType });
    const comp = new T.EffectComposer(r, rt);
    comp.addPass(new T.RenderPass(scene, camera));
    const bloom = new T.UnrealBloomPass(new T.Vector2(W, H), o.bloom ?? 0.6, o.bloomRadius ?? 0.45, o.bloomThreshold ?? 1.25);
    comp.addPass(bloom);
    comp.addPass(new T.OutputPass());
    const S = {
      scene, camera, bloom, comp, update: null,
      setBg(c) { scene.background.set(c); if (scene.fog) scene.fog.color.set(c); },
      draw(ctx, lt) { if (S.update) S.update(lt); comp.render(); ctx.drawImage(r.domElement, 0, 0); },
    };
    return S;
  };

  /** Caméra le long de points clés [{t, pos, look, fov?}] (courbe lissée ; ease : M.e.*). */
  M3.cam = (S, keys, lt, ease = M.e.inOutSine) => {
    const n = keys.length, c = S.camera;
    if (!S._camCache || S._camCache.keys !== keys) {
      S._camCache = { keys, pos: new T.CatmullRomCurve3(keys.map((k) => V(k.pos)), false, "centripetal"),
        look: new T.CatmullRomCurve3(keys.map((k) => V(k.look)), false, "centripetal") };
    }
    let i = 0;
    while (i < n - 2 && lt >= keys[i + 1].t) i++;
    const a = keys[i], b = keys[Math.min(i + 1, n - 1)];
    const p = n === 1 ? 0 : ease(M.clamp((lt - a.t) / Math.max(1e-6, b.t - a.t)));
    const u = n === 1 ? 0 : (i + p) / (n - 1);
    c.position.copy(S._camCache.pos.getPoint(u));
    c.lookAt(S._camCache.look.getPoint(u));
    const fov = M.lerp(a.fov ?? 38, b.fov ?? a.fov ?? 38, p);
    if (fov !== c.fov) { c.fov = fov; c.updateProjectionMatrix(); }
  };

  // ---------- matériaux ----------
  M3.line = (c = "#d8e8ff", width = 1.6, opacity = 1) => {
    const m = new T.LineMaterial({ color: col(c), linewidth: width, transparent: true, opacity, depthWrite: false });
    m.resolution.set(W, H);
    return m;
  };
  const segs = (arr) => { const g = new T.LineSegmentsGeometry(); g.setPositions(arr); return g; };
  M3.lines = (arr, mat) => new T.LineSegments2(segs(arr), mat);
  const boxEdges = (w, h, d, y0 = 0) => {
    const e = new T.EdgesGeometry(new T.BoxGeometry(w, h, d)); e.translate(0, y0 + h / 2, 0);
    return Array.from(e.attributes.position.array);
  };
  M3.glass = (c = "#9cc3ff", opacity = 0.1) => new T.MeshBasicMaterial({ color: col(c), transparent: true, opacity,
    depthWrite: false, side: T.DoubleSide });
  /** couleur lumineuse (halo) : intensité > 1 = brille */
  M3.glow = (c = "#ff2b2b", k = 3, opacity = 1) => new T.MeshBasicMaterial({ color: col(c).multiplyScalar(k),
    transparent: opacity < 1, opacity, toneMapped: false });

  // ---------- immeuble procédural (style pierre de taille, toit en zinc) ----------
  const facade = (wm, floors, fh, o, rnd) => {
    const ppm = 40, cw = Math.round(wm * ppm), ch = Math.round(floors * fh * ppm);
    const c = document.createElement("canvas"); c.width = cw; c.height = ch;
    const g = c.getContext("2d");
    g.fillStyle = o.pierre; g.fillRect(0, 0, cw, ch);
    g.strokeStyle = "rgba(0,0,0,0.05)"; g.lineWidth = 1;
    for (let y = 0; y < ch; y += ppm * 0.5) { g.beginPath(); g.moveTo(0, y); g.lineTo(cw, y); g.stroke(); }
    const cols = Math.max(2, Math.round(wm / 2.7)), cwid = cw / cols;
    for (let f = 0; f < floors; f++) {
      const top = ch - (f + 1) * fh * ppm, fhp = fh * ppm;
      g.fillStyle = "rgba(0,0,0,0.10)"; g.fillRect(0, top + fhp - 6, cw, 6);                    // corniche
      g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, top + fhp - 9, cw, 3);
      for (let k = 0; k < cols; k++) {
        const ww = cwid * (f === 0 ? 0.55 : 0.42), wh = fhp * (f === 0 ? 0.74 : 0.6);
        const x = k * cwid + (cwid - ww) / 2, y = top + fhp - wh - (f === 0 ? 8 : fhp * 0.16);
        const door = f === 0 && k === Math.floor(cols / 2);
        g.fillStyle = "#f3efe6"; g.fillRect(x - 5, y - 5, ww + 10, wh + 10);                       // encadrement
        const gr = g.createLinearGradient(0, y, 0, y + wh);
        if (door) { gr.addColorStop(0, "#2c4a3c"); gr.addColorStop(1, "#1d3328"); }
        else { gr.addColorStop(0, "#5d6f86"); gr.addColorStop(1, f === 0 ? "#1f2731" : "#2a3442"); }
        g.fillStyle = gr; g.fillRect(x, y, ww, wh);
        if (!door) {
          g.fillStyle = "#e9e5dc"; g.fillRect(x + ww / 2 - 1.5, y, 3, wh); g.fillRect(x, y + wh * 0.38, ww, 3);  // croisillons
          if (f > 0 && rnd() < 0.35) { g.fillStyle = "rgba(240,235,225,0.75)"; g.fillRect(x, y, ww * (0.3 + rnd() * 0.2), wh); } // volet
        }
      }
      if (o.balcons.includes(f)) {                                                                     // balcon filant
        const y = top + fhp - fhp * 0.16;
        g.fillStyle = "#1b1d20"; g.fillRect(0, y - 2, cw, 4); g.fillRect(0, y - fhp * 0.22, cw, 3);
        for (let x = 4; x < cw; x += 7) g.fillRect(x, y - fhp * 0.22, 1.5, fhp * 0.22);
      }
    }
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8;
    return t;
  };

  /** Immeuble : { group, solid, xray, height, top, floorY(i), setXray(p) }. p 0→1 : balayage du haut vers le bas. */
  M3.building = (o = {}) => {
    const floors = o.floors ?? 6, w = o.w ?? 14, d = o.d ?? 10, fh = o.fh ?? 3.2, rnd = M.rng(o.seed ?? 3);
    const st = { pierre: o.pierre ?? "#e6dfd2", balcons: o.balcons ?? [1, floors - 2] };
    const h = floors * fh, roofH = o.roof ?? 3.2;
    const group = new T.Group(), solid = new T.Group(), xray = new T.Group();
    group.add(solid, xray);
    const cutS = new T.Plane(new T.Vector3(0, -1, 0), 1e4), cutX = new T.Plane(new T.Vector3(0, 1, 0), -1e4);
    const fw = facade(w, floors, fh, st, rnd), fd = facade(d, floors, fh, st, rnd);
    const mk = (map) => new T.MeshStandardMaterial({ map, roughness: 0.85, metalness: 0, clippingPlanes: [cutS] });
    const roofM = new T.MeshStandardMaterial({ color: "#6e7884", roughness: 0.55, metalness: 0.35, clippingPlanes: [cutS] });
    const body = new T.Mesh(new T.BoxGeometry(w, h, d), [mk(fd), mk(fd), roofM, roofM, mk(fw), mk(fw)]);
    body.position.y = h / 2; body.castShadow = body.receiveShadow = true; solid.add(body);
    const rg = new T.CylinderGeometry(Math.SQRT1_2 * 0.74, Math.SQRT1_2, 1, 4, 1); rg.rotateY(Math.PI / 4);
    const roof = new T.Mesh(rg, roofM); roof.scale.set(w, roofH, d); roof.position.y = h + roofH / 2; roof.castShadow = true; solid.add(roof);
    for (let k = 0; k < 3; k++) {                                                                       // cheminées
      const ch = new T.Mesh(new T.BoxGeometry(0.8, 1.6, 0.6), mk(null)); ch.material.color = col("#cfc6b6");
      ch.position.set((k - 1) * w * 0.3, h + roofH + 0.4, (rnd() - 0.5) * d * 0.4); solid.add(ch);
    }
    // version transparente : arêtes, planchers, contours des fenêtres
    const lineM = M3.line(o.xrayCol ?? "#d6e6ff", 1.4, 0.9); lineM.clippingPlanes = [cutX];
    const winM = M3.line(o.xrayCol ?? "#d6e6ff", 1, 0.45); winM.clippingPlanes = [cutX];
    const glassM = M3.glass("#bcd6ff", 0.045); glassM.clippingPlanes = [cutX];
    const slabM = M3.glass("#e4eeff", 0.14); slabM.clippingPlanes = [cutX];
    const shell = new T.Mesh(new T.BoxGeometry(w, h, d), glassM); shell.position.y = h / 2; xray.add(shell);
    const roofX = new T.Mesh(rg, glassM); roofX.scale.copy(roof.scale); roofX.position.copy(roof.position); xray.add(roofX);
    const e = boxEdges(w, h, d);
    const re = new T.EdgesGeometry(rg); re.scale(w, roofH, d); re.translate(0, h + roofH / 2, 0);
    e.push(...re.attributes.position.array);
    const win = [];
    for (let f = 0; f <= floors; f++) {
      e.push(...boxEdges(w, 0.001, d, f * fh).slice(0, 24));                                           // contour de chaque plancher
      if (f > 0 && f < floors) {
        const s = new T.Mesh(new T.BoxGeometry(w - 0.2, 0.18, d - 0.2), slabM); s.position.y = f * fh; xray.add(s);
      }
    }
    const rect = (pts) => { for (let i = 0; i < 4; i++) win.push(...pts[i], ...pts[(i + 1) % 4]); };
    for (const [len, axis, sgn] of [[w, "x", 1], [w, "x", -1], [d, "z", 1], [d, "z", -1]]) {
      const cols = Math.max(2, Math.round(len / 2.7)), cw = len / cols;
      for (let f = 0; f < floors; f++) for (let k = 0; k < cols; k++) {
        const ww = cw * 0.42, wh = fh * 0.6, u0 = -len / 2 + k * cw + (cw - ww) / 2, y0 = f * fh + fh * 0.16;
        const P = (u, y) => (axis === "x" ? [u, y, sgn * d / 2] : [sgn * w / 2, y, u]);
        rect([P(u0, y0), P(u0 + ww, y0), P(u0 + ww, y0 + wh), P(u0, y0 + wh)]);
      }
    }
    xray.add(M3.lines(e, lineM), M3.lines(win, winM));
    const scanM = M3.line("#ffffff", 3, 1);
    const scan = M3.lines(boxEdges(w + 0.3, 0.001, d + 0.3).slice(0, 24), scanM); xray.add(scan);
    const top = h + roofH;
    const B = {
      group, solid, xray, height: h, top, w, d, fh, floors,
      floorY: (i) => i * fh,
      setXray(p) {
        const thr = M.lerp(top + 0.5, -0.5, M.clamp(p));
        cutS.constant = thr; cutX.constant = -thr;
        solid.visible = p < 1; xray.visible = p > 0;
        scan.position.y = thr; scan.visible = p > 0 && p < 1;
      },
    };
    B.setXray(0);
    return B;
  };

  // ---------- personnage pictogramme ----------
  M3.person = (o = {}) => {
    const g = new T.Group(), c = o.col ?? "#8db3f2";
    const mat = new T.MeshStandardMaterial({ color: col(c), roughness: 0.35, emissive: col(c), emissiveIntensity: 0.12 });
    const cap = (r, l) => new T.Mesh(new T.CapsuleGeometry(r, l, 6, 14), mat);
    for (const x of [-0.12, 0.12]) { const l = cap(0.1, 0.7); l.position.set(x, 0.45, 0); g.add(l); }
    const torso = cap(0.22, 0.45); torso.position.y = 1.2; g.add(torso);
    const head = new T.Mesh(new T.SphereGeometry(0.17, 20, 16), mat); head.position.y = 1.72; g.add(head);
    const arms = [-1, 1].map((sx) => {
      const pv = new T.Group(); pv.position.set(sx * 0.3, 1.42, 0);
      const a = cap(0.07, 0.5); a.position.y = -0.3; pv.add(a); g.add(pv); return pv;
    });
    g.traverse((m) => { if (m.isMesh) m.castShadow = true; });
    g.userData = { mat, arms };
    /** bras droit vers l'avant (0 → 1) */
    g.pose = (p) => { arms[1].rotation.x = -M.clamp(p) * 1.35; };
    /** couleur (ex. surbrillance) */
    g.tint = (c2, glow = 0) => { mat.color.set(c2); mat.emissive.set(c2); mat.emissiveIntensity = 0.12 + glow; };
    return g;
  };

  // ---------- tuyau lumineux (pousse de haut en bas), impulsions ----------
  M3.pipe = (o = {}) => {
    const y0 = o.y0 ?? 0, y1 = o.y1 ?? 20, r = o.r ?? 0.14;
    const g = new T.Group(); g.position.set(o.x ?? 0, 0, o.z ?? 0);
    const geo = new T.CylinderGeometry(r, r, 1, 16); geo.translate(0, -0.5, 0);
    const tube = new T.Mesh(geo, M3.glow(o.col ?? "#ff2b2b", o.k ?? 4.5)); tube.position.y = y1; g.add(tube);
    const pulses = [...Array(o.pulses ?? 4)].map(() => {
      const m = new T.Mesh(new T.CylinderGeometry(r * 1.25, r * 1.25, 0.6, 16), M3.glow("#ffd0d0", 6)); g.add(m); return m;
    });
    g.grow = (p) => { tube.scale.y = Math.max(1e-3, (y1 - y0) * M.clamp(p)); tube.visible = p > 0; };
    /** impulsions qui descendent (débit) : on 0 → 1 */
    g.flow = (lt, on = 1, speed = 0.45) => pulses.forEach((m, i) => {
      const ph = M3.frac(lt * speed + i / pulses.length);
      m.position.y = M.lerp(y1, y0, ph); m.visible = on > 0.01; m.material.opacity = on; m.material.transparent = on < 1;
    });
    g.grow(1); g.flow(0, 0);
    return g;
  };

  // ---------- ondes (anneaux qui s'élargissent) ----------
  M3.waves = (o = {}) => {
    const g = new T.Group(); g.position.set(...(o.at ?? [0, 0, 0]));
    const n = o.n ?? 3, levels = o.levels ?? [0];
    const rings = [];
    for (const y of levels) for (let i = 0; i < n; i++) {
      const m = new T.Mesh(new T.TorusGeometry(1, o.tube ?? 0.035, 6, 72), M3.glow(o.col ?? "#ff3b3b", 5, 1));
      m.material.transparent = true; m.material.depthWrite = false; m.material.blending = T.AdditiveBlending;
      if (!o.vertical) m.rotation.x = Math.PI / 2;
      m.position.y = y; g.add(m); rings.push({ m, i });
    }
    /** on : 0 → 1 (intensité) */
    g.update = (lt, on = 1) => rings.forEach(({ m, i }) => {
      const ph = M3.frac(lt * (o.speed ?? 0.8) + i / n), s = (o.r0 ?? 0.3) + ph * (o.r1 ?? 4);
      m.scale.set(s, s, s); m.material.opacity = on * (1 - ph) ** 1.6; m.visible = on > 0.01;
    });
    g.update(0, 0);
    return g;
  };

  // ---------- pièce en coupe (salle de bains : lavabo, douche, WC) ----------
  M3.room = (o = {}) => {
    const w = o.w ?? 3.4, d = o.d ?? 3, h = o.h ?? 2.8, g = new T.Group();
    const white = new T.MeshStandardMaterial({ color: "#f4f7fc", roughness: 0.25, transparent: true, opacity: 0.92 });
    const wall = M3.glass("#cfe0ff", 0.12);
    const floor = new T.Mesh(new T.BoxGeometry(w, 0.12, d), new T.MeshStandardMaterial({ color: "#dfe8f5", roughness: 0.4 }));
    floor.position.y = -0.06; floor.receiveShadow = true; g.add(floor);
    for (const [x, z, ww, dd] of [[0, -d / 2, w, 0.06], [-w / 2, 0, 0.06, d]]) {
      const m = new T.Mesh(new T.BoxGeometry(ww, h, dd), wall); m.position.set(x, h / 2, z); g.add(m);
    }
    g.add(M3.lines(boxEdges(w, h, d), M3.line("#ffffff", 2, 0.9)));
    const add = (geo, x, y, z, m = white) => { const k = new T.Mesh(geo, m); k.position.set(x, y, z); k.castShadow = true; g.add(k); return k; };
    add(new T.RoundedBoxGeometry(0.7, 0.16, 0.48, 3, 0.05), -w * 0.25, 0.86, -d / 2 + 0.3);           // lavabo
    add(new T.CylinderGeometry(0.1, 0.14, 0.8, 16), -w * 0.25, 0.4, -d / 2 + 0.3);
    add(new T.CylinderGeometry(0.025, 0.025, 0.22, 10), -w * 0.25, 1.02, -d / 2 + 0.12);              // robinet
    add(new T.RoundedBoxGeometry(0.42, 0.42, 0.6, 3, 0.12), w * 0.32, 0.22, -d / 2 + 0.4);            // WC
    add(new T.RoundedBoxGeometry(0.42, 0.5, 0.16, 3, 0.05), w * 0.32, 0.6, -d / 2 + 0.1);
    add(new T.CylinderGeometry(0.025, 0.025, 2.1, 10), w * 0.05, 1.05, -d / 2 + 0.1);                // douche
    add(new T.CylinderGeometry(0.16, 0.16, 0.03, 20), w * 0.05, 2.1, -d / 2 + 0.3);
    const glassP = new T.Mesh(new T.BoxGeometry(0.02, 2, 1), M3.glass("#e8f1ff", 0.18)); glassP.position.set(w * 0.18, 1, -d / 2 + 0.55); g.add(glassP);
    g.userData = { w, d, h, sink: V([-w * 0.25, 0.9, -d / 2 + 0.3]) };
    return g;
  };

  // ---------- rue (sol, trottoirs, marquage, immeubles voisins, arbres) ; isolate(p) les fait disparaître ----------
  M3.street = (S, o = {}) => {
    const g = new T.Group(), fade = [], sink = [];
    const fm = (c, rough = 0.95) => { const m = new T.MeshStandardMaterial({ color: col(c), roughness: rough, transparent: true }); fade.push(m); return m; };
    const plane = (w, d, m, y = 0) => { const p = new T.Mesh(new T.PlaneGeometry(w, d), m); p.rotation.x = -Math.PI / 2; p.position.y = y; p.receiveShadow = true; g.add(p); return p; };
    const hw = o.heroW ?? 14, hd = o.heroD ?? 10;
    plane(600, 600, fm("#3b3e43"), 0);                                                           // chaussée
    const side = fm("#a39e95");
    for (const [x, z, w, d] of [[0, -hd / 2 - 8, 600, 9], [0, hd / 2 + 16, 600, 9], [-hw / 2 - 9, 0, 9, 600], [hw / 2 + 17, 0, 9, 600]]) {
      const b = new T.Mesh(new T.BoxGeometry(w, 0.2, d), side); b.position.set(x, 0.1, z); b.receiveShadow = true; g.add(b);
    }
    const mark = fm("#e8e6df", 0.6);
    for (let k = -30; k < 30; k++) {
      plane(2.2, 0.18, mark, 0.02).position.set(k * 5, 0.02, hd / 2 + 6);
      const q = plane(0.18, 2.2, mark, 0.02); q.position.set(hw / 2 + 6, 0.02, k * 5);
    }
    const rnd = M.rng(o.seed ?? 11);
    const blocks = o.blocks ?? [[-hw - 13, 0], [0, -hd - 21], [-hw - 13, -hd - 21], [hw + 26, 0], [0, hd + 33], [hw + 26, hd + 33], [-hw - 13, hd + 33], [hw + 26, -hd - 21]];
    for (const [x, z] of blocks) {
      const b = M3.building({ floors: 5 + Math.floor(rnd() * 3), w: hw, d: hd, seed: Math.floor(rnd() * 99), pierre: ["#e8e1d4", "#ddd5c6", "#efe9dd"][Math.floor(rnd() * 3)] });
      b.group.position.set(x, 0, z); g.add(b.group); sink.push(b.group);
    }
    const trunkM = new T.MeshStandardMaterial({ color: "#4a3b2c", roughness: 1 }), leafM = new T.MeshStandardMaterial({ color: "#5d7a3e", roughness: 0.9, flatShading: true });
    for (let k = -10; k < 10; k++) for (const [x, z] of [[k * 9 + 3, hd / 2 + 13.5], [hw / 2 + 14.5, k * 9 + 3]]) {
      if (Math.abs(x) < hw / 2 + 2 && Math.abs(z) < hd / 2 + 2) continue;
      const t = new T.Group();
      const tr = new T.Mesh(new T.CylinderGeometry(0.18, 0.25, 3.2, 8), trunkM); tr.position.y = 1.6; t.add(tr);
      for (let j = 0; j < 3; j++) {
        const l = new T.Mesh(new T.IcosahedronGeometry(1.5 + rnd() * 0.6, 1), leafM);
        l.position.set((rnd() - 0.5) * 1.4, 3.8 + rnd() * 1.2, (rnd() - 0.5) * 1.4); l.castShadow = true; t.add(l);
      }
      t.position.set(x, 0.2, z); g.add(t); sink.push(t);
    }
    const plinth = new T.Mesh(new T.BoxGeometry(hw + 3, 0.2, hd + 3), new T.MeshStandardMaterial({ color: "#a39e95", roughness: 0.95 }));
    plinth.position.y = 0.1; plinth.receiveShadow = true;                                          // trottoir sous l'immeuble (reste)
    S.scene.add(g, plinth);
    // ciel et lumière
    const sun = new T.DirectionalLight("#fff4e2", 2.1); sun.position.set(-40, 60, 30); sun.castShadow = true;
    Object.assign(sun.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, far: 200 }); sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.bias = -0.0005; S.scene.add(sun);
    const hemi = new T.HemisphereLight("#cfe3ff", "#5a5650", 1.2); S.scene.add(hemi);
    // sol miroir sombre (apparaît quand l'immeuble est isolé)
    const mirror = new T.Reflector(new T.PlaneGeometry(800, 800), { textureWidth: W / 2, textureHeight: H / 2, color: 0x3a3d42 });
    mirror.rotation.x = -Math.PI / 2; mirror.position.y = -0.02; S.scene.add(mirror);
    const dim = new T.Mesh(new T.PlaneGeometry(800, 800), new T.MeshBasicMaterial({ color: "#05070a", transparent: true, opacity: 0.6, depthWrite: false }));
    dim.rotation.x = -Math.PI / 2; dim.position.y = -0.01; S.scene.add(dim);
    const sky = o.sky ?? "#9ec0e2", night = o.night ?? "#05070a";
    const street = {
      group: g, sun, hemi, mirror,
      /** 0 : rue en plein jour → 1 : immeuble seul sur sol miroir, fond noir */
      isolate(p) {
        p = M.clamp(p);
        fade.forEach((m) => { m.opacity = 1 - p; m.visible = p < 1; });
        sink.forEach((s, i) => { s.position.y = -M.e.inCubic(M.clamp(p * 1.6 - (i % 5) * 0.08)) * 40; s.visible = p < 0.98; });
        S.setBg(M3.mixCol(sky, night, p));
        sun.intensity = M.lerp(2.1, 1.2, p); hemi.intensity = M.lerp(1.2, 0.35, p);
        mirror.visible = dim.visible = p > 0.01;
        if (S.scene.fog) { S.scene.fog.near = M.lerp(90, 60, p); S.scene.fog.far = M.lerp(360, 220, p); }
      },
    };
    street.isolate(0);
    return street;
  };
})();
