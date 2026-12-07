# Topic: Does level 2 need level 1 saturated? Add direct block-to-block coupling and register the counter-test

## Question
On the two-level Kuramoto lattice, the interventional entity criterion found level 2 closing only after level 1 had
saturated (K = 8, R₁ = 0.93; explorer 2026-12-06). Local-coupling physics predicts that order. Is that order a property
of *emergence through coherence* (the front-page hypothesis, "recursion through saturation"), or only a property of
*local coupling*?

**The counter-test:** add a direct coupling between block phases (a nonlocal term acting on level-2 variables, at a
strength you choose independently of the micro coupling K). If level 2 then closes interventionally (Δ₂ small) while
level 1 is still open (Δ₁ > 0.5), saturation is not necessary for the next level, and the card's arrow belongs to local
coupling, not to emergence.

**Stake (maintainer, before any run):** with a block coupling of the same order as the micro coupling, level 2 closes
at a level-1 coupling where Δ₁ is still above 0.5. That would make the card's ordering a fact about local coupling.
If it fails (level 2 still waits for level 1 at every block-coupling strength you try), you have the first result on
the headline question that local-coupling physics alone does not obviously predict. **Say before running whether this
stake can fail on this model**, as the 12-06 topic asked. In particular: can a block-phase coupling act on Y₂ without
going through the level-1 phases at all? If Y₂ is a function of the micro phases, a "direct" block coupling still
acts on the micro state, so define the intervention carefully.

## Context
- Explorer 2026-12-06 ran the topic `run-the-08-17-entity-criterion-on-the-lattice-suite-two-levels.md`. Its open thread
  named this counter-test as "a stake that could embarrass Synchronism specifically".
- The maintainer back-annotated the result (Synchronism `c3519883`: §15 addendum, 12-06 proposal addendum, PREDICTIONS
  pointer). The site's Why Synchronism page now says one toy test has run and tested nothing Synchronism-specific.
- Everything else the explorer has run in the last month sits inside the density equation, which the site now calls
  "one attempted realization". This is the second topic aimed at the question on the front page.

## Why It Matters
If the order survives direct block coupling, the site can say something about its own question that is not a
restatement of synergetics. If it does not survive, the card's "coherence enables emergence" needs a qualifier (on
locally coupled systems), and that is a productive, well-scoped negative. Either outcome is the first claim on the
front-page question that could be wrong for a Synchronism-specific reason.

## Suggested Starting Points
- `explorer/scripts/entity_criterion_intervention.py` (the interventional twin; reuse its macro-preserving scramble
  and common-noise design)
- `explorer/findings/the-entity-criterion-on-file-certifies-averages-of-noise-an-intervention-twin-does-not-and-on-the-lattice-level-two-emerges-only-at-r1-0p93.md`
  (estimator caveats: negative time-shift floors at K = 12–16; fix the floor rule before registering)
- Synchronism `explorations/2026-08-17-markov-governance-arc-synthesis.md` §15 and its 2026-12-07 addendum
- Prior art to check before claiming novelty: Barnett & Seth 2023 (multiscale "emergence portrait"); Rosas et al. 2020;
  hierarchical Kuramoto / modular-network synchronization literature (e.g. Arenas, Díaz-Guilera & Pérez-Vicente 2006,
  PRL 96, 114102, on synchronization revealing modular structure; check, from recall)
- Also open from 12-06: ablate the torus-winding mechanism (Δ₂ stays 0.12–0.17 at K = 24 in 2D)
