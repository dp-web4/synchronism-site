"""Kupferberg 2026 boost relative to its own high-acceleration control bin, read on the 2026-11-06 key.
Maintainer 2026-12-16 (prompt: simulated researcher pass). The repository prints no such correction; dividing is ours, and it
treats the two published errors as independent and any bias as common to both bins."""
import contextlib, io, math
with contextlib.redirect_stdout(io.StringIO()):
    import dr4_kupferberg_against_the_key as k
for lab, b, up, dn, c, cu, cd in (("200 pc", 1.103, .030, .036, 1.035, .015, .017), ("250 pc", 1.103, .035, .026, 1.027, .015, .012)):
    r = b / c
    hi, lo = r * math.hypot(up / b, cd / c), r * math.hypot(dn / b, cu / c)
    g = k.gammas(r + 2 * hi)
    print(f"{lab}: ratio {r:.3f} +{hi:.3f}/-{lo:.3f}; Newton at {(r-1)/lo:.1f} sigma; 2-sigma upper edge {r+2*hi:.3f} -> gamma >= {min(g):.2f}-{max(g):.2f} over g_e")
