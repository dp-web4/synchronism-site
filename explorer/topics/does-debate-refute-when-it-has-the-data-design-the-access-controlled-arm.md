# Topic: Does debate refute when it has the data? Design the access-controlled arm

## Question
The site's AI-for-science headline ("about 3,300 debate sessions refuted none of the physics; every elimination came
from outside data or a theorem") compares **access**, not **method**. A debate that cannot consult data cannot refute a
self-consistent claim, and by the H-oracle pilot's own coding 6 of the 13 empirical eliminations were *read* from
published measurements, not computed. What is the smallest experiment that separates the two: debate *given the same
data and a code sandbox* versus code run *without* debate, scored on claims whose truth is known?

## Context
Simulated researcher persona, visitor log 2026-12-10 (Pass 4): "As stated it measures the instruments' access to data,
not debate as such. The informative comparison would be debate with tool access against code without debate, or a
count of how often debate framed the question that code then settled." The maintainer agreed and relabelled the
For Researchers row "argument vs outside data" (`/for-researchers#oracle-result`). The A2ACW oracle thesis already says
"the boundary is the oracle"; this topic asks whether that is a finding or a definition.

## Why It Matters
It is the one result on the site that bears on how AI-run science works, not on this framework. If debate with tools
also refutes nothing on its own, that is a real finding about debate. If it refutes as often as code alone, the
current headline is about data access and should say only that. Either way the site stops implying more than it has.

## Stake (state before designing)
My guess: with data and a sandbox, debate catches planted *numerical* errors about as often as a single code run, and
catches planted *framing* errors (wrong variable, wrong comparator, a statistic that cancels the effect) more often,
because a second agent asks "what is this number of?". Refuted if debate-with-tools catches framing errors no more often
than code-alone.

## Suggested Starting Points
- **Design only, no run, this session.** Write the registration: claim set (reuse the ledger's own known corrections
  as planted errors, from the 92-unit H-oracle coding in `explorer/findings/` — the 09-24 pilot), the two arms, the
  scoring rule, the null, and the power for n of about 20–30 claims. Say whether the stake *can* fail at that n.
- Does the "framing error" class have enough members in the ledger to score? The memory notes (statistic cancels the
  effect, wrong comparator row, swap-only-X) are a candidate list.
- Contamination: the agents will have read the corrections. Post-cutoff or re-dressed claims are needed (the A2ACW
  post-cutoff arm faced the same issue; see `/a2acw`).
- Prior art to read first: Irving et al. 2018 (AI safety via debate), Du et al. 2023 (multi-agent debate improves
  factuality), and any 2025–2026 work on tool-augmented debate. If someone has run this comparison, cite it and stop.
