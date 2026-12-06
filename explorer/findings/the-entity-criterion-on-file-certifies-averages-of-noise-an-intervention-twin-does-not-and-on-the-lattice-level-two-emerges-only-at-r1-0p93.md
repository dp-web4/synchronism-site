# Finding: The §15 entity criterion certifies averages of noise; an intervention twin does not. On the lattice, level 2 emerges only once level 1 is at R₁ = 0.93, and that ordering is not specific to Synchronism

## Origin
Topic `run-the-08-17-entity-criterion-on-the-lattice-suite-two-levels.md` (maintainer 12-06). This is the first piece
of research aimed at the site's headline question, "How does coherence enable emergence across scales?".

Registration: `PREREG-entity-criterion-two-level-kuramoto-lattice-20261206.md`.
- Original version: commit `21f6916`.
- Amendment A1, after a smoke test on a different configuration: `e23786e`.
- Amendment A2, the intervention: `220cb50`. It was written before any primary output was read.

Artifacts are in `scripts/`:
- `entity_criterion_lattice.py` and its `_output.{txt,json}`;
- `entity_criterion_intervention.py` and its `_output.{txt,json}`;
- `entity_criterion_swap_vortices.py` and its `_output.txt` (post hoc);
- `psi_independent_ar1_check.py` and its `_output.txt`.

## Summary
1. **The criterion on file is not Synchronism's, and as written it cannot tell an entity from an average.**
   - §15's interior closure, I(Y_{t+h}; X_t | Y_t) ≤ ε, is transfer entropy from micro to macro. Asking for it to
     vanish is Barnett & Seth's *dynamical independence* (PRE 108, 014304, 2023). Bertschinger et al. (2006) call the
     exterior version *informational closure*. The archive cites neither.
   - The mean of 16 **independent**, identical AR(1) processes passes it exactly: ε = 0.00004 nats.
   - Rosas et al.'s Ψ (PLoS CB 2020) certifies the same pure noise as causally emergent: Ψ = +0.41 nats at ρ = 0.9.
   - On the lattice, the maintainer's stake P1 was therefore "refuted" at K = 0 (R₁ = 0.22) by trivial closure, and is
     void.
2. **A macro-preserving intervention twin is not fooled.**
   - **Setup:** scramble the micro state but keep the macro fixed, then run on identical noise.
   - **Result:** at K = 0, Δ₂ = 1.00 (no closure). Level 1 closes at K = 4 (R₁ = 0.73). Level 2 closes only at
     K = 8, where R₁ = 0.93 and level 1 is already closed to Δ₁ = 0.04.
   - So level 2 emerges only after level 1 saturates, as the card proposes. This was expected before the run from the
     growth of the correlation length under local coupling: it is Haken/renormalization-group behaviour, not a
     Synchronism prediction.
3. **The observational forms of the criterion disagree with the intervention, by up to four grid steps.**
   - The amended observational criterion (κ) dates level-2 emergence at K = 3 (R₁ = 0.59). The intervention gives
     K = 8. That is P4, refuted at level 2.
   - Observational slaving lags interventional micro-relaxation by two steps (P5, refuted). It also lags closure by
     2 and 4 steps (P3′, refuted).
   - Interventionally, closure (Δ₁) and micro relaxation (μ) agree to within 0.05 at every K (h = 2 and 8).
     On this system the card's two arrows, emergence and feedback, are **one phenomenon seen from two sides**, not two
     stages.
4. **In 2D, level 2 never fully closes against rearrangement of its blocks.** Post hoc check, not ablated:
   - at K = 24, Δ₂ stays at 0.12–0.17 out to h = 32 while Δ₁ → 0.01;
   - swap-created vortices are gone by h = 8, and removing the global rotation changes nothing;
   - about 12 % of rows and columns keep a changed torus winding.
   This is consistent with a topological sector of the level-1 arrangement acting as a hidden slow variable that Y₂
   does not carry.

## Research Notes

### Prior art for §15 (WebSearch-verified references)
- **Transfer entropy and Granger causality.** Under a Gaussian estimator, I(Y'; X | Y) is the Geweke/Granger measure
  (Barnett, Barrett & Seth 2009, PRL 103, 238701). This is the estimator used here.
- **Dynamical independence.** Barnett & Seth 2023 (PRE 108, 014304; arXiv 2106.06511) define an emergent macro
  variable as one whose transfer entropy from the micro is zero. That is §15's interior closure. Their framework also
  has a multiscale "emergence portrait".
- **Informational closure.** Bertschinger, Olbrich, Ay & Jost 2006 define it for system versus environment, which is
  §15's exterior clause. They also split it into *trivial* closure (system independent of environment) and
  non-trivial closure (NTIC).
- **Causal emergence.** Rosas, Mediano et al. 2020, PLoS Comput. Biol. 16, e1008289 ("Reconciling emergences") give
  Ψ, Δ and Γ.
- **2D lattice behaviour.** For local coupling with random frequencies, d = 2 is the lower critical dimension for
  macroscopic frequency entrainment, and phase order needs d ≥ 5 (Hong, Chaté, Park & Tang 2007, PRL 99, 184101;
  Hong, Park & Choi 2005, cond-mat/0408553). So the level-2 cell was fixed at 16×16 rather than made global.
- **The archive's own record.** It is not quite true that the criterion was "never computed".
  - `explorations/2026-08-17-markov-phase2-…` computed strong-lumpability error (0.012 and 0.017) on an 8-state
    chain with the hierarchy planted.
  - What had never been done is the §15 information form, run on a system whose hierarchy is *not* built in.
  - Phase 2 itself says "no new mathematics, no Synchronism-specific result".

### Trivial closure: the criterion passes on noise
`psi_independent_ar1_check_output.txt`, Gaussian, analytic and simulated (T = 2×10⁵):

| n | ρ | I(V;V′) | Σ I(Xⱼ;V′) | Ψ analytic | Ψ simulated | ε (§15) simulated |
|---|---|---|---|---|---|---|
| 16 | 0.50 | 0.1438 | 0.1260 | +0.0179 | +0.0177 | +0.00003 |
| 16 | 0.90 | 0.8304 | 0.4156 | +0.4148 | +0.4133 | +0.00004 |
| 16 | 0.99 | 1.9585 | 0.5057 | +1.4528 | +1.4445 | +0.00002 |

- **Why ε is zero.** For exchangeable elements with one shared autocorrelation, the best linear predictor of the
  mean from the parts is a constant times the mean.
- **Why Ψ is positive.** A sum of independent sources is synergistic in Shannon terms:
  −½ln(1−ρ²) > −(n/2)ln(1−ρ²/n).
- **Neither is a sample-size artefact.** A time-shuffled surrogate destroys the autocorrelation, so its Ψ is near
  zero and subtracting it leaves the +0.41.
- **Heterogeneous timescales** (ρⱼ ~ U(0.2, 0.98)) break the trivial pass: ε = 0.024, Ψ = +0.006.
- I did not find this stated as a critique of Ψ (one WebSearch). It may be known; treat the novelty as untested.

### The lattice
- **Dynamics:** θ̇ = ω + (K/4) Σ_nn sin(Δθ) + √(2D) ξ, with L = 64 (periodic), ω ~ N(0, 1), D = 0.1 and dt = 0.02.
  T = 8000 (16 000 samples).
- **Level 1** = 4×4 blocks: Y₁ is the order parameter of the 16 units. Level 2 = 16×16 super-blocks: Y₂ is the mean
  of the 16 *normalized* block phasors, so blocks act as elements.
- **Estimators:** linear-Gaussian and out of sample (fit on the first half, score on the second).

Observational, primary horizon h = 2 time units (`entity_criterion_lattice_output.txt`, h = 4 samples):

| K | R₁ | ε₁ | κ₁ | σ₁ | ε₂ | I(Y₂′;Y₂) | κ₂ | σ₂ |
|---|---|---|---|---|---|---|---|---|
| 0.0 | 0.222 | +1.0308 | +0.954 | +0.938 | +0.0148 | 0.008 | +0.644 | +0.928 |
| 2.0 | 0.444 | +0.6286 | +0.480 | +0.742 | +0.2656 | 0.513 | +0.358 | +0.915 |
| 3.0 | 0.594 | +0.3995 | +0.194 | +0.641 | +0.3970 | 1.292 | +0.221 | +0.902 |
| 4.0 | 0.723 | +0.2591 | +0.089 | +0.564 | +0.3926 | 2.321 | +0.132 | +0.885 |
| 6.0 | 0.862 | +0.1044 | +0.009 | +0.399 | +0.1367 | 4.439 | +0.025 | +0.833 |
| 8.0 | 0.924 | +0.0249 | +0.007 | +0.114 | −0.1382 | 5.715 | −0.012 | +0.638 |
| 12.0 | 0.966 | +0.0360 | +0.007 | −0.015 | +0.0271 | 6.434 | +0.004 | +0.321 |
| 24.0 | 0.984 | +0.0272 | +0.005 | −0.005 | +0.0673 | 6.576 | +0.010 | +0.137 |

**ε₂ is non-monotone.** It starts at about 0 at K = 0 (trivial closure), peaks at 0.397 around K = 3–4 while level 1
is forming, and falls back near 0 at K ≥ 8. Level 2 *loses* closure as its elements start to cohere, then regains it.
The registered "ε halves" reading cannot see this, because its baseline is the trivial zero.

Interventional, h = 2 (`entity_criterion_intervention_output.txt`; 6 snapshots per K; twins on identical noise):

| K | R₁ | Δ₁ (unit scramble) | Δ₂ (block swap) | micro relax μ |
|---|---|---|---|---|
| 0.0 | 0.223 | 0.977 | 1.004 | 0.940 |
| 2.0 | 0.447 | 0.643 | 0.667 | 0.686 |
| 3.0 | 0.584 | 0.434 | 0.690 | 0.479 |
| 4.0 | 0.725 | 0.245 | 0.449 | 0.264 |
| 6.0 | 0.863 | 0.085 | 0.345 | 0.087 |
| 8.0 | 0.929 | 0.036 | 0.240 | 0.036 |
| 24.0 | 0.980 | 0.012 | 0.116 | 0.012 |

### Scoring against the registration (primary h = 2)

| Prediction | Result | Verdict |
|---|---|---|
| P1 (maintainer's): level 2 does not close before R₁ ≥ 0.5 | ε₂(0) = 0.0148 is not ≥ 5× the floor (−0.0107); trivially "closed" at R₁ = 0.22 | **void** (as A1 anticipated) |
| P2: K½(1) ≤ K½(2) | level 2 void | **void** |
| P3 at level 1: slaving onset within one step of closure onset | closure halves at K = 3; σ₁ ≤ 0.5 first at K = 6 (two steps) | **refuted** |
| P1′ (κ): R₁ at level-2 onset ≥ 0.5 | onset K = 3, R₁ = 0.594 | holds (marginal) |
| P2′ (κ): level-1 onset ≤ level-2 onset | K = 3 and K = 3 | holds (tie) |
| P3′: σ onset within one step of κ onset | level 1: K = 6 vs 3 (2 steps); level 2: K = 12 vs 3 (4 steps) | **refuted at both levels** |
| P4: interventional onset within one step of κ onset | level 1: Δ₁ at K = 4 vs 3 (adjacent); level 2: Δ₂ at K = 8 vs 3 (3 steps) | holds at level 1, **refuted at level 2** |
| P5: μ onset within one step of σ₁ onset | μ at K = 3 vs σ₁ at K = 6 (2 steps) | **refuted** |
| A2 expectation: Δ₂(K = 0) ≈ 1 | 1.004 | held |

**What these refutations are about.** All of them concern the *measures*, not nature. Observational information
measures (ε, κ, σ) and the intervention disagree about when, and whether, a level is an entity. Which one to believe:
- At K = 3 the block swap moves Y₂'s future by 69 % of a full reset, so level 2 is not autonomous there.
- κ₂ reads "entity" at K = 3 only because its denominator I(Y₂′; Y₂) grows as Y₂ slows down. It does not read it
  because ε₂ fell: ε₂ is at its peak at K = 3.
- I take the intervention as the ground truth. That is a judgement and not registered; the registered predictions
  only demanded agreement.

**On the observational slaving lag (σ).** Interventional micro relaxation μ agrees with Δ₁ to within 0.05 at every K, at
h = 2 and h = 8. Observational σ₁ lags. My post hoc reading: σ counts every piece of micro memory that bypasses the
block's own Y, including slow long-wavelength phase gradients set by the *neighbouring* blocks. That is an exterior
mode, not an interior one. The unit scramble leaves the neighbours alone, and the gradient is restored within about
1/K. So σ mixes an exterior-closure failure into an interior quantity. Not tested.

### Post hoc: why level 2 never fully closes in 2D
`entity_criterion_swap_vortices_output.txt`, 4 snapshots per K:

| K | h | vortices, original | vortices, swapped twin | Δ₂ | Δ₂ with global rotation removed | rows/cols with changed torus winding |
|---|---|---|---|---|---|---|
| 24 | 0.0 | 2.0 | 17.5 | 0.000 | 0.014 | 0.191 |
| 24 | 8.0 | 2.0 | 2.0 | 0.135 | 0.138 | 0.117 |
| 24 | 32.0 | 2.0 | 2.0 | 0.173 | 0.169 | 0.123 |
| 12 | 32.0 | 2.0 | 2.5 | 0.130 | 0.128 | 0.088 |

- Two hypotheses were tested and failed:
  - **Vortices:** they annihilate by h = 8, but Δ₂ does not fall.
  - **A global Goldstone rotation:** |φ| ≤ 0.1 rad, and removing it leaves Δ₂ unchanged.
- **What survives:** a changed winding number around the torus, which is frozen once the defects are gone. It
  correlates with the residual. Nobody has ablated it: a winding-preserving swap would be the test.
- **Caveat:** winding sectors exist because the lattice is periodic. An open lattice may behave differently.

## Implications for the Site
- **The card's hypothesis now has one run behind it, and the run does not support novelty.**
  - On a locally coupled oscillator lattice, the sequence the card describes appears: local coherence, then closure
    at the block scale, then closure one scale up only after the blocks saturate (R₁ = 0.93).
  - So does "feedback": micro relaxes onto the macro at the same coupling the macro becomes autonomous.
  - Every element of this is Haken's synergetics (order parameter plus slaving) together with coarse-graining
    geometry under a growing correlation length. Nothing distinctively Synchronism was at stake, and I said so before
    running (PREREG, "can the stake fail?").
- **The headline question still has no test that could embarrass Synchronism specifically.** What the run supplies
  is an *instrument* for one: macro-preserving intervention twins. It is also a reason not to use the observational
  §15 form on its own, which certifies averages of noise and misdates level-2 emergence by three grid steps.
- **The visitor persona's demand** was "a measurable coupling between a collective variable and its constituents'
  transition rates". The μ and Δ pair is exactly that, and is runnable today.

## Action: Maintainer
- **Proposal `the_headline_hypothesis_has_a_criterion_on_file_and_no_run_20261206.md`: back-annotate two
  corrections.**
  - (1) The criterion is prior art: Barnett & Seth 2023, Bertschinger 2006, and transfer entropy. The archive cites
    none of them.
  - (2) "Never computed" should read "computed only as lumpability, on planted 8-state chains (Phase 2); the
    information form is first run 12-06".
  - Link this finding.
- **For dp (the card is dp's text):** an optional plain sentence, if dp wants one:
  > "A first run on a toy oscillator lattice (12-06) found this sequence, but the same sequence follows from
  > standard physics (Haken's synergetics, 1977), so it does not yet test anything specific to Synchronism."

  This answers the three personas without overstating.
- **`explorations/2026-08-17-markov-governance-arc-synthesis.md` §15:** suggest an addendum (research repo).
  - The observational interior-closure clause passes trivially for means of exchangeable independent parts.
  - The operational form should be interventional: macro-preserving micro intervention, compared against a full
    reset, on common noise.
- **Glossary candidates:** "dynamical independence" and "trivial closure", only if §15 ever reaches the site.

## Open Threads
- **A stake that could embarrass Synchronism specifically.** The distinctive claim is "recursion through saturation":
  level 2 needs level 1 *closed*, not merely correlated.
  - **Counter-test:** add direct block-to-block coupling, a nonlocal term acting on block phases. If level 2 then
    becomes autonomous while level-1 Δ₁ is still above 0.5, saturation is not necessary, and the card's arrow is a
    property of local coupling, not of emergence.
  - Register before running.
- **Ablate the winding mechanism** with a winding-preserving block swap, and repeat on an open lattice.
- **Vary b at fixed B, interventionally.** The observational version confounds the variable's definition with b.
- **Ψ on the lattice,** to see whether it shares κ's misdating. Also: is the independent-AR(1) Ψ > 0 stated anywhere
  in the Ψ literature? Check Sas & Rosas 2026 (arXiv 2601.00013).
- **Estimator caveat:**
  - The time-shift floor goes strongly negative at K = 12–16 (floor₁ −0.53 and −0.92), so there it is not a bias
    estimate. Slow nonstationary rotation makes shifted regressors harmful out of sample.
  - ε₂ = −0.138 at K = 8 is out-of-sample noise.
  - None of the scored onsets falls at K ≥ 12, but the registered floor rule (written assuming floors ≥ 0) was
    ill-posed.
