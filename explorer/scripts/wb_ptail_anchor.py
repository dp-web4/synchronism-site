#!/usr/bin/env python3
"""Data anchor for the Banik->our-axis conversion (PREREG eceeed9; post-registration check, labelled so in the finding).
Banik+2024 report the observed P_tail = P(v~ > 1.5 | v~ < 2.5) ~ 0.08, flat over r_sky 2-30 kAU (their Fig. P_tail).
(a) Does my reconstruction of their CB kernel, at f_CB = 0.628, with Newtonian WB orbits, reproduce ~0.08?
(b) At what per-star F does the 11-09 physical kernel (Banik-like cuts) reproduce 0.08 under Newton?
No LOS contamination is added (Banik f_LOS 1.9%, rising in v~; it adds a little to P_tail, so F from (b) is an upper value)."""
import numpy as np
import wb_hidden_companions as H
import wb_real_vs_mock_2d as R
import wb_banik_fcb_on_our_axis as B

rng = np.random.default_rng(1212)
GM = B.GM
N = 400000


def e_draw(n, g):
    return np.minimum(rng.uniform(0, 1, n) ** (1 / (g + 1)), 0.98)


def ptail(vt):
    m = vt < 2.5
    return (vt[m] > 1.5).mean(), (vt > 5).mean()


def banik_star(n, rsky, k_cb=2.52e-3, gam=2.04):
    a_wb = 1000 * rsky * 10 ** rng.uniform(0.0, 0.15, n)
    a_in = k_cb * a_wb * 10 ** rng.uniform(-1.5, 0, n)
    M1 = rng.uniform(0.5, 1.2, n)
    q = rng.uniform(0, 1, n) ** (1 / 1.4)
    Mt = M1 * (1 + q)
    e = rng.uniform(0, 1, n) ** (1 / (gam + 1))
    E = H._kepler(rng.uniform(0, 2 * np.pi, n), e)
    r = a_in * (1 - e * np.cos(E))
    v = np.sqrt(GM * Mt * np.maximum(2 / r - 1 / a_in, 0))
    qt, Lt = q / (1 + q), q**4 / (1 + q**4)
    Mest = M1 * (1 + q**4) ** 0.25
    ct = rng.uniform(-1, 1, n)
    ph = rng.uniform(0, 2 * np.pi, n)
    vs = v * np.abs(qt - Lt) * np.sqrt(1 - ct**2)
    return vs * np.cos(ph), vs * np.sin(ph), Mt, Mest


def system_banik(f, rsky, gam_wb):
    n = len(rsky)
    ux, uy = R.orbit_vec(rng, e_draw(n, gam_wb))
    vc = np.sqrt(GM * B.MWB / (1000 * rsky))
    Mtrue = np.full(n, 0.0)
    Mest = np.full(n, 0.0)
    dx = np.zeros(n)
    dy = np.zeros(n)
    for _ in range(2):
        has = rng.uniform(0, 1, n) < f
        kx, ky, Mt, Me = banik_star(n, rsky)
        M1 = rng.uniform(0.5, 1.2, n)
        Mtrue += np.where(has, Mt, M1)
        Mest += np.where(has, Me, M1)
        dx += np.where(has, kx, 0.0)
        dy += np.where(has, ky, 0.0)
    mt = np.sqrt(Mtrue / Mest)
    return np.hypot(ux * mt + dx / vc, uy * mt + dy / vc)


def system_ours(F, rsky, gam_wb, ruwe_max=1.2):
    n = len(rsky)
    ux, uy = R.orbit_vec(rng, e_draw(n, gam_wb))
    vc = np.sqrt(GM * B.MWB / (1000 * rsky))
    keep = np.ones(n, bool)
    Mtrue = np.zeros(n)
    Mest = np.zeros(n)
    dx = np.zeros(n)
    dy = np.zeros(n)
    for _ in range(2):
        Mp, d, G = B.pop(n)
        o = H.forward(rng, Mp, d, G, s_kau=rsky)
        k = o["ruwe"] < ruwe_max
        k &= ~((o["theta"] >= 0.5) & (G + o["dG"] < 20))
        k &= ~((o["theta"] >= 0.2) & (o["theta"] < 1.0) & (o["dG"] < 4))
        has = rng.uniform(0, 1, n) < F
        single_ok = o["ruwe_plain"] < ruwe_max
        keep &= np.where(has, k, single_ok) & (G < 17)
        Mtrue += np.where(has, o["Mt"], Mp)
        Mest += Mp
        dx += np.where(has, o["k_pm"][:, 0], 0.0)
        dy += np.where(has, o["k_pm"][:, 1], 0.0)
    mt = np.sqrt(Mtrue / Mest)
    vt = np.hypot(ux * mt + dx / vc, uy * mt + dy / vc)
    return vt[keep]


def main():
    pass

if __name__ == "__main__":
    print("Observed (Banik+2024 Fig. P_tail): P_tail ~ 0.08 in every r_sky bin.")
    for lab, lo, hi in B.RSKY:
        print("\n r_sky %s" % lab)
        for g in (1.32, 2.04):
            rs = B.rsky_draw(lo, hi, N)
            p0, _ = ptail(system_banik(0.0, rs, g))
            print("   WB e-index %.2f, no companions: P_tail %.4f" % (g, p0))
            for f in (0.30, 0.50, 0.628):
                pt, out = ptail(system_banik(f, rs, g))
                print("   (a) Banik kernel f_CB %.3f: P_tail %.3f (exits v~>5: %.3f)" % (f, pt, out))
            for F in (0.2, 0.3, 0.45, 0.6, 0.8, 1.0):
                pt, out = ptail(system_ours(F, rs, g))
                print("   (b) our kernel F %.2f: P_tail %.3f" % (F, pt))
