"""Importe une vidéo ou une image générée par IA (Higgsfield…) comme plan d'un épisode.

Le plan devient une suite d'images 1920×1080 dans episodes/<slug>/motion/clips/<nom>/ (même format que les
plans Blender), lue dans une scène par M.clip(ctx, "<nom>", s.lt, {debut, vitesse, a, zoom}).

  python tools/import_clip.py <slug> <nom> <fichier.mp4|.png|.jpg|URL https> \
      [--prompt "…"] [--modele "kling-2.5"] [--debut 0.5] [--duree 4] [--fps 30]

Une image fixe donne un plan d'une seule image : l'animer dans la scène (zoom lent, M.clip(..., {zoom})).
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from common import episode_dir, load_config  # noqa: E402

IMAGES = {".png", ".jpg", ".jpeg", ".webp"}


def telecharger(url: str, dest_dir: Path, nom: str) -> Path:
    u = urllib.parse.urlparse(url)
    if u.scheme != "https":
        sys.exit("URL refusée : seulement https")
    ext = Path(u.path).suffix.lower() or ".mp4"
    dest_dir.mkdir(parents=True, exist_ok=True)
    dest = dest_dir / f"{nom}{ext}"
    req = urllib.request.Request(url, headers={"User-Agent": "faceless-import/1.0"})
    with urllib.request.urlopen(req, timeout=120) as r, open(dest, "wb") as f:
        shutil.copyfileobj(r, f)
    print("téléchargé :", dest)
    return dest


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("episode")
    ap.add_argument("nom", help="nom du plan (lettres, chiffres, _ et -)")
    ap.add_argument("source", help="fichier vidéo/image ou URL https")
    ap.add_argument("--prompt", default="", help="prompt utilisé (gardé pour le suivi)")
    ap.add_argument("--modele", default="", help="modèle Higgsfield utilisé")
    ap.add_argument("--generateur", default="higgsfield")
    ap.add_argument("--debut", type=float, default=0.0, help="couper le début de la vidéo (s)")
    ap.add_argument("--duree", type=float, help="ne garder que cette durée (s)")
    ap.add_argument("--fps", type=float, help="images/s (défaut : celui de l'épisode)")
    a = ap.parse_args()

    if not re.fullmatch(r"[A-Za-z0-9_-]+", a.nom):
        sys.exit("nom invalide : lettres, chiffres, _ et - seulement")
    ep = episode_dir(a.episode)
    cfg = load_config(ep)
    W, H = cfg["resolution"]
    fps = a.fps or cfg["fps"]

    src_dir = ep / "motion" / "clips_sources"
    if re.match(r"^https?://", a.source):
        src = telecharger(a.source, src_dir, a.nom)
    else:
        src = Path(a.source).resolve()
        if not src.exists():
            sys.exit(f"source introuvable : {src}")
        if src_dir.resolve() not in src.parents:     # garder une copie de l'original avec l'épisode
            src_dir.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, src_dir / f"{a.nom}{src.suffix.lower()}")

    out = ep / "motion" / "clips" / a.nom
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True)
    vf = f"scale={W}:{H}:force_original_aspect_ratio=increase:flags=lanczos,crop={W}:{H},setsar=1"
    image = src.suffix.lower() in IMAGES
    cmd = ["ffmpeg", "-y", "-v", "error"]
    if not image:
        if a.debut:
            cmd += ["-ss", f"{a.debut}"]
        if a.duree:
            cmd += ["-t", f"{a.duree}"]
    cmd += ["-i", str(src), "-an", "-vf", vf if image else f"fps={fps},{vf}"]
    cmd += ["-frames:v", "1"] if image else []
    cmd += ["-q:v", "2", "-start_number", "1", str(out / "%06d.jpg")]
    subprocess.run(cmd, check=True)

    frames = sorted(out.glob("[0-9]*.jpg"))
    if not frames:
        sys.exit("aucune image extraite (fichier illisible ?)")
    info = {"nom": a.nom, "fps": fps, "pas": 1, "images": len(frames), "premiere": 1, "chiffres": 6,
            "duree": round(len(frames) / fps, 3), "res": 100,
            "ia": {"generateur": a.generateur, "modele": a.modele, "prompt": a.prompt, "source": a.source}}
    (out / "info.json").write_text(json.dumps(info, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"{len(frames)} images ({info['duree']} s) → {out}")
    print(f'dans une scène : M.clip(ctx, "{a.nom}", s.lt' + (", { zoom: 1 + 0.04 * s.lt })" if image else ")"))


if __name__ == "__main__":
    main()
