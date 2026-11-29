# Chaîne faceless « Histoires de business et de marques »

Pipeline semi-automatique : **sujet → recherche → script → voix off → visuels → montage → publication**.

## Une vidéo, de A à Z

| # | Étape | Qui | Commande / fichier |
|---|---|---|---|
| 1 | Créer l'épisode | outil | `python tools/new_episode.py "Comment Zara a détruit la concurrence"` |
| 2 | Recherche sourcée | Claude (vous validez) | `episodes/<slug>/notes/recherche.md` |
| 3 | Script en 8 scènes | Claude → **vous relisez et réécrivez** | `episodes/<slug>/script.md` |
| 4 | Estimer le coût voix | outil | `python tools/voiceover.py <slug> --dry-run` |
| 5 | Voix off | ElevenLabs | `python tools/voiceover.py <slug>` |
| 6 | Visuels libres de droits | Pexels + vos fichiers | `python tools/fetch_broll.py <slug>` |
| 7 | Brouillon (rapide) | outil | `python tools/assemble.py <slug> --draft` |
| 8 | Corrections | vous | changer une requête visuelle → `fetch_broll.py <slug> --only 04 --refresh` ; changer un texte → `voiceover.py <slug> --only 04` |
| 9 | Rendu final | outil | `python tools/assemble.py <slug>` → `out/final.mp4` + `out/subtitles.srt` + `out/credits.txt` |
| 10 | Miniature, titre, description | Claude + Canva | `episodes/<slug>/notes/publication.md` |

Finitions optionnelles (animations de chiffres, cartes, étalonnage) : skill **video-use** sur `out/final.mp4`.

## Avec votre propre voix (au lieu d'ElevenLabs)

Les étapes 4 et 5 sont remplacées par :

1. Enregistrez **un fichier par scène**, nommé par son numéro : `01.m4a`, `02.m4a`… (wav, m4a, mp3 acceptés).
2. Déposez-les dans `episodes/<slug>/recordings/`.
3. `python tools/import_voice.py <slug>` : nettoyage (bruit, silences), **coupe automatique des reprises**, transcription mot à mot pour les sous-titres. Le rapport signale les passages oubliés.
4. Puis `fetch_broll.py` et `assemble.py` comme d'habitude.

Une scène ratée ? Réenregistrez seulement celle-là, puis `import_voice.py <slug> --only 04`.

### Conseils d'enregistrement
- **Pièce** : petite, meublée, rideaux tirés (un placard à vêtements est idéal). Éviter cuisine, salle de bain, pièce vide : l'écho ne se corrige pas.
- **Micro** : un micro-cravate filaire ou un micro USB (Samson Q2U, Rode…) ; à défaut, un smartphone posé sur une pile de livres à 20–30 cm de la bouche, légèrement de côté (évite les « p » qui claquent). Mode avion.
- **Appli** : Dictaphone (iPhone) / Enregistreur (Android) en qualité maximale, ou Audacity sur ordinateur.
- **Niveau** : parler fort et posé, sans saturer. Garder la même distance et la même pièce pour toutes les scènes.
- **Jeu** : souriez (ça s'entend), lisez un peu plus lentement que naturellement, insistez sur les chiffres et les chutes de phrases.
- **Erreur ?** Ne coupez pas : marquez une pause, et **reprenez la phrase depuis son début**. L'outil garde automatiquement la dernière prise.
- Enregistrer la scène 01 en dernier : la voix est plus chaude et l'accroche est la partie la plus importante.

## Réglages

- `channel.json` : réglages communs à toute la chaîne (voix, musique, sous-titres), copiés dans chaque nouvel épisode.
- `episodes/<slug>/config.json` : réglages propres à l'épisode.
- Voix : `python tools/voiceover.py --list-voices`, puis copier `voice_id` dans `channel.json`.
- Musique : déposer un fichier libre de droits (bibliothèque audio YouTube) dans `assets/` et renseigner `"music": "assets/xxx.mp3"`. Elle baisse automatiquement quand la voix parle.

## Format de script.md

```
## 04 — L'idée qui change tout
> visuels: factory production line; photo: shipping containers; file: assets/schema.png
Texte narré…
```

- Requêtes de visuels **en anglais** (Pexels), 3 à 5 par scène. Chaque requête télécharge `clips_per_query` clips (3 par défaut), et le montage change de plan au moins toutes les `shot_max_s` secondes (6 par défaut), en alternant les requêtes.
- `photo:` = photo animée (zoom lent). `file:` = votre fichier dans le dossier de l'épisode.
- `<!-- … -->` = notes non lues.

## Clés

- ElevenLabs : déjà configurée dans l'environnement cloud.
- Pexels (gratuite) : https://www.pexels.com/api/ — en-tête `Authorization`, **sans préfixe**.
