#!/usr/bin/env python3
"""Summary + pre-fixed rules for gc_l3_on_refit_and_smoothing.py (PREREG commit 4767883).
Cluster bootstrap B = 4000, seed 1, identical index draw to gc_per_law_refit.py (rng.integers(0, 28, (4000, 28)))."""
import json
import numpy as np

ARMS = ['newton', 'l2', 'l3id', 'l3_0', 'l3_0.3', 'l3_1', 'l3_3', 'l3_10']
R = {a: json.load(open(f'gc_l3_refit_{a}.json')) for a in ARMS}
N = len(R['newton'])
BOOT = np.random.default_rng(1).integers(0, N, size=(4000, N))
X = {a: np.array([x['chi2'] for x in R[a]]) for a in ARMS}
names = [x['name'] for x in R['newton']]
assert all([x['name'] for x in R[a]] == names for a in ARMS)

print("Sum chi2 (data + r_t prior), 28 non-core-collapsed clusters")
for a in ARMS: print(f"  {a:8s} {X[a].sum():8.2f}")
c1 = abs(X['newton'].sum() - 272.5) <= 0.2 and abs(X['l2'].sum() - 273.3) <= 0.2
c2 = abs((X['l3id'] - X['l2']).sum()) < 0.2
print(f"C1 Newton 272.5 / L2 273.3 reproduced (+-0.2): {'PASS' if c1 else 'FAIL'}")
print(f"C2 L3 with C'=0 equals L2 (|sum diff| < 0.2): {'PASS' if c2 else 'FAIL'}  (sum diff {(X['l3id']-X['l2']).sum():+.3f})")


def cmp(a, b):
    d = X[a] - X[b]; s = np.std([d[i].sum() for i in BOOT])
    return d.sum(), s, d.sum() / s, int((d > 0).sum())


print("\nDelta chi2 vs Newton (positive = worse than Newton), cluster bootstrap")
Z = {}
for a in ARMS[1:]:
    v, s, z, nw = cmp(a, 'newton'); Z[a] = (v, z)
    print(f"  {a:8s} - newton  {v:+8.2f} +/- {s:6.2f}  z {z:+5.1f}   clusters worse {nw}/{N}")
v, s, z, nw = cmp('l3_0', 'l2')
print(f"  l3_0     - l2      {v:+8.2f} +/- {s:6.2f}  z {z:+5.1f}   clusters worse {nw}/{N}")

print("\nPer-cluster chi2: newton, l2, l3_0  (d at best fit: newton / l3_0), best-fit min g/gs under L3 D=0")
for i, nm in enumerate(names):
    print(f"  {nm:9s} {X['newton'][i]:7.2f} {X['l2'][i]:7.2f} {X['l3_0'][i]:7.2f}   d {R['newton'][i]['d']:+.3f} {R['l3_0'][i]['d']:+.3f}"
          f"   lrt {R['newton'][i]['lrt']:+.2f}/{R['l3_0'][i]['lrt']:+.2f}  b {R['newton'][i]['beta']:+.1f}/{R['l3_0'][i]['beta']:+.1f}"
          f"   min g/gs {R['l3_0'][i]['min_g_ratio_bestfit']:+.2f}")

cat = json.load(open('gc_l3_refit_catalogue.json'))
nout = {D: sum(m < 0 for m in v) for D, v in cat.items()}
nout_bf = {a: sum(x['min_g_ratio_bestfit'] < 0 for x in R[a]) for a in ARMS if a.startswith('l3_')}
print(f"\nOutward-g clusters, catalogue models at the registered knee: {nout}")
print(f"Outward-g clusters at each arm's best fit: {nout_bf}")

v0, z0 = Z['l3_0']
print("\nPredictions")
print(f"P1 dchi2(L3 D=0 - Newton) >= +9: {v0:+.1f}  {'HELD' if v0 >= 9 else 'FAILED'}")
print(f"P2 z >= 3: {z0:+.1f}  {'HELD' if z0 >= 3 else 'FAILED'}")
print(f"P3 >= 3 outward-g clusters at L3 D=0 best fit: {nout_bf['l3_0']}  {'HELD' if nout_bf['l3_0'] >= 3 else 'FAILED'}")
resc = [a for a in ['l3_0.3', 'l3_1', 'l3_3', 'l3_10'] if Z[a][1] < 2 and nout[a.split('_')[1].replace('0.3', '0.3')] == 0] \
    if False else [a for a in ['l3_0.3', 'l3_1', 'l3_3', 'l3_10'] if Z[a][1] < 2 and nout[str(float(a.split('_')[1]))] == 0]
print(f"P4 some D <= 10 with z < 2 and 0 outward-g (catalogue): {resc}  {'HELD' if resc else 'FAILED'}")
seq = [nout[str(D)] for D in (0.0, 0.3, 1.0, 3.0, 10.0)]
print(f"P5 outward-g count non-increasing in D: {seq}  {'HELD' if all(x >= y for x, y in zip(seq, seq[1:])) else 'FAILED'}")

print("\nDECISION (pre-fixed)")
print("  arm 0: " + ("excluded under the action on the refit" if z0 >= 3 else
                     f"disfavoured at {z0:.1f} sigma under the action on the refit" if z0 >= 2 else
                     "not excluded under the action on the refit"))
print("  D grid: " + (f"a smoothing length rescues the point ({resc}; 4 D values scored)" if resc else
                      "no D <= 10 pc rescues it"))

# ------------------------------------------------------------------ POST-HOC King arms (addendum commit 0840bcf)
KA = ['K_newton', 'K_l2', 'K_l3id', 'K_l3_0', 'K_l3_0.3', 'K_l3_1', 'K_l3_3', 'K_l3_10']
RK = {a: json.load(open(f'gc_l3_refit_{a}.json')) for a in KA}
XK = {a: np.array([x['chi2'] for x in RK[a]]) for a in KA}
print("\n" + "=" * 90 + "\nPOST HOC: King (1962) smooth-edge mass model, same refit\n" + "=" * 90)
for a in KA: print(f"  {a:10s} sum chi2 {XK[a].sum():8.2f}")
print(f"C2K L3 C'=0 equals L2 under King: sum diff {(XK['K_l3id']-XK['K_l2']).sum():+.3f}")
c4 = abs(XK['K_l3_0.3'].sum() - XK['K_l3_0'].sum())
print(f"C4 |sum chi2 (D=0.3) - (D=0)| < 5 under King: {c4:.2f}  {'PASS' if c4 < 5 else 'FAIL'}")
print(f"King vs ModHubble, Newton: {XK['K_newton'].sum():.1f} vs {X['newton'].sum():.1f}")
ZK = {}
for a in KA[1:]:
    d = XK[a] - XK['K_newton']; s = np.std([d[i].sum() for i in BOOT]); ZK[a] = d.sum() / s
    print(f"  {a:10s} - K_newton {d.sum():+9.2f} +/- {s:7.2f}  z {d.sum()/s:+5.1f}  clusters worse {(d > 0).sum()}/{N}"
          f"  outward-g at best fit {sum((x['min_g_ratio_bestfit'] or 1) < 0 for x in RK[a])}")
# robustness: drop the single worst cluster; median per-cluster difference
d = XK['K_l3_0'] - XK['K_newton']; i = np.argmax(d)
print(f"  K_l3_0 drop worst ({RK['K_newton'][i]['name']}, {d[i]:+.1f}): {d.sum()-d[i]:+.1f}; median per-cluster {np.median(d):+.2f}")
print("  per cluster (K_newton, K_l2, K_l3_0, lrt/beta/lf at K_l3_0, min g/gs):")
for j in range(N):
    x = RK['K_l3_0'][j]
    print(f"    {x['name']:9s} {XK['K_newton'][j]:7.2f} {XK['K_l2'][j]:7.2f} {XK['K_l3_0'][j]:8.2f}   lrt {x['lrt']:+.2f} b {x['beta']:+.1f} lf {x['lf']:+.2f}  min g/gs {x['min_g_ratio_bestfit']:+.2f}")
z = ZK['K_l3_0']
print(f"K1 z >= 2: {z:+.1f} {'HELD' if z >= 2 else 'FAILED'};  K2 z >= 3: {'HELD' if z >= 3 else 'FAILED'}")
resK = [a for a in KA[4:] if ZK[a] < 2]
print(f"K3 no D <= 10 gives z < 2: {resK or 'none'}  {'HELD' if not resK else 'FAILED'}")
print("POST-HOC VERDICT (smooth edge): " + ("excluded" if z >= 3 else f"disfavoured at {z:.1f} sigma" if z >= 2 else "not excluded"))
