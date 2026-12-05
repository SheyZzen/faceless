"""Crée le dossier d'un nouvel épisode.

    python tools/new_episode.py "Comment Zara a détruit la concurrence"
"""

from __future__ import annotations

import json
import re
import sys
import unicodedata

from common import EPISODES, ROOT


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
    for d in ("recordings", "notes", "motion", "out"):
        (ep / d).mkdir(parents=True)

    cfg = {"title": title, "music": False, "subtitle_fixes": {}, "keep_repeats": []}   # pas de musique de fond : seule l'intro en a
    (ep / "config.json").write_text(json.dumps(cfg, indent=2, ensure_ascii=False), encoding="utf-8")

    def tpl(src: str, dst: Path) -> None:
        dst.write_text((ROOT / "templates" / src).read_text(encoding="utf-8").replace("{{TITRE}}", title), encoding="utf-8")

    tpl("script.md", ep / "script.md")
    tpl("recherche.md", ep / "notes/recherche.md")
    tpl("publication.md", ep / "notes/publication.md")
    for f in ("00_lib.js", "audio.json", "shorts.json"):
        tpl(f"motion/{f}", ep / "motion" / f)
    print(f"épisode créé : {ep}")


if __name__ == "__main__":
    main()
