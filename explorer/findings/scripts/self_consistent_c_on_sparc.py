#!/usr/bin/env python3
"""Self-consistent C = tanh(K(rho) C + h), K = gamma ln(1 + rho/rho_c), scored on the SPARC rows.
Explorer 2026-12-13. PREREG_self_consistent_c_on_sparc_20261213.md (commit 9efb079) written first.
Loader/likelihood frozen from two_pillars_head_to_head_fit (h_disc 0.3 kpc, Upsilon_disk 0.5, sigma_int free).
"""
import os
import sys
import numpy as np
from scipy.optimize import minimize, brentq

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import two_pillars_head_to_head_fit as H  # noqa: E402

RNG = np.random.default_rng(20261213)
MSUN_PC3 = H.L.MSUN / H.L.PC ** 3
GID, GB, GO, RHO, VF, EL = H.build()
GL, LG = np.log10(GO), np.log10(GB)
LR = np.log10(RHO / MSUN_PC3)
N = len(GO)
LN_N = np.log(N)
GAL = np.unique(GID)
IDX = [np.where(GID == g)[0] for g in GAL]
NM = dict(maxiter=20000, xatol=1e-9, fatol=1e-10)
CLIP = 1e-12


def c_star(K, h, nit=64):
    """Largest root in [0,1] of tanh(K C + h) = C (f is concave on [0,1] for h >= 0, so bisection is exact)."""
    K = np.asarray(K, float)
    lo = np.zeros_like(K)
    hi = np.ones_like(K)
    for _ in range(nit):
        mid = 0.5 * (lo + hi)
        pos = np.tanh(K * mid + h) - mid > 0
        lo = np.where(pos, mid, lo)
        hi = np.where(pos, hi, mid)
    return 0.5 * (lo + hi)


def K_of(rho, gam, rc):
    return gam * np.log1p(rho / rc)


def mlog_sc(gam, rc, h, rho=RHO, gb=GB):
    return np.log10(gb / np.clip(c_star(K_of(rho, gam, rc), h), CLIP, None))


def fit(model, seeds):
    best = None
    for s in seeds:
        r = minimize(model, s, method="Nelder-Mead", options=NM)
        if best is None or r.fun < best.fun:
            best = r
    return best


# ------------------------------------------------------------------ statistics
def design(lg, lr):
    z = lg - lg.mean()
    return np.column_stack([z ** 0, z, z ** 2, z ** 3, lr - lr.mean()])


def wls(X, y, w):
    sw = np.sqrt(w)
    return np.linalg.lstsq(X * sw[:, None], y * sw, rcond=None)[0]


def beta_of(logB, w):
    return wls(design(LG, LR), logB, w)[-1]


def beta_boot(y, w, nboot=400):
    b0 = beta_of(y, w)
    bs = np.empty(nboot)
    for b in range(nboot):
        pick = np.concatenate([IDX[i] for i in RNG.integers(0, len(IDX), len(IDX))])
        bs[b] = wls(design(LG[pick], LR[pick]), y[pick], w[pick])[-1]
    return b0, np.percentile(bs, [2.5, 97.5])


def pp(m, ls):
    v = EL ** 2 + np.exp(ls) ** 2
    return (GL - m) ** 2 / v + np.log(v)


def main():
    # ---- solver controls
    k, hh = 1.2, 0.0
    ref = brentq(lambda c: np.tanh(k * c + hh) - c, 1e-6, 1)
    print(f"SOLVER control K=1.2 h=0: bisection {c_star(np.array([k]), hh)[0]:.12f}  brentq {ref:.12f}")
    print(f"SOLVER control K=0 h=0.1: {c_star(np.array([0.0]), 0.1)[0]:.12f}  tanh(0.1) {np.tanh(0.1):.12f}")
    print(f"SOLVER control K=0.9 h=0: {c_star(np.array([0.9]), 0.0)[0]:.3e} (expect ~0)")
    print(f"N = {N}, galaxies {len(GAL)}; log rho [Msun/pc3] min {LR.min():+.2f} median {np.median(LR):+.2f} max {LR.max():+.2f}")

    # ---- comparators
    rG = H.fit_pillarB(GB, GL, EL)
    mG = np.log10(H.solve_gobs_implicit(GB, np.exp(rG.x[0]), np.exp(rG.x[1])))
    rF = H.fit_pillarA(GB, GL, EL, RHO, VF, mode="global")
    gF, rcF = np.exp(rF.x[0]), np.exp(rF.x[1])
    mF = np.log10(GB / np.clip(H.C_tanh(RHO / rcF, gF), CLIP, None))
    print(f"IDENTITY G -2lnL {2*rG.fun:.1f} (target -7564.2);  F -2lnL {2*rF.fun:.1f} (target -4721.7) "
          f"gamma {gF:.4f} rho_c {rcF/MSUN_PC3:.3e}")
    w = 1.0 / (EL ** 2 + np.exp(rG.x[2]) ** 2)

    bD, ciD = beta_boot(GL - LG, w, nboot=1000)
    print(f"\n#1 DATA beta {bD:+.4f}  95% CI [{ciD[0]:+.4f}, {ciD[1]:+.4f}]  (11-04 on file: +0.0029 [-0.0220, +0.0274])")
    print(f"   beta_G (no rho in model) {beta_of(mG - LG, w):+.4f};  beta_F {beta_of(mF - LG, w):+.4f};  "
          f"planted -0.2 log rho: {beta_of(-0.2 * LR, w):+.4f}")

    rows = []

    def add(name, k_par, m2lnL, mlog, ls, extra=""):
        dG = (m2lnL + k_par * LN_N) - (2 * rG.fun + 3 * LN_N)
        dF = (m2lnL + k_par * LN_N) - (2 * rF.fun + 3 * LN_N)
        dd = pp(mlog, ls) - pp(mG, rG.x[2])
        dg = np.array([dd[i].sum() for i in IDX])
        sd = np.sqrt(len(GAL) * dg.var(ddof=1))
        lose = int(np.sum(dg > 0))
        bM = beta_of(mlog - LG, w)
        bR, ciR = beta_boot(GL - mlog, w)
        rows.append((name, k_par, m2lnL, dG, dF, sd, lose, bM, bR, ciR, extra))

    add("G acceleration compander", 3, 2 * rG.fun, mG, rG.x[2])
    add("F unfloored tanh density, free knee", 3, 2 * rF.fun, mF, rF.x[2])

    # ---- SC0f: h = 0, free knee
    def f0(th):
        lgam, lrc, ls = th
        if not (1e-4 < np.exp(lgam) < 50 and 1e-45 < np.exp(lrc) < 1e-14 and 1e-4 < np.exp(ls) < 3):
            return 1e12
        return H.neglnL(mlog_sc(np.exp(lgam), np.exp(lrc), 0.0), GL, EL, ls)
    seeds = [[np.log(g), np.log(rc * MSUN_PC3), np.log(0.2)]
             for g in (0.02, 0.05, 0.1, 0.3, 1.0) for rc in (1e-14, 1e-10, 1e-7, 1e-5, 1e-3)]
    r0 = fit(f0, seeds)
    g0, rc0 = np.exp(r0.x[0]), np.exp(r0.x[1])
    m0 = mlog_sc(g0, rc0, 0.0)
    thr0 = rc0 * (np.exp(1 / g0) - 1)
    nsub0 = int(np.sum(RHO <= thr0))
    add("SC0f h=0, free knee", 3, 2 * r0.fun, m0, r0.x[2],
        f"gamma {g0:.4g} rho_c {rc0/MSUN_PC3:.3e} thr {thr0/MSUN_PC3:.3e} sub-thr rows {nsub0}")
    K0 = K_of(RHO, g0, rc0)
    print(f"\nSC0f: K range [{K0.min():.4f}, {K0.max():.4f}];  C* range [{c_star(K0,0).min():.4f}, {c_star(K0,0).max():.4f}]")

    # ---- SChf: h free
    def fh(th):
        lgam, lrc, lh, ls = th
        if not (1e-4 < np.exp(lgam) < 50 and 1e-45 < np.exp(lrc) < 1e-14 and 1e-6 < np.exp(lh) < 5
                and 1e-4 < np.exp(ls) < 3):
            return 1e12
        return H.neglnL(mlog_sc(np.exp(lgam), np.exp(lrc), np.exp(lh)), GL, EL, ls)
    seedsh = [[r0.x[0], r0.x[1], np.log(hs), r0.x[2]] for hs in (1e-3, 0.01, 0.05, 0.2)]
    seedsh += [[np.log(gF), np.log(rcF), np.log(hs), rF.x[2]] for hs in (1e-3, 0.01, 0.05, 0.2)]
    seedsh += [[np.log(g), np.log(rc * MSUN_PC3), np.log(hs), np.log(0.2)]
               for g in (0.1, 1.0, 3.0) for rc in (1e-3, 0.03, 1.0) for hs in (0.03, 0.3)]
    rh = fit(fh, seedsh)
    gh, rch, hh_ = np.exp(rh.x[0]), np.exp(rh.x[1]), np.exp(rh.x[2])
    mh = mlog_sc(gh, rch, hh_)
    add("SChf h free, free knee", 4, 2 * rh.fun, mh, rh.x[3],
        f"gamma {gh:.4g} rho_c {rch/MSUN_PC3:.3e} h {hh_:.4g} cap 1/tanh(h) {1/np.tanh(hh_):.3g}")
    fitted = {"SC0f": (g0, rc0, 0.0), "SChf": (gh, rch, hh_)}

    # ---- h grid
    for hfix in (0.01, 0.03, 0.1, 0.3):
        def fg(th, hfix=hfix):
            lgam, lrc, ls = th
            if not (1e-4 < np.exp(lgam) < 50 and 1e-45 < np.exp(lrc) < 1e-14 and 1e-4 < np.exp(ls) < 3):
                return 1e12
            return H.neglnL(mlog_sc(np.exp(lgam), np.exp(lrc), hfix), GL, EL, ls)
        sg = [[rh.x[0], rh.x[1], rh.x[3]], [r0.x[0], r0.x[1], r0.x[2]]]
        sg += [[np.log(g), np.log(rc * MSUN_PC3), np.log(0.2)] for g in (0.05, 0.3, 1.0, 3.0)
               for rc in (1e-7, 1e-3, 0.03, 1.0)]
        rg = fit(fg, sg)
        gg, rcg = np.exp(rg.x[0]), np.exp(rg.x[1])
        add(f"SCh h={hfix} fixed, free knee", 4, 2 * rg.fun, mlog_sc(gg, rcg, hfix), rg.x[2],
            f"gamma {gg:.4g} rho_c {rcg/MSUN_PC3:.3e} cap {1/np.tanh(hfix):.3g}")
        fitted[f"SCh{hfix}"] = (gg, rcg, hfix)

    # ---- archive knee rho_c = 0.028 V^0.5 Msun/pc3, gamma = 2
    rcA = 0.028 * MSUN_PC3 * VF ** 0.5
    thrA = rcA * (np.exp(0.5) - 1)
    nsubA = int(np.sum(RHO <= thrA))
    mA0 = mlog_sc(2.0, rcA, 0.0)
    rA0 = minimize(lambda t: H.neglnL(mA0, GL, EL, t[0]), [np.log(1.0)], method="Nelder-Mead", options=NM)
    add("SC0a h=0, archive knee, gamma=2", 1, 2 * rA0.fun, mA0, rA0.x[0],
        f"sub-thr rows {nsubA}/{N} ({100*nsubA/N:.1f}%) in {len(np.unique(GID[RHO <= thrA]))} galaxies")

    def fa(th):
        lh, ls = th
        if not (1e-6 < np.exp(lh) < 5 and 1e-4 < np.exp(ls) < 3):
            return 1e12
        return H.neglnL(mlog_sc(2.0, rcA, np.exp(lh)), GL, EL, ls)
    rAh = fit(fa, [[np.log(hs), np.log(0.5)] for hs in (1e-3, 0.01, 0.1, 0.5, 1.0)])
    hA = np.exp(rAh.x[0])
    add("SCha h free, archive knee, gamma=2", 2, 2 * rAh.fun, mlog_sc(2.0, rcA, hA), rAh.x[1],
        f"h {hA:.4g} cap {1/np.tanh(hA):.3g}")

    # ---- table
    print("\n" + "=" * 150)
    print(f"{'arm':40s} {'k':>2s} {'-2lnL':>9s} {'dBIC vs G':>10s} {'dBIC vs F':>10s} {'gal-sd':>7s} {'lose':>5s} "
          f"{'beta_model':>10s} {'beta_resid [95%]':>26s}  notes")
    for (nm, kp, m2, dG, dF, sd, lo, bM, bR, ciR, ex) in rows:
        print(f"{nm:40s} {kp:2d} {m2:9.1f} {dG:+10.1f} {dF:+10.1f} {sd:7.1f} {lo:5d} {bM:+10.4f} "
              f"{bR:+8.4f} [{ciR[0]:+.4f},{ciR[1]:+.4f}]  {ex}")

    # ---- local (LLR) and dSph
    print("\nLOCAL solar neighbourhood rho 0.09 Msun/pc3 (V 220 for archive knee); dSph Draco-like rho ~6e-3 (needs boost ~100)")
    for nm, (gg, rc, hx) in list(fitted.items()) + [("SC0a", (2.0, 0.028 * MSUN_PC3 * 220 ** 0.5, 0.0)),
                                                     ("SCha", (2.0, 0.028 * MSUN_PC3 * 220 ** 0.5, hA))]:
        rl = np.array([0.09 * MSUN_PC3 * (1 - 1e-4), 0.09 * MSUN_PC3 * (1 + 1e-4)])
        cl = c_star(K_of(rl, gg, rc), hx)
        dlnC = (np.log(cl[1]) - np.log(cl[0])) / (np.log(rl[1]) - np.log(rl[0]))
        cd = c_star(K_of(np.array([6e-3 * MSUN_PC3]), gg, rc), hx)[0]
        print(f"   {nm:8s} C_local {cl.mean():.6f}  dlnC/dlnrho {dlnC:.3e}  (LLR needs <~1e-7)   dSph boost {1/max(cd,CLIP):.3g}")

    # ---- what the sub-threshold rows are (archive knee)
    sub = RHO <= thrA
    if sub.any():
        print(f"\nARCHIVE KNEE sub-threshold rows: median log g_bar {np.median(LG[sub]):+.2f} vs others "
              f"{np.median(LG[~sub]) if (~sub).any() else float('nan'):+.2f}")


if __name__ == "__main__":
    main()
