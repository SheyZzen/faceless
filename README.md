# Chaîne faceless « Histoires de business et de marques »

Épisodes produits avec Claude Code : **votre voix**, des visuels **100 % motion design** (cartes animées,
chiffres, infographies), une musique et des bruitages par partie, puis une vidéo 1080p et 3 Shorts.

## Faire une nouvelle vidéo

1. Ouvrez une **nouvelle session** Claude Code sur ce dépôt.
2. Tapez :
   ```
   /start video "Comment Red Bull a vendu des ailes"
   ```
3. Répondez aux questions. Claude vous guide :

| Étape | Ce que fait Claude | Ce que vous faites |
|---|---|---|
| 1. Cadrage | recherche rapide, propose 3 angles | choisir l'angle, le format, l'ambiance |
| 2. Script | recherche sourcée, script en parties | relire et adapter à votre ton |
| 3. Enregistrement | consignes | enregistrer 1 fichier par partie (`01.mp4`, `02.mp4`…) et l'envoyer |
| 4. Voix | nettoyage, reprises coupées, vérification des faits | réenregistrer les phrases signalées |
| 5. Plan | ambiance et visuels par partie, 4-5 idées de Shorts | valider, choisir 3 Shorts |
| 6. Contrôle | vérifie toute la vidéo image par image **avant** le rendu | valider le lancement du rendu |
| 7. Livraison | rendu unique, mixage, compression ≤ 400 Mo, Shorts | télécharger les fichiers |

Pour reprendre un épisode commencé : nouvelle session, puis `/start video "même sujet"`.

## Travailler en local (Windows) et Studio

Tout peut tourner sur votre ordinateur, avec un rendu bien plus rapide (tous les cœurs du processeur) :
guide pas à pas dans [`docs/installation-windows.md`](docs/installation-windows.md).

Le **Studio** est un tableau de bord dans le navigateur : épisodes, avancement par étape, script et
recherche, planches du contrôle, boutons Contrôle / Valider / Rendu / Livraison avec la progression en direct.
Sous Windows : double-clic sur `Studio.cmd` (ou le raccourci « Studio vidéos » du bureau) → http://localhost:4321.

## Conseils d'enregistrement
- Même pièce (petite, meublée), même distance du micro (20-30 cm), mode avion.
- **Désactivez la réduction de bruit** du téléphone (iPhone, Dictaphone : « Améliorer l'enregistrement »).
- Comptez 2 secondes avant de parler.
- Une erreur ? Pause, puis reprenez **la phrase depuis le début** : la reprise est coupée automatiquement.

## Organisation

```
.claude/skills/start/              commande /start (le déroulé guidé)
.claude/skills/video-documentaire/ méthode technique détaillée
CLAUDE.md                          règles permanentes, lues à chaque session
studio/     tableau de bord local (server.mjs + public/)
docs/       installation-windows.md (PC Windows, rendu local)
Installer.cmd · Studio.cmd · Lancer-Claude.cmd   lanceurs Windows (double-clic)
tools/      setup.sh · new_episode.py · import_voice.py · common.py · assemble.py (fonctions de sous-titres)
motion/     engine.js · map.js · kit.js       moteur de motion design
            render.mjs                         rendu (bloqué tant que le contrôle n'est pas validé)
            preflight.py                       contrôle complet avant rendu
            deliver.py                         mixage, compression, sous-titres, chapitres, Shorts
            gen_audio.py · mix.py · shorts.mjs · cuecheck.mjs · build_timeline.py
templates/  modèles d'épisode (script, recherche, publication, motion/)
assets/     voix_reference.json (profil de votre voix, pour un timbre identique d'un épisode à l'autre)
episodes/   un dossier par épisode : script.md, config.json, notes/, motion/ (scènes), out/ (hors git)
```

Commandes utiles (Claude les lance pour vous) :
```bash
bash tools/setup.sh
python motion/preflight.py <slug>            # puis --valider
node motion/render.mjs <slug>                # processus parallèles : auto selon le processeur
python motion/deliver.py <slug>
```
