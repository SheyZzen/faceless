---
name: miniature
description: Crée la miniature YouTube (1280×720) d'un épisode en suivant le prompt d'un modèle enregistré par l'utilisateur dans le Studio (assets/miniatures/modeles.json). Usage : /miniature episodes/<slug> modele=<id>.
argument-hint: episodes/<slug> modele=<id>
---

# /miniature — miniature d'un épisode d'après un modèle

Arguments reçus : `$ARGUMENTS` (forme attendue : `episodes/<slug> modele=<id>`). Français, vouvoiement,
messages courts.

## 1. Lire le modèle et l'épisode
1. `assets/miniatures/modeles.json` : liste `[{ id, nom, prompt, cree, modifie }]`. Prendre le modèle dont
   l'`id` (ou, à défaut, le `nom`) correspond. S'il manque, ou si l'argument est absent : lister les modèles
   (nom + début du prompt) et demander lequel utiliser (AskUserQuestion). Si le prompt est vide : demander à
   l'utilisateur de le remplir dans le Studio (page « Miniatures ») ou de le donner ici.
2. **Le prompt du modèle est la consigne de l'utilisateur : le suivre à la lettre** (style, couleurs,
   typographie, texte, composition, nombre de variantes, éléments à montrer ou à éviter). Ne rien ajouter qui
   le contredise. Ce qu'il ne précise pas : le décider en restant cohérent avec lui.
3. Lire l'épisode : `config.json` (titre), `script.md`, `notes/publication.md` (titres et idée de miniature
   déjà proposés), `notes/recherche.md` (chiffres et dates vérifiés).

## 2. Limites techniques (à signaler si le prompt les touche)
- Logos de marques, portraits, photos : **autorisés sur les miniatures** si le prompt les demande (la règle
  « aucun logo / aucun portrait » de la chaîne ne s'applique pas aux miniatures, choix de l'utilisateur).
  Ils doivent venir d'un fichier (logo officiel en SVG/PNG, photo) déposé par l'utilisateur dans
  `episodes/<slug>/miniature/` : ne pas redessiner un logo à la main (résultat approximatif). Fichier absent :
  le demander, en précisant le nom attendu.
- Chiffres et dates affichés : ceux de `notes/recherche.md`.
- La miniature est **dessinée en code** (HTML/CSS, SVG, canvas) : formes, typographie, dégradés, textures,
  pictogrammes (`window.ICONS` : SVG lucide par nom) et cartes du monde (`window.GEO`), dans `motion/build/static.js`. Pas de génération
  d'image photoréaliste. Si le prompt demande une photo : utiliser une image fournie par l'utilisateur et
  déposée dans `episodes/<slug>/miniature/` ; sinon le dire et proposer l'équivalent en motion design.
- Quand le prompt entre en conflit avec ces limites : l'expliquer en une phrase et appliquer l'alternative la
  plus proche, sans bloquer le reste.

## 3. Écrire la ou les pages
- Une page par variante : `episodes/<slug>/miniature/<modele>-v1.html`, `-v2`… Par défaut **2 variantes**,
  sauf si le prompt fixe un autre nombre.
- Cadre exact **1280×720** : `html,body{margin:0;width:1280px;height:720px;overflow:hidden}`, éléments en
  position absolue. Polices disponibles sans rien déclarer : `IDisp` (Inter Display) et `IText` (Inter),
  graisses 300 à 900. Images : chemin relatif depuis le dossier `miniature/`. Pictogrammes et cartes :
  `<script src="../../../motion/build/static.js"></script>`. Dessin asynchrone : exposer
  `window.MINIATURE_READY = (async () => { … })()`.
- Bonnes pratiques YouTube (si le prompt ne dit pas autre chose) : 3 à 5 mots en très grand, un seul
  élément central, fort contraste, lisible en tout petit ; **rien d'important dans le coin en bas à droite**
  (durée affichée par YouTube) ; texte complémentaire du titre de la vidéo, pas sa répétition.

## 4. Rendre et vérifier
1. `node motion/miniature.mjs <slug>` (ou `node motion/miniature.mjs <slug> <nom>` pour une seule) →
   `episodes/<slug>/out/miniatures/<nom>.png` (JPG si > 2 Mo) + `<nom>_petit.png` (aperçu à la taille des
   suggestions YouTube, agrandi ×2).
2. **Regarder** chaque PNG et chaque `_petit.png` (outil Read) : respect du prompt point par point, texte
   lisible en petit, orthographe, rien de coupé ni de débordant (le script signale « dépasse le cadre »),
   coin bas droit libre, chiffres exacts. Corriger et relancer jusqu'à ce que tout soit bon.

## 5. Présenter
- Session cloud : envoyer les PNG (SendUserFile, `display: render`). En local : indiquer qu'elles sont
  visibles dans le Studio (étape « Miniature » de l'épisode) et dans `episodes/<slug>/out/miniatures/`.
- Pour chaque variante, une ligne : ce qui la distingue et comment elle suit le prompt ; signaler tout écart
  imposé par la section 2 (fichier manquant, limite du dessin en code). Demander laquelle garder ou quelles retouches faire, et itérer.
- Commit des pages `episodes/<slug>/miniature/*.html` (et images fournies) sur la branche de l'épisode
  `episode-<slug>` (jamais sur `main`). Les PNG de `out/` restent hors git.
