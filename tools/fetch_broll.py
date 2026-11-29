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


def search(kind: str, query: str, width: int, used: set, skip: int) -> dict | None:
    if kind == "video":
        r = requests.get(f"{API}/videos/search", headers=h(), timeout=60, params={
            "query": query, "orientation": "landscape", "per_page": 15, "size": "medium"})
    else:
        r = requests.get(f"{API}/v1/search", headers=h(), timeout=60, params={
            "query": query, "orientation": "landscape", "per_page": 15})
    if r.status_code != 200:
        raise SystemExit(f"Pexels {r.status_code} : {r.text[:300]}")
    items = r.json().get("videos" if kind == "video" else "photos", [])
    items = [it for it in items if f"{kind}:{it['id']}" not in used]
    if kind == "video":
        items = [it for it in items if 3 <= it.get("duration", 0) <= 60]
    if not items:
        return None
    return items[min(skip, len(items) - 1)]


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
    ap.add_argument("--refresh", action="store_true", help="prendre un autre résultat")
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
        old = {e["query"]: e for e in manifest.get(sid, [])}
        out = []
        for k, item in enumerate(sc["visuals"]):
            if item.lower().startswith("file:"):
                rel = item.split(":", 1)[1].strip()
                if not (ep / rel).exists():
                    print(f"  [{sid}] ATTENTION fichier absent : {rel}")
                out.append({"query": item, "file": rel, "kind": "image" if Path(rel).suffix.lower()
                            in (".png", ".jpg", ".jpeg", ".webp") else "video", "credit": "propre"})
                continue
            kind, q = ("photo", item.split(":", 1)[1].strip()) if item.lower().startswith("photo:") else ("video", item)
            prev = old.get(item)
            if prev and not a.refresh and (ep / prev["file"]).exists():
                out.append(prev)
                continue
            res = search(kind, q, width, used, skip=1 if a.refresh else 0)
            if not res:
                print(f"  [{sid}] aucun résultat pour « {item} » — reformulez (en anglais)")
                continue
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
            out.append({"query": item, "file": str(dest.relative_to(ep)),
                        "kind": "video" if kind == "video" else "image", "uid": uid, "credit": credit})
            print(f"  [{sid}] {item} → {dest.name}")
        manifest[sid] = out
        man_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"manifest : {man_path}")


if __name__ == "__main__":
    main()
