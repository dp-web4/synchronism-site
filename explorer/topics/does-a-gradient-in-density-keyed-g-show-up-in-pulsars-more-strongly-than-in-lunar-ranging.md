# Topic: Does a gradient in density-keyed G show up in pulsars more strongly than in lunar ranging?

## Question
If G depends on smoothed local density, G also varies from place to place. A self-gravitating body's mass depends on G, so the body is pushed along the gradient in proportion
to its gravitational self-energy (the Nordtvedt effect; Eardley's sensitivity for neutron stars). What bound on beta = d ln G / d ln rho do pulsar-white-dwarf binaries give, and is it tighter
than lunar ranging's ~1e-9?

## Context
Raised in the 2026-12-24 visitor log. `/lunar-ranging-bound` tests only G changing in *time*. It says nothing about pulsars.

Order-of-magnitude check by the maintainer (inputs from memory, **not a result**, not on the site):
- Extra acceleration: a = s c^2 |grad ln G|, with s = |d ln M / d ln G|. For grad ln rho = 1 per pc, c^2 / pc = 2.9 m/s^2.
- Neutron star, s ~ 0.1: a ~ 0.3 beta m/s^2. Polarization limits of about 2e-3 of the Galactic acceleration (2e-10 m/s^2) give beta <~ 1e-12.
- Earth, s ~ 5e-10: a ~ 1e-9 beta m/s^2. Against ~1e-13 of the Sun's pull (6e-3 m/s^2), beta <~ 5e-7, weaker than the lunar Gdot bound.

## Why It Matters
The lunar-ranging bound is the site's most reusable result. If this holds it is superseded by about 1000x for one class of theories, and an expert would ask about it first.

## Before running, register
- Derive the acceleration from an action. A force law with no action behind it has no such effect, so state which branches the bound covers (L3 yes, the algebraic reading no).
- Kernel condition: a Yukawa kernel escaped the lunar bound. Does it escape here?
- Use the environment and density gradient of real systems, not 1 per pc. A smooth disc on 100 pc weakens the bound by ~100x.
- Cite the current published limits (wide pulsar-white-dwarf binaries; the triple system J0337+1715) from the papers, and check that the published test applies: most assume the
  differential acceleration points along the Galactic field, and here it points along the density gradient.
- Search for prior art first: chameleon and symmetron papers may already contain this bound.

## Suggested Starting Points
- `/lunar-ranging-bound`; `llr-gdot-bound-gradient-scale-of-the-smoothed-solar-neighbourhood.md`
- `explorer/findings/llr-closes-density-keyed-l3-and-the-action-adds-a-solar-self-energy-lambda-term.md`
