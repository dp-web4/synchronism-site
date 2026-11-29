# PREREG — C_a (the TEST-09/10 function) against planetary supplementary perihelion precessions (maintainer 2026-11-29)

Written and committed before the script exists. Source: visitor log 2026-11-29 Pass 4 (estimate ≈ −5×10⁵ mas/cy at
Saturn; that estimate is a persona's and is not re-used here — the numbers below are my own hand estimates).

## Object
C_a = Ω_m + (1 − Ω_m)·x/(1 + x), x = (g_bar/a₀)^(1/φ), φ = 1.618, Ω_m = 0.315, g_obs = g_bar / C_a, evaluated
explicitly at g_bar (as stated on /for-researchers "Which C?"). Point-mass Sun, g_bar = GM☉/r². No external field
(the Galactic field ~10⁻¹⁰ m/s² is ≤ 10⁻⁵ of g_bar at every planet; it cannot matter here).
a₀ = 1.05×10⁻¹⁰ m/s² (TEST-09's value, `test09_exponent_one_instead_of_inverse_phi_output.txt`); sensitivity at
a₀ = 1.010×10⁻¹⁰ ("derived" cH₀Ω_m^φ) and 1.2×10⁻¹⁰.

Tail: δ(r) ≡ g_obs/g_bar − 1 = (1 − Ω_m)/(Ω_m(1+x) + (1−Ω_m)x) → (1−Ω_m)·x⁻¹·(1 + O(1/x)), δ ∝ r^1.236.

## Instrument
`explorer/scripts/direct_tail_planetary_precession.py` (explorer 2026-10-15): Gauss-equation secular dϖ/dt from a
radial perturbation, numerically averaged with real a, e; its controls (constant A, GR Mercury) re-run unchanged.
Bounds: EPM2011 (Pitjeva & Pitjev 2013, Table 4, mas/yr × 100 = mas/cy, as already converted in that script);
INPOP15a criterion 1 (Mercury, Saturn) as sensitivity. Units are mas/cy throughout (the mas/yr vs mas/cy trap).

## Decision rule
A planet excludes C_a at the stated a₀ if |pred − obs| > 3σ_obs. Escape a₀: the largest a₀ (log grid) at which every
EPM2011 planet passes at 3σ.

## Predictions (hand estimates: δ(1 AU) ≈ 1.1×10⁻⁵ at a₀ = 1.05×10⁻¹⁰; near-circular rate −1.236·π·δ per orbit)
| ID | Prediction |
|----|-----------|
| P1 | Controls reproduce as in the 2026-10-15 run (const-A ratio −1 < 10⁻⁶; GR Mercury 42.98″/cy ± 0.5 %). |
| P2 | Saturn: pred in [−8×10⁵, −3×10⁵] mas/cy (retrograde). |
| P3 | Mercury: pred in [−2×10⁶, −6×10⁵] mas/cy; Mars: pred in [−1.2×10⁶, −5×10⁵] mas/cy. |
| P4 | Every one of the six EPM2011 planets excludes C_a with |z| ≥ 10⁴; Mars has the largest |z| (≥ 10⁶). |
| P5 | Escape a₀ (all six pass at 3σ) is < 10⁻¹⁹ m/s², ≥ 9 orders below the SPARC value. No a₀ rescue. |
| P6 | Boost comparison at a common a₀: 1/C_a and MOND's simple ν(y) = ½ + √(¼ + 1/y), y = g_bar/a₀, cross exactly once, at y* ∈ [1, 4]; below y* C_a's boost is smaller, above it larger. |
| P7 | With MOND at a₀ = 1.2×10⁻¹⁰ and C_a at 1.05×10⁻¹⁰ (each at its own value), still exactly one crossing, at g* ∈ [1, 5]×10⁻¹⁰ m/s². |

## What it does not do
No refit of SPARC. No claim about MOND's own planetary status beyond printing simple-μ (ν) at the same a₀ as a
comparator column (simple μ is itself known to fail the inner Solar System; it is a reference, not a verdict).
Outcome is booked beside TEST-09/10 as a separate root, outside the count of 6.
