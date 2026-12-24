"""A gradient in density-keyed G pushes the Sun relative to its planets, and a pulsar relative to its white dwarf.

Executes findings/PREREG-gradient-in-g-pushes-the-sun-20261224.md (7786784).
a = kappa (|U|/M) beta grad ln rho_s, beta = d ln G_eff / d ln rho_s; kappa = 1 (field equation), -1/3 (algebraic).
Usage: python3 -I gradient_g_sun_and_pulsar.py CENSUS.csv [nophot_mass]
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import direct_tail_planetary_precession as P     # noqa: E402
import llr_bound_measured_gradient as B          # noqa: E402
import yukawa_smoothing_lunar_bound as Y         # noqa: E402

PC = 3.0856776e16
C2 = 2.99792458e8 ** 2
UM_SUN = 3.52e-6 * C2            # |U|/M of the Sun; an n = 3 polytrope gives 3.2e-6
RHO_BG = Y.RHO_BG
# J2000 mean elements (Standish): longitude of perihelion, inclination, node [deg]
ANG = {"Mercury": (77.458, 7.005, 48.331), "Venus": (131.602, 3.395, 76.680), "Earth": (102.938, 0.0, 0.0),
       "Mars": (336.056, 1.850, 49.560), "Jupiter": (14.728, 1.304, 100.474), "Saturn": (92.599, 2.486, 113.662)}
EPS = np.radians(23.43928)
LLR = {1.0: 1.0e-9, 3.0: 1.4e-8, 10.0: 5.8e-7}   # Gaussian, Biskupek+2021 (12-16 output)


def to_ecl(v):
    x, y, z = v
    return np.array([x, y * np.cos(EPS) + z * np.sin(EPS), -y * np.sin(EPS) + z * np.cos(EPS)])


def phat(name):
    w, i, o = np.radians(ANG[name])
    a = w - o
    return np.array([np.cos(o) * np.cos(a) - np.sin(o) * np.sin(a) * np.cos(i),
                     np.sin(o) * np.cos(a) + np.cos(o) * np.sin(a) * np.cos(i), np.sin(a) * np.sin(i)])


def grad_ln(rows, kind, ell, r_own):
    """grad ln rho_s at the Sun, ecliptic frame, per pc; per-star pieces too."""
    d = np.array([r["d"] for r in rows])
    m = np.array([r["m"] for r in rows])
    n = np.array([B.unitvec(r["ra"], r["dec"]) for r in rows])
    rho = RHO_BG + Y.K(kind, r_own, ell)
    parts = (-m * Y.dK(kind, d, ell))[:, None] * n / rho     # density rises towards each star
    return to_ecl(parts.sum(0)), np.array([to_ecl(p) for p in parts]), rho


def fit(grad, table=P.EPM2011, drop=(), infl=1.0, kappa=1.0):
    """Least-squares beta from supplementary perihelia; returns best, sigma, limit = |best| + 2 sigma, per-planet limits."""
    k, o, s, names = [], [], [], []
    a_sun = kappa * UM_SUN * grad / PC                       # per unit beta, m/s^2
    for nm, (obs, sig) in table.items():
        if nm in drop:
            continue
        a, e = P.PLANETS[nm]
        a *= P.AU
        nmot = np.sqrt(P.GM / a ** 3)
        rate = -1.5 * np.sqrt(1 - e * e) / (nmot * a * e) * (-a_sun @ phat(nm))
        k.append(rate / P.MAS_CY)
        o.append(obs)
        s.append(sig * infl)
        names.append(nm)
    k, o, s = map(np.array, (k, o, s))
    w = np.sum(k * k / s ** 2)
    best, sg = np.sum(k * o / s ** 2) / w, w ** -0.5
    return best, sg, abs(best) + 2 * sg, {n: (abs(oo) + 2 * ss) / abs(kk) for n, kk, oo, ss in zip(names, k, o, s)}


def sun_part(rows):
    G = Y.laws()
    print("1. The Sun, Gaussian kernel, EPM2011 perihelia (limit = |best| + 2 sigma)")
    out = {}
    d = np.array([r["d"] for r in rows])
    for ell in (0.1, 0.3, 0.5, 1.0, 2.0, 3.0, 5.0, 10.0):
        g, parts, rho = grad_ln(rows, "gauss", ell, 0.0)
        b, s, lim, per = fit(g)
        out[ell] = lim
        ex = [L for L in G if L.s(rho) > lim]
        ref = f"LLR/this = {LLR[ell] / lim:6.1f}" if ell in LLR else ""
        print(f"   l={ell:4g} pc: rho_s {rho:8.4g}  |grad ln rho| {np.linalg.norm(g):8.3g}/pc  beta {b:+.1e} +- {s:.1e}"
              f"  limit {lim:.2e}  excluded {Y.tally(ex)}  {ref}")
        if ell in (1.0, 3.0, 10.0):
            top = np.argsort(-np.linalg.norm(parts, axis=1))[:4]
            print("        largest pulls: " + "; ".join(f"d={d[i]:.2f} m={rows[i]['m']:.2f} {np.linalg.norm(parts[i]):.2g}/pc" for i in top))
            print("        each planet alone: " + ", ".join(f"{n} {v:.1e}" for n, v in per.items()))
            print("        dropping one: " + ", ".join(f"{n} {fit(g, drop=(n,))[2]:.1e}" for n in P.EPM2011)
                  + f"; errors x10: {fit(g, infl=10)[2]:.1e}; INPOP15a (Mercury, Saturn): {fit(g, P.INPOP15A_C1)[2]:.1e}"
                  + f"; algebraic law: {fit(g, kappa=-1 / 3)[2]:.1e}")
        if ell == 1.0:
            print("        survivors: " + ("; ".join(f"{L.name} s={L.s(rho):.1e}" for L in G if L not in ex) or "none"))
    print("\n2. Yukawa kernel (density evaluated at the solar surface, where the field energy is; larger radii checked below)")
    for ell in (1.0, 10.0):
        for r_own, lab in ((Y.R_SUN_PC, "surface"), (10 * Y.R_SUN_PC, "10 R_sun")):
            g, _, rho = grad_ln(rows, "yukawa", ell, r_own)
            lim = fit(g)[2]
            print(f"   l={ell:g} pc, {lab}: rho_s {rho:.3g}, |grad| {np.linalg.norm(g):.2g}/pc, limit {lim:.1e}, excluded {Y.tally([L for L in G if L.s(rho) > lim])}")
    print("\n3. Smooth disc only at the Sun (radial scale 2.6 kpc, towards the Galactic centre; vertical part left out)")
    gc = to_ecl(B.unitvec(266.405, -28.936)) / 2600
    lim_s = fit(gc)[2]
    print(f"   limit {lim_s:.1e} (lunar ranging, same assumption, 2021 edition: about 5e-6)")
    return out, lim_s


def pulsar_part(sun_lim, lim_smooth):
    """PSR J1713+0747, Zhu et al. 2019 (arXiv:1802.09206) Table 1 and sec. 2.3."""
    mp, mc, pb, plx = 1.33, 0.290, 67.8251299228 * 86400, 0.87
    vo = (P.GM * (mp + mc) * 2 * np.pi / pb) ** (1 / 3)
    ex, ey, sg = 0.4e-17, 0.7e-17, 0.4e-17
    da = 2 * vo / 3 * (np.hypot(ex, ey) + 2 * sg)             # in-plane relative acceleration, m/s^2
    b = np.radians(25.22)
    z = 1000 / plx * np.sin(b)
    print(f"\n4. PSR J1713+0747: V = {vo:.3g} m/s, in-plane relative acceleration < {da:.1e} m/s^2; height {z:.0f} pc")
    rng = np.random.default_rng(20261224)
    res = {}
    for ell in (1.0, 3.0):
        n_star = B.RHO_STAR_SMOOTH * np.exp(-z / 300) / 0.4    # 0.4 Msun stars, thin disc of 300 pc scale height
        own = (mp + mc) * Y.K("gauss", 0.0, ell)
        lims = []
        for _ in range(4000):
            box = 5 * ell
            k = rng.poisson(n_star * (2 * box) ** 3)
            x = rng.uniform(-box, box, (k, 3))
            w = 0.4 * Y.K("gauss", np.linalg.norm(x, axis=1), ell)
            g = (w[:, None] * x).sum(0) / ell ** 2 / (own + w.sum())
            in_plane = np.hypot(g[0], g[1])
            lims.append(da / (0.1 * C2 * in_plane / PC) if in_plane > 0 else np.inf)
        q = np.percentile(lims, [16, 50, 84, 97.5])
        res[ell] = q[1]
        print(f"   l={ell:g} pc, s = 0.1, random neighbours: limit median {q[1]:.1e} [16-84%: {q[0]:.1e}, {q[2]:.1e}; 97.5%: {q[3]:.1e}]"
              f"  | Sun {sun_lim[ell]:.1e}, Sun/pulsar = {sun_lim[ell] / q[1]:.2f}")
    # smooth vertical gradient, projected on the orbital plane (inclination and node from Table 1, both signs of i)
    ra, dec = 258.4566, 7.7938
    k0 = B.unitvec(ra, dec)
    north = B.unitvec(ra, dec + 90)
    east = np.cross(north, k0)
    ngp = B.unitvec(192.859, 27.128)
    for sgn in (1, -1):
        i, om = np.radians(71.69), np.radians(89.7)
        node = np.cos(om) * north + np.sin(om) * east
        third = np.cross(k0, node)
        normal = np.cos(i) * k0 + sgn * np.sin(i) * third
        gz = -ngp / 300
        ip = gz - (gz @ normal) * normal
        lim = da / (0.1 * C2 * np.linalg.norm(ip) / PC)
        print(f"   smooth disc (e-fold 300 pc in height), s = 0.1, inclination branch {sgn:+d}: limit {lim:.1e}; Sun, smooth disc / pulsar = {lim_smooth / lim:.0f}")


def main():
    nophot = float(sys.argv[2]) if len(sys.argv) > 2 else 0.2
    rows, added, matched = B.load(sys.argv[1], nophot)
    print(f"census rows {len(rows)} ({len(added)} bright added), no-photometry mass {nophot}\n")
    out, smooth = sun_part(rows)
    pulsar_part(out, smooth)


if __name__ == "__main__":
    main()
