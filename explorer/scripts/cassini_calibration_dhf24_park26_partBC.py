"""Cassini calibration vs DHF24 / Park+26: Part B (SPARC side, delta family) and C (compander, same footing).
Explorer 2026-11-28. PREREG: findings/PREREG-cassini-calibration-against-dhf24-and-park26-20261128.md (commit 3cc8d11).

Approximation of DHF24's inference (their NUTS marginalisation is replaced by a profile/analytic hybrid):
- cuts Q != 3, Inc >= 30 deg, eV/V <= 0.10 (DHF24 Sec 2.1);
- per point sigma^2 = (2 eV/V / ln10)^2 + sigma_int^2, sigma_int fitted;
- per galaxy log g_obs offset eps from D and i (g_obs ~ 1/(D sin^2 i), g_bar D-independent), Gaussian prior width
  from e_D/D and e_Inc, marginalised analytically (variant 'noDi' switches it off);
- Upsilon_d (and Upsilon_b) per galaxy profiled on a grid under a lognormal prior: 25 % (0.1086 dex) around the centre,
  centre fixed at 0.5/0.7 ('fid') or free ('freehyper'); Upsilon_gas = 1;
- algebraic MOND, no EFE. Q2 at the fitted (a0, shape), g_ext = the Q2-minimising value in [2.00, 2.48]e-10
  (DHF24 method i; Part A showed their printed Q2 use it).
PREREG deviation: the PREREG wrote the fiducial widths as 0.125/0.175 dex; DHF24's numbers are 25 % of 0.5/0.7, so 0.1086 dex.
"""
import sys
import time
import numpy as np
from scipy.optimize import minimize, minimize_scalar

sys.path.insert(0, '/home/dp/ai-workspace/Synchronism/simulations')
from sparc_cassini_q2 import TanhLogNu, qumond_q, q2_si  # noqa: E402

D = '/home/dp/ai-workspace/Synchronism/simulations/sparc_real_data/'
KPC, KMS, LN10 = 3.0856775814913673e19, 1e3, np.log(10)
WL = 0.25 / LN10  # 25 % in dex

# galaxy table
GT = {}
for line in open(D + 'SPARC_Lelli2016c.mrt'):
    p = line.split()  # this copy is right-aligned, not byte-aligned to its ReadMe; split on whitespace
    if len(p) < 18:
        continue
    try:
        name = p[0]; dist = float(p[2]); ed = float(p[3]); inc = float(p[5]); ei = float(p[6]); q = int(p[17])
    except ValueError:
        continue
    GT[name] = (dist, ed, inc, ei, q)

rows = []
for line in open(D + 'MassModels_Lelli2016c.mrt'):
    p = line.split()
    if len(p) != 10:
        continue
    try:
        _, R, V, eV, Vg, Vd, Vb, _, _ = map(float, p[1:])
    except ValueError:
        continue
    g = p[0]
    if g not in GT or R <= 0 or V <= 0 or eV / V > 0.10:
        continue
    dist, ed, inc, ei, q = GT[g]
    if q == 3 or inc < 30:
        continue
    Rm = R * KPC
    rows.append((g, (V * KMS)**2 / Rm, 2 * eV / V / LN10, Vg * abs(Vg) * KMS**2 / Rm, Vd * abs(Vd) * KMS**2 / Rm,
                 Vb * abs(Vb) * KMS**2 / Rm))
GID = np.array([r[0] for r in rows])
A = np.array([r[1:] for r in rows])
LGOBS, SOBS, GG, GD, GB = np.log10(A[:, 0]), A[:, 1], A[:, 2], A[:, 3], A[:, 4]
GALS = list(dict.fromkeys(GID))
IDX = {g: np.where(GID == g)[0] for g in GALS}
HASB = {g: bool(np.any(GB[IDX[g]] > 0)) for g in GALS}
SEPS = {}
for g in GALS:
    dist, ed, inc, ei, _ = GT[g]
    SEPS[g] = np.hypot(ed / dist / LN10, 2 * np.cos(np.radians(inc)) / np.sin(np.radians(inc)) * np.radians(ei) / LN10)
print(f"B1 sample: {len(GID)} points, {len(GALS)} galaxies, {sum(HASB.values())} with bulge (DHF24: 2696/147/31)", flush=True)

GRID = np.arange(-1.5, 0.6001, 0.0125)


def nu_delta(d):
    def f(y):
        with np.errstate(over='ignore', under='ignore', invalid='ignore'):
            return (-np.expm1(-y ** (d / 2.0))) ** (-1.0 / d)
    return f


def gal_m2ll(ii, lud, lub, nu, a0, sint, use_eps, seps, hasb):
    """-2 ln L for one galaxy over a vector of (lud, lub) candidates (broadcast on axis 0)."""
    gb = GG[ii][None, :] + 10**lud[:, None] * GD[ii][None, :] + (10**lub[:, None] * GB[ii][None, :] if hasb else 0)
    bad = np.any(gb <= 0, axis=1)
    gb = np.where(gb > 0, gb, 1e-30)
    r = LGOBS[ii][None, :] - np.log10(gb * nu(gb / a0))
    s2 = SOBS[ii]**2 + sint**2
    w = 1 / s2
    out = np.sum(w * r * r, axis=1) + np.sum(np.log(s2))
    if use_eps:
        sw = np.sum(w); swr = np.sum(w * r, axis=1)
        out = out - swr**2 / (sw + 1 / seps**2) + np.log(1 + seps**2 * sw)
    return np.where(bad, 1e12, out)


def gal_best(g, nu, a0, sint, lmu_d, lmu_b, use_eps):
    ii = IDX[g]
    if not HASB[g]:
        tot = gal_m2ll(ii, GRID, None, nu, a0, sint, use_eps, SEPS[g], False) + ((GRID - lmu_d) / WL)**2
        k = int(np.argmin(tot))
        if 0 < k < len(GRID) - 1:
            y0, y1, y2 = tot[k - 1], tot[k], tot[k + 1]
            den = y0 - 2 * y1 + y2
            return y1 - (y0 - y2)**2 / (8 * den) if den > 0 else y1
        return tot[k]
    lub = lmu_b
    for _ in range(3):
        td = gal_m2ll(ii, GRID, np.full_like(GRID, lub), nu, a0, sint, use_eps, SEPS[g], True) + ((GRID - lmu_d) / WL)**2 \
            + ((lub - lmu_b) / WL)**2
        lud = GRID[int(np.argmin(td))]
        tb = gal_m2ll(ii, np.full_like(GRID, lud), GRID, nu, a0, sint, use_eps, SEPS[g], True) + ((lud - lmu_d) / WL)**2 \
            + ((GRID - lmu_b) / WL)**2
        lub = GRID[int(np.argmin(tb))]
    return float(np.min(tb))


def objective(x, mk, gals, mode, use_eps):
    la0, shape, lsint = x[0], x[1], x[2]
    if not (0.15 <= shape <= 12 and -2.5 <= lsint <= -0.5 and -11 <= la0 <= -9):
        return 1e15
    nu = mk(shape)
    lmu_d = x[3] if mode == 'freehyper' else np.log10(0.5)
    lmu_b = (x[4] if len(x) > 4 else np.log10(0.7)) if mode == 'freehyper' else np.log10(0.7)
    return sum(gal_best(g, nu, 10**la0, 10**lsint, lmu_d, lmu_b, use_eps) for g in gals)


def q2min(nu, a0):
    r = minimize_scalar(lambda ge: q2_si(qumond_q(nu, ge * 1e-10 / a0).q, a0), bounds=(2.0, 2.48), method='bounded',
                        options={'xatol': 1e-3})
    return r.fun, r.x


def fit(label, mk, gals, mode, use_eps, x0):
    t0 = time.time()
    r = minimize(objective, x0, args=(mk, gals, mode, use_eps), method='Nelder-Mead',
                 options={'xatol': 1e-4, 'fatol': 0.05, 'maxiter': 1500, 'adaptive': True})
    x = r.x
    # Hessian in (la0, shape) with the other params re-profiled cheaply: use full-dim numerical Hessian
    n = len(x); h = np.array([0.004, 0.02 * max(1, x[1]), 0.01] + [0.01] * (n - 3))
    H = np.zeros((n, n)); f0 = r.fun
    for i in range(n):
        for j in range(i, n):
            ei = np.zeros(n); ej = np.zeros(n); ei[i] = h[i]; ej[j] = h[j]
            fpp = objective(x + ei + ej, mk, gals, mode, use_eps); fmm = objective(x - ei - ej, mk, gals, mode, use_eps)
            fpm = objective(x + ei - ej, mk, gals, mode, use_eps); fmp = objective(x - ei + ej, mk, gals, mode, use_eps)
            H[i, j] = H[j, i] = (fpp - fpm - fmp + fmm) / (4 * h[i] * h[j])
    try:
        cov = 2 * np.linalg.inv(H)
    except np.linalg.LinAlgError:
        cov = np.full((n, n), np.nan)
    a0 = 10**x[0]
    q, ge = q2min(mk(x[1]), a0)
    # gradient of Q2 wrt (la0, shape)
    dq_da = (q2min(mk(x[1]), 10**(x[0] + 0.002))[0] - q2min(mk(x[1]), 10**(x[0] - 0.002))[0]) / 0.004
    ds = 0.01 * max(1, x[1])
    dq_ds = (q2min(mk(x[1] + ds), a0)[0] - q2min(mk(x[1] - ds), a0)[0]) / (2 * ds)
    gvec = np.array([dq_da, dq_ds])
    sq = float(np.sqrt(max(gvec @ cov[:2, :2] @ gvec, 0)))
    tp = (q - 1.6e-27) / np.hypot(1.8e-27, sq); td = (q - 3e-27) / np.hypot(3e-27, sq)
    extra = ''
    if mode == 'freehyper':
        extra = f" mu_d {10**x[3]:.3f}" + (f" mu_b {10**x[4]:.3f}" if n > 4 else '')
    se = np.sqrt(np.diag(cov))
    print(f"{label:34s} shape {x[1]:.3f}±{se[1]:.3f} a0 {a0:.4e} (±{se[0]*LN10*a0:.1e}) sint {10**x[2]:.4f}{extra} "
          f"m2lnL {f0:.1f} | Q2 {q*1e27:6.2f}±{sq*1e27:.2f}e-27 @g{ge:.2f} | Park {tp:5.2f}σ  DHF {td:5.2f}σ  "
          f"[{r.nfev} ev, {time.time()-t0:.0f}s]", flush=True)
    return x, f0, q, sq, tp, td


if __name__ == '__main__':
    which = sys.argv[1] if len(sys.argv) > 1 else 'all'
    nob = [g for g in GALS if not HASB[g]]
    L5, L7 = np.log10(0.5), np.log10(0.7)
    if which in ('all', 'B'):
        print("--- Part B (delta family) ---")
        fit('B2 noBulge freehyper +D,i', nu_delta, nob, 'freehyper', True, [np.log10(1.0e-10), 2.0, np.log10(0.04), np.log10(0.8)])
        fit('B2v noBulge freehyper no D,i', nu_delta, nob, 'freehyper', False, [np.log10(1.0e-10), 2.0, np.log10(0.06), np.log10(0.8)])
        fit('B4 all fiducial +D,i', nu_delta, GALS, 'fid', True, [np.log10(1.03e-10), 1.0, np.log10(0.035)])
        fit('B5 all freehyper +D,i', nu_delta, GALS, 'freehyper', True, [np.log10(1.04e-10), 1.3, np.log10(0.035), np.log10(0.7), L7])
    if which in ('all', 'C'):
        print("--- Part C (compander tanh-log) ---")
        fit('C1 noBulge freehyper +D,i', TanhLogNu, nob, 'freehyper', True, [np.log10(1.0e-10), 1.0, np.log10(0.04), np.log10(0.8)])
        fit('C2 all fiducial +D,i', TanhLogNu, GALS, 'fid', True, [np.log10(0.6e-10), 0.6, np.log10(0.035)])
        fit('C5 all freehyper +D,i', TanhLogNu, GALS, 'freehyper', True, [np.log10(0.6e-10), 0.6, np.log10(0.035), np.log10(0.7), L7])
