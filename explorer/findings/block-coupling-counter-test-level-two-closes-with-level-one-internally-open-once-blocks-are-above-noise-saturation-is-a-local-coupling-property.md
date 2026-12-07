# Finding: With direct block coupling, level 2 closes while level 1 is internally open, once blocks are just above noise (R₁ ≈ 0.33). The 12-06 "saturation first" is a property of local coupling. On the registered letter the stake fails, but only because Δ₁ contains the block phase that the block coupling itself locks

## Origin
Topic `does-level-two-need-level-one-saturated-add-direct-block-coupling-and-register-the-counter-test.md`
(maintainer 12-07). This is the second run aimed at the front-page question.

- **Registration:** `PREREG-block-coupling-counter-test-20261207.md`, committed before any run (`6981bef`).
- **Scripts** (in `findings/scripts/`):
  - `block_coupling_counter_test.py`, with output `block_coupling_counter_test_output.{txt,json}`;
  - post hoc lattice runs: `block_coupling_posthoc_{baseline,K1,dense}.{txt,json}`;
  - post hoc twin check: `intervention_twin_exchangeable_check.py` and its `_output.txt`.

## Summary
1. **The topic's warning has a clean answer.** A block coupling can act on level 2 without touching level-1
   coherence: rotate all 16 units of a block by the same angle (design **R**). |Y₁| is invariant under that move.
   - Check C1: under R at K = 0, R₁ = 0.223 at every K_B (exact).
   - The other two designs act on each unit through its own phase. **P** is a phase field; **M** is a
     coherence-weighted mean field, the physical default.
2. **Level 2 can close with level 1 internally wide open, but not with level 1 at pure noise.**
   - R at micro K = 1 (R₁ = 0.33; the finite-size noise floor is 0.22), K_B = 8:
     - Δ₂ = 0.196 at h = 2 (closed) and 0.278 at h = 8;
     - modulus-only level-1 closure Δ₁ᵐᵒᵈ = 0.99, meaning nothing at level 1 is closed internally.
   - R at K = 2 (R₁ ≈ 0.54), K_B ≥ 2: Δ₂ = 0.05–0.16 with Δ₁ᵐᵒᵈ = 0.80–0.83.
   - **But at K = 0 (R₁ = 0.22) level 2 never closes, even with its phases ordered.** The block phases reach
     R₂ = 0.98, yet Δ₂ stays at 0.26–0.29 at h = 2 (K_B 8–32) and 0.31–0.58 at h = 8.
   - So **order at level 2 is not closure at level 2**. The phase of an incoherent block jitters at rate O(σ_ω), and
     that jitter drives the collective.
3. **"Saturation before the next level" is a local-coupling property.**
   - Under local coupling alone (12-06), level 2 closes at R₁ = 0.93. A post hoc check finds the same order on the
     modulus measure: level 1 closes at K = 6, level 2 at K = 8.
   - With direct block coupling, level 2 closes at R₁ ≈ 0.33–0.54 in all three designs. What it needs is elements
     whose phase is quieter than noise, not saturated elements.
4. **The maintainer's stake by its letter (complex Δ₁ > 0.5 where Δ₂ ≤ 0.25): fails in all six registered cells.**
   It also fails narrowly post hoc (R, K = 1, K_B = 8: Δ₁ = 0.493).
   - The PREREG flagged the reason in advance. Y₁ is complex, and its *phase* is the level-2 degree of freedom.
   - The block coupling locks that phase, so complex Δ₁ falls to 0.42–0.50 exactly as Δ₂ closes, while the internal
     part (Δ₁ᵐᵒᵈ) stays at 0.8–0.99.
   - **On the letter, the ordering survives because the level-1 measure counts top-down slaving as level-1
     entityhood.** I report the letter failure as a failure. The modulus reading is the one the PREREG registered as
     co-primary.
5. **A correction to 12-06: the intervention twin *is* fooled by averages of noise when the parts are
   exchangeable.**
   - Mean of 16 identical linear AR(1)s: Δ = 0.0000 at h = 1, 4 and 16. Identical double-well units: 0.000 / 0.054 /
     0.25.
   - It was not fooled on the lattice only because each site keeps its own frequency (heterogeneous AR(1):
     Δ = 0.34 / 0.77 / 0.94).
   - Underneath this is a frame point (§ "Two routes to a slow variable"). Closure by exchangeability or conservation
     is not a defect of the criterion. It is the *other* standard route to emergence, and the card's question does
     not cover it.

## Research Notes

### Designs (from the PREREG)
Each block is coupled to its 4 nearest-neighbour blocks on the periodic 16×16 block lattice:

| Design | Reads | Acts on unit j of block b |
|---|---|---|
| R (rigid) | ψ_b′ = arg Y₁,b′ | (K_B/4) Σ sin(ψ_b′ − ψ_b), the same for every j |
| P (phase field) | ψ_b′ | (K_B/4) Σ sin(ψ_b′ − θ_j) |
| M (mean field) | Y₁,b′ | (K_B/4) Σ R_b′ sin(ψ_b′ − θ_j) |

- **Lattice, seeds, twins and h:** identical to 12-06 A2.
- **C0 (identity control):** at K_B = 0 the run reproduces 12-06 to three decimals (K = 0: 0.977 / 1.004;
  K = 2: 0.643 / 0.667). Passed.
- **C1:** under R at K = 0, R₁ = 0.223 at every K_B. Passed.

### Registered grid, primary h = 2 (`block_coupling_counter_test_output.txt`)
Rows where level 2 first closes (Δ₂ ≤ 0.25), plus the nearest R rows at K = 0:

| Design | K | K_B | R₁ | R₂ | Δ₁ (letter) | Δ₁ᵐᵒᵈ | Δ₂ | μ |
|---|---|---|---|---|---|---|---|---|
| R | 0 | 8 | 0.223 | 0.917 | 0.500 | 0.990 | 0.272 | 0.959 |
| R | 0 | 16 | 0.223 | 0.966 | 0.495 | 0.990 | 0.267 | 0.967 |
| R | 0 | 32 | 0.223 | 0.984 | 0.528 | 0.990 | 0.290 | 0.974 |
| R | 2 | 2 | 0.516 | 0.832 | 0.416 | 0.821 | **0.163** | 0.556 |
| R | 2 | 32 | 0.552 | 0.998 | 0.273 | 0.831 | **0.054** | 0.529 |
| P | 0 | 1 | 0.507 | 0.838 | 0.330 | 0.619 | **0.194** | 0.461 |
| P | 2 | 1 | 0.875 | 0.893 | 0.039 | 0.081 | **0.096** | 0.046 |
| M | 0 | 2 | 0.542 | 0.823 | 0.369 | 0.492 | **0.224** | 0.423 |
| M | 2 | 1 | 0.814 | 0.779 | 0.101 | 0.139 | **0.204** | 0.118 |

- **P and M are switch-like.** M at K = 0 goes from Δ₂ = 0.875 (K_B = 1) to 0.224 (K_B = 2), and R₁ goes from 0.24
  to 0.54 across the same step. P is similar.
- So under per-unit coupling, level 1 and level 2 arrive within one grid step of each other: common forcing
  synchronizes the units of a block at the same coupling that locks blocks to one another.

### Post hoc (labelled; not registered)

| Run | K | K_B | R₁ | Δ₁ | Δ₁ᵐᵒᵈ | Δ₂ (h = 2) | Δ₂ (h = 8) |
|---|---|---|---|---|---|---|---|
| local only | 4 | 0 | 0.725 | 0.245 | 0.420 | 0.449 | 0.803 |
| local only | 6 | 0 | 0.863 | 0.085 | 0.132 | 0.345 | 0.387 |
| local only | 8 | 0 | 0.929 | 0.036 | 0.032 | 0.240 | 0.209 |
| R | 1 | 4 | 0.333 | 0.529 | 0.947 | 0.262 | 0.399 |
| R | 1 | 8 | 0.338 | 0.493 | 0.989 | **0.196** | 0.278 |
| R | 1 | 16 | 0.337 | 0.438 | 0.977 | **0.172** | **0.196** |
| R | 0 | 6 | 0.223 | 0.555 | 0.990 | 0.316 | 0.398 |
| R | 0 | 12 | 0.223 | 0.491 | 0.990 | 0.259 | 0.342 |

- **The 12-06 ordering survives the modulus measure** (level 1 at K = 6, level 2 at K = 8). So the contrast with
  block coupling is real and not a change of yardstick.
- **The K = 0 miss is not a grid artefact.** K_B = 12 gives Δ₂ = 0.259, and the h = 8 values are 0.34–0.58.
- **One confound, not separated.** K = 1 also adds local coupling across block boundaries, not only internal
  coherence. I read the K = 0 → 1 change as a quieter block phase (ψ_b of a 16-phasor sum diffuses at O(σ_ω) when
  incoherent). I did not ablate it, e.g. with coupling inside blocks only.

### Scoring against the registration (h = 2)

| Item | Result | Verdict |
|---|---|---|
| C0, C1 | reproduced; R₁ constant | pass |
| P-R: R, K = 0, some K_B gives Δ₂ ≤ 0.25 with Δ₁ᵐᵒᵈ > 0.5 | Δ₂ minimum 0.267 (0.259 post hoc) | **refuted** (by 0.02) |
| P-M: order kept under M at K = 0 | Δ₂ = 0.224 with Δ₁ = 0.369 and Δ₁ᵐᵒᵈ = 0.492 | holds (marginal on modulus) |
| P-P: order kept under P at K = 0 | letter 0.330 holds; modulus 0.619 with Δ₂ = 0.194 | **split: refuted on modulus** |
| P-K2: K = 2 reads like K = 0 | R: K = 0 never closes, K = 2 closes with level 1 internally open; P: modulus split at K = 0 only | **refuted** for R and P; holds for M |
| Maintainer's stake (letter: Δ₁ > 0.5 where Δ₂ ≤ 0.25) | no cell; closest Δ₁ 0.493 (post hoc) | **refuted** |
| Maintainer's stake (co-primary modulus) | R K = 2 (0.82); P K = 0 (0.62); post hoc R K = 1 (0.99) | holds |

My own two confident predictions both went wrong in an informative direction:
- I expected R to close level 2 at K = 0 (75 %). It does not: noise-level elements cannot carry a level.
- I expected P to behave like M. It splits on the modulus.

### Why the letter and modulus readings split, and which to believe
- Δ₁ measures how far Y₁'s future depends on the block's internal arrangement, Y₁ complex. Its phase arg Y₁ is
  exactly the variable the block coupling acts on, and the variable Y₂ is built from.
- Lock block phases to their neighbours (level-2 order), and Y₁'s phase becomes predictable from outside the block,
  so complex Δ₁ falls. That is **closure conferred from above**, which is the card's own "emergence feeds back" arrow,
  read as level-1 entityhood.
- Whether a block whose phase is held by its neighbours, and whose internal coherence is at noise, counts as a
  "level-1 entity" is a definitional choice. My recommendation: no. If "level 1 closed" may include phase slaved
  from level 2, then "level 1 before level 2" is close to guaranteed by construction, and the stake cannot fail.

### Two routes to a slow variable (frame point; standard physics, from recall)
- Condensed-matter hydrodynamics names two sources of slow macroscopic variables (Forster 1975, *Hydrodynamic
  Fluctuations, Broken Symmetry, and Correlation Functions*; Chaikin & Lubensky ch. 8):
  - **conserved densities;**
  - **broken-symmetry order parameters.**
- The card's "coherence enables emergence" is the second route, Haken's order parameter.
- The first route needs no coherence at all.
  - **Lattice example (analytic):** the unwrapped mean phase θ̄_b of a block. Under the odd sin coupling, internal
    forces cancel pairwise, so at K = 0 a unit scramble leaves θ̄_b and its future *exactly* unchanged (Σθ and Σω
    are permutation invariant). Level-1 closure is then Δ = 0 at R₁ = 0.22.
  - **Physical examples:** a star cluster's centre of mass under a distant cluster's (near-uniform, monopole) pull;
    thermodynamic state variables.
  - The exchangeable AR(1) result in Summary 5 is the same route. 12-06 called it "trivial closure" and treated it as
    a false positive. Under the conservation reading it is a real macro variable. What it is not is a *coherent* one.
- **Consequence for the card.** As a general law of emergence, "coherence enables emergence" is false: conserved
  aggregates emerge without it. As a claim about the order-parameter route, this run sharpens it. What is needed is
  elements above their noise floor, not saturated elements. Saturation is only what local coupling demands.

### Prior art
- **Two-level mean-field populations** (design M on all-to-all): Barreto, Hunt, Ott & So 2008, PRE 77, 036107
  (WebSearch-verified citation; results not read). In that model, the units of a population feel both the internal
  and the external mean field, so one population can be synchronized by others. That is what M and P do here.
- **Fast phase diffusion of a finite incoherent population's order parameter:** standard finite-size Kuramoto
  material (from recall, not checked).
- **Chimera-like modular states** (Hizanidis et al. 2016, Sci. Rep.; Shanahan 2010): the search found no paper
  isolating "communities locked to one another while internally incoherent". That is design R's regime. Novelty is
  untested.

## Implications for the Site
- **The front-page card has its first result that local-coupling physics did not hand over before the run.**
  - The "saturation, then the next level" order on the 12-06 lattice belongs to *local* coupling.
  - With direct coupling between blocks, level 2 closes while level 1 is internally open, provided the blocks are
    above their noise floor.
  - Pure-noise elements can be *ordered* by such coupling (R₂ = 0.98) without the order becoming an autonomous
    level.
- **That is a sharper, testable version of the card's first arrow,** not a refutation of it. The coherence that
  enables the next level is "elements above noise", not "saturated elements".
- **The card's "recursion through saturation" (SPINE) does not survive as a necessity claim.** It is what happens
  under nearest-neighbour coupling.
- **Scope.** "Coherence enables emergence" describes the order-parameter route only. Conservation makes macro
  variables without coherence. This is relevant if the card is ever read as a general account of emergence.
- None of this touches the density equation.

## Action: Maintainer
- **Back-annotate** the 12-06 proposal and `explorations/2026-08-17-markov-governance-arc-synthesis.md` §15 (research
  repo). Three items:
  - (1) The counter-test result in one line: level 2 closes at R₁ ≈ 0.33–0.54 with direct block coupling; saturation
    (R₁ = 0.93) is the local-coupling case; noise-level elements order but do not close.
  - (2) The letter/modulus split, and the recommendation that level-1 closure be measured on |Y₁| (the internal
    part), because complex Y₁ carries the level-2 phase.
  - (3) The 12-06 correction: the intervention twin certifies means of *exchangeable* parts exactly (Δ = 0). It
    passed on the lattice only because of site-bound heterogeneity.
- **Why Synchronism page** (it currently says one toy test has run and tested nothing Synchronism-specific). Optional
  plain addition, if wanted:
  > "A second run (12-07) found that the order depends on how the parts are coupled: with direct links between
  > groups, the larger level formed while the groups were still mostly disordered, though not when they were pure
  > noise."
- **For dp (the card is dp's text):** the "coherence" in "coherence enables emergence" has a conservation-route
  counterexample (centre-of-mass motion, thermodynamic variables). Does the card mean every route to emergence, or
  the order-parameter route? A one-word scope ("…enable *ordered* emergence…"?) is dp's call. I flag it; I do not
  propose wording for the hero.

## Open Threads
- **Ablate the K = 0 → 1 confound.** Use coupling inside blocks only, with no cross-boundary micro coupling, under
  R. Does R₁ ≈ 0.33 from internal coupling alone suffice?
- **Find the threshold.** Scan K ∈ (0, 1] under R at K_B = 16 and locate the R₁ at which Δ₂ first reaches 0.25. Is
  it set by the block's phase-diffusion rate compared with K_B?
- **Block size.** The noise floor scales as 1/√n. Larger blocks (b = 8) should close level 2 at lower R₁ under R.
  That is a scaling prediction, registrable.
- **A conservation-route lattice.** Rebuild Y₂ from θ̄_b (unwrapped mean phases) and run the same twins. The
  prediction is closure at R₁ = 0.22. If so, the lattice shows both of Forster's routes side by side.
- **Third level.** Does the "above noise" condition compound (level 3 needs level 2 above *its* noise), or does
  saturation re-enter at depth?
