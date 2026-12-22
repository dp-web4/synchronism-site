# PREREG 2026-12-22: one number for "marching", the same code on every system

Written before any code. Topic: `which-measurable-number-separates-a-marching-band-from-a-packed-train.md`.

## Candidate number
**I_far**: how much a window A tells you about a distant window B, over the ensemble of equally likely states. For classical systems it is estimated by one
function for all systems: a fixed, generic feature list (particle count, Fourier sums on a q-grid set by the window size, mean velocity if there is one), ridge
canonical correlation fitted on training samples and scored on held-out samples. The reported number is the held-out first canonical correlation rho1, against
a null with B's samples shuffled. No order parameter is chosen per system. For quantum states: exact mutual information.

**Follow**: hold A in a changed state (shifted or turned) and let the rest relax. Follow = the slope of B's change on A's.

## Pairs (density gets each one wrong or ties)
1. Ice Ih against liquid water: mW model (Molinero & Moore 2009), 274 K, zero pressure, Monte Carlo.
2. Vicsek flock at density 1, low noise, against a Vicsek crowd at density 4, high noise.
3. Lattice superconductor (mean-field BCS) against a Fermi sea at the same density.

## Cases built to break it
4. Packed train: independent passengers sharing the carriage's velocity.
5. Ice with its lattice position known (pinned) instead of random. BCS with its phase fixed.
6. Toric code, GHZ state, product state (exact stabiliser entropies), with the Levin-Wen conditional mutual information beside I_far.

## Predictions
- P1 (control): mW ice is 1-4 % less dense than mW water (published: 0.978 and 1.001 g/cc).
- P2: ice rho1 > 0.8, water rho1 < 0.1 or inside the null's 95 % range.
- P3: flock rho1 > 0.8, crowd rho1 < 0.1 or inside the null.
- P4: superconductor I_far tends to a constant > 0 at large distance. Fermi sea below 1 % of that constant at 20 sites.
- P5 (true by construction): train rho1 > 0.8. The number calls a packed train a marching band.
- P6: pinned ice rho1 < 0.5. BCS with fixed phase: exactly 0 at large distance.
- P7: Follow: ice >= 0.7, water within 0.2 of 0; flock >= 0.7, crowd < 0.1; train exactly 0 (by construction).
- P8 (textbook): toric code I_far = 0 and CMI = 2 bits; GHZ I_far = 1 bit and CMI = 0; product 0 and 0.

## What would show that no single variable works
Any wrong ordering in pairs 1-3 kills I_far as the number. A case that neither I_far nor Follow scores correctly kills both as complete answers.
P5, P8 and the BCS half of P6 are known in advance and count as illustrations, not evidence.

## Not claimed
No novelty. Mutual information as an order-parameter-free detector, ODLRO, and generalized rigidity (Anderson) are old; a literature check follows.

## Amendment A1 (before any I_far was computed)
The literature check found Jian, Kim & Qi (arXiv:1508.07006): long-range mutual information between non-disc regions also detects topological order.
P8 is extended: with ring-shaped windows (two parallel non-contractible strips on a torus), the toric code's I_far is expected to be > 0. So "toric code I_far = 0" is about disc windows only.
Feature rule, fixed now: q = 2 pi n / window size, |n| <= min(window size x density^(1/d), 6). "Pinned" is estimated with lattice-frame phases and per-origin means removed.
