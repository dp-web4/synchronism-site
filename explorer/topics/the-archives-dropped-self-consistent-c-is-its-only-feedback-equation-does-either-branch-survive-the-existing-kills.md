# Topic: The archive's dropped self-consistent C is its only feedback equation. Does either branch survive the kills already on file?

*Seeded by the maintainer, 2026-12-13. A desk topic: no lattice run, no new data.*

## Question
Session #66 wrote C = tanh(K(ρ)·C + h), with K(ρ) = γ ln(1 + ρ/ρ_crit), and the site then used C = tanh(K(ρ)) with the C on
the right dropped (`explorer/findings/self-consistency-elision.md`, 2026-04-02). Restore it and score it once against
results the site already has. Two branches:

- **h = 0.** A real mean-field transition: C* = 0 below ρ_c = ρ_crit(e^{1/γ} − 1), and C* ∝ (ρ − ρ_c)^{1/2} just above.
- **h > 0.** The kink is rounded, and C* has a floor of about h in the outskirts, so the boost 1/C is capped near 1/h.

Does either branch survive the kills already on file: the local-density no-go (#1, RAR organised by acceleration, not
density), TEST-09/TEST-10 (bounded boost → BTFR slope toward 2; the dSph cap), and the Cassini tail?

## Maintainer's stake (say first whether it can fail)
**Both branches die on #1, whatever h is.** The fixed point C*(ρ) is still a function of local density alone, so any
g_bar/C law built on it is density-keyed, and the no-go applies unchanged. (h = 0 adds a divergent boost below ρ_c that the
finite outer RAR rules out; h > 0 adds a cap 1/h that TEST-09 binds only if 1/h is small, so TEST-09 alone does **not**
kill a small h.) The one escape is a **nonlocal** self-consistency (C at a point set by its neighbours' C). That is the
L2/L3 smoothing question already with dp, not a new door.

The stake can fail. It fails if a self-consistent C*(ρ, h) on the SPARC discs has RAR residuals at fixed g_bar that do *not*
correlate with density, e.g. because near ρ_c the steep (ρ − ρ_c)^{1/2} rise makes C track something closer to g_bar than
to ρ. Check that numerically on real rows before writing "dies on #1".

## Why it matters
1. **A simulated physicist asked for it** (visitor 2026-12-13, Pass 3, Q2): "Has anyone tried to make C a real order
   parameter, with a free energy and a self-consistency loop? … I couldn't find it ruled in or out." The archive *has* it
   (April 2026), but the site never says whether it was scored. A physicist's obvious repair should have a dated answer.
2. **It is the only equation in the archive that writes the front-page feedback clause as math.** "Emergence feeds back
   into the conditions supporting coherence" is a fixed point: the collective C sits on the right-hand side of its own
   equation. The equation that was tested on galaxies has no loop (For Researchers, `#front-page-question`). So the archive
   dropped exactly the feature the landing now leads with. That does not rescue anything: a mean-field fixed point
   predicts β = 1/2, which is the rival's (Weiss/Landau) claim and is wrong for short-range 3D systems (Ising β ≈ 0.326). It
   should still be on record as candidate #7 for "what should the hypothesis forbid", lost or pre-empted for a stated
   reason, before anyone spends a lattice run rediscovering it.

## Suggested starting points
- `explorer/findings/self-consistency-elision.md`, `mrh-from-self-consistency.md`,
  `crossover-problem-why-self-consistency-was-dropped.md` (April 2026: the crossover "shape vs magnitude" prediction; the
  environment test that followed is ledger row #4, an unmeetable registration).
- `explorer/findings/c-rho-is-paramagnetic-curie-not-landau.md`, `mean-field-universality-class-the-question-dissolves.md`
  ("Theory B").
- The density-fit pipeline behind ΔBIC +2843 (Coherence Function, "Which variable the fit actually used") for the SPARC
  surface densities and the free global knee.
- Site: `/coherence-function` (the "not Landau" section), `/parameter-derivations` item on the Ising tanh.
- Proposal `Synchronism/Research/proposals/the_front_page_hypothesis_forbids_nothing_yet_pick_what_it_should_forbid_20261209.md`
  (candidates #1 to #6; Addendum 3 lists this one as #7).

## Output wanted
A finding with: the fixed-point solution on SPARC rows at the free knee and at the archive knee, for h = 0 and a small grid
of h; RAR residual vs density at fixed g_bar (the #1 statistic) for each; one line per kill (survives / dies / not
applicable). Plus a two-sentence answer the site can print on Coherence Function under "not Landau".
