"""Restyle the original detailed illustrations into the shared figure style.

Keeps the original drawing (all its detail) but makes it match the drawn set:
flat two-tone white on the site red (#dd2c00), stipple and halftone textures removed,
placed on the same 4:3 canvas with the soft backdrop disc.

Run:  py -3 figure_src/restyle_originals.py
Writes content/research/images/fig_<id>.png (800x600).
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as ndi

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "content" / "research" / "images"
OUT = SRC

BG = np.array([0xDD, 0x2C, 0x00], float)
DISC = np.array([0xE5, 0x49, 0x1D], float)
WHITE = np.array([255, 255, 255], float)
W, H = 800, 600            # output canvas (2x the 400x300 SVG figures)
DISC_R = 244               # same disc as the SVG figures (r = 122 at 1x)
DISC_C = (400, 296)

# id -> (source file, art height as a share of the canvas, stipple smoothing sigma, threshold)
JOBS = {
    "amenities": ("amenities_picture_blue.png", 0.84, 2.2, 0.55),
    "rooted": ("idn_image_resized_blue.png", 0.84, 2.6, 0.72),
    "gender-conflict": ("gender_conflict_blue.png", 0.84, 3.0, 0.38),
}


# Per-figure fixes (source pixel coordinates):
#  solid: boxes where a stippled shape (e.g. a fading torso) is filled in solid
#  clip_top_circle: (cx, cy, r) drop stray arc fragments of a stippled circle border, top half only
FIXES = {
    "gender-conflict": {"solid": [(800, 280, 1080, 1010), (640, 280, 800, 590)]},
    "rooted": {"clip_top_circle": (627, 600, 545)},
}


def white_mask(img, sigma, thr, fix=None):
    fix = fix or {}
    a = np.asarray(img.convert("RGB"), float)
    m = a[..., 2] > 128                      # white has a high blue channel; the red has none
    # Stipple = scattered white dots. Blur and re-threshold so dot fields drop out
    # while solid shapes and lines survive.
    soft = ndi.gaussian_filter(m.astype(float), sigma)
    m2 = soft > thr
    for (x0, y0, x1, y1) in fix.get("solid", []):
        dense = ndi.gaussian_filter(m.astype(float), 9)[y0:y1, x0:x1] > 0.22
        dense = ndi.binary_fill_holes(ndi.binary_closing(dense, iterations=6))
        m2[y0:y1, x0:x1] |= dense
    if "clip_top_circle" in fix:
        cx, cy, r = fix["clip_top_circle"]
        yy, xx = np.mgrid[0:m2.shape[0], 0:m2.shape[1]]
        m2 &= ~(((xx - cx) ** 2 + (yy - cy) ** 2 > r ** 2) & (yy < cy))
    # Drop leftover specks and fill pinholes.
    lab, n = ndi.label(m2)
    if n:
        sizes = ndi.sum(m2, lab, range(1, n + 1))
        keep = np.isin(lab, np.nonzero(sizes >= 400)[0] + 1)
    else:
        keep = m2
    holes = ~keep
    lab, n = ndi.label(holes)
    if n:
        sizes = ndi.sum(holes, lab, range(1, n + 1))
        small = np.isin(lab, np.nonzero(sizes < 120)[0] + 1)
        keep = keep | small
    # Round off ragged edges left by the stipple, then crop to the drawing.
    keep = ndi.gaussian_filter(keep.astype(float), 1.6) > 0.5
    lab, n = ndi.label(keep)
    if n:
        sizes = ndi.sum(keep, lab, range(1, n + 1))
        keep = np.isin(lab, np.nonzero(sizes >= 1500)[0] + 1)
    ys, xs = np.nonzero(keep)
    return keep[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def compose(mask, scale_h):
    h0, w0 = mask.shape
    th = int(H * scale_h)
    tw = int(w0 * th / h0)
    if tw > W * 0.92:
        tw = int(W * 0.92)
        th = int(h0 * tw / w0)
    # Downscale the hard mask as a float image: gives smooth, anti-aliased edges.
    alpha = Image.fromarray((mask * 255).astype(np.uint8)).resize((tw, th), Image.LANCZOS)
    alpha = np.clip(np.asarray(alpha, float) / 255.0, 0, 1)
    alpha = np.clip((alpha - 0.5) * 1.6 + 0.5, 0, 1)   # crisp edges after resampling

    yy, xx = np.mgrid[0:H, 0:W]
    canvas = np.empty((H, W, 3), float)
    canvas[:] = BG
    in_disc = (xx - DISC_C[0]) ** 2 + (yy - DISC_C[1]) ** 2 <= DISC_R ** 2
    canvas[in_disc] = DISC

    full = np.zeros((H, W))
    x0, y0 = (W - tw) // 2, (H - th) // 2 + 4
    full[y0:y0 + th, x0:x0 + tw] = alpha
    canvas = canvas * (1 - full[..., None]) + WHITE * full[..., None]
    return Image.fromarray(canvas.round().astype(np.uint8))


for fid, (src, scale_h, sigma, thr) in JOBS.items():
    img = Image.open(SRC / src)
    m = white_mask(img, sigma, thr, FIXES.get(fid))
    compose(m, scale_h).save(OUT / f"fig_{fid}.png", optimize=True)
    print("wrote", f"fig_{fid}.png")
