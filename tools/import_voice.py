"""Importe VOTRE voix enregistrée : nettoyage + transcription mot à mot (sous-titres).

Déposez un fichier par scène dans episodes/<slug>/recordings/, nommé par son numéro :
    recordings/01.wav   recordings/02.m4a   …   (wav, m4a, mp3, flac, ogg, webm acceptés)
ou un seul fichier pour tout l'épisode : recordings/full.wav (il sera mis en scène 01
si le script n'a qu'une scène ; sinon, découpez-le par scène).

    python tools/import_voice.py zara                 # toutes les scènes trouvées
    python tools/import_voice.py zara --only 03       # une scène réenregistrée
    python tools/import_voice.py zara --no-tighten    # garder tous les silences

Traitement : coupe des basses parasites, réduction du bruit de fond, compression douce,
silences de début/fin retirés, silences de plus de 0,6 s raccourcis à 0,35 s,
reprises coupées (on garde la dernière prise d'une phrase redite).
Puis transcription ElevenLabs Scribe (mots + horodatage) → audio/NN.mp3 + audio/NN.json.
Cache : un enregistrement inchangé n'est ni retraité ni retranscrit.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import unicodedata

import requests

from common import elevenlabs_key, episode_dir, parse_script, probe_duration, run

SCRIBE = "https://api.elevenlabs.io/v1/speech-to-text"
EXTS = (".wav", ".m4a", ".mp3", ".flac", ".ogg", ".webm", ".aac", ".mp4", ".mov")


def file_hash(path, extra: str) -> str:
    h = hashlib.sha1(extra.encode())
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()[:16]


def clean_filter(denoise: bool, tighten: bool, thr: int) -> str:
    parts = ["highpass=f=80"]
    if denoise:
        parts.append("afftdn=nf=-25")
    parts.append("acompressor=threshold=-20dB:ratio=3:attack=5:release=120:makeup=2")
    # silences de début (et de fin, via inversion)
    trim = f"silenceremove=start_periods=1:start_threshold={thr}dB:start_silence=0.15"
    parts += [trim, "areverse", trim, "areverse"]
    if tighten:
        parts.append(f"silenceremove=stop_periods=-1:stop_duration=0.6:stop_threshold={thr}dB"
                     ":stop_silence=0.35")
    return ",".join(parts)


def scribe(path, language: str) -> list[dict]:
    with open(path, "rb") as f:
        r = requests.post(SCRIBE, headers={"xi-api-key": elevenlabs_key()}, timeout=1800,
                          files={"file": (path.name, f, "audio/mpeg")},
                          data={"model_id": "scribe_v1", "language_code": language,
                                "timestamps_granularity": "word", "tag_audio_events": "false"})
    if r.status_code != 200:
        raise SystemExit(f"Scribe {r.status_code} : {r.text[:400]}")
    return [{"text": w["text"].strip(), "start": w["start"], "end": w["end"]}
            for w in r.json().get("words", []) if w.get("type") == "word" and w["text"].strip()]


NUMBER_WORDS = set("""zero un une deux trois quatre cinq six sept huit neuf dix onze douze treize
quatorze quinze seize vingt vingts trente quarante cinquante soixante cent cents mille million
millions milliard milliards et virgule""".split())


def norm(s: str) -> list[str]:
    s = unicodedata.normalize("NFKD", s.lower()).encode("ascii", "ignore").decode()
    return re.findall(r"[a-z0-9]+", s)


def coverage(script_text: str, spoken: list[dict]) -> float:
    """Part des mots du script effectivement prononcés (repère pour un oubli).

    Les nombres sont ignorés : le script les écrit en lettres, la transcription en chiffres.
    """
    a = [w for w in norm(script_text) if w not in NUMBER_WORDS]
    b = set(norm(" ".join(w["text"] for w in spoken)))
    return sum(1 for w in a if w in b) / max(len(a), 1)


def find_retakes(words: list[dict], script_text: str, min_n: int = 3, window: int = 15,
                 long_window: int = 45, long_n: int = 5):
    """Repère les reprises : une suite d'au moins min_n mots redite peu après.

    On garde la DERNIÈRE prise : la zone coupée va du début de la première prise au
    début de la suivante (faux départ, « pardon », hésitation compris). Les reprises
    lointaines (passage entier redit) exigent au moins long_n mots identiques. Une répétition
    présente dans le script lui-même (effet de style) n'est pas coupée.
    """
    toks = [" ".join(norm(w["text"])) for w in words]
    script = " " + " ".join(norm(script_text)) + " "
    cuts, i = [], 0
    while i < len(toks):
        hit = None
        for n in range(8, min_n - 1, -1):
            seq = toks[i:i + n]
            if len(seq) < n or not all(seq):
                continue
            reach = long_window if n >= long_n else window
            for j in range(i + 1, min(i + n + reach, len(toks) - n + 1)):
                if toks[j:j + n] == seq:
                    phrase = " " + " ".join(seq) + " "
                    if script.count(phrase) >= 2:      # répétition voulue
                        continue
                    hit = (j, n)
                    break
            if hit:
                break
        if hit:
            j, _ = hit
            cuts.append((words[i]["start"], words[j]["start"],
                         " ".join(w["text"] for w in words[i:j])))
            i = j
        else:
            i += 1
    return cuts


def apply_cuts(mp3, words: list[dict], cuts, tmp) -> list[dict]:
    """Retire les zones coupées de l'audio (fondus de 20 ms) et recale les mots."""
    total = probe_duration(mp3)
    keep, t = [], 0.0
    for a_, b_ in [(max(c[0] - 0.05, 0), max(c[1] - 0.05, 0)) for c in cuts]:
        if a_ > t:
            keep.append((t, a_))
        t = max(t, b_)
    keep.append((t, total))
    parts = "".join(
        f"[0:a]atrim={s:.3f}:{e:.3f},asetpts=PTS-STARTPTS,"
        f"afade=t=in:d=0.02,afade=t=out:st={max(e - s - 0.02, 0):.3f}:d=0.02[p{k}];"
        for k, (s, e) in enumerate(keep))
    graph = parts + "".join(f"[p{k}]" for k in range(len(keep))) + f"concat=n={len(keep)}:v=0:a=1[out]"
    run(["ffmpeg", "-y", "-i", mp3, "-filter_complex", graph, "-map", "[out]",
         "-c:a", "libmp3lame", "-b:a", "192k", tmp])
    tmp.replace(mp3)
    out, offset = [], 0.0
    for k, (s, e) in enumerate(keep):
        if k:
            offset += s - keep[k - 1][1]
        out += [dict(w, start=w["start"] - offset, end=w["end"] - offset)
                for w in words if s - 0.001 <= w["start"] < e]
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episode")
    ap.add_argument("--only")
    ap.add_argument("--language", default="fr")
    ap.add_argument("--no-denoise", action="store_true")
    ap.add_argument("--no-tighten", action="store_true")
    ap.add_argument("--silence-db", type=int, default=-45, help="seuil de silence (défaut -45 dB)")
    ap.add_argument("--keep-retakes", action="store_true", help="ne pas couper les reprises")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()

    ep = episode_dir(a.episode)
    rec = ep / "recordings"
    scenes = parse_script(ep / "script.md")["scenes"]
    audio = ep / "audio"
    audio.mkdir(exist_ok=True)
    found = 0
    for sc in scenes:
        sid = sc["id"]
        if a.only and sid != a.only.zfill(2):
            continue
        srcs = [p for p in rec.glob(f"{sid}.*") if p.suffix.lower() in EXTS] if rec.exists() else []
        if not srcs and len(scenes) == 1:
            srcs = [p for p in rec.glob("full.*") if p.suffix.lower() in EXTS]
        if not srcs:
            print(f"  [{sid}] pas d'enregistrement")
            continue
        src = srcs[0]
        found += 1
        flt = clean_filter(not a.no_denoise, not a.no_tighten, a.silence_db)
        h = file_hash(src, flt + a.language)
        meta_path, mp3 = audio / f"{sid}.json", audio / f"{sid}.mp3"
        if not a.force and mp3.exists() and meta_path.exists():
            if json.loads(meta_path.read_text()).get("hash") == h:
                print(f"  [{sid}] en cache")
                continue
        before = probe_duration(src)
        run(["ffmpeg", "-y", "-i", src, "-vn", "-af", flt, "-ac", "1", "-ar", "44100",
             "-c:a", "libmp3lame", "-b:a", "192k", mp3])
        words = scribe(mp3, a.language)
        cuts = [] if a.keep_retakes else find_retakes(words, sc["text"])
        for c0, c1, txt in cuts:
            print(f"  [{sid}] reprise coupée {c0:6.2f}–{c1:6.2f}s : « {txt} »")
        if cuts:
            words = apply_cuts(mp3, words, cuts, audio / f"{sid}.tmp.mp3")
        after = probe_duration(mp3)
        cov = coverage(sc["text"], words)
        meta_path.write_text(json.dumps({"hash": h, "source": "recording", "file": src.name,
                                         "cuts": [c[:2] for c in cuts], "words": words},
                                        ensure_ascii=False), encoding="utf-8")
        warn = "  ⚠️ passage oublié ou mal compris ? Comparez avec le script" if cov < 0.85 else ""
        print(f"  [{sid}] {src.name} : {before:.1f}s → {after:.1f}s, {len(cuts)} reprise(s) coupée(s), "
              f"{cov:.0%} du script reconnu{warn}")
    if not found:
        raise SystemExit(f"aucun enregistrement dans {rec} (fichiers attendus : 01.wav, 02.m4a, …)")


if __name__ == "__main__":
    main()
