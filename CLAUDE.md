# Chaîne YouTube faceless « Histoires de business et de marques »

Ce dépôt produit des épisodes complets (vidéo longue 1080p + 3 Shorts) : voix enregistrée par l'auteur,
visuels 100 % motion design générés en code, musique et bruitages ElevenLabs.

## Pour l'utilisateur
- Une nouvelle vidéo = une nouvelle session, puis : `/start video "Nom du sujet"`.
- Travail possible en local, directement sous Windows : `docs/installation-windows.md` (`Installer.cmd`).
  Tableau de bord : `Studio.cmd` (ou `node studio/server.mjs`) → http://localhost:4321.
- Parler en **français**, **vouvoyer**, messages courts et concrets.

## Règles permanentes
- Suivre `/start` (`.claude/skills/start/SKILL.md`) ; méthode technique détaillée :
  `.claude/skills/video-documentaire/SKILL.md`.
- **Un seul rendu final** : rendu complet uniquement après `python motion/preflight.py <slug>` puis
  `--valider` (render.mjs le refuse sinon). Ne jamais passer `--force` sans l'accord de l'utilisateur.
- Livraison par `python motion/deliver.py <slug>` : taille garantie ≤ 400 Mio par fichier
  (limite d'envoi dans la conversation) ; vérifier que chaque fichier envoyé est bien parti.
- **Pas de musique de fond dans les épisodes** (`"music": false` dans `config.json`) : l'utilisateur l'ajoute au
  montage avec les pistes séparées livrées. Seule l'intro (~15 s, `/intro`) a une musique.
- Respect absolu de la narration de l'utilisateur ; faits sourcés dans `notes/recherche.md` ;
  aucune fausse archive, aucun faux portrait, aucun logo reproduit (dans les vidéos : les miniatures en
  sont exemptées, voir `.claude/skills/miniature/SKILL.md`). Seule exception visuelle des vidéos : l'intro
  (~15 s, `/intro`) utilise de vraies œuvres de musées du domaine public, créditées dans la description.
- Branche `episode-<slug>` par épisode, jamais de commit direct sur `main`.
- Clé ElevenLabs : secret réseau de l'environnement (hôte `api.elevenlabs.io`, en-tête `xi-api-key`) ;
  ne jamais la demander dans le chat (outil de credential). En local : fichier `.env` (hors git).
- Les médias (enregistrements, audio, rendus) sont hors git : en session cloud, rappeler à l'utilisateur
  de télécharger les fichiers livrés (session temporaire) ; en local ils restent dans `episodes/<slug>/`.

## Carte du dépôt
- `tools/` : `setup.sh` (préparer la session), `new_episode.py`, `import_voice.py` (voix), `common.py`,
  `import_clip.py` (vidéo/image IA Higgsfield → plan `M.clip` ; règles dans video-documentaire)
- `motion/` : moteur (`engine.js`, `map.js`, `kit.js`, `m3d.js` = scènes 3D Three.js, exemple dans `motion/exemples/`,
  aperçu `apercu3d.mjs` ; 3D réaliste Blender : `blender/m3b.py` + `blender_rendu.py` → `M.clip`), `render.mjs`, `preflight.py`, `deliver.py`,
  `mix.py`, `gen_audio.py`, `shorts.mjs`, `cuecheck.mjs`, `build_timeline.py`
- `templates/` : modèles copiés dans chaque nouvel épisode
- `studio/` : tableau de bord local (`server.mjs` + `public/`) : suivi des étapes, contrôle, rendu, livraison
- `docs/installation-windows.md` : installation sur PC Windows et rendu sur le processeur de l'utilisateur
- `Installer.cmd` (→ `tools/setup.ps1`), `Studio.cmd`, `Lancer-Claude.cmd` : lanceurs Windows
- `assets/miniatures/modeles.json` : modèles de miniature (prompts de l'utilisateur, édités dans le Studio) ;
  `/miniature` (`.claude/skills/miniature/`) les applique, rendu par `motion/miniature.mjs`
- `/intro` (`.claude/skills/intro/`) : intro de ~15 s par épisode (`tools/intro_images.py`, `motion/intro.mjs`,
  `motion/intro.js`, `motion/intro_audio.py`, bruitages communs dans `assets/sons/intro/`) ; placée en tête par `deliver.py`
- `assets/fonts/inter/` : polices Inter / Inter Display (OFL) utilisées par tous les rendus
- `assets/voix_reference.json` : profil de la voix de la chaîne (`import_voice.py --ref chaine`)
- `episodes/<slug>/` : un dossier par épisode (références : `episodes/coca-cola/`, `episodes/zara/`)
