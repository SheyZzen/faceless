"""Images de l'intro : œuvres et objets de musées du domaine public (licence vérifiée, crédits enregistrés).

Sources (aucune clé nécessaire) : Metropolitan Museum (Open Access, CC0), Art Institute of Chicago (CC0),
Wikimedia Commons (seulement « Public domain » ou CC0).

    python tools/intro_images.py chercher <slug> "gold coin" [--source met|aic|wiki|tout] [--max 8]
        → episodes/<slug>/intro/candidats/01.jpg… + planche.jpg (toutes les vignettes numérotées) + candidats.json
    python tools/intro_images.py garder <slug> <numéro> <nom>
        → episodes/<slug>/intro/images/<nom>.jpg + ligne dans intro/credits.json
    python tools/intro_images.py garder <slug> 1,3,4,7 <nom>      plusieurs d'un coup → <nom>-1, <nom>-3…
    python tools/intro_images.py restaurer <slug>      retélécharge les images de credits.json (autre PC, session neuve)
    python tools/intro_images.py credits <slug>        lignes de crédits pour la description YouTube

Les images (lourdes) restent hors git ; credits.json (versionné) suffit pour les retrouver.
"""

from __future__ import annotations

import io
import json
import re
import shutil
import sys
import time
from pathlib import Path

import requests
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
UA = {"User-Agent": "faceless-studio/1.0 (outil local de montage video)"}
MAX_W = 2600                      # assez pour zoomer ×1,35 en 1080p
Image.MAX_IMAGE_PIXELS = 300_000_000

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")


def get(url: str, **kw) -> requests.Response:
    for attempt in range(4):                                 # 429 (trop de requêtes) : on patiente puis on réessaie
        r = requests.get(url, headers=UA, timeout=60, **kw)
        if r.status_code != 429 or attempt == 3:
            break
        time.sleep(min(30, int(r.headers.get("Retry-After", 0) or 0) or 5 * (attempt + 1)))
    r.raise_for_status()
    return r


def strip_html(s: str) -> str:
    s = re.sub(r"<[^>]+>", "", s or "")
    s = re.sub(r"(date|title)?\s*QS:.*$", "", s, flags=re.S)       # balises Wikidata des fiches Commons
    return re.sub(r"\s+", " ", s).strip(" ,;")


# ---------- sources ----------------------------------------------------------

def search_met(q: str, n: int) -> list[dict]:
    ids = get("https://collectionapi.metmuseum.org/public/collection/v1.1/search",
              params={"q": q, "hasImages": "true", "isPublicDomain": "true", "limit": n * 3}).json().get("objectIDs") or []
    res = []
    for i in ids:
        if len(res) >= n:
            break
        try:
            o = get(f"https://collectionapi.metmuseum.org/public/collection/v1/objects/{i}").json()
        except requests.RequestException:
            continue
        if not o.get("isPublicDomain") or not o.get("primaryImage"):
            continue
        res.append({"source": "Metropolitan Museum of Art", "licence": "CC0 (Open Access)",
                    "titre": o.get("title", ""), "auteur": o.get("artistDisplayName", ""), "date": o.get("objectDate", ""),
                    "page": o.get("objectURL", ""), "image": o["primaryImage"]})
    return res


def search_aic(q: str, n: int) -> list[dict]:
    d = get("https://api.artic.edu/api/v1/artworks/search",
            params={"q": q, "limit": n * 2, "fields": "id,title,is_public_domain,image_id,artist_title,date_display",
                    "query[term][is_public_domain]": "true"}).json()
    res = []
    for o in d.get("data", []):
        if len(res) >= n:
            break
        if not o.get("is_public_domain") or not o.get("image_id"):
            continue
        res.append({"source": "Art Institute of Chicago", "licence": "CC0", "titre": o.get("title", ""),
                    "auteur": o.get("artist_title") or "", "date": o.get("date_display", ""),
                    "page": f"https://www.artic.edu/artworks/{o['id']}",
                    "image": f"https://www.artic.edu/iiif/2/{o['image_id']}/full/1686,/0/default.jpg"})
    return res


def search_wiki(q: str, n: int) -> list[dict]:
    d = get("https://commons.wikimedia.org/w/api.php", params={
        "action": "query", "format": "json", "generator": "search", "gsrsearch": f"{q} filetype:bitmap",
        "gsrnamespace": 6, "gsrlimit": n * 3, "prop": "imageinfo", "iiprop": "url|extmetadata|size", "iiurlwidth": 1920}).json()
    pages = sorted((d.get("query") or {}).get("pages", {}).values(), key=lambda p: p.get("index", 0))
    res = []
    for p in pages:
        if len(res) >= n:
            break
        ii = (p.get("imageinfo") or [{}])[0]
        meta = ii.get("extmetadata") or {}
        lic = (meta.get("LicenseShortName") or {}).get("value", "")
        if not re.match(r"(public domain|pd\b|pd-|cc0)", lic, re.I):
            continue                                         # seulement domaine public / CC0
        if ii.get("width", 0) < 1200:
            continue
        if not ii.get("thumburl"):
            continue                                         # tailles standard seulement (sinon Wikimedia refuse : 429)
        res.append({"source": "Wikimedia Commons", "licence": lic, "titre": strip_html((meta.get("ObjectName") or {}).get("value", ""))
                    or p["title"].removeprefix("File:").rsplit(".", 1)[0], "auteur": strip_html((meta.get("Artist") or {}).get("value", ""))[:120],
                    "date": strip_html((meta.get("DateTimeOriginal") or {}).get("value", ""))[:40],
                    "page": ii.get("descriptionurl", ""), "image": ii.get("thumburl") or ii.get("url")})
    return res


SOURCES = {"met": search_met, "aic": search_aic, "wiki": search_wiki}


def download(url: str, dst: Path) -> tuple[int, int]:
    im = Image.open(io.BytesIO(get(url).content))
    im = im.convert("RGB")
    if im.width > MAX_W:
        im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "JPEG", quality=90)
    return im.size


# ---------- commandes --------------------------------------------------------

def cmd_chercher(slug: str, q: str, source: str, n: int) -> None:
    d = ROOT / "episodes" / slug / "intro" / "candidats"
    if d.exists():
        shutil.rmtree(d)
    d.mkdir(parents=True)
    found = []
    for name in (SOURCES if source == "tout" else [source]):
        try:
            found += SOURCES[name](q, n)
        except requests.RequestException as e:
            print(f"⚠ {name} : {e}")
    items = []
    for c in found:
        k = len(items) + 1
        f = d / f"{k:02d}.jpg"
        try:
            c["taille"] = download(c["image"], f)
        except Exception as e:                               # image illisible ou indisponible
            print(f"⚠ {c['titre'][:50]} : {e}")
            continue
        c["fichier"] = f.name
        items.append(c)
        print(f"{k:02d}  {c['titre'][:60]} — {c['auteur'][:30]} {c['date'][:20]}  [{c['source']}, {c['licence']}] {c['taille'][0]}×{c['taille'][1]}")
    (d / "candidats.json").write_text(json.dumps(items, ensure_ascii=False, indent=1), encoding="utf-8")
    if not items:
        sys.exit("aucune image du domaine public trouvée : essayez d'autres mots (en anglais)")
    # planche de contrôle : vignettes numérotées
    cols, w, h = 4, 420, 300
    rows = (len(items) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * w, rows * h), "#111")
    dr = ImageDraw.Draw(sheet)
    for i, c in enumerate(items):
        im = Image.open(d / c["fichier"])
        im.thumbnail((w - 10, h - 30))
        x, y = (i % cols) * w, (i // cols) * h
        sheet.paste(im, (x + (w - im.width) // 2, y + 26))
        dr.rectangle([x, y, x + 40, y + 22], fill="#e8382b")
        dr.text((x + 8, y + 5), f"{i + 1:02d}", fill="white")
    sheet.save(d / "planche.jpg", quality=85)
    print(f"→ {len(items)} candidats, planche : {(d / 'planche.jpg').relative_to(ROOT)}")


def cmd_garder(slug: str, num: str, nom: str) -> None:
    if "," in num:
        for n in num.split(","):
            cmd_garder(slug, n, f"{nom}-{int(n)}")
        return
    base = ROOT / "episodes" / slug / "intro"
    items = json.loads((base / "candidats" / "candidats.json").read_text(encoding="utf-8"))
    c = next((x for x in items if x["fichier"] == f"{int(num):02d}.jpg"), None)
    if not c:
        sys.exit(f"candidat {num} introuvable")
    nom = re.sub(r"[^a-z0-9-]+", "-", nom.lower()).strip("-")
    (base / "images").mkdir(parents=True, exist_ok=True)
    shutil.copy(base / "candidats" / c["fichier"], base / "images" / f"{nom}.jpg")
    cred_path = base / "credits.json"
    cred = json.loads(cred_path.read_text(encoding="utf-8")) if cred_path.exists() else {}
    cred[nom] = {k: c[k] for k in ("titre", "auteur", "date", "source", "licence", "page", "image")}
    cred_path.write_text(json.dumps(cred, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"✓ images/{nom}.jpg — {c['titre'][:60]} ({c['source']}, {c['licence']})")


def cmd_restaurer(slug: str) -> None:
    base = ROOT / "episodes" / slug / "intro"
    cred = json.loads((base / "credits.json").read_text(encoding="utf-8"))
    for nom, c in cred.items():
        f = base / "images" / f"{nom}.jpg"
        if f.exists():
            continue
        download(c["image"], f)
        print(f"✓ images/{nom}.jpg")
    print("✓ images de l'intro présentes")


def cmd_credits(slug: str) -> None:
    cred = json.loads((ROOT / "episodes" / slug / "intro" / "credits.json").read_text(encoding="utf-8"))
    print("Images de l'introduction (domaine public) :")
    seen = set()
    for c in cred.values():
        line = " — ".join(x for x in (c["titre"], c["auteur"], c["date"]) if x) + f" ({c['source']}, {c['licence']})"
        if line not in seen:
            seen.add(line)
            print(f"- {line}")


def main() -> None:
    a = sys.argv[1:]
    opt = lambda k, d: a[a.index(k) + 1] if k in a else d
    if len(a) >= 3 and a[0] == "chercher":
        cmd_chercher(a[1], a[2], opt("--source", "tout"), int(opt("--max", 8)))
    elif len(a) == 4 and a[0] == "garder":
        cmd_garder(a[1], a[2], a[3])
    elif len(a) == 2 and a[0] == "restaurer":
        cmd_restaurer(a[1])
    elif len(a) == 2 and a[0] == "credits":
        cmd_credits(a[1])
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main()
