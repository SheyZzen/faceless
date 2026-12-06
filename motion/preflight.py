"""Contrôle complet AVANT le rendu final, pour ne rendre la vidéo qu'une seule fois.

    python motion/preflight.py <slug>              contrôles + planches d'images à relire
    python motion/preflight.py <slug> --valider    après relecture des planches : autorise le rendu

Le rendu complet (render.mjs sans --from/--to) refuse de démarrer si la validation ne correspond pas
exactement aux fichiers actuels (scènes, moteur, timeline, musiques, config) : toute modification après
la validation oblige à relancer ce contrôle.

Ce qui est vérifié :
  1. timeline à jour (reconstruite si la voix ou config.json ont changé)
  2. tous les repères c("…") existent dans la transcription
  3. une image toutes les 0,4 s se dessine sans erreur (render.mjs --check)
  4. toutes les musiques et tous les bruitages utilisés existent
  5. trous de musique (> 2 s) signalés
  6. shorts.json : 2 à 3 Shorts, au moins 1 vertical natif, repères trouvés, durée 15-60 s
  7. textes affichés à l'écran extraits dans build/preflight/textes.txt (relecture orthographe)
  8. planches d'images (1 image / 2,5 s + milieu de chaque transition) dans build/preflight/
  8b. intro (si intro/intro.json) : images présentes et créditées, planche_intro.jpg, textes ajoutés à textes.txt
  9. estimation de la durée du rendu et de la taille du fichier final
"""

from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

for _s in (sys.stdout, sys.stderr):   # Windows : ✓, é… affichés sans erreur même quand la sortie est redirigée
    if hasattr(_s, "reconfigure"):
        _s.reconfigure(encoding="utf-8", errors="replace")

ROOT = Path(__file__).resolve().parent.parent
MOTION = ROOT / "motion"


def fail(msg: str) -> None:
    print(f"\n✗ {msg}")
    sys.exit(1)


def ok(msg: str) -> None:
    print(f"✓ {msg}")


def warn(msg: str) -> None:
    print(f"⚠ {msg}")


def inputs_hash(ep: Path) -> str:
    """Empreinte des fichiers qui déterminent le rendu (même calcul dans render.mjs)."""
    m = ep / "motion"
    files = sorted(p.name for p in m.glob("*.js"))
    paths = [m / f for f in files] + [MOTION / "engine.js", MOTION / "map.js", MOTION / "kit.js", MOTION / "m3d.js",
                                      m / "build" / "timeline.json", m / "audio.json", ep / "config.json"]
    clips = m / "clips"
    if clips.is_dir():                                   # plans 3D réalistes (même liste que motion/clips.mjs)
        paths += [d / "info.json" for d in sorted(clips.iterdir(), key=lambda d: d.name) if (d / "info.json").exists()]
    h = hashlib.sha256()
    for p in paths:
        h.update(p.name.encode() + b"\0")
        h.update(p.read_bytes() if p.exists() else b"")
    return h.hexdigest()


def norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s)
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn").lower().replace("œ", "oe")
    return " ".join(re.findall(r"[a-z0-9]+", s))


def run(cmd: list[str], **kw) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, cwd=ROOT, text=True, capture_output=True, **kw)


def main() -> None:
    if len(sys.argv) < 2:
        fail("usage : python motion/preflight.py <slug> [--valider] [--pas 2.5]")
    slug = sys.argv[1]
    ep = ROOT / "episodes" / slug
    mdir, build = ep / "motion", ep / "motion" / "build"
    pre = build / "preflight"
    pre.mkdir(parents=True, exist_ok=True)
    stamp = pre / "valide.json"
    state = pre / "etat.json"

    if "--valider" in sys.argv:
        if not state.exists():
            fail("lancez d'abord : python motion/preflight.py " + slug)
        st = json.loads(state.read_text(encoding="utf-8"))
        if not st.get("ok"):
            fail("le dernier contrôle a échoué : corrigez puis relancez-le")
        if st["hash"] != inputs_hash(ep):
            fail("des fichiers ont changé depuis le dernier contrôle : relancez-le")
        stamp.write_text(json.dumps(st, indent=1), encoding="utf-8")
        ok("validation enregistrée : le rendu complet est autorisé (node motion/render.mjs " + slug + ")")
        return

    step = float(next((sys.argv[i + 1] for i, a in enumerate(sys.argv) if a == "--pas"), 2.5))
    if stamp.exists():
        stamp.unlink()                                   # un nouveau contrôle annule la validation précédente
    state.write_text(json.dumps({"ok": False}), encoding="utf-8")

    # 1. timeline à jour
    tl_path = build / "timeline.json"
    deps = [ep / "config.json", *sorted((ep / "audio").glob("*.mp3"))]
    if not tl_path.exists() or any(d.exists() and d.stat().st_mtime > tl_path.stat().st_mtime for d in deps):
        r = run([sys.executable, "motion/build_timeline.py", slug])
        if r.returncode:
            fail("build_timeline a échoué :\n" + r.stdout + r.stderr)
        ok("timeline reconstruite (voix ou config.json modifiées)")
    else:
        ok("timeline à jour")
    tl = json.loads(tl_path.read_text(encoding="utf-8"))
    scene_txt = {s["id"]: " " + norm(" ".join(w["w"] for w in s["words"])) + " " for s in tl["scenes"]}
    starts = {s["id"]: s["start"] for s in tl["scenes"]}

    # 2. repères
    r = run(["node", "motion/cuecheck.mjs", slug])
    if "tous les repères sont trouvés" not in r.stdout:
        fail("repères introuvables :\n" + r.stdout + r.stderr)
    ok("tous les repères c(\"…\") existent")

    # 3. dessin de toute la vidéo (1 image / 0,4 s) + export des événements audio
    r = run(["node", "motion/render.mjs", slug, "--check"], timeout=1800)
    if r.returncode:
        fail("erreurs de dessin :\n" + (r.stdout + r.stderr)[-3000:])
    ok(r.stdout.strip().splitlines()[-1])
    ev = json.loads((build / "audio_events.json").read_text(encoding="utf-8"))
    total = ev["end"] + ev["tail"]

    # 4. musiques et bruitages présents ("music": false dans config.json = pas de musique de fond)
    if json.loads((ep / "config.json").read_text(encoding="utf-8")).get("music") is False:
        if ev["music"]:
            warn(f"config.json : \"music\": false, mais {len(ev['music'])} appels M.music() dans les scènes (ignorés au mixage)")
        ok("pas de musique de fond (choix de l'auteur) : voix + bruitages seulement")
        ev["music"] = []
    miss = sorted({f"music/{m['track']}.mp3" for m in ev["music"] if not (build / "audio" / "music" / f"{m['track']}.mp3").exists()}
                  | {f"sfx/{s['name']}.mp3" for s in ev["sfx"] if not (build / "audio" / "sfx" / f"{s['name']}.mp3").exists()})
    if miss:
        fail("fichiers audio manquants (python motion/gen_audio.py " + slug + ") : " + ", ".join(miss))
    ok(f"{len({m['track'] for m in ev['music']})} musiques et {len({s['name'] for s in ev['sfx']})} bruitages présents")

    # 5. trous de musique (sauf si l'épisode est livré sans musique de fond : "music": false dans config.json)
    iv = sorted((m["t0"], m["t1"]) for m in ev["music"])
    gaps, cur = [], 0.0
    for a, b in iv:
        if a - cur > 2.0:
            gaps.append((cur, a))
        cur = max(cur, b)
    if total - cur > 2.0:
        gaps.append((cur, total))
    for a, b in gaps if ev["music"] else []:
        warn(f"pas de musique de {a:.1f} s à {b:.1f} s ({b - a:.1f} s) — voulu ?")
    if ev["music"] and not gaps:
        ok("musique continue (aucun trou > 2 s)")

    # 5b. plans 3D réalistes (Blender) utilisés par M.clip : rendus et complets
    ia_used = []
    used = sorted({n for f in mdir.glob("*.js") for n in re.findall(r"M\.clip\(\s*\w+\s*,\s*[\"'`]([^\"'`]+)", f.read_text(encoding="utf-8"))})
    for n in used:
        inf = mdir / "clips" / n / "info.json"
        if not inf.exists():
            fail(f"plan « {n} » absent : python motion/blender_rendu.py episodes/{slug}/motion/3d/{n}.py "
                 f"(3D) ou python tools/import_clip.py {slug} {n} <vidéo IA> (Higgsfield)")
            continue
        i = json.loads(inf.read_text(encoding="utf-8"))
        if i.get("ia"):
            ia_used.append(n)
        if i.get("attendues") and i["images"] < i["attendues"]:
            fail(f"plan 3D « {n} » incomplet ({i['images']}/{i['attendues']} images) : relancer blender_rendu.py (reprise)")
        if i.get("res", 100) < 100:
            warn(f"plan 3D « {n} » rendu à {i['res']} % (aperçu) : refaire en --res 100 pour la vidéo finale")
    if used:
        ok(f"plans pré-rendus prêts : {', '.join(used)}")
    if ia_used:
        warn(f"plans générés par IA : {', '.join(ia_used)} — à la mise en ligne, cocher « contenu modifié ou "
             f"synthétique » si le plan paraît réaliste, et le mentionner dans la description")

    # 6. Shorts
    sj = mdir / "shorts.json"
    if not sj.exists():
        fail("shorts.json manquant (2 à 3 Shorts, dont au moins 1 vertical natif)")
    shorts = json.loads(sj.read_text(encoding="utf-8"))
    if not 2 <= len(shorts) <= 3:
        warn(f"{len(shorts)} Shorts définis (attendu : 2 à 3)")
    if not any(s.get("native") for s in shorts):
        fail("aucun Short vertical natif (\"native\": true) dans shorts.json")

    def find(sid: str, phrase: str, end: bool) -> float | None:
        words = next(s["words"] for s in tl["scenes"] if s["id"] == sid)
        toks = [(norm(w["w"]).split(), w) for w in words]
        flat = [(t, w) for ts, w in toks for t in ts]
        q = norm(phrase).split()
        for k in range(len(flat) - len(q) + 1):
            if [t for t, _ in flat[k:k + len(q)]] == q:
                return flat[k + len(q) - 1][1]["e"] if end else flat[k][1]["s"]
        return None

    for s in shorts:
        dur = 0.0
        for rg in s["ranges"]:
            a = find(rg["from"][0], rg["from"][1], False)
            b = find(rg["to"][0], rg["to"][1], True)
            if a is None or b is None:
                fail(f"Short « {s['id']} » : repère introuvable ({rg['from'][1] if a is None else rg['to'][1]})")
            dur += b - a + rg.get("pre", 0.3) + rg.get("post", 0.5)
        if s.get("native"):
            nd = mdir / "shorts" / s["id"]
            if not nd.exists() or not list(nd.glob("*.js")):
                fail(f"Short natif « {s['id']} » : aucune scène dans {nd.relative_to(ROOT)}")
        if not 15 <= dur <= 60:
            warn(f"Short « {s['id']} » : {dur:.0f} s (viser 15 à 60 s)")
        long_title = [l for l in s["title"] if len(l.replace("*", "")) > 26]
        if long_title:
            warn(f"Short « {s['id']} » : titre long, il sera réduit ({long_title[0]})")
    ok(f"{len(shorts)} Shorts définis, dont {sum(bool(s.get('native')) for s in shorts)} vertical natif")

    # 7. textes à l'écran
    texts = []
    for f in sorted(mdir.glob("[0-9][0-9]_*.js")) + sorted((mdir / "shorts").glob("*/*.js")):
        for m in re.finditer(r'M\.(?:txt|words|chars|big|stampTxt|head|person|rappel)\(ctx,[^"]*?"([^"]{2,})"', f.read_text(encoding="utf-8")):
            texts.append(f"{f.relative_to(mdir)} : {m.group(1)}")
    (pre / "textes.txt").write_text("\n".join(texts) + "\n", encoding="utf-8")
    ok(f"{len(texts)} textes à l'écran → {(pre / 'textes.txt').relative_to(ROOT)} (relire l'orthographe)")

    # 8. planches d'images
    for old in pre.glob("planche_*.png"):
        old.unlink()
    ts = [round(i * step, 2) for i in range(int(total / step) + 1)]
    cuts = [round(c["t0"] + c["dur"] / 2, 2) for c in ev["cuts"] if c["dur"] > 0]
    r = run(["node", "motion/render.mjs", slug, "--stills", ",".join(map(str, sorted(set(ts + cuts))))], timeout=3600)
    if r.returncode:
        fail("images fixes : " + (r.stdout + r.stderr)[-2000:])
    from PIL import Image, ImageDraw
    stills = build / "stills"

    def sheet(times: list[float], name: str, label=lambda t: f"{t:.1f} s") -> int:
        cols, rows, W, H = 4, 5, 480, 270
        n = 0
        for k in range(0, len(times), cols * rows):
            im = Image.new("RGB", (cols * W, rows * H))
            d = ImageDraw.Draw(im)
            for i, t in enumerate(times[k:k + cols * rows]):
                p = stills / f"t{t:07.2f}.png"
                x, y = (i % cols) * W, (i // cols) * H
                im.paste(Image.open(p).convert("RGB").resize((W, H)), (x, y))
                d.rectangle([x, y, x + 74, y + 16], fill="black")
                d.text((x + 4, y + 2), label(t), fill="yellow")
            n += 1
            im.save(pre / f"planche_{name}_{n:02d}.png")
        return n

    n1 = sheet(ts, "video")
    n2 = sheet(cuts, "transitions")
    ok(f"{n1} planches de la vidéo (1 image / {step} s) + {n2} planches des transitions → {pre.relative_to(ROOT)}/")

    # 8b. intro de l'épisode
    ij = ep / "intro" / "intro.json"
    if ij.exists():
        conf = json.loads(ij.read_text(encoding="utf-8"))
        plans = conf.get("plans", []) + ([conf["titre"]] if conf.get("titre") else [])
        cred_f = ep / "intro" / "credits.json"
        cred = json.loads(cred_f.read_text(encoding="utf-8")) if cred_f.exists() else {}
        sans = sorted({i for p in plans for i in (p.get("rafale") or [p.get("image")]) if i and i not in cred})
        if sans:
            fail(f"intro : images sans crédit (à prendre avec tools/intro_images.py garder) : {', '.join(sans)}")
        r = run(["node", "motion/intro.mjs", slug, "--planche"], timeout=600)
        if r.returncode:
            fail("intro : " + (r.stdout + r.stderr)[-2000:])
        (pre / "planche_intro.jpg").write_bytes((build / "intro" / "planche.jpg").read_bytes())
        with (pre / "textes.txt").open("a", encoding="utf-8") as f:
            f.writelines(f"intro : {p.get('surtitre', '') + ' / ' if p.get('surtitre') else ''}{p['texte']}\n" for p in plans if p.get("texte"))
        ok(f"intro : {r.stdout.strip().splitlines()[0]} → planche_intro.jpg ; textes ajoutés à textes.txt")

    # 9. estimations
    frames = round(total * tl["fps"])
    crf = 18 if total <= 600 else 20 if total <= 900 else 21
    size = total * (0.39 if crf == 18 else 0.24 if crf == 20 else 0.19)      # Mo/s observés (motion design 1080p)
    ok(f"{frames} images à rendre (~{frames / 17 / 60:.0f} min) ; fichier final estimé ~{size:.0f} Mo en CRF {crf} "
       f"(limite d'envoi : 400 Mio, deliver.py ajuste automatiquement)")

    state.write_text(json.dumps({"ok": True, "hash": inputs_hash(ep), "total_s": total, "frames": frames}, indent=1), encoding="utf-8")
    print("\nÀ FAIRE avant de valider : regarder TOUTES les planches et relire textes.txt.\n"
          f"Puis : python motion/preflight.py {slug} --valider")


if __name__ == "__main__":
    main()
