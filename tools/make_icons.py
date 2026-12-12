#!/usr/bin/env python3
"""Generate the app icons (no external assets needed).
Run: python3 tools/make_icons.py
"""
import os
from PIL import Image, ImageDraw

OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")
os.makedirs(OUT, exist_ok=True)


def star(draw, cx, cy, r, fill):
    import math
    pts = []
    for i in range(10):
        ang = -math.pi / 2 + i * math.pi / 5
        rad = r if i % 2 == 0 else r * 0.45
        pts.append((cx + rad * math.cos(ang), cy + rad * math.sin(ang)))
    draw.polygon(pts, fill=fill)


def make(size):
    S = 4  # supersample
    n = size * S
    img = Image.new("RGBA", (n, n), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, n - 1, n - 1], radius=int(n * 0.22), fill=(255, 247, 236, 255))
    # bubbles
    d.ellipse([n * 0.14, n * 0.20, n * 0.52, n * 0.58], fill=(143, 212, 242, 255))
    d.ellipse([n * 0.46, n * 0.46, n * 0.84, n * 0.84], fill=(95, 184, 230, 255))
    d.ellipse([n * 0.20, n * 0.66, n * 0.44, n * 0.90], fill=(191, 232, 251, 255))
    # highlight
    d.ellipse([n * 0.22, n * 0.27, n * 0.33, n * 0.35], fill=(255, 255, 255, 235))
    # star
    star(d, n * 0.66, n * 0.30, n * 0.13, (247, 201, 72, 255))
    return img.resize((size, size), Image.LANCZOS)


for s in (192, 512, 180):
    name = "icon-%d.png" % s if s != 180 else "icon-180.png"
    make(s).save(os.path.join(OUT, name))
    print("wrote", os.path.join(OUT, name))
