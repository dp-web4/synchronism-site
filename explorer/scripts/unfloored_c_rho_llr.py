#!/usr/bin/env python3
"""Unfloored C_rho (landing equation) x LLR Gdot/G. PREREG: unfloored_c_rho_llr_PREREG.md (commit 91a5675, before this script).
Imports density_keyed_gdot_solar_motion.py unchanged and re-runs its pass rule with f = 0 beside f = 0.315 and f = 0.089."""
import sys
import itertools
import numpy as np

sys.path.insert(0, "/home/dp/ai-workspace/synchronism-site/explorer/scripts")
import density_keyed_gdot_solar_motion as L  # noqa: E402

R = {ell: L.rates(ell) for ell in L.ELLS}
rcs = sorted(set(list(np.logspace(np.log10(3.2e-4), np.log10(0.161), 12)) + [0.0039, 0.0079, 0.0735, 0.078]))


def verdict(Cf):
    passes = []
    for ell in L.ELLS:
        r = R[ell]
        s = L.dlnC(Cf, r['rho'])
        passes.append(max(abs(s) * r['smooth_min'], abs(s) * r['discrete']) < L.BOUND)
    i1, i10 = list(L.ELLS).index(1.0), list(L.ELLS).index(10.0)
    s1 = L.dlnC(Cf, R[1.0]['rho'])
    margin1 = L.BOUND / max(abs(s1) * R[1.0]['smooth_min'], abs(s1) * R[1.0]['discrete'])
    return (not passes[i1]), (not passes[i10]), margin1, Cf(R[1.0]['rho'])


print(f"rho_s(1 pc) = {R[1.0]['rho']:.4g} Msun/pc^3; bound {L.BOUND:g}/yr\n")
print(f"{'g':>6} {'rc':>9} | {'f=0 ex1':>7} {'ex10':>5} {'margin1':>9} {'C':>7} | {'f=.315 ex1':>10} {'margin1':>9} | {'f=.089 ex1':>10} {'margin1':>9} | ratio dlnC f0/f.315")
counts = {0.0: [0, 0, 0], 0.315: [0, 0, 0], 0.089: [0, 0, 0]}
flips, surv0 = [], []
mono_ok = True
for g, rc in itertools.product((0.489, 2.0), rcs):
    out = {}
    for f in (0.0, 0.315, 0.089):
        Cf = (lambda rho, f=f, g=g, rc=rc: L.C_fw(rho, rc, g, f))
        out[f] = verdict(Cf)
        counts[f][0] += out[f][0]; counts[f][1] += out[f][1]; counts[f][2] += 1
    if out[0.0][0] != out[0.315][0]:
        flips.append((g, rc, out[0.315][0], out[0.0][0]))
    if out[0.315][0] and not out[0.0][0]:
        mono_ok = False
    if not out[0.0][0]:
        surv0.append((g, rc, out[0.0][2]))
    ratio = out[0.315][2] / out[0.0][2]
    print(f"{g:6.3f} {rc:9.3g} | {str(out[0.0][0]):>7} {str(out[0.0][1]):>5} {out[0.0][2]:9.3g} {out[0.0][3]:7.4f} | "
          f"{str(out[0.315][0]):>10} {out[0.315][2]:9.3g} | {str(out[0.089][0]):>10} {out[0.089][2]:9.3g} | {ratio:6.3f}")

print("\nExcluded at 1 pc / 10 pc (of N):")
for f, (a, b, n) in counts.items():
    print(f"  f={f}: {a}/{n} at 1 pc, {b}/{n} at 10 pc")
print("\nVerdict flips f=0.315 -> f=0 at 1 pc (g, rc, ex_floored, ex_unfloored):", flips)
print("Unfloored survivors at 1 pc (g, rc, margin):", [(g, f'{rc:.3g}', f'{m:.3g}') for g, rc, m in surv0])
print("\nP1 monotonic (no unfloored pass where floored failed):", "HELD" if mono_ok else "FAILED")
print("P2 unfloored excluded >= f=0.315 excluded:", "HELD" if counts[0.0][0] >= counts[0.315][0] else "FAILED")
print("P3 survivor set moves by <= 2:", "HELD" if len(flips) <= 2 else f"FAILED ({len(flips)})")
print("P4 every unfloored survivor is g=2, rc<=1e-3:", "HELD" if all(g == 2.0 and rc <= 1e-3 * 1.0001 for g, rc, _ in surv0) else "FAILED")
