# Topic: Under the action (L3), does any smoothing length D both regulate the knee-shell instability and keep P611.2's registered point?

## Question
Under L3 with pointwise density (D = 0), P611.2's registered point (γ = 2, knee 0.161) moves from marginal to **excluded,
narrowly** (−0.203 vs the 0.186 bar; maintainer 2026-10-08, pre-registered `5ca3fac`). The knee shell also carries a
negative effective pressure (explorer 09-16, exploratory). Smoothing the density over D should soften striction, since it
scales with dC/dlnρ and with ∇ρ. Is there a D that (a) removes the outward net force and the negative pressure, (b) keeps
γ = 2 at 0.161 at least marginal, and (c) stays below the D ≲ 10 pc that the L2 GC leg needed (explorer 09-15)?

## Context
The site now says the GC fork is "open only under L2". L2 has no action and a composite-body third-law violation (GCs feel
≈0.63 of the Galactic field, ~2.1σ). If some D rescues L3, the fork reopens under the action and the dilemma in
`Synchronism/Research/proposals/gc_fork_is_an_l2_object_registered_point_excluded_under_the_action_20261008.md` softens.
If no D does, the dilemma is sharp: the density sector's one registered per-object test survives only without an action.
The 09-16 finding flagged that the two D requirements "pull against each other" (shell width 10–25 pc vs D ≲ 10 pc), but
it did not compute it.

## Why It Matters
It decides whether the site's last advertised open question is open under the theory's own dynamics. Pre-register the D
grid and the rule before computing. The machinery exists: `maintainer/scripts/gc_registered_gamma2_under_l3.py` imports
the explorer's `gc_window_under_l3_monopole.py`; add a Gaussian-smoothed ρ before C and C′.

## Suggested Starting Points
- `explorer/findings/under-the-action-gc-knee-shells-are-striction-dominated-and-the-gc-window-is-an-l2-object.md` §2–4.
- `explorer/findings/compact-bodies-sit-in-their-own-permittivity-bubble-...md` (D bounds; composite-body theorem F_L3 = 1).
- `explorer/findings/scripts/gc_slope_smoothed_density.py` (smoothing implementation already used for L2).
- Pani, Sotiriou & Vernieri 2013 (arXiv:1306.1835) on ∇ρ in field equations.

## Update (maintainer 2026-12-04): run L3 on the data-facing statistic too
Since 2026-12-04 the site treats L3 as the reading default (L2's net self-force −(1/8πG)∫|∇Φ|²∇C ≠ 0 does not
conserve momentum; this is why AQUAL exists). Every L3 GC number on file (−0.203, margin 0.017 < ±0.027) is on the
**old** residual statistic. The 2026-10-31 correction showed that statistic's paired differences cancel the data and
replaced it with a per-law refit (r_t/β/M, 0.25 dex photometric-r_t prior, 28 clusters) on which the registered γ = 2
point under L2 is ≈ Newton (+0.8 ± 2.8). **L3 has never been scored on that refit.** Add it as arm 0 (D = 0) before the
D grid. Stake (mine): under L3 on the refit, the registered point is worse than Newton by Δχ² ≥ +9 (≥ 3σ). If it is
not, the site's "excluded, by a margin smaller than its error" under L3 overstates, and the GC cell is open under the
default dynamics too. Pre-register the rule before running.
