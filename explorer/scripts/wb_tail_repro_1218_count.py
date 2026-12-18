"""Explorer 2026-12-18, leg A: observed close-pair tail counts, written from Chae (2023) eqs. 3-4 and
Chae & Yoon (2026) Sec. V.2.1. Independent of explorer/scripts/wb_*_1217*.
Usage: python3 -I this.py <zenodo 10986733 csv>
"""
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0])
from wb_tail_repro_1218_sample import load, chae2023

D = load(sys.argv[1])
w1, w2 = 1 / D["d1_err"]**2, 1 / D["d2_err"]**2
dM = (w1 * D["d1"] + w2 * D["d2"]) / (w1 + w2)
dmu = np.hypot(D["mu1ra"] - D["mu2ra"], D["mu1dec"] - D["mu2dec"])        # mas/yr
vp = 4.7404e-3 * dmu * dM                                                # km/s
M = D["M1"] + D["M2"]
vc = 0.9419 * np.sqrt(M / D["s"])                                         # km/s, s in kau
vt = vp / vc
ruwe_ok = (D["ruwe1"] < 1.2) & (D["ruwe2"] < 1.2)
BINS = [(0.3, 0.7), (0.7, 1.4), (1.4, 3.0)]
TARGET = [67, 101, 95]

def table(label, base, ulim_coef=2.1, mass_gate=None, lo=1.5):
    out = []
    for (a, b) in BINS:
        m = base & ruwe_ok & (D["s"] >= a) & (D["s"] < b)
        if mass_gate is not None:
            m &= ulim_coef / np.sqrt(M) > mass_gate
        tail = m & (vt > lo) & (vt < ulim_coef / np.sqrt(M))
        out.append((m.sum(), tail.sum(), (m & (vt < 0.8)).sum()))
    s = "  ".join(f"{n:5d}/{t:4d}" for n, t, _ in out)
    dev = "  ".join(f"{(t - T) / T:+.0%}" for (_, t, _), T in zip(out, TARGET))
    print(f"{label:58s} N/tail: {s}   vs 67/101/95: {dev}")
    return out

base = chae2023(D)
print("parent (Chae 2023 chain as written):", base.sum(), "; after RUWE<1.2:", (base & ruwe_ok).sum())
table("A0 topic definition, no mass gate", base)
table("A1 + mass gate (2.1/sqrt M > 1.7)", base, mass_gate=1.7)
table("A2 El-Badry limit sqrt(5/M), no gate", base, ulim_coef=np.sqrt(5))
table("A3 sqrt(5/M) + gate at 1.7", base, ulim_coef=np.sqrt(5), mass_gate=1.7)
table("A4 PM rel err < 0.01 parent, topic def", chae2023(D, pm_rel=0.01))
table("A5 no Chae chain (whole file, R<0.01), topic def", D["R_chance"] < 0.01)
table("A6 no upper limit (tail 1.5<v<2.1/sqrtM -> v>1.5, v<5)", base, ulim_coef=None or 1e9) if False else None
# no-limit variant written explicitly
m_all = []
for (a, b) in BINS:
    m = base & ruwe_ok & (D["s"] >= a) & (D["s"] < b)
    m_all.append(((m & (vt > 1.5)).sum(), (m & (vt > 1.5) & (vt < 3)).sum()))
print("A6 ṽ>1.5 with no upper limit / with ṽ<3:", m_all)
# ruwe on ONE star only (sanity: what if 'ruwe' were the primary only)
r1 = D["ruwe1"] < 1.2
cnt = [(base & r1 & (D["s"] >= a) & (D["s"] < b) & (vt > 1.5) & (vt < 2.1 / np.sqrt(M))).sum() for a, b in BINS]
print("A7 ruwe<1.2 on star 1 only:", cnt)
