"""Fonctions partagées : lecture du script, de la config, durées, clé API."""

from __future__ import annotations

import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path

for _s in (sys.stdout, sys.stderr):   # Windows : ✓, é… affichés sans erreur même quand la sortie est redirigée
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
EPISODES = ROOT / "episodes"

DEFAULT_CONFIG = {
    "title": "",
    "voice_id": None,                 # (voix off IA : non utilisée, la chaîne utilise la voix de l'auteur)
    "tts_model": "eleven_multilingual_v2",
    "voice_settings": {"stability": 0.45, "similarity_boost": 0.8, "style": 0.15, "use_speaker_boost": True},
    "resolution": [1920, 1080],
    "fps": 30,
    "scene_pad_s": 0.35,              # respiration après chaque scène
    "shot_max_s": 6,                  # durée max d'un plan avant de changer d'image
    "clips_per_query": 3,             # résultats Pexels téléchargés par requête visuelle
    "music": None,                    # ex. "assets/music.mp3" (libre de droits)
    "music_volume": 0.22,
    "subtitles": True,
    "subtitle_font": "Inter",
    "subtitle_words": 5,              # mots max par sous-titre
    "card_color": "0x111111",
}

SCENE_RE = re.compile(r"^##\s+(\d+)\s*[—–\-:.]?\s*(.*)$")


def episode_dir(arg: str) -> Path:
    p = Path(arg)
    if p.is_dir():
        return p.resolve()
    p = EPISODES / arg
    if p.is_dir():
        return p.resolve()
    raise SystemExit(f"épisode introuvable : {arg}")


def load_config(ep: Path) -> dict:
    cfg = dict(DEFAULT_CONFIG)
    path = ep / "config.json"
    if path.exists():
        cfg.update(json.loads(path.read_text(encoding="utf-8")))
    return cfg


def parse_script(path: Path) -> dict:
    """Lit script.md.

    Format :
        # Titre de la vidéo
        ## 01 — Accroche
        > visuels: fashion store crowd; photo: amancio ortega; file: assets/logo.png
        Texte narré (plusieurs paragraphes possibles).

    Les commentaires <!-- ... --> sont ignorés (notes, sources).
    """
    raw = path.read_text(encoding="utf-8")
    raw = re.sub(r"<!--.*?-->", "", raw, flags=re.S)
    title = ""
    scenes: list[dict] = []
    cur: dict | None = None
    for line in raw.splitlines():
        s = line.strip()
        m = SCENE_RE.match(s)
        if m:
            cur = {"id": m.group(1).zfill(2), "label": m.group(2).strip(), "visuals": [], "paras": []}
            scenes.append(cur)
            continue
        if s.startswith("# ") and not title:
            title = s[2:].strip()
            continue
        if cur is None:
            continue
        if s.startswith(">"):
            body = s.lstrip("> ").strip()
            if body.lower().startswith(("visuels:", "visuel:", "visuals:")):
                items = body.split(":", 1)[1]
                cur["visuals"] += [v.strip() for v in items.split(";") if v.strip()]
            continue
        if s.startswith("#"):
            continue
        if not s:
            cur["paras"].append([])          # ligne vide = nouveau paragraphe
            continue
        if not cur["paras"]:
            cur["paras"].append([])
        cur["paras"][-1].append(s)
    for sc in scenes:
        sc["text"] = "\n\n".join(" ".join(p) for p in sc.pop("paras") if p).strip()
    scenes = [s for s in scenes if s["text"]]
    ids = [s["id"] for s in scenes]
    if len(ids) != len(set(ids)):
        raise SystemExit("script.md : deux scènes ont le même numéro")
    return {"title": title, "scenes": scenes}


def text_hash(*parts: str) -> str:
    return hashlib.sha1("\x00".join(parts).encode()).hexdigest()[:16]


def probe_duration(path: Path) -> float:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration",
         "-of", "default=nw=1:nk=1", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(out.stdout.strip())


def elevenlabs_key() -> str:
    """Clé ElevenLabs : variable d'environnement, .env local, ou .env de video-use.

    Dans une session cloud Claude, la vraie clé est injectée par le proxy :
    une valeur fictive suffit.
    """
    if os.environ.get("ELEVENLABS_API_KEY"):
        return os.environ["ELEVENLABS_API_KEY"]
    for env in (ROOT / ".env", Path.home() / "Developer/video-use/.env"):
        if env.exists():
            for line in env.read_text(encoding="utf-8-sig").splitlines():
                if line.startswith("ELEVENLABS_API_KEY="):
                    v = line.split("=", 1)[1].strip().strip("'\"")
                    if v:
                        return v
    return "proxy-injected"


def env_key(name: str) -> str:
    if os.environ.get(name):
        return os.environ[name]
    env = ROOT / ".env"
    if env.exists():
        for line in env.read_text(encoding="utf-8-sig").splitlines():
            if line.startswith(f"{name}="):
                v = line.split("=", 1)[1].strip().strip("'\"")
                if v:
                    return v
    return "proxy-injected"


def run(cmd: list, quiet: bool = True) -> None:
    r = subprocess.run([str(c) for c in cmd], capture_output=True, text=True)
    if r.returncode != 0:
        raise SystemExit(f"échec : {' '.join(str(c) for c in cmd[:8])} …\n{r.stderr[-2000:]}")
