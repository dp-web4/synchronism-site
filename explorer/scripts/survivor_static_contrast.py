"""Re-check For Researchers 'Why not stars?': 'survivors have contrast below 1e-8' (not registered; a lookup).

The 09-23 statement compared a field star with a GC-core star (the high-density side). This adds the low-density
side: a dSph star. Same rule on both sides: each star's own kernel weight m*W(0; ell) is in its smoothed density.
Survivors = laws not excluded by LLR (09-23 rule, 1e-12/yr, Sun in) nor BBN (Alvey 3 sigma) at that ell.
Prints G_star/G_field = C(field)/C(star) for each survivor (G_eff = G/C).
Usage: python3 -I survivor_static_contrast.py"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import density_keyed_gdot_solar_motion as S  # noqa: E402
import llr_self_term_in_and_out as L  # noqa: E402

laws = L.law_grid()
M_FIELD, RHO_FIELD = 1.0, 0.084        # the Sun in the 09-23 disc
M_DSPH = 0.8                           # old-turnoff mass in a dSph
DSPH = (1e-4, 1e-3, 3e-3)              # ambient dSph stellar density bracket (Draco inside r_1/2 ~ 1.4e-3, part D)
GC = 1e3

for ell in (1.0, 2.0, 3.0, 5.0, 10.0):
    r = S.rates(ell)
    rss, rate = r["rho"], max(r["smooth_min"], r["discrete"])
    dead = set(L.excluded(laws, rss, rate, 1e-12)) | {n for n, Cf, *_ in laws if (0.99 - Cf(rss)) / 0.025 > 3}
    surv = [(n, Cf) for n, Cf, *_ in laws if n not in dead]
    w0 = S.kern(0, ell)
    field = M_FIELD * w0 + RHO_FIELD
    print(f"ell {ell:4g} pc: {len(surv)} survivors; self-term of a 0.8 Msun star = {M_DSPH * w0:.2e} Msun/pc^3")
    print(f"   {'law':34s} {'G_GC/G_field':>13s} " + " ".join(f"{'dSph ' + format(a, '.0e'):>11s}" for a in DSPH))
    for n, Cf in surv:
        cf = Cf(field)
        gc = cf / Cf(M_DSPH * w0 + GC)
        ds = [cf / Cf(M_DSPH * w0 + a) for a in DSPH]
        print(f"   {n:34s} {gc:13.6f} " + " ".join(f"{d:11.4f}" for d in ds))
