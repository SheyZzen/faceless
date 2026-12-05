"""Mixage : voix + musiques + bruitages (placés par audio_events.json), ducking, loudness.

    python motion/mix.py zara           → build/mix.wav (+ contrôle voix/musique)
    python motion/mix.py zara --mux     → et build/<slug>_final.mp4 (vidéo + son)
"""

from __future__ import annotations

import json
import re
import subprocess
import sys
from pathlib import Path

for _s in (sys.stdout, sys.stderr):   # Windows : ✓, é… affichés sans erreur même quand la sortie est redirigée
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

import numpy as np

ROOT = Path(__file__).resolve().parent.parent
SR = 48000
# corrections de niveau par bruitage (dB), mesurées : sons graves/longs qui masquent la voix
TRIM = {"impact": -6, "impact_big": -8, "ship_horn": -6, "city_night": -4, "train": -3, "riser": -3, "swell": -3,
        "drone_low": -9, "pop": -4, "riser_short": -3}


def load(path: Path) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()


def db(x: float) -> float:
    return 10 ** (x / 20)


def rms(a: np.ndarray) -> float:
    return float(np.sqrt(np.mean(a ** 2)) + 1e-12)


def fade(a: np.ndarray, fi: float, fo: float) -> np.ndarray:
    n = len(a)
    i, o = min(n, int(fi * SR)), min(n, int(fo * SR))
    if i:
        a[:i] *= np.linspace(0, 1, i)[:, None]
    if o:
        a[n - o:] *= np.linspace(1, 0, o)[:, None]
    return a


def place(bus: np.ndarray, a: np.ndarray, t: float) -> None:
    s = int(round(t * SR))
    if s >= len(bus):
        return
    if s < 0:
        a, s = a[-s:], 0
    n = min(len(a), len(bus) - s)
    bus[s:s + n] += a[:n]


def envelope(v: np.ndarray, att=0.04, rel=0.35, hold=0.0) -> np.ndarray:
    """Enveloppe de la voix (0..1) lissée, un point par bloc de 10 ms, ré-échantillonnée."""
    hop = SR // 100
    m = np.abs(v).mean(axis=1)
    blocks = m[: len(m) // hop * hop].reshape(-1, hop).max(axis=1)
    ref = np.percentile(blocks[blocks > 1e-4], 90) if np.any(blocks > 1e-4) else 1
    x = np.clip(blocks / (ref * 0.35), 0, 1)
    if hold > 0:                                   # maintien : max glissant sur « hold » secondes
        k = max(1, int(hold * 100))
        x = np.lib.stride_tricks.sliding_window_view(np.pad(x, (k, 0), mode="edge"), k + 1).max(axis=1)
    ka, kr = 1 - np.exp(-0.01 / att), 1 - np.exp(-0.01 / rel)
    out = np.zeros_like(x)
    acc = 0.0
    for i, val in enumerate(x):
        acc += (ka if val > acc else kr) * (val - acc)
        out[i] = acc
    full = np.repeat(out, hop)
    return np.pad(full, (0, max(0, len(v) - len(full))))[: len(v)]


def cap_under(bus: np.ndarray, voice: np.ndarray, env: np.ndarray, margin_db: float) -> np.ndarray:
    """Pendant la parole, plafonne le bus à (niveau de la voix - marge), bloc de 50 ms par bloc
    (gain lissé) : aucune pointe de musique ou de bruitage ne peut passer devant la voix."""
    hop = SR // 20
    n = len(bus) // hop
    def lvl(a):
        return np.sqrt((a[: n * hop] ** 2).mean(axis=1).reshape(n, hop).mean(axis=1)) + 1e-9
    vb, bb = lvl(voice), lvl(bus)
    # niveau de voix lissé sur ~0,5 s : on ne réagit pas aux creux entre deux syllabes
    vb = np.sqrt(np.convolve(vb ** 2, np.ones(9) / 9, mode="same")) + 1e-9
    sp = env[: n * hop, 0].reshape(n, hop).max(axis=1)
    target = vb * db(-margin_db)
    g = np.where((sp > 0.3) & (bb > target), target / bb, 1.0)
    g = np.minimum(g, np.minimum(np.roll(g, 1), np.roll(g, -1)))          # anticipe et prolonge
    g = np.convolve(g, np.ones(3) / 3, mode="same")
    full = np.interp(np.arange(len(bus)), np.arange(n) * hop + hop / 2, g).astype(np.float32)
    return bus * full[:, None]


def main() -> None:
    slug = sys.argv[1]
    b = ROOT / "episodes" / slug / "motion" / "build"
    ev = json.loads((b / "audio_events.json").read_text(encoding="utf-8"))
    cfg = json.loads((ROOT / "episodes" / slug / "config.json").read_text(encoding="utf-8"))
    if cfg.get("music") is False:              # musique de fond ajoutée par l'auteur au montage
        ev["music"] = []
    total = ev["end"] + ev["tail"]
    N = int(total * SR) + SR

    voice = np.zeros((N, 2), np.float32)
    place(voice, load(b / "voice.wav"), 0)
    music = np.zeros((N, 2), np.float32)
    sfx = np.zeros((N, 2), np.float32)

    cache: dict[str, np.ndarray] = {}
    for m in ev["music"]:
        a = cache.setdefault("m:" + m["track"], load(b / "audio" / "music" / f"{m['track']}.mp3"))
        a = a * (db(-20) / rms(a))                       # même niveau de base pour toutes les musiques
        seg = a[: int((m["t1"] - m["t0"]) * SR)].copy()
        place(music, fade(seg, m["fi"], m["fo"]) * db(m["db"]), m["t0"])
    for s in ev["sfx"]:
        a = cache.setdefault("s:" + s["name"], load(b / "audio" / "sfx" / f"{s['name']}.mp3"))
        a = a * (db(-3) / (np.abs(a).max() + 1e-9))      # crête à -3 dBFS
        if s.get("len"):
            n = int(s["len"] * SR)
            a = np.tile(a, (n // len(a) + 1, 1))[:n].copy()
            a = fade(a, 0.3, s.get("fo", 0.5))
        place(sfx, a * db(s["db"] + TRIM.get(s["name"], 0)), s["t"])

    env = envelope(voice)[:, None]
    phrase = envelope(voice, att=0.15, rel=0.9, hold=0.45)[:, None]   # présence de voix à l'échelle de la phrase
    # fond d'ambiance : comble les micro-silences absolus créés par la réduction de bruit du téléphone
    rng = np.random.default_rng(7)
    L = 10 * SR                                 # bruit rose doux de 10 s (spectre en 1/f, coupé au-delà de 6 kHz)
    spec = np.fft.rfft(rng.standard_normal((L, 2)), axis=0)
    f = np.fft.rfftfreq(L, 1 / SR)
    shape = 1 / np.sqrt(np.maximum(f, 20)) * (1 / (1 + (f / 6000) ** 4))
    loop = np.fft.irfft(spec * shape[:, None], n=L, axis=0).astype(np.float32)
    pink = np.tile(loop, (N // L + 1, 1))[:N]
    room = pink / rms(pink) * db(-62)
    room[: int(0.2 * SR)] *= np.linspace(0, 1, int(0.2 * SR))[:, None]
    re0 = int((ev["end"] + 0.5) * SR)
    room[re0:] = 0
    voice = voice + room
    music_db = float(next((x.split("=")[1] for x in sys.argv if x.startswith("--music-db=")), -17.5))
    duck = float(next((x.split("=")[1] for x in sys.argv if x.startswith("--duck=")), 0.55))
    music *= db(music_db) * (1 - duck * phrase)           # lit musical, atténué par phrase (pas de pompage)
    sfx *= db(-13) * (1 - 0.7 * env)                     # bruitages discrets, atténués sous la voix
    # écran de fin (plus de voix) : la musique remonte au niveau de la narration
    e0 = int((ev["end"] + 0.3) * SR)
    ramp = np.ones(N, np.float32)
    ramp[e0:] = db(6)
    ramp[e0:e0 + int(2.0 * SR)] = np.linspace(1, db(6), min(int(2.0 * SR), N - e0))
    music *= ramp[:, None]
    sfx = cap_under(sfx, voice, env, 10)                # sécurité anti-pointes : bruitages uniquement
    bed = music + sfx
    mix = voice + bed

    # contrôle : écart voix / (musique + bruitages) pendant la parole
    speak = env[:, 0] > 0.6
    gap = 20 * np.log10(rms(voice[speak]) / rms(bed[speak]))
    hop = SR // 10
    k = len(voice) // hop
    vb = np.sqrt((voice[: k * hop] ** 2).mean(axis=1).reshape(k, hop).mean(axis=1)) + 1e-9
    vb = np.sqrt(np.convolve(vb ** 2, np.ones(5) / 5, mode="same")) + 1e-9   # niveau perçu (~0,5 s)
    bb = np.sqrt((bed[: k * hop] ** 2).mean(axis=1).reshape(k, hop).mean(axis=1)) + 1e-9
    spk = env[: k * hop, 0].reshape(k, hop).mean(axis=1) > 0.6
    over = float(((20 * np.log10(vb / bb) < 10) & spk).sum() / max(spk.sum(), 1))
    if ev["music"]:
        mgap = 20 * np.log10(rms(voice[speak]) / rms(music[speak]))
        pause = (env[:, 0] < 0.05) & (np.arange(N) < int(ev["end"] * SR))
        mpause = 20 * np.log10(rms(voice[speak]) / rms(music[pause]))
        print(f"musique : {mgap:+.1f} dB sous la voix pendant la parole, {mpause:+.1f} dB sous le niveau de la voix entre les phrases")
    else:
        print("musique : aucune (désactivée pour cet épisode) — voix + bruitages seulement")
    print(f"voix {gap:+.1f} dB au-dessus de la musique+bruitages pendant la parole"
          f" ({'OK' if gap >= 14 else 'TROP FORT'}) ; moments où le fond s'approche à moins de 10 dB de la voix : {over:.1%}")

    scale = 1 / max(1.0, np.abs(mix).max() / 0.95)
    mix = np.clip(mix * scale, -1, 1).astype(np.float32)
    raw = b / "mix_raw.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                    "-t", f"{total:.3f}", str(raw)], input=mix.tobytes(), check=True)
    # loudness YouTube : -14 LUFS, crête vraie -1.5 dBTP (deux passes)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(raw), "-af",
                        "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    m = json.loads(r.stderr[r.stderr.rfind("{"): r.stderr.rfind("}") + 1])
    out = b / "mix.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}"
                    f":measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}"
                    ":linear=true", "-ar", str(SR), str(out)], check=True)
    raw.unlink()
    # pistes séparées (voix / bruitages / musique), même gain que le mix : leur somme redonne le mix
    gain_db = min(-14 - float(m["input_i"]), -1.5 - float(m["input_tp"]))
    stems = {"voix": voice, "bruitages": sfx}
    if ev["music"]:
        stems["musique"] = music
    for name, st in stems.items():
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-",
                        "-t", f"{total:.3f}", "-af", f"volume={gain_db:.3f}dB", "-c:a", "pcm_f32le",
                        str(b / f"piste_{name}.wav")], input=(st * scale).astype(np.float32).tobytes(), check=True)
    print(f"pistes séparées : {', '.join('piste_' + n + '.wav' for n in stems)} (gain {gain_db:+.2f} dB, alignées sur le mix)")
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(out), "-af", "ebur128=peak=true",
                        "-f", "null", "-"], capture_output=True, text=True)
    i_lufs = re.findall(r"I:\s+(-?[\d.]+) LUFS", r.stderr)[-1]
    peak = re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r.stderr)[-1]
    print(f"mix : {out} ({total:.1f} s) — {i_lufs} LUFS, crête {peak} dBTP")

    if "--mux" in sys.argv:
        video = b / "video.mp4"
        final = b / f"{slug}_final.mp4"
        vdur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                     str(video)], capture_output=True, text=True, check=True).stdout)
        if abs(vdur - total) > 0.05:
            sys.exit(f"ERREUR : la vidéo dure {vdur:.2f} s mais le son {total:.2f} s — rendu incomplet ou périmé, "
                     "assemblage annulé")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-i", str(out), "-map", "0:v", "-map", "1:a",
                        "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart",
                        str(final)], check=True)
        print(f"vidéo finale : {final}")


if __name__ == "__main__":
    main()
