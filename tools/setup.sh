#!/usr/bin/env bash
# Prépare une session (cloud ou locale) pour produire un épisode. Idempotent : relançable sans risque.
#   bash tools/setup.sh
set -euo pipefail
cd "$(dirname "$0")/.."

# polices Inter / Inter Display (titres et sous-titres)
if [ ! -d /usr/share/fonts/opentype/inter ]; then
  echo "… polices Inter"
  (apt-get install -y -qq fonts-inter >/dev/null 2>&1 || (apt-get update -qq >/dev/null && apt-get install -y -qq fonts-inter >/dev/null))
fi
# outils audio/vidéo
command -v ffmpeg >/dev/null || (apt-get update -qq >/dev/null && apt-get install -y -qq ffmpeg >/dev/null)
# Python : calcul du mixage, transcription, images de contrôle
python3 -c "import numpy, requests, PIL, scipy, soundfile" 2>/dev/null \
  || pip install -q numpy requests pillow scipy soundfile
# Node : cartes du monde et pictogrammes (motion/build/static.js)
if [ ! -f motion/build/static.js ]; then
  echo "… cartes et pictogrammes"
  (cd motion && npm install --no-audit --no-fund --silent && node prep_data.mjs >/dev/null)
fi
node -e "require('playwright')" 2>/dev/null || echo "⚠ Playwright introuvable : le rendu en a besoin (préinstallé dans les sessions cloud)"
echo "✓ environnement prêt"
