#!/usr/bin/env python3
"""Shared simulator for arms B, C, D of PREREG 2026-12-17 (26c761f).
A pair has 0, 1 or 2 companions (independent, rate F per star). For each class we store survival through a cut and v~.
Counts are quadratic in F, so F is solved exactly from one set of draws.
Kernels: 'pss' (their chord velocity, RUWE formula, stability limit, luminosities) and 'ours' (wb_hidden_companions.forward)."""
import numpy as np
import wb_hidden_companions as H
import wb_pss_rebuild_1217 as P

GM = P.GM


def comp_pss(rng, M, d, s, q_lo=0.02, a_med=40.0):
    """Companion on a star of photometric mass M: chord velocity over 34 months, Klueter sigma, Penoyre-type RUWE."""
    n = len(M)
    q = rng.uniform(q_lo, 1, n)
    M2, M3 = M, q * M                                   # their star 2 mass is the primary, photometric mass slightly larger
    eo = np.minimum(rng.uniform(0, 1, n) ** (1 / 2.3), 0.995)
    lim = np.maximum(0.342 * (1 - eo) ** 2, 0.01) * 1000 * s * 1.1
    a = 10 ** (np.log10(a_med) + 1.5 * rng.standard_normal(n))
    for _ in range(200):
        bad = a > lim
        if not bad.any():
            break
        a[bad] = 10 ** (np.log10(a_med) + 1.5 * rng.standard_normal(bad.sum()))
    a = np.maximum(np.minimum(a, lim), 0.01)
    w = rng.uniform(0, 1, n)
    e = np.minimum((-0.4 + np.sqrt(0.16 + 2.4 * w)) / 1.2, 0.98)
    f, Pi = P.orbit(rng, a, e, M2 + M3)
    t0 = rng.uniform(0, 1e4, n)
    p0, _ = f(t0)
    p1, _ = f(t0 + P.T_YR)
    th = np.hypot(p0[0], p0[1]) / d
    L2, L3 = P.lum(M2), P.lum(M3)
    fpb = np.where(th < 1.0, M3 / (M2 + M3) - L3 / (L2 + L3), M3 / (M2 + M3))
    k = fpb * (p1 - p0)[:2] / P.T_YR * 4740.470463533349
    sc = fpb * a / (2 * d) * 1000.0
    sal = P.kluter(P.absG(M2) + 5 * np.log10(d / 10))
    ruwe = np.sqrt(np.minimum(1, P.T_YR / Pi) ** 4 * sc**2 + sal**2) / sal
    return dict(kx=k[0], ky=k[1], Mt=M2 + M3, Mest=M2 * (1 + L3 / L2) ** 0.25, theta=th, dG=P.absG(M3) - P.absG(M2), exc=2.5 * np.log10(1 + L3 / L2), ruwe=ruwe, a=a, q=q)


def comp_ours(rng, M, d, s, G=None, q_mode="flat", a_med=40.0, kl=False):
    if G is None:
        G = P.absG(M) + 5 * np.log10(d / 10)
    old = H.sigma_al
    if kl:
        H.sigma_al = P.kluter
    try:
        o = H.forward(rng, M, d, G, s_kau=s, q_mode=q_mode, a_med=a_med)
    finally:
        H.sigma_al = old
    return dict(kx=o["k_pm"][:, 0], ky=o["k_pm"][:, 1], Mt=o["Mt"], Mest=M, theta=o["theta"], dG=o["dG"], exc=o["excess"], ruwe=o["ruwe"], a=o["a"], q=o["q"])


def cut(c, G, ruwe_max=1.2, ipd=(0.3, np.inf), faint=1.0, cmd=0.4, Gfaint=20.0):
    k = c["ruwe"] < ruwe_max
    if faint is not None:
        k &= ~((c["theta"] > faint) & (G + c["dG"] < Gfaint))
    if ipd is not None:
        k &= ~((c["theta"] > ipd[0]) & (c["theta"] < ipd[1]) & (c["dG"] < 4))
    if cmd is not None:
        k &= c["exc"] < cmd
    return k


def outer(rng, M1, M2, s, gam=1.3):
    """Unit outer orbit velocity (in sqrt(GM/s)) at fixed projected separation, PSS-like p(a) ~ a^-1.6 through importance weights."""
    import wb_real_vs_mock_2d as R
    n = len(s)
    e = np.minimum(rng.uniform(0, 1, n) ** (1 / (gam + 1)), 0.98)
    return R.orbit_vec(rng, e)


class Pairs:
    """Draws for 0/1/2 companions on given hosts; tallies weighted by survival."""

    def __init__(self, rng, M1, M2, d, s, kern, nx=0.0, ny=0.0, gam=1.3):
        self.n = len(M1)
        self.M1, self.M2, self.d, self.s = M1, M2, d, s
        self.G1 = P.absG(M1) + 5 * np.log10(d / 10)
        self.G2 = P.absG(M2) + 5 * np.log10(d / 10)
        ux, uy = outer(rng, M1, M2, s, gam)
        self.c1, self.c2 = kern(rng, M1, d, s), kern(rng, M2, d, s)
        self.vt = {}
        for lab, h1, h2 in (("0", 0, 0), ("a", 1, 0), ("b", 0, 1), ("2", 1, 1)):
            Mt = np.where(h1, self.c1["Mt"], M1) + np.where(h2, self.c2["Mt"], M2)
            Me = np.where(h1, self.c1["Mest"], M1) + np.where(h2, self.c2["Mest"], M2)
            vt, ve = np.sqrt(GM * Mt / (1000 * s)), np.sqrt(GM * Me / (1000 * s))
            x = ux * vt + h1 * self.c1["kx"] - h2 * self.c2["kx"] + nx
            y = uy * vt + h1 * self.c1["ky"] - h2 * self.c2["ky"] + ny
            self.vt[lab] = np.hypot(x, y) / ve

    def coef(self, win, k1, k2, p0=1.0, w=None):
        """Counts in window win(vt) as coefficients of (1-F)^2, F(1-F), F^2. p0: chance a single star passes the cut (array or number)."""
        w = np.ones(self.n) if w is None else w
        A0 = (w * p0**2 * win(self.vt["0"])).sum()
        A1 = (w * p0 * (k1 * win(self.vt["a"]) + k2 * win(self.vt["b"]))).sum()
        A2 = (w * k1 * k2 * win(self.vt["2"])).sum()
        return A0, A1, A2


def count(C, F):
    return (1 - F) ** 2 * C[0] + F * (1 - F) * C[1] + F * F * C[2]


def solve(Ct, Cn, target):
    F = np.linspace(0, 1, 4001)
    r = count(Ct, F) / count(Cn, F)
    return float(np.interp(target, r, F)) if r[0] <= target <= r[-1] else np.nan


def pss_hosts(rng, n, dmax=300.0):
    M1, M2 = P.draw_mass(rng, 12 * n), P.draw_mass(rng, 12 * n)
    d = dmax * rng.uniform(0, 1, 12 * n) ** (1 / 3)
    ok = (P.absG(M1) + 5 * np.log10(d / 10) < 17) & (P.absG(M2) + 5 * np.log10(d / 10) < 17)
    return M1[ok][:n], M2[ok][:n], d[ok][:n]


def banik_hosts(rng, n):
    """12-12 population: M flat 0.5-1.2, d < 250 pc."""
    d = 250.0 * rng.uniform(0.02, 1, n) ** (1 / 2.5)
    return rng.uniform(0.5, 1.2, n), rng.uniform(0.5, 1.2, n), d


def arm_B(rng, n=40000):
    print("\n=== ARM B. Same tail (0.185 x Table 2 at v~>1.5, per bin), different kernels. F per star, before cuts.")
    M1, M2, d = pss_hosts(rng, n)
    cT = dict(ruwe_max=1.2, ipd=(0.3, np.inf), faint=1.0, cmd=0.4)
    c12 = dict(ruwe_max=1.2, ipd=(0.2, 1.0), faint=0.5, cmd=None)
    kernels = [("theirs, q 0.02-1", lambda r, M, d, s: comp_pss(r, M, d, s), cT),
               ("theirs, q 0.1-1", lambda r, M, d, s: comp_pss(r, M, d, s, q_lo=0.1), cT),
               ("ours, their sigma_AL, their cuts", lambda r, M, d, s: comp_ours(r, M, d, s, kl=True), cT),
               ("ours, our sigma_AL, their cuts", lambda r, M, d, s: comp_ours(r, M, d, s), cT),
               ("ours, our sigma_AL, 12-12 cuts", lambda r, M, d, s: comp_ours(r, M, d, s), c12),
               ("ours, a_med 20", lambda r, M, d, s: comp_ours(r, M, d, s, a_med=20.0), cT),
               ("ours, a_med 80", lambda r, M, d, s: comp_ours(r, M, d, s, a_med=80.0), cT),
               ("ours, q MD17", lambda r, M, d, s: comp_ours(r, M, d, s, q_mode="md17"), cT)]
    for lab, kern, ck in kernels:
        Fs, tot_t, tot_n, obs_t, sv = [], np.zeros(3), np.zeros(3), 0.0, []
        for i in range(1, 7):
            s = 10 ** rng.uniform(np.log10(P.EDGE[i]), np.log10(P.EDGE[i + 1]), n)
            X = Pairs(rng, M1, M2, d, s, kern)
            k1, k2 = cut(X.c1, X.G1, **ck), cut(X.c2, X.G2, **ck)
            sv.append(0.5 * (k1.mean() + k2.mean()))
            Ct, Cn = X.coef(lambda v: v >= 1.5, k1, k2), X.coef(lambda v: v < 99, k1, k2)
            Fs.append(solve(Ct, Cn, 0.185 * P.TAB2[i, 2] / 100))
            w = P.NBT[i]
            tot_t += np.array(Ct) * w
            tot_n += np.array(Cn) * w
            obs_t += w * 0.185 * P.TAB2[i, 2] / 100
        F = solve(tot_t, tot_n, obs_t / P.NBT[1:7].sum())
        print("%-34s survival %.3f  F(all bins) %.3f  per bin %s  -> systems with >=1 companion %.2f" % (lab, np.mean(sv), F, np.round(Fs, 2), 1 - (1 - F) ** 2), flush=True)


def uwe_cut_ruwe(G, u0=1.0):
    """RUWE equivalent of the cut Banik et al. apply: sqrt(chi2/nu) <= 1.2 max(1, exp(-0.2(G-19.5))), with sqrt(chi2/nu) = u0 * RUWE."""
    return 1.2 * np.maximum(1, np.exp(-0.2 * (G - 19.5))) / u0


def arm_D(rng, n=40000, u0=lambda G: 1.0):
    print("\n=== ARM D. Banik+2024 tail P(v~>1.5 | v~<2.5) = 0.08, with RUWE<1.2 (12-12, not in their paper) and with the cut they state")
    M1, M2, d = banik_hosts(rng, n)
    for plab, hosts in (("12-12 hosts", (M1, M2, d)), ("PSS-like hosts, 250 pc", pss_hosts(rng, n, 250.0))):
        M1, M2, d = hosts
        for klab, kern in (("ours", lambda r, M, d, s: comp_ours(r, M, d, s)), ("theirs q0.1", lambda r, M, d, s: comp_pss(r, M, d, s, q_lo=0.1))):
            for clab, rm, ipd in (("RUWE<1.2 + IPD", 1.2, (0.2, 1.0)), ("stated chi2 cut + IPD", None, (0.2, 1.0)), ("no astrometric cut + IPD", 1e9, (0.2, 1.0))):
                Fs, hi = [], []
                for lo, hi_ in ((2.0, 5.0), (5.0, 12.0), (12.0, 30.0)):
                    s = 10 ** rng.uniform(np.log10(lo), np.log10(hi_), n)
                    X = Pairs(rng, M1, M2, d, s, kern)
                    r1 = uwe_cut_ruwe(X.G1, u0(X.G1)) if rm is None else rm
                    r2 = uwe_cut_ruwe(X.G2, u0(X.G2)) if rm is None else rm
                    k1, k2 = cut(X.c1, X.G1, ruwe_max=r1, ipd=ipd, faint=0.5, cmd=None), cut(X.c2, X.G2, ruwe_max=r2, ipd=ipd, faint=0.5, cmd=None)
                    Ct = X.coef(lambda v: (v > 1.5) & (v < 2.5), k1, k2)
                    Cn = X.coef(lambda v: v < 2.5, k1, k2)
                    F = solve(Ct, Cn, 0.08)
                    Fs.append(F)
                    hi.append(count(X.coef(lambda v: (v > 2.5) & (v < 5), k1, k2), F) / count(X.coef(lambda v: v < 5, k1, k2), F))
                print("%-24s %-12s %-26s F per star by r_sky bin %s | predicted share of v~ 2.5-5: %s (their data 10.2%% overall, chance pairs included)" % (plab, klab, clab, np.round(Fs, 2), np.round(hi, 3)), flush=True)


if __name__ == "__main__":
    rng = np.random.default_rng(26)
    arm_B(rng)
    arm_D(rng)
