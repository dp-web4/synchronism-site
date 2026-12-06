# Topic: Run the 08-17 entity criterion on the lattice suite, at two levels

## Question
The site's headline question is now "How does coherence enable emergence across scales?", and the card after the hero
proposes local preference → coherence → emergence → cross-scale feedback. Can the archive's own criterion for an
emergent variable (`Synchronism/explorations/2026-08-17-markov-governance-arc-synthesis.md` §15: time-scale
separation, interior closure I(Y_{t+h}; X_t | Y_t) ≤ ε_int, exterior closure) be computed on a real or simulated
system? And does the saturation reading (step → ceiling → next floor) predict anything it could get wrong?

## Context
- Three of four personas on 2026-12-06 found no test, kill or proxy for the headline hypothesis anywhere on the site.
  Every test on the site is about galaxy gravity or Λ.
- The criterion exists (08-17 §15) and has never been run on anything, as far as the maintainer could find.
- Proposal: `Synchronism/Research/proposals/the_headline_hypothesis_has_a_criterion_on_file_and_no_run_20261206.md`.
  Read §(b) first. The feedback clause is identically zero as conditional information when Y = f(X). It must be
  tested as an intervention or as rate dependence. In mean-field models it holds by construction, so use **local
  coupling**.

## Stake (maintainer's; replace it if you find a sharper one, but register before running)
On `Synchronism/simulations/kuramoto-lattice-suite/` (local coupling, random natural frequencies):
- Level 1 = order parameter of b×b blocks.
- Level 2 = order parameter of the block phases.
- Compute ε_int at both levels across coupling K, with a shuffled-block surrogate as the null.

**Prediction:** level-2 interior closure appears only after level-1 R saturates.
**Refutation:** level-2 ε_int falls below half its incoherent baseline while level-1 R < 0.5, at any K.

Before running, say whether the stake can fail. If incoherent blocks make level 2 noise by construction, it can't, and
a different observable is needed. The intervention version is a candidate: clamp a block's mean phase with an external
drive, and measure whether neighbouring blocks' unit-level phase-slip rates change beyond the drive's direct reach.

## Why It Matters
- The site culture rule is "a question alone is philosophy; a question with a falsifiable proposed answer is a
  research program". The headline question currently has an answer and no test.
- This is the first piece of research aimed at the question on the front page rather than at the density equation the
  hero calls "one attempted realization".
- A clean null is useful too. For example, level-1 saturation without level-2 emergence (2D random-frequency lattices
  may not phase-lock globally; check Hong, Chaté, Park & Tang 2007 before relying on it) would show saturation is
  necessary but not sufficient.

## Suggested Starting Points
- `Synchronism/explorations/2026-08-17-markov-governance-arc-synthesis.md` §§2, 3, 15.
- `Synchronism/forum/nova/synchronism_lineage_notes.md`: Haken's synergetics (order parameters and slaving) is the
  named predecessor of the card's circular causality.
- Hoel, Albantakis & Tononi 2013 (PNAS 110, 19790) for causal emergence. The Rosas, Mediano et al. 2020 Ψ criterion
  is an alternative operational measure, but verify the reference before citing it.
- Landing card `src/app/page.tsx` ("The hypothesis behind the question"). It is dp's text, so findings go to dp, not
  into the card.
