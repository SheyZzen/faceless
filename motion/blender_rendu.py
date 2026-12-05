"""Rend un plan 3D réaliste (script de scène Blender) en images JPG, utilisables par le moteur (M.clip).

  python motion/blender_rendu.py episodes/<slug>/motion/3d/<nom>.py            # plan complet → motion/clips/<nom>/
  python motion/blender_rendu.py <scene.py> --stills 1,5.5,9 --res 50           # images fixes de contrôle (rapide)
  python motion/blender_rendu.py <scene.py> --apercu --res 50 --echantillons 24 # petite vidéo d'aperçu (mp4)
Options : --frames 1-120 (partie), --echantillons N (qualité Cycles, défaut du script), --res % (100 = 1080p).
Le rendu reprend là où il s'est arrêté (images déjà faites conservées) ; --refaire pour tout recommencer.
Blender : variable BLENDER, sinon PATH, sinon emplacements d'installation habituels (Windows, Linux, Mac).
"""
import argparse
import glob
import json
import os
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
LIB = ROOT / "motion" / "blender"


def find_blender() -> str:
    c = os.environ.get("BLENDER")
    if c and Path(c).exists():
        return c
    for name in ("blender", "blender.exe"):
        w = shutil.which(name)
        if w:
            return w
    pats = [r"C:\Program Files\Blender Foundation\Blender*\blender.exe",
            os.path.expandvars(r"%LOCALAPPDATA%\Programs\Blender Foundation\Blender*\blender.exe"),
            "/opt/blender/*/blender", "/usr/local/blender*/blender", "/Applications/Blender.app/Contents/MacOS/Blender"]
    for p in pats:
        hits = sorted(glob.glob(p))
        if hits:
            return hits[-1]
    sys.exit("Blender introuvable. Windows : winget install BlenderFoundation.Blender (ou relancer Installer.cmd).")


def out_dir(scene: Path, apercu: bool) -> Path:
    parts = scene.resolve().parts
    if "episodes" in parts and not apercu:
        i = parts.index("episodes")
        return ROOT / "episodes" / parts[i + 1] / "motion" / "clips" / scene.stem
    return ROOT / "motion" / "build" / "apercu" / scene.stem


def main():
    if sys.argv[1:] == ["--ou"]:                          # Studio : où est Blender ?
        print(find_blender())
        return
    ap = argparse.ArgumentParser()
    ap.add_argument("scene")
    ap.add_argument("--stills")
    ap.add_argument("--res", type=int, default=100)
    ap.add_argument("--echantillons", type=int)
    ap.add_argument("--frames")
    ap.add_argument("--apercu", action="store_true")
    ap.add_argument("--pas", type=int, help="aperçu rapide : une image sur N")
    ap.add_argument("--refaire", action="store_true")
    a = ap.parse_args()
    scene = Path(a.scene)
    if not scene.exists():
        sys.exit(f"script introuvable : {scene}")
    out = out_dir(scene, a.apercu)
    if a.stills:
        out = out / "stills"
    if a.refaire and out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True, exist_ok=True)
    extra = ["--out", str(out), "--res", str(a.res)]
    if a.stills:
        extra += ["--stills", a.stills]
    if a.echantillons:
        extra += ["--echantillons", str(a.echantillons)]
    if a.frames:
        extra += ["--frames", a.frames]
    if a.pas:
        extra += ["--pas", str(a.pas)]
    cmd = [find_blender(), "-b", "--factory-startup", "--python-exit-code", "1",
           "--python-expr", f"import sys; sys.path.insert(0, {str(LIB)!r}); sys.path.insert(0, {str(scene.resolve().parent)!r})",
           "--python", str(scene), "--"] + extra
    print("Blender :", cmd[0], flush=True)
    r = subprocess.run(cmd)
    if r.returncode:
        sys.exit(f"échec du rendu Blender (code {r.returncode})")
    if a.stills:
        print("images fixes :", out)
        return
    frames = sorted(p for p in out.glob("[0-9]*.jpg") if p.stat().st_size > 0)
    if not frames:
        sys.exit("aucune image rendue")
    meta = json.loads((out / "_scene.json").read_text(encoding="utf-8")) if (out / "_scene.json").exists() else {}
    pas = a.pas or 1
    fps = meta.get("fps", 30)
    info = {"nom": scene.stem, "fps": fps / pas, "pas": pas, "images": len(frames), "premiere": int(frames[0].stem),
            "chiffres": len(frames[0].stem), "duree": round(len(frames) * pas / fps, 3),
            "attendues": -(-meta["images"] // pas) if meta.get("images") else None, "res": a.res}
    (out / "info.json").write_text(json.dumps(info, indent=1), encoding="utf-8")
    manque = (info["attendues"] or len(frames)) - len(frames)
    print(f"{len(frames)} images → {out}" + (f" (il en manque {manque} : relancer pour reprendre)" if manque > 0 else ""))
    if a.apercu or "episodes" not in scene.resolve().parts:
        mp4 = out.parent / f"{scene.stem}.mp4"
        lst = out / "_liste.txt"
        dt = 1 / info["fps"]
        lst.write_text("".join(f"file '{p.name}'\nduration {dt:.5f}\n" for p in frames), encoding="utf-8")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-i", str(lst), "-r", str(fps), "-c:v", "libx264",
                        "-crf", "18", "-pix_fmt", "yuv420p", str(mp4)], check=True)
        print("aperçu :", mp4)


if __name__ == "__main__":
    main()
