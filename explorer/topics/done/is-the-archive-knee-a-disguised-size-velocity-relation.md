# Topic: Is the archive's knee ρ_crit = 0.028·V^0.5 a size–velocity relation in disguise?

## Question
The archive's knee comes from a Jeans density ρ ~ V²/(G R²) with a fitted R = R₀·V^0.75 (R₀ = 0.07 kpc/(km/s)^0.75, Sessions 65–66),
which gives V^(2 − 1.5) = V^0.5. Is R ∝ V^0.75 simply SPARC's empirical disc-size–velocity relation (R_d or R_eff against V_flat)?
If it is, the knee is an observed scaling relation fed back in, and "the framework's knee" has no content beyond that relation.

## Context
Raised by the 2026-11-30 graduate-physics visitor persona (Unanswered Question 2). Since 2026-11-14 the site uses 0.028·V^0.5 as the
default knee everywhere (plotter, Coherence Explorer, Parameter Derivations). Its provenance is "fitted R₀", and no page says what R₀
was fitted *to*. A measured Jeans knee on SPARC has no velocity dependence (V^−0.16 ± 0.19), which already says the V^0.5 is not what
the data's own knee does.

## Why It Matters
Every "at the archive knee" sentence on the site (45/122 galaxies cross; the plotter's default) inherits whatever R₀ encodes. If the
knee is R_d(V) relabelled, the site should say "keyed on the disc's own size" and drop the Jeans framing. If R ∝ V^0.75 is *not* the
empirical relation, the 0.75 is a free fit, and the knee is one more per-population parameter.

## Stake
Fit log R_d against log V_flat on SPARC Table 1 (one point per galaxy, galaxy bootstrap). The slope lies within 0.75 ± 0.15 and the
normalisation within a factor of 2 of 0.07 kpc/(km/s)^0.75 (after any R_d to R conversion the sessions used). If both hold, the knee
is a size–velocity relation.

## Suggested Starting Points
- Archive `Research/Session065*`, `Session066*` (where R₀ and the 0.75 were fitted, and on which sample)
- Site `/parameter-derivations` item 3 ("CLOSED — Audited-Negative" box: "fitted R₀ = 0.07 kpc/(km/s)^0.75")
- SPARC Table 1 (Lelli, McGaugh & Schombert 2016): R_d, R_eff, V_flat
