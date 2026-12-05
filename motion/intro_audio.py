"""Son de l'intro : musique propre à l'épisode + bruitages calés sur les coupes, mixés à -14 LUFS.

    python motion/intro_audio.py <slug>          (appelé par motion/intro.mjs ; génère ce qui manque)
    python motion/intro_audio.py --sons          génère seulement les bruitages communs (assets/sons/intro/)
    python motion/intro_audio.py <slug> --temps  génère la musique seule et repère ses temps forts
                                                 → episodes/<slug>/intro/temps.json (calage des coupes)

Calage : si intro.json donne « musique_duree » (s), la musique est générée à cette longueur, une fois,
indépendamment du montage ; `--temps` en extrait tempo, temps et attaques, et intro.js cale chaque coupe
sur l'attaque ou le temps le plus proche. La musique est gardée dans intro/musique/ (hors git) : la
régénérer change les temps, il faut alors relancer `--temps`. « musique_decalage » (s) retire le silence de
tête de la musique (temps et attaques décalés d'autant).

Entrées : episodes/<slug>/intro/intro.json (« musique » : prompt ElevenLabs) et
          episodes/<slug>/motion/build/intro/evenements.json (exporté par intro.mjs : [{t, son, gain}], durée).
Sortie  : episodes/<slug>/motion/build/intro/intro.wav (48 kHz stéréo).
Bruitages communs versionnés dans assets/sons/intro/ (générés une fois).
"""

from __future__ import annotations

import hashlib
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import requests

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from common import elevenlabs_key  # noqa: E402

for _s in (sys.stdout, sys.stderr):
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

API = "https://api.elevenlabs.io/v1"
SR = 48000
SONS = ROOT / "assets" / "sons" / "intro"
# nom → (durée s, prompt) : un bruitage par type de transition
SFX = {
    "whoosh":  (1.0, "fast cinematic whoosh swoosh transition, airy, short, trailer style"),
    "impact":  (1.6, "deep cinematic boom impact hit with short dark tail, movie trailer"),
    "encre":   (1.2, "wet ink splash spreading, liquid swish with soft whoosh, cinematic transition"),
    "glitch":  (0.8, "short digital glitch stutter, electric static burst, distorted"),
    "flash":   (0.8, "bright camera flash pop with short whoosh hit"),
    "riser":   (3.0, "cinematic tension riser building up fast, ends abruptly"),
    "titre":   (3.5, "massive dark cinematic trailer hit with low sub drop and long reverb tail"),
    "tic":     (0.5, "single dry old clock tick"),
}
MUSIC_BASE = ("Instrumental only, no vocals. Dark cinematic trailer intro for a business history documentary, "
              "tense and mysterious, pulsing low strings and deep percussion, builds quickly, ")


def headers() -> dict:
    return {"xi-api-key": elevenlabs_key()}


def gen_sfx(name: str) -> None:
    f = SONS / f"{name}.mp3"
    if f.exists():
        return
    dur, prompt = SFX[name]
    r = requests.post(f"{API}/sound-generation", headers=headers(), timeout=300,
                      json={"text": prompt, "duration_seconds": dur, "prompt_influence": 0.6})
    if r.status_code != 200:
        sys.exit(f"✗ bruitage {name} : {r.status_code} {r.text[:200]}")
    f.parent.mkdir(parents=True, exist_ok=True)
    f.write_bytes(r.content)
    print(f"✓ bruitage {name}")


def gen_music(prompt: str, length: float, out: Path, plan: dict | None = None) -> None:
    """plan : composition_plan ElevenLabs (sections à durée et styles imposés), sinon prompt libre."""
    if out.exists():
        return
    body = {"composition_plan": plan} if plan else {"prompt": MUSIC_BASE + prompt, "music_length_ms": int(length * 1000)}
    r = requests.post(f"{API}/music", headers=headers(), timeout=900, json=body)
    if r.status_code != 200:
        sys.exit(f"✗ musique de l'intro : {r.status_code} {r.text[:200]}")
    out.write_bytes(r.content)
    print(f"✓ musique de l'intro ({length:.0f} s)")


def music_file(ep: Path, conf: dict, dur: float) -> tuple[Path, float]:
    """Fichier musique (nom = empreinte du prompt et de la longueur) et sa longueur."""
    prompt = conf.get("musique", "")
    if conf.get("musique_duree"):
        length = float(conf["musique_duree"]) + 1.0
        plan = json.dumps(conf.get("musique_plan"), sort_keys=True) if conf.get("musique_plan") else ""
        h = hashlib.sha1(f"{prompt}|{length:.2f}|cale{plan}".encode()).hexdigest()[:10]
        return ep / "intro" / "musique" / f"musique_{h}.mp3", length
    h = hashlib.sha1(f"{prompt}|{dur:.2f}".encode()).hexdigest()[:10]
    return ep / "motion" / "build" / "intro" / f"musique_{h}.mp3", dur + 1.5


def analyse(path: Path) -> dict:
    """Tempo, grille de temps et attaques (onsets) de la musique, sans dépendance hors numpy."""
    sr, hop, nfft = 22050, 256, 2048
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"],
                         capture_output=True, check=True).stdout
    x = np.frombuffer(raw, dtype=np.float32)
    win = np.hanning(nfft).astype(np.float32)
    n = 1 + (len(x) - nfft) // hop
    frames = np.lib.stride_tricks.as_strided(x, (n, nfft), (x.strides[0] * hop, x.strides[0]))
    mag = np.log1p(100 * np.abs(np.fft.rfft(frames * win, axis=1)))
    flux = np.maximum(0, np.diff(mag, axis=0)).sum(axis=1)
    flux = np.concatenate([[0], flux])
    env = flux - np.convolve(flux, np.ones(31) / 31, mode="same")     # retire la tendance lente
    env = np.maximum(env, 0)
    env /= env.max() or 1
    fps = sr / hop
    t = np.arange(len(env)) / fps
    # tempo : autocorrélation de l'enveloppe, 70 à 180 BPM, légère préférence autour de 125
    ac = np.correlate(env, env, mode="full")[len(env) - 1:]
    lags = np.arange(len(ac)) / fps
    ok = (lags > 60 / 180) & (lags < 60 / 70)
    bpm_c = 60 / lags[ok]
    score = ac[ok] * np.exp(-0.5 * (np.log2(bpm_c / 125) / 0.9) ** 2)
    period = lags[ok][np.argmax(score)]
    # phase : décalage qui place le plus d'énergie sur la grille
    best, phase = -1, 0.0
    for ph in np.arange(0, period, 1 / fps):
        idx = np.round((np.arange(ph, t[-1], period)) * fps).astype(int)
        v = env[idx[idx < len(env)]].sum()
        if v > best:
            best, phase = v, ph
    beats = np.arange(phase, t[-1], period)
    # attaques : maxima locaux (±60 ms) au-dessus d'un seuil adaptatif
    w = int(0.06 * fps)
    thr = np.convolve(env, np.ones(int(fps)) / int(fps), mode="same") * 1.25 + 0.06
    onsets = [(round(float(t[i]), 3), round(float(env[i]), 3)) for i in range(w, len(env) - w)
              if env[i] == env[i - w:i + w + 1].max() and env[i] > thr[i]]
    return {"bpm": round(60 / period, 2), "periode": round(float(period), 4), "phase": round(float(phase), 4),
            "temps": [round(float(b), 3) for b in beats],
            "attaques": [{"t": a, "force": f} for a, f in onsets]}


def load(path: Path) -> np.ndarray:
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-f", "f32le", "-ac", "2", "-ar", str(SR), "-"],
                         capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).copy()


def main() -> None:
    if sys.argv[1:] == ["--sons"]:
        for n in SFX:
            gen_sfx(n)
        return
    slug = sys.argv[1]
    ep = ROOT / "episodes" / slug
    conf = json.loads((ep / "intro" / "intro.json").read_text(encoding="utf-8"))
    if "--temps" in sys.argv:
        if not conf.get("musique") or not conf.get("musique_duree"):
            sys.exit("✗ --temps demande « musique » et « musique_duree » dans intro.json")
        mfile, length = music_file(ep, conf, 0)
        mfile.parent.mkdir(parents=True, exist_ok=True)
        gen_music(conf["musique"], length, mfile, conf.get("musique_plan"))
        a = analyse(mfile)
        off = float(conf.get("musique_decalage", 0))          # silence de tête retiré : 1er coup sur la 1re image
        if off:
            a["phase"] = round((a["phase"] - off) % a["periode"], 4)
            a["temps"] = [round(t - off, 3) for t in a["temps"] if t >= off]
            a["attaques"] = [{**o, "t": round(o["t"] - off, 3)} for o in a["attaques"] if o["t"] >= off - 0.02]
            a["attaques"] = [{**o, "t": max(0.0, o["t"])} for o in a["attaques"]]
        a["musique"] = mfile.name
        a["decalage"] = off
        (ep / "intro" / "temps.json").write_text(json.dumps(a, ensure_ascii=False, indent=1), encoding="utf-8")
        # courbe d'énergie (pas de 0,25 s, après décalage) : repérer les creux et vérifier que ça tient jusqu'au bout
        m = load(mfile)[int(off * SR):].mean(axis=1)
        w = int(0.25 * SR)
        rms = [float(np.sqrt((m[i:i + w] ** 2).mean())) for i in range(0, len(m) - w, w)]
        top = max(rms) or 1
        print("énergie :")
        for k, r in enumerate(rms):
            print(f"  {k * 0.25:5.2f} s {'#' * int(40 * r / top)}")
        fortes = sorted(a["attaques"], key=lambda o: -o["force"])[:8]
        print(f"✓ temps : {a['bpm']} BPM, {len(a['temps'])} temps, {len(a['attaques'])} attaques ; "
              f"plus fortes : {', '.join(f'{o['t']:.2f}' for o in sorted(fortes, key=lambda o: o['t']))} s")
        return
    b = ep / "motion" / "build" / "intro"
    ev = json.loads((b / "evenements.json").read_text(encoding="utf-8"))
    dur = ev["duree"]
    for n in {e["son"] for e in ev["sons"]}:
        if n not in SFX:
            sys.exit(f"✗ bruitage inconnu « {n} » (possibles : {', '.join(SFX)})")
        gen_sfx(n)

    mix = np.zeros((int(dur * SR), 2), dtype=np.float32)
    prompt = conf.get("musique", "")
    if prompt:
        mfile, length = music_file(ep, conf, dur)
        mfile.parent.mkdir(parents=True, exist_ok=True)
        gen_music(prompt, length, mfile, conf.get("musique_plan"))
        m = load(mfile)[int(float(conf.get("musique_decalage", 0)) * SR):][: len(mix)]
        m *= 10 ** (conf.get("musique_db", -4) / 20)
        mix[: len(m)] += m
    for e in ev["sons"]:
        s = load(SONS / f"{e['son']}.mp3") * 10 ** (e.get("db", 0) / 20)
        i = int(e["t"] * SR)
        if i >= len(mix):
            continue
        n = min(len(s), len(mix) - i)
        mix[i:i + n] += s[:n]
    # fondu de sortie (0,4 s) : l'épisode enchaîne juste après
    f = int(0.4 * SR)
    mix[-f:] *= np.linspace(1, 0, f, dtype=np.float32)[:, None]
    raw = b / "intro_brut.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", str(raw)],
                   input=mix.tobytes(), check=True)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", str(raw), "-af",
                        "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
    i0 = r.stderr.rindex("{")
    meas = json.loads(r.stderr[i0:r.stderr.index("}", i0) + 1])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(raw), "-af",
                    f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={meas['input_i']}:measured_TP={meas['input_tp']}"
                    f":measured_LRA={meas['input_lra']}:measured_thresh={meas['input_thresh']}:linear=true",
                    "-ar", str(SR), "-ac", "2", str(b / "intro.wav")], check=True)
    raw.unlink()
    print(f"✓ son de l'intro : {len(ev['sons'])} bruitages{', musique' if prompt else ''}, -14 LUFS")


if __name__ == "__main__":
    main()
