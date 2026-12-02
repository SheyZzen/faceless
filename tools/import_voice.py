"""Importe VOTRE voix enregistrée : nettoyage + transcription mot à mot (sous-titres).

Déposez un fichier par scène dans episodes/<slug>/recordings/, nommé par son numéro :
    recordings/01.wav   recordings/02.m4a   …   (wav, m4a, mp3, flac, ogg, webm acceptés)
Une phrase d'ouverture réenregistrée à part : recordings/01-debut.m4a (placée devant 01).
Ou un seul fichier pour tout l'épisode : recordings/full.wav (il sera mis en scène 01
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
import subprocess
from concurrent.futures import ThreadPoolExecutor
import unicodedata
from pathlib import Path

import numpy as np
import requests

from common import ROOT, elevenlabs_key, episode_dir, load_config, parse_script, probe_duration, run

SCRIBE = "https://api.elevenlabs.io/v1/speech-to-text"
EXTS = (".wav", ".m4a", ".mp3", ".flac", ".ogg", ".webm", ".aac", ".mp4", ".mov")


def file_hash(path, extra: str) -> str:
    h = hashlib.sha1(extra.encode())
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()[:16]


def clean_filter(denoise: bool, tighten: bool, thr: int) -> str:
    parts = ["highpass=f=70"]
    if denoise:                                   # seulement pour une prise réellement bruitée
        parts.append("afftdn=nf=-50:tn=1")
    parts.append("acompressor=threshold=-22dB:ratio=2.5:attack=8:release=150:makeup=2")
    # silences de début (et de fin, via inversion)
    trim = f"silenceremove=start_periods=1:start_threshold={thr}dB:start_silence=0.15"
    parts += [trim, "areverse", trim, "areverse"]
    if tighten:
        parts.append(f"silenceremove=stop_periods=-1:stop_duration=0.6:stop_threshold={thr}dB"
                     ":stop_silence=0.35")
    return ",".join(parts)


SR_EQ = 44100
BANDS = [80, 100, 125, 160, 200, 250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000, 2500,
         3150, 4000, 5000, 6300, 8000, 10000, 12500, 16000]


def _pcm(path) -> "np.ndarray":
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR_EQ),
                          "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def voice_profile(path) -> tuple["np.ndarray", float]:
    """Spectre moyen (dB par bande de tiers d'octave) des passages parlés + niveau RMS parlé."""
    x = _pcm(path)
    n, hop = 4096, 2048
    win = np.hanning(n)
    frames = np.lib.stride_tricks.sliding_window_view(x, n)[::hop] * win
    rms = np.sqrt((frames ** 2).mean(axis=1))
    sp = frames[rms > np.percentile(rms, 55)]
    S = (np.abs(np.fft.rfft(sp, axis=1)) ** 2).mean(axis=0)
    fr = np.fft.rfftfreq(n, 1 / SR_EQ)
    prof = []
    for f in BANDS:
        lo, hi = f / 2 ** (1 / 6), f * 2 ** (1 / 6)
        prof.append(10 * np.log10(S[(fr >= lo) & (fr < hi)].mean() + 1e-15))
    level = 20 * np.log10(float(np.sqrt((sp ** 2).mean())) + 1e-12)
    return np.array(prof), level


def tone_match(src, ref_prof, ref_level, out, passes: int = 3) -> str:
    """Égalise le timbre et le niveau d'une prise sur la référence (corrections bornées, en
    plusieurs passes : on remesure après chaque égalisation et on corrige le reste)."""
    mid = [i for i, f in enumerate(BANDS) if 300 <= f <= 1000]
    low = [i for i, f in enumerate(BANDS) if f < 100]
    total = np.zeros(len(BANDS))
    cur = src
    for k in range(passes):
        prof, level = voice_profile(cur)
        diff = ref_prof - prof
        diff = diff - diff[mid].mean()             # on ne corrige que la forme du spectre
        diff = np.convolve(np.pad(diff, 1, mode="edge"), [0.25, 0.5, 0.25], "valid")
        total = np.clip(total + diff * (1.0 if k == 0 else 0.8), -8, 10)
        total[low] = 0
        entries = ";".join(f"entry({f},{g:.2f})" for f, g in zip(BANDS, total))
        run(["ffmpeg", "-y", "-i", src, "-ac", "1", "-ar", str(SR_EQ), "-af",
             f"firequalizer=gain_entry='{entries}'", "-c:a", "pcm_f32le", out])
        cur = out
    _, level = voice_profile(out)
    gain = ref_level - level
    tmp = Path(str(out) + ".lvl.wav")
    run(["ffmpeg", "-y", "-i", out, "-af", f"volume={gain:.2f}dB", "-c:a", "pcm_f32le", tmp])
    tmp.replace(out)
    show = ", ".join(f"{g:+.0f} dB à {f} Hz" for f, g in zip(BANDS, total) if f in (250, 1000, 3150, 6300, 12500))
    return f"égalisation {show} ; niveau {gain:+.1f} dB"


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


def silence_points(path, thr: int) -> list[float]:
    """Milieux des silences (≥ 0,25 s) : points de coupe sûrs, jamais au milieu d'un mot."""
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(path), "-af",
                        f"silencedetect=n={thr}dB:d=0.25", "-f", "null", "-"],
                       capture_output=True, text=True)
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    return [(a_ + b_) / 2 for a_, b_ in zip(starts, ends)]


def scribe_chunked(path, language: str, thr: int, tmpdir, target: float = 15.0,
                   hard_max: float = 25.0) -> list[dict]:
    """Transcrit par morceaux courts coupés dans les silences.

    Sur un long fichier, Scribe « lisse » parfois les phrases redites (il étire un mot
    sur plusieurs secondes au lieu de transcrire la reprise) : la détection des reprises
    devient alors impossible. Par morceaux de ~15 s, la transcription reste verbatim.
    """
    total = probe_duration(path)
    pts = silence_points(path, thr)
    bounds, start = [], 0.0
    while total - start > hard_max:
        cands = [p for p in pts if start + 6 <= p <= start + hard_max]
        cut = min(cands, key=lambda p: abs(p - start - target)) if cands else start + target
        bounds.append((start, cut))
        start = cut
    bounds.append((start, total))

    def one(k_b):
        k, (b0, b1) = k_b
        piece = tmpdir / f"chunk_{k:03d}.mp3"
        run(["ffmpeg", "-y", "-ss", f"{b0:.3f}", "-t", f"{b1 - b0:.3f}", "-i", path,
             "-c:a", "libmp3lame", "-b:a", "192k", piece])
        ws = scribe(piece, language)
        piece.unlink(missing_ok=True)
        return [dict(w, start=w["start"] + b0, end=w["end"] + b0) for w in ws]

    with ThreadPoolExecutor(max_workers=4) as pool:
        parts = list(pool.map(one, enumerate(bounds)))
    return [w for part in parts for w in part]


def suspicious(words: list[dict], total: float) -> list[tuple[int, int]]:
    """Indices (i, j) encadrant un passage probablement mal transcrit :
    trou > 1 s entre deux mots (les pauses ont été ramenées à 0,35 s) ou mot étiré > 1,5 s."""
    spans = []
    for i, w in enumerate(words):
        if w["end"] - w["start"] > 1.5:
            spans.append((i, i))
        if i + 1 < len(words) and words[i + 1]["start"] - w["end"] > 1.0:
            spans.append((i, i + 1))
    if words and words[0]["start"] > 1.0:
        spans.append((0, 0))
    if words and total - words[-1]["end"] > 1.0:
        spans.append((len(words) - 1, len(words) - 1))
    return spans


def refine(path, words: list[dict], language: str, tmpdir) -> tuple[list[dict], int]:
    """Retranscrit isolément chaque passage suspect et remplace ses mots."""
    total = probe_duration(path)
    fixed = 0
    for i, j in reversed(suspicious(words, total)):
        lo, hi = max(i - 2, 0), min(j + 2, len(words) - 1)
        t0 = 0.0 if lo == 0 else (words[lo - 1]["end"] + words[lo]["start"]) / 2
        t1 = total if hi == len(words) - 1 else (words[hi]["end"] + words[hi + 1]["start"]) / 2
        piece = tmpdir / "refine.mp3"
        run(["ffmpeg", "-y", "-ss", f"{t0:.3f}", "-t", f"{t1 - t0:.3f}", "-i", path,
             "-c:a", "libmp3lame", "-b:a", "192k", piece])
        new = [dict(w, start=w["start"] + t0, end=w["end"] + t0) for w in scribe(piece, language)]
        piece.unlink(missing_ok=True)
        if len(new) > hi - lo + 1:                 # la retranscription a trouvé des mots en plus
            words[lo:hi + 1] = new
            fixed += 1
    return words, fixed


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


def _same(a: str, b: str) -> bool:
    """Mots identiques, ou quasi identiques s'ils sont longs (variations de transcription)."""
    if a == b:
        return True
    if min(len(a), len(b)) < 7:
        return False
    import difflib
    return difflib.SequenceMatcher(None, a, b).ratio() >= 0.9


def find_retakes(words: list[dict], script_text: str, min_n: int = 3, window: int = 15,
                 long_window: int = 45, long_n: int = 5, keep: list[str] | None = None):
    """Repère les reprises : une suite d'au moins min_n mots redite peu après.

    On garde la DERNIÈRE prise : la zone coupée va du début de la première prise au
    début de la suivante (faux départ, « pardon », hésitation compris). Les reprises
    lointaines (passage entier redit) exigent au moins long_n mots identiques. Une répétition
    présente dans le script lui-même (effet de style) n'est pas coupée.
    """
    toks = [" ".join(norm(w["text"])) for w in words]
    script = " " + " ".join(norm(script_text)) + " "
    keep_n = [" " + " ".join(norm(k)) + " " for k in (keep or [])]
    cuts, i = [], 0
    # 1) bafouillage sur un mot tronqué : « les viticul-- les viticulteurs », « la fin- fin du »
    for k, w in enumerate(words):
        if not w["text"].rstrip(".,;:»").endswith("-") or k + 1 >= len(words):
            continue
        frag = toks[k]
        if not frag:
            continue
        for m in (2, 1, 0):                       # m mots répétés avant le fragment
            if k - m < 0 or k + 1 + m > len(toks):
                continue
            if toks[k - m:k] == toks[k + 1:k + 1 + m] and k + 1 + m < len(toks) \
                    and toks[k + 1 + m].startswith(frag.split(" ")[-1]):
                cuts.append((words[k - m]["start"], words[k + 1]["start"],
                             " ".join(x["text"] for x in words[k - m:k + 1])))
                break
    while i < len(toks):
        hit = None
        for n in range(8, 1, -1):
            seq = toks[i:i + n]
            if len(seq) < n or not all(seq):
                continue
            reach = long_window if n >= long_n else window
            for j in range(i + 1, min(i + n + reach, len(toks) - n + 1)):
                if all(_same(x, y) for x, y in zip(toks[j:j + n], seq)):
                    phrase0 = " " + " ".join(seq) + " "
                    if any(phrase0 in kp or kp in phrase0 for kp in keep_n):   # répétition voulue (config)
                        continue
                    # 2 mots seulement : accepté si un mot coupé (« é-- ») trahit l'hésitation,
                    # ou si la répétition est immédiate (« la Coca-colonisation, la Coca-colonisation »)
                    if n < min_n and j != i + n and not any(words[k]["text"].endswith("-") for k in range(i, j)):
                        continue
                    phrase = " " + " ".join(seq) + " "
                    if len(re.findall(f"(?={re.escape(phrase)})", script)) >= 2:   # répétition voulue (chevauchements comptés)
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
    cuts.sort()
    merged = []
    for c in cuts:
        if merged and c[0] < merged[-1][1]:
            m = merged[-1]
            merged[-1] = (m[0], max(m[1], c[1]), m[2] if m[1] >= c[1] else m[2] + " / " + c[2])
        else:
            merged.append(c)
    return merged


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
    ap.add_argument("--denoise", action="store_true", help="réduction de bruit (prises bruitées seulement)")
    ap.add_argument("--ref", help="référence de timbre et de niveau : « chaine » (assets/voix_reference.json, conseillé) ou une prise (04 → recordings/04.*)")
    ap.add_argument("--no-tighten", action="store_true")
    ap.add_argument("--silence-db", type=int, default=-45, help="seuil de silence (défaut -45 dB)")
    ap.add_argument("--keep-retakes", action="store_true", help="ne pas couper les reprises")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()

    ep = episode_dir(a.episode)
    cfg = load_config(ep)
    rec = ep / "recordings"
    scenes = parse_script(ep / "script.md")["scenes"]
    audio = ep / "audio"
    audio.mkdir(exist_ok=True)
    ref_prof = ref_level = None
    chaine = ROOT / "assets" / "voix_reference.json"          # profil de la voix de la chaîne (timbre + niveau)
    if a.ref == "chaine":
        d = json.loads(chaine.read_text(encoding="utf-8"))
        ref_prof, ref_level = np.array(d["profile"]), d["level"]
    elif a.ref:
        ref = [p for p in rec.glob(f"{a.ref}.*") if p.suffix.lower() in EXTS]
        if not ref:
            raise SystemExit(f"prise de référence introuvable : {a.ref}")
        ref_prof, ref_level = voice_profile(ref[0])
        ref_level -= 1.0
        print(f"référence timbre/niveau : {ref[0].name}")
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
        flt = clean_filter(a.denoise, not a.no_tighten, a.silence_db)
        # NN-debut.* (phrase d'ouverture réenregistrée à part) est placé devant la scène
        debut = [p for p in rec.glob(f"{sid}-debut.*") if p.suffix.lower() in EXTS]
        h = file_hash(src, flt + a.language + (file_hash(debut[0], "") if debut else "") + (a.ref or ""))
        meta_path, mp3 = audio / f"{sid}.json", audio / f"{sid}.mp3"
        if not a.force and mp3.exists() and meta_path.exists():
            if json.loads(meta_path.read_text(encoding="utf-8")).get("hash") == h:
                print(f"  [{sid}] en cache")
                continue
        before = probe_duration(src)
        tmp_files = []
        if ref_prof is not None:
            parts = []
            for k, f in enumerate(([debut[0]] if debut else []) + [src]):
                o = audio / f"{sid}.eq{k}.wav"
                print(f"  [{sid}] {f.name} : {tone_match(f, ref_prof, ref_level, o)}", flush=True)
                parts.append(o)
                tmp_files.append(o)
            if debut:
                debut = [parts[0]]
            src_eq = parts[-1]
        else:
            src_eq = src
        if debut:
            joined = audio / f"{sid}.joined.wav"
            run(["ffmpeg", "-y", "-i", debut[0], "-i", src_eq, "-filter_complex",
                 "[0:a]aresample=44100,aformat=channel_layouts=mono[a];"
                 "[1:a]aresample=44100,aformat=channel_layouts=mono[b];"
                 "anullsrc=r=44100:cl=mono,atrim=0:0.5[s];[a][s][b]concat=n=3:v=0:a=1[o]",
                 "-map", "[o]", joined])
            before += probe_duration(debut[0])
            src_label = f"{sid}-debut + {src.name}"
            src = joined
        else:
            src_label = src.name
            src = src_eq
        run(["ffmpeg", "-y", "-i", src, "-vn", "-af", flt, "-ac", "1", "-ar", "44100",
             "-c:a", "libmp3lame", "-b:a", "192k", mp3])
        words = scribe_chunked(mp3, a.language, a.silence_db, audio)
        words, refined = refine(mp3, words, a.language, audio)
        if refined:
            print(f"  [{sid}] {refined} passage(s) retranscrit(s) isolément (parole manquée au 1er passage)")
        cuts = [] if a.keep_retakes else find_retakes(words, sc["text"], keep=cfg.get("keep_repeats"))
        for c0, c1, txt in cuts:
            print(f"  [{sid}] reprise coupée {c0:6.2f}–{c1:6.2f}s : « {txt} »")
        if cuts:
            words = apply_cuts(mp3, words, cuts, audio / f"{sid}.tmp.mp3")
        after = probe_duration(mp3)
        cov = coverage(sc["text"], words)
        meta_path.write_text(json.dumps({"hash": h, "source": "recording", "file": src_label,
                                         "cuts": [c[:2] for c in cuts], "words": words},
                                        ensure_ascii=False), encoding="utf-8")
        warn = "  ⚠️ passage oublié ou mal compris ? Comparez avec le script" if cov < 0.85 else ""
        left = suspicious(words, after)
        if left:
            warn += "  ⚠️ passages encore suspects (pause longue ou mot étiré) à : " + ", ".join(
                f"{words[i]['end']:.1f}s" for i, _ in left[:5])
        if debut:
            src.unlink(missing_ok=True)
        for f in tmp_files:
            f.unlink(missing_ok=True)
        print(f"  [{sid}] {src_label} : {before:.1f}s → {after:.1f}s, {len(cuts)} reprise(s) coupée(s), "
              f"{cov:.0%} du script reconnu{warn}")
    if not found:
        raise SystemExit(f"aucun enregistrement dans {rec} (fichiers attendus : 01.wav, 02.m4a, …)")


if __name__ == "__main__":
    main()
