// Exemple d'intégration d'un plan 3D RÉALISTE pré-rendu par Blender (motion/blender/exemples/immeuble_realiste.py) :
// le moteur lit les images du plan (M.clip) et ajoute par-dessus les textes et effets 2D habituels.
// 1. python motion/blender_rendu.py motion/blender/exemples/immeuble_realiste.py --apercu --res 50
// 2. node motion/apercu3d.mjs motion/exemples/immeuble_realiste_clip.js
// Dans un épisode : le script Blender va dans episodes/<slug>/motion/3d/<nom>.py, ses images dans motion/clips/<nom>/.
/* global M */
window.APERCU = { duree: 13.5 };
(() => {
  const T0 = 0;
  M.shot({
    t0: T0,
    draw: (ctx, t, s) => {
      M.clip(ctx, "immeuble_realiste", s.lt);
      const a = M.env(s.lt, 11.4, 13.5, 0.5, 0.5);
      M.txt(ctx, "Un seul tuyau.", 110, 150, { size: 64, w: 800, a, shadow: 20 });
      M.txt(ctx, "Six étages qui l'entendent.", 110, 215, { size: 40, w: 500, fam: "t", col: M.C.beige, a, shadow: 20 });
    },
  });
  M.sfx("whoosh", T0 + 2.6); M.sfx("whoosh", T0 + 4.4);
})();
