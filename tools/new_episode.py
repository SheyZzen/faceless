"""Crée le dossier d'un nouvel épisode.

    python tools/new_episode.py "Comment Zara a détruit la concurrence"
"""

from __future__ import annotations

import json
import re
import shutil
import sys
import unicodedata

from common import DEFAULT_CONFIG, EPISODES, ROOT


def slugify(s: str) -> str:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:50] or "episode"


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit('usage : python tools/new_episode.py "Titre de travail" [slug]')
    title = sys.argv[1]
    slug = sys.argv[2] if len(sys.argv) > 2 else slugify(title)
    ep = EPISODES / slug
    if ep.exists():
        raise SystemExit(f"existe déjà : {ep}")
    for d in ("assets", "audio", "broll", "out", "notes"):
        (ep / d).mkdir(parents=True)

    cfg = dict(DEFAULT_CONFIG, title=title)
    shared = ROOT / "channel.json"            # réglages communs à la chaîne (voix, musique…)
    if shared.exists():
        cfg.update(json.loads(shared.read_text(encoding="utf-8")))
    (ep / "config.json").write_text(json.dumps(cfg, indent=2, ensure_ascii=False), encoding="utf-8")

    tpl = (ROOT / "templates/script.md").read_text(encoding="utf-8")
    (ep / "script.md").write_text(tpl.replace("{{TITRE}}", title), encoding="utf-8")
    shutil.copy(ROOT / "templates/recherche.md", ep / "notes/recherche.md")
    shutil.copy(ROOT / "templates/publication.md", ep / "notes/publication.md")
    print(f"épisode créé : {ep}")


if __name__ == "__main__":
    main()
