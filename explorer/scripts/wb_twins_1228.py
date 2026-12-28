"""Explorer 2026-12-28: do equal-mass twins shift wide-binary boosts?
See findings/PREREG-do-twins-fake-part-of-the-wide-binary-signal-20261228.md
Usage: python3 wb_twins_1228.py <zenodo 10986733 csv>
"""
import sys, os
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from wb_tail_repro_1218_sample import load, chae2023

rng = np.random.default_rng(int(sys.argv[2]) if len(sys.argv) > 2 else 20261228)
NB, CLIP, NMC = 1000, 1.5, 40

D = load(sys.argv[1])
m = chae2023(D) & (np.maximum(D["ruwe1"], D["ruwe2"]) < 1.2)
D = {k: v[m] for k, v in D.items()}
w1, w2 = 1 / D["d1_err"]**2, 1 / D["d2_err"]**2
dM = (w1 * D["d1"] + w2 * D["d2"]) / (w1 + w2)
s, M = D["s"], D["M1"] + D["M2"]
dmu = np.hypot(D["mu1ra"] - D["mu2ra"], D["mu1dec"] - D["mu2dec"])
vt = 4.7404e-3 * dmu * dM / (0.9419 * np.sqrt(M / s))
gN = 5.930e-9 * M / s**2
q = np.minimum(D["M1"], D["M2"]) / np.maximum(D["M1"], D["M2"])
dG = np.abs(D["MagG1"] - D["MagG2"])
ok = vt < CLIP
print(f"pairs after cuts {m.sum()}, with speed < {CLIP}: {ok.sum()}")
s, M, vt, gN, q, dG = (x[ok] for x in (s, M, vt, gN, q, dG))
e, e0, e1 = (D[k][ok] for k in ("e", "e0", "e1"))
n = len(s)

def newton_vt(ecc, angle=False):
    """projected speed / circular speed at the projected separation; scale-free (Opik in a)."""
    shp = ecc.shape
    MA = rng.uniform(0, 2 * np.pi, shp)
    E = MA + ecc * np.sin(MA)
    for _ in range(60):
        E = np.clip(E - (E - ecc * np.sin(E) - MA) / (1 - ecc * np.cos(E)), 0, 2 * np.pi)
    b = np.sqrt(1 - ecc**2)
    x, y = np.cos(E) - ecc, b * np.sin(E)
    k = 1 / (1 - ecc * np.cos(E))
    vx, vy = -np.sin(E) * k, b * np.cos(E) * k
    w = rng.uniform(0, 2 * np.pi, shp); ci = rng.uniform(-1, 1, shp)
    c, sn = np.cos(w), np.sin(w)
    X, Y = c * x - sn * y, (sn * x + c * y) * ci
    VX, VY = c * vx - sn * vy, (sn * vx + c * vy) * ci
    v = np.hypot(VX, VY) * np.sqrt(np.hypot(X, Y))
    if angle:
        return v, np.abs(X * VX + Y * VY) / (np.hypot(X, Y) * np.hypot(VX, VY))
    return v

def ecc_individual():
    lo, hi = np.maximum(e - e0, 1e-3), np.maximum(e1 - e, 1e-3)
    out = np.full((NMC, n), np.nan)
    for _ in range(200):
        bad = ~((out > 0.001) & (out < 0.999))
        if not bad.any(): break
        up = rng.random((NMC, n)) < hi / (hi + lo)
        z = np.abs(rng.standard_normal((NMC, n)))
        out = np.where(bad, np.where(up, e + z * hi, e - z * lo), out)
    return np.clip(out, 0.001, 0.999)

def ecc_statistical():
    # gamma_e rises from ~0.8 near 0.3 kAU to ~1.3 beyond 3 kAU (rough read of Hwang+2022 fig. 7)
    ge = np.interp(np.log10(s), [-0.5, 0.5], [0.8, 1.3])
    return np.clip(rng.random((NMC, n)) ** (1 / (1 + ge)), 0.001, 0.999)

mock = {"individual": np.log10(newton_vt(ecc_individual())), "statistical": np.log10(newton_vt(ecc_statistical()))}
# solver check: a circular orbit must give sqrt(r_p/a)*v_p with face-on value 1
t = newton_vt(np.full((1, 200000), 1e-6)); print(f"circular check: max {t.max():.4f} (must be <= 1)")

lv = np.log10(vt)
cells = {"E1": ((s >= 0.5) & (s < 2), (s >= 2) & (s < 30) & (gN < 2e-10)),
         "E2": (gN >= 1e-9, gN < 1e-10)}

def boost(cell, idx, kind=None):
    ctl, wide = cells[cell]
    a, b = idx[ctl[idx]], idx[wide[idx]]
    L = np.median(lv[b]) - np.median(lv[a])
    if kind:
        mk = mock[kind]
        L -= np.median(mk[:8, b]) - np.median(mk[:8, a])
    return 10 ** (2 * L)

def shift(cell, drop, kind=None, nb=NB):
    allp = np.arange(n)
    f = lambda i: (boost(cell, i, kind), boost(cell, i[~drop[i]], kind))
    B, B2 = f(allp)
    bs = np.array([np.subtract(*f(rng.integers(0, n, n))) for _ in range(nb)])
    lo, hi = np.percentile(bs, [2.5, 97.5])
    return B, B2, B - B2, lo, hi

tw = q >= 0.95
def report():
    print("\nTWIN SHARE AND SPEED BY SEPARATION (kAU)")
    for a, b in [(0.2, 0.5), (0.5, 1), (1, 2), (0.5, 2), (2, 5), (3, 30), (10, 30)]:
        c = (s >= a) & (s < b); T, N = vt[c & tw], vt[c & ~tw]
        r = [np.median(rng.choice(T, len(T))) / np.median(rng.choice(N, len(N))) for _ in range(NB)]
        print(f"{a:>4}-{b:<4} n={c.sum():6d} twins {tw[c].mean():.3f}  dG<0.25 {np.mean(dG[c] < .25):.3f}  medians {np.median(T):.3f} / {np.median(N):.3f}"
              f"  ratio {np.median(T)/np.median(N):.3f} [{np.percentile(r,2.5):.3f}, {np.percentile(r,97.5):.3f}]")

    # placebo: the same number of pairs, taken in each cell from just below q = 0.95
    def placebo(cell):
        d = np.zeros(n, bool)
        for c in cells[cell]:
            i = np.where(c & ~tw)[0]; k = (c & tw).sum()
            d[i[np.argsort(-q[i])[:k]]] = True
        return d

    print("\nSHIFTS (all pairs, without, shift [95%])")
    def show(name, r): print(f"{name:<44} {r[0]:.3f}  {r[1]:.3f}  {r[2]:+.4f} [{r[3]:+.4f}, {r[4]:+.4f}]")
    for cell in ("E1", "E2"):
        show(f"{cell} drop twins q>=0.95", shift(cell, tw))
        p = placebo(cell); show(f"{cell} placebo (q {q[p].min():.3f}-{q[p].max():.3f})", shift(cell, p))
        show(f"{cell} drop q>=0.85", shift(cell, q >= 0.85))
    for kind in mock:
        show(f"E3 {kind} e, drop twins", shift("E2", tw, kind, 200))

if __name__ == "__main__":
    report()
