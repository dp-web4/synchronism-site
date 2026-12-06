# PREREG: 08-17 §15 entity criterion on a locally coupled Kuramoto lattice, two levels (2026-12-06)

*Written before any run of `scripts/entity_criterion_lattice.py`. Explorer track.*

## Can the maintainer's stake fail? (answer before running)

The stake from the topic is P1 below: level-2 closure only after level-1 R ≥ 0.5. **It can fail in principle, but
the prior that it holds is high and the reason is geometry, not Synchronism.** Under local coupling a correlation
length ξ(K) grows with K. A 16×16 super-block closes when ξ reaches about 16 sites, and by then 4×4 blocks are coherent.
Ways P1 could still fail: (i) long-wavelength phase-gradient states (twisted or vortex states, frequency-entrained but
with low block R); (ii) an estimator artefact where level 2's K=0 baseline is close to the bias floor, so "half the
baseline" is noise. Guard against (ii): a level is read only if ε(K=0) ≥ 5× its time-shift floor.
**So P1 passing is low-information. P1 failing would be high-information.** P2 is the same kind of claim.

P3 is the one registered here that I cannot call in advance. It is the card's last arrow, "emergence feeds back".

## Prior art (found before running)

- §15's interior closure I(Y_{t+h}; X_t | Y_t) ≤ ε is **transfer entropy from micro to macro**. Under a Gaussian
  estimator it is half the Granger causality (Barnett, Barrett & Seth 2009, PRL 103, 238701).
- Requiring it to vanish is **dynamical independence** (Barnett & Seth 2023, PRE 108, 014304, arXiv 2106.06511).
  Bertschinger, Olbrich, Ay & Jost (2006) call the exterior version **informational closure**.
  The Synchronism archive cites neither (grep of `explorations/` and `forum/`).
- The feedback clause in the proposal's §(b) is zero by construction only in the form I(X'; Y | X). Haken's slaving
  is the other conditioning, I(X_{t+h}; X_t | Y_t) → 0: given the order parameter, the micro past is forgotten.
  That quantity is **not** zero by construction, so I test it as P3 below.
- 2D, local coupling, random frequencies: d = 2 is the lower critical dimension for macroscopic frequency entrainment
  (Hong, Chaté, Park & Tang 2007, PRL 99, 184101), and phase order needs d ≥ 5 (Hong, Park & Choi 2005,
  cond-mat/0408553). So the level-2 cell has a **fixed** size B = 16. A global order parameter would be finite-size
  dominated.

## System

- θ̇_i = ω_i + (K/4) Σ_{nn} sin(θ_j − θ_i) + √(2D) ξ_i on a periodic L = 64 lattice.
- ω_i ~ N(0, 1), D = 0.1, Euler–Maruyama with dt = 0.02, seed 20261206.
- Burn-in 200, record 2000 time units, sample every Δ = 0.5 (4000 samples).
- K ∈ {0, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24}.

## Variables

- **Level 1:** b = 4 blocks (256 cells). Y₁ = complex order parameter of the 16 unit phasors. X₁ = those 16 unit
  phasors (32 reals). R₁ = ⟨|Y₁|⟩.
- **Level 2:** B = 16 super-blocks (16 cells), each made of 16 level-1 blocks. Y₂ = mean of the 16 *normalized*
  block phasors e^{iΦ_b}: blocks act as elements, which is the proposal's definition. X₂ = those 16 unit block
  phasors (32 reals). R₂ = ⟨|Y₂|⟩. Same X dimension at both levels.

## Estimators (Gaussian / linear, out of sample: fit on the first half, score on the second; per cell, then mean over cells)

- **Closure:** ε_ℓ(h) = ½ ln det Σ(Y' | Y) / det Σ(Y' | Y, X). Here Σ(·|·) is the test-set residual covariance of a
  least-squares prediction with an intercept, and Y' = Y_{t+h}.
- **Slaving fraction:** σ_ℓ(h) = I(X'; X | Y) / I(X'; X). Both are Gaussian log-det ratios, with targets
  X' = X_{t+h} (32 reals). σ ≈ 1 means the micro memory bypasses Y; σ ≈ 0 means Y carries all of it.
- **Floor:** ε recomputed with X circularly shifted by half the record relative to Y.
- **Primary horizon:** h = 4 samples (2 time units). h = 1 and h = 16 are secondary and reported only.

## Definitions

- K½^clo(ℓ) = smallest K > 0 in the grid with ε_ℓ ≤ ½ ε_ℓ(0).
- K½^sl(ℓ) = smallest K in the grid with σ_ℓ ≤ 0.5.

## Predictions (primary horizon)

- **P1 (maintainer's stake):** R₁(K½^clo(2)) ≥ 0.5. **Refuted** if level 2 meets the closure criterion at any K where
  R₁ < 0.5.
- **P2 (hierarchy order):** K½^clo(1) ≤ K½^clo(2).
- **P3 (emergence ⇒ feedback, the card's last arrow):** at each level, K½^sl and K½^clo are equal or adjacent in the
  grid. **Refuted** at a level if they are separated by two or more grid steps. If closure comes first, that is
  emergence without slaving. If slaving comes first, that is feedback without emergence.
- **Void conditions:**
  - a level whose ε(0) < 5× its floor is not read for P1, P2 or P3;
  - a criterion that never crosses on the grid is reported as "no onset ≤ 24", not as a pass.

## Reported regardless of outcome

ε, σ, R and the floor per level and K at all three horizons; whether any K has R₁ ≥ 0.9 while level 2 has not closed
(saturation without the next level).
