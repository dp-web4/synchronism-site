"""Per-galaxy: where does the plotter's solid violet curve (floored division, archive knee) sit against the dots?

Maintainer 2026-12-04. A graduate-physics simulated-visitor persona (2026-12-04) re-implemented the plotter and reported:
violet sits ABOVE NGC 7331's dots at the default (violet/obs 1.01-1.24), and SHORT on both twins (0.66-0.77 on
NGC 2403 and 0.59-0.61 on UGC 128 over the last three points); at each law's own best Upsilon, MOND wins every galaxy
(chi2/N 1.7 vs 8.4 on 7331, 9.3 vs 25 on 3198, 18 vs 58 on 2403, 92 vs 556 on UGC 128, 42 vs 1391 on DDO 154).
Predictions before running (mine): the 7331 above-the-dots claim holds; twin ratios hold to +-0.02; best-Upsilon
ordering holds on all five. Reuses the loaders of plotter_quadrature_wiring_at_archive_knee.py (shipped arrays).
"""
import math, re
from pathlib import Path
PAGE = Path(__file__).resolve().parents[2] / "src/app/galaxy-plotter/page.tsx"
src = PAGE.read_text()
H = 300.0; RATIO_B = 1.4; OM = 0.315; A0 = 3703.0  # (km/s)^2/kpc for 1.2e-10 m/s^2
def arr(block, key):
    m = re.search(key + r":\s*(\[\[.*?\]\])", block, re.S)
    return [[float(x) for x in row.split(",")] for row in re.findall(r"\[([^\[\]]+)\]", m.group(1))]
gals = []
for block in re.split(r"\n  \{\n", src.split("const galaxies = [", 1)[1].split("\n];", 1)[0])[1:]:
    gals.append(dict(name=re.search(r"name: '([^']+)'", block).group(1),
                     vflat=float(re.search(r"vflat: ([\d.]+)", block).group(1)),
                     rd=float(re.search(r"rd: ([\d.]+)", block).group(1)),
                     sparc=arr(block, "sparc"), sb=arr(block, "sb"),
                     pts=[[float(x) for x in r.split(",")] for r in re.findall(r"\[([^\[\]]+)\]", block.split("points:",1)[1].split("] as",1)[0])]))
def interp(rows, r, f, tail):
    if r <= rows[0][0]: return f(rows[0])
    if r >= rows[-1][0]: return tail(rows[-1], r)
    i = 0
    while i < len(rows) - 2 and rows[i+1][0] <= r: i += 1
    a, b = rows[i], rows[i+1]; t = (r-a[0])/(b[0]-a[0]); return f(a) + t*(f(b)-f(a))
def vb(r, g, U):
    f = lambda w: math.copysign(w[1]**2, w[1]) + U*w[2]**2 + RATIO_B*U*w[3]**2
    v2 = interp(g["sparc"], r, f, lambda w, rr: f(w)*w[0]/rr); return math.sqrt(max(v2, 0))
def rho(r, g, U):
    s = lambda w: max(U*w[1] + RATIO_B*U*w[2] + w[3], 0)
    return interp(g["sb"], r, s, lambda w, rr: s(w)*math.exp(-(rr-w[0])/g["rd"])) / (2*H)
def violet(r, g, U):
    c = math.tanh(2*math.log(1 + rho(r, g, U)/(0.028*math.sqrt(g["vflat"]))))
    return vb(r, g, U)/math.sqrt(OM + (1-OM)*c)
def mond(r, g, U):
    gn = vb(r, g, U)**2/r
    return math.sqrt(gn*(0.5 + math.sqrt(0.25 + A0/gn))*r) if gn > 0 else 0
def chi2n(f, g, U): return sum(((f(p[0], g, U)-p[1])/p[2])**2 for p in g["pts"])/len(g["pts"])
Us = [0.20 + 0.01*i for i in range(81)]
for g in gals:
    rat = [violet(p[0], g, 0.5)/p[1] for p in g["pts"]]
    bv = min(Us, key=lambda U: chi2n(violet, g, U)); bm = min(Us, key=lambda U: chi2n(mond, g, U))
    print(f"{g['name']:9s} U=0.5 violet/obs min {min(rat):.2f} max {max(rat):.2f} last3 {', '.join(f'{x:.2f}' for x in rat[-3:])}"
          f" | chi2/N U=0.5 violet {chi2n(violet,g,0.5):.1f} mond {chi2n(mond,g,0.5):.1f}"
          f" | best-U violet {chi2n(violet,g,bv):.1f}@{bv:.2f} mond {chi2n(mond,g,bm):.1f}@{bm:.2f}")
