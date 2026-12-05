---
name: intro
description: Crée l'intro d'environ 15 s d'un épisode en mode intense (accroche dès la 1re image, coupes calées sur une musique intense ; montage nerveux d'œuvres et d'objets de musées du domaine public, effets encre / filé / glitch / flash, musique et bruitages sans voix, titre de l'épisode à la fin). Usage : /intro episodes/<slug>.
argument-hint: episodes/<slug>
---

# /intro — intro de ~15 s d'un épisode

Arguments : `$ARGUMENTS` (`episodes/<slug>`). Français, vouvoiement, messages courts.

Choix de l'utilisateur (fixés) : une intro **différente à chaque épisode**, même style ; images = **œuvres et
objets de musées du domaine public** animés en code ; son = **musique et bruitages seuls**, la voix commence
après l'intro. Ne jamais reprendre une séquence ou une image précise d'un montage existant.

**Standard validé par l'utilisateur (« C'est PARFAIT », intro Coca-Cola, décembre 2026) : toujours le mode
intense, sans qu'il ait à le redemander.** Référence à reproduire : `episodes/coca-cola/intro/intro.json`.
- **Accroche immédiate** : flash blanc + `impact` sur la toute 1re image, rafale dès 0 s. Jamais d'ouverture
  calme, de fondu d'entrée ni de montée lente.
- **Musique intense de bout en bout** (~140 BPM), composée par sections (`musique_plan`), silence de tête
  retiré (`musique_decalage`) ; **chaque coupe calée sur la musique** (`musique_duree` + `--temps`).
- **~55 plans en 15 s** : rafales à la croche (~0,215 s) qui accélèrent jusqu'à la double croche (~0,11 s)
  avant le titre ; 30 à 35 images différentes, réutilisées dans les dernières rafales.
- **3 mots-chocs courts** (une date, un chiffre, une somme vérifiés), plein écran, très gros (taille 150 à
  240), 0,4 à 0,9 s, posés chacun sur un des plus gros coups (`temps_fort`) avec `impact`.
- Pas de vraie respiration : au plus un plan-choc d'image (0,4 s, `secousse`) sur le plus gros coup avant
  la dernière rafale. `punch` 0,14, `grain` 0,2, `vignette` 0,72.
- Titre de l'épisode sur ~3,8 s à la fin, transition `encre`.

## 1. Idée
Lire `config.json` (titre), `script.md` (accroche), `notes/recherche.md` (dates, lieux, chiffres vérifiés).
Choisir les 3 mots-chocs et 8 à 10 thèmes visuels. Les textes ne révèlent pas la réponse de la vidéo ; tout
chiffre ou date vient de `recherche.md`.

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

## 3. Musique d'abord, puis `episodes/<slug>/intro/intro.json`
**a. Musique.** Écrire d'abord `musique`, `musique_duree` (15), `musique_db` (-2) et `musique_plan` (copier
celui de Coca-Cola et adapter les styles au sujet ; sections de 3 s minimum, 4 sections : coup d'ouverture
3 s, assaut 4,5 s, escalade 4 s, impact final + traîne 4,5 s ; total 16 s) puis :
```bash
python motion/intro_audio.py <slug> --temps
```
→ BPM, attaques les plus fortes et courbe d'énergie. **Contrôler** : énergie forte de 0 s jusqu'à ~12 s
(sinon changer les styles et relancer : nouvelle musique). S'il y a un silence de tête, mettre sa durée
(= 1re attaque forte) dans `musique_decalage` et relancer `--temps` : le 1er coup doit être à 0,00 s.
ElevenLabs renvoie parfois 429 (surcharge) : réessayer après 30 s.

**b. Plans**, construits sur les 8 plus gros coups (gabarit Coca-Cola, à 140 BPM ; sinon croche = 30 / BPM) :
```
0 s       rafale 8 plans × 0,215, transition flash, son impact          (accroche)
coup 2    mot-choc 1 (0,43 s, temps_fort, impact)
          rafale 6 plans × 0,215
coup 4    mot-choc 2 (0,86 s, temps_fort, impact)
          rafale 6 plans × 0,215
coup 5    mot-choc 3 (0,42 s, temps_fort, impact)
coup 6    rafale ~19 plans, 0,215 → 0,125 en accélération, temps_fort
coup 7    plan-choc image 0,43 s (flash, nb, secousse, temps_fort, impact)
          rafale 11 plans × 0,11
~11 s     titre (temps_fort) jusqu'à 15 s
```
Ajuster les durées pour que chaque mot-choc tombe sur son coup (vérifier sur la planche : temps de chaque
plan affiché) ; retirer ou ajouter une image dans une rafale pour rattraper un écart.

Champs disponibles :
- **`rafale`** (l'outil principal pour la densité) : une liste d'images devient autant de plans très courts,
  avec cadrages, zooms, couleurs et mouvements tirés au hasard (reproductibles) et un à-coup à chaque coupe :
  `{"rafale": ["tissu-1", "ciseaux", "robe"], "duree_plan": 0.24, "acceleration": true, "duree_fin": 0.12,
  "flash": 4, "glitch": 7, "couleur": "mix", "transition": "flash", "son": "whoosh"}` — `flash` / `glitch` : un
  plan sur N entre par cette transition ; `couleur` `mix` (défaut) ou une seule ; `zoom_max` (0,6) ; `graine` (entier) pour retirer d'autres cadrages au
  hasard ; `"cadres": {"robe": [0.5, 0.3, 1.4, 1.6]}` pour imposer le cadrage d'une image vide au centre ;
  `son` = bruitage d'entrée de rafale (les plans suivants sont muets : la musique porte le rythme ;
  `son_plans` / `db_plans` pour un bruitage à chaque coupe). Alterner rafales (3 à 4 s, 12 à 20 plans) et
  respirations (mot-choc, plan de 0,8 à 1,5 s).
- `duree` (s) : total = `musique_duree` (15 s) ; le titre absorbe le reste.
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

### Détails du calage sur la musique
`--temps` écrit `intro/temps.json` (BPM, temps, attaques ; versionné). Le moteur déplace ensuite chaque coupe sur l'attaque la plus proche (±0,16 s), à
défaut sur la grille des croches / doubles croches ; `"temps_fort": true` sur un plan (ou une rafale :
son 1er plan) vise les attaques les plus fortes (±0,3 s). Le titre finit à `musique_duree`. Le rendu
affiche `calage musique : N/N coupes…`. La musique est gardée dans `intro/musique/` (hors git) :
si elle est régénérée (autre PC), relancer `--temps` et revérifier la planche.
Pour une intensité tenue jusqu'au bout, préférer `"musique_plan"` (composition_plan ElevenLabs : sections
de 3 s minimum, styles par section) à un prompt libre, qui retombe souvent avant la fin ; vérifier la courbe
d'énergie. `"musique_decalage": 0.37` retire le silence de tête pour que le 1er coup tombe sur la 1re image. Exemple : `episodes/coca-cola/intro/`.

## 4. Contrôler puis rendre
1. `node motion/intro.mjs <slug> --planche` → `motion/build/intro/planche.jpg` : **la regarder** (cadrages,
   lisibilité des textes, orthographe, rien de vide, mots-chocs sur leurs coups). `--stills 0,0.07` pour
   vérifier l'accroche (flash puis image dès la 1re image).
2. `node motion/intro.mjs <slug>` → `motion/build/intro.mp4` (image + musique + bruitages, -14 LUFS),
   ~1 à 2 min. Écouter n'est pas possible : vérifier que le script affiche musique + bruitages et
   `calage musique : N/N coupes`, puis mesurer les coupes réelles (détection de plans ffmpeg `scene>0.25`)
   contre `temps.json` : écart moyen visé ≤ 0,05 s, chaque gros coup avec une coupe à ±1 image.
3. Montrer la planche (session cloud : SendUserFile ; en local : Studio, étape Motion, qui lit aussi la vidéo)
   et demander « Cette intro vous convient ? ». Itérer.
4. Crédits dans `notes/publication.md` (description YouTube) : `python tools/intro_images.py credits <slug>`.
5. Commit de `intro/intro.json`, `intro/temps.json` et `intro/credits.json` sur `episode-<slug>`.

`deliver.py` rend l'intro si elle a changé et la place automatiquement en tête de la vidéo longue
(sous-titres et chapitres décalés, chapitre « 00:00 Introduction »). Les Shorts ne la contiennent pas.
