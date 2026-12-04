#!/usr/bin/env python3
r"""
Explorer 2026-12-04 -- P611.2's registered GC point (gamma = 2, rho_c = 0.161) under L3 on the 10-31 per-law refit,
then a top-hat smoothing-length grid with the kernel inside the action.
PREREG: gc_l3_on_refit_and_smoothing_PREREG.md (commit 4767883, before this file existed).

Code reuse: the loader, sigma_beta, make_dens, dstat, chi2 and fit_M of gc_per_law_refit.py are exec'd verbatim from that
file's text up to its "arm A identity" marker (no copy). The refit loop is the arm C loop of that file, unchanged except
that it is wrapped in a function. The only new code is the L3_D force law and the top-hat operator.

usage: gc_l3_on_refit_and_smoothing.py ARM [NMAX]
  ARM in: newton, l2, l3id (L3 with C'=0, D=0), l3_0, l3_0.3, l3_1, l3_3, l3_10, catalogue
"""
import sys, math, json, time
import numpy as np

src = open('gc_per_law_refit.py').read()
exec(src.split('# ------------------------------------------------------------------ arm A identity')[0])
from gc_window_under_l3_monopole import dC

RHO_C, GAMMA = 0.161, 2.0
Cfl = lambda rho_over: OMEGA_M + (1 - OMEGA_M) * np.tanh(GAMMA * np.log1p(rho_over))


_band = {}
def tophat_u(n, h, D, f):
    """Spherical top-hat ball average (radius D) on the uniform midpoint grid u_i = (i + 1/2) h. Banded: O(n D/h)."""
    key = (n, h, D)
    if key not in _band:
        u = (np.arange(n) + 0.5) * h; K = int(math.ceil(D / h)) + 1; rows = []
        for k in range(-K, K + 1):
            j = np.arange(n) + k; ok = (j >= 0) & (j < n); jj = np.clip(j, 0, n - 1)
            R, S = u, u[jj]
            frac = np.clip((D**2 - (R - S)**2) / (4 * R * S), 0.0, 1.0)
            frac = np.where(S + R <= D, 1.0, np.where(np.abs(R - S) >= D, 0.0, frac))
            rows.append((jj, np.where(ok, 4 * math.pi * S**2 * h * frac / (4 / 3 * math.pi * D**3), 0.0)))
        _band.clear(); _band[key] = rows
    return sum(w * f[jj] for jj, w in _band[key])


def make_l3D(D, striction=1.0, stats=None):
    """D = 0: identical to make_l3 of gc_window_under_l3_monopole.py on the sigma_beta grid.
    D > 0 (kernel inside the action): rho_s = T_D*rho; g = g_N/C(rho_s); Psi_s = T_D*[C'(rho_s) g^2/8 pi G];
    acceleration g + dPsi_s/dr. Done on a uniform auxiliary grid (h = min(D/10, r_c/3)) out to r_t + 2D, with rho = 0 and
    g_N = G M/r^2 outside the body: the striction source is a FIELD quantity and does not vanish outside the body.
    (Implementation fixes 2026-12-04, found on six clusters' catalogue models before any refit run at D > 0: (i) Q
    evaluated only on the body grid was set to 0 beyond r_t and gave a spurious outward force within D of r_t; (ii) the
    sigma_beta geometric grid is coarser than D near r_t.)"""
    def g(gN, rho, r):
        if D == 0:
            gs = gN / Cfl(rho / RHO_C)
            Psi = striction * dC(rho, RHO_C, GAMMA) * gs**2 / (8 * np.pi * G)
            out = gs + np.gradient(Psi, r)
            if stats is not None: stats.append(float(np.min(out / gs)))
            return out
        rt = r[-1]
        rc_est = r[np.argmin(abs(rho / rho[0] - 2**-1.5))]
        h = min(D / 10, rc_est / 3); n = int(math.ceil((rt + 2 * D) / h))
        u = (np.arange(n) + 0.5) * h
        lr = np.log(r); inside = u < rt
        rho_u = np.where(inside, np.exp(np.interp(np.log(u), lr, np.log(rho))), 0.0)
        gN_u = np.where(u < r[0], gN[0] * u / r[0],
                        np.where(inside, np.exp(np.interp(np.log(u), lr, np.log(gN))), gN[-1] * (rt / u)**2))
        rs = tophat_u(n, h, D, rho_u)
        gs_u = gN_u / Cfl(rs / RHO_C)
        Psi = tophat_u(n, h, D, striction * dC(rs, RHO_C, GAMMA) * gs_u**2 / (8 * np.pi * G))
        gs = gN / Cfl(np.interp(r, u, rs) / RHO_C)
        out = gs + np.interp(r, u, np.gradient(Psi, u))
        if stats is not None: stats.append(float(np.min(out / gs)))
        return out
    return g


S28 = [S for S in sel if not S['cc']]; N = len(S28)
import os
if os.environ.get('GC_WIDE') == '1':   # POST-HOC sensitivity: wider r_t and beta grids (prior unchanged)
    RT_GRID = np.geomspace(0.3, 10.0, 19); BETAS = (-0.6, -0.3, 0.0, 0.3, 0.6)


sigma_beta_modhubble = sigma_beta


def sigma_beta_king(M, r_c, r_t, gfun, Rb, beta, ngrid=700):
    """POST-HOC ADDENDUM (commit 0840bcf): sigma_beta of gc_per_law_refit.py with the King (1962) density in place of the
    hard-truncated ModHubble. Jeans/projection code is the same as sigma_beta; the grid is refined toward r_t."""
    r = np.unique(np.concatenate([np.geomspace(max(1e-3, r_t * 1e-5), r_t * (1 - 1e-9), ngrid),
                                  r_t - np.geomspace(1e-6 * r_t, 0.5 * r_t, 300)]))
    xt2 = 1 + (r_t / r_c)**2
    z = np.sqrt((1 + (r / r_c)**2) / xt2); z = np.minimum(z, 1.0)
    shape = np.maximum((np.arccos(z) / z - np.sqrt(np.maximum(1 - z**2, 0))) / z**2, 0) + 1e-300
    m_in = 4 * math.pi * r**2 * shape
    Mcum = np.concatenate([[4 / 3 * math.pi * r[0]**3 * shape[0]], 4 / 3 * math.pi * r[0]**3 * shape[0]
                           + np.cumsum((m_in[1:] + m_in[:-1]) / 2 * np.diff(r))])
    A = M / Mcum[-1]; rho = A * shape; Menc = A * Mcum
    g = gfun(G * Menc / r**2, rho, r)
    outs = []
    for bt in (beta if isinstance(beta, tuple) else (beta,)):
        integ = r**(2 * bt) * rho * g
        dP = (integ[:-1] + integ[1:]) / 2 * np.diff(r)
        P = r**(-2 * bt) * np.concatenate([np.cumsum(dP[::-1])[::-1], [0.0]])
        out = np.full(len(Rb), np.nan)
        for i, R in enumerate(Rb):
            mm = r > R
            if mm.sum() < 5: continue
            rr = r[mm]; w = rr / np.sqrt(np.maximum(rr**2 - R**2, 1e-12))
            num = np.trapz(2 * (1 - bt * R**2 / rr**2) * P[mm] * w, rr); den = np.trapz(2 * rho[mm] * w, rr)
            if den > 0: out[i] = math.sqrt(max(num / den, 0.0))
        outs.append(out)
    return outs if isinstance(beta, tuple) else outs[0]


def arm_law(arm):
    arm = arm[2:] if arm.startswith('K_') else arm
    if arm == 'newton': return g_newton
    if arm == 'l2': return make_dens(GAMMA, RHO_C)
    if arm == 'l3id': return make_l3D(0.0, striction=0.0)
    if arm.startswith('l3c_'):   # POST-HOC generosity check: outward net force clipped to 0 (escaping matter exerts no pressure)
        f = make_l3D(float(arm.split('_')[1])); return lambda gN, rho, r: np.maximum(f(gN, rho, r), 0.0)
    return make_l3D(float(arm.split('_')[1]))


def refit(arm, nmax):
    global sigma_beta
    sigma_beta = sigma_beta_king if arm.startswith('K_') else sigma_beta_modhubble
    arm_full = arm; arm = arm[2:] if arm.startswith('K_') else arm
    out = []
    for j, S in enumerate(S28[:nmax]):
        gf = arm_law(arm); best = None
        for fr in RT_GRID:
            rt = max(fr * S['rt_H'], 1.05 * S['rmax'])
            pen = (math.log10(rt / S['rt_H']) / PRIOR_DEX)**2
            for bt in BETAS:
                c2, lfm, mo = fit_M(S, gf, S['c']['r_c'], rt, bt)
                if best is None or c2 + pen < best[0]: best = (c2 + pen, rt, bt, lfm, mo)
        # outward-g at the best fit (L3 arms only)
        nout = None
        if arm.startswith('l3_'):
            st = []; sigma_beta(S['c']['M'] * 10**best[3], S['c']['r_c'], best[1], make_l3D(float(arm.split('_')[1]), stats=st), S['r'], best[2])
            nout = st[0]
        out.append(dict(name=S['name'], chi2=best[0], lrt=math.log10(best[1] / S['rt_H']), beta=best[2], lf=best[3],
                        d=float(dstat(S, best[4])), min_g_ratio_bestfit=nout))
        print(f"  [{j+1}/{N}] {S['name']:9s} chi2 {best[0]:7.2f} lrt {out[-1]['lrt']:+.2f} b {best[2]:+.1f} lf {best[3]:+.2f}"
              + (f"  min g/gs {nout:+.2f}" if nout is not None else ''), flush=True)
    return out


def catalogue():
    """Outward-g count on catalogue models (Baumgardt M, r_c, r_t; beta 0) at the registered knee, per D; and C3."""
    res = {}
    for D in (0.0, 0.3, 1.0, 3.0, 10.0):
        mins = []
        for S in S28:
            st = []; sigma_beta(S['c']['M'], S['c']['r_c'], S['c']['r_t'], make_l3D(D, stats=st), S['r'], 0.0)
            mins.append(st[0])
        res[D] = mins
        print(f"  D = {D:5.1f} pc: outward-g clusters {sum(m < 0 for m in mins):2d}/{N}  min ratio {min(mins):+.2f}  "
              f"median {np.median(mins):+.3f}", flush=True)
    # C3: smoothing at D = 0.3 vs core, median-r_c cluster
    S = sorted(S28, key=lambda S: S['c']['r_c'])[N // 2]
    mod = ModHubble(S['c']['M'], S['c']['r_c'], S['c']['r_t'])
    r = np.geomspace(max(1e-3, mod.r_t * 1e-5), mod.r_t * (1 - 1e-9), 700)
    rho = mod.rho0 * (1 + (r / mod.rc)**2)**-1.5
    D = 0.3; h = min(D / 10, mod.rc / 3); n = int(math.ceil((mod.r_t + 2 * D) / h)); u = (np.arange(n) + 0.5) * h
    rho_u = np.where(u < mod.r_t, mod.rho0 * (1 + (u / mod.rc)**2)**-1.5, 0.0)
    rs = np.interp(r, u, tophat_u(n, h, D, rho_u)); i = np.argmin(abs(r - mod.rc))
    print(f"C3 {S['name']} r_c {mod.rc:.2f} pc: rho_s/rho at r_c (D = 0.3) = {rs[i]/rho[i]:.4f}  "
          f"{'PASS' if abs(rs[i]/rho[i]-1) < 0.02 else 'FAIL'}")
    return {str(k): v for k, v in res.items()}


if __name__ == '__main__':
    arm = sys.argv[1]; nmax = int(sys.argv[2]) if len(sys.argv) > 2 else N
    t0 = time.time()
    print(f"ARM {arm}  N = {N} (running {nmax})", flush=True)
    res = catalogue() if arm == 'catalogue' else refit(arm, nmax)
    if arm != 'catalogue':
        print(f"  sum chi2 {sum(x['chi2'] for x in res):.2f}")
    json.dump(res, open(f'gc_l3_refit_{arm}{"_wide" if os.environ.get("GC_WIDE") == "1" else ""}{"" if nmax == N else "_n"+str(nmax)}.json', 'w'), indent=1)
    print(f"[{time.time()-t0:.0f}s]")
