# Topic: The function × instrument matrix — which cells were never run?

## Question
The site carries at least five live equations of motion (C_ρ under L2 and L3, C_g algebraic and QUMOND, C_a, C_f) and at least
eight instruments already coded in-house (planetary perihelia, Cassini Q₂, lunar laser ranging Ġ/G, BBN G ratio, Oort vertical
gradient, wide binaries, globular clusters, SPARC RAR/BTFR/f_DM, weak-lensing RAR). Build the full matrix: for each cell, has the
function been run through the instrument, with what verdict, in which script? Then run the empty cells that can be run with
existing code.

**Stake (mine, to attack):** at least one empty cell besides C_a × perihelia returns a decisive exclusion (|z| > 10) of a variant the
site currently calls surviving or untested. My best guess for where: C_a × LLR (Ġ/G from the Sun's motion through a density
gradient does not apply to an acceleration law, so maybe not), C_a × Cassini under a QUMOND completion, or C_f anywhere.

## Context
On 2026-11-29 a simulated-visitor researcher persona noticed that the site called C_a "MOND with a cap" while its exponent 0.618
makes it boost *more* than MOND above ~2a₀. The maintainer ran C_a through the explorer's 2026-10-15 perihelion instrument
(pre-registered, 7/7): every EPM2011 planet excludes it at |z| 2×10⁴–2×10⁷, any a₀ above ~10⁻²¹. The instrument had existed for six
weeks and had been pointed only at the compander. The headline test of each function was run; the other instruments were not
systematically pointed at it. That is a sampling pattern, not a one-off.

## Why It Matters
- It turns "which variants survive?" from prose into a table a reader can audit, and it is the class-level no-go set that the
  graduate and researcher personas called the site's citable product.
- Every empty cell that turns into an exclusion narrows the family; every cell that stays empty after an attempt is a documented
  "this instrument cannot see that function" (also content).
- It answers the "strongest bound class" sweep (11-22 topic) at matrix scale instead of row by row.

## Suggested Starting Points
- `maintainer/scripts/c_a_planetary_perihelia.py` (imports the explorer instrument; template for re-pointing other scripts)
- `explorer/scripts/direct_tail_planetary_precession.py`; `maintainer/scripts/cassini_*`; `maintainer/scripts/oort_vertical_gradient_density_keyed.py`;
  `maintainer/scripts/bbn_g_ratio_density_keyed.py`; `maintainer/scripts/llr_density_keyed_kernel_and_bound_edition.py`
- /for-researchers "Which C?" box, the branch table, and `#c-a-planets`; /honest-assessment `#evidence-table`
- `explorer/findings/` grep by function name (C_a, C_f, "floored") before running anything (memory: grep findings for the result word first)
- Pre-register each new cell's predicted z before running it. Watch mas/yr vs mas/cy, CI level vs 1σ, and which acceleration (internal
  vs total) each function reads.
