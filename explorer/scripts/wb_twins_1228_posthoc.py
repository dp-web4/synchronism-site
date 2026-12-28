"""Post-hoc (not registered): why don't individual eccentricities absorb the twin shift?
Usage: python3 wb_twins_1228_posthoc.py <csv>
"""
import numpy as np
import wb_twins_1228 as W
from wb_twins_1228 import s, gN, vt, lv, e, e0, e1, tw, n, mock, rng

print("\n1. Observed / mock median speed: twins / others -> ratio")
regs = {"0.2-0.5 kAU": (s >= .2) & (s < .5), "0.5-2 kAU": (s >= .5) & (s < 2), "g>=1e-9": gN >= 1e-9,
        "g 10^-8.5..-7.5": (gN >= 10**-8.5) & (gN < 10**-7.5), "g<1e-10": gN < 1e-10}
for k, c in regs.items():
    out = []
    for kind in mock:
        r = [10 ** (np.median(lv[c & g]) - np.median(mock[kind][:, c & g])) for g in (tw, ~tw)]
        out.append(f"{kind}: {r[0]:.3f} / {r[1]:.3f} -> {r[0]/r[1]:.3f}")
    print(f"{k:<17} n={c.sum():5d} twins {tw[c].mean():.3f}  raw {np.median(vt[c&tw])/np.median(vt[c&~tw]):.3f}  " + " | ".join(out))

print("\n2. Catalogue eccentricities, 0.5-2 kAU")
c = regs["0.5-2 kAU"]
for nm, g in (("twins", c & tw), ("others", c & ~tw)):
    print(f"{nm:<7} median e {np.median(e[g]):.3f}  share e>=0.99 {np.mean(e[g]>=.99):.3f}  median range {np.median(e0[g]):.2f}-{np.median(e1[g]):.2f}"
          f"  observed speed: e>=0.99 {np.median(vt[g&(e>=.99)]):.3f}, rest {np.median(vt[g&(e<.99)]):.3f}")

print("\n3. Paired difference of twin shifts, individual minus statistical")
W.cells["Chae ref"] = (regs["g 10^-8.5..-7.5"], regs["g<1e-10"])
def diff(cell):
    f = lambda i, k: W.boost(cell, i, k) - W.boost(cell, i[~tw[i]], k)
    b = []
    for _ in range(300):
        i = rng.integers(0, n, n)
        b.append(f(i, "individual") - f(i, "statistical"))
    i = np.arange(n)
    return f(i, "individual"), f(i, "statistical"), np.percentile(b, [2.5, 97.5])
for cell in ("E2", "Chae ref"):
    a, b, q = diff(cell)
    print(f"{cell:<9} individual {a:+.4f}  statistical {b:+.4f}  difference {a-b:+.4f} [{q[0]:+.4f}, {q[1]:+.4f}]")

print("\n4. Does Hwang's excess (18.9 +4.2/-3.3% of twins at e = 0.948-0.992) explain the slowness?")
N = 1_000_000
base = W.newton_vt(np.clip(np.sqrt(rng.random(N)), .001, .999))
hi = W.newton_vt(rng.uniform(.948, .992, N))
print(f"median, thermal e: {np.median(base):.3f}; very eccentric: {np.median(hi):.3f}")
for f in (.156, .189, .231, .4, .6):
    k = int(f * N)
    print(f"  excess {f:.3f}: twin/other median {np.median(np.r_[hi[:k], base[k:]])/np.median(base):.3f}")
print("  measured at 0.5-1 kAU: 0.857 [0.801, 0.940]")
