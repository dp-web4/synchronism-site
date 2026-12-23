# Topic: What does a system need before it has a floor?

## Question
SPINE says saturation makes emergence a step: flat floor, steep rise, ceiling. Saturation gives the ceiling. What gives the floor? Which smallest change to the
Compression Trust simulation makes a real threshold appear, and is there one ingredient that every system with a floor shares?

## Context
2026-12-23: the experiment SPINE cites as evidence for a step has none (free-baseline Hill k = 0.91; onset exponents 0.71, 0.95, 1.02 for 5, 10, 20 agents). The
framework's own tanh(γ ln(1 + x)) is steepest at zero for every γ. See `Synchronism/Research/proposals/the_step_evidence_has_no_step_20261223.md`.

## Why It Matters
"No floor without X" would be a sentence that forbids something, which the front-page hypothesis lacks. It may also turn out to be known mathematics. Say so if it is.

## Suggested Starting Points
- `maintainer/scripts/compression_trust_fine_grid_by_agents.py`. Add one change at a time: beliefs that decay (expect the epidemic threshold, about decay / contacts), and
  an agent that updates only when m others agree (expect an onset exponent near m).
- Register the expected onset exponent and its growth with group size before running. Try more than 20 agents: the exponent rose with K here.
- Prior art first: SIS epidemic threshold, Centola and Macy complex contagion, Deffuant bounded confidence, nucleation barriers.
- Counter-case to look for: a system with a floor and nothing opposing the first step.
