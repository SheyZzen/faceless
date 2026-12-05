"""Exemple réaliste (Blender/Cycles) : une rue de Paris → l'immeuble s'isole sur un sol miroir → vue en transparence
→ un tuyau s'allume → la salle de bains d'un étage → le bruit monte dans tout l'immeuble, un voisin réagit.
Aperçu : python motion/blender_rendu.py motion/blender/exemples/immeuble_realiste.py --stills 1,5,8,11 --res 50
"""
import m3b as B

DUREE = 13.5
B.setup(duree=DUREE, fps=30, echantillons=96)
B.ciel("kloofendal_48d_partly_cloudy_puresky", force=1.0, rotation=40)
B.soleil(azimut=150, hauteur=38, force=3.2)

im = B.immeuble(etages=6, pierre="beige_wall_001", graine=1)
rue = B.rue(im)

E = 3                                                       # étage de la salle de bains
z = im.niveau(E)
sdb = B.salle_de_bains(3.2, -2.2, z + 0.03)
tuyau = B.tuyau(5.6, -0.4, 0.2, im.H + 0.4)
ondes = B.ondes(5.6, -0.4, [im.niveau(k) + 1.4 for k in range(1, im.etages)], n=3, r0=0.3, r1=4.5)
moi = B.personnage(2.6, -2.0, z + 0.03, rot=0.4)
voisin = B.personnage(4.2, 1.2, im.niveau(E + 1) + 0.03, rot=-2.4, couleur=(0.42, 0.6, 0.95))
autres = [B.personnage(-3 + 2.5 * k, 2.0 - k, im.niveau(k) + 0.03, rot=0.8 * k) for k in (1, 2, 4, 5)]

# timeline (s)
rue.isoler(2.6, 4.4)
im.rayons_x(4.4, 6.2)
B.apparaitre(sdb.coll, 6.0)
for p in [moi, voisin, *autres]:
    B.apparaitre_objets([p.obj, *p.obj.children_recursive], 6.0)
tuyau.pousser(6.6, 7.8)
moi.bras(8.6, 9.1)
tuyau.debit(9.0, DUREE)
ondes.jouer(9.4, DUREE)
voisin.teinter(10.2, 10.8)

B.camera([
    (0.0, (21, -18, 1.6), (0, 0, 10), 18),
    (2.6, (30, -36, 8), (0, 0, 10), 24),
    (4.4, (38, -46, 24), (0, 0, 10), 30),
    (6.4, (32, -40, 22), (1, -1, 10), 30),
    (8.6, (20, -26, 17), (3.4, -1.4, z + 1.0), 32),
    (11.0, (26, -32, 20), (3, -0.5, 10), 30),
    (DUREE, (36, -42, 24), (0, 0, 10), 30),
])
B.rendre_si_appele()
