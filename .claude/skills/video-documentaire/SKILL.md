---
name: video-documentaire
description: Produire un épisode complet de la chaîne YouTube faceless « histoires de business et de marques » (dépôt SheyZzen/faceless) — recherche sourcée, script, import de la voix enregistrée par l'utilisateur, motion design généré en code (cartes, chiffres, infographies), musique et bruitages ElevenLabs, mixage, rendu 1080p et contrôle qualité. À utiliser dès que l'utilisateur veut « refaire une vidéo » sur un nouveau sujet (ex. Shein, Decathlon, Red Bull…).
---

# Vidéo documentaire « business & marques » — mode d'emploi complet

Tu réalises un épisode **de A à Z** sur le modèle de l'épisode Zara (« Comment Zara a détruit la concurrence »),
déjà produit et validé par l'utilisateur. Tout le code existe dans ce dépôt : **réutilise-le, ne repars pas de zéro.**
Parle **français** à l'utilisateur, vouvoie-le, sois concret.

## 0. Ce que l'utilisateur attend (préférences validées sur l'épisode Zara)

- **Il enregistre sa propre voix** (pas de voix IA). Il envoie des **vidéos .mp4 de son téléphone**, une par scène.
- **Visuels : 100 % motion design généré en code** (pas de Pexels, pas de banque d'images). Esthétique
  « documentaire économique premium » : beaucoup de **cartes animées, chiffres, infographies, typographie animée**.
  Rien d'inventé : pas de fausse archive, pas de faux portrait (silhouette neutre si besoin).
- **Respect absolu du script** : ne jamais réécrire la narration ; faits et chiffres sourcés.
- **Son** : la voix est prioritaire et doit sonner **pareil du début à la fin** ; bruitages qui
  enrichissent sans couvrir. **Pas de musique de fond dans l'épisode** (choix de l'utilisateur, il l'ajoute
  lui-même au montage) : `"music": false` dans `config.json` ; seule l'intro (`/intro`) a sa musique.
  Ne pas appeler `M.music(...)` dans les scènes.
- Livrables : MP4 1080p ≤ 400 Mio (limite réelle d'envoi dans la conversation), **piste audio séparée** (WAV + M4A)
  s'il la demande, `sous-titres.srt`, chapitres YouTube.
- Commits/push sur une branche d'épisode (jamais directement sur `main`).

## 1. Préparer l'environnement (une fois par session cloud)

```bash
bash tools/setup.sh      # polices Inter, ffmpeg, dépendances Python, cartes + pictogrammes (idempotent)
```
- Polices : Inter / Inter Display (paquet `fonts-inter`, dans `/usr/share/fonts/opentype/inter/`).
- Playwright + Chromium sont préinstallés (`render.mjs` les charge via `createRequire`).
- **Clé ElevenLabs** : enregistrée comme secret réseau de l'environnement (en-tête `xi-api-key`, sans préfixe) ;
  le proxy l'injecte, les scripts envoient une valeur factice. Si une requête répond 401/400 « invalid_api_key »,
  redemander la clé avec l'outil de credential (jamais dans le chat). Forfait Creator : **2 requêtes simultanées
  max**, sons de 0,5 s minimum.
- Vérifier le quota : `GET https://api.elevenlabs.io/v1/user/subscription` (`character_count` / `character_limit`).

## 2. Arborescence

```
tools/           setup.sh, new_episode.py, import_voice.py (voix), common.py, assemble.py (fonctions de sous-titres)
motion/          engine.js (moteur), map.js (cartes), kit.js (modèles de plans communs), render.mjs (rendu),
                 preflight.py (contrôle avant rendu), deliver.py (livraison), build_timeline.py,
                 gen_audio.py (musiques/bruitages), mix.py (mixage), shorts.mjs, cuecheck.mjs, prep_data.mjs
assets/          voix_reference.json (profil de la voix de la chaîne)
episodes/<slug>/ script.md, config.json, notes/recherche.md, notes/publication.md,
                 recordings/ (prises, hors git), audio/ (voix traitée, hors git),
                 motion/00_lib.js … 08_*.js (les scènes), motion/audio.json (musiques), motion/build/ (hors git),
                 out/ (livrables, hors git)
```
Références complètes à imiter : `episodes/coca-cola/motion/*.js` (14 parties, ambiance par partie, Short natif) et `episodes/zara/motion/*.js`.

## 3. Le déroulé, étape par étape

### Étape 1 — Créer l'épisode
```bash
python tools/new_episode.py "Comment Shein est devenue le cauchemar de la mode" shein
git checkout -b episode-shein
```

### Étape 2 — Recherche sourcée → `notes/recherche.md`
- Recherche web (plusieurs requêtes en parallèle) : chronologie, chiffres clés **avec date de la donnée**,
  personnages, mécanisme du business, face sombre (sources solides uniquement), situation actuelle.
- Statut de chaque fait : ✅ vérifié · ⚠️ estimation · 🔎 à vérifier. Lister toutes les sources (URL).
- Ne jamais présenter une estimation comme un fait ; formuler prudemment à l'oral (« environ », « près de »).

### Étape 3 — Script (sauter si l'utilisateur envoie directement ses enregistrements : transcrire, puis écrire `script.md` à partir de la transcription nettoyée et vérifier les faits) → `script.md` (8 scènes, 10 à 14 min)
Structure éprouvée : `01 Accroche` (fait choc + paradoxe + question) · `02 Le monde avant` · `03 Le fondateur` ·
`04 L'idée qui change tout` (le mécanisme, partie la plus importante) · `05 L'ascension` (chiffres) ·
`06 La face sombre` (factuel, sans sensationnalisme) · `07 Aujourd'hui et la leçon` · `08 Conclusion`
(boucle avec l'accroche + teaser de la vidéo suivante + « abonnez-vous »).
Règles : phrases courtes à l'oral, une relance en fin de scène, **nombres écrits en toutes lettres**,
une ligne `> visuels:` facultative. Dire à l'utilisateur de **relire et réécrire avec son ton** avant d'enregistrer.

### Étape 4 — Consignes d'enregistrement à donner à l'utilisateur
- Une vidéo/fichier **par scène**, nommé `01.mp4` … `08.mp4` ; même pièce, même distance au micro.
- **Compter 2 secondes avant de parler** (sur Zara, la 1re phrase de chaque scène manquait : le téléphone
  démarrait trop tard). Une phrase réenregistrée à part se nomme `NN-debut.mp4` (placée devant la scène).
- En cas d'erreur : pause, puis **reprendre la phrase depuis son début** (les reprises sont coupées automatiquement).
- **Désactiver la réduction de bruit du téléphone** (iPhone Dictaphone : « Améliorer l'enregistrement »).
  Sur Zara, elle mettait le son à zéro entre chaque mot (124 coupures sur une scène).

### Étape 5 — Importer la voix
Les fichiers arrivent dans `/root/.claude/uploads/<session>/<uuid>-NN.mp4`. Extraire l'audio sans perte :
```bash
ffmpeg -i <upload>-01.mp4 -vn -c:a copy episodes/<slug>/recordings/01.m4a     # idem 01-debut, 02, …
```
Égaliser sur le **profil de voix de la chaîne** (même timbre et même niveau que Zara et Coca-Cola) :
```bash
python tools/import_voice.py <slug> --silence-db -44 --ref chaine --force
```
(`--ref 04` prend plutôt une prise de l'épisode comme référence.)
Ce que fait l'outil : égalisation du timbre et du niveau de **chaque** fichier sur la référence (3 passes),
assemblage `NN-debut` + `NN`, filtre passe-haut, compression douce, pauses > 0,6 s ramenées à 0,35 s,
transcription ElevenLabs Scribe **par morceaux de ~15 s** + retranscription des passages suspects,
**coupe automatique des reprises** (on garde la dernière prise).

Contrôles obligatoires ensuite :
1. Comparer mot à mot transcription et script (nombre de mots égal ⇒ pas de reprise cachée) ; regarder les pauses
   > 1 s (silence ou parole non transcrite ? mesurer le niveau).
2. Vérifier le timbre : chaque `audio/NN.mp3` à ±2 dB de la référence entre 200 Hz et 12,5 kHz.
3. Ajouter dans `config.json` → `"subtitle_fixes"` les mots mal transcrits (noms propres surtout :
   « Armando Ortega », « la couronne » pour La Corogne, « Flores » pour Flórez…). Le format est
   `"mal compris": "correct"`, appliqué sur des suites de mots consécutives.

### Étape 6 — Timeline
```bash
python motion/build_timeline.py <slug>      # → motion/build/timeline.json + voice.wav (25 i/s)
```
À relancer **après chaque modification** de la voix ou de `subtitle_fixes`.

### Étape 7 — Réaliser les scènes (`episodes/<slug>/motion/0N_nom.js`)
Copier `episodes/zara/motion/00_lib.js` (adapter : `M.SUB.hl`, `M.TAIL = 9`, éléments décoratifs propres au sujet),
puis écrire une scène par fichier en imitant les fichiers Zara. Squelette :
```js
(() => {
  const C = M.C, c = M.cues("04"), S = M.scene["04"];
  M.music("idee", S.start - 0.6, M.scene["05"].start + 0.8, -2, 1.2, 1.5);
  const tX = c("deux ou trois semaines");          // temps (s) où la phrase est prononcée
  M.sfx("impact_big", tX + 0.4, -5);
  M.shot({ t0: tX - 0.3, tin: { type: "push", dir: "up", dur: 0.7 }, draw(ctx, t, s) {
    M.bg(ctx, t, { grid: true });
    M.chars(ctx, "2 À 3", 460, 800, t, tX, { size: 190, w: 900 });
  } });
})();
```
**API du moteur (`motion/engine.js`, `motion/map.js`)** :
- Temps : `M.cues(id)(phrase, {end, occ, after})` → secondes ; `M.p(t, t0, durée, ease)` 0→1 ; `M.env(t, t0, t1, fi, fo)` ;
  `M.e.outCubic|inOutCubic|outExpo|outBack…`.
- Plans : `M.shot({t0, draw, tin:{type, dur}, post:{grain}})`, transitions `cut|fade|black|zoom|push(dir)|whip|wipe|iris(x,y)`.
- Texte : `M.txt`, `M.words` (mot à mot, `hl` en rouge, `at` = temps par mot), `M.chars` (lettre à lettre),
  `M.counter` (compteur fr-FR), `M.wipe`, `M.chapter(ctx,t,t0,n,titre)`, `M.kicker`, `M.source`, `M.card`.
- Formes : `M.line`, `M.curve` (Bézier progressive, `arrow`), `M.rrect`, `M.circle`, `M.ring`, `M.pin`, `M.icon` (Lucide,
  liste dans `prep_data.mjs` : ajouter un nom puis relancer `node prep_data.mjs`).
- Ambiances : `M.bg(ctx,t,{grid, glow, base})`, `M.dust`, `M.look(ctx,"vintage"|"cold"|"warm",t)`, `M.glow`.
- Cartes : `M.cam(lon,lat,z)`, `M.camPath(t,[[t0,cam],…])`, `M.map(ctx,cam,{hl:{[M.ID.ES]:"#5a2222"}})`, `M.proj`,
  `M.route` (trajet animé), `M.graticule`, `M.CITY`, `M.ID` (codes ISO numériques).
- Son : `M.sfx(nom, t, dB, {len, fo})`, `M.music(piste, t0, t1, dB, fi, fo)`. Sous-titres : `M.subOff(t0, t1)`.
- **3D** (`motion/m3d.js`, Three.js dans `motion/vendor/`) pour les moments qui s'expliquent mieux en volume
  (coupe d'un bâtiment, trajet d'un produit, intérieur d'une usine, propagation d'un son…) : 1 à 3 plans 3D de
  6 à 14 s par épisode, pas plus. `const S = M3.scene({bg, bloom})` puis `S.update = (lt) => {…}` et dans le plan
  `draw: (ctx, t, s) => { S.draw(ctx, s.lt); /* textes 2D par-dessus */ }`. Briques : `M3.cam(S, [{t,pos,look,fov}], lt)`,
  `M3.street(S).isolate(p)` (rue → objet seul sur sol miroir), `M3.building({floors}).setXray(p)` (vue en
  transparence), `M3.room()`, `M3.person().pose(p)/.tint(c)`, `M3.pipe().grow(p)/.flow(lt)`, `M3.waves().update(lt, on)`,
  `M3.glow(couleur, k)` (lumineux), `M3.line`, `M3.glass`, plus tout Three.js (`M3.T`). Modèle complet à imiter :
  `motion/exemples/immeuble_xray.js`. Mise au point sans épisode : `node motion/apercu3d.mjs <fichier.js> [--stills 1,5]`
  (images fixes à regarder), puis vidéo d'aperçu. Pas de faux bâtiment réel reconnaissable ni de logo en 3D ;
  objets génériques et stylisés. Coût : ~0,5 à 1 s par image (calcul sur le processeur).
- **3D réaliste** (Blender + Cycles, `motion/blender/m3b.py`) quand le plan doit ressembler à de vraies images
  (pierre, verre, ciel, reflets) : script Python `episodes/<slug>/motion/3d/<nom>.py` (modèle complet :
  `motion/blender/exemples/immeuble_realiste.py`). Briques : `B.setup(duree)`, `B.ciel(hdri)`, `B.soleil()`,
  `B.immeuble(etages)` (haussmannien : fenêtres, balcons, toit mansardé) → `.rayons_x(t0, t1)`, `.niveau(k)`,
  `B.rue(im)` → `.isoler(t0, t1)`, `B.salle_de_bains`, `B.tuyau(...).pousser/.debit`, `B.ondes(...).jouer`,
  `B.personnage(...).bras/.teinter`, `B.apparaitre`, `B.camera([(t, pos, cible, focale)])`, `B.texture(asset)`
  (matières Poly Haven CC0, téléchargées une fois dans `assets/polyhaven/`), `B.mat`, `B.lumineux`, tout `bpy`.
  Temps en secondes depuis le début du plan. Contrôle : `python motion/blender_rendu.py <nom>.py --stills 1,5,9
  --res 33 --echantillons 16` (regarder les images), puis rendu complet `python motion/blender_rendu.py <nom>.py`
  → `motion/clips/<nom>/` (reprend où il s'est arrêté). Dans la scène JS : `draw: (ctx, t, s) => { M.clip(ctx,
  "<nom>", s.lt); /* textes 2D */ }` (`{debut, vitesse, a, zoom}`). Le contrôle avant rendu vérifie que chaque
  plan est rendu en entier. Rendu sur la carte graphique de l'utilisateur (RX 6800 XT : Cycles HIP), ~3 à 10 s
  par image en 1080p : **seulement en local** (en session cloud, processeur seul : images fixes de contrôle
  uniquement, puis rendu chez l'utilisateur). Pas de bâtiment réel reconnaissable, pas de logo.
- **Plans vidéo IA** (Higgsfield) pour rendre la vidéo plus vivante : 3 à 6 plans de 3 à 6 s par épisode, aux
  moments d'ambiance (ouverture d'une partie, transition, respiration avant une révélation), jamais à la place
  d'une infographie qui explique. Sujets **génériques et évocateurs** : matières, gestes (mains, machines),
  lieux anonymes (usine, entrepôt, salle blanche, port), objets, foules floues, mouvements de caméra lents.
  **Interdits** (règle de la chaîne) : personne réelle ou visage identifiable, fausse archive ou reconstitution
  présentée comme vraie (« image d'époque »), produit, bâtiment ou lieu réel reconnaissable, logo, texte généré
  dans l'image. Prompt : préciser « cinematic, 16:9, no text, no logo », lumière sombre et contrastée proche de
  la direction artistique (noir, beige, touche de rouge). Génération : avec le connecteur Higgsfield complet
  s'il est installé (le connecteur en lecture seule ne génère pas : renvoyer l'utilisateur vers
  https://higgsfield.ai/mcp?tab=claude), sinon l'utilisateur génère sur higgsfield.ai et donne le fichier ou
  le lien. Import : `python tools/import_clip.py <slug> <nom> <fichier|URL> --prompt "…" --modele "…"
  [--debut s --duree s]` → `motion/clips/<nom>/` (1080p recadré, original gardé dans `motion/clips_sources/`) ;
  noter nom, modèle et prompt dans `notes/plans_ia.md` (suivi git). Dans la scène : `M.clip(ctx, "<nom>",
  s.lt, {debut, vitesse, a, zoom})` puis `M.look(ctx, …)` / grain par-dessus pour l'harmoniser, et les textes 2D
  habituels ; une image fixe IA s'anime par un zoom lent (`zoom: 1 + 0.04 * s.lt`). Le contrôle avant rendu
  liste les plans IA : à la mise en ligne, cocher « contenu modifié ou synthétique » sur YouTube si un plan
  paraît réaliste, et l'indiquer dans la description.

Direction artistique (à garder pour la cohérence de la chaîne) : noir `#101010`, blanc cassé `#F2F0EA`,
anthracite `#292929`, **rouge `#A52A2A` avec parcimonie**, beige `#C8B99D` ; titres Inter Display 800-900 en
capitales espacées ; chiffres énormes ; grain + vignette ; une ambiance par partie ; plans ≤ 6-8 s ;
chaque animation déclenchée sur le mot prononcé ; titre de chapitre au début des parties 2 à 7 ;
contenus au-dessus de y = 880 (les sous-titres occupent le bas) ; source en petit sous chaque chiffre.

Contrôle pendant l'écriture (après chaque scène) :
```bash
node motion/cuecheck.mjs <slug>                            # tous les repères c("…") existent ?
node motion/render.mjs <slug> --check                       # repères + 1 image toutes les 0,4 s
node motion/render.mjs <slug> --stills 12.5,30,47.2         # PNG dans motion/build/stills/
```
Assembler les stills en planche (PIL) et **les regarder** : débordements, chevauchements (cartes/titres,
textes/sous-titres), plans vides trop longs, éléments qui n'ont pas le temps d'être lus.

### Étape 8 — Bruitages (pas de musique de fond)
`episodes/<slug>/motion/audio.json` : `{"music": {}, "sfx": {…}}` — aucune musique de fond (`"music": false` dans
`config.json`, l'utilisateur l'ajoute au montage avec les pistes séparées livrées). La seule musique est celle de l'intro.
Les bruitages génériques (whoosh, impact, pop, tick_roll, notification…) existent déjà ; en ajouter dans `"sfx"`.
```bash
python motion/gen_audio.py <slug>          # en arrière-plan, ~10 min ; 2 requêtes simultanées max
```

### Étape 9 — Contrôle avant rendu, puis rendu UNIQUE (≈ 1,5 min de rendu par minute de vidéo)
```bash
python motion/preflight.py <slug>            # repères, dessin complet, audio, Shorts, textes, planches
# → regarder TOUTES les planches build/preflight/planche_*.png et lire textes.txt, corriger, relancer
python motion/preflight.py <slug> --valider  # autorise le rendu pour ces fichiers exacts
node motion/render.mjs <slug>    # → motion/build/video.mp4 (en arrière-plan ; processus parallèles : auto)
```
`render.mjs` refuse le rendu complet si un fichier (scènes, moteur, timeline, audio.json, config) a changé
depuis la validation. Les Shorts (étape 12) et `shorts.json` doivent être prêts AVANT : preflight les vérifie.

### Étape 10 — Mixage et livrables (automatique)
```bash
python motion/deliver.py <slug>   # nb d'images, mix, compression ≤ 400 Mio garantie, srt, chapitres, audio, Shorts
# (si episodes/<slug>/intro/intro.json existe : intro de ~15 s rendue si besoin et placée en tête — voir /intro)
```
Détail de ce que fait `deliver.py` (à ne lancer à la main qu'en cas de besoin) :
```bash
python motion/mix.py <slug> --mux        # mix + vidéo ; refuse si durées vidéo/son différentes
```
Réglages validés (par défaut dans `mix.py`) : musique `--music-db=-17.5 --duck=0.55` (≈ 17 dB sous la voix pendant
la parole, atténuation **par phrase**), bruitages -13 dB atténués sous la voix + plafond anti-pointes (bruitages
uniquement), fond d'ambiance à -62 dB sous la voix, écran de fin +6 dB, loudness -14 LUFS / -1,5 dBTP.
Objectifs affichés par le script : voix ≥ 14 dB au-dessus du fond ; 0 % de variation brusque de la musique.
```bash
# CRF selon la durée (18 ≤ 10 min, 20 ≤ 15 min, 21 au-delà), taille prédite sur 3 extraits ; débit fixe si > 380 Mio
ffmpeg -i build/<slug>_final.mp4 -c:v libx264 -preset medium -crf 21 -tune animation -c:a copy -movflags +faststart out/<slug>_1080p_youtube.mp4
ffmpeg -i build/mix.wav -c:a pcm_s24le out/<slug>_audio.wav   # + version M4A AAC 320k
```
Copier `motion/build/sous-titres.srt` dans `out/`. Calculer les **chapitres** depuis `timeline.json`.

### Étape 11 — Contrôle qualité avant livraison
- Image au milieu de chaque transition (`audio_events.json` → `cuts`) : pas de flash, de noir imprévu, de casse.
- Images 0,5 à 1,5 s après des mots clés : l'animation correspondante est à l'écran.
- Orthographe de tous les textes à l'écran (extraire les chaînes des fichiers de scènes et relire).
- Son : niveau par partie (`ebur128`) homogène ; timbre début vs référence ≤ 2 dB ; pas de trou (< -60 dBFS).
- Dire honnêtement ce qui n'a pas été vérifié (« je ne peux pas écouter : ce sont des mesures »).

### Étape 12 — Shorts (2 à 3 par vidéo longue, à faire systématiquement)
Une fois le mixage final fait (`motion/build/mix.wav` à jour), choisir **3 passages autonomes de 15 à 55 s**
(une seule idée, un chiffre ou une anecdote forte, débuts/fins de phrase propres) et les décrire dans
`episodes/<slug>/motion/shorts.json` :
```json
[{ "id": "zorba", "kicker": "ZARA · L'ORIGINE", "title": ["Le nom *ZARA* est né", "d'un refus"], "native": false,
   "ranges": [{ "from": ["03", "Puis, en mai 1975"], "to": ["03", "retenir : Zara"] },
              { "from": ["03", "À ce moment-là"], "to": ["03", "ce qui va suivre"], "post": 0.6 }] }]
```
- `title` : l'accroche en 2 lignes courtes (`*mot*` = rouge). `ranges` : un ou plusieurs passages (repères de narration,
  `{"after": t}` pour viser une occurrence précise). `pre`/`post` : marges en secondes (0,15 / 0,45 par défaut).
- **Option A, `native: false`** (les 3 Shorts) : recadrage automatique — scène 16:9 au centre, accroche en haut,
  gros sous-titres mot à mot (mot prononcé en rouge), bouton « l'histoire complète sur la chaîne » les 3 dernières
  secondes, barre de progression. Aucune scène à écrire.
- **Option B, `native: true`** (le meilleur des 3, celui au plus fort potentiel) : animation verticale dédiée dans
  `episodes/<slug>/motion/shorts/<id>/*.js` (même API, `M.W = 1080`, `M.H = 1920`). Zone utile y 150 → 1180 (sous-titres
  à 1450 et bouton à 1230 ajoutés automatiquement ; l'interface YouTube couvre le bas et la droite).
  Modèle : `episodes/zara/motion/shorts/x37v/01_x37.js`.
```bash
node motion/shorts.mjs <slug> --stills zorba:0.2,zorba:9          # contrôle (secondes du Short)
node motion/shorts.mjs <slug>                                    # → out/shorts/<slug>_short_<id>.mp4 (≈ 30 s de calcul par Short)
```
Le son est découpé dans le mix final (fondus aux raccords, -14 LUFS). L'outil démarre chaque passage sur une image
nette (pas de transition venant d'un plan hors passage) et masque les « CHAPITRE N ».
Contrôler : 1re image de chaque Short, chaque raccord entre passages, la fin (bouton + sous-titres sans chevauchement).
Publication : < 60 s, titre = accroche, 2-3 hashtags, **lier chaque Short à la vidéo longue** (« vidéo associée »),
un Short tous les 2-3 jours après la sortie de la vidéo longue. Écrire les textes dans `out/shorts/publication.md`.

## 4. Pièges déjà rencontrés (ne pas les reproduire)

| Problème | Cause | Parade |
|---|---|---|
| Reprise voulue coupée (« 100 000 lettres. 100 000 lettres ») | détection automatique des reprises | `config.json` → `"keep_repeats": ["100 000 lettres"]` |
| Élément visible avant son départ | `outBack` légèrement négatif → opacité négative | corrigé dans `M.p` (0 exact avant t0) |
| Séparateur de milliers invisible | espace fine insécable absente d'Inter | corrigé dans `M.num` |
| Trait horizontal sur la carte (Russie) | contour qui traverse l'antiméridien | corrigé dans `map.js` |
| Titre de plan sous le titre de chapitre | texte centré à y < 230 pendant les 4 s du chapitre | placer les titres d'ouverture à y ≥ 250 |
| `occ: 2` introuvable | `occ` commence à 0 (2 = 3e occurrence) | `node motion/cuecheck.mjs <slug>` vérifie tous les repères d'un coup |
| Voix étouffée, « bizarre » | débruiteur `afftdn nf=-25` sur des prises propres | pas de débruitage (`--denoise` seulement si prise vraiment bruitée) |
| Début plus sourd que le reste | prises `-debut` enregistrées différemment | `--ref` : égalisation de chaque fichier sur la référence |
| Reprises restées dans l'audio | Scribe « lisse » les phrases redites sur un long fichier | transcription par morceaux + retranscription des trous (déjà dans l'outil) |
| Blancs de 3 s | respirations au-dessus du seuil après égalisation | `--silence-db -44` |
| Rendu planté à mi-chemin | un mot du repère transcrit autrement (« Flores ») | `subtitle_fixes` + `--check` (rend 1 image / 0,4 s) avant tout rendu |
| Vidéo désynchronisée | assemblage avec l'ancienne `video.mp4` | `mix.py --mux` vérifie les durées ; supprimer l'ancienne vidéo avant de relancer |
| Bruitages trop forts | niveaux bruts + somme de 187 sons | niveaux validés dans `mix.py` (`TRIM`, bus -13 dB) |
| Vidéo « trop silencieuse » / musique qui se coupe | plafond anti-pointes appliqué à la musique, atténuation au mot près | plafond sur les bruitages seulement, atténuation par phrase |
| Coupure à chaque mot | réduction de bruit du téléphone (silence absolu) | fond d'ambiance -62 dB + conseiller de la désactiver |
| Police de remplacement à empattements | graisse non préchargée | `render.mjs` charge et vérifie les 7 graisses × 2 familles |
| Titre caché sous la carte | `M.chapter` dessiné avant `M.map` | toujours dessiner le chapitre **en dernier** dans le plan |
| Compteur « 5 À 2 MOIS » | compteur numérique avec préfixe | utiliser `M.chars` pour les plages (« 5 À 6 ») |
| Sous-titre orphelin « lui. » | coupe à la longueur | déjà géré (1-2 mots de fin restent avec la phrase) |
| Fichier non envoyé | > 400 Mio (limite réelle d'envoi) | CRF 18 pour ≤ 10 min ; CRF 21 au-delà (18 min → 200 Mo) |
| 429 ElevenLabs | > 2 requêtes simultanées | `ThreadPoolExecutor(2)` |

## 5. Message final à l'utilisateur
Court et structuré : fichiers livrés (avec taille et durée), ce qui a été fait, **ce qui a été vérifié et
comment**, limites honnêtes, chapitres YouTube, puis une question précise pour la suite. Commit + push de la
branche d'épisode (les médias restent hors git : prévenir l'utilisateur de télécharger le master, la session
cloud étant temporaire).
