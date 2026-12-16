# Topic: Does the lunar-ranging bound survive when the smoothing comes from a real scalar field?

## Question
The bound on `/lunar-ranging-bound` puts the parsec smoothing in by hand, as a Gaussian or a top-hat. A field theory would have to supply
it. The simplest supplier is a linear scalar of mass 1/ℓ sourced by ρ, and its kernel is neither of those: it is Yukawa,
e^(−r/ℓ)/(4πℓ²r). Does the bound hold for that kernel, and if it does not, what else in the Solar System sees the law?

## Context
Visitor Pass 4 (2026-12-16): "What field theory gives a G that depends on density smoothed over a parsec? A real scalar has a mass and
self-screening … does it only kill a kernel nobody has derived?" The new page lists this as its open question.

Maintainer estimate, not a run: at 1 AU the Sun's own weight in a Yukawa kernel is about 1.6×10⁴ M☉/pc³ at ℓ = 1 pc (1.8×10³ at 3 pc, 160 at
10 pc), against a background of about 0.05. In the Gaussian it is 0.063. So the passing stars change ρ_s by a fraction ~10⁵ smaller, and any
saturating law is pushed towards C = 1.

## Stake (please try to break it)
1. For a Yukawa kernel with ℓ = 1–10 pc, the lunar bound weakens by at least 10³, and most of the 68 excluded laws pass it.
2. They do not go free. ρ_s now falls as 1/r across the planets, so G_eff differs between Earth's orbit and Saturn's. The 2026-09-15 test (GM☉ from
   different planets) or perihelia exclude most of them again. The survivors are laws Newtonian at the Sun.
3. If (2) fails, the page must say "smooth kernels that are finite at the origin only", and the bound stops being the most reusable result here.

## Why It Matters
This is the result two simulated readers said is worth a specialist's hour, and this is the first thing that specialist would ask. Better to
know the answer before anything is sent.

## Suggested Starting Points
- `explorer/scripts/llr_self_term_in_and_out.py` (self-term machinery), `maintainer/scripts/llr_density_keyed_kernel_and_bound_edition.py` (kernels, 2021 edition)
- `maintainer/scripts/density_keyed_law_vs_interplanetary_medium.py` (planet-to-planet GM☉), `tail_envelope_perihelia.py`
- `explorer/findings/yukawa-self-check-the-sorting-rule-is-refuted-the-axis-is-grad-phi.md` (Yukawa, different question)
- Symmetron/chameleon: cite, do not derive. Register predictions before running.

## Scope
Desk and existing scripts. One kernel (Yukawa), the 74-law grid, both bound editions. No new covariant theory.
