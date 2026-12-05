// Exemple de plan 3D (motion/m3d.js) : rue → immeuble isolé → vue en transparence → coupe d'une salle de bains
// → le bruit d'un tuyau se propage aux voisins. À adapter dans une scène d'épisode : remplacer T0 par un repère
// de la narration (M.cue) et caler les étapes sur les mots prononcés.
// Aperçu sans épisode : node motion/apercu3d.mjs motion/exemples/immeuble_xray.js
/* global M, M3 */
window.APERCU = { duree: 13.5 };
(() => {
  const T0 = 0;
  const S = M3.scene({ bg: "#9ec0e2", bloom: 0.6, fov: 60 });
  const street = M3.street(S);
  const B = M3.building({ floors: 6, seed: 5 }); S.scene.add(B.group);
  const room = M3.room(); room.position.set(0, B.floorY(2) + 0.1, -2.5); S.scene.add(room);
  const px = 1.75, pz = -3.75;
  const pipe = M3.pipe({ x: px, z: pz, y0: 0, y1: B.height }); S.scene.add(pipe);
  const me = M3.person(); me.position.set(-0.85, B.floorY(2) + 0.1, -2.7); me.rotation.y = Math.PI; S.scene.add(me);
  const voisin = M3.person(); voisin.position.set(0.4, B.floorY(3) + 0.1, -2.2); voisin.rotation.y = -0.6; S.scene.add(voisin);
  const ondes = M3.waves({ at: [px, B.floorY(2) + 0.8, pz], levels: [0, 1.1], r1: 3.5 }); S.scene.add(ondes);
  const partout = M3.waves({ at: [px, 0, pz], levels: [...Array(B.floors)].map((_, i) => B.floorY(i) + 1.6), r1: 6, speed: 0.6 });
  S.scene.add(partout);
  const KEYS = [
    { t: 0, pos: [-4, 1.7, 24], look: [3, 15, 0], fov: 64 },
    { t: 2.4, pos: [-20, 6, 28], look: [0, 10, 0], fov: 48 },
    { t: 4.6, pos: [-38, 17, 38], look: [0, 10, 0], fov: 36 },
    { t: 7.0, pos: [-30, 13, 30], look: [0, 10, -1], fov: 36 },
    { t: 9.0, pos: [-7.5, 8.6, 5.6], look: [-0.3, 7.4, -3], fov: 42 },
    { t: 10.6, pos: [-6, 10.6, 6.6], look: [0, 8.8, -3], fov: 44 },
    { t: 13.5, pos: [-34, 16, 30], look: [0, 10.5, 0], fov: 36 },
  ];
  S.update = (lt) => {
    M3.cam(S, KEYS, lt);
    street.isolate(M.p(lt, 3.0, 1.6, M.e.inOutCubic));
    B.setXray(M.p(lt, 4.6, 1.6, M.e.inOutSine));
    room.visible = me.visible = voisin.visible = lt > 5.4;
    pipe.grow(M.p(lt, 5.8, 1.2, M.e.inOutCubic));
    me.pose(M.p(lt, 9.0, 0.5));
    pipe.flow(lt, M.p(lt, 9.4, 0.3));
    ondes.update(lt, M.p(lt, 9.6, 0.4) * (1 - M.p(lt, 12, 1)));
    const h = M.p(lt, 10.0, 0.6);
    voisin.tint(M3.mixCol("#8db3f2", "#ff6f9a", h), h * 0.8);
    partout.update(lt, M.p(lt, 11, 1));
  };
  M.shot({
    t0: T0,
    draw: (ctx, t, s) => {
      S.draw(ctx, s.lt);
      const a = M.env(s.lt, 11.4, 13.5, 0.5, 0.5);                 // texte 2D par-dessus la 3D
      M.txt(ctx, "Un seul tuyau.", 110, 150, { size: 64, w: 800, a, shadow: 20 });
      M.txt(ctx, "Six étages qui l'entendent.", 110, 215, { size: 40, w: 500, fam: "t", col: M.C.beige, a, shadow: 20 });
    },
  });
  M.sfx("whoosh", T0 + 3.0); M.sfx("whoosh", T0 + 7.0);
})();
