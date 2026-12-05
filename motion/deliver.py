"""Livraison après le rendu : vérifie la vidéo, mixe, compresse sous la limite d'envoi, Shorts, chapitres.

    python motion/deliver.py <slug>               tout
    python motion/deliver.py <slug> --sans-shorts  vidéo longue seulement

Étapes :
  1. vérifie build/video.mp4 : nombre d'images = durée × 25 (sinon : rendu incomplet → on s'arrête)
  2. mix.py (refuse si les durées image/son diffèrent) ; si intro/intro.json existe : intro (re)rendue
     si besoin (intro.mjs --si-besoin) et placée en tête, sous-titres et chapitres décalés d'autant
  3. compression H.264 en UNE passe (intro + rendu + mix WAV) : CRF choisi selon la durée, taille PRÉDITE sur
     3 extraits de 20 s + l'intro ;
     si la prédiction dépasse la limite, débit calculé pour tomber sous 380 Mio ; taille vérifiée à la fin
  4. sous-titres.srt, chapitres.txt (minutages réels), pistes séparées voix / bruitages / musique (WAV 24 bits,
     alignées sur la vidéo finale ; avec une intro : décalées d'autant + piste « intro »)
  5. Shorts (shorts.mjs) + taille de chaque fichier
Tout est écrit dans episodes/<slug>/out/.
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

for _s in (sys.stdout, sys.stderr):   # Windows : ✓, é… affichés sans erreur même quand la sortie est redirigée
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
LIMIT = 400 * 1024 * 1024          # limite d'envoi d'un fichier dans la conversation (400 Mio)
TARGET = 380 * 1024 * 1024         # marge de sécurité


def sh(cmd: list[str]) -> str:
    r = subprocess.run(cmd, cwd=ROOT, text=True, capture_output=True)
    if r.returncode:
        sys.exit(f"✗ échec : {' '.join(cmd[:3])}…\n{r.stdout[-1500:]}{r.stderr[-1500:]}")
    return r.stdout


def probe(path: Path, entries: str, extra: list[str] | None = None) -> str:
    return sh(["ffprobe", "-v", "error", *(extra or []), "-show_entries", entries, "-of", "csv=p=0", str(path)]).strip()


def mib(n: float) -> str:
    return f"{n / 1024 / 1024:.0f} Mio"


AUDIO_K = 320                      # AAC 320 kb/s : le son n'est compressé qu'une fois, depuis le mix WAV


def sources(build: Path, intro: Path | None, fps: int) -> list[str]:
    """Entrées ffmpeg + graphe : [intro +] rendu + mix.wav → [v][a]. Une seule passe d'encodage pour tout
    (avant : rendu → collage de l'intro réencodé en CRF 12 → compression finale, soit 2 passes de trop)."""
    v, wav = build / "video.mp4", build / "mix.wav"
    norm_a = "aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo"
    if intro is None:
        return ["-i", str(v), "-i", str(wav), "-filter_complex", f"[0:v]setsar=1[v];[1:a]{norm_a}[a]"]
    return ["-i", str(intro), "-i", str(v), "-i", str(wav), "-filter_complex",
            f"[0:v]fps={fps},setsar=1[v0];[1:v]fps={fps},setsar=1[v1];[0:a]{norm_a}[a0];[2:a]{norm_a}[a1];"
            "[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]"]


def encode(src: list[str], dst: Path, vargs: list[str], audio: bool = True) -> None:
    sh(["ffmpeg", "-y", "-v", "error", *src, "-map", "[v]", *(["-map", "[a]", "-c:a", "aac", "-b:a", f"{AUDIO_K}k"] if audio else []),
        "-c:v", "libx264", "-preset", "medium", "-tune", "animation", *vargs, "-pix_fmt", "yuv420p",
        "-movflags", "+faststart", str(dst)])


def srt_shift(text: str, off: float) -> str:
    def f(m: re.Match) -> str:
        h, mi, se, ms = map(int, m.groups())
        t = round((h * 3600 + mi * 60 + se) * 1000 + ms + off * 1000)
        return f"{t // 3600000:02d}:{t // 60000 % 60:02d}:{t // 1000 % 60:02d},{t % 1000:03d}"
    return re.sub(r"(\d\d):(\d\d):(\d\d),(\d\d\d)", f, text)


def prepare_intro(slug: str, ep: Path, build: Path) -> tuple[Path | None, float]:
    """Rend l'intro si nécessaire ; elle sera placée en tête pendant la compression finale."""
    if not (ep / "intro" / "intro.json").exists():
        return None, 0.0
    r = subprocess.run(["node", "motion/intro.mjs", slug, "--si-besoin"], cwd=ROOT, text=True)
    if r.returncode:
        sys.exit("✗ rendu de l'intro impossible (voir ci-dessus)")
    intro = build / "intro.mp4"
    d = float(probe(intro, "format=duration"))
    print(f"… intro ({d:.1f} s) placée en tête")
    return intro, d


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit("usage : python motion/deliver.py <slug> [--sans-shorts]")
    slug = sys.argv[1]
    ep = ROOT / "episodes" / slug
    build, out = ep / "motion" / "build", ep / "out"
    out.mkdir(exist_ok=True)
    tl = json.loads((build / "timeline.json").read_text(encoding="utf-8"))
    ev = json.loads((build / "audio_events.json").read_text(encoding="utf-8"))
    fps, total = tl["fps"], ev["end"] + ev["tail"]

    # 1. vidéo complète ?
    video = build / "video.mp4"
    if not video.exists():
        sys.exit("✗ build/video.mp4 absent : lancer le rendu")
    n = int(probe(video, "stream=nb_read_packets", ["-count_packets", "-select_streams", "v"]))
    want = round(total * fps)
    if n != want:
        sys.exit(f"✗ rendu incomplet : {n} images au lieu de {want} — relancer le rendu")
    print(f"✓ vidéo : {n} images = {total:.2f} s × {fps}")

    # 2. mixage (voix + bruitages → mix.wav, pistes séparées) ; intro rendue si besoin
    print(sh([sys.executable, "motion/mix.py", slug]).strip())
    vdur = float(probe(video, "format=duration"))
    if abs(vdur - total) > 0.05:
        sys.exit(f"✗ la vidéo dure {vdur:.2f} s mais le son {total:.2f} s — rendu incomplet ou périmé")
    intro, intro_d = prepare_intro(slug, ep, build)
    main_d = total
    total += intro_d
    src = sources(build, intro, fps)

    # 3. compression avec taille garantie (intro + vidéo + son en une seule passe)
    crf = 18 if total <= 600 else 20 if total <= 900 else 21
    sample = build / "echantillon.mp4"
    per_s = 0.0
    for k in range(3):                                   # 3 extraits de 20 s de la vidéo (image seule)
        t = main_d * (k + 1) / 4 - 10
        sh(["ffmpeg", "-y", "-v", "error", "-ss", f"{max(0, t):.2f}", "-t", "20", "-i", str(video), "-an",
            "-c:v", "libx264", "-preset", "medium", "-tune", "animation", "-crf", str(crf), "-pix_fmt", "yuv420p", str(sample)])
        per_s += sample.stat().st_size / 20 / 3
    intro_size = 0
    if intro is not None:                                # l'intro, très dense, est mesurée à part
        sh(["ffmpeg", "-y", "-v", "error", "-i", str(intro), "-an", "-c:v", "libx264", "-preset", "medium", "-tune", "animation",
            "-crf", str(crf), "-pix_fmt", "yuv420p", str(sample)])
        intro_size = sample.stat().st_size
    sample.unlink()
    predicted = (per_s * main_d + intro_size) * 1.05 + AUDIO_K * 1000 / 8 * total
    dst = out / f"{slug}_1080p_youtube.mp4"
    if predicted <= TARGET:
        print(f"… compression CRF {crf} (taille prévue ~{mib(predicted)})")
        encode(src, dst, ["-crf", str(crf)])
    else:
        vk = int(TARGET * 8 / total / 1000 - AUDIO_K)
        print(f"… CRF {crf} donnerait ~{mib(predicted)} > 380 Mio : débit fixé à {vk} kb/s")
        encode(src, dst, ["-b:v", f"{vk}k", "-maxrate", f"{int(vk * 1.5)}k", "-bufsize", f"{vk * 2}k"])
    size = dst.stat().st_size
    if size > LIMIT:                                     # filet de sécurité (ne devrait pas arriver)
        vk = int(TARGET * 8 / total / 1000 * 0.9 - AUDIO_K)
        print(f"⚠ {mib(size)} > 400 Mio : réencodage à {vk} kb/s")
        encode(src, dst, ["-b:v", f"{vk}k", "-maxrate", f"{int(vk * 1.3)}k", "-bufsize", f"{vk * 2}k"])
        size = dst.stat().st_size
    d = float(probe(dst, "format=duration"))
    if abs(d - total) > 0.2:
        sys.exit(f"✗ durée du fichier final {d:.2f} s ≠ {total:.2f} s")
    print(f"✓ {dst.relative_to(ROOT)} : {mib(size)} (limite 400 Mio), {d:.1f} s")

    # 4. sous-titres, chapitres, audio
    srt = (build / "sous-titres.srt").read_text(encoding="utf-8")
    (out / "sous-titres.srt").write_text(srt_shift(srt, intro_d) if intro_d else srt, encoding="utf-8")
    lines = ["00:00 Introduction"] if intro_d else []
    for i, s in enumerate(tl["scenes"]):
        t = 0 if i == 0 and not intro_d else int(s["start"] + intro_d)
        lines.append(f"{t // 60:02d}:{t % 60:02d} {s['label']}")
    (out / "chapitres.txt").write_text("\n".join(lines) + "\n", encoding="utf-8")
    # pistes séparées (voix, bruitages, musique) en WAV 24 bits, alignées sur la vidéo finale
    ms = round(intro_d * 1000)
    for st in sorted(build.glob("piste_*.wav")):
        sh(["ffmpeg", "-y", "-v", "error", "-i", str(st), *(["-af", f"adelay={ms}:all=1"] if ms else []),
            "-c:a", "pcm_s24le", str(out / f"{slug}_{st.stem}.wav")])
        print(f"✓ {slug}_{st.stem}.wav")
    if intro_d:                                          # son de l'intro (musique + bruitages), puis silence
        sh(["ffmpeg", "-y", "-v", "error", "-i", str(build / "intro.mp4"), "-vn", "-af", f"apad=whole_dur={total:.3f}",
            "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", str(out / f"{slug}_piste_intro.wav")])
        print(f"✓ {slug}_piste_intro.wav")
    print("✓ sous-titres.srt, chapitres.txt\n" + "\n".join("   " + l for l in lines))

    # 5. Shorts
    if "--sans-shorts" not in sys.argv:
        print("… Shorts")
        sh(["node", "motion/shorts.mjs", slug])
        for f in sorted((out / "shorts").glob("*.mp4")):
            sz = f.stat().st_size
            print(f"{'✓' if sz <= LIMIT else '✗'} {f.relative_to(ROOT)} : {mib(sz)}, {float(probe(f, 'format=duration')):.1f} s")


if __name__ == "__main__":
    main()
