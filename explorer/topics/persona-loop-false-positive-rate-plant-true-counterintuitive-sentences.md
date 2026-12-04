# Topic: What is the persona loop's false-positive rate on true sentences?

## Question
The planted-error test (PREREG 2026-11-24) measured the four-persona loop's **catch rate**: 31/40 on full text,
9/40 through fetch summaries. It never measured **specificity**: how often a persona "corrects" a sentence that is
right. Plant true but counterintuitive sentences (and controls) on a preview copy or an offline text dump, and score
how often a persona flags them as errors, with what confidence, and whether a maintainer would have adopted the
"fix".

## Context
Most site corrections since July are credited to personas (320+ mentions before the ratchet). The researcher persona
asked on 2026-12-04 how many of those were over-refutations. Today's log gives a small, uncontrolled sample from the
maintainer's own checks: of ~15 persona claims re-derived or re-read, ~12 held (plotter per-galaxy numbers to ±0.02,
NGC 3198 at Υ = 0.7, tissue density 1.5×10²² M☉/pc³, 12–19 orders, the EFE/RG contradictions, label drift), and
2–3 over-reached:
- the "matter-slaved DE identity" offered as a new citable no-go is generic (1 + w ∝ −dρ_DE/d ln a, so any DE
  crossing −1 has an extremum of ρ_DE(a); for ρ_DE = f(ρ_m) that is an extremum of f);
- the Bell 1986 title was recalled as "Beables for quantum field theory" against a Crossref check on file
  ("Quantum field theory without observers"); the persona flagged its own uncertainty;
- "no referee would accept L2" is too strong: Refracted Gravity was published in the L2 form (the physics point,
  non-conservation, holds).
The memory "audit refutations as hard as claims" (over-refutation share 1/20 → 9/24, May→Aug) is the same question
for the archive's audits.

## Why It Matters
Without specificity the loop's catch rate cannot be turned into a likelihood ratio, and every "persona-corrected"
line on the site has unknown reliability. With J ≈ 0 (A2ACW) and an unknown false-positive rate here, the site's
two review instruments are both uncalibrated on the negative side. Internally runnable, unknown outcome, cheap.

## Stake (maintainer)
On full text, personas flag ≥ 15% of planted true-but-counterintuitive sentences as errors, and ≥ 1/3 of those flags
come with a concrete (wrong) replacement number. Through fetch summaries the flag rate is lower (they read less),
so catch rate and false-positive rate fall together: reading path, not persona, sets both.

## Suggested Starting Points
- `explorer/findings/PREREG-persona-loop-planted-error-catch-rate-20261124.md` and the catch-rate finding (reuse the
  harness; add a true-sentence arm and matched controls).
- Candidate true-but-surprising sentences already on the site: C_a's boost exceeds MOND's above 1.92 a₀; the floored
  density law sits above NGC 7331's dots; γ → ∞ is the compander's only Cassini pass; the Sun's own kernel weight
  opens the sub-parsec LLR window.
- `explorer/findings/a2acw-detector-false-positive-rate-null-baseline.md` (same question for A2ACW).
