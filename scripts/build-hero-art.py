#!/usr/bin/env python3
"""Build the homepage hero artwork files from the client's original.

    python3 scripts/build-hero-art.py [path/to/original.png]

Needs Pillow >= 11.3 (AVIF support) and numpy. Run it again whenever the client
supplies revised artwork (same 3:2 composition); the hero picks the files up as-is.

What it does, and deliberately does not do:
  * The original pixels are kept 1:1 in the full-size file. Nothing is blurred,
    sharpened, recoloured or upscaled.
  * The canvas is extended UPWARD by continuing the diagonal bands (the top edge is
    shear-replicated), so the bands can run up to the header at any hero height.
  * Near-white paper (251-255) is set to pure #FFF so it meets the white page.
  * The floor is feathered into white over the last ~5% (below every product).
  * Output is AVIF at 4:4:4 chroma (no colour subsampling: that is what keeps the
    coloured can labels and fine print crisp) plus a WebP fallback, at several widths.
"""
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "assets/hero-art/original.png"
OUT = ROOT / "public/images/hero"
NAME = "imatec-print-solutions"
EXT_ROWS = 640                      # extra band canvas above the artwork
WIDTHS = [640, 828, 1080, 1280, 1536]  # keep in sync with config/home.ts → hero.art.widths

a = np.asarray(Image.open(SRC).convert("RGB")).astype(np.float64)
H, W, _ = a.shape
assert (W, H) == (1536, 1024), f"expected the 1536x1024 composition, got {W}x{H} (update EXT_ROWS/WIDTHS and the hero aspect ratios)"


def first_band_edge(y: int) -> int:
    row = a[y]
    return int(np.flatnonzero((row[:, 2] - row[:, 0]) > 60)[0])


# Slope of the diagonal bands (px of x per px of y; negative = edge moves left going down).
ys = np.arange(0, 60)
slope = np.polyfit(ys, np.array([first_band_edge(y) for y in ys]), 1)[0]
xi = np.arange(W, dtype=np.float64)


def shift_right(row: np.ndarray, dx: float) -> np.ndarray:
    out = np.empty_like(row)
    for c in range(3):
        out[:, c] = np.interp(xi - dx, xi, row[:, c], left=255.0, right=row[-1, c])
    return out


# De-noised copy of the top edge (rows 0-7 de-sheared onto row 0, median), then
# replicated upward along the diagonal.
ref = np.median(np.stack([shift_right(a[y], -slope * y) for y in range(8)]), axis=0)
ext = np.stack([shift_right(ref, -slope * k) for k in range(EXT_ROWS, 0, -1)])
m = np.concatenate([ext, a], axis=0)

m[m.min(axis=2) >= 251] = 255.0     # pure white paper

y0 = EXT_ROWS + int(H * 0.945)      # feather the floor into the page
t = (np.arange(m.shape[0] - y0) + 1) / (m.shape[0] - y0)
alpha = (t * t * (3 - 2 * t))[:, None, None]
m[y0:] = m[y0:] * (1 - alpha) + 255.0 * alpha

master = Image.fromarray(np.clip(np.rint(m), 0, 255).astype(np.uint8))
OUT.mkdir(parents=True, exist_ok=True)
for w in WIDTHS:
    im = master if w == W else master.resize((w, round(master.height * w / W)), Image.LANCZOS)
    im.save(OUT / f"{NAME}-{w}.avif", quality=88, subsampling="4:4:4", speed=3)
    im.save(OUT / f"{NAME}-{w}.webp", quality=94, method=6, use_sharp_yuv=True)
    print(f"{w}px  {im.width}x{im.height}  avif {(OUT / f'{NAME}-{w}.avif').stat().st_size // 1024} KB  webp {(OUT / f'{NAME}-{w}.webp').stat().st_size // 1024} KB")
