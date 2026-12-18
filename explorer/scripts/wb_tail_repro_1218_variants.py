"""Explorer 2026-12-18: after scoring, which 12-17 choices move the needed fraction (PSS kernel)."""
import sys, numpy as np
HERE = "/home/dp/ai-workspace/synchronism-site/explorer/scripts"
sys.path.insert(0, HERE)
csv_path = sys.argv[1]
sys.argv = ["x", csv_path, "pm005", "300000"]
src = open(HERE + "/wb_tail_repro_1218_model.py").read().split('print(f"parent=')[0]
exec(compile(src, "model", "exec"))
rel = np.max([np.abs(D[k + "_err"] / D[k]) for k in ["mu1ra", "mu1dec", "mu2ra", "mu2dec"]], axis=0) < 0.005
gate = 2.1 / np.sqrt(Mt) > 1.7
variants = {
  "mine (Chae chain)": base,
  "mine + d>50 + mass gate": base & (dM > 50) & gate,
  "12-17 sample (R,PM,d>50,gate)": (D["R_chance"] < 0.01) & rel & (dM > 50) & gate,
}
def fneed(sel, a, b, norm):
    rows = np.where(sel & ruwe_ok & (D["s"] >= a) & (D["s"] < b))[0]
    T = ((vt[rows] > 1.5) & (vt[rows] < 2.1 / np.sqrt(Mt[rows]))).sum()
    sb = simulate(rows, "bin"); st = simulate(rows, "trip", kernel="pss")
    if norm == "all":
        N = len(rows); Pb = window_fracs(*sb, a, b); Pt = window_fracs(*st, a, b)
    else:  # normalise to v<1.5 like 12-17
        N = (vt[rows] < 1.5).sum()
        def r(rp, v, Me, w):
            inb = (rp >= a) & (rp < b)
            return np.sum(w*inb*(v > 1.5)*(v < 2.1/np.sqrt(Me))) / np.sum(w*inb*(v < 1.5))
        Pb, Pt = r(*sb), r(*st)
    f = (T / N - Pb) / (Pt - Pb)
    return T, N, f
for name, sel in variants.items():
    for norm in ["all", "lt1.5"]:
        out = [fneed(sel, a, b, norm) for a, b in BINS]
        print(f"{name:32s} norm={norm:5s} " + "  ".join(f"T={T:3d} N={N:5d} f={f:.3f}" for T, N, f in out), flush=True)
