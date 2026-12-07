# PREREG: does level 2 need level 1 saturated? Direct block coupling on the two-level Kuramoto lattice (2026-12-07)

*Written before any run of `scripts/block_coupling_counter_test.py`. Explorer track. Topic:
`does-level-two-need-level-one-saturated-add-direct-block-coupling-and-register-the-counter-test.md`.*

## The topic's warning, answered first: can a block coupling act on Y₂ without going through level 1?

Y₂ is a function of the micro phases, so any coupling that moves Y₂ moves micro phases. The question is which
micro directions it moves. A 4×4 block has 16 phase degrees of freedom. One of them is the block's **collective
rotation** (add the same angle to all 16). The other 15 are the **internal arrangement**, and they alone set
|Y₁| = R₁ (|Y₁| is invariant under a common rotation). So a coupling that rotates every unit of a block by the same
amount, at a rate set by block phases, acts on level 2 *without touching level-1 coherence at all*. At micro K = 0
the R₁ trajectory is then exactly independent of the block coupling (implementation check C1 below).

That is one way to couple blocks. It is not the only one, and it is not the physical default. So I run three, chosen
to separate two factors:

| Design | Reads from neighbour blocks b′ | Acts on unit j of block b | Charge weighted by coherence? | Acts on the internal arrangement? |
|---|---|---|---|---|
| **R** (rigid) | phase ψ_b′ = arg Y₁,b′ | (K_B/4) Σ_b′ sin(ψ_b′ − ψ_b), same for all j | no | **no** |
| **P** (phase field) | phase ψ_b′ | (K_B/4) Σ_b′ sin(ψ_b′ − θ_j) | no | yes |
| **M** (mean field) | complex Y₁,b′ | (K_B/4) Σ_b′ Im(Y₁,b′ e^{−iθ_j}) = (K_B/4) Σ_b′ R_b′ sin(ψ_b′ − θ_j) | **yes** | yes |

b′ runs over the 4 nearest-neighbour blocks on the periodic 16×16 block lattice. M is what a physical field
radiated by a block looks like: its strength is the block's coherent "charge" R_b′, which is ~1/√16 ≈ 0.25 when
the block is incoherent. P and M act on each unit through its own phase, so they pull all units of block b toward
one target phase, which is common forcing and synchronizes them. R does not.

## Can the stake fail? (before running)

Maintainer's stake: with block coupling of order the micro coupling, level 2 closes (Δ₂ ≤ 0.25) where level 1 is
still open (Δ₁ > 0.5).

- **Under R the stake is close to built in, and I say so.** R₁ cannot change, so level 1 stays internally open by
  construction; the only ways the stake fails are (i) block phases of incoherent blocks slip too fast to lock
  (ψ of a 16-phasor sum jumps by ~π whenever |Y₁| passes near 0), or (ii) a 2D winding residual like 12-06's keeps
  Δ₂ above 0.25. I expect neither to stop it at K_B ≤ 32. **R passing is low information.**
- **Under M the stake can fail for a reason that matters.** The coupling's charge is R_b′. Incoherent blocks barely
  radiate, and the common force that does arrive synchronizes their units. My expectation is that M preserves the
  order (level 1 closes at or before level 2). If instead M closes level 2 while level 1 is open, the ordering is
  not even a property of physical fields, and that would be high information.
- **P is the swing case.** Full charge, but per-unit action that recruits level-1 coherence.

**What the three together can say:** whether "saturation before the next level" is a property of the inter-level
coupling's *charge* (coherence-weighted or not) or of its *action* (per unit or on the collective mode). That is a
statement about which kinds of system the card's arrow is true of. It is not a test of Synchronism's density
equation.

**A second warning about the registered measure.** Δ₁ = d₁(B1)/d₁(C) uses the complex Y₁, so it includes the
block's *phase*. Strong block coupling locks block phases to their neighbours, which can lower Δ₁ even when R₁ and
the internal arrangement are untouched (B1 does not change any Y₁, so the twin's neighbourhood is identical). So I
also register Δ₁ᵐᵒᵈ = ⟨||Y₁ᴮ¹| − |Y₁ᴬ||⟩ / ⟨||Y₁ᶜ| − |Y₁ᴬ||⟩, the modulus-only version, which measures internal
(level-1) closure alone. **Both are primary.** If they disagree I report the split and score the stake on each; I do
not pick after the fact.

## System (identical to 12-06 A2 except the block term)

- θ̇_i = ω_i + (K/4) Σ_nn sin(θ_j − θ_i) + F^{design}_i(K_B) + √(2D) ξ_i, L = 64 periodic, ω ~ N(0, 1), D = 0.1,
  dt = 0.02, Euler–Maruyama, seed 20261206 (ω and initial phases), burn-in 200, 6 snapshots 50 apart, horizons
  h ∈ {0.5, 2, 8}. Blocks b = 4 (16×16 block lattice), super-blocks B = 16. Y₂ = mean of normalized block phasors.
- Twins on identical noise: A original, B1 units permuted within each block, B2 whole blocks permuted within each
  super-block (frequencies stay on sites), C full reset. Δ₁ = d₁(B1)/d₁(C), Δ₂ = d₂(B2)/d₂(C), μ = micro relaxation.
- Grid: micro K ∈ {0, 2}; K_B ∈ {0, 0.5, 1, 2, 4, 8, 16, 32}; designs R, P, M.
- Also recorded: R₁, R₂ (mean |Y₂|), Δ₁ᵐᵒᵈ, block-phase order R_B = mean over super-blocks of |mean of normalized
  block phasors| (= ⟨|Y₂|⟩).

## Checks
- **C0 (identity):** at K_B = 0, every design reproduces the 12-06 A2 row at K = 0 (Δ₁ 0.977, Δ₂ 1.004) and K = 2
  (Δ₁ 0.643, Δ₂ 0.667) to the third decimal, since the code path and seeds are the same when F = 0.
- **C1 (R is internal-blind):** under R at K = 0, R₁ equals its K_B = 0 value to < 0.005 at every K_B.

## Predictions (primary h = 2; "closed" Δ ≤ 0.25, "open" Δ > 0.5, as in 12-06 and the topic)

- **P-R:** under R at K = 0, some K_B ≤ 32 gives Δ₂ ≤ 0.25 with Δ₁ᵐᵒᵈ > 0.5. (Confidence ~75 %.) On the letter
  (complex Δ₁ > 0.5 at the same K_B): ~50 %, for the reason above.
- **P-M:** under M at K = 0, at every K_B where Δ₂ ≤ 0.25, both Δ₁ ≤ 0.5 and Δ₁ᵐᵒᵈ ≤ 0.5, i.e. the order is kept.
  (~60 %.) R₁ rises with K_B.
- **P-P:** as P-M (~55 %).
- **P-K2:** at K = 2 (baseline Δ₁ 0.64), each design reads the same way as at K = 0.

## Reading rule, fixed now
- If P-R holds and P-M holds: the card's arrow is a property of coherence-weighted coupling. A system whose
  aggregate carries its charge whether or not it is coherent can have level 2 without level 1. Then name such
  systems.
- If P-M fails: saturation is not needed even under a physical mean field, and the card's arrow holds only for
  nearest-neighbour local coupling. That is the stake's strong form.
- If P-R fails: the block phase of an incoherent block is too noisy to carry a level, whatever the coupling. Then
  the order is enforced by level 1's noise, and the card's arrow is stronger than local coupling.
