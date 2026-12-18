"""Explorer 2026-12-18: independent sample builder for the close-pair tail reproduction.
Written from Chae (2023) Sec. 2 and Chae & Yoon (2026, arXiv:2607.14450) Sec. V.2.1 only.
Does NOT import or read explorer/scripts/wb_*_1217*.
Usage: python3 -I this.py <zenodo 10986733 csv>
"""
import sys, csv, numpy as np

def load(path):
    rows = list(csv.reader(open(path)))
    h = rows[0]; A = np.array(rows[1:], dtype=float)
    return {k.split("[")[0]: A[:, i] for i, k in enumerate(h)}

def chae2023(D, pm_rel=0.005, MG=(4, 14), dmax=200.0, smin=0.2, smax=30.0, use_ext=False):
    d1, d2, e1, e2 = D["d1"], D["d2"], D["d1_err"], D["d2_err"]
    w1, w2 = 1 / e1**2, 1 / e2**2
    dM = (w1 * d1 + w2 * d2) / (w1 + w2)
    rel = np.max([np.abs(D[k + "_err"] / D[k]) for k in ["mu1ra", "mu1dec", "mu2ra", "mu2dec"]], axis=0)
    G1, G2 = D["MagG1"], D["MagG2"]
    if use_ext:
        G1, G2 = G1 - D["A_G1"], G2 - D["A_G2"]
    m = (D["R_chance"] < 0.01)
    m &= np.abs(d1 - d2) < 3 * np.sqrt(e1**2 + e2**2)
    m &= rel < pm_rel
    m &= (D["s"] > smin) & (D["s"] < smax)
    m &= (G1 > MG[0]) & (G1 < MG[1]) & (G2 > MG[0]) & (G2 < MG[1])
    m &= dM < dmax
    return m

if __name__ == "__main__":
    D = load(sys.argv[1])
    ru = np.maximum(D["ruwe1"], D["ruwe2"])
    for kw in [dict(), dict(use_ext=True), dict(pm_rel=0.01)]:
        m = chae2023(D, **kw)
        print(kw, "N =", m.sum(), " ruwe<1.2 both:", (m & (ru < 1.2)).sum())
    # cut-by-cut attrition for the default
    print("target (Chae & Yoon 2026 V.2.1): 19716 -> 13602")
