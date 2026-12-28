"""Post-hoc (not registered): are twins slow because of elongated orbits, or because equal-looking pairs have fewer hidden companions?
Usage: python3 wb_twins_1228_cause.py <csv>
"""
import sys
import numpy as np
import wb_twins_1228 as W
from wb_twins_1228 import s, vt, q, tw, rng, D, ok
from wb_tail_repro_1218_sample import load, chae2023

def med_ci(a, b, nb=1000):
    r = [np.median(rng.choice(a, len(a))) / np.median(rng.choice(b, len(b))) for _ in range(nb)]
    return "%.3f [%.3f, %.3f]" % (np.median(a) / np.median(b), *np.percentile(r, [2.5, 97.5]))

print("\nA. Is it a step at q = 0.95 or a slope? Median speed over that of q < 0.6")
for a, b in ((.2, .5), (.5, 2)):
    c = (s >= a) & (s < b); ref = vt[c & (q < .6)]
    for lo, hi in ((.6, .7), (.7, .8), (.8, .9), (.9, .95), (.95, .98), (.98, 1.01)):
        g = c & (q >= lo) & (q < hi)
        print(f"  {a}-{b} kAU  q {lo:.2f}-{hi:.2f}  n={g.sum():5d}  {med_ci(vt[g], ref)}")

print("\nB. Hidden-companion signs, before the RUWE and speed cuts")
A = load(sys.argv[1]); m = chae2023(A); A = {k: v[m] for k, v in A.items()}
qA = np.minimum(A["M1"], A["M2"]) / np.maximum(A["M1"], A["M2"]); ru = np.maximum(A["ruwe1"], A["ruwe2"])
w1, w2 = 1 / A["d1_err"]**2, 1 / A["d2_err"]**2; dM = (w1*A["d1"] + w2*A["d2"]) / (w1 + w2)
vA = 4.7404e-3 * np.hypot(A["mu1ra"] - A["mu2ra"], A["mu1dec"] - A["mu2dec"]) * dM / (0.9419 * np.sqrt((A["M1"] + A["M2"]) / A["s"]))
for a, b in ((.2, .5), (.5, 2), (3, 30)):
    c = (A["s"] >= a) & (A["s"] < b)
    for nm, g in (("twins", qA >= .95), ("q .80-.95", (qA >= .8) & (qA < .95)), ("q < .80", qA < .8)):
        g = c & g; k = g & (ru < 1.2)
        print(f"  {a}-{b} kAU {nm:<10} n={g.sum():5d}  RUWE>1.2: {np.mean(ru[g]>=1.2):.3f}   speed>1 after RUWE cut: {np.mean(vA[k]>1):.3f} +- {np.sqrt(np.mean(vA[k]>1)*(1-np.mean(vA[k]>1))/k.sum()):.3f}")

print("\nC. Alignment of velocity with separation: share within 18 degrees (|cos| > 0.951)")
F = {k: D[k][ok] for k in ("RA1", "RA2", "DEC1", "DEC2", "mu1ra", "mu2ra", "mu1dec", "mu2dec", "mu1ra_err", "mu2ra_err", "mu1dec_err", "mu2dec_err")}
dx = (F["RA2"] - F["RA1"]) * np.cos(np.radians((F["DEC1"] + F["DEC2"]) / 2)); dy = F["DEC2"] - F["DEC1"]
ux, uy = F["mu2ra"] - F["mu1ra"], F["mu2dec"] - F["mu1dec"]
ca = np.abs(dx*ux + dy*uy) / np.hypot(dx, dy) / np.hypot(ux, uy)
sn = np.hypot(ux, uy) / np.sqrt((F["mu1ra_err"]**2 + F["mu2ra_err"]**2 + F["mu1dec_err"]**2 + F["mu2dec_err"]**2) / 2)
for a, b in ((.2, .5), (.5, 1), (1, 2), (3, 30)):
    c = (s >= a) & (s < b) & (sn > 5); T, O = ca[c & tw] > .951, ca[c & ~tw] > .951
    dft = T.mean() - O.mean(); err = np.sqrt(T.var()/len(T) + O.var()/len(O))
    vT, aT = vt[c & tw], ca[c & tw] > .951
    print(f"  {a}-{b} kAU twins {T.mean():.3f}, others {O.mean():.3f}, difference {dft:+.3f} +- {err:.3f}; twin median speed aligned {np.median(vT[aT]):.3f}, not {np.median(vT[~aT]):.3f}; kept at S/N>5: {np.mean(sn[(s>=a)&(s<b)&tw]>5):.2f}/{np.mean(sn[(s>=a)&(s<b)&~tw]>5):.2f}")
N = 400000
vb, cb = W.newton_vt(np.clip(np.sqrt(rng.random(N)), .001, .999), True); vh, ch = W.newton_vt(rng.uniform(.948, .992, N), True)
print(f"  mock: aligned share thermal {np.mean(cb>.951):.3f}, very eccentric {np.mean(ch>.951):.3f}; speeds over 1: {np.mean(vb>1):.3f}, {np.mean(vh>1):.3f}")

print("\nD. Excess of twins over the 3-30 kAU share, and the slowness it would give if all the excess is very eccentric")
base = tw[(s >= 3) & (s < 30)].mean()
for a, b in ((.2, .5), (.5, 1), (1, 2)):
    c = (s >= a) & (s < b); p = tw[c].mean(); f = max(0, (p - base) / p); k = int(f * N)
    print(f"  {a}-{b} kAU excess {f:.2f}: expected {np.median(np.r_[vh[:k], vb[k:]])/np.median(vb):.3f}, measured {med_ci(vt[c & tw], vt[c & ~tw])}; expected extra aligned share {f*(np.mean(ch>.951)-np.mean(cb>.951)):+.3f}")
