"""
Turns the two brand logos into web assets in public/brand/.

  assets/logos/justice-art.jpg   (JA + pencil, on solid black)
  assets/logos/justice-media.png (camera + JUSTICE MEDIA, transparent)

Justice Art sits on black, so black is keyed out: alpha comes from brightness
and colour is un-premultiplied, which keeps the soft gold glow edges clean.
Both are trimmed to their content and written as WebP + PNG.
The favicon (and apple-touch icon) uses the Justice Art mark on black.

Usage:  python3 -I scripts/process-logos.py
Requires Pillow + numpy.
"""

import os

import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'logos')
OUT = os.path.join(ROOT, 'public', 'brand')
PUB = os.path.join(ROOT, 'public')


def key_black(img: Image.Image) -> Image.Image:
    rgb = np.asarray(img.convert('RGB')).astype(np.float32) / 255.0
    a = np.clip((rgb.max(axis=2) - 0.06) / 0.94, 0, 1)  # crush near-black JPEG noise
    col = np.clip(rgb / np.maximum(a, 1e-4)[..., None], 0, 1)
    out = np.dstack([col, a]) * 255
    return Image.fromarray(out.astype(np.uint8), 'RGBA')


def trim(img: Image.Image, pad: int = 0) -> Image.Image:
    alpha = np.asarray(img.getchannel('A'))
    ys, xs = np.nonzero(alpha > 8)
    box = (max(xs.min() - pad, 0), max(ys.min() - pad, 0),
           min(xs.max() + 1 + pad, img.width), min(ys.max() + 1 + pad, img.height))
    return img.crop(box)


def save(img: Image.Image, name: str, height: int) -> None:
    w = round(img.width * height / img.height)
    r = img.resize((w, height), Image.LANCZOS)
    r.save(os.path.join(OUT, f'{name}.webp'), 'WEBP', quality=90, method=6)
    r.save(os.path.join(OUT, f'{name}.png'), optimize=True)
    print(f'{name}: {w}x{height}')


def main() -> None:
    os.makedirs(OUT, exist_ok=True)

    art = trim(key_black(Image.open(os.path.join(SRC, 'justice-art.jpg'))), 4)
    media = Image.open(os.path.join(SRC, 'justice-media.png')).convert('RGBA')
    media = trim(media.resize((media.width // 4, media.height // 4), Image.LANCZOS), 4)
    save(art, 'justice-art', 320)
    save(media, 'justice-media', 320)

    # favicon: JA mark centred on black, square
    for size, fname in ((64, 'favicon.png'), (180, 'apple-touch-icon.png')):
        canvas = Image.new('RGBA', (size, size), (0, 0, 0, 255))
        inner = round(size * 0.9)
        scale = inner / max(art.width, art.height)
        m = art.resize((round(art.width * scale), round(art.height * scale)), Image.LANCZOS)
        canvas.alpha_composite(m, ((size - m.width) // 2, (size - m.height) // 2))
        canvas.convert('RGB').save(os.path.join(PUB, fname), optimize=True)
        print(fname)


if __name__ == '__main__':
    main()
