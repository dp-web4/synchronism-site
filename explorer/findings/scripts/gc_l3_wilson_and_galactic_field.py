#!/usr/bin/env python3
r"""
Explorer 2026-12-05 -- the registered GC point (gamma = 2, rho_c = 0.161) under L3 with a REGISTERED second smooth profile
(Wilson 1975 = LIMEPY g = 2) and the Galactic field inside Psi.  PREREG: gc_l3_wilson_and_galactic_field_PREREG.md
(commit 4c8395c, before this file existed).

Reuse: the 12-04 module gc_l3_on_refit_and_smoothing.py is imported (its exec of gc_per_law_refit.py gives S28, fit_M,
chi2, grids, prior; its sigma_beta_king, make_l3D, tophat_u, arm_law are used unchanged).  New code: the Wilson profile,
the l = 1 external mode, the L3 + g_ext (+ rho_bg) law, the refit driver.

usage: gc_l3_wilson_and_galactic_field.py ARM [NMAX]      ARM: {W,K}_{newton,l2,l3_0,l3e_0,l3e_1,l2b,l3eb_0}, controls
"""
import sys, os, math, json, time
import numpy as np
from scipy.integrate import solve_ivp
from scipy.special import gammainc

import gc_l3_on_refit_and_smoothing as B
from gc_l3_environment_diagnostic import rho_bg_mcmillan, harris_xyz

G, RHO_C, GAMMA = B.G, B.RHO_C, B.GAMMA
Cfl, dC = B.Cfl, B.dC
S28, N = B.S28, B.N
XYZ = harris_xyz()
GEXT = {S['name']: 233.0**2 / (S['c']['R_GC'] * 1000.0) for S in S28}            # (km/s)^2/pc
RHOBG = {S['name']: rho_bg_mcmillan(math.hypot(XYZ[S['name']][0] - 8.0, XYZ[S['name']][1]), XYZ[S['name']][2]) for S in S28}

# ------------------------------------------------------------------ Wilson (LIMEPY g = 2) table
GW = 2.0
_TAB = 'gc_wilson_table.npz'


def _wilson_one(W0, ny=1500):
    rhat = lambda phi: np.exp(phi) * gammainc(GW + 1.5, np.maximum(phi, 0.0))
    r0 = rhat(W0)
    def rhs(x, y):
        phi, dphi = y
        return [dphi, -9 * rhat(phi) / r0 - (2 * dphi / x if x > 0 else 0.0)]
    ev = lambda x, y: y[0]; ev.terminal = True; ev.direction = -1
    x0 = 1e-6
    sol = solve_ivp(rhs, (x0, 1e8), [W0 - 1.5 * x0**2 * 1.0, -3 * x0], events=ev, rtol=1e-10, atol=1e-12, dense_output=True)
    xt = sol.t_events[0][0]
    y = np.unique(np.concatenate([np.geomspace(1e-6, 1 - 1e-9, ny), 1 - np.geomspace(1e-9, 0.5, 400)]))
    phi = sol.sol(y * xt)[0]
    shape = rhat(np.maximum(phi, 0)) / r0
    # r_c: rho = rho0 / 2^1.5
    i = int(np.argmax(shape < 2**-1.5)); xx = y * xt
    xc = np.interp(2**-1.5, [shape[i], shape[i - 1]], [xx[i], xx[i - 1]])
    return xt / xc, y, shape


def wilson_table():
    if os.path.exists(_TAB):
        z = np.load(_TAB); return z['W'], z['ratio'], z['y'], z['shape']
    W = np.arange(0.2, 15.0001, 0.01); R = []; SH = []; y0 = None
    for w in W:
        ratio, y, sh = _wilson_one(w)
        if y0 is None: y0 = y
        R.append(ratio); SH.append(np.interp(y0, y, sh))
    np.savez(_TAB, W=W, ratio=np.array(R), y=y0, shape=np.array(SH))
    return wilson_table()


WT_W, WT_R, WT_Y, WT_SH = wilson_table()
_mono = int(np.argmax(np.diff(WT_R) <= 0)) + 1          # keep the monotonic branch (W0 <= ~8.86, r_t/r_c <= ~2185)
WT_W, WT_R, WT_SH = WT_W[:_mono], WT_R[:_mono], WT_SH[:_mono]
CLAMP = [0, 0]                      # [clamped calls, calls]


def wilson_shape(ratio):
    CLAMP[1] += 1
    if ratio < WT_R[0] or ratio > WT_R[-1]: CLAMP[0] += 1
    k = int(np.clip(np.searchsorted(WT_R, ratio), 1, len(WT_R) - 1))
    k = k if abs(WT_R[k] - ratio) < abs(WT_R[k - 1] - ratio) else k - 1
    return WT_SH[k]


def sigma_beta_profile(M, r_c, r_t, gfun, Rb, beta, prof, ngrid=700):
    """sigma_beta_king of the 12-04 script with the density shape swappable (prof = 'K' King 1962, 'W' Wilson)."""
    r = np.unique(np.concatenate([np.geomspace(max(1e-3, r_t * 1e-5), r_t * (1 - 1e-9), ngrid),
                                  r_t - np.geomspace(1e-6 * r_t, 0.5 * r_t, 300)]))
    if prof == 'K':
        xt2 = 1 + (r_t / r_c)**2
        z = np.sqrt((1 + (r / r_c)**2) / xt2); z = np.minimum(z, 1.0)
        shape = np.maximum((np.arccos(z) / z - np.sqrt(np.maximum(1 - z**2, 0))) / z**2, 0) + 1e-300
    else:
        shape = np.interp(r / r_t, WT_Y, wilson_shape(r_t / r_c)) + 1e-300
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


# ------------------------------------------------------------------ l = 1 external mode
def l1_mode(C, r):
    """(C r^2 f')' = 2 C f, f ~ r at the centre; normalised so the uniform part a = (2f/r + f')/3 = 1 at r[-1] (C constant
    beyond).  Returns f, f' on r, and b (f = r + b/r^2 outside)."""
    lr = np.log(r)
    Ci = lambda x: np.interp(math.log(x), lr, C)
    def rhs(x, y):
        c = Ci(x); return [y[1] / (c * x * x), 2 * c * y[0]]
    sol = solve_ivp(rhs, (r[0], r[-1]), [r[0], C[0] * r[0]**2], t_eval=r, rtol=1e-8, atol=1e-14, method='LSODA')
    f, p = sol.y; fp = p / (C * r**2)
    a = (2 * f[-1] / r[-1] + fp[-1]) / 3
    f, fp = f / a, fp / a
    b = (f[-1] - r[-1]) * r[-1]**2
    return f, fp, b


def make_l3e(gext, rho_bg=0.0, D=0.0, striction=1.0):
    """L3 at the registered knee with the Galactic field in Psi (angle-averaged) and an optional ambient density.
    D = 0: Psi = C'(rho_t) [g_s^2 + gext^2 <|grad f cos|^2>] / 8 pi G on the body grid.
    D > 0: the 12-04 make_l3D operator with the same extra term (field outside the body: f = r + b/r^2)."""
    def g(gN, rho, r):
        rt_ = rho + rho_bg
        if D == 0:
            C = Cfl(rt_ / RHO_C); gs = gN / C
            E2 = 0.0
            if gext:
                f, fp, _ = l1_mode(C, r); E2 = gext**2 * (fp**2 + 2 * (f / r)**2) / 3
            Psi = striction * dC(rt_, RHO_C, GAMMA) * (gs**2 + E2) / (8 * np.pi * G)
            return gs + np.gradient(Psi, r)
        rt = r[-1]
        rc_est = r[np.argmin(abs(rho / rho[0] - 2**-1.5))]
        h = min(D / 10, rc_est / 3); n = int(math.ceil((rt + 2 * D) / h))
        u = (np.arange(n) + 0.5) * h; lr = np.log(r); inside = u < rt
        rho_u = np.where(inside, np.exp(np.interp(np.log(u), lr, np.log(rho))), 0.0) + rho_bg
        gN_u = np.where(u < r[0], gN[0] * u / r[0],
                        np.where(inside, np.exp(np.interp(np.log(u), lr, np.log(gN))), gN[-1] * (rt / u)**2))
        rs = B.tophat_u(n, h, D, rho_u)
        Cu = Cfl(rs / RHO_C); gs_u = gN_u / Cu
        E2u = 0.0
        if gext:
            Cb = Cfl(np.interp(r, u, rs) / RHO_C)
            f, fp, b = l1_mode(Cb, r)
            e_in = (fp**2 + 2 * (f / r)**2) / 3
            uo = np.maximum(u, 1e-30)
            e_out = ((1 - 2 * b / uo**3)**2 + 2 * (1 + b / uo**3)**2) / 3
            E2u = gext**2 * np.where(inside, np.interp(u, r, e_in), e_out)
        Psi = B.tophat_u(n, h, D, striction * dC(rs, RHO_C, GAMMA) * (gs_u**2 + E2u) / (8 * np.pi * G))
        gs = gN / Cfl(np.interp(r, u, rs) / RHO_C)
        return gs + np.interp(r, u, np.gradient(Psi, u))
    return g


def law_for(arm, S):
    a = arm[2:]
    if a == 'newton': return B.g_newton
    if a == 'l2': return B.make_dens(GAMMA, RHO_C)
    if a == 'l2b':
        rb = RHOBG[S['name']]; return lambda gN, rho, r: gN / Cfl((rho + rb) / RHO_C)
    if a == 'l3_0': return B.make_l3D(0.0)
    if a == 'l3e0g_0': return make_l3e(0.0)                     # C2 identity
    if a.startswith('l3eb_'): return make_l3e(GEXT[S['name']], RHOBG[S['name']], float(a.split('_')[1]))
    if a.startswith('l3e_'): return make_l3e(GEXT[S['name']], 0.0, float(a.split('_')[1]))
    raise ValueError(arm)


def refit(arm, nmax):
    prof = arm[0]
    B.sigma_beta = lambda M, r_c, r_t, gfun, Rb, beta, ngrid=700: sigma_beta_profile(M, r_c, r_t, gfun, Rb, beta, prof, ngrid)
    out = []
    for j, S in enumerate(S28[:nmax]):
        gf = law_for(arm, S); best = None
        for fr in B.RT_GRID:
            rt = max(fr * S['rt_H'], 1.05 * S['rmax'])
            pen = (math.log10(rt / S['rt_H']) / B.PRIOR_DEX)**2
            for bt in B.BETAS:
                c2, lfm, mo = B.fit_M(S, gf, S['c']['r_c'], rt, bt)
                if best is None or c2 + pen < best[0]: best = (c2 + pen, rt, bt, lfm, mo)
        cl_best = None
        if prof == 'W':
            c0 = CLAMP[0]; wilson_shape(best[1] / S['c']['r_c']); cl_best = CLAMP[0] > c0
        out.append(dict(name=S['name'], chi2=best[0], lrt=math.log10(best[1] / S['rt_H']), beta=best[2], lf=best[3],
                        clamped=cl_best))
        print(f"  [{j+1}/{N}] {S['name']:9s} chi2 {best[0]:8.2f} lrt {out[-1]['lrt']:+.2f} b {best[2]:+.1f} lf {best[3]:+.2f}"
              + ("  CLAMPED" if cl_best else ''), flush=True)
    return out


def control_c3():
    r = np.geomspace(1e-3, 10.0, 4000)
    C = 0.315 + (1 - 0.315) * 0.5 * (1 - np.tanh((r - 1.0) / 0.01))
    f, fp, b = l1_mode(C, r)
    F = f[0] / r[0]; target = 3 * 0.315 / (1 + 2 * 0.315)
    print(f"C3 l=1 solver: interior f/r {F:.4f} vs 3e_out/(e_in+2e_out) {target:.4f}  "
          f"{'PASS' if abs(F / target - 1) < 0.01 else 'FAIL'}")


if __name__ == '__main__':
    arm = sys.argv[1]; nmax = int(sys.argv[2]) if len(sys.argv) > 2 else N
    t0 = time.time()
    if arm == 'c3':
        control_c3(); sys.exit()
    if arm == 'wtable':
        print(f"Wilson table: W0 {WT_W[0]:.2f}-{WT_W[-1]:.2f}, r_t/r_c {WT_R[0]:.2f}-{WT_R[-1]:.3g}, monotonic "
              f"{bool(np.all(np.diff(WT_R) > 0))}"); sys.exit()
    print(f"ARM {arm}  N = {N} (running {nmax})", flush=True)
    res = refit(arm, nmax)
    print(f"  sum chi2 {sum(x['chi2'] for x in res):.2f}")
    if arm[0] == 'W': print(f"  Wilson W0 clamps: {CLAMP[0]}/{CLAMP[1]} calls; best fits clamped {sum(bool(x['clamped']) for x in res)}/{len(res)}")
    json.dump(res, open(f'gc_l3e_refit_{arm}{"" if nmax == N else "_n" + str(nmax)}.json', 'w'), indent=1)
    print(f"[{time.time()-t0:.0f}s]")
