# Chaîne faceless « Histoires de business et de marques »

Pipeline semi-automatique : **sujet → recherche → script → voix off → visuels → montage → publication**.

## Une vidéo, de A à Z

| # | Étape | Qui | Commande / fichier |
|---|---|---|---|
| 1 | Créer l'épisode | outil | `python tools/new_episode.py "Comment Zara a détruit la concurrence"` |
| 2 | Recherche sourcée | Claude (vous validez) | `episodes/<slug>/notes/recherche.md` |
| 3 | Script en 8 scènes | Claude → **vous relisez et réécrivez** | `episodes/<slug>/script.md` |
| 4 | Estimer le coût voix | outil | `python tools/voiceover.py <slug> --dry-run` |
| 5 | Voix off | ElevenLabs **ou votre voix** | `python tools/voiceover.py <slug>` — ou vos prises : `python tools/import_voice.py <slug> dossier_des_prises/` (fichiers finissant par le n° de scène : `01.mp4`, `xx-02.m4a`…) |
| 6 | Visuels libres de droits | cartons + Commons + Pexels + vos fichiers | `python tools/cards.py <slug>` (cartons depuis `cards.json`) puis `python tools/fetch_broll.py <slug>` |
| 7 | Brouillon (rapide) | outil | `python tools/assemble.py <slug> --draft` |
| 8 | Corrections | vous | changer une requête visuelle → `fetch_broll.py <slug> --only 04 --refresh` ; changer un texte → `voiceover.py <slug> --only 04` |
| 9 | Rendu final | outil | `python tools/assemble.py <slug>` → `out/final.mp4` + `out/subtitles.srt` + `out/credits.txt` |
| 10 | Miniature, titre, description | Claude + Canva | `episodes/<slug>/notes/publication.md` |

Finitions optionnelles (animations de chiffres, cartes, étalonnage) : skill **video-use** sur `out/final.mp4`.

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

- Requêtes de visuels **en anglais** (Pexels). 2 à 5 par scène ; elles se partagent la durée de la scène.
- `photo:` = photo animée (zoom lent). `file:` = votre fichier dans le dossier de l'épisode.
- `commons: requête` ou `commons: File:Nom exact.jpg` = image d'archive libre (Wikimedia Commons, domaine public ou CC, crédit ajouté automatiquement).
- `… @ mots du texte` = le visuel apparaît au moment où ces mots sont prononcés (sinon parts égales). Plusieurs lignes `> visuels:` par scène sont possibles.

## Votre propre voix

`import_voice.py` extrait l'audio, coupe les silences, transcrit (ElevenLabs speech-to-text) et cale les sous-titres sur le texte du script. Il signale les reprises et ratés ; listez les passages à couper dans `audio/cuts.json` (`{"07": [[12.4, 15.1]]}`, secondes) puis relancez `--only 07`. `voiceover.py` ne réécrit jamais une scène enregistrée (sauf `--force`).
- `<!-- … -->` = notes non lues.

## Clés

- ElevenLabs : déjà configurée dans l'environnement cloud.
- Pexels (gratuite) : https://www.pexels.com/api/ — en-tête `Authorization`, **sans préfixe**.
