# Grade + optional text. Usage: python3 compose.py render.png outdir
import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
src, outdir = sys.argv[1], sys.argv[2]
base = Image.open(src).convert('RGB').resize((3840, 2160), Image.LANCZOS)
W, H = base.size; k = W / 1280
a = np.asarray(base).astype(np.float32) / 255
yy, xx = np.mgrid[0:H, 0:W]
d = np.sqrt(((xx - W * .5) / (W * .7)) ** 2 + ((yy - H * .45) / (H * .75)) ** 2)
a *= np.clip(1.12 - .5 * d ** 2, .35, 1)[..., None]
a += np.random.default_rng(2).standard_normal((H, W, 1)) * .012
base = Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8))
F = '/usr/share/fonts/opentype/inter/InterDisplay-Black.otf'
f1 = ImageFont.truetype(F, int(76 * k))
def draw(dr, white=(255, 255, 255, 255), red=(255, 38, 38, 255)):
    X = int(46 * k)
    dr.text((X, int(70 * k)), 'TOUS', font=f1, fill=white)
    dr.text((X, int(150 * k)), 'ACCROS ?', font=f1, fill=red)
def layer(fn):
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); fn(ImageDraw.Draw(L)); return L
def save(im, tag):
    for name, w, q in [('4k', 3840, 90), ('1440p', 2560, 92), ('720p', 1280, 92)]:
        o = im if w == 3840 else im.resize((w, w * 9 // 16), Image.LANCZOS)
        o.save(f'{outdir}/miniature{tag}_{name}.jpg', quality=q, optimize=True, subsampling=0)
    im.resize((1280, 720), Image.LANCZOS).save(f'{outdir}/miniature{tag}_720p.png', optimize=True)
save(base, '_sans-texte')
sh = layer(lambda dr: draw(dr, (0, 0, 0, 240), (0, 0, 0, 240))).filter(ImageFilter.GaussianBlur(16 * k))
im = Image.alpha_composite(base.convert('RGBA'), sh)
im = Image.alpha_composite(im, layer(draw)).convert('RGB')
save(im, '_texte')
print('ok')
