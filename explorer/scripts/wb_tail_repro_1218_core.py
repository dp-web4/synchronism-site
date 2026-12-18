"""Explorer 2026-12-18: core (vt<0.8 share) vs tail triple fraction, per kernel and per outer-e prior
p(e) ∝ e^alpha. Reuses the leg-B model by exec of its definitions. Post-hoc (not registered)."""
import sys, numpy as np
HERE = "/home/dp/ai-workspace/synchronism-site/explorer/scripts"
sys.path.insert(0, HERE)
csv_path = sys.argv[1]
sys.argv = ["x", csv_path, "pm005", "300000"]
src = open(HERE + "/wb_tail_repro_1218_model.py").read().split('print(f"parent=')[0]
exec(compile(src, "model", "exec"))
def frac(rp, v, Me, w, a, b, lo, hi):
    inb = (rp >= a) & (rp < b) & (v < np.sqrt(5.0 / Me))
    return np.sum(w * inb * (v > lo) * (v < hi)) / np.sum(w * inb)
for alpha in [1.0, 1.3, 1.7]:
    def sample_e_outer(n, al=alpha):
        return np.minimum(rng.random(n) ** (1 / (1 + al)), 0.975)
    globals()["sample_e_outer"] = sample_e_outer
    for (a, b) in BINS:
        rows = np.where(base & ruwe_ok & (D["s"] >= a) & (D["s"] < b))[0]
        dcore = np.mean(vt[rows] < 0.8)
        T = ((vt[rows] > 1.5) & (vt[rows] < 2.1 / np.sqrt(Mt[rows]))).sum(); N = len(rows)
        sb = simulate(rows, "bin")
        Cb = frac(*sb, a, b, 0, 0.8); Pb = window_fracs(*sb, a, b)
        line = f"alpha={alpha} bin {a}-{b}: data core {dcore:.3f}, binaries {Cb:.3f} |"
        for ker in ["pss", "pss_ruweonly"]:
            st = simulate(rows, "trip", kernel=ker)
            Ct = frac(*st, a, b, 0, 0.8); Pt = window_fracs(*st, a, b)
            f_core = (Cb - dcore) / (Cb - Ct)
            f_tail = (T / N - Pb) / (Pt - Pb)
            line += f" {ker}: core f={f_core:+.3f} tail f={f_tail:.3f} |"
        print(line, flush=True)
