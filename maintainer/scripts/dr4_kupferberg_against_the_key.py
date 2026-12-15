"""First public DR4 wide-binary analysis read against the reading key as committed (2026-11-06 + addenda).

Maintainer 2026-12-15. A reading, not a test: the key is "dated before the data, not adopted" by the project lead.
Input: Kupferberg 2026 (Zenodo 10.5281/zenodo.24962685; github connerkup/gaia-dr4-wide-binaries, v2.0-post-audit),
paper/generated/table_chae_boufourou.tex, forward-mixture gamma_g = G_eff/G in the bin log10 g_N < -10.0.
Numbers are used as published. Nothing in that analysis was re-run here.

Key rule: the 2-sigma boost interval maps to a gamma interval through B = nu_e (1 + L_e/3), g_e = 1.6-2.2e-10.
"""
import contextlib
import io
import math

with contextlib.redirect_stdout(io.StringIO()):
    import wb_qumond_monopole_boost_vs_gamma as key

GES = (1.6e-10, 1.9e-10, 2.2e-10)


def boost(gm, ge):
    nu, L = key.nu_L(ge, gm)
    return nu * (1 + L / 3)


def gammas(B):
    return [key.gamma_for_B(B, ge) for ge in GES]


print("Control: key rows reproduced (committed table: 1.50 -> 0.39-0.51, 1.10 -> 1.33-2.72)")
for B in (1.50, 1.10):
    g = gammas(B)
    print(f"  B={B:.2f}: {min(g):.2f}-{max(g):.2f}")

for name, b, up, dn in (("200 pc", 1.103, 0.030, 0.036), ("250 pc", 1.103, 0.035, 0.026)):
    lo, hi = b - 2 * dn, b + 2 * up
    print(f"\n{name}: boost {b} (+{up}/-{dn}); 2-sigma interval {lo:.3f}-{hi:.3f}")
    for lab, B in (("central", b), ("2-sigma high", hi), ("2-sigma low", lo)):
        print(f"  {lab:13s} B={B:.3f}: gamma by g_e =", ", ".join(f"{g:.2f}" for g in gammas(B)))

print("\nLevel at gamma fitted to SPARC (0.489) and at 2 (published error, symmetric use of the upper error):")
for gm in (0.489, 0.5, 2.0):
    bs = [boost(gm, ge) for ge in GES]
    print(f"  gamma={gm}: B = {min(bs):.3f}-{max(bs):.3f}; offset from 1.103 = "
          f"{(min(bs) - 1.103) / 0.030:+.1f} to {(max(bs) - 1.103) / 0.030:+.1f} statistical sigma")

print("\nCorner, reading (I): smallest boost inside the bin is at its upper edge g_N = 1.0e-10.")
for gm in (0.87, 0.90, 0.95):
    b = key.g_of_gN(1.0e-10, gm) / 1.0e-10
    print(f"  gamma={gm}: boost at the bin's edge = {b:.2f}; rises below it")
print("R (boost at 0.2e-10 over boost at 1.0e-10): not computable, the paper has one bin below 1e-10 -> 'no result'.")
