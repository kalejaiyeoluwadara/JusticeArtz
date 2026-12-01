"""
Turns phone photos of Tosin's drawings into clean, web-ready artwork.

For each original in assets/originals/ it:
  1. straightens perspective / rotation and crops to the drawing (QUAD transform),
  2. converts to neutral greyscale (graphite & charcoal),
  3. flat-fields the lighting: fits a smooth surface to the paper and divides it out,
     so uneven phone lighting and glare become clean even paper,
  4. sets levels (deep blacks, paper white), lightly sharpens,
  5. tints the paper to the site's mat colour,
  6. writes WebP at 1600px and 800px into public/art/.

Usage:  python3 -I scripts/process-art.py [slug ...]
Requires Pillow + numpy.
"""

import math
import os
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'originals')
OUT = os.path.join(ROOT, 'public', 'art')

PAPER = np.array([243, 241, 236], dtype=np.float32)  # warm paper white
INK = np.array([22, 22, 24], dtype=np.float32)       # graphite black


def rect(cx, cy, w, h, a=0.0):
    """Rotated rectangle in percent of the image (centre, size, angle°) -> quad corners."""
    return ('rect', cx, cy, w, h, a)


# quad: TL, TR, BR, BL as (x%, y%) of the source image.
# flat: lighting correction on/off. trim: % shaved after rectifying (l, t, r, b).
# erase: polygons (% of the final image) over blank paper to paint out tape, reflections, fingers.
ART = {
    'pizzle':        dict(src='pizzle.JPG', quad=[(5.5, 25.5), (75, 20), (96.5, 95), (4.5, 98.5)], trim=(7.5, 3, 2, 1)),
    'braids':        dict(src='0cae7166-7df2-44aa-918d-e28f7873f1d3.JPG', quad=rect(50, 55, 79, 83, -7), trim=(3, 1, 1.5, 3.5)),
    'golden-hour':   dict(src='211cce49-f6dd-4ca1-b283-7c6d0933bd36.JPG', quad=[(7.5, 4), (96, 4), (96, 94), (7.5, 94)], flat=False, trim=(1, 1, 1, 1)),
    'study-in-progress': dict(src='33f49351-454b-4a8d-a4f9-c6764cd9c326.JPG', quad=rect(61, 50, 62, 64, -4)),
    'the-guitarist': dict(src='52762c98-52d5-442b-9820-a42212508096.JPG', quad=rect(48, 58, 64.5, 70, 18), erase=[[(0, 52), (22, 52), (22, 82), (0, 82)]]),
    'mama':          dict(src='57e38922-6ccd-4703-b542-88a50a715b86.JPG', quad=[(12, 1), (97, 1), (97, 95), (12, 95)]),
    'gele':          dict(src='5d1b25b0-1d20-46ec-bd4c-ea9f669abdd9.JPG', quad=[(16, 3), (100, 3), (100, 97), (16, 97)]),
    'smile':         dict(src='c2e3205b-e358-499e-ba5a-e74c9333e49f.JPG', quad=[(10, 15.5), (78.5, 15.5), (100, 83), (13.5, 96.5)], trim=(1, 1, 4, 2), erase=[[(0, 44), (11, 44), (11, 58), (0, 58)]]),
    'little-one':    dict(src='d54484ef-b897-4227-8b1f-84ee96c530eb.JPG', quad=[(2, 14), (91, 14), (91, 100), (2, 100)], erase=[[(70, 0), (100, 0), (100, 24)]]),
    'grace':         dict(src='d87d7791-0b73-4465-bd3a-1d314d8abb1b.JPG', quad=[(2, 10), (94, 19.5), (90, 93), (1, 92)], trim=(1, 2, 2, 2)),
    'the-family':    dict(src='db67ac03-37d1-4c18-a7a3-159017d48705.JPG', quad=[(1.5, 6.5), (96.5, 20.5), (96.5, 82.5), (1.5, 94.5)], trim=(1, 1.5, 1, 1.5)),
    'joy':           dict(src='eeb6a094-fec0-4ca4-b921-c78db6703a26.JPG', quad=[(21, 9), (80, 7), (78, 87), (14, 87.5)], trim=(1.5, 1, 1.5, 1)),
    'the-graduate':  dict(src='efa0964c-bac1-4bf6-9817-34a29433cf89.JPG', quad=[(22, 6.5), (86, 11), (85, 99), (10.5, 99)], trim=(1, 1, 1, 0)),
    'afro-puff':     dict(src='f100e33f-6995-4ed1-895d-209882400349.JPG', quad=[(8, 6.5), (74, 13.5), (98.5, 86), (3, 94.5)], trim=(7, 4, 2.5, 1.5), erase=[[(40, 0), (100, 0), (100, 10)]]),
}

# Photo of Tosin at work: kept in colour, only cropped and lightly graded.
PROCESS = {'process': dict(src='bcbfd2c9-e89f-416f-9673-dc4a4ce8857b.JPG', box=(0, 14, 100, 100))}


def quad_px(spec, w, h):
    if spec[0] == 'rect':
        _, cx, cy, rw, rh, a = spec
        cx, cy, rw, rh = cx * w / 100, cy * h / 100, rw * w / 100, rh * h / 100
        t = math.radians(a)
        u = (math.cos(t), math.sin(t))
        v = (-math.sin(t), math.cos(t))
        pts = [(-1, -1), (1, -1), (1, 1), (-1, 1)]
        return [(cx + sx * u[0] * rw / 2 + sy * v[0] * rh / 2, cy + sx * u[1] * rw / 2 + sy * v[1] * rh / 2) for sx, sy in pts]
    return [(x * w / 100, y * h / 100) for x, y in spec]


def rectify(im, quad):
    tl, tr, br, bl = quad
    dist = lambda p, q: math.hypot(p[0] - q[0], p[1] - q[1])
    ow = round(max(dist(tl, tr), dist(bl, br)))
    oh = round(max(dist(tl, bl), dist(tr, br)))
    data = [*tl, *bl, *br, *tr]  # PIL QUAD order: NW, SW, SE, NE
    return im.transform((ow, oh), Image.QUAD, data, resample=Image.BICUBIC)


def trim(im, t):
    l, tp, r, b = t
    w, h = im.size
    return im.crop((round(w * l / 100), round(h * tp / 100), round(w * (1 - r / 100)), round(h * (1 - b / 100))))


def flat_field(g):
    """Divide out a quadratic lighting surface fitted to paper-like blocks."""
    h, w = g.shape
    n = 24
    bh, bw = h // n, w // n
    xs, ys, vs = [], [], []
    for j in range(n):
        for i in range(n):
            blk = g[j * bh:(j + 1) * bh, i * bw:(i + 1) * bw]
            xs.append((i + 0.5) / n)
            ys.append((j + 0.5) / n)
            vs.append(np.percentile(blk, 92))
    xs, ys, vs = map(np.array, (xs, ys, vs))
    keep = vs > np.percentile(vs, 45)  # only blocks that are mostly paper
    X = np.stack([np.ones_like(xs), xs, ys, xs * xs, ys * ys, xs * ys], 1)
    coef, *_ = np.linalg.lstsq(X[keep], vs[keep], rcond=None)
    gx, gy = np.meshgrid(np.linspace(0, 1, w), np.linspace(0, 1, h))
    bg = coef[0] + coef[1] * gx + coef[2] * gy + coef[3] * gx * gx + coef[4] * gy * gy + coef[5] * gx * gy
    bg = np.clip(bg, np.percentile(vs[keep], 5) * 0.7, 255)
    return g / bg * 235


def tone(im, flat=True):
    g = np.asarray(ImageOps.grayscale(im), dtype=np.float32)
    if flat:
        g = flat_field(g)
    lo, hi = np.percentile(g, 0.6), np.percentile(g, 96 if flat else 99.5)
    g = np.clip((g - lo) / max(hi - lo, 1), 0, 1)
    g = g ** 1.08  # a touch more depth in the mid-tones
    out = Image.fromarray((g * 255).astype(np.uint8))
    out = out.filter(ImageFilter.UnsharpMask(radius=1.4, percent=55, threshold=2))
    g = np.asarray(out, dtype=np.float32)[..., None] / 255
    rgb = INK + (PAPER - INK) * g
    return Image.fromarray(rgb.astype(np.uint8), 'RGB')


def erase(im, polys):
    w, h = im.size
    mask = Image.new('L', im.size, 0)
    d = ImageDraw.Draw(mask)
    for poly in polys:
        d.polygon([(x * w / 100, y * h / 100) for x, y in poly], fill=255)
    mask = mask.filter(ImageFilter.GaussianBlur(max(w, h) / 200))
    paper = Image.new('RGB', im.size, tuple(int(c) for c in PAPER))
    return Image.composite(paper, im, mask)


def save(im, slug):
    os.makedirs(OUT, exist_ok=True)
    for size, suffix in ((1600, ''), (800, '-800')):
        c = im.copy()
        c.thumbnail((size, size), Image.LANCZOS)
        c.save(os.path.join(OUT, f'{slug}{suffix}.webp'), 'WEBP', quality=84, method=6)
    return im.size


def main(only):
    for slug, cfg in ART.items():
        if only and slug not in only:
            continue
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, cfg['src']))).convert('RGB')
        im = rectify(im, quad_px(cfg['quad'], *im.size))
        if 'trim' in cfg:
            im = trim(im, cfg['trim'])
        im = tone(im, cfg.get('flat', True))
        if 'erase' in cfg:
            im = erase(im, cfg['erase'])
        w, h = save(im, slug)
        print(f'{slug:20s} {w}x{h}  ratio {w / h:.3f}')
    for slug, cfg in PROCESS.items():
        if only and slug not in only:
            continue
        im = ImageOps.exif_transpose(Image.open(os.path.join(SRC, cfg['src']))).convert('RGB')
        w, h = im.size
        l, t, r, b = cfg['box']
        im = im.crop((w * l // 100, h * t // 100, w * r // 100, h * b // 100))
        im = ImageOps.autocontrast(im, cutoff=0.5)
        w, h = save(im, slug)
        print(f'{slug:20s} {w}x{h}  ratio {w / h:.3f}')


if __name__ == '__main__':
    main(set(sys.argv[1:]))
