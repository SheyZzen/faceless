"""Génère la voix off scène par scène avec ElevenLabs (timings inclus pour les sous-titres).

    python tools/voiceover.py --list-voices            # choisir une voix
    python tools/voiceover.py zara --dry-run           # compte les caractères (coût)
    python tools/voiceover.py zara                     # génère audio/NN.mp3 + NN.json
    python tools/voiceover.py zara --only 03           # régénère une scène

Cache : une scène dont le texte et la voix n'ont pas changé n'est pas régénérée.
"""

from __future__ import annotations

import argparse
import base64
import json
import sys

import requests

from common import elevenlabs_key, episode_dir, load_config, parse_script, text_hash

API = "https://api.elevenlabs.io/v1"


def headers() -> dict:
    return {"xi-api-key": elevenlabs_key(), "Content-Type": "application/json"}


def list_voices() -> None:
    r = requests.get(f"{API}/voices", headers=headers(), timeout=60)
    r.raise_for_status()
    for v in r.json().get("voices", []):
        lab = v.get("labels") or {}
        desc = ", ".join(x for x in (lab.get("gender"), lab.get("age"), lab.get("accent"),
                                      lab.get("description") or lab.get("descriptive"),
                                      lab.get("use_case") or lab.get("use case")) if x)
        print(f"{v['voice_id']}  {v['name']:<28} [{v.get('category', '')}] {desc}")
    print("\nCopiez l'identifiant choisi dans \"voice_id\" de config.json (ou channel.json).")


def tts(text: str, cfg: dict, prev_text: str, next_text: str) -> dict:
    body = {
        "text": text,
        "model_id": cfg["tts_model"],
        "voice_settings": cfg["voice_settings"],
        "previous_text": prev_text[-300:] or None,
        "next_text": next_text[:300] or None,
    }
    r = requests.post(
        f"{API}/text-to-speech/{cfg['voice_id']}/with-timestamps",
        params={"output_format": "mp3_44100_128"},
        headers=headers(), json=body, timeout=600,
    )
    if r.status_code != 200:
        raise SystemExit(f"ElevenLabs {r.status_code} : {r.text[:400]}")
    return r.json()


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("episode", nargs="?")
    ap.add_argument("--list-voices", action="store_true")
    ap.add_argument("--dry-run", action="store_true", help="compter les caractères sans rien générer")
    ap.add_argument("--only", help="numéro de scène à (re)générer, ex. 03")
    ap.add_argument("--force", action="store_true", help="ignorer le cache")
    a = ap.parse_args()

    if a.list_voices:
        return list_voices()
    if not a.episode:
        ap.error("épisode requis")

    ep = episode_dir(a.episode)
    cfg = load_config(ep)
    script = parse_script(ep / "script.md")
    scenes = script["scenes"]
    if not scenes:
        raise SystemExit("aucune scène avec du texte dans script.md")

    total = sum(len(s["text"]) for s in scenes)
    words = sum(len(s["text"].split()) for s in scenes)
    print(f"{len(scenes)} scènes, {words} mots, {total} caractères "
          f"(≈ {words / 150:.1f} min de narration à 150 mots/min)")
    if a.dry_run:
        return
    if not cfg.get("voice_id"):
        raise SystemExit("voice_id manquant dans config.json — lancez --list-voices")

    audio = ep / "audio"
    audio.mkdir(exist_ok=True)
    used = 0
    for i, sc in enumerate(scenes):
        if a.only and sc["id"] != a.only.zfill(2):
            continue
        h = text_hash(sc["text"], cfg["voice_id"], cfg["tts_model"], json.dumps(cfg["voice_settings"]))
        meta_path = audio / f"{sc['id']}.json"
        mp3 = audio / f"{sc['id']}.mp3"
        if not a.force and mp3.exists() and meta_path.exists():
            meta = json.loads(meta_path.read_text())
            if meta.get("source") == "recorded":
                print(f"  [{sc['id']}] voix enregistrée ({meta.get('from', '')}) — conservée")
                continue
            if meta.get("hash") == h:
                print(f"  [{sc['id']}] en cache")
                continue
        prev_t = scenes[i - 1]["text"] if i > 0 else ""
        next_t = scenes[i + 1]["text"] if i + 1 < len(scenes) else ""
        print(f"  [{sc['id']}] {sc['label']} — {len(sc['text'])} car.", flush=True)
        res = tts(sc["text"], cfg, prev_t, next_t)
        mp3.write_bytes(base64.b64decode(res["audio_base64"]))
        meta_path.write_text(json.dumps({
            "hash": h, "text": sc["text"],
            "alignment": res.get("alignment") or res.get("normalized_alignment"),
        }, ensure_ascii=False), encoding="utf-8")
        used += len(sc["text"])
    print(f"terminé — {used} caractères consommés")


if __name__ == "__main__":
    sys.exit(main())
