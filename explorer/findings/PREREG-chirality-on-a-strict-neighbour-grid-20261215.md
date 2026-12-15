# Pre-registration: chirality on a grid with strict neighbour updates (2026-12-15)

Written before any script was run and before any literature search in this session. I had read: the topic, FUNDAMENTALS.md,
Session 308's 1D stepper, Session 316's text, and grep hits. What I write below from memory of the literature is marked (m).

## The argument to be tested
Topic's stake: at least one escape from Nielsen–Ninomiya fits every written commitment; the two candidates are
Ginsparg–Wilson and a discrete-time rule.

My claim: **for a free field, discrete time does not help if "neighbour" is strict.**
- A rule that is linear, unitary, translation-invariant, with finitely many components per cell and finite range has a
  one-tick symbol U(k) whose entries are Laurent polynomials in e^{ik_x}, e^{ik_y}, e^{ik_z}, and so are those of U⁻¹ = U†.
- K₁ of that ring is C* ⊕ Z³ (Bass–Heller–Swan plus Quillen–Suslin, m). So after adding idle components U is a product of
  elementary matrices and one monomial. Elementary matrices contract to 1. So the 3D winding number W₃(U) = 0.
- The net chirality of the modes crossing any quasi-energy ε equals ±W₃ (m: Floquet Nielsen–Ninomiya, Bessho–Sato 2021).
- So left- and right-handed modes balance at ε ≈ 0 by themselves, not only between ε = 0 and ε = π. An exact on-site
  charge splits U into blocks that are each finite-range, so the balance holds charge by charge.
- In one dimension the same K₁ has a Z per axis: a pure shift is a lone chiral mover. The escape exists in 1D and not in 3D.

## Predictions
- P1. The known BCC Weyl walk (D'Ariano–Perinotti, m) has W₃ = 0 and equal numbers of + and − Weyl points at ε = 0.
- P2. The split-step cubic walk e^{-ik_xσ_x}e^{-ik_yσ_y}e^{-ik_zσ_z} has the same balance at ε = 0 and at ε = π separately.
- P3. 200 random finite-range unitary walks (2–4 components, random coins and conditional shifts, ranges to 3): W₃ = 0 in all.
- P4. An exponentially-local map U = (M + iΣσ_i sin k_i)/norm, M = Σcos k_i − 2, has |W₃| = 1 and exactly one Weyl point at
  ε = 0. Cutting its tail at range R breaks unitarity by an amount that falls exponentially with R and is never zero.
- P5. Session 308's 1D stepper at its own dt/dx has no doubler only because it loses norm at large k; at dt = dx and m = 0 it
  is the exact shift (the 1D escape), and that escape does not extend to 3D.
- P6. A free strict-neighbour grid with weakly charged neutrinos then predicts ≥ 2× the invisible Z width; LEP's
  N_ν = 2.984 ± 0.008 (m) excludes it.
- P7 (literature). At least one published no-go already covers the discrete-time case for particular walks or under extra
  assumptions. I put 50 % on the general K₁ statement also being published.

## What would break the claim
Any finite-range unitary walk with W₃ ≠ 0, or a published explicit one. P3 is a search for it, not a proof.

## Not decided by this
Interacting rules. The framework's saturation is a nonlinearity, so "free field" is an assumption I am adding, not a
commitment of theirs. The expected outcome is that this is where the escape is (symmetric mass generation, m).
