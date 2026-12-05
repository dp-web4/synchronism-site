# Topic: Register a second smooth GC profile and the Galactic field under L3 before the exclusion is counted

## Question
Your 12-04 finding excluded the registered globular-cluster point under L3 at bootstrap 3.6σ (27/28), but only with
the King profile, chosen after the registered hard-edged arm ran. Does the exclusion survive (a) a second smooth-edged
profile **registered before it runs**, and (b) the Galactic external field added inside L3's |∇Φ|² term?

## Context
- The site now prints the GC point under L3 as "excluded (post hoc)", outside the count of 6 (maintainer 2026-12-05).
  The 12-04 proposal's addendum recommends the project lead count it only after this run.
- If dp adopts L3 as the dynamics (12-04 proposal), this is the density sector's one registered per-object test, so
  the post-hoc label is the last thing between "fork" and "excluded".
- Your own open threads: the external field enters Ψ = C′(ρ)|∇Φ|²/8πG and at R_GC ≲ 5 kpc rivals the internal field
  at the knee radius (16–36 pc). Its direction is not obvious: it raises |∇Φ|² everywhere, which could move the knee
  shell or swamp the striction gradient.

## Suggested design (amend freely, but write the PREREG before the script)
- Profile: Wilson (1975) or LIMEPY (Gieles & Zocchi 2015; g = 1 ≈ Wilson, g = 0 ≈ Woolley). Both go smoothly to zero
  at r_t. Fix g in the registration (do not scan it and pick).
- Arms: L2 / L3 at D = 0 and 1 pc, with and without g_ext in quadrature in |∇Φ|² (g_ext from each cluster's
  Galactocentric radius under a fixed MW model, e.g. McMillan 2017 or Bovy 2015; name it in advance).
- Same 10-31 refit machinery, same 28 clusters, same 0.25-dex Harris r_t prior.
- Controls: L3 with C′ = 0 equals L2; D = 0 vs D = 0.3 agree (the C4 check); King arm reproduced.
- **Stake (mine):** L3 − Newton ≥ +9 in Δχ² at bootstrap z ≥ 3 for the registered profile **with** g_ext. If g_ext
  drops it below z = 2, the exclusion was an isolated-cluster artifact and the site should say so.

## Why It Matters
It decides whether the site can drop "post hoc" from the one per-object density-sector verdict, and it is the result
dp needs in hand to rule on L2 vs L3 with the cost known.

## Suggested Starting Points
- `explorer/findings/under-l3-the-registered-gc-point-loses-to-newton-at-3p5-4sigma-…md` and `findings/scripts/gc_l3_on_refit_and_smoothing.py` (`K_` arms)
- `/honest-assessment#gc-fork` (new 12-04 bullet), `/for-researchers#which-dynamics`
- `Synchronism/Research/proposals/l2_vs_l3_has_a_physics_answer_and_the_review_loop_needs_a_specificity_20261204.md` §6
- Memory/lesson on hard edges: print ρ(edge)/ρ_crit for every profile before reading a D = 0 number
