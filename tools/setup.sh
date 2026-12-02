#!/usr/bin/env bash
# Prépare une session (cloud Linux, ou PC Windows). Idempotent : relançable sans risque.
#   bash tools/setup.sh
set -euo pipefail
cd "$(dirname "$0")/.."

# Windows (Claude Code lance les commandes dans Git Bash) : installateur PowerShell, sans question
case "$(uname -s)" in
  MINGW*|MSYS*|CYGWIN*) exec powershell.exe -NoProfile -ExecutionPolicy Bypass -File tools/setup.ps1 -Auto ;;
esac

SUDO=""; [ "$(id -u)" -ne 0 ] && SUDO="sudo"
APT_UPDATED=""
apt_install() {   # apt_install paquet… (une seule mise à jour de l'index par exécution)
  [ -n "$APT_UPDATED" ] || { $SUDO apt-get update -qq >/dev/null; APT_UPDATED=1; }
  $SUDO apt-get install -y -qq "$@" >/dev/null
}

# polices Inter / Inter Display : fournies dans assets/fonts/inter (rien à installer)
# outils audio/vidéo
command -v ffmpeg >/dev/null || { echo "… ffmpeg"; apt_install ffmpeg; }
# « python » (les commandes du dépôt l'utilisent) → python3
command -v python >/dev/null || { echo "… python"; apt_install python-is-python3; }
# Python : calcul du mixage, transcription, images de contrôle
if ! python3 -c "import numpy, requests, PIL, scipy, soundfile" 2>/dev/null; then
  echo "… modules Python"
  pip install -q numpy requests pillow scipy soundfile 2>/dev/null \
    || apt_install python3-numpy python3-requests python3-pil python3-scipy python3-soundfile   # Ubuntu 24.04 (pip bloqué)
fi
# Node : cartes du monde et pictogrammes (motion/build/static.js)
if [ ! -f motion/build/static.js ]; then
  echo "… cartes et pictogrammes"
  (cd motion && npm install --no-audit --no-fund --silent && node prep_data.mjs >/dev/null)
fi
# Playwright + Chromium : préinstallés dans les sessions cloud ; en local, installés dans motion/ (hors package.json)
if ! (cd motion && node -e "require('playwright')") 2>/dev/null; then
  echo "… Playwright et Chromium (première fois : quelques minutes)"
  (cd motion && npm install --no-save --no-audit --no-fund --silent playwright \
     && $SUDO env "PATH=$PATH" npx playwright install-deps chromium >/dev/null \
     && npx playwright install chromium >/dev/null)
fi
(cd motion && node -e "require('playwright')") 2>/dev/null || echo "⚠ Playwright introuvable : le rendu en a besoin"
# clé ElevenLabs : en local, dans le fichier .env (jamais dans git)
if [ ! -f /root/.ccr/README.md ] && [ -z "${ELEVENLABS_API_KEY:-}" ] && ! grep -qs "^ELEVENLABS_API_KEY=." .env; then
  echo "⚠ clé ElevenLabs absente : ajoutez la ligne ELEVENLABS_API_KEY=… dans le fichier .env à la racine du dépôt"
fi
echo "✓ environnement prêt ($(node -p 'require("os").availableParallelism()') threads → rendu sur $(node -p 'Math.max(4, Math.floor(require("os").availableParallelism() / 2))') processus)"
