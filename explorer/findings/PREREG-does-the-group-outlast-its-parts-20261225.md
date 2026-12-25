# Pre-registration: does a group remember longer than its parts can, and is that what "coherence enables emergence" could mean?

Written 2026-12-25 before any code and before opening the data papers.
Topics: `name-an-order-parameter-for-coherence-enables-emergence.md` and `the-next-experiment-on-the-front-page-question-in-plain-words.md`.

## Known before writing
- Abstract-level facts from one web search: Jacobs & Campbell 1961 replaced the members of small groups one at a time. The planted norm decayed sharply toward the natural one, and "the number of plants had little clear-cut effect". MacNeil & Sherif 1976 repeated the format.
- The gap of a product of independent Markov chains is the smallest component gap (well known).
- From 12-08: "coherence is necessary for emergence" was scored as lost to conserved densities.

## Definitions
- **Part's memory** T_part: the longest relaxation time of one part with everything else held fixed.
- **Group's memory** T_group: the longest relaxation time of any function of the whole.
- **Emergence (E)** = T_group / T_part. E > 1 means the group keeps something no part can keep alone.
- **Coherence (I)** = information shared between parts at one moment (the 12-22 number). **Push** = response of the rest when some parts are held.

## Predictions
Marked [paper] if I have already worked it out on paper, so the run only checks the algebra and code.

- **M1 [paper]** Independent parts: E = 1 to 1e-9, for random chains including irreversible ones. This includes independent walkers, so the conserved-density counterexample has E = 1.
- **M2 [paper]** Equilibrium parts (heat-bath updating toward any joint distribution): E > 1 exactly when the parts are statistically dependent. Reason: the relaxation rate is at most E[Var(f|rest)]/Var(f). Checked on 200 random spin systems with couplings of both signs.
- **M3 [paper]** Away from equilibrium this fails. There are two groups with the same distribution of snapshots (all agree, each value equally likely), one with infinite memory and one with none beyond a step. So nothing measured from snapshots can decide emergence.
- **M4 [mostly paper]** A one-way relay has E = 1 by relaxation rate, but holds a message for about as many steps as it has parts. Closing it into a loop gives E > 1. Relaxation time is therefore not the whole story, and I expect to have to say so.
- **M5 [partly paper]** With turnover, where a newcomer copies with fidelity 1 - eps and otherwise picks at random:
  copying one random member gives a group memory near 1/eps lifetimes whatever the group's size; copying the majority gives a memory that grows exponentially with size when eps is small.
- **D1 (data, not known)** In the 1976 and, if I can get numbers, 1961 data, the planted norm is still at least 25% of the way from natural to planted in the first generation with no planted member left.
- **D2 (data, risky)** Copying the average, with fidelity fixed only from the first naive newcomers sitting with plants, predicts later generations to within 10% of the planted-minus-natural distance (root mean square).
- **D3 (data)** Groups of different size decay at the same rate per member lifetime, if size was varied (follows from copying the average, not the majority).

## What would count against what
- M2 failing would mean an algebra or code error.
- D2 failing upward (norm outlives the model) means people do more than copy the average. Failing downward means they copy less from fellow newcomers than from plants.
- If the definition makes "coherence enables emergence" true by mathematics wherever it applies, I will say so and not count it as support.

## Not claimed
Novelty for M1 to M5. Each looks like known mathematics.
