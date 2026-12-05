#!/usr/bin/env python3
"""Explorer 2026-12-05. PRE-REGISTRATION DIAGNOSTIC (no chi2, no fit): the Galactic environment of the 28 refit clusters.
Per cluster: R_GC (Baumgardt), z (Harris X,Y,Z with R0 = 8.0 kpc), g_ext = 233^2/R_GC (the 10-31 refit's own MOND+EFE
choice), ambient BARYONIC density rho_bg from McMillan (2017) thin + thick disc + bulge (no gas, no halo; no DM in the
framework), and on the catalogue King model (Baumgardt M, r_c, r_t): knee radius (rho = rho_c) and g_s there."""
import math, numpy as np
src = open('gc_per_law_refit.py').read()
exec(src.split('# ------------------------------------------------------------------ arm A identity')[0])
RHO_C, GAMMA = 0.161, 2.0
Cfl = lambda x: OMEGA_M + (1 - OMEGA_M) * np.tanh(GAMMA * np.log1p(x))
S28 = [S for S in sel if not S['cc']]


def rho_bg_mcmillan(R, z):          # R, z in kpc -> Msun/pc^3
    thin = 895.7 / (2 * 300.0) * math.exp(-abs(z) / 0.300 - R / 2.499)
    thick = 183.0 / (2 * 900.0) * math.exp(-abs(z) / 0.900 - R / 3.02)
    rp = math.sqrt(R**2 + (z / 0.5)**2)
    bulge = 98.4 / (1 + rp / 0.075)**1.8 * math.exp(-(rp / 2.1)**2)
    return thin + thick + bulge


def harris_xyz():
    out = {}
    lines = open('data/harris2010_mwgc.dat').read().splitlines()
    i0 = next(i for i, l in enumerate(lines) if 'Part I:' in l)
    i1 = next(i for i, l in enumerate(lines) if 'Part II:' in l)
    for l in lines[i0:i1]:
        p = l.split()
        if len(p) > 6 and l[:12].strip() and not l.strip().startswith('ID'):
            try: out[l[:12].strip()] = tuple(float(v) for v in p[-3:])
            except ValueError: pass
    return out


def king(M, rc, rt, n=4000):
    r = np.geomspace(rt * 1e-5, rt * (1 - 1e-9), n)
    z = np.minimum(np.sqrt((1 + (r / rc)**2) / (1 + (rt / rc)**2)), 1)
    sh = np.maximum((np.arccos(z) / z - np.sqrt(np.maximum(1 - z**2, 0))) / z**2, 0)
    m = 4 * math.pi * r**2 * sh
    Mc = np.concatenate([[0], np.cumsum((m[1:] + m[:-1]) / 2 * np.diff(r))])
    A = M / Mc[-1]
    return r, A * sh, A * Mc


if __name__ == '__main__':
    xyz = harris_xyz()
    print(f"{'name':9s} {'R_GC':>5s} {'z':>5s} {'rho_bg/rc':>9s} {'g_ext':>6s} {'r_knee':>6s} {'g_s@knee':>8s} {'gext/gs':>7s} {'C(bg)':>5s}")
    rows = []
    for S in S28:
        c = S['c']; X, Y, Z = xyz[S['name']]; R = math.hypot(X - 8.0, Y)
        rb = rho_bg_mcmillan(R, Z); gext = 233.0**2 / (c['R_GC'] * 1000)
        r, rho, Me = king(c['M'], c['r_c'], c['r_t'])
        ok = rho > 0
        i = int(np.argmin(abs(np.log(rho[ok] / RHO_C)))) if rho[ok].min() < RHO_C < rho.max() else None
        rk = r[ok][i] if i is not None else float('nan')
        gs = G * Me[ok][i] / rk**2 / Cfl(1.0) if i is not None else float('nan')
        rows.append((S['name'], c['R_GC'], Z, rb / RHO_C, gext, rk, gs, gext / gs, Cfl(rb / RHO_C)))
        print(f"{S['name']:9s} {c['R_GC']:5.1f} {Z:+5.1f} {rb/RHO_C:9.3g} {gext:6.2f} {rk:6.1f} {gs:8.3f} {gext/gs:7.2f} {Cfl(rb/RHO_C):5.3f}")
    a = np.array([x[3] for x in rows]); b = np.array([x[7] for x in rows])
    print(f"\nrho_bg/rho_c: median {np.median(a):.3g}; >0.1: {(a > 0.1).sum()}/28; >1: {(a > 1).sum()}/28")
    print(f"g_ext/g_s at knee: median {np.nanmedian(b):.2f}; >1: {(b > 1).sum()}/28   (units (km/s)^2/pc; 1 = 3.24e-11 m/s^2)")
