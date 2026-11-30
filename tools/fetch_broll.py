"""Télécharge les visuels de chaque scène depuis Pexels (vidéos et photos libres de droits).

Dans script.md, sous chaque scène :
    > visuels: fashion store crowd; photo: textile factory; file: assets/carte.png

  - "requête"          → une vidéo Pexels
  - "photo: requête"   → une photo Pexels (animée en Ken Burns au montage)
  - "file: chemin"     → votre propre fichier (relatif au dossier de l'épisode)
  - "commons: requête"  → image d'archive libre (Wikimedia Commons, domaine public / CC)
  - "commons: File:Nom exact.jpg" → une image Commons précise
  - "… @ mots du texte" → le visuel apparaît quand ces mots sont prononcés (sinon :
                          les visuels se partagent le temps à parts égales)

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
COMMONS = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "faceless-broll/1.0 (documentary video tool)"}
FREE = ("public domain", "pd", "cc0", "cc by", "cc-by", "no restrictions")


def strip_html(x: str) -> str:
    import re
    return re.sub(r"<[^>]+>", "", x or "").strip()


def commons(query: str, used: set, skip: int) -> dict | None:
    """Image Wikimedia Commons libre de droits (domaine public ou CC BY / BY-SA)."""
    import time
    params = dict(action="query", format="json", prop="imageinfo",
                  iiprop="url|extmetadata|size", iiurlwidth=1920)
    if query.lower().startswith("file:"):
        params["titles"] = query
    else:
        params.update(generator="search", gsrsearch=query, gsrnamespace=6, gsrlimit=20)
    wait = 15
    for attempt in range(8):
        r = requests.get(COMMONS, headers=UA, params=params, timeout=60)
        if (r.status_code == 200 and r.headers.get("content-type", "").startswith("application/json")
                and "error" not in r.json()):
            break
        time.sleep(int(r.headers.get("retry-after", wait)))      # limite de débit Wikimedia
        wait = min(wait * 2, 180)
    else:
        print(f"  Wikimedia Commons limite les requêtes ({r.status_code}) — réessayez plus tard ; "
              "les scènes gardent leurs cartons en attendant")
        return None
    pages = sorted(r.json().get("query", {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    ok = []
    for p in pages:
        if not p.get("imageinfo"):
            continue
        ii = p["imageinfo"][0]
        meta = ii.get("extmetadata", {})
        lic = strip_html(meta.get("LicenseShortName", {}).get("value", ""))
        if not lic.lower().startswith(FREE) or ii.get("width", 0) < 600:
            continue
        if not ii.get("url", "").lower().endswith((".jpg", ".jpeg", ".png")):
            continue
        uid = f"commons:{p['pageid']}"
        if uid in used:
            continue
        artist = strip_html(meta.get("Artist", {}).get("value", "")) or "auteur inconnu"
        # original si raisonnable (pas de génération de miniature, moins limité), sinon 1920 px standard
        url = ii["url"] if ii.get("size", 0) < 12_000_000 else ii["thumburl"]
        ok.append({"uid": uid, "url": url, "title": p["title"],
                   "credit": f"{p['title'][5:]} — {artist[:80]} ({lic}), Wikimedia Commons {ii['descriptionurl']}"})
    return ok[min(skip, len(ok) - 1)] if ok else None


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
    if r.status_code in (401, 403):
        if not getattr(search, "warned", False):
            print("  Pexels : pas de clé valide — vidéos et photos Pexels ignorées "
                  "(cartons et images Commons utilisés à la place)")
            search.warned = True
        return None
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
        for k, raw in enumerate(sc["visuals"]):
            item, _, anchor = raw.partition("@")
            item, anchor = item.strip(), anchor.strip()
            if item.lower().startswith("commons:"):
                q = item.split(":", 1)[1].strip()
                prev = old.get(item)
                if prev and not a.refresh and (ep / prev["file"]).exists():
                    out.append(dict(prev, anchor=anchor))
                    continue
                res = commons(q, used, skip=1 if a.refresh else 0)
                if not res:
                    print(f"  [{sid}] aucune image libre pour « {q} »")
                    continue
                ext = ".png" if res["url"].lower().split("?")[0].endswith(".png") else ".jpg"
                dest = broll / f"{sid}_{k}_c{res['uid'].split(':')[1]}{ext}"
                import time
                for attempt in range(6):
                    r = requests.get(res["url"], headers=UA, timeout=600)
                    if r.status_code == 200:
                        break
                    print(f"  [{sid}] Wikimedia {r.status_code}, nouvel essai…", flush=True)
                    time.sleep(int(r.headers.get("retry-after", 20 * (attempt + 1))))
                r.raise_for_status()
                dest.write_bytes(r.content)
                time.sleep(12)                      # rester sous les limites de Wikimedia
                used.add(res["uid"])
                out.append({"query": item, "file": str(dest.relative_to(ep)), "kind": "image",
                            "uid": res["uid"], "credit": res["credit"], "anchor": anchor})
                print(f"  [{sid}] {item} → {res['title']}")
                continue
            if item.lower().startswith("file:"):
                rel = item.split(":", 1)[1].strip()
                if not (ep / rel).exists():
                    print(f"  [{sid}] ATTENTION fichier absent : {rel}")
                out.append({"query": item, "file": rel, "kind": "image" if Path(rel).suffix.lower()
                            in (".png", ".jpg", ".jpeg", ".webp") else "video", "credit": "propre",
                            "anchor": anchor})
                continue
            kind, q = ("photo", item.split(":", 1)[1].strip()) if item.lower().startswith("photo:") else ("video", item)
            prev = old.get(item)
            if prev and not a.refresh and (ep / prev["file"]).exists():
                out.append(dict(prev, anchor=anchor))
                continue
            res = search(kind, q, width, used, skip=1 if a.refresh else 0)
            if not res:
                if not getattr(search, "warned", False):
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
                        "kind": "video" if kind == "video" else "image", "uid": uid, "credit": credit,
                        "anchor": anchor})
            print(f"  [{sid}] {item} → {dest.name}")
        manifest[sid] = out
        man_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"manifest : {man_path}")


if __name__ == "__main__":
    main()
