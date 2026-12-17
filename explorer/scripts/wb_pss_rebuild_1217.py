#!/usr/bin/env python3
"""Arm A of PREREG 2026-12-17 (26c761f): Pittordis, Sutherland & Shepherd 2025 (arXiv:2504.07569v2) triple simulation rebuilt from their text (sec 3.3).
One companion, on star 2 only. Every ingredient has a switch, so Arm B can swap in ours one at a time.
Target: 38.7% survive all cuts; RUWE alone rejects 42%, lobster a further 11%, IPD + faint-companion 8%; Table 2."""
import numpy as np
import wb_hidden_companions as H

GM = 1.32712440018e20 / 1.495978707e11      # (m/s)^2 AU / Msun
KAP = 4.740470463533349
T_YR = 34.0 / 12.0
EDGE = np.array([1.25, 1.77, 2.5, 3.5, 5.0, 7.1, 10.0, 14.1, 20.0])
TAB2 = np.array([[44.6, 35.3, 20.0, 0.87, 1.98], [41.5, 33.9, 24.6, 0.93, 2.24], [37.9, 33.1, 29.0, 1.00, 2.51], [34.9, 31.2, 34.0, 1.08, 2.88],
                 [32.5, 28.7, 38.8, 1.17, 3.34], [29.2, 26.5, 44.2, 1.31, 3.85], [26.2, 24.9, 48.9, 1.46, 4.42], [23.1, 23.0, 53.9, 1.66, 5.16]])
NBT = np.array([2723, 2455, 1964, 1728, 1305, 990, 720, 548])


def kluter(G):
    """Per-FoV along-scan error, mas (their Eq. 14, read as [100 + 7.75 sqrt(u)]/sqrt(9) micro-arcsec)."""
    z = 10 ** (0.4 * (np.maximum(G, 14) - 15))
    u = -1.631 + 680.766 * z + 32.732 * z**2
    return (100 + 7.75 * np.sqrt(u)) / 3.0 / 1000.0


def draw_mass(rng, n):
    """Kroupa IMF x (M/0.95)^-2.5 above 0.95."""
    x = np.exp(np.linspace(np.log(0.1), np.log(3.0), 4000))
    p = np.where(x < 0.5, (x / 0.5) ** -1.3, (x / 0.5) ** -2.3) * np.where(x > 0.95, (x / 0.95) ** -2.5, 1.0) * x
    c = np.cumsum(p)
    return np.interp(rng.uniform(0, c[-1], n), c, x)


def absG(M):
    """Pecaut-Mamajek-like main sequence, approximate (M, M_G)."""
    m = np.array([0.10, 0.18, 0.23, 0.37, 0.50, 0.57, 0.64, 0.73, 0.82, 0.90, 0.98, 1.06, 1.18, 1.35, 1.61, 2.0, 3.0])
    g = np.array([14.5, 12.0, 11.2, 9.8, 8.6, 8.0, 7.35, 6.7, 6.0, 5.45, 4.85, 4.4, 3.95, 3.3, 2.6, 1.6, 0.0])
    return np.interp(np.log(np.maximum(M, 0.02)), np.log(m), g, left=25.0)


def lum(M):
    return 10 ** (-0.4 * absG(M))


def orbit(rng, a, e, Mt):
    """Random phase and orientation. Returns a function t -> (pos AU, vel AU/yr), each 3 x n."""
    n = len(a)
    ci = rng.uniform(-1, 1, n)
    si = np.sqrt(1 - ci**2)
    om, Om, M0 = rng.uniform(0, 2 * np.pi, (3, n))
    co, so, cO, sO = np.cos(om), np.sin(om), np.cos(Om), np.sin(Om)
    A = np.array([cO * co - sO * so * ci, sO * co + cO * so * ci, so * si])
    B = np.array([-cO * so - sO * co * ci, -sO * so + cO * co * ci, co * si])
    P = np.sqrt(a**3 / Mt)
    b = np.sqrt(1 - e**2)

    def f(t):
        E = H._kepler(np.mod(M0 + 2 * np.pi * t / P, 2 * np.pi), e)
        ed = (2 * np.pi / P) / (1 - e * np.cos(E))
        return (a * (np.cos(E) - e)) * A + (a * b * np.sin(E)) * B, (-a * np.sin(E) * ed) * A + (a * b * np.cos(E) * ed) * B
    return f, P


def simulate(rng, n, q_lo=0.02, dmax=300.0, noise=True, cmd=0.4, ruwe_max=1.2, gam_out=1.3):
    M1, M2 = draw_mass(rng, n * 12), draw_mass(rng, n * 12)
    d = dmax * rng.uniform(0, 1, n * 12) ** (1 / 3.0)
    dm = 5 * np.log10(d / 10)
    ok = (absG(M1) + dm < 17) & (absG(M2) + dm < 17)
    M1, M2, d, dm = M1[ok], M2[ok], d[ok], dm[ok]
    n = len(M1)
    M3 = rng.uniform(q_lo, 1, n) * M2
    u = rng.uniform(0, 1, n)
    ao = 1000 * (0.3**-0.6 + u * (150**-0.6 - 0.3**-0.6)) ** (-1 / 0.6)
    eo = np.minimum(rng.uniform(0, 1, n) ** (1 / (gam_out + 1)), 0.995)
    lim = np.maximum(0.342 * (1 - eo) ** 2, 0.01) * ao
    ai = 10 ** (np.log10(40) + 1.5 * rng.standard_normal(n))
    for _ in range(200):
        bad = ai > lim
        if not bad.any():
            break
        ai[bad] = 10 ** (np.log10(40) + 1.5 * rng.standard_normal(bad.sum()))
    ai = np.maximum(np.minimum(ai, lim), 0.01)
    w = rng.uniform(0, 1, n)
    ei = np.minimum((-0.4 + np.sqrt(0.16 + 2.4 * w)) / 1.2, 0.98)
    fo, _ = orbit(rng, ao, eo, M1 + M2 + M3)
    fi, Pi = orbit(rng, ai, ei, M2 + M3)
    t0 = rng.uniform(0, 1e4, n)
    po, vo = fo(t0)
    p0, _ = fi(t0)
    p1, _ = fi(t0 + T_YR)
    vin = (p1 - p0) / T_YR
    theta = np.hypot(p0[0], p0[1]) / d
    L2, L3 = lum(M2), lum(M3)
    fpb = np.where(theta < 1.0, M3 / (M2 + M3) - L3 / (L2 + L3), M3 / (M2 + M3))
    v = (vo - fpb * vin) * 4740.470463533349
    rp = np.hypot(po[0], po[1]) / 1000.0
    M2est = np.exp(np.interp(-2.5 * np.log10(L2 + L3), absG(np.exp(np.linspace(np.log(3.0), np.log(0.1), 3000))), np.linspace(np.log(3.0), np.log(0.1), 3000)))
    vc = np.sqrt(GM * (M1 + M2est) / (1000 * rp))
    G1, G2 = absG(M1) + dm, -2.5 * np.log10(L2 + L3) + dm
    if noise:
        s = 0.26 * np.hypot(kluter(G1), kluter(G2)) * KAP * d
        v[0] += s * rng.standard_normal(n)
        v[1] += s * rng.standard_normal(n)
    vt = np.hypot(v[0], v[1]) / vc
    sc = fpb * ai / (2 * d) * 1000.0                                  # mas
    norb = np.minimum(1.0, T_YR / Pi)
    sal = kluter(absG(M2) + dm)
    ruwe = np.sqrt(norb**4 * sc**2 + sal**2) / sal
    dG = absG(M3) - absG(M2)
    k_ruwe = ruwe < ruwe_max
    k_lob = 2.5 * np.log10(1 + L3 / L2) < cmd
    k_ipd = ~((theta > 0.3) & (dG < 4))
    k_faint = ~((theta > 1.0) & (absG(M3) + dm < 20))
    return dict(rp=rp, vt=vt, dvp=np.hypot(v[0], v[1]), kr=k_ruwe, kl=k_lob, ki=k_ipd, kf=k_faint, d=d, M1=M1, M2=M2, M3=M3, a=ai, theta=theta)


def table(S, k):
    out = []
    for lo, hi in zip(EDGE[:-1], EDGE[1:]):
        m = k & (S["rp"] >= lo) & (S["rp"] < hi)
        v = S["vt"][m]
        out.append([100 * (v < 0.8).mean(), 100 * ((v >= 0.8) & (v < 1.5)).mean(), 100 * (v >= 1.5).mean(), np.median(v), np.percentile(v, 90)])
    return np.array(out)


def report(S, lab):
    w = (S["rp"] >= 1.25) & (S["rp"] < 20)
    k = S["kr"] & S["kl"] & S["ki"] & S["kf"]
    print("\n== %s  n=%d in range" % (lab, w.sum()))
    print("survive all cuts %.1f%% (theirs 38.7); RUWE alone rejects %.1f%% (42); lobster further %.1f%% (11); IPD+faint %.1f%% (8)" % (
        100 * k[w].mean(), 100 * (~S["kr"])[w].mean(), 100 * (S["kr"] & ~S["kl"])[w].mean(), 100 * (S["kr"] & S["kl"] & ~(S["ki"] & S["kf"]))[w].mean()))
    T = table(S, k)
    for i in range(8):
        print("  %5.2f-%5.2f  ours %s   theirs %s" % (EDGE[i], EDGE[i + 1], np.round(T[i], 2), TAB2[i]))
    d15 = np.abs(T[:, 2] - TAB2[:, 2])
    print("  bins with |dP(>1.5)| <= 5: %d/8; max dv_p %.0f m/s; P(dvp>5km/s)=%.4f" % ((d15 <= 5).sum(), S["dvp"][w & k].max(), (S["dvp"][w & k] > 5000).mean()))
    return k, T


if __name__ == "__main__":
    rng = np.random.default_rng(1217)
    S = simulate(rng, 300000)
    print("median d %.0f pc, median M1 %.2f M2 %.2f; sigma_AL at G=14,15,17: %s mas" % (np.median(S["d"]), np.median(S["M1"]), np.median(S["M2"]), np.round(kluter(np.array([14., 15., 17.])), 3)))
    report(S, "PSS rebuilt from text")
