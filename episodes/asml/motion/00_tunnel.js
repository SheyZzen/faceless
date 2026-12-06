// Fil rouge de l'épisode ASML : un tunnel 3D dans lequel on avance au fil de l'histoire.
// Une porte par partie (02 → 13), alternativement à droite et à gauche : la caméra sort de la porte précédente,
// avance dans le couloir, se tourne, la porte s'ouvre sur une lumière blanche et on entre dans la partie suivante.
// Partie 14 : rembobinage (on repasse devant toutes les portes en marche arrière).
//   M.tunnelPass(k, t0)          → plan « sortie de la porte k-1 → entrée par la porte k » (≈ 4,4 s)
//   M.tunnelRewind(t0, dur)      → plan de rembobinage (porte 13 → entrée du tunnel)
/* global M, M3 */
(() => {
  if (!window.M3) return;
  const T = M3.T, C = M.C;
  const SP = 16, HW = 3, HH = 4.2, DW = 1.7, DH = 2.8;
  const TITRES = {
    "02": "Graver avec de la lumière", "03": "Le hangar qui prenait l'eau", "04": "Presque fermée",
    "05": "Le chef d'orchestre", "06": "Le pari impossible", "07": "Dans la machine", "08": "Le prix du pari",
    "09": "Seule au monde", "10": "La fièvre de l'IA", "11": "La guerre des puces", "12": "Les secrets de Veldhoven",
    "13": "Le point faible",
  };
  const K0 = 2, K1 = 13;
  const zOf = (k) => -SP * (k - 1);
  const side = (k) => (k % 2 === 0 ? 1 : -1);
  M.tunnelZ = zOf; M.tunnelSide = side; M.tunnelTitles = TITRES;

  let S = null, doors = {}, camLight = null, labelsDone = false;
  const std = (c, r = 0.85, m = 0) => new T.MeshStandardMaterial({ color: c, roughness: r, metalness: m });

  const build = () => {
    S = M3.scene({ bg: "#060606", bloom: 0.85, bloomThreshold: 1.0, bloomRadius: 0.5, fogNear: 8, fogFar: 62, fov: 52, env: 0.35 });
    const sc = S.scene;
    sc.add(new T.AmbientLight("#ffffff", 0.18));
    camLight = new T.PointLight("#f2e6cf", 22, 16, 1.6); sc.add(camLight);
    const zA = 24, zB = zOf(K1) - 40, L = zA - zB, zm = (zA + zB) / 2;
    // sol (légèrement réfléchissant), plafond
    const floor = new T.Mesh(new T.PlaneGeometry(2 * HW, L), std("#0f0f0f", 0.3, 0.55));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, zm); sc.add(floor);
    const ceil = new T.Mesh(new T.PlaneGeometry(2 * HW, L), std("#0b0b0b", 0.9));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, HH, zm); sc.add(ceil);
    // murs en segments (trous aux portes)
    const wallMat = std("#161616", 0.88);
    for (const sd of [1, -1]) {
      const holes = [];
      for (let k = K0; k <= K1; k++) if (side(k) === sd) holes.push(zOf(k));
      let z = zA;
      const seg = (z1, z2, y0 = 0, y1 = HH) => {
        const len = z1 - z2; if (len <= 0.01) return;
        const m = new T.Mesh(new T.PlaneGeometry(len, y1 - y0), wallMat);
        m.rotation.y = -sd * Math.PI / 2; m.position.set(sd * HW, (y0 + y1) / 2, (z1 + z2) / 2); sc.add(m);
      };
      for (const zc of holes) { seg(z, zc + DW / 2); seg(zc + DW / 2, zc - DW / 2, DH, HH); z = zc - DW / 2; }
      seg(z, zB);
    }
    // nervures (portiques) tous les 4 m + bandes lumineuses continues
    const rib = std("#1d1d1d", 0.7, 0.2);
    for (let z = zA; z > zB; z -= 4) {
      let near = false; for (let k = K0; k <= K1; k++) if (Math.abs(z - zOf(k)) < DW) near = true;
      if (near) continue;
      for (const sd of [1, -1]) { const p = new T.Mesh(new T.BoxGeometry(0.22, HH, 0.3), rib); p.position.set(sd * (HW - 0.11), HH / 2, z); sc.add(p); }
      const b = new T.Mesh(new T.BoxGeometry(2 * HW, 0.22, 0.3), rib); b.position.set(0, HH - 0.11, z); sc.add(b);
    }
    const strip = (x, y, w, h, c, k) => { const m = new T.Mesh(new T.BoxGeometry(w, h, L), M3.glow(c, k)); m.position.set(x, y, zm); sc.add(m); };
    strip(0, HH - 0.02, 0.12, 0.03, "#f2ead8", 2.4);              // trait de lumière au plafond
    for (const sd of [1, -1]) strip(sd * (HW - 0.03), 0.04, 0.05, 0.05, "#c8b99d", 1.5);   // plinthes lumineuses
    // portes
    for (let k = K0; k <= K1; k++) {
      const sd = side(k), zc = zOf(k), id = String(k).padStart(2, "0");
      const g = new T.Group(); sc.add(g);
      // lumière derrière la porte
      const lightMat = M3.glow("#fff6e6", 0.0);
      const back = new T.Mesh(new T.PlaneGeometry(4, 4), lightMat);
      back.rotation.y = -sd * Math.PI / 2; back.position.set(sd * (HW + 1.6), 1.8, zc); g.add(back);
      // encadrement lumineux
      const frameMat = M3.glow("#c8b99d", 1.3);
      const fr = (w, h, d, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), frameMat); m.position.set(x, y, z); g.add(m); };
      fr(0.06, DH, 0.06, sd * (HW - 0.02), DH / 2, zc + DW / 2 + 0.04);
      fr(0.06, DH, 0.06, sd * (HW - 0.02), DH / 2, zc - DW / 2 - 0.04);
      fr(0.06, 0.06, DW + 0.14, sd * (HW - 0.02), DH + 0.03, zc);
      // battant (pivot côté caméra), face avant texturée (numéro + titre)
      const pivot = new T.Group(); pivot.position.set(sd * (HW + 0.03), 0, zc + DW / 2); g.add(pivot);
      const faceMat = new T.MeshStandardMaterial({ color: "#ffffff", roughness: 0.6, metalness: 0.1 });
      const darkMat = std("#1b1b1b", 0.6, 0.2);
      const mats = [darkMat, darkMat, darkMat, darkMat, darkMat, darkMat];
      const leaf = new T.Mesh(new T.BoxGeometry(0.06, DH - 0.02, DW - 0.02), mats);
      leaf.position.set(0, DH / 2, -DW / 2); pivot.add(leaf);
      // panneau en drapeau au-dessus de la porte (lisible en approche)
      const signMat = new T.MeshBasicMaterial({ color: "#ffffff", transparent: true });
      const sign = new T.Mesh(new T.PlaneGeometry(1.5, 0.5), signMat);
      sign.position.set(sd * (HW - 0.78), DH + 0.62, zc + DW / 2 + 0.25); g.add(sign);
      const signBack = new T.Mesh(new T.PlaneGeometry(1.5, 0.5), std("#121212")); signBack.rotation.y = Math.PI;
      signBack.position.copy(sign.position); signBack.position.z -= 0.01; g.add(signBack);
      const pl = new T.PointLight("#fff1dc", 0, 9, 1.5); pl.position.set(sd * (HW + 1.0), 1.6, zc); g.add(pl);
      doors[k] = { id, sd, zc, pivot, leaf, mats, faceMat, signMat, lightMat, frameMat, pl };
    }
  };

  const tex = (w, h, draw) => {
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; return t;
  };
  const wrap = (g, s, maxW) => {
    const words = s.split(" "), lines = []; let cur = "";
    for (const w of words) { const n = cur ? cur + " " + w : w; if (g.measureText(n).width > maxW && cur) { lines.push(cur); cur = w; } else cur = n; }
    if (cur) lines.push(cur); return lines;
  };
  if (document.fonts) for (const f of ["900 100px IDisp", "800 50px IDisp", "700 30px IText", "600 30px IText"]) document.fonts.load(f);
  const labels = () => {
    if (labelsDone) return;
    if (document.fonts && !["900 100px IDisp", "800 50px IDisp", "700 30px IText"].every((f) => document.fonts.check(f))) return;
    labelsDone = true;
    for (const d of Object.values(doors)) {
      const titre = TITRES[d.id].toUpperCase();
      // face du battant (côté couloir = face +x pour sd=-1, -x pour sd=+1)
      d.faceMat.map = tex(512, 846, (g, w, h) => {
        g.fillStyle = "#1e1e1e"; g.fillRect(0, 0, w, h);
        g.strokeStyle = "#2c2c2c"; g.lineWidth = 6; g.strokeRect(26, 26, w - 52, h - 52);
        g.fillStyle = "#a52a2a"; g.fillRect(60, 120, 70, 8);
        g.fillStyle = "#c8b99d"; g.font = "600 30px IText"; g.fillText("CRAN", 60, 100);
        g.fillStyle = "#d9d6cf"; g.font = "900 230px IDisp"; g.fillText(d.id, 48, 340);
        g.font = "800 50px IDisp"; g.fillStyle = "#d9d6cf";
        wrap(g, titre, w - 120).forEach((l, i) => g.fillText(l, 60, 440 + i * 60));
        g.fillStyle = "#6a6a6a"; g.fillRect(w - 64, h * 0.62, 12, 70);           // poignée
      });
      d.faceMat.needsUpdate = true;
      d.mats[d.sd === 1 ? 1 : 0] = d.faceMat; d.leaf.material = d.mats;
      d.signMat.map = tex(600, 200, (g, w, h) => {
        g.fillStyle = "#141414"; g.fillRect(0, 0, w, h);
        g.fillStyle = "#a52a2a"; g.fillRect(0, 0, 10, h);
        g.fillStyle = "#f2f0ea"; g.font = "900 120px IDisp"; g.fillText(d.id, 40, 145);
        g.fillStyle = "#c8b99d"; g.font = "700 30px IText";
        wrap(g, titre, 330).slice(0, 3).forEach((l, i, a) => g.fillText(l, 240, 100 - (a.length - 1) * 19 + i * 38));
      });
      d.signMat.needsUpdate = true;
    }
  };

  /** état des portes : ouverture 0..1 de chaque porte, porte active (cadre rouge). */
  const setDoors = (open, active) => {
    for (const d of Object.values(doors)) {
      const k = +d.id, o = open[k] || 0;
      d.pivot.rotation.y = -d.sd * 1.45 * o;
      d.lightMat.color.set("#fff6e6").multiplyScalar(0.2 + 5.5 * o);
      d.pl.intensity = 30 * o;
      d.frameMat.color.set(k === active ? "#a52a2a" : "#c8b99d").multiplyScalar(k === active ? 1.6 : 1.2);
    }
  };
  const get = () => { if (!S) build(); labels(); return S; };

  /** Plan de passage : sortie de la porte k-1 (ou entrée du tunnel si k = 2) → porte k ouverte → on entre. */
  M.tunnelPass = (k, t0, o = {}) => {
    const sd = side(k), z = zOf(k), y = 1.62;
    const keys = [];
    if (k === K0) {
      keys.push({ t: 0, pos: [0, y, 14], look: [0, y, -10], fov: 56 });
      keys.push({ t: 1.4, pos: [0, y, 2], look: [0, y - 0.1, -20], fov: 54 });
    } else {
      const ps = side(k - 1), zp = zOf(k - 1);
      keys.push({ t: 0, pos: [ps * (HW + 0.9), 1.5, zp], look: [-ps * HW, 1.6, zp - 1.5], fov: 50 });
      keys.push({ t: 0.9, pos: [-ps * 0.4, y, zp - 1.8], look: [0, y, zp - 12], fov: 54 });
    }
    keys.push({ t: 2.5, pos: [-sd * 0.5, y, z + 3.6], look: [sd * 0.8, y - 0.05, z - 4], fov: 54 });
    keys.push({ t: 3.3, pos: [-sd * 0.9, y, z + 0.25], look: [sd * HW, 1.5, z], fov: 50 });
    keys.push({ t: 4.4, pos: [sd * (HW + 1.1), 1.55, z], look: [sd * (HW + 4), 1.5, z], fov: 40 });
    const dur = 4.4;
    M.shot({
      t0, tin: o.tin || { type: "fade", dur: 0.35 },
      draw(ctx, t, s) {
        const lt = s.lt, sc = get();
        const open = {};
        if (k > K0) open[k - 1] = 1 - M.p(lt, 0.9, 1.0, M.e.inOutCubic);
        open[k] = M.p(lt, 3.0, 0.8, M.e.inOutCubic);
        setDoors(open, k);
        sc.update = (l) => { M3.cam(sc, keys, Math.min(l, dur)); camLight.position.copy(sc.camera.position).add(new T.Vector3(0, 0.4, -1.5)); camLight.intensity = 22 * (1 - 0.6 * M.p(l, 2.6, 0.6)); };
        sc.draw(ctx, lt);
        // blanc final (on traverse la lumière) et blanc initial (on sort de la porte précédente)
        const wIn = k > K0 ? 1 - M.p(lt, 0, 0.55) : 0, wOut = M.p(lt, 3.75, 0.65, M.e.inCubic);
        const w = Math.max(wIn, wOut);
        if (w > 0) { ctx.save(); ctx.fillStyle = `rgba(255,248,236,${w})`; ctx.fillRect(0, 0, M.W, M.H); ctx.restore(); }
        if (o.overlay) o.overlay(ctx, t, s);
        M.look && M.look(ctx, "warm", t, 0.25);
      },
    });
    return t0 + dur;
  };

  /** Rembobinage : de la porte 13 jusqu'à l'entrée du tunnel, en marche arrière, toutes les portes se referment. */
  M.tunnelRewind = (t0, dur, o = {}) => {
    const y = 1.62, z1 = zOf(K1) - 2, z0 = 16;
    M.shot({
      t0, tin: o.tin || { type: "fade", dur: 0.3 },
      draw(ctx, t, s) {
        const lt = s.lt, sc = get();
        const p = M.e.inOutCubic(M.clamp(lt / dur));
        const z = M.lerp(z1, z0, p);
        const open = {};
        for (let k = K0; k <= K1; k++) open[k] = 1 - M.clamp((z - zOf(k)) / 5);   // ouvertes devant nous, refermées une fois dépassées
        setDoors(open, -1);
        sc.update = () => {
          const shake = Math.sin(lt * 53) * 0.015;
          sc.camera.position.set(shake, y + Math.sin(lt * 31) * 0.01, z);
          sc.camera.lookAt(0, y, z - 10);
          if (sc.camera.fov !== 60) { sc.camera.fov = 60; sc.camera.updateProjectionMatrix(); }
          camLight.position.set(0, y + 0.4, z - 1.5);
        };
        sc.draw(ctx, lt);
        if (o.overlay) o.overlay(ctx, t, s, p);
      },
    });
    return t0 + dur;
  };
})();
