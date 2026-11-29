"""Télécharge les visuels de chaque scène depuis Pexels (vidéos et photos libres de droits).

Dans script.md, sous chaque scène :
    > visuels: fashion store crowd; photo: textile factory; file: assets/carte.png

  - "requête"          → une vidéo Pexels
  - "photo: requête"   → une photo Pexels (animée en Ken Burns au montage)
  - "file: chemin"     → votre propre fichier (relatif au dossier de l'épisode)

    python tools/fetch_broll.py zara
    python tools/fetch_broll.py zara --only 04 --refresh   # autre résultat pour la scène 04

Écrit broll/manifest.json (fichiers + crédits pour la description).
Clé gratuite : https://www.pexels.com/api/ (en-tête Authorization, sans préfixe).
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

import requests

from common import env_key, episode_dir, load_config, parse_script

API = "https://api.pexels.com"


def h() -> dict:
    return {"Authorization": env_key("PEXELS_API_KEY")}


def best_file(video: dict, width: int) -> dict | None:
    files = [f for f in video.get("video_files", []) if f.get("width") and f.get("file_type") == "video/mp4"]
    files = [f for f in files if f["width"] >= f.get("height", 0)]          # paysage
    if not files:
        return None
    big = [f for f in files if f["width"] >= width]
    return min(big, key=lambda f: f["width"]) if big else max(files, key=lambda f: f["width"])


def search(kind: str, query: str, used: set) -> list[dict]:
    """Résultats Pexels pas encore utilisés dans l'épisode, du plus pertinent au moins pertinent."""
    if kind == "video":
        r = requests.get(f"{API}/videos/search", headers=h(), timeout=60, params={
            "query": query, "orientation": "landscape", "per_page": 20, "size": "medium"})
    else:
        r = requests.get(f"{API}/v1/search", headers=h(), timeout=60, params={
            "query": query, "orientation": "landscape", "per_page": 20})
    if r.status_code != 200:
        raise SystemExit(f"Pexels {r.status_code} : {r.text[:300]}")
    items = r.json().get("videos" if kind == "video" else "photos", [])
    items = [it for it in items if f"{kind}:{it['id']}" not in used]
    if kind == "video":
        items = [it for it in items if 3 <= it.get("duration", 0) <= 60]
    return items


def download(url: str, dest: Path) -> None:
    with requests.get(url, stream=True, timeout=600) as r:
        r.raise_for_status()
        with open(dest, "wb") as f:
            for chunk in r.iter_content(1 << 20):
                f.write(chunk)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episode")
    ap.add_argument("--only", help="numéro de scène")
    ap.add_argument("--refresh", action="store_true", help="remplacer par d'autres résultats")
    a = ap.parse_args()

    ep = episode_dir(a.episode)
    cfg = load_config(ep)
    width = cfg["resolution"][0]
    scenes = parse_script(ep / "script.md")["scenes"]
    broll = ep / "broll"
    broll.mkdir(exist_ok=True)
    man_path = broll / "manifest.json"
    manifest = json.loads(man_path.read_text()) if man_path.exists() else {}
    used = {e["uid"] for items in manifest.values() for e in items if e.get("uid")}

    for sc in scenes:
        sid = sc["id"]
        if a.only and sid != a.only.zfill(2):
            continue
        old: dict[str, list] = {}
        for e in manifest.get(sid, []):
            old.setdefault(e["query"], []).append(e)
        per_query: list[list[dict]] = []
        for k, item in enumerate(sc["visuals"]):
            if item.lower().startswith("file:"):
                rel = item.split(":", 1)[1].strip()
                if not (ep / rel).exists():
                    print(f"  [{sid}] ATTENTION fichier absent : {rel}")
                per_query.append([{"query": item, "file": rel, "kind": "image" if Path(rel).suffix.lower()
                                   in (".png", ".jpg", ".jpeg", ".webp") else "video", "credit": "propre"}])
                continue
            kind, q = ("photo", item.split(":", 1)[1].strip()) if item.lower().startswith("photo:") else ("video", item)
            prev = [e for e in old.get(item, []) if (ep / e["file"]).exists()]
            if prev and not a.refresh:
                per_query.append(prev)
                continue
            got = []
            for res in search(kind, q, used):
                if len(got) >= cfg["clips_per_query"]:
                    break
                if kind == "video":
                    f = best_file(res, width)
                    if not f:
                        continue
                    dest = broll / f"{sid}_{k}_{res['id']}.mp4"
                    download(f["link"], dest)
                    credit = f"{res['user']['name']} (Pexels) {res['url']}"
                else:
                    dest = broll / f"{sid}_{k}_{res['id']}.jpg"
                    download(res["src"]["large2x"], dest)
                    credit = f"{res['photographer']} (Pexels) {res['url']}"
                uid = f"{kind}:{res['id']}"
                used.add(uid)
                got.append({"query": item, "file": str(dest.relative_to(ep)),
                            "kind": "video" if kind == "video" else "image", "uid": uid, "credit": credit})
            if not got:
                print(f"  [{sid}] aucun résultat pour « {item} » — reformulez (en anglais)")
            else:
                print(f"  [{sid}] {item} → {len(got)} fichier(s)")
            per_query.append(got)
        # alterner les requêtes (a1, b1, c1, a2, b2…) pour varier les plans qui se suivent
        out = [lst[i] for i in range(max((len(l) for l in per_query), default=0))
               for lst in per_query if i < len(lst)]
        manifest[sid] = out
        man_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"manifest : {man_path}")


if __name__ == "__main__":
    main()
