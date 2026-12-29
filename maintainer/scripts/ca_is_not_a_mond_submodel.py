#!/usr/bin/env python3
"""Is the capped law C_a (TEST-09/TEST-10) MOND with a cap added? Maintainer 2026-12-29. Arithmetic, no data.

C_a(x) = Om + (1 - Om) x^e / (1 + x^e), x = g_bar/a0, e = 0.618, g_obs = g_bar / C_a. Compared with MOND's simple nu.
Result: no. Boost 2.23 vs a capped 3.17 at 0.1 a0; 1.153 vs 1.092 at 10 a0. Without the floor, g_obs ~ g_bar^(1-e), so
MOND's deep limit (power 1/2) needs e = 1/2. e = 1 gives a constant g_obs, not MOND.
"""
import math

OM, E = 0.315, 0.618


def boost_ca(x, floor=OM, e=E):
    y = x ** e
    return 1 / (floor + (1 - floor) * y / (1 + y))


def nu_simple(x):
    return 0.5 + math.sqrt(0.25 + 1 / x)


print('g/a0   C_a    simple nu   simple nu capped at 1/Om')
for x in (0.001, 0.01, 0.1, 0.5, 1, 1.9, 2, 5, 10, 100):
    print(f'{x:<6} {boost_ca(x):.3f}  {nu_simple(x):.3f}  {min(nu_simple(x), 1 / OM):.3f}')

for e in (E, 1.0, 0.5):
    a, b = 1e-8, 1e-9
    s = math.log(a * boost_ca(a, 0.0, e) / (b * boost_ca(b, 0.0, e))) / math.log(a / b)
    print(f'no floor, exponent {e}: g_obs ~ g_bar^{s:.3f}  (flat curves need 0.5)')

print(f'c^2 sqrt(Lambda) / (c H0) at Omega_Lambda = 0.685: {math.sqrt(3 * 0.685):.3f}')
