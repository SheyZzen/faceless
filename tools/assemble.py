"""Monte la vidéo : visuels calés sur la voix off, sous-titres, musique, loudness YouTube.

    python tools/assemble.py zara             # → out/final.mp4
    python tools/assemble.py zara --draft     # rendu rapide pour vérifier le rythme

Chaque scène dure exactement sa voix off (+ une respiration) ; ses visuels se partagent
ce temps à parts égales, sauf ceux ancrés sur une phrase (« … @ mots du texte ») qui
apparaissent quand ces mots sont prononcés. Une scène sans visuel affiche un carton.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path

from common import episode_dir, load_config, parse_script, probe_duration, run

PUNCT = set(".,!?;:…")


# ---------- visuels ---------------------------------------------------------

def vid_args(cfg: dict, draft: bool) -> list:
    return ["-c:v", "libx264", "-preset", "ultrafast" if draft else "medium",
            "-crf", "28" if draft else "19", "-pix_fmt", "yuv420p", "-r", cfg["fps"], "-an"]


def clip_video(src: Path, frames: int, cfg: dict, out: Path, draft: bool) -> None:
    W, H = cfg["resolution"]
    vf = (f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},"
          f"fps={cfg['fps']},setsar=1,format=yuv420p")
    run(["ffmpeg", "-y", "-stream_loop", "-1", "-i", src, "-frames:v", frames, "-vf", vf,
         *vid_args(cfg, draft), out])


def image_ratio(src: Path) -> float:
    import subprocess
    o = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                        "stream=width,height", "-of", "csv=p=0", str(src)],
                       capture_output=True, text=True).stdout.strip().split(",")
    try:
        return int(o[0]) / int(o[1])
    except (ValueError, IndexError, ZeroDivisionError):
        return 16 / 9


def clip_image(src: Path, frames: int, cfg: dict, out: Path, draft: bool, idx: int) -> None:
    W, H = cfg["resolution"]
    # Ken Burns : zoom lent, alterné avant/arrière d'un plan à l'autre
    zmax = 1.06 if image_ratio(src) < 1.5 else 1.12
    z = (f"min(1+{zmax - 1:.2f}*on/{{n}},{zmax})" if idx % 2 == 0
         else f"max({zmax}-{zmax - 1:.2f}*on/{{n}},1)").format(n=max(frames, 1))
    kb = (f"zoompan=z='{z}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={frames}:s={W}x{H}:fps={cfg['fps']},"
          f"setsar=1,format=yuv420p")
    if image_ratio(src) < 1.5:
        # portrait, carré, document : image entière sur fond flouté (rien n'est coupé)
        fx = (f"[0:v]split[a][b];[a]scale={W * 2}:{H * 2}:force_original_aspect_ratio=increase,"
              f"crop={W * 2}:{H * 2},boxblur=40:4,eq=brightness=-0.3[bg];"
              f"[b]scale={W * 2 * 0.9:.0f}:{H * 2 * 0.9:.0f}:force_original_aspect_ratio=decrease[fg];"
              f"[bg][fg]overlay=(W-w)/2:(H-h)/2,{kb}[v]")
        run(["ffmpeg", "-y", "-i", src, "-frames:v", frames, "-filter_complex", fx, "-map", "[v]",
             *vid_args(cfg, draft), out])
        return
    vf = (f"scale={W * 2}:{H * 2}:force_original_aspect_ratio=increase,crop={W * 2}:{H * 2},{kb}")
    run(["ffmpeg", "-y", "-i", src, "-frames:v", frames, "-vf", vf, *vid_args(cfg, draft), out])


def clip_card(label: str, frames: int, cfg: dict, out: Path, draft: bool, tmp: Path) -> None:
    W, H = cfg["resolution"]
    txt = tmp / (out.stem + ".txt")
    txt.write_text(label or " ", encoding="utf-8")
    font = "/usr/share/fonts/opentype/inter/Inter-Bold.otf"
    vf = (f"drawtext=fontfile={font}:textfile={txt}:fontcolor=white:fontsize={H // 14}:"
          f"x=(w-text_w)/2:y=(h-text_h)/2")
    run(["ffmpeg", "-y", "-f", "lavfi", "-i", f"color=c={cfg['card_color']}:s={W}x{H}:r={cfg['fps']}",
         "-frames:v", frames, "-vf", vf, *vid_args(cfg, draft), out])


# ---------- sous-titres -----------------------------------------------------

def words_from_alignment(al: dict) -> list[dict]:
    chars = al["characters"]
    st = al["character_start_times_seconds"]
    en = al["character_end_times_seconds"]
    words, cur, t0, t1 = [], "", None, None
    for c, a, b in zip(chars, st, en):
        if c.isspace() and c != "\u00a0":         # l'espace insécable garde « Rappel : » ensemble
            if cur:
                words.append({"text": cur, "start": t0, "end": t1})
            cur, t0 = "", None
            continue
        if t0 is None:
            t0 = a
        cur += c
        t1 = b
    if cur:
        words.append({"text": cur, "start": t0, "end": t1})
    return words


def chunk(words: list[dict], max_words: int) -> list[list[dict]]:
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(w)
        nxt = words[i + 1] if i + 1 < len(words) else None
        gap = nxt["start"] - w["end"] if nxt else 0
        tiny = len(cur) == 1 and len(w["text"]) <= 3 and w["text"][-1] not in PUNCT
        if nxt is None or w["text"][-1] in PUNCT or (gap > 0.35 and not tiny) or len(cur) >= max_words:
            out.append(cur)
            cur = []
    return out


def _n(w: str) -> str:
    import re
    import unicodedata
    w = unicodedata.normalize("NFKD", w.lower())
    return re.sub(r"[^\w%]", "", "".join(c for c in w if not unicodedata.combining(c)))


def find_phrase(words: list[dict], phrase: str) -> float | None:
    target = [x for x in map(_n, phrase.split()) if x]
    kept = [w for w in words if _n(w["text"])]
    seq = [_n(w["text"]) for w in kept]
    for i in range(len(seq) - len(target) + 1):
        if seq[i:i + len(target)] == target:
            return kept[i]["start"]
    return None


def plan_split(vis: list[dict], frames: int, fps: int, words: list[dict], sid: str) -> list[int]:
    """Durée (en images) de chaque visuel : ancres respectées, le reste réparti à parts égales."""
    n = max(len(vis), 1)
    starts: list[float | None] = [None] * n
    starts[0] = 0.0
    for k, v in enumerate(vis):
        if k and v.get("anchor"):
            t = find_phrase(words, v["anchor"])
            if t is None:
                print(f"  [{sid}] ancre introuvable dans la voix : « {v['anchor']} »")
            else:
                starts[k] = max(t - 0.15, 0.0)
    end = frames / fps
    known = [k for k in range(n) if starts[k] is not None] + [n]
    times = list(starts) + [end]
    for a, b in zip(known, known[1:]):
        for k in range(a + 1, b):
            times[k] = times[a] + (times[b] - times[a]) * (k - a) / (b - a)
    # ordre croissant et au moins 1 s par plan
    for k in range(1, n):
        times[k] = max(times[k], times[k - 1] + 1.0)
    cuts = [round(min(t, end) * fps) for t in times]
    split = [max(cuts[k + 1] - cuts[k], 1) for k in range(n)]
    split[-1] += frames - sum(split)
    return split


def ts(t: float) -> str:
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3_600_000)
    m, ms = divmod(ms, 60_000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


# ---------- principal -------------------------------------------------------

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episode")
    ap.add_argument("--draft", action="store_true")
    ap.add_argument("-o", "--output")
    a = ap.parse_args()

    ep = episode_dir(a.episode)
    cfg = load_config(ep)
    fps = cfg["fps"]
    scenes = parse_script(ep / "script.md")["scenes"]
    man_path = ep / "broll/manifest.json"
    manifest = json.loads(man_path.read_text()) if man_path.exists() else {}
    work = ep / "out/work"
    work.mkdir(parents=True, exist_ok=True)

    clips, voice_parts, cues, credits = [], [], [], []
    t_out = 0.0
    for sc in scenes:
        sid = sc["id"]
        mp3 = ep / "audio" / f"{sid}.mp3"
        meta = ep / "audio" / f"{sid}.json"
        if not mp3.exists():
            raise SystemExit(f"voix off manquante pour la scène {sid} — lancez voiceover.py")
        frames = round((probe_duration(mp3) + cfg["scene_pad_s"]) * fps)
        dur = frames / fps

        # voix : complétée par du silence jusqu'à la durée exacte de la scène
        wav = work / f"voice_{sid}.wav"
        run(["ffmpeg", "-y", "-i", mp3, "-af", f"apad,atrim=0:{dur:.6f},afade=t=in:d=0.02",
             "-ar", "48000", "-ac", "2", wav])
        voice_parts.append(wav)

        vis = [v for v in manifest.get(sid, []) if (ep / v["file"]).exists()]
        n = max(len(vis), 1)
        words = []
        if meta.exists():
            al = json.loads(meta.read_text()).get("alignment")
            words = words_from_alignment(al) if al else []
        split = plan_split(vis, frames, fps, words, sid)
        print(f"  [{sid}] {dur:5.1f}s  {len(vis)} visuel(s)  {sc['label']}")
        for k in range(n):
            out = work / f"clip_{sid}_{k}.mp4"
            if not vis:
                clip_card(sc["label"], split[k], cfg, out, a.draft, work)
            elif vis[k]["kind"] == "image":
                clip_image(ep / vis[k]["file"], split[k], cfg, out, a.draft, k)
            else:
                clip_video(ep / vis[k]["file"], split[k], cfg, out, a.draft)
            clips.append(out)
        credits += [v["credit"] for v in vis if v.get("credit") and v["credit"] != "propre"]

        if cfg["subtitles"] and meta.exists():
            al = json.loads(meta.read_text()).get("alignment")
            if al:
                for c in chunk(words_from_alignment(al), cfg["subtitle_words"]):
                    text = " ".join(w["text"] for w in c).rstrip(",;:")
                    cues.append((t_out + c[0]["start"], t_out + c[-1]["end"], text))
        t_out += dur

    # concat vidéo (sans réencodage) et voix
    vlist = work / "video.txt"
    vlist.write_text("".join(f"file '{p}'\n" for p in clips))
    video = work / "video.mp4"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", vlist, "-c", "copy", video])
    alist = work / "voice.txt"
    alist.write_text("".join(f"file '{p}'\n" for p in voice_parts))
    voice = work / "voice.wav"
    run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", alist, "-c", "copy", voice])

    # sous-titres
    srt = ep / "out/subtitles.srt"
    srt.write_text("\n".join(f"{i}\n{ts(s)} --> {ts(max(e, s + 0.3))}\n{t}\n"
                             for i, (s, e, t) in enumerate(cues, 1)), encoding="utf-8")

    # composition finale
    out = Path(a.output) if a.output else ep / ("out/draft.mp4" if a.draft else "out/final.mp4")
    inputs = ["-i", video, "-i", voice]
    music = cfg.get("music")
    fx = []
    if music and (ep / music).exists():
        inputs += ["-stream_loop", "-1", "-i", ep / music]
        fade = max(t_out - 3, 0)
        fx.append(f"[2:a]aresample=48000,volume={cfg['music_volume']},"
                  f"afade=t=out:st={fade:.2f}:d=3,atrim=0:{t_out:.3f}[m]")
        fx.append("[1:a]asplit=2[v1][v2]")
        fx.append("[m][v1]sidechaincompress=threshold=0.03:ratio=6:attack=30:release=500[md]")
        fx.append("[v2][md]amix=inputs=2:duration=first:normalize=0[mix]")
        alabel = "[mix]"
    else:
        alabel = "[1:a]"
    fx.append(f"{alabel}loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    if cues:
        style = (f"FontName={cfg['subtitle_font']},FontSize=17,Bold=1,PrimaryColour=&H00FFFFFF,"
                 "OutlineColour=&H00000000,BorderStyle=1,Outline=2,Shadow=1,Alignment=2,MarginV=28")
        p = str(srt).replace(":", r"\:").replace("'", r"\'")
        fx.append(f"[0:v]subtitles='{p}':force_style='{style}'[v]")
        vmap = "[v]"
        vcodec = ["-c:v", "libx264", "-preset", "ultrafast" if a.draft else "medium",
                  "-crf", "28" if a.draft else "19", "-pix_fmt", "yuv420p"]
    else:
        vmap, vcodec = "0:v", ["-c:v", "copy"]
    run(["ffmpeg", "-y", *inputs, "-filter_complex", ";".join(fx), "-map", vmap, "-map", "[a]",
         *vcodec, "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart",
         "-t", f"{t_out:.3f}", out])

    (ep / "out/credits.txt").write_text(
        "Images et vidéos :\n" + "\n".join(f"- {c}" for c in dict.fromkeys(credits)) + "\n",
        encoding="utf-8")
    m, s = divmod(int(round(t_out)), 60)
    print(f"\nterminé : {out}  ({m} min {s:02d} s, {len(cues)} sous-titres)")


if __name__ == "__main__":
    main()
