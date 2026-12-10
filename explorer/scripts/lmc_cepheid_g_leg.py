"""LMC Cepheid G measurement (Desmond, Sakstein & Jain 2021) as a fourth leg on density-keyed G.

Executes lmc_cepheid_g_leg_PREREG.md (committed e03c641 before this file existed).
Reuses unchanged: density_keyed_gdot_solar_motion (rates, kern, 74-law forms), llr_self_term_in_and_out (law_grid,
excluded, census). Usage: python3 -I lmc_cepheid_g_leg.py
"""
import itertools
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import density_keyed_gdot_solar_motion as S  # noqa: E402
import llr_self_term_in_and_out as L         # noqa: E402

MEAS, UP, LO = 0.927, 0.051, 0.037
ALVEY_C, ALVEY_S = 0.99, 0.025
ELLS = (0.1, 0.3, 0.5, 1.0, 2.0, 3.0, 5.0, 10.0)
MBIN = (6.4, 8.4)
RAMB = (0.01, 0.03, 0.1, 0.3)
RHO_REC = None


def solar(ell):
    """rho in/out and LLR rate in/out at ell, per the PREREG (09-23 rule; census rule at 0.5)."""
    if ell == 0.5:
        ri, ro, rate_i, rate_o = L.census(ell)
        return ri, ro, rate_i, rate_o
    r = S.rates(ell)
    sun = S.M_SUN * S.kern(0, ell)
    ri = r["rho"]
    ro = ri - sun
    rate_i = max(r["smooth_min"], r["discrete"])
    return ri, ro, rate_i, rate_i * ri / ro


def main():
    laws = L.law_grid()
    print(f"laws: {len(laws)}; LMC 3σ window [{MEAS - 3 * LO:.3f}, {MEAS + 3 * UP:.3f}], "
          f"2σ [{MEAS - 2 * LO:.3f}, {MEAS + 2 * UP:.3f}]; BBN 3σ needs C_SS >= {ALVEY_C - 3 * ALVEY_S:.3f}\n")
    s1_fail, s2_fail, s3_fail = [], [], []
    allowed_R = []
    for mode in ("in", "out"):
        print(f"=== mode '{mode}' (Sun and binary {'in' if mode == 'in' else 'out of'} the kernel)")
        print(f"{'ell':>5} {'rho_SS':>8} | BBN LLR  B∪L | per corner (Mbin, rho_amb): rho_LMC  nLMC3σ  "
              f"nLMC-only  R range over BBN∪LLR-allowed laws")
        for ell in ELLS:
            ri, ro, rate_i, rate_o = solar(ell)
            rss, rate = (ri, rate_i) if mode == "in" else (ro, rate_o)
            bbn = {n for n, Cf, *_ in laws if (ALVEY_C - Cf(rss)) / ALVEY_S > 3}
            llr = set(L.excluded(laws, rss, rate, 1e-12))
            both = bbn | llr
            print(f"{ell:5g} {rss:8.3g} | {len(bbn):3d} {len(llr):3d} {len(both):4d} |")
            for mb, ra in itertools.product(MBIN, RAMB):
                rl = (mb * S.kern(0, ell) if mode == "in" else 0.0) + ra
                R = {n: Cf(rss) / Cf(rl) for n, Cf, *_ in laws}
                lmc = {n for n, r in R.items() if r > MEAS + 3 * UP or r < MEAS - 3 * LO}
                only = lmc - both
                alive = [R[n] for n, *_ in laws if n not in both and n not in lmc]
                rng = f"[{min(alive):.4f}, {max(alive):.4f}] (n={len(alive)})" if alive else "none alive"
                print(f"{'':5} {'':8} | {'':12} | ({mb:3.1f}, {ra:4.2f}): {rl:8.3g} {len(lmc):5d} {len(only):7d}  {rng}"
                      + (f"   LMC-only: {sorted(only)}" if only else ""))
                if only:
                    s1_fail.append((mode, ell, mb, ra, sorted(only)))
                if mode == "in" and ell <= 1:
                    hi = [n for n, r in R.items() if r > 1 + 1e-12]
                    if hi:
                        s2_fail.append((ell, mb, ra, len(hi), max(R[n] for n in hi)))
                    low_allowed = [(n, R[n]) for n, *_ in laws if n not in both and n not in lmc and R[n] <= 0.95]
                    if low_allowed:
                        s3_fail.append((ell, mb, ra, low_allowed))
                    allowed_R += alive
        print()
    print("S1 (LMC adds no law beyond BBN ∪ LLR):", "HOLDS" if not s1_fail else f"FAILS in {len(s1_fail)} cells")
    for c in s1_fail:
        print("   ", c)
    print("S2 (R <= 1 for every law at ell <= 1 pc, 'in'):", "HOLDS" if not s2_fail else f"FAILS in {len(s2_fail)} cells")
    for c in s2_fail:
        print("   ", c)
    print("S3 (no allowed law at ell <= 1 pc gives R <= 0.95):", "HOLDS" if not s3_fail else f"FAILS in {len(s3_fail)} cells")
    for c in s3_fail[:10]:
        print("   ", c)
    if allowed_R:
        print(f"   allowed-law R at ell <= 1 pc ('in'), all corners: min {min(allowed_R):.4f}, max {max(allowed_R):.4f}")

    # Recombination: one number per knee (topic item 2). Not registered; a lookup.
    rho_c0 = 2.775e11 * 0.674 ** 2 / 1e18          # Msun/pc^3
    rho_rec = 0.315 * rho_c0 * 1101 ** 3
    print(f"\nRecombination (not registered): rho_m(z=1100) = {rho_rec:.1f} Msun/pc^3 (Planck-like h=0.674, Om=0.315)")
    print("   1 - C(rho_rec) for the BBN-script knees and the 74-grid extremes:")
    for name, knee in (("archive 0.42", 0.42), ("velocity-blind 0.161", 0.161), ("RG ellip 0.0083", 0.0083)):
        for g in (0.489, 2.0):
            cu = np.tanh(g * np.log1p(rho_rec / knee))
            cf = 0.315 + 0.685 * cu
            print(f"   {name:22s} γ={g:5.3f}: unfloored {1 - cu:.2e}  floored(0.315) {1 - cf:.2e}")
    worst = max((1 - Cf(rho_rec), n) for n, Cf, *_ in laws)
    print(f"   74-grid max 1 - C(rho_rec) = {worst[0]:.2e} ({worst[1]})")


if __name__ == "__main__":
    main()
