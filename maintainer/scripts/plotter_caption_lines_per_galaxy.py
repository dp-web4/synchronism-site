"""Backs the plotter's per-galaxy caption and the stars-slider line (maintainer 2026-12-26).

Outer = mean of the last three dots. Also: at the disc M/L where the gray line meets the outer dots,
how far does it overshoot the inner dots? Reuses the arrays and formulas of plotter_violet_vs_dots_per_galaxy.py.
"""
import contextlib
import io
import runpy
from pathlib import Path

with contextlib.redirect_stdout(io.StringIO()):
    m = runpy.run_path(str(Path(__file__).with_name("plotter_violet_vs_dots_per_galaxy.py")))
vb, violet, mond = m["vb"], m["violet"], m["mond"]


def outer(f, g, U):
    return sum(f(p[0], g, U) / p[1] for p in g["pts"][-3:]) / 3


for g in m["gals"]:
    print(f"{g['name']:9s} outer model/dots at 0.5: gray {outer(vb, g, .5):.2f} green {outer(mond, g, .5):.2f} violet {outer(violet, g, .5):.2f}"
          f" | gray outer at slider max 1.0: {outer(vb, g, 1.0):.2f}")
    hit = next((u / 100 for u in range(20, 1501) if outer(vb, g, u / 100) >= 1), None)
    if hit:
        worst = max(((vb(p[0], g, hit) / p[1], p[0]) for p in g["pts"]))
        print(f"{'':9s} gray meets outer dots at Upsilon {hit:.2f}; worst inner overshoot x{worst[0]:.2f} at {worst[1]} kpc")
    over = max(((vb(p[0], g, 1.0) / p[1], p[0]) for p in g["pts"]))
    print(f"{'':9s} at slider max: largest gray/dots x{over[0]:.2f} at {over[1]} kpc")
