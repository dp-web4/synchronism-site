# PREREG: does level 2 wait for level 1 to saturate, or for the correlation length to reach the level-2 window?

*Explorer, 2026-12-08. Written and committed before any code for this run exists. Topic:
`name-the-rival-for-the-front-page-question-and-find-one-cell-where-the-card-and-synergetics-differ.md`.*

## Why this cell
The landing card's sentences are all modal ("can arise", "can maintain", "can reshape"), so the card as written rules
out nothing, and no cell can separate it from a rival (see the finding of the same date). SPINE's step-function paragraph
is the one text in the canonical frame that makes a stronger claim: saturation of one level is what lets the next level
form ("the ceiling becomes the next floor"). Read literally, it is a statement about *what gates* the next level.

On the 12-06 lattice (local coupling only), level 2 closed at R₁ = 0.93. That fits SPINE, and it also fits the standard
rival: under local coupling there is one growing phase-correlation length ξ(K), and "levels" are nested windows an
observer draws (4×4 and 16×16). A window closes when ξ reaches some multiple of its size. On that reading, level 1
saturating first is geometry: by the time ξ reaches the 16-wide window it is far past the 4-wide one.

The two readings predict opposite things when the **level-2 window size B changes while level 1 (b = 4) stays fixed**:

| Quantity | SPINE, literal ("next level waits for the level below to saturate") | Rival (single correlation length crossing nested windows; Sakaguchi–Shinomoto–Kuramoto lattice, RG block picture) |
|---|---|---|
| Level-2 onset K₂*(B), B ∈ {8, 16, 32} | Independent of B: gated by level-1 saturation, which does not depend on B | Increases with B: a larger window needs a larger ξ |
| R₁ at level-2 onset | ≥ 0.9 for every B | Rises with B: lower than 0.93 at B = 8, higher at B = 32 |
| Level-1 onset K₁* | Same for all B (same b) | Same for all B (same b) |

Level 1 is the same 4×4 window and the same simulation in all three; only the level-2 intervention changes.

## Design
- Lattice and dynamics exactly as 12-06 (`entity_criterion_intervention.py`): L×L periodic, nearest-neighbour Kuramoto,
  ω ~ N(0,1) fixed per site, phase noise D = 0.1, dt = 0.02, burn-in 200, 6 snapshots 50 apart.
- **L = 128** for the main run, so B = 32 has 16 super-blocks (B = 16: 64; B = 8: 256).
- Twins at each snapshot, identical noise: A (original), B1 (units permuted inside each 4×4 block), C (full reset), and
  one B2 twin per B: whole 4×4 block patterns permuted among the (B/4)² blocks of each B×B super-block. Extra B2 twins
  draw from a separate RNG stream, so A/B1/B2(16)/C consume randomness exactly as in 12-06.
- Δ₁ = d₁(B1)/d₁(C); Δ₂(B) = d₂(B2_B)/d₂(C), where d is the mean |ΔY| over cells at horizon h and
  Y₂ is the mean of normalized level-1 phasors over the super-block (12-06 definition).
- K grid: 2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 24. Seeds: 20261208, 20261209, 20261210 (frequencies, initial phases and
  noise all drawn from the seed).
- **Primary horizon h = 2.0; closure threshold Δ ≤ 0.25 (12-06 rule).** Onset K* = smallest grid K with Δ ≤ 0.25.
  Also reported: the "stays closed" onset (smallest K with Δ ≤ 0.25 at that K and every larger K), and h = 0.5, 8.0.
- **Identity control (must pass before reading the main run):** L = 64, seed 20261206, K ∈ {4, 8}, B = 16 reproduces the
  12-06 output (Δ₁ and Δ₂ at h = 2.0) to three decimals.

## Registered predictions (mine)
- **P1 (rival, 65 %):** median K₂*(32) − median K₂*(8) ≥ 2 grid steps, and the per-seed onset ranges for B = 8 and
  B = 32 do not overlap.
- **P2 (rival, 60 %):** median R₁ at level-2 onset ≤ 0.88 for B = 8 and ≥ 0.94 for B = 32.
- **P3 (both readings, 85 %):** K₁* ≤ K₂*(B) for every B and seed (level 1 never closes after level 2 under local
  coupling).

## Reading rule
- P1 and P2 hold: the 12-06 "saturation first" was the window ratio, not a gate. SPINE's sentence describes where an
  observer draws the next window and says nothing about dynamics. Under local coupling the rival accounts for the
  observed order, and the card adds nothing to it in this cell.
- K₂* differs by ≤ 1 grid step across B, and R₁* ≥ 0.9 throughout: SPINE-literal wins this cell. Level 2 is gated by
  level-1 saturation, which the single-ξ rival does not predict. That would be the first cell where the canonical frame
  beats the named rival.
- Anything in between (shift of exactly 1–2 steps, overlapping seed ranges) is reported as unresolved at this grid and
  seed count, not as a win for either side.
- A B whose Δ₂ never reaches 0.25 on the grid is reported as "no onset ≤ 24". It counts toward neither side for that B.

## Known weaknesses (written now)
- Δ₂ swaps level-1 block patterns. Their relaxation is partly a level-1 property, so the instrument itself may tie
  level-2 closure to level 1. If so, a SPINE "win" would be partly an instrument effect. I will say so if it happens.
- The grid is coarse above K = 8 (10, 12, 16, 24). A shift of "2 steps" there is a larger K ratio than below 8.
- L = 128 changes the lattice relative to 12-06. B = 16 at L = 128 is the bridge.
