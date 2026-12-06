---
name: start
description: Démarre et pilote la création complète d'un épisode de la chaîne (vidéo longue + 3 Shorts) en guidant l'utilisateur par des questions, du sujet jusqu'aux fichiers finaux. Usage : /start video "Nom du sujet".
argument-hint: video "Nom du sujet de la vidéo"
---

# /start video "<sujet>" — épisode guidé de A à Z

Arguments reçus : `$ARGUMENTS` (forme attendue : `video "Sujet"`, éventuellement suivie de
`episodes/<slug>` quand l'épisode a été créé depuis le Studio ; si le sujet manque, le demander).

**Session cloud ou locale ?** Cloud si `/root/.ccr/README.md` existe ; sinon la session tourne sur
le PC Windows de l'utilisateur (Windows natif, commandes dans Git Bash ; voir `docs/installation-windows.md`).
Les différences sont signalées « En local » ci-dessous. En local, `bash tools/setup.sh` lance l'installateur
Windows (`tools/setup.ps1 -Auto`) ; `python`, `node`, `ffmpeg` s'utilisent comme dans le cloud ; si un script
Python échoue sur un accent (UnicodeEncodeError), relancer avec `PYTHONUTF8=1`. Le Studio (`node studio/server.mjs`, tableau de bord dans le
navigateur) lit les mêmes fichiers : l'utilisateur peut y suivre l'avancement et lancer contrôle et rendu.

Tu pilotes **toute** la production d'un épisode dans cette session, en posant des questions à
l'utilisateur aux moments où sa décision compte (outil AskUserQuestion, 1 à 4 questions par appel,
option recommandée en premier). Entre deux questions, tu avances seul. Français, vouvoiement,
messages courts. La méthode technique détaillée est dans le skill **video-documentaire**
(`.claude/skills/video-documentaire/SKILL.md`) : lis-le au début, il fait référence pour chaque étape.

**Règle d'or : un seul rendu final.** Toutes les corrections (voix, faits, visuels, textes, son)
se font AVANT le rendu. Le rendu complet est bloqué tant que `motion/preflight.py` n'a pas été validé
sur les fichiers exacts (voir étape 6). Ne jamais utiliser `--force` pour contourner ce contrôle.

Tiens une liste de tâches (TaskCreate) avec les 8 étapes ci-dessous et mets-la à jour.

---

## Étape 0 — Préparer la session (sans question)
1. `bash tools/setup.sh` (polices, cartes, dépendances ; idempotent).
2. Créer le slug (minuscules, tirets, sans accents : « Red Bull » → `red-bull`), ou reprendre celui
   donné en argument (`episodes/<slug>`), et la branche :
   `git checkout -b episode-<slug>` à partir de `main` à jour. Ne jamais commiter sur `main`.
3. Vérifier la clé ElevenLabs : `GET https://api.elevenlabs.io/v1/user/subscription` (en-tête
   `xi-api-key` avec une valeur factice : le proxy injecte la vraie). Si 401 : demander la clé avec
   l'outil de credential (hôte `api.elevenlabs.io`, en-tête `xi-api-key`, sans préfixe), jamais dans le chat.
   En local : pas de proxy ; la clé est lue dans `.env` (`ELEVENLABS_API_KEY=…`, fichier hors git) par
   `tools/common.py`. Si elle manque, demander à l'utilisateur de l'ajouter lui-même dans `.env`
   (jamais dans le chat), puis refaire le test avec cette clé.
   Noter le quota de caractères restant (musiques + bruitages + transcription).
4. Si `episodes/<slug>` existe déjà (épisode commencé, ou créé depuis le Studio avec seulement les
   modèles) : c'est une reprise. Lire `episodes/<slug>/` (script, notes, état
   des fichiers) et reprendre à l'étape où le travail s'est arrêté, en le disant à l'utilisateur.

## Étape 1 — Cadrer l'épisode (questions)
Faire d'abord une recherche web rapide (3-4 requêtes en parallèle) sur le sujet pour proposer des
angles concrets, puis poser en un seul appel AskUserQuestion :
- **Angle / titre** : 3 angles accrocheurs tirés de la recherche (le 1er recommandé).
- **Le texte** : « Je rédige le script, vous l'adaptez à votre ton puis vous enregistrez » (recommandé)
  / « Vous écrivez votre texte vous-même » / « Vous avez déjà enregistré ».
- **Durée** : 10-12 min / 15-20 min (format Coca-Cola, 14 parties) / autre.
- **Fil rouge et ambiance** : 3 propositions adaptées au sujet (ex. « un jeu avec des règles
  débloquées », « une enquête », « une épopée en chapitres »).

Puis `python tools/new_episode.py "<titre>" <slug>`.

## Étape 2 — Recherche et script
1. Recherche sourcée → `notes/recherche.md` (tableau : partie, affirmation, statut ✅ ⚠️ ❌, source URL).
2. Si Claude rédige : script dans `script.md` (une partie `## NN — Titre` = un enregistrement), selon les
   règles d'écriture du skill video-documentaire. L'envoyer à l'utilisateur (SendUserFile) avec un
   résumé de la structure, puis demander : « Le script vous convient ? » (OK / modifications à
   préciser). Itérer jusqu'à l'accord.
3. Si l'utilisateur écrit son texte : lui demander de le coller ou de l'envoyer ; vérifier les faits
   et lui signaler chaque ❌ avant qu'il enregistre.

## Étape 3 — Enregistrement (consignes à donner, puis attendre)
Donner ces consignes en une liste courte :
- un fichier par partie, nommé `01.mp4`, `02.mp4`… (vidéo du téléphone ou audio) ;
- même pièce, même distance du micro ; compter 2 secondes avant de parler ;
- en cas d'erreur : pause, puis reprendre **la phrase entière** (les reprises sont coupées automatiquement) ;
- **désactiver la réduction de bruit du téléphone** (iPhone, Dictaphone : « Améliorer l'enregistrement »).
Puis attendre les fichiers. Ils arrivent dans `/root/.claude/uploads/<session>/…-NN.mp4`.
En local : l'utilisateur les dépose directement dans `episodes/<slug>/recordings/` (bouton « Ouvrir le
dossier recordings » du Studio, ou `C:\Users\<utilisateur>\faceless\episodes\<slug>\recordings`
dans l'Explorateur Windows).

## Étape 4 — Importer la voix et tout vérifier sur la narration
1. Extraire l'audio sans perte vers `episodes/<slug>/recordings/NN.m4a` (`ffmpeg -vn -c:a copy`).
   `python tools/import_voice.py <slug> --silence-db -44 --ref chaine --force`
   (`--ref chaine` = profil de voix de la chaîne, `assets/voix_reference.json` : même timbre et même
   niveau que les épisodes précédents).
2. Si aucun script n'existait : écrire `script.md` à partir de la transcription nettoyée.
3. Contrôles (voir skill) : reprises restées ou répétitions voulues coupées (`keep_repeats`), mots mal
   transcrits (`subtitle_fixes`), timbre ±2 dB, pauses > 1 s, réduction de bruit du téléphone.
4. **Vérifier chaque fait prononcé** contre `notes/recherche.md`.
5. Question à l'utilisateur, avec la liste précise des problèmes (phrase, partie, correction) :
   « Réenregistrer ces phrases maintenant (recommandé) / Garder tel quel (corrigé à l'écran) ».
   Un réenregistrement se nomme `NN-debut.mp4` (placé avant la partie) ou remplace `NN.mp4`.
   C'est le dernier moment pour toucher à la voix : tout changement après l'étape 6 est interdit.
6. `python motion/build_timeline.py <slug>`.

## Étape 5 — Plan visuel, ambiance sonore, Shorts (questions), puis production
1. Présenter un tableau par partie : ambiance (intensité, bruitages), visuels principaux (cartes, chiffres,
   objets), moments forts (bruitage, silence avant une révélation), refrain visuel ; proposer 1 à 3 **plans 3D**
   (`motion/m3d.js` stylisé, ou réaliste avec Blender `motion/blender/m3b.py`, rendu sur la carte graphique en
   local) là où un volume explique mieux (coupe, trajet, intérieur), et 3 à 6 **plans vidéo IA** Higgsfield
   de 3 à 6 s (ambiance, transitions ; sujets génériques, sans personne réelle ni logo : voir
   video-documentaire) avec leur prompt, pour rendre la vidéo plus vivante. **Pas de musique de fond
   dans l'épisode** (l'utilisateur l'ajoute au montage) : seule l'intro a une musique.
   Question : « Ce plan vous convient ? » (Oui, lancer la production / Changer l'ambiance de certaines
   parties / Autre).
2. Proposer 4 à 5 passages de 30-55 s pour les Shorts (fait choc, mythe démonté, chiffre spectaculaire)
   et demander d'en choisir 3 (multiSelect), puis lequel sera le Short **vertical natif** (les 2 autres
   sont recadrés depuis la vidéo).
3. Production, sans question :
   - `config.json` : `"music": false` ; `motion/audio.json` (bruitages propres à l'épisode, `"music": {}`) puis
     `python motion/gen_audio.py <slug>` en arrière-plan (2 requêtes simultanées max) ;
   - `motion/00_lib.js` + une scène par partie (`NN_nom.js`), en imitant `episodes/coca-cola/motion/` ;
     modèles communs dans `motion/kit.js` ;
   - après chaque scène : `node motion/cuecheck.mjs <slug>`, `node motion/render.mjs <slug> --check`,
     puis images fixes de la scène et **les regarder** ;
   - `motion/shorts.json` + scènes du Short natif dans `motion/shorts/<id>/`
     (`node motion/shorts.mjs <slug> --only <id> --stills <id>:3,10,20,30`) ;
   - **intro de ~15 s** (chaque épisode) : suivre `.claude/skills/intro/SKILL.md` (œuvres de musées du
     domaine public animées, musique + bruitages, sans voix, titre de l'épisode à la fin). Montrer la
     planche de l'intro et demander « Cette intro vous convient ? » ; `deliver.py` la place en tête ;
   - `notes/publication.md` (titres, miniature, description, **crédits des images de l'intro** :
     `python tools/intro_images.py credits <slug>`).
   - miniature : proposer à l'utilisateur de la créer avec `/miniature episodes/<slug> modele=<id>` (modèles
     enregistrés dans le Studio, page « Miniatures », `assets/miniatures/modeles.json`) ; suivre `.claude/skills/miniature/SKILL.md`.

## Étape 6 — Contrôle avant rendu (le plus important)
1. `python motion/preflight.py <slug>` : repères, dessin de toute la vidéo, fichiers audio, trous de
   musique, Shorts, textes à l'écran, **planches de toute la vidéo** (1 image / 2,5 s) et de
   **chaque transition**, estimation de la taille.
2. Regarder **toutes** les planches (`build/preflight/planche_*.png` et `planche_intro.jpg`, outil Read) et lire `textes.txt`.
   Chercher : textes qui débordent ou se chevauchent (titres de chapitre en haut à gauche pendant 4 s,
   sous-titres en bas : rien sous y = 880), éléments vides trop longtemps, compteurs bloqués à 0,
   fautes d'orthographe, chiffres faux, transitions cassées, cartes illisibles.
3. Corriger, relancer `preflight.py` ; recommencer jusqu'à ne plus rien trouver.
4. Montrer à l'utilisateur 4 à 6 images représentatives (planche réduite) et demander :
   « Je lance le rendu final (≈ 30 min) ? » (Lancer / J'ai des remarques).
5. `python motion/preflight.py <slug> --valider`.

## Étape 7 — Rendu unique et livraison
1. `node motion/render.mjs <slug>` en arrière-plan (nombre de processus réglé selon le processeur) (supprimer avant une ancienne
   `build/video.mp4`). Attendre la notification de fin.
2. `python motion/deliver.py <slug>` : vérifie le nombre d'images, mixe, compresse avec une **taille
   garantie ≤ 400 Mio** (limite d'envoi), produit `sous-titres.srt`, `chapitres.txt`, la piste audio et
   les 3 Shorts, et affiche la taille de chaque fichier.
3. Contrôle rapide du fichier final : une image au milieu de 6 transitions, niveau sonore par partie
   (`ebur128`), et les Shorts (2 images chacun : titre lisible, sous-titres dans le cadre).
4. Envoyer à l'utilisateur (SendUserFile, `display: attach`) : vidéo, `sous-titres.srt`, les 3 Shorts.
   En local : rien à envoyer, les fichiers sont déjà sur son disque ; donner le chemin du dossier `out/`
   (visible dans le Studio, étape Livraison).
   Vérifier dans la réponse de l'outil que chaque fichier est bien parti.
5. Commit + push de la branche `episode-<slug>` (les médias restent hors git).

## Étape 8 — Message final
Court et structuré : fichiers (taille, durée), ambiance choisie par partie, ce qui a été vérifié et
comment, limites honnêtes (« je ne peux pas écouter : ce sont des mesures »), faits signalés, chapitres
YouTube (`out/chapitres.txt`), rappel de télécharger les fichiers (session cloud seulement : elle est temporaire),
puis une question : publier tel quel, ou une retouche ?
