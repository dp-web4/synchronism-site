"""The Sun's own kernel weight, in and out of the LLR bound on density-keyed G.

Executes llr_self_term_in_and_out_PREREG.md (committed f545629 before this file existed).
Reuses, unchanged: density_keyed_gdot_solar_motion (09-23 rates, rule and the 74-law grid),
rg_smoothing_length_window (11-18 census numerators MEAS, hand list), rg_note_presend_check (top-hat, bounds).
Usage: python3 -I llr_self_term_in_and_out.py
"""
import itertools
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import density_keyed_gdot_solar_motion as S  # noqa: E402
import rg_smoothing_length_window as W       # noqa: E402
import rg_note_presend_check as P            # noqa: E402

BOUNDS = {"09-23 prereg 1e-12": 1e-12, "HM18 2.23e-13": P.HM18, "B21 2.42e-14": P.B21}
KMS = W.KMS


def law_grid():
    """The 74 laws of 09-23, same construction as density_keyed_gdot_solar_motion.main()."""
    laws = []
    rcs = sorted(set(list(np.logspace(np.log10(3.2e-4), np.log10(0.161), 12)) + [0.0039, 0.0079, 0.0735, 0.078]))
    for f, g, rc in itertools.product((0.089, 0.315), (0.489, 2.0), rcs):
        laws.append((f"FW f={f} g={g} rc={rc:.3g}", (lambda rho, f=f, g=g, rc=rc: S.C_fw(rho, rc, g, f)), rc, f))
    for g, rcs2 in ((0.489, np.logspace(np.log10(3.8e-5), np.log10(3.2e-4), 4)), (2.0, np.linspace(0.016, 0.030, 4))):
        for rc in rcs2:
            laws.append((f"FW-T02null f=0.315 g={g} rc={rc:.3g}",
                         (lambda rho, g=g, rc=rc: S.C_fw(rho, rc, g, 0.315)), rc, 0.315))
    laws.append(("RG ellip e0=.089 Q=.47 rc=.0083", lambda rho: S.C_rg(rho, 0.0083, 0.47, 0.089), 0.0083, 0.089))
    laws.append(("RG disc  e0=.56 Q=.92 rc=7.4e-4", lambda rho: S.C_rg(rho, 7.4e-4, 0.92, 0.56), 7.4e-4, 0.56))
    return laws


def excluded(laws, rho, rate, bound):
    return [n for n, Cf, _, _ in laws if abs(S.dlnC(Cf, rho)) * rate > bound]


def part_a(laws):
    print("A. 09-23 rule (named stars for ell <= 2 pc, Poisson rms above), 09-23 densities (gas 0.041 kept), in vs out")
    print("   identity control: 'in' at 1 pc must give 68/74 under 1e-12, and 62/74 at 10 pc")
    print(f"   {'ell':>6} {'rho in':>9} {'rho out':>9} {'rate in':>9} {'rate out':>9} {'ratio':>6} | "
          + " | ".join(f"{k}: in/out" for k in BOUNDS))
    out = {}
    for ell in (0.1, 0.3, 1.0, 2.0, 3.0, 5.0, 10.0):
        r = S.rates(ell)
        sun = S.M_SUN * S.kern(0, ell)
        rho_in, rho_out = r["rho"], r["rho"] - sun
        rate_in = max(r["smooth_min"], r["discrete"])
        rate_out = rate_in * rho_in / rho_out
        cells = []
        for k, b in BOUNDS.items():
            ein, eout = excluded(laws, rho_in, rate_in, b), excluded(laws, rho_out, rate_out, b)
            out[(ell, k)] = (ein, eout)
            cells.append(f"{len(ein):2d}/{len(eout):2d}")
        print(f"   {ell:6g} {rho_in:9.3g} {rho_out:9.3g} {rate_in:9.2e} {rate_out:9.2e} {rate_out / rate_in:6.2f} | "
              + " | ".join(f"{c:>{len(k) + 8}}" for c, k in zip(cells, BOUNDS)))
    ein, eout = out[(1.0, "09-23 prereg 1e-12")]
    print("   laws that change sides at 1 pc (1e-12) when the Sun is removed: "
          + ("; ".join(sorted(set(eout) - set(ein))) or "none"))
    print("   laws excluded 'in' but allowed 'out' at 1 pc: " + ("; ".join(sorted(set(ein) - set(eout))) or "none"))
    surv = [n for n, *_ in laws if n not in eout]
    print(f"   survivors at 1 pc with the Sun out ({len(surv)}): " + "; ".join(surv))
    for ell in (3.0, 10.0):
        same = all(set(out[(ell, k)][0]) == set(out[(ell, k)][1]) for k in BOUNDS)
        print(f"   ell = {ell:g} pc: excluded set identical in and out under all three bounds: {same}")
    return out


def census(ell):
    """11-18 census numerator at fixed d rho/dt; returns rho_in, rho_out, rate_in (stars + gas lo), rate_out."""
    rho_in, rs, glo, _ = W.llr_rate(ell)
    sun = W.gauss_W(0.0, ell)
    rho_out = rho_in - sun
    return rho_in, rho_out, rs + glo, (rs + glo) * rho_in / rho_out


def part_b(laws):
    print("\nB. 11-18 census numerators (Gaia to 30 pc at 1, 3, 10 pc; hand list at 0.5 pc), Gaussian kernel")
    print(f"   {'ell':>5} {'rho in':>8} {'rho out':>8} {'rate in':>9} {'rate out':>9} {'out/in':>7} "
          f"{'bound in (HM18/B21)':>22} {'bound out (HM18/B21)':>22} | excluded in/out: " + ", ".join(BOUNDS))
    for ell in (0.5, 1.0, 3.0, 10.0):
        rho_in, rho_out, ri, ro = census(ell)
        cnt = ", ".join(f"{len(excluded(laws, rho_in, ri, b))}/{len(excluded(laws, rho_out, ro, b))}"
                        for b in BOUNDS.values())
        print(f"   {ell:5g} {rho_in:8.4f} {rho_out:8.4f} {ri:9.2e} {ro:9.2e} {ro / ri:7.2f} "
              f"{P.HM18 / ri:10.2g}/{P.B21 / ri:<10.2g} {P.HM18 / ro:10.2g}/{P.B21 / ro:<10.2g} | {cnt}")
    for ell in (3.0, 10.0):
        rho_in, rho_out, ri, ro = census(ell)
        same = all(set(excluded(laws, rho_in, ri, b)) == set(excluded(laws, rho_out, ro, b)) for b in BOUNDS.values())
        print(f"   ell = {ell:g} pc: excluded set identical in and out under all three bounds: {same}")


def part_c(laws):
    print("\nC. Sub-parsec window. 'In': Sun + disc (09-23 rule). 'Out': no star in the kernel, so rho_s is the warm cloud")
    print("   alone (0.009) or the census disc (0.052); rate = low gas-edge rate 0.3 x 0.009 x 10 km/s / (sqrt(2pi) ell)")
    print("   attenuated by exp(-d_edge^2 / 2 ell^2). Bound 1e-12 (09-23).")
    for ell in (0.03, 0.1, 0.3):
        r = S.rates(ell)
        n_in = len(excluded(laws, r["rho"], max(r["smooth_min"], r["discrete"]), 1e-12))
        # also 'in' with the same gas-edge numerator, so the comparison is at fixed d rho/dt
        cells = []
        for d_edge in (0.0, 0.05, 0.1):
            att = np.exp(-d_edge ** 2 / (2 * ell ** 2))
            num = 0.3 * W.RHO_GAS * 10 * KMS / (np.sqrt(2 * np.pi) * ell) * att       # d rho/dt, Msun/pc^3/yr
            rho_in = W.gauss_W(0.0, ell) + 0.043 + W.RHO_GAS
            e_in = len(excluded(laws, rho_in, num / rho_in, 1e-12))
            e_gas = len(excluded(laws, W.RHO_GAS, num / W.RHO_GAS, 1e-12))
            e_disc = len(excluded(laws, 0.052, num / 0.052, 1e-12))
            cells.append(f"edge {d_edge:g} pc: in {e_in}, out(gas-only) {e_gas}, out(disc) {e_disc}")
        print(f"   ell = {ell:g} pc: 09-23 rule 'in' {n_in}/74 | " + " | ".join(cells))


def part_d(laws):
    print("\nD. Self-saturation length: ell* where m W(0) = knee, i.e. ell* = (m / ((2pi)^1.5 rho_c))^(1/3)")
    knees = np.array([rc for _, _, rc, _ in laws])
    for m in (0.1, 0.5, 1.0):
        ls = (m / ((2 * np.pi) ** 1.5 * knees)) ** (1 / 3)
        print(f"   m = {m} Msun: ell* from {ls.min():.2f} to {ls.max():.2f} pc over the 74 knees "
              f"({knees.max():.3g} .. {knees.min():.3g} Msun/pc^3)")
    # Draco: McConnachie 2012 class values (recall, catalogue level): L_V 2.9e5 Lsun, R_half 221 pc projected.
    L, Rh = 2.9e5, 221.0
    r3 = 4.0 / 3.0 * Rh
    for ml in (1.0, 2.0, 4.0):
        rho = 0.5 * ml * L / (4 / 3 * np.pi * r3 ** 3)
        own = 0.5 * W.gauss_W(0.0, 1.0)
        l_eq = (0.5 / ((2 * np.pi) ** 1.5 * rho)) ** (1 / 3)
        print(f"   Draco, M/L = {ml:g}: mean stellar density inside r_1/2 = {rho:.2e} Msun/pc^3; a 0.5 Msun star's own "
              f"weight at 1 pc = {own:.4f} ({own / rho:.0f}x); own weight = ambient at ell = {l_eq:.1f} pc")
    print("   Bubble response under L2 (09-15): a star in its own C = 1 bubble feels 3/(1 + 2 C_out) of Newton.")
    for f in (0.089, 0.315):
        print(f"     floor C = {f}: ambient boost 1/C = {1 / f:.2f}; a star gets at most {3 / (1 + 2 * f):.2f}")


def part_e():
    print("\nE. Top-hat kernel, gas-only rate between crossings (maintainer 11-28 table), Sun in vs out")
    for D in (1.0, 3.0, 10.0):
        rho_g, _, glo, ghi = W.llr_rate(D)
        rho_in = P.tophat_rho(D)
        rho_out = rho_in - 1.0 / (4 / 3 * np.pi * D ** 3)
        row = []
        for rho_t in (rho_in, rho_out):
            lo = glo * P.TOPHAT_FACE[0] * rho_g / rho_t
            hi = ghi * P.TOPHAT_FACE[1] * rho_g / rho_t
            row.append((rho_t, P.HM18 / lo, P.HM18 / hi, P.B21 / lo, P.B21 / hi))
        (ri, a, b, c, d), (ro, a2, b2, c2, d2) = row
        print(f"   D = {D:g} pc: rho_s in {ri:.4f}, out {ro:.4f} (tightening x{ri / ro:.3f}); weakest bound HM18 "
              f"in {a:.2g} -> out {a2:.2g}; B21 in {c:.2g} -> out {c2:.2g}")


def part_f(laws):
    print("\nF. Added after the first run (not registered): which laws change sides on the census numerators, the test")
    print("   system's own weight, and the annual modulation from the Earth's eccentric orbit with the Sun in the kernel")
    for ell in (3.0, 1.0):
        rho_in, rho_out, ri, ro = census(ell)
        for bn, bd in BOUNDS.items():
            ein, eout = set(excluded(laws, rho_in, ri, bd)), set(excluded(laws, rho_out, ro, bd))
            for n, Cf, _, _ in laws:
                if (n in ein) != (n in eout):
                    print(f"   ell = {ell:g} pc, {bn}: {n}: ratio to bound in {abs(S.dlnC(Cf, rho_in)) * ri / bd:.3f}, "
                          f"out {abs(S.dlnC(Cf, rho_out)) * ro / bd:.3f}")
    print(f"   unrounded rate ratio out/in at 3 pc: {census(3.0)[3] / census(3.0)[2]:.4f}")
    for ell in (1.0, 0.1, 0.0156):
        print(f"   ell = {ell:g} pc: Earth+Moon own weight {3.04e-6 * W.gauss_W(0, ell):.3g}, "
              f"Sun's {W.gauss_W(0, ell):.3g} Msun/pc^3")
    for ell in (1.0, 0.1, 0.01):
        sun = W.gauss_W(0, ell)
        amp = sun / (sun + 0.052) * W.AU_PC * W.AU_PC * 0.0167 / (ell * ell)
        print(f"   ell = {ell:g} pc: annual amplitude of ln rho_s = {amp:.2e}")


def main():
    laws = law_grid()
    print(f"laws: {len(laws)}\n")
    part_a(laws)
    part_b(laws)
    part_c(laws)
    part_d(laws)
    part_e()
    part_f(laws)


if __name__ == "__main__":
    main()
