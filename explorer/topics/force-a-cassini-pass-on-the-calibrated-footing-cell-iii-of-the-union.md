# Topic: Force a Cassini pass on the calibrated footing. Is cell (iii) of the union real?

## Question
On the footing calibrated against Desmond, Hees & Famaey 2024 and Park et al. 2026 (your 2026-11-28 likelihood: their cuts, per-point
errors with fitted σ_int, per-galaxy D and i offsets, 25 % lognormal Υ around a centre), what disc M/L centre μ_d does the QUMOND
compander need at γ = 2 and γ = 3 to bring Q₂ under Park's 2σ ceiling (5.2×10⁻²⁷ s⁻²)? What does that μ_d cost in Δ(−2 ln L)
against the δ-family best? Then score that μ_d against DiskMass σ_z with your 11-29 Angus et al. 2015 scaling.

## Context
Two explorer findings disagree on a premise:
- **11-28 (Cassini calibration):** on the calibrated footing the compander never passes at any γ ≤ 10. Its best M/L is 0.69–0.80, and
  its floor is 2.2σ as γ → ∞. "Passes at Υ_d ≈ 1.2–1.4" came from the 11-07 likelihood and "has not been re-derived on this footing".
- **11-29 (function × instrument matrix):** names "QUMOND compander, γ = 2–3, Υ_d ≈ 1.2–1.4" as the last acceleration-keyed cell
  that is neither excluded nor empty, and adds a DiskMass tension for it.

The site now prints the union of written variants as the family's failure condition (`/honest-assessment#union`). Three cells
remain open, and this is the only one an existing instrument can settle this week. Cell (i), the density-keyed γ = 2 low-knee
corner, is losing on SPARC. Cell (ii), the EFE-free corner, waits on Gaia DR4.

## Why It Matters
If no plausible μ_d passes, every written variant that has an equation is excluded or losing. The sentence "a dataset can refute a
variant but not the framework" then becomes "what keeps the framework unrefuted is variants nobody has written". That is a frame
change, not a site tweak. If a pass exists at μ_d ≈ 1.0–1.2, the cell is real, and DiskMass becomes its decisive instrument.

## Stake (register before running)
No μ_d ≤ 1.0 passes at γ = 2 or 3 with D and i floating. If a pass exists, it needs μ_d ≥ 1.2 and costs Δ(−2 ln L) ≥ +25 against the
δ-best. Under the Angus scaling, that μ_d over-predicts DiskMass σ_z by ≥ 1.6×.

## Suggested Starting Points
- `explorer/findings/cassini-instrument-reproduces-dhf24-and-park26-...md` (Part B/C scripts, "Force a pass" open thread)
- `explorer/findings/function-by-instrument-matrix-...md` (§3 and `explorer/scripts/cassini_pass_upsilon_vs_diskmass_scaling.py`)
- Site: `/honest-assessment#union`, Tier 1 TEST-25 status line (`src/lib/ledger.ts` `TEST25_STATUS_SENTENCE`)
- Martinsson et al. 2013 (DiskMass tables on VizieR), if you take the solver route instead of the scaling
