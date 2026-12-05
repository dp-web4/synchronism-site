#!/usr/bin/env python3
"""Summary + pre-fixed rules for gc_l3_wilson_and_galactic_field.py (PREREG commit 4c8395c).
Cluster bootstrap B = 4000, seed 1, the same index draw as gc_l3_on_refit_summary.py."""
import json, os
import numpy as np

ARMS = ['K_newton', 'K_l3_0', 'K_l3e_0', 'W_newton', 'W_l2', 'W_l3_0', 'W_l3e_0', 'W_l3e_1', 'W_l2b', 'W_l3eb_0']
R = {a: json.load(open(f'gc_l3e_refit_{a}.json')) for a in ARMS if os.path.exists(f'gc_l3e_refit_{a}.json')}
A = list(R)
N = len(R['K_newton'])
BOOT = np.random.default_rng(1).integers(0, N, size=(4000, N))
X = {a: np.array([x['chi2'] for x in R[a]]) for a in A}
names = [x['name'] for x in R['K_newton']]
assert all([x['name'] for x in R[a]] == names for a in A)

print("Sum chi2 (data + r_t prior), 28 non-core-collapsed clusters")
for a in A:
    cl = sum(bool(x.get('clamped')) for x in R[a])
    print(f"  {a:9s} {X[a].sum():12.2f}   median lrt {np.median([x['lrt'] for x in R[a]]):+.2f}  "
          f"median lf {np.median([x['lf'] for x in R[a]]):+.2f}" + (f"  clamped best fits {cl}/{N}" if a[0] == 'W' else ''))

c1 = abs(X['K_newton'].sum() - 285.29) <= 0.5 and abs(X['K_l3_0'].sum() - 1236.49) <= 0.5
print(f"\nC1 King Newton 285.29 / L3 1236.49 reproduced (+-0.5): {'PASS' if c1 else 'FAIL'}")
a6 = [x['chi2'] for x in json.load(open('gc_l3e_refit_W_l3_0_n6.json'))]
b6 = [x['chi2'] for x in json.load(open('gc_l3e_refit_W_l3e0g_0_n6.json'))]
print(f"C2 L3+g_ext(g=0) = L3 on 6 clusters: max |diff| {max(abs(p - q) for p, q in zip(a6, b6)):.2e}  "
      f"{'PASS' if abs(sum(a6) - sum(b6)) < 0.1 else 'FAIL'}")
print("C3 l=1 solver: see gc_l3_wilson_and_galactic_field.py c3 (0.5825 vs 0.5798, PASS)")


def cmp(a, b):
    d = X[a] - X[b]; s = np.std([d[i].sum() for i in BOOT])
    return d.sum(), s, d.sum() / s, int((d > 0).sum())


print("\nDelta chi2 (positive = first arm worse), cluster bootstrap")
Z = {}
pairs = [('K_l3_0', 'K_newton'), ('K_l3e_0', 'K_newton'), ('W_l2', 'W_newton'), ('W_l3_0', 'W_newton'),
         ('W_l3e_0', 'W_newton'), ('W_l3e_1', 'W_newton'), ('W_l2b', 'W_newton'), ('W_l3eb_0', 'W_newton'),
         ('W_l3e_0', 'W_l3_0'), ('K_l3e_0', 'K_l3_0'), ('W_newton', 'K_newton')]
for a, b in pairs:
    if a in X and b in X:
        v, s, z, nw = cmp(a, b); Z[(a, b)] = (v, s, z, nw)
        print(f"  {a:9s} - {b:9s} {v:+12.1f} +/- {s:10.1f}  z {z:+5.1f}   clusters worse {nw}/{N}  "
              f"median {np.median(X[a]-X[b]):+.1f}")

print("\nPer cluster (Wilson): chi2 Newton / L3 / L3+g_ext / L3+g_ext+rho_bg")
for i, n in enumerate(names):
    row = [X[a][i] if a in X else float('nan') for a in ('W_newton', 'W_l3_0', 'W_l3e_0', 'W_l3eb_0')]
    print(f"  {n:9s} " + " ".join(f"{v:10.1f}" for v in row))

print("\nScorecard")
g = lambda k: Z.get(k)
if g(('W_l3e_0', 'W_newton')):
    v, s, z, _ = g(('W_l3e_0', 'W_newton')); print(f"P1 Wilson L3+g_ext - Newton >= +9 at z >= 3: {v:+.0f}, z {z:+.1f}  {'HELD' if v >= 9 and z >= 3 else 'FAILED'}")
if g(('W_l3e_0', 'W_l3_0')) and g(('K_l3e_0', 'K_l3_0')):
    w, k = g(('W_l3e_0', 'W_l3_0')), g(('K_l3e_0', 'K_l3_0'))
    ok = w[0] > 0 and k[0] > 0 and w[3] >= 24 and k[3] >= 24
    print(f"P2 g_ext worsens L3 on both profiles (>= 24/28 each): Wilson {w[3]}/28 ({w[0]:+.0f}), King {k[3]}/28 ({k[0]:+.0f})  {'HELD' if ok else 'FAILED'}")
if g(('W_l3_0', 'W_newton')):
    v, s, z, _ = g(('W_l3_0', 'W_newton')); print(f"P3 Wilson L3 - Newton >= +9 at z >= 2: {v:+.0f}, z {z:+.1f}  {'HELD' if v >= 9 and z >= 2 else 'FAILED'}")
if g(('W_l3eb_0', 'W_newton')):
    v, s, z, _ = g(('W_l3eb_0', 'W_newton')); print(f"P4 with rho_bg still z >= 3: {v:+.0f}, z {z:+.1f}  {'HELD' if z >= 3 else 'FAILED'}")
if g(('W_l2', 'W_newton')):
    v, s, z, _ = g(('W_l2', 'W_newton')); print(f"P5 Wilson L2 - Newton |z| < 2: {v:+.1f}, z {z:+.1f}  {'HELD' if abs(z) < 2 else 'FAILED'}")
if g(('W_l3e_1', 'W_newton')) and g(('W_l3e_0', 'W_newton')):
    d = abs(X['W_l3e_1'].sum() - X['W_l3e_0'].sum()); ref = g(('W_l3e_0', 'W_newton'))[0]
    print(f"C4 D=1 vs D=0 |dSum| {d:.1f} vs 5% of {ref:.0f} = {0.05*ref:.0f}: {'PASS' if d < 0.05*ref else 'FAIL'}")
