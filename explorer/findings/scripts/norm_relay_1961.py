"""D1-D3 of PREREG-does-the-group-outlast-its-parts-20261225.md.
Data: bar heights of vector figures 11.4 and 11.5 in a textbook chapter (Hewstone & Martin),
which reprints Jacobs & Campbell 1961. The 1961 paper itself was not read.
Usage: python3 -I norm_relay_1961.py trace8.txt   (output of: mutool trace chapter11.pdf 8)"""
import re, sys
import numpy as np

txt = open(sys.argv[1]).read()
bars = []
for m in re.finditer(r'<fill_path winding="nonzero"[^>]*color="\.50196 \.50196 \.10196 0"[^>]*>(.*?)</fill_path>', txt, re.S):
    p = [(float(a), float(b)) for a, b in re.findall(r'x="([-\d.]+)" y="([-\d.]+)"', m.group(1))]
    xs, ys = zip(*p)
    bars.append((min(xs), min(ys), max(ys)))
# axis ticks: short horizontal strokes ending on each axis
ticks = re.findall(r'<moveto x="([\d.]+)" y="([\d.]+)"/>\s*<lineto x="([\d.]+)" y="([\d.]+)"/>', txt)
def axis(lo, hi):
    ys = sorted({round(float(b), 1) for a, b, c, d in ticks
                 if lo < float(c) < hi and abs(float(b) - float(d)) < 1e-6 and 2 < float(a) - float(c) < 4})
    return ys[0], ys[-1], len(ys)
out = {}
for name, lo, hi in (("fig 11.4", 100, 335), ("fig 11.5", 335, 600)):
    y0, y1, n = axis(lo, lo + 40)
    sel = sorted(b for b in bars if lo < b[0] < hi)
    v = [1 + (b[2] - b[1]) / (y1 - y0) * (n - 1) for b in sel]
    out[name] = v
    print(name, f"axis ticks {n}", [round(x, 2) for x in v])
c4, c5 = out["fig 11.4"], out["fig 11.5"]
plant = 15.5
f = (np.array(c5[1:]) - c5[0]) / (plant - c5[0])
print("remaining fraction of the planted shift, generations 1-6 after the last plant:", f.round(3))
print("ratio to the generation before:", (f[1:] / f[:-1]).round(2))
g = np.arange(1, 6)
r = np.exp(np.polyfit(g, np.log(f[:5]), 1)[0])
print(f"constant fading, generations 1-5: factor {r:.2f} per generation, e-fold {-1/np.log(r):.2f} generations")
print("fig 11.4 fractions (2-person, 3-person, 4-person, 1 plant of 3):", ((np.array(c4[1:]) - c4[0]) / (plant - c4[0])).round(2))

def relay(n, a, gens, everyone):
    """n seats, n-1 plants (never drift); newcomer = a * mean(residents); residents keep their level."""
    seats = [1.0] * (n - 1) + [a]
    res = []
    for g in range(1, n + gens - 1):
        seats = seats[1:]
        seats = seats + [a * np.mean(seats)]
        if g >= n - 1:
            res.append(np.mean(seats) if everyone else seats[-1])
    return np.array(res)[:gens]

a = (14 - c5[0]) / (plant - c5[0])
print(f"D2: fidelity from first newcomers with two plants (about 14 in, quoted by Gil-White): a = {a:.2f}")
for everyone in (False, True):
    m = np.mean([relay(n, a, 6, everyone) for n in (2, 3, 4)], axis=0)
    print("   ", "all members" if everyone else "newcomers  ", m.round(2), f"rms miss {np.sqrt(np.mean((m-f)**2)):.2f}, mean miss {np.mean(m-f):+.2f}")
for everyone in (False, True):
    fits = [(np.sqrt(np.mean((np.mean([relay(n, x, 6, everyone) for n in (2, 3, 4)], axis=0) - f)**2)), x) for x in np.linspace(.3, 1, 701)]
    print("    post hoc best a", "all" if everyone else "newcomers", "= %.2f (rms %.3f)" % (min(fits)[1], min(fits)[0]))
