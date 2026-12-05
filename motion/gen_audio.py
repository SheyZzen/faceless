"""Génère musiques et bruitages avec ElevenLabs (Music + Sound Effects). Cache : déjà présent = ignoré.

Les musiques par défaut sont celles de l'épisode Zara. Pour un autre épisode, créer
episodes/<slug>/motion/audio.json : {"music": {"nom": [durée_s, "prompt"]}, "sfx": {"nom": [durée_s, "prompt"]}}
("music" remplace la liste par défaut ; "sfx" s'ajoute aux bruitages génériques).

    python motion/gen_audio.py zara
"""

from __future__ import annotations

import json
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from common import elevenlabs_key  # noqa: E402

API = "https://api.elevenlabs.io/v1"
H = {"xi-api-key": elevenlabs_key()}

BASE = ("Instrumental only, no vocals, no lyrics. Premium business documentary score for YouTube, "
        "modern and minimal, mixed to sit under a voice-over (no busy melody in the mid frequencies). ")
MUSIC = {
    "intro":     (46, "Mysterious, nocturnal, slow tension. Soft dark synth pad, distant piano notes, subtle rain-like textures, "
                      "low pulsing heartbeat bass that builds slowly, ends on a short cinematic swell."),
    "avant":     (56, "Curious, explanatory, steady. Light electronic pulse at 100 bpm, muted plucks, soft kick, "
                      "clean and rhythmic like an explainer documentary about economics."),
    "ortega":    (74, "Nostalgic, warm, mid-century Spain. Gentle nylon guitar and soft piano, warm strings, "
                      "subtle vinyl warmth, hopeful but restrained, slowly building."),
    "idee":      (97, "Smart, driving, innovative. Pulsing arpeggiated synths at 110 bpm, tight percussion, "
                      "sense of a clever machine at work, builds momentum, confident."),
    "ascension": (77, "Ambitious, rising, powerful. Cinematic strings and pulsing synth bass, steady build, "
                      "epic but elegant, sense of global expansion and success."),
    "sombre":    (57, "Dark, cold, serious and respectful. Low drones, sparse melancholic piano, subtle tension, "
                      "slow, investigative journalism mood, no drums."),
    "shein":     (65, "Modern, digital, fast and slightly anxious. Glitchy electronic textures, tight hi-hats, "
                      "deep sub bass, tech-world tension that turns reflective in the last third."),
    "fin":       (36, "Inspiring, reflective, cinematic ending. Warm piano and strings, gentle rise to an emotional "
                      "resolution, final sustained chord, calm and memorable."),
}
SFX = {
    "rain":            (12, "steady night rain falling on a city street, gentle, no thunder"),
    "city_night":      (10, "quiet European city street at night ambience, distant traffic, very subtle"),
    "shutter":         (3.0, "metal roller shop shutter being pulled down and closing"),
    "whoosh_soft":     (1.2, "soft airy cinematic whoosh transition, clean"),
    "whoosh_fast":     (0.8, "fast sharp swoosh transition, short"),
    "impact":          (1.5, "deep cinematic impact hit, short, clean, low boom"),
    "impact_soft":     (1.2, "soft subtle low thud impact for a number appearing"),
    "impact_big":      (2.5, "big cinematic trailer impact boom with tail"),
    "tick_roll":       (1.2, "fast mechanical counter ticking, digits rolling"),
    "riser":           (2.5, "cinematic tension riser building up, ends abruptly"),
    "riser_short":     (1.6, "short tension riser swell"),
    "strike":          (0.7, "marker pen quick strike-through on paper"),
    "swell":           (2.5, "soft orchestral swell, airy"),
    "notification":    (0.8, "modern smartphone app notification ping"),
    "pencil":          (2.5, "pencil sketching quickly on paper"),
    "ship_horn":       (3.0, "distant cargo ship horn at sea"),
    "train":           (4.0, "old steam train passing in the distance, vintage"),
    "stamp":           (0.8, "rubber stamp hitting paper firmly"),
    "typewriter":      (2.0, "vintage typewriter typing a few keys"),
    "cash_register":   (1.2, "shop cash register ding"),
    "sewing":          (6.0, "industrial sewing machines running in a workshop"),
    "camera_flash":    (1.0, "old camera shutter click with flash pop"),
    "stock_bell":      (2.5, "stock exchange opening bell ringing"),
    "gavel":           (1.0, "judge gavel hit, single"),
    "ui_click":        (0.5, "soft digital user interface click"),
    "pop":             (0.5, "soft subtle pop for an icon appearing"),
    "boxes":           (1.5, "cardboard boxes stacking and thudding"),
    "drone_low":       (5.0, "dark low ominous drone, subtle"),
    "glitch":          (0.8, "short digital glitch noise"),
    "store":           (6.0, "busy clothing store ambience, hangers, soft murmurs"),
    "paper":           (0.8, "paper sheet slide"),
    "data":            (1.5, "soft digital data processing beeps"),
    "truck":           (2.5, "delivery truck driving by"),
    "heartbeat":       (3.0, "slow deep heartbeat, cinematic"),
    "crowd":           (5.0, "city crowd walking on a shopping street, ambience"),
}


def gen_music(name, out):
    length, prompt = MUSIC[name]
    r = requests.post(f"{API}/music", headers=H, timeout=900,
                      json={"prompt": BASE + prompt, "music_length_ms": int(length * 1000)})
    if r.status_code != 200:
        return f"musique {name} : {r.status_code} {r.text[:200]}"
    out.write_bytes(r.content)
    return f"musique {name} ok ({length}s)"


def gen_sfx(name, out):
    dur, prompt = SFX[name]
    r = requests.post(f"{API}/sound-generation", headers=H, timeout=300,
                      json={"text": prompt, "duration_seconds": dur, "prompt_influence": 0.55})
    if r.status_code != 200:
        return f"son {name} : {r.status_code} {r.text[:200]}"
    out.write_bytes(r.content)
    return f"son {name} ok"


def main():
    ep_motion = ROOT / "episodes" / sys.argv[1] / "motion"
    custom = ep_motion / "audio.json"            # musiques/bruitages propres à l'épisode
    if custom.exists():
        conf = json.loads(custom.read_text(encoding="utf-8"))
        if "music" in conf:
            MUSIC.clear()
            MUSIC.update({k: tuple(v) for k, v in conf["music"].items()})
        SFX.update({k: tuple(v) for k, v in conf.get("sfx", {}).items()})
    cfg_f = ep_motion.parent / "config.json"
    if cfg_f.exists() and json.loads(cfg_f.read_text(encoding="utf-8")).get("music") is False:
        MUSIC.clear()                            # pas de musique de fond (seule l'intro en a, cf. intro_audio.py)
        print("musique de fond désactivée (config.json) : bruitages seulement")
    d = ep_motion / "build" / "audio"
    (d / "music").mkdir(parents=True, exist_ok=True)
    (d / "sfx").mkdir(parents=True, exist_ok=True)
    jobs = []
    for n in MUSIC:
        f = d / "music" / f"{n}.mp3"
        if not f.exists():
            jobs.append((gen_music, n, f))
    for n in SFX:
        f = d / "sfx" / f"{n}.mp3"
        if not f.exists():
            jobs.append((gen_sfx, n, f))
    print(f"{len(jobs)} fichiers à générer", flush=True)
    with ThreadPoolExecutor(2) as pool:
        for msg in pool.map(lambda j: j[0](j[1], j[2]), jobs):
            print(" ", msg, flush=True)
    json.dump({"music": list(MUSIC), "sfx": list(SFX)}, open(d / "index.json", "w"))


if __name__ == "__main__":
    main()
