"""Prépare la timeline d'un épisode pour le moteur de motion design.

    python motion/build_timeline.py zara

Écrit episodes/<slug>/motion/build/ :
  - timeline.json : scènes (début, durée), mots horodatés sur la timeline globale
                    (corrections de sous-titres appliquées), fps, résolution
  - voice.wav     : narration complète, calée image par image sur la timeline
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))

from assemble import apply_fixes, words_from_alignment  # noqa: E402
from common import episode_dir, load_config, parse_script, probe_duration, run  # noqa: E402

FPS = 25
W, H = 1920, 1080


def main() -> None:
    ep = episode_dir(sys.argv[1])
    cfg = load_config(ep)
    scenes = parse_script(ep / "script.md")["scenes"]
    out = ep / "motion" / "build"
    out.mkdir(parents=True, exist_ok=True)

    t, items, parts = 0.0, [], []
    for sc in scenes:
        sid = sc["id"]
        mp3 = ep / "audio" / f"{sid}.mp3"
        meta = json.loads((ep / "audio" / f"{sid}.json").read_text(encoding="utf-8"))
        frames = round((probe_duration(mp3) + cfg["scene_pad_s"]) * FPS)
        dur = frames / FPS
        words = meta.get("words") or words_from_alignment(meta["alignment"])
        words = apply_fixes([dict(w) for w in words], cfg.get("subtitle_fixes") or {})
        items.append({
            "id": sid, "label": sc["label"], "start": round(t, 4), "dur": round(dur, 4),
            "words": [{"w": w["text"], "s": round(w["start"] + t, 3), "e": round(w["end"] + t, 3)}
                      for w in words],
        })
        wav = out / f"voice_{sid}.wav"
        run(["ffmpeg", "-y", "-i", mp3, "-af", f"apad,atrim=0:{dur:.6f}",
             "-ar", "48000", "-ac", "2", wav])
        parts.append(wav)
        t += dur

    lst = out / "voice.txt"
    lst.write_text("".join(f"file '{Path(p).as_posix()}'\n" for p in parts), encoding="utf-8")
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", out / "voice.wav"])
    for p in parts:
        p.unlink()
    lst.unlink()

    total_frames = round(t * FPS)
    (out / "timeline.json").write_text(json.dumps({
        "fps": FPS, "width": W, "height": H, "duration": round(t, 4), "frames": total_frames,
        "title": cfg.get("title", ""), "scenes": items,
    }, ensure_ascii=False), encoding="utf-8")
    print(f"timeline : {len(items)} scènes, {t:.2f} s, {total_frames} images → {out}")


if __name__ == "__main__":
    main()
