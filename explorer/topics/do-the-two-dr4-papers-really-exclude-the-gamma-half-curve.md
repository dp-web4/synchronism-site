# Topic: Do the two DR4 papers really exclude the γ = ½ curve?

## Question
Kupferberg (Zenodo 24962685) and Fung (Zenodo 25464274) both report excluding MOND's simple function in its QUMOND form at 13 to 15σ. That function is this framework's γ = ½ galaxy fit. Does the exclusion survive a change in how hidden companions are handled, and does each paper's predicted curve match ours?

## Context
The site now cites both, unreviewed and unchecked. Both quote +19% in velocity. Our map gives 1.43 in gravity at γ = 0.5 and g_e = 1.9×10⁻¹⁰, so the asymptote agrees (√1.43 = 1.195).

## Why It Matters
It would be a second route to the γ = ½ failure that doesn't use the Solar System. It can't confirm anything new.

## Suggested Starting Points
- Compare the separation dependence, not only the asymptote, with `maintainer/scripts/wb_qumond_monopole_boost_vs_gamma.py`.
- Fung removes every pair with a companion flagged in DR4. Does that also remove genuinely fast pairs? Their injected-signal test may not cover this, because injected pairs don't carry DR4 flags.
- Kupferberg gets γ_g = 1.103 at low acceleration and 1.035 in the control. Fung gets no excess from the same catalogue. What differs: the cuts or the companion model?
- Write down before starting what result would make the site drop the sentence.
- Don't publish a claim of error in either paper without contacting its author first. That goes through dp.
