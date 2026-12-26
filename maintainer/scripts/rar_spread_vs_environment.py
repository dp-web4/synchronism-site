"""Does the *spread* of the RAR depend on environment? See rar_spread_vs_environment_PREREG.md.

Runs the 2026-07-14 script unchanged for its data, then scores spread instead of mean offset.
"""
import contextlib
import io
import pathlib
import runpy

import numpy as np
from scipy import stats

HERE = pathlib.Path(__file__).resolve()
T08 = HERE.parents[3] / "Synchronism/simulations/test08_sparc_environment_rar.py"
with contextlib.redirect_stdout(io.StringIO()):
    g = runpy.run_path(str(T08))

rng = np.random.default_rng(20261226)
names, off, env = g["gal_names"], g["gal_offset"], g["prim_env"]
resid, gal = g["resid"], g["gal_of_pt"]
N = len(names)
r0 = stats.pearsonr(off, env)
print(f"IDENTITY CONTROL (07-14 mean offset): r={r0[0]:+.3f} r2={r0[0]**2:.4f} N={N}")
assert N == 141 and abs(r0[0] - 0.012) < 0.001

sd = np.array([np.std(resid[gal == n]) for n in names])
S1 = np.log10(sd)
S2 = np.abs(off - np.median(off))
B = 10000


def score(label, y, x, nboot=B):
    r = stats.pearsonr(y, x)[0]
    perm = np.array([np.corrcoef(y, rng.permutation(x))[0, 1] for _ in range(nboot)])
    p = (1 + np.sum(np.abs(perm) >= abs(r))) / (nboot + 1)
    idx = rng.integers(0, len(y), (nboot, len(y)))
    bs = np.array([np.corrcoef(y[i], x[i])[0, 1] for i in idx])
    lo, hi = np.percentile(bs, [2.5, 97.5])
    print(f"  {label}: r={r:+.3f} [{lo:+.3f}, {hi:+.3f}]  r2={r*r:.4f} (max |r| end squared {max(lo*lo, hi*hi):.3f})  perm p={p:.3f}")
    return r


def ratio(kind, x, nboot=B):
    """dense third / sparse third spread. kind S1: median within-galaxy sd; S2: sd of offsets."""
    def one(i):
        e = x[i]
        q1, q2 = np.quantile(e, [1 / 3, 2 / 3])
        lo, hi = i[e <= q1], i[e > q2]
        return np.median(sd[hi]) / np.median(sd[lo]) if kind == "S1" else np.std(off[hi]) / np.std(off[lo])
    est = one(np.arange(N))
    bs = [one(rng.integers(0, N, N)) for _ in range(nboot)]
    lo, hi = np.percentile(bs, [2.5, 97.5])
    print(f"  {kind} spread, densest third / sparsest third: {est:.2f} [{lo:.2f}, {hi:.2f}]")
    return est, lo, hi


print("\nPRIMARY (bar: r2 >= 0.09 with negative sign)")
r1 = score("S1 log10 within-galaxy sd ", S1, env)
r2 = score("S2 |offset - median|       ", S2, env)
print("\nEFFECT SIZE")
R1 = ratio("S1", env)
R2 = ratio("S2", env)

print("\nSECONDARY densities (not verdict)")
for lab, m in [("5 Mpc sphere", g["dist_correct"](g["log_sph5"])), ("5th neighbour", g["dist_correct"](g["log_rho5"]))]:
    for sl, y in [("S1", S1), ("S2", S2)]:
        a, b = stats.pearsonr(y, m)
        print(f"  {sl} vs {lab}: r={a:+.3f} r2={a*a:.4f} p={b:.3f}")
T = np.array([float(g["t1"][n]["T"]) for n in names])
for sl, y in [("S1", S1), ("S2", S2)]:
    a, b = g["partial_r"](y, env, [g["logL"], g["logSB"], g["logD"], T])
    print(f"  {sl} partial r | logL, logSB, logD, type: {a:+.3f} p={b:.3f}")

print("\nPOSITIVE CONTROL: inject spread falling with density (z = standardised density, spread x 10^(-k z))")
z = (env - env.mean()) / env.std()
q1, q2 = np.quantile(env, [1 / 3, 2 / 3])
hi, lo = env > q2, env <= q1
print("  k     S1 ratio  S1 mean r2  S1 frac>=0.09 | S2 ratio  S2 mean r2  S2 frac>=0.09")
for k in (0.0, 0.05, 0.10, 0.15, 0.20, 0.30, 0.40):
    a1, a2, t1, t2 = [], [], [], []
    for _ in range(2000):
        p = rng.permutation(N)                      # null world: break any real link first
        s = S1[p] - k * z
        o = (off[p] - np.median(off)) * 10 ** (-k * z)
        a1.append(np.corrcoef(s, env)[0, 1])
        a2.append(np.corrcoef(np.abs(o - np.median(o)), env)[0, 1])
        t1.append(np.median(10 ** s[hi]) / np.median(10 ** s[lo]))
        t2.append(np.std(o[hi]) / np.std(o[lo]))
    a1, a2 = np.array(a1), np.array(a2)
    f = lambda a: np.mean((a < 0) & (a * a >= 0.09))
    print(f"  {k:.2f}  {np.median(t1):7.2f}  {np.mean(a1**2):9.3f}  {f(a1):12.2f} | {np.median(t2):7.2f}  {np.mean(a2**2):9.3f}  {f(a2):12.2f}")

print("\nVERDICT")
for lab, r in (("S1", r1), ("S2", r2)):
    v = "FAILS (r2 < 0.09)" if r * r < 0.09 else ("FAILS (wrong sign)" if r > 0 else ("MEETS" if r * r >= 0.2 else "UNDER-STRENGTH"))
    print(f"  {lab}: {v}")
