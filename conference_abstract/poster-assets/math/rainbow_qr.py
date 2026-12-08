"""
Apply a rainbow gradient to the QR code's dark modules while keeping the
white background intact (so it still scans).

Run:  uv run --python 3.13 --with pillow --with numpy python3 rainbow_qr.py
Out:  ../images/10_rainbow_qr.png
"""

from pathlib import Path
import numpy as np
from PIL import Image

HERE   = Path(__file__).parent
IN     = HERE / "qr_input.png"
OUT    = HERE.parent / "images" / "10_rainbow_qr.png"

# Rainbow stops (close to ROYGBIV but tuned to match the poster's
# "Bioluminescence" title — slightly less saturated, no neon).
STOPS = [
    (0.00, (211,  60,  60)),   # warm red
    (0.16, (235, 130,  40)),   # orange
    (0.33, (220, 175,  40)),   # amber-yellow
    (0.50, ( 70, 165,  85)),   # green
    (0.66, ( 45, 125, 200)),   # blue
    (0.83, ( 95,  75, 175)),   # indigo
    (1.00, (160,  60, 160)),   # violet
]


def lerp(a, b, t):
    return tuple(int(round(a[i] + (b[i] - a[i]) * t)) for i in range(3))


def gradient_color(t: float) -> tuple[int, int, int]:
    t = max(0.0, min(1.0, t))
    for i in range(len(STOPS) - 1):
        t0, c0 = STOPS[i]
        t1, c1 = STOPS[i + 1]
        if t0 <= t <= t1:
            return lerp(c0, c1, (t - t0) / (t1 - t0))
    return STOPS[-1][1]


def main() -> None:
    qr = Image.open(IN).convert("RGBA")
    w, h = qr.size

    # Identify the QR module bounding box (skip white quiet-zone)
    arr = np.array(qr)
    luma = arr[..., :3].mean(axis=2)
    dark = luma < 128
    if not dark.any():
        raise SystemExit("No dark pixels found in QR code.")
    rows = np.where(dark.any(axis=1))[0]
    cols = np.where(dark.any(axis=0))[0]
    y0, y1 = rows[0], rows[-1]
    x0, x1 = cols[0], cols[-1]

    out = arr.copy()

    # Build a horizontal gradient over only the QR module region
    xs = np.arange(w)
    grad = np.zeros((h, w, 3), dtype=np.uint8)
    for x in xs:
        if x < x0 or x > x1:
            t = 0.0 if x < x0 else 1.0
        else:
            t = (x - x0) / max(1, (x1 - x0))
        grad[:, x, :] = gradient_color(t)

    # Where the original is dark, paint with the gradient.
    # Keep alpha fully opaque on dark modules; transparent on the rest
    # so the QR sits cleanly on any Canva background.
    new_rgb = np.where(dark[..., None], grad, np.array([255, 255, 255], dtype=np.uint8))
    new_a   = np.where(dark, 255, 0).astype(np.uint8)

    out_arr = np.dstack([new_rgb, new_a]).astype(np.uint8)
    out_img = Image.fromarray(out_arr, mode="RGBA")

    # Upscale 4x for crispness on the poster, using nearest-neighbour
    # to preserve the hard module edges.
    out_img = out_img.resize((w * 4, h * 4), Image.NEAREST)
    out_img.save(OUT, format="PNG", optimize=True)
    print(f"wrote {OUT}  ({out_img.size[0]}×{out_img.size[1]} px)")


if __name__ == "__main__":
    main()
