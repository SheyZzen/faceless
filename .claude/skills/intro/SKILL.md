---
name: intro
description: Crée l'intro d'environ 15 s d'un épisode (montage nerveux d'œuvres et d'objets de musées du domaine public, effets encre / filé / glitch / flash, musique et bruitages sans voix, titre de l'épisode à la fin). Usage : /intro episodes/<slug>.
argument-hint: episodes/<slug>
---

# /intro — intro de ~15 s d'un épisode

Arguments : `$ARGUMENTS` (`episodes/<slug>`). Français, vouvoiement, messages courts.

Choix de l'utilisateur (fixés) : une intro **différente à chaque épisode**, même style ; images = **œuvres et
objets de musées du domaine public** animés en code ; son = **musique et bruitages seuls**, la voix commence
après l'intro. Rythme inspiré d'un montage « trailer » : plans de 0,3 à 0,6 s, quelques respirations plus
longues, mots-chocs plein écran, titre final. Ne jamais reprendre une séquence ou une image précise d'un
montage existant : on s'inspire du rythme et des effets, pas du contenu.

## 1. Idée
Lire `config.json` (titre), `script.md` (accroche), `notes/recherche.md` (dates, lieux, chiffres vérifiés).
Écrire 3 temps : **mystère** (1 à 2 s calmes) → **montée** (rafale de plans + 2 ou 3 mots-chocs tirés du
sujet : une date, un lieu, un chiffre vérifié) → **titre** (titre de l'épisode, 3 à 3,5 s). Les textes ne
révèlent pas la réponse de la vidéo ; tout chiffre ou date vient de `recherche.md`.

## 2. Images (8 à 12 différentes)
Thèmes visuels liés au sujet (métier, matière, époque, lieu, argent, pouvoir, mer, foule…), en anglais :

```bash
python tools/intro_images.py chercher <slug> "gold coin" --source met --max 8     # met | aic | wiki | tout
```
→ regarder `episodes/<slug>/intro/candidats/planche.jpg` (outil Read), puis garder les meilleures :
```bash
python tools/intro_images.py garder <slug> 5 piece-or
```
(chaque `chercher` efface les candidats précédents : garder avant de relancer). Préférer : objets détourés
sur fond neutre, gravures, peintures contrastées, grandes images (≥ 1600 px). Éviter : photos de
personnes réelles identifiables récentes, logos et marques (règle des vidéos), images floues.
Seules des licences domaine public / CC0 sont proposées par l'outil ; les crédits vont dans
`intro/credits.json` (versionné). Images hors git : `python tools/intro_images.py restaurer <slug>` les
retélécharge sur un autre PC.

## 3. `episodes/<slug>/intro/intro.json`
```json
{
 "musique": "prompt ElevenLabs propre au sujet (ambiance, instruments, un gros impact vers 12-13 s)",
 "musique_db": -5, "grain": 0.16, "vignette": 0.65, "bandes": false,
 "plans": [
  {"image": "mer", "duree": 1.8, "transition": "fondu", "couleur": "sombre", "cadre": [0.45, 0.55, 1.0, 1.12], "son": "riser"},
  {"texte": "1975.", "duree": 0.7, "transition": "flash", "texte_style": "grand"},
  {"image": "piece-or", "duree": 0.45, "transition": "encre", "couleur": "chaud", "cadre": [0.5, 0.5, 1.0, 1.35], "mouvement": "secousse"}
 ],
 "titre": {"image": "tempete", "texte": "Titre de l'épisode", "surtitre": "Histoires de marques", "duree": 3.5, "transition": "encre", "couleur": "sombre", "taille": 96}
}
```
- `duree` (s) : total visé **14 à 16 s** (affiché par le script). Rafales : 0,3 à 0,5 s ; respirations : 1 à 2 s.
- `transition` (entrée du plan) : `coupe`, `encre` (tache d'encre qui envahit), `file` (filé latéral flou,
  `"sens": "droite"`), `glitch`, `flash`, `zoom` (entrée zoomée floue), `fondu`. Varier ; enchaîner 3-4
  `coupe` rapides pour la montée.
- `cadre` : `[x, y, zoom début, zoom fin]` ; x, y = point de l'image (0-1) placé au centre. Zoom ≥ 1
  (1 = l'image couvre l'écran). Viser les détails (un œil, une main, une pièce) avec un zoom 1,5 à 2.
- `mouvement` : (rien) zoom seul, `fixe`, `derive-g`, `derive-d`, `monte`, `secousse`.
- `couleur` : `nb`, `sepia`, `couleur`, `froid`, `chaud`, `sombre`.
- Texte : `texte` + `texte_style` `grand` (mot-choc), `machine` (frappe), `petit` (bas d'écran) ; `taille`
  (px) ; sur une image, `assombrir` (0-1). Sans image : fond `fond` (défaut noir).
- Son : chaque transition a son bruitage (encre → encre, file/zoom → whoosh, flash → flash, glitch → glitch,
  titre → titre). `"son": "impact"` pour le remplacer (whoosh, impact, encre, glitch, flash, riser, titre,
  tic), `"son": null` pour aucun, `"db": -6` pour le baisser. Bruitages libres : `"sons": [{"t": 4.2, "son": "tic"}]`.

## 4. Contrôler puis rendre
1. `node motion/intro.mjs <slug> --planche` → `motion/build/intro/planche.jpg` : **la regarder** (cadrages,
   lisibilité des textes, orthographe, rien de vide). `--stills 2.6,3.1` pour voir une transition en cours.
2. `node motion/intro.mjs <slug>` → `motion/build/intro.mp4` (image + musique + bruitages, -14 LUFS),
   ~1 à 2 min. Écouter n'est pas possible : vérifier que le script affiche musique + bruitages.
3. Montrer la planche (session cloud : SendUserFile ; en local : Studio, étape Motion, qui lit aussi la vidéo)
   et demander « Cette intro vous convient ? ». Itérer.
4. Crédits dans `notes/publication.md` (description YouTube) : `python tools/intro_images.py credits <slug>`.
5. Commit de `intro/intro.json` et `intro/credits.json` sur `episode-<slug>`.

`deliver.py` rend l'intro si elle a changé et la place automatiquement en tête de la vidéo longue
(sous-titres et chapitres décalés, chapitre « 00:00 Introduction »). Les Shorts ne la contiennent pas.
