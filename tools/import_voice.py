"""Importe votre propre voix off (une prise par scène) à la place d'ElevenLabs TTS.

    python tools/import_voice.py coca-cola chemin/vers/dossier_ou_fichiers...

Chaque fichier (audio ou vidéo) doit finir par le numéro de sa scène : « 01.mp4 »,
« prise-03.m4a », « xyz-14.mp4 »… Pour chaque scène :
  1. extrait l'audio, coupe les silences de début et de fin → audio/NN.mp3
  2. transcrit avec ElevenLabs (speech-to-text, minutage mot à mot)
  3. aligne la transcription sur le texte du script : les sous-titres reprennent
     l'orthographe du script (chiffres compris), calée sur votre voix ; là où vous
     vous écartez du script, ce que vous avez dit est conservé
  4. écrit audio/NN.json (même format que voiceover.py, marqué "source": "recorded")
  5. signale les passages du script non lus et les ajouts

Reprises et ratés : listez les passages à couper dans audio/cuts.json
({"07": [[12.4, 15.1]], …}, en secondes sur la prise brute, silences de début coupés)
puis relancez avec --only 07. voiceover.py ne réécrit plus ces scènes (sauf --force).
"""

from __future__ import annotations

import argparse
import difflib
import json
import re
import sys
import unicodedata
from pathlib import Path

import requests

from common import elevenlabs_key, episode_dir, parse_script, probe_duration, run

STT = "https://api.elevenlabs.io/v1/speech-to-text"
MEDIA = {".mp4", ".mov", ".mkv", ".webm", ".m4a", ".mp3", ".wav", ".aac", ".ogg", ".flac"}

NUM = {"zéro": 0, "un": 1, "une": 1, "deux": 2, "trois": 3, "quatre": 4, "cinq": 5, "six": 6,
       "sept": 7, "huit": 8, "neuf": 9, "dix": 10, "onze": 11, "douze": 12, "treize": 13,
       "quatorze": 14, "quinze": 15, "seize": 16, "vingt": 20, "vingts": 20, "trente": 30,
       "quarante": 40, "cinquante": 50, "soixante": 60, "cent": 100, "cents": 100,
       "mille": 1000}


def norm(w: str) -> str:
    w = unicodedata.normalize("NFKD", w.lower())
    w = "".join(c for c in w if not unicodedata.combining(c))
    w = re.sub(r"[^\w%]", "", w)
    return str(NUM[w]) if w in NUM else w


def scene_files(paths: list[str]) -> dict[str, Path]:
    found: dict[str, Path] = {}
    for p in map(Path, paths):
        for f in (sorted(p.iterdir()) if p.is_dir() else [p]):
            m = re.search(r"(\d{1,2})$", f.stem)
            if f.suffix.lower() in MEDIA and m:
                found[m.group(1).zfill(2)] = f
    return found


def extract(src: Path, dst: Path) -> None:
    trim = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.15"
    trim_end = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.3"
    run(["ffmpeg", "-y", "-i", src, "-vn", "-af",
         f"highpass=f=70,{trim},areverse,{trim_end},areverse",
         "-ar", "44100", "-ac", "1", "-b:a", "192k", dst])


def apply_cuts(mp3: Path, cuts: list[list[float]]) -> None:
    """Retire des passages (reprises, ratés) : liste de [début, fin] en secondes."""
    dur = probe_duration(mp3)
    keep, t = [], 0.0
    for c0, c1 in sorted(cuts):
        if c0 > t:
            keep.append((t, c0))
        t = max(t, c1)
    if t < dur:
        keep.append((t, dur))
    parts = []
    for k, (k0, k1) in enumerate(keep):
        parts.append(f"[0:a]atrim={k0:.3f}:{k1:.3f},asetpts=PTS-STARTPTS,"
                     f"afade=t=in:d=0.015,afade=t=out:st={max(k1 - k0 - 0.015, 0):.3f}:d=0.015[p{k}]")
    fx = ";".join(parts) + ";" + "".join(f"[p{k}]" for k in range(len(keep))) + \
        f"concat=n={len(keep)}:v=0:a=1[a]"
    tmp = mp3.with_suffix(".cut.mp3")
    run(["ffmpeg", "-y", "-i", mp3, "-filter_complex", fx, "-map", "[a]",
         "-ar", "44100", "-ac", "1", "-b:a", "192k", tmp])
    tmp.replace(mp3)


def transcribe(mp3: Path) -> list[dict]:
    with mp3.open("rb") as fh:
        r = requests.post(STT, headers={"xi-api-key": elevenlabs_key()}, timeout=600,
                          data={"model_id": "scribe_v1", "language_code": "fra",
                                "timestamps_granularity": "word", "tag_audio_events": "false"},
                          files={"file": (mp3.name, fh, "audio/mpeg")})
    if r.status_code != 200:
        raise SystemExit(f"ElevenLabs STT {r.status_code} : {r.text[:300]}")
    return [w for w in r.json()["words"] if w.get("type") == "word"]


def align(script_text: str, spoken: list[dict]) -> tuple[list[dict], list[str]]:
    """Mots du script calés sur les temps des mots prononcés."""
    spoken = [w for w in spoken if norm(w["text"])]      # ponctuation isolée renvoyée par la transcription
    sw = []
    for tok in script_text.split():
        if norm(tok) or not sw:
            sw.append(tok)
        else:
            sw[-1] += "\u00a0" + tok     # « : », « ? », « » » collés au mot précédent (espace insécable)
    # guillemet ouvrant isolé : collé au mot suivant
    fixed = []
    for tok in sw:
        if fixed and fixed[-1] == "«":
            fixed[-1] = fixed[-1] + "\u00a0" + tok
        else:
            fixed.append(tok)
    sw = fixed
    a = [norm(w) for w in sw]
    b = [norm(w["text"]) for w in spoken]
    out, notes = [], []
    for op, i1, i2, j1, j2 in difflib.SequenceMatcher(None, a, b, autojunk=False).get_opcodes():
        if op == "equal":
            out += [{"text": sw[i], "start": spoken[j]["start"], "end": spoken[j]["end"]}
                    for i, j in zip(range(i1, i2), range(j1, j2))]
        elif op == "replace" and (i2 - i1) <= 8 and (j2 - j1) <= 12:
            # petite variante (nombre lu en lettres, liaison, faute de transcription) :
            # texte du script, réparti sur le temps réellement prononcé
            t0, t1 = spoken[j1]["start"], spoken[j2 - 1]["end"]
            chunk = sw[i1:i2]
            total = sum(len(w) for w in chunk) or 1
            t = t0
            for w in chunk:
                d = (t1 - t0) * len(w) / total
                out.append({"text": w, "start": t, "end": t + d})
                t += d
        else:
            if i2 > i1:
                notes.append(f"script non lu : « {' '.join(sw[i1:i2])} »")
            if j2 > j1:
                notes.append(f"ajout à l'oral : « {' '.join(w['text'] for w in spoken[j1:j2])} »")
                out += [{"text": w["text"], "start": w["start"], "end": w["end"]} for w in spoken[j1:j2]]
    return out, notes


def to_alignment(words: list[dict]) -> dict:
    chars, st, en = [], [], []
    for k, w in enumerate(words):
        n = len(w["text"]) or 1
        step = (w["end"] - w["start"]) / n
        for i, c in enumerate(w["text"]):
            chars.append(c)
            st.append(w["start"] + i * step)
            en.append(w["start"] + (i + 1) * step)
        if k + 1 < len(words):
            chars.append(" ")
            st.append(w["end"])
            en.append(words[k + 1]["start"])
    return {"characters": chars, "character_start_times_seconds": st,
            "character_end_times_seconds": en}


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episode")
    ap.add_argument("sources", nargs="*", help="fichiers ou dossiers des prises")
    ap.add_argument("--only", help="ne traiter qu'une scène, ex. 07")
    ap.add_argument("--realign", action="store_true",
                    help="recaler les sous-titres sur le script sans réimporter ni retranscrire")
    a = ap.parse_args()

    ep = episode_dir(a.episode)
    scenes = {s["id"]: s for s in parse_script(ep / "script.md")["scenes"]}
    files = scene_files(a.sources) if a.sources else {}
    if a.realign and not files:
        files = {p.stem: p for p in (ep / "audio").glob("[0-9][0-9].json")}
    missing = sorted(set(scenes) - set(files))
    extra = sorted(set(files) - set(scenes))
    if extra:
        print(f"ignoré (pas de scène correspondante) : {', '.join(extra)}")
    (ep / "audio").mkdir(exist_ok=True)

    cuts_path = ep / "audio" / "cuts.json"
    cuts = json.loads(cuts_path.read_text()) if cuts_path.exists() else {}
    report = []
    for sid in sorted(set(files) & set(scenes)):
        if a.only and sid != a.only.zfill(2):
            continue
        mp3 = ep / "audio" / f"{sid}.mp3"
        meta_path = ep / "audio" / f"{sid}.json"
        source_name = files[sid].name
        if a.realign and meta_path.exists():
            source_name = json.loads(meta_path.read_text()).get("from", source_name)
            spoken = [{"text": t, "start": s0, "end": s1}
                      for t, s0, s1 in json.loads(meta_path.read_text())["spoken_words"]]
        else:
            extract(files[sid], mp3)
            if cuts.get(sid):
                apply_cuts(mp3, cuts[sid])
            spoken = transcribe(mp3)
        words, notes = align(scenes[sid]["text"], spoken)
        (ep / "audio" / f"{sid}.json").write_text(json.dumps({
            "source": "recorded", "from": source_name, "text": scenes[sid]["text"],
            "spoken": " ".join(w["text"] for w in spoken),
            "cuts": cuts.get(sid, []),
            "spoken_words": [[w["text"], round(w["start"], 2), round(w["end"], 2)] for w in spoken],
            "alignment": to_alignment(words),
        }, ensure_ascii=False), encoding="utf-8")
        print(f"  [{sid}] {probe_duration(mp3):6.1f}s  {len(spoken)} mots  {scenes[sid]['label']}")
        for n in notes:
            print(f"        ⚠ {n}")
        report.append((sid, notes))
    if missing:
        print(f"\nscènes sans prise : {', '.join(missing)}")
    print("\nterminé — lancez ensuite fetch_broll.py puis assemble.py")


if __name__ == "__main__":
    sys.exit(main())
