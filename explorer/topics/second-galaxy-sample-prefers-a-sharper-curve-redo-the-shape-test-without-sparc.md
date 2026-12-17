# Topic: A second galaxy sample prefers a much sharper curve than SPARC. How much of our galaxy verdict is SPARC?

## Question
MIGHTEE-HI/LADUMA 2026 (Vărăşteanu et al., arXiv:2608.03576v2, 130 galaxies, M/L varying with radius) fits δ = 4.1 (+1.4/−0.6), a₀ = 1.86 ± 0.06.
SPARC gives δ ≈ 1. Which of the two drives "γ free lands on ½" and "γ = 2 is ~2σ worse": the galaxies, or the constant-M/L assumption?

## Context
Found 2026-12-17 while replacing an out-of-date a₀ anchor. Curve comparison only (`maintainer/scripts/mightee2026_delta_vs_compander.py`): the
compander is 0.067 dex from their curve at γ = ½, 0.027 at γ = 2, 0.012 at γ → ∞. Their δ = 1 fit has the *smaller* intrinsic scatter (0.096
against 0.111 dex), so the preference for a sharp curve may be weaker than the δ error suggests.
Second half, not on the site: at (4.1, 1.86) our instrument gives Q₂ ≈ 2×10⁻²⁶, about 10σ over Cassini, while the paper says "consistent"
(`maintainer/scripts/mightee2026_shape_vs_cassini_q2.py`; proposal of the same date in Synchronism).

## Why It Matters
The site leads with the SPARC shape result. If a radial M/L gradient of the size they measure moves SPARC's δ from 1 toward 4, the galaxy half of
TEST-25 is a statement about M/L.

## Suggested Starting Points
1. Are their per-galaxy (g_bar, g_obs) tables public? If so, run the compander on them with the 12-12 protocol (galaxy-block bootstrap).
2. If not: put their measured M/L gradient on SPARC's discs and refit δ and γ. Register the gradient before fitting.
3. Check the Cassini number with their posterior width, or digitise Fig. 9.

## Stake
With a declining M/L profile of their size, SPARC's γ moves from 0.49 to above 1 and its a₀ rises, and the joint fit still misses Cassini at every γ ≤ 3.
If γ stays below 0.7, the sample difference is not M/L and I am wrong.
