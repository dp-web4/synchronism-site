#!/usr/bin/env python3
"""Why gamma = 2 fits galaxies worse, in the range SPARC covers (maintainer 2026-12-25).

The site blamed the Newtonian-return exponent (q = 4), which SPARC does not constrain: McGaugh's exponential
return fits equally well. This compares the boost g_obs/g_bar of three laws with the SAME low-acceleration
limit (a0 = a0'/gamma), so what is left is the bend between the two limits.
Also: 10-90% widths of C, and the interval on the A2ACW critic's 34/41 against 22/41.
"""
from math import atanh, exp, log, log10, sqrt, tanh


def boost(mu, b):
    """Solve g*mu(g) = b (units of a0) by bisection; return g/b."""
    lo, hi = b, b * 1e4
    for _ in range(200):
        m = (lo + hi) / 2
        if m * mu(m) < b:
            lo = m
        else:
            hi = m
    return m / b


print("g_bar/a0   simple mu   McGaugh nu   gamma = 2 (a0' = 2 a0)")
for b in (0.01, 0.1, 0.3, 1, 3, 10):
    s = boost(lambda x: x / (1 + x), b)
    t = boost(lambda x: tanh(2 * log(1 + x / 2)), b)
    print(f"{b:8}   {s:9.3f}   {1 / (1 - exp(-sqrt(b))):10.3f}   {t:9.3f}")

print("\ngamma   width of the 10-90% rise of C, in powers of ten")
for g in (0.046, 0.5, 1, 2):
    x = lambda c: exp(atanh(c) / g) - 1
    print(f"{g:5}   {log10(x(0.9) / x(0.1)):.2f}")

r = (34 / 41) / (22 / 41)
se = sqrt(1 / 34 - 1 / 41 + 1 / 22 - 1 / 41)
print(f"\ncritic ratio {r:.2f}, 95% range {r * exp(-1.96 * se):.2f} to {r * exp(1.96 * se):.2f} (claims treated as independent)")
