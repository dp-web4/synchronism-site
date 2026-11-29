#!/usr/bin/env python3
"""Family-agnostic perihelion envelope for acceleration-keyed algebraic laws.

Any law g_obs = g_bar * nu(y), y = g_bar/a0_ref (a0_ref = 1.2e-10 m/s^2), whose Newtonian-return tail is
delta(y) = nu - 1 ~ A * y^(-n), is scored by one number pair (n, A). This script prints A_max(n): the largest
tail amplitude every EPM2011 planet allows at 3 sigma (two-sided, boost A > 0). A function passes the planets
iff its own A sits below the envelope at its own n.

Identity controls: (i) power-law tails run through the explorer instrument (direct_tail_planetary_precession)
reproduce the instrument's const-A and GR controls; (ii) exact C_a and exact compander tails, run through the
same instrument, land on the envelope prediction made from their asymptotic (n, A) to within the
sub-leading correction (printed).
"""
import sys
import numpy as np

sys.path.insert(0, "/home/dp/ai-workspace/synchronism-site/explorer/scripts")
import direct_tail_planetary_precession as inst  # noqa: E402

GM, AU, MAS_CY, PLANETS, EPM = inst.GM, inst.AU, inst.MAS_CY, inst.PLANETS, inst.EPM2011
A0 = 1.2e-10
OM = 0.315
PHI = (1 + 5 ** 0.5) / 2


def pred_unitA(planet, n):
    a, e = PLANETS[planet]
    return inst.precession(a, e, lambda r: -GM / r**2 * (GM / r**2 / A0) ** (-n)) / MAS_CY


def allowed_A(planet, n, k=3.0):
    p = pred_unitA(planet, n)
    obs, sig = EPM[planet]
    lo, hi = sorted(((obs - k * sig) / p, (obs + k * sig) / p))
    return lo, hi, p


def envelope(n):
    lo, hi, bind = 0.0, np.inf, None
    for pl in PLANETS:
        l, h, _ = allowed_A(pl, n)
        if h < hi:
            hi, bind = h, pl
        lo = max(lo, l)
    return lo, hi, bind


def z_exact(delta_fn):
    out = {}
    for pl, (obs, sig) in EPM.items():
        a, e = PLANETS[pl]
        pred = inst.precession(a, e, lambda r: -GM / r**2 * delta_fn(GM / r**2)) / MAS_CY
        out[pl] = (pred - obs) / sig
    return out


def main():
    print("== instrument controls ==")
    for k, v in inst.controls():
        print(f"  {k}: {v:.6g}")
    print("\n== y = g_bar/1.2e-10 at each planet (circular) ==")
    for pl, (a, e) in PLANETS.items():
        print(f"  {pl:8s} y = {GM/(a*AU)**2/A0:.3e}")

    print("\n== envelope A_max(n): delta = A y^-n allowed by all six EPM2011 planets at 3 sigma ==")
    print("   n      A_max        log10 A_max  binding   (lower edge >0 means a boost is REQUIRED; flagged)")
    ns = [0.25, 0.5, 0.618, 0.75, 1.0, 1.25, 1.5, 1.74, 1.9, 2.0, 2.5, 3.0, 4.0]
    env = {}
    for n in ns:
        lo, hi, b = envelope(n)
        env[n] = hi
        flag = "  LOWER>0" if lo > 0 else ""
        print(f"  {n:5.3f}  {hi:11.4e}  {np.log10(hi):8.2f}    {b}{flag}")

    print("\n== named functions by asymptotic (n, A) at a0_ref = 1.2e-10 ==")
    named = []
    # MOND families: nu_n(y) = [1/2 + sqrt(1/4 + y^-n)]^(1/n)  -> delta ~ y^-n / n
    for nn in (1, 2, 3, 4, 6):
        named.append((f"MOND nu_n family n={nn} (a0=1.2e-10)", nn, 1.0 / nn,
                      lambda g, nn=nn: (0.5 + np.sqrt(0.25 + (g / A0) ** (-nn))) ** (1 / nn) - 1))
    # C_a: delta ~ (1-Om)/x, x = (g/a0a)^(1/phi), a0a = 1.05e-10
    a0a = 1.05e-10
    def d_ca(g):
        x = (g / a0a) ** (1 / PHI)
        C = OM + (1 - OM) * x / (1 + x)
        return ((1 - OM) / (1 + x)) / C
    named.append(("C_a (TEST-09/10), a0=1.05e-10", 1 / PHI, (1 - OM) * (A0 / a0a) ** (-1 / PHI), d_ca))
    # compander, algebraic, keyed on g_obs: C = tanh(gamma ln(1+g_obs/a0p)); tail delta ~ 2 (g/a0p)^(-2 gamma)
    for gam, a0p in ((0.489, 1.2e-10 * 0.489), (0.87, 1.2e-10 * 0.87), (1.0, 1.2e-10), (2.0, 1.2e-10 * 2)):
        # a0p chosen so deep limit a0p/gamma = 1.2e-10 (illustrative; the instrument script uses SPARC fits)
        def d_comp(g, gam=gam, a0p=a0p):
            # solve g_obs = g / C(g_obs) by fixed point on delta (tail regime: converges fast)
            go = g
            for _ in range(60):
                go = g / np.tanh(gam * np.log1p(go / a0p))
            return go / g - 1
        named.append((f"compander gamma={gam} (a0'/gamma=1.2e-10)", 2 * gam, 2 * (A0 / a0p) ** (-2 * gam), d_comp))

    print("  function                                   n      A          A/A_max(n)   exact max|z| (binding)")
    for name, n, A, fn in named:
        lo, hi, b = envelope(n)
        z = z_exact(fn)
        worst = max(z, key=lambda p: abs(z[p]))
        print(f"  {name:42s} {n:5.3f}  {A:9.3e}  {A/hi:11.3e}   {abs(z[worst]):10.3e} ({worst})")

    print("\n== critical n: smallest n at which A = 1 (MOND-normalised tail) passes ==")
    grid = np.linspace(0.5, 3.0, 251)
    for Aref in (1.0, 0.5, 2.0):
        ok = [n for n in grid if Aref <= envelope(n)[1]]
        print(f"  A = {Aref}: n_crit = {ok[0]:.3f}" if ok else f"  A = {Aref}: none in [0.5, 3]")


if __name__ == "__main__":
    main()
