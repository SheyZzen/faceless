"""Génère les cartons graphiques d'un épisode (PNG 1920×1080) depuis episodes/<slug>/cards.json.

    python tools/cards.py coca-cola

cards.json : {"nom": {"style": "...", ...}, ...} → assets/cards/nom.png
Styles :
  title   {"label": "RÈGLE N°1", "text": "Ne fabrique rien"}
  score   {"label": "SCORE", "text": "9 / jour", "note": "1886"}
  rappel  {"text": "C'est de l'eau sucrée.", "note": "Avec un passeport, maintenant."}
  fact    {"text": "64 usines", "note": "expédiées à l'étranger pendant la guerre"}
  quote   {"text": "« à portée de main du désir »", "note": "Robert Woodruff"}
  list    {"label": "...", "items": ["...", "..."]}
Dans script.md :  > visuels: file: assets/cards/nom.png @ mots prononcés
Le bas de l'image reste libre pour les sous-titres.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

from common import episode_dir

W, H = 1920, 1080
BG, FG, RED, GREY = (10, 10, 10), (245, 245, 240), (215, 38, 43), (140, 140, 135)
FONT_DIR = Path("/usr/share/fonts/opentype/inter")


def font(weight: str, size: int) -> ImageFont.FreeTypeFont:
    for name in (f"Inter-{weight}.otf", "Inter-Bold.otf"):
        if (FONT_DIR / name).exists():
            return ImageFont.truetype(str(FONT_DIR / name), size)
    return ImageFont.load_default(size)


def wrap(d: ImageDraw.ImageDraw, text: str, f, max_w: int) -> list[str]:
    lines, cur = [], ""
    for word in text.split():
        test = f"{cur} {word}".strip()
        if d.textlength(test, font=f) <= max_w or not cur:
            cur = test
        else:
            lines.append(cur)
            cur = word
    return lines + ([cur] if cur else [])


def fit(d, text: str, weight: str, size: int, max_w: int, max_lines: int):
    while size > 30:
        f = font(weight, size)
        lines = wrap(d, text, f, max_w)
        if len(lines) <= max_lines:
            return f, lines
        size -= 6
    f = font(weight, size)
    return f, wrap(d, text, f, max_w)


def block(d, lines, f, y, color, center=True, gap=1.12):
    for ln in lines:
        w = d.textlength(ln, font=f)
        d.text(((W - w) / 2 if center else 160, y), ln, font=f, fill=color)
        y += f.size * gap
    return y


def frame(d):
    # cadre fin façon interface de jeu
    d.rectangle([60, 60, W - 60, H - 60], outline=(40, 40, 40), width=2)
    for x, y in ((60, 60), (W - 60, 60), (60, H - 60), (W - 60, H - 60)):
        d.rectangle([x - 6, y - 6, x + 6, y + 6], fill=RED)


def render(spec: dict, out: Path) -> None:
    layer = Image.new("RGBA", (W, H * 2), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    st = spec.get("style", "fact")
    label, text, note = spec.get("label", ""), spec.get("text", ""), spec.get("note", "")
    top = 330
    if st in ("title", "score"):
        lf = font("Bold", 46)
        w = d.textlength(label, font=lf)
        d.text(((W - w) / 2, top - 120), label, font=lf, fill=RED)
        d.rectangle([(W - 120) / 2, top - 45, (W + 120) / 2, top - 39], fill=RED)
        f, lines = fit(d, text, "Black", 150 if st == "score" else 120, W - 400, 2)
        y = block(d, lines, f, top, FG)
        if note:
            block(d, wrap(d, note, font("Medium", 48), W - 500), font("Medium", 48), y + 30, GREY)
    elif st == "rappel":
        lf = font("Bold", 52)
        w = d.textlength("RAPPEL :", font=lf)
        d.text(((W - w) / 2, top - 90), "RAPPEL :", font=lf, fill=RED)
        f, lines = fit(d, text, "Black", 110, W - 400, 2)
        y = block(d, lines, f, top, FG)
        if note:
            nf = font("Italic", 56)
            block(d, wrap(d, note, nf, W - 500), nf, y + 30, GREY)
    elif st == "list":
        lf = font("Bold", 46)
        w = d.textlength(label, font=lf)
        d.text(((W - w) / 2, 200), label, font=lf, fill=RED)
        items = spec.get("items", [])
        f = font("Bold", 64 if len(items) <= 4 else 54)
        y = 300
        for it in items:
            lines = wrap(d, it, f, W - 500)
            y = block(d, lines, f, y, FG) + 22
    elif st == "quote":
        f, lines = fit(d, text, "BoldItalic", 96, W - 420, 3)
        y = block(d, lines, f, top - 40, FG)
        if note:
            block(d, [f"— {note}"], font("Medium", 48), y + 30, GREY)
    else:  # fact
        f, lines = fit(d, text, "Black", 140, W - 400, 3)
        y = block(d, lines, f, top - 30, FG)
        if note:
            nf = font("Medium", 50)
            block(d, wrap(d, note, nf, W - 500), nf, y + 30, GREY)
    # contenu centré verticalement au-dessus de la zone des sous-titres
    box = layer.getbbox() or (0, 0, W, 1)
    content = layer.crop((0, box[1], W, box[3]))
    img = Image.new("RGB", (W, H), BG)
    frame(ImageDraw.Draw(img))
    zone_top, zone_bottom = 90, 860
    y = zone_top + max((zone_bottom - zone_top - content.height) // 2, 0)
    img.paste(content, (0, y), content)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out)


def main() -> None:
    if len(sys.argv) < 2:
        raise SystemExit("usage : python tools/cards.py <épisode>")
    ep = episode_dir(sys.argv[1])
    specs = json.loads((ep / "cards.json").read_text(encoding="utf-8"))
    for name, spec in specs.items():
        render(spec, ep / "assets/cards" / f"{name}.png")
    print(f"{len(specs)} cartons → {ep / 'assets/cards'}")


if __name__ == "__main__":
    main()
