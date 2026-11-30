"""Is the plotter's light-violet quadrature wiring "on the gray line" at the default calibration?

Maintainer 2026-11-30. A graduate-physics simulated-visitor persona (2026-11-30) re-implemented the plotter's JS and
found the quadrature curve v = sqrt(v_b^2 + (V_flat*C_rho)^2) sits far above the Newtonian (gray) line in bright
centres at the default archive knee 0.028*V^0.5, while four strings on the page say it "does nothing" / "changes
nothing" / "lies on the gray line". Those strings were written when the default knee was the units-hybrid 0.029*V^2.

This script reads the galaxy arrays straight out of src/app/galaxy-plotter/page.tsx (so it scores the shipped data,
not a copy) and re-implements newtonianVel / sparcMidplaneDensity / coherenceC exactly as written there.
Prints, per galaxy and calibration: max (quadrature - gray) gap in km/s, where it occurs, and max C_rho.
"""
import math
import re
import sys
from pathlib import Path

PAGE = Path(__file__).resolve().parents[2] / "src/app/galaxy-plotter/page.tsx"
src = PAGE.read_text()

UPS_D = 0.5
UPS_B_OVER_D = 1.4
H_Z_PC = 300.0


def arr(block, key):
    m = re.search(key + r":\s*(\[\[.*?\]\])", block, re.S)
    return [[float(x) for x in row.split(",")] for row in re.findall(r"\[([^\[\]]+)\]", m.group(1))]


gals = []
for block in re.split(r"\n  \{\n", src.split("const galaxies = [", 1)[1].split("\n];", 1)[0])[1:]:
    name = re.search(r"name: '([^']+)'", block).group(1)
    vflat = float(re.search(r"vflat: ([\d.]+)", block).group(1))
    rd = float(re.search(r"rd: ([\d.]+)", block).group(1))
    gals.append(dict(name=name, vflat=vflat, rd=rd, sparc=arr(block, "sparc"), sb=arr(block, "sb")))


def interp(rows, r, f, tail):
    if r <= rows[0][0]:
        return f(rows[0])
    if r >= rows[-1][0]:
        return tail(rows[-1], r)
    i = 0
    while i < len(rows) - 2 and rows[i + 1][0] <= r:
        i += 1
    a, b = rows[i], rows[i + 1]
    t = (r - a[0]) / (b[0] - a[0])
    return f(a) + t * (f(b) - f(a))


def vb(r, g):
    def vb2(row):
        vg, vd, vbul = row[1], row[2], row[3]
        return math.copysign(vg * vg, vg) + UPS_D * vd * vd + UPS_B_OVER_D * UPS_D * vbul * vbul
    # beyond the last radius the page uses a Keplerian fall-off of v^2 (v^2 * r_last / r)
    v2 = interp(g["sparc"], r, vb2, lambda row, rr: vb2(row) * row[0] / rr)
    return math.sqrt(v2) if v2 > 0 else 0.0


def rho(r, g):
    sig = lambda row: max(UPS_D * row[1] + UPS_B_OVER_D * UPS_D * row[2] + row[3], 0.0)
    s = interp(g["sb"], r, sig, lambda row, rr: sig(row) * math.exp(-(rr - row[0]) / g["rd"]))
    return s / (2 * H_Z_PC)


def knee(v, calib):
    return 0.028 * math.sqrt(v) if calib == "archive" else 0.029 * v * v


ok = True
for calib in ("archive", "hybrid"):
    print(f"\n== calibration: {calib} ==")
    for g in gals:
        best = (0.0, None, None, None)
        cmax = 0.0
        for row in g["sparc"]:
            r = row[0]
            c = math.tanh(2 * math.log(1 + rho(r, g) / knee(g["vflat"], calib)))
            v_n = vb(r, g)
            v_q = math.sqrt(v_n ** 2 + (g["vflat"] * c) ** 2)
            cmax = max(cmax, c)
            if v_q - v_n > best[0]:
                best = (v_q - v_n, r, v_n, v_q)
        gap, r, v_n, v_q = best
        print(f"{g['name']:9s} max C_rho {cmax:.3f}  max gap {gap:7.2f} km/s at R={r} kpc (gray {v_n:.1f}, quadrature {v_q:.1f})")

# Identity control: the persona's NGC 2403 centre numbers (R=0.16: gray 16.4, quadrature 130.9) at the archive knee.
g = next(x for x in gals if x["name"] == "NGC 2403")
c = math.tanh(2 * math.log(1 + rho(0.16, g) / knee(g["vflat"], "archive")))
vq = math.sqrt(vb(0.16, g) ** 2 + (g["vflat"] * c) ** 2)
print(f"\nidentity control NGC 2403 R=0.16: gray {vb(0.16, g):.1f} quadrature {vq:.1f} (persona: 16.4 / 130.9)")
sys.exit(0 if abs(vq - 130.9) < 0.5 else 1)
