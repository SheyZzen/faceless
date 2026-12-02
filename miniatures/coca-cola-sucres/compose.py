# Text + grade over the Blender render. Usage: python3 compose.py render.png outdir
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageEnhance
import numpy as np
src, outdir = sys.argv[1], sys.argv[2]
im = Image.open(src).convert('RGB').resize((3840, 2160), Image.LANCZOS)
W, H = im.size; k = W / 1280
a = np.asarray(im).astype(np.float32) / 255
# vignette
yy, xx = np.mgrid[0:H, 0:W]
d = np.sqrt(((xx - W * .38) / (W * .75)) ** 2 + ((yy - H * .5) / (H * .8)) ** 2)
a *= np.clip(1.15 - .55 * d ** 2, .35, 1)[..., None]
# light grain
a += (np.random.default_rng(1).standard_normal((H, W, 1)) * .012)
im = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
F = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
def text_layer(draw_fn):
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); draw_fn(ImageDraw.Draw(L)); return L
f1 = ImageFont.truetype(F, int(110 * k)); f2 = ImageFont.truetype(F, int(50 * k))
X = int(705 * k)
def draw(dr, white=(255, 255, 255, 255), red=(255, 38, 38, 255)):
    dr.text((X, int(225 * k)), '7 SUCRES', font=f1, fill=white)
    if red[0] == 255:
        w = dr.textlength('PAR CANETTE', font=f2)
        dr.rectangle((X + int(4 * k), int(372 * k), X + int(4 * k) + w + int(36 * k), int(442 * k)), fill=red)
    dr.text((X + int(22 * k), int(377 * k)), 'PAR CANETTE', font=f2, fill=white)
sh = text_layer(lambda dr: draw(dr, (0, 0, 0, 230), (0, 0, 0, 230))).filter(ImageFilter.GaussianBlur(14 * k))
im = Image.alpha_composite(im.convert('RGBA'), sh)
im = Image.alpha_composite(im, text_layer(draw)).convert('RGB')
for name, w, q in [('4k', 3840, 90), ('1440p', 2560, 92), ('720p', 1280, 92)]:
    o = im if w == 3840 else im.resize((w, w * 9 // 16), Image.LANCZOS)
    o.save(f'{outdir}/miniature_{name}.jpg', quality=q, optimize=True, subsampling=0)
    o.save(f'{outdir}/miniature_{name}.png', optimize=True)
print('ok')
