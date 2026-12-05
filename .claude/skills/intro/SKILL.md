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
longues, mots-chocs plein écran, titre final. **Densité voulue par l'utilisateur : ~50 plans en 15 s**
(plans de 0,12 à 0,3 s en rafales), donc 30 à 40 images différentes. Ne jamais reprendre une séquence ou une image précise d'un
montage existant : on s'inspire du rythme et des effets, pas du contenu.

## 1. Idée
Lire `config.json` (titre), `script.md` (accroche), `notes/recherche.md` (dates, lieux, chiffres vérifiés).
Écrire 3 temps : **mystère** (1 à 2 s calmes) → **montée** (rafale de plans + 2 ou 3 mots-chocs tirés du
sujet : une date, un lieu, un chiffre vérifié) → **titre** (titre de l'épisode, 3 à 3,5 s). Les textes ne
révèlent pas la réponse de la vidéo ; tout chiffre ou date vient de `recherche.md`.

## 2. Images (30 à 40 différentes)
Thèmes visuels liés au sujet (métier, matière, époque, lieu, argent, pouvoir, mer, foule…), en anglais :

```bash
python tools/intro_images.py chercher <slug> "gold coin" --source met --max 8     # met | aic | wiki | tout
```
→ regarder `episodes/<slug>/intro/candidats/planche.jpg` (outil Read), puis garder les meilleures :
```bash
python tools/intro_images.py garder <slug> 5 piece-or
```
ou plusieurs d'un coup : `garder <slug> 1,4,6,9 tissu` → `tissu-1`, `tissu-4`… (chaque `chercher` efface les
candidats précédents : garder avant de relancer ; `--source met` ou `aic` est plus rapide que `tout`). Préférer : objets détourés
sur fond neutre, gravures, peintures contrastées, grandes images (≥ 1600 px). Éviter : photos de
personnes réelles identifiables récentes, logos et marques (règle des vidéos), images floues.
Seules des licences domaine public / CC0 sont proposées par l'outil ; les crédits vont dans
`intro/credits.json` (versionné). Images hors git : `python tools/intro_images.py restaurer <slug>` les
retélécharge sur un autre PC.

## 3. `episodes/<slug>/intro/intro.json`
```json
{
 "musique": "prompt ElevenLabs propre au sujet (ambiance, instruments, un gros impact vers 12-13 s)",
 "musique_db": -5, "grain": 0.16, "vignette": 0.65, "bandes": false, "punch": 0.07,
 "plans": [
  {"image": "mer", "duree": 1.8, "transition": "fondu", "couleur": "sombre", "cadre": [0.45, 0.55, 1.0, 1.12], "son": "riser"},
  {"texte": "1975.", "duree": 0.7, "transition": "flash", "texte_style": "grand"},
  {"rafale": ["tissu-1", "ciseaux", "robe", "piece-or", "gravure-2"], "duree_plan": 0.26, "acceleration": true, "flash": 4, "son": "whoosh"},
  {"image": "piece-or", "duree": 0.8, "transition": "encre", "couleur": "chaud", "cadre": [0.5, 0.5, 1.0, 1.35], "mouvement": "secousse"}
 ],
 "titre": {"image": "tempete", "texte": "Titre de l'épisode", "surtitre": "Histoires de marques", "duree": 3.5, "transition": "encre", "couleur": "sombre", "taille": 96}
}
```
- **`rafale`** (l'outil principal pour la densité) : une liste d'images devient autant de plans très courts,
  avec cadrages, zooms, couleurs et mouvements tirés au hasard (reproductibles) et un à-coup à chaque coupe :
  `{"rafale": ["tissu-1", "ciseaux", "robe"], "duree_plan": 0.24, "acceleration": true, "duree_fin": 0.12,
  "flash": 4, "glitch": 7, "couleur": "mix", "transition": "flash", "son": "whoosh"}` — `flash` / `glitch` : un
  plan sur N entre par cette transition ; `couleur` `mix` (défaut) ou une seule ; `zoom_max` (0,6) ; `graine` (entier) pour retirer d'autres cadrages au
  hasard ; `"cadres": {"robe": [0.5, 0.3, 1.4, 1.6]}` pour imposer le cadrage d'une image vide au centre ;
  `son` = bruitage d'entrée de rafale (les plans suivants sont muets : la musique porte le rythme ;
  `son_plans` / `db_plans` pour un bruitage à chaque coupe). Alterner rafales (3 à 4 s, 12 à 20 plans) et
  respirations (mot-choc, plan de 0,8 à 1,5 s).
- `duree` (s) : total visé **14 à 16 s** (affiché par le script). Rafales : 0,3 à 0,5 s ; respirations : 1 à 2 s.
- `transition` (entrée du plan) : `coupe`, `encre` (tache d'encre qui envahit), `file` (filé latéral flou,
  `"sens": "droite"`), `glitch`, `flash`, `zoom` (entrée zoomée floue), `fondu`. Varier ; enchaîner 3-4
  `coupe` rapides pour la montée.
- `cadre` : `[x, y, zoom début, zoom fin]` ; x, y = point de l'image (0-1) placé au centre. Zoom ≥ 1
  (1 = l'image couvre l'écran). Viser les détails (un œil, une main, une pièce) avec un zoom 1,5 à 2.
- `punch` (global) : force de l'à-coup de zoom à chaque coupe des plans courts (0 = aucun).
- `mouvement` : (rien) zoom seul, `fixe`, `derive-g`, `derive-d`, `monte`, `secousse`.
- `couleur` : `nb`, `sepia`, `couleur`, `froid`, `chaud`, `sombre`.
- Texte : `texte` + `texte_style` `grand` (mot-choc), `machine` (frappe), `petit` (bas d'écran) ; `taille`
  (px) ; sur une image, `assombrir` (0-1). Sans image : fond `fond` (défaut noir).
- Son : chaque transition a son bruitage (encre → encre, file/zoom → whoosh, flash → flash, glitch → glitch,
  titre → titre). `"son": "impact"` pour le remplacer (whoosh, impact, encre, glitch, flash, riser, titre,
  tic), `"son": null` pour aucun, `"db": -6` pour le baisser. Bruitages libres : `"sons": [{"t": 4.2, "son": "tic"}]`.

### Coupes calées sur la musique (mode intense)
Pour que chaque transition tombe sur un temps fort : ajouter `"musique_duree": 15` dans `intro.json`
(prompt musical avec un tempo explicite, ex. « 128 bpm »), puis **avant d'écrire les plans** :
```bash
python motion/intro_audio.py <slug> --temps   # génère la musique seule → intro/temps.json (BPM, temps, attaques)
```
Lire les attaques les plus fortes et la courbe d'énergie (creux, gros impact) pour placer rafales,
mots-chocs et titre. Le moteur déplace ensuite chaque coupe sur l'attaque la plus proche (±0,16 s), à
défaut sur la grille des croches / doubles croches ; `"temps_fort": true` sur un plan (ou une rafale :
son 1er plan) vise les attaques les plus fortes (±0,3 s). Le titre finit à `musique_duree`. Le rendu
affiche `calage musique : N/N coupes…`. La musique est gardée dans `intro/musique/` (hors git) :
si elle est régénérée (autre PC), relancer `--temps` et revérifier la planche.
Pour une intensité tenue jusqu'au bout, préférer `"musique_plan"` (composition_plan ElevenLabs : sections
de 3 s minimum, styles par section) à un prompt libre, qui retombe souvent avant la fin ; vérifier la courbe
d'énergie. `"musique_decalage": 0.37` retire le silence de tête pour que le 1er coup tombe sur la 1re image. Exemple : `episodes/coca-cola/intro/`.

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
