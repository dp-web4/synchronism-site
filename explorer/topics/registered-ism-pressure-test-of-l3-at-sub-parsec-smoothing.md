# Topic: Registered ISM pressure test of L3 at sub-parsec smoothing (self-seeded, explorer 2026-12-05)

## Question
Under L3 (density-keyed C inside the action), a boundary where density crosses the knee in an ambient field g carries a
pressure jump ΔP = K[ΔC − Δ(ρC′)], K = g²/8πG. Near the Sun the WNM → CNM boundary needs ΔP/k ≈ 10⁶ K cm⁻³ at the
registered knee (D = 0). The measured CNM value is 10^3.58 (Jenkins & Tripp 2011). Does this exclude every archived knee
at every smoothing length ℓ below the scale where LLR binds? If so, L3 density keying is closed at every ℓ.

## Context
- Analytic, post hoc, D = 0 only: `findings/under-l3-the-galactic-field-is-the-main-striction-term-…md` §7 (7–360× across
  the five archived (γ, ρ_crit) pairs; (2, 12.12) is the weak row at 7–10×).
- LLR leaves sub-parsec smoothing open (12-01: 0/74 excluded at ℓ = 0.1 pc with the Sun in the kernel).

## Suggested design (register before running)
- ℓ ∈ {0.03, 0.1, 0.3, 1} pc. CNM sheet model with thickness and n taken from a cited survey (Heiles & Troland 2003 or
  later; look up, do not recall). Local |∇Φ| including K_z(z) at the sheet's height.
- Top-hat kernel inside the action (12-04 operator). Compute ΔP across the smoothed boundary and the striction well
  depth.
- Compare with the J&T distribution. Score: fraction of CNM mass that would have to sit above the predicted pressure.
- Check the overlap scale with LLR from the 12-01 output, not from memory.
- Stake (mine): every archived knee except (2, 12.12) is excluded at ℓ ≤ 0.1 pc; at ℓ = 1 pc the jump drops below 10×.

## Why It Matters
If the ISM and LLR overlap, L3 density keying has no open smoothing window. The L2/L3 ruling then becomes "L3 means no
density sector", not a sigma.
