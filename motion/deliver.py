"""Livraison après le rendu : vérifie la vidéo, mixe, compresse sous la limite d'envoi, Shorts, chapitres.

    python motion/deliver.py <slug>               tout
    python motion/deliver.py <slug> --sans-shorts  vidéo longue seulement

Étapes :
  1. vérifie build/video.mp4 : nombre d'images = durée × 25 (sinon : rendu incomplet → on s'arrête)
  2. mix.py --mux (refuse si les durées image/son diffèrent) ; si intro/intro.json existe : intro (re)rendue
     si besoin (intro.mjs --si-besoin) et placée en tête, sous-titres et chapitres décalés d'autant
  3. compression H.264 : qualité CRF choisie selon la durée, PRÉDITE sur 3 extraits de 20 s ;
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


def encode(src: Path, dst: Path, vargs: list[str], extra: list[str] | None = None) -> None:
    sh(["ffmpeg", "-y", "-v", "error", *(extra or []), "-i", str(src), "-c:v", "libx264", "-preset", "medium",
        "-tune", "animation", *vargs, "-pix_fmt", "yuv420p", "-c:a", "copy", "-movflags", "+faststart", str(dst)])


def srt_shift(text: str, off: float) -> str:
    def f(m: re.Match) -> str:
        h, mi, se, ms = map(int, m.groups())
        t = round((h * 3600 + mi * 60 + se) * 1000 + ms + off * 1000)
        return f"{t // 3600000:02d}:{t // 60000 % 60:02d}:{t // 1000 % 60:02d},{t % 1000:03d}"
    return re.sub(r"(\d\d):(\d\d):(\d\d),(\d\d\d)", f, text)


def add_intro(slug: str, ep: Path, build: Path, final: Path, fps: int) -> tuple[Path, float]:
    """Rend l'intro si nécessaire et la place devant la vidéo (même cadence, raccord image et son)."""
    if not (ep / "intro" / "intro.json").exists():
        return final, 0.0
    r = subprocess.run(["node", "motion/intro.mjs", slug, "--si-besoin"], cwd=ROOT, text=True)
    if r.returncode:
        sys.exit("✗ rendu de l'intro impossible (voir ci-dessus)")
    intro = build / "intro.mp4"
    d = float(probe(intro, "format=duration"))
    both = build / f"{slug}_avec_intro.mp4"
    print(f"… intro ({d:.1f} s) placée en tête")
    sh(["ffmpeg", "-y", "-v", "error", "-i", str(intro), "-i", str(final), "-filter_complex",
        f"[0:v]fps={fps},setsar=1[v0];[1:v]fps={fps},setsar=1[v1];"
        "[0:a]aresample=48000,aformat=channel_layouts=stereo[a0];[1:a]aresample=48000,aformat=channel_layouts=stereo[a1];"
        "[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]",
        "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "fast", "-crf", "12", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", str(both)])
    return both, d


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

    # 2. mixage + assemblage
    print(sh([sys.executable, "motion/mix.py", slug, "--mux"]).strip())
    final, intro_d = add_intro(slug, ep, build, build / f"{slug}_final.mp4", fps)
    total += intro_d

    # 3. compression avec taille garantie
    crf = 18 if total <= 600 else 20 if total <= 900 else 21
    sample = build / "echantillon.mp4"
    per_s = 0.0
    for k in range(3):                                   # 3 extraits de 20 s répartis dans la vidéo
        t = total * (k + 1) / 4 - 10
        encode(final, sample, ["-crf", str(crf), "-t", "20"], ["-ss", f"{max(0, t):.2f}"])
        per_s += sample.stat().st_size / 20 / 3
    sample.unlink()
    predicted = per_s * total * 1.05
    dst = out / f"{slug}_1080p_youtube.mp4"
    if predicted <= TARGET:
        print(f"… compression CRF {crf} (taille prévue ~{mib(predicted)})")
        encode(final, dst, ["-crf", str(crf)])
    else:
        audio_kbps = int(probe(final, "stream=bit_rate", ["-select_streams", "a"]) or 320000) / 1000
        vk = int(TARGET * 8 / total / 1000 - audio_kbps)
        print(f"… CRF {crf} donnerait ~{mib(predicted)} > 380 Mio : débit fixé à {vk} kb/s")
        encode(final, dst, ["-b:v", f"{vk}k", "-maxrate", f"{int(vk * 1.5)}k", "-bufsize", f"{vk * 2}k"])
    size = dst.stat().st_size
    if size > LIMIT:                                     # filet de sécurité (ne devrait pas arriver)
        vk = int(TARGET * 8 / total / 1000 * 0.9 - 320)
        print(f"⚠ {mib(size)} > 400 Mio : réencodage à {vk} kb/s")
        encode(final, dst, ["-b:v", f"{vk}k", "-maxrate", f"{int(vk * 1.3)}k", "-bufsize", f"{vk * 2}k"])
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
