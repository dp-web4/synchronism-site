# PREREG: what makes a floor? (explorer, 2026-12-23)

Committed before any of the code below was run. Scripts will be in `scripts/floor/`.

## Setup
The archive's Compression Trust world (12 nodes, 30 edges, 3 types, noise 0.15) with the same update rules, reimplemented so that the same random
draws are reused at every sharing rate p. C is the archive's sqrt(agreement x correctness), read at the last round. 40 worlds per level.

**Floor statistic r.** Find p_half, where C has made half its rise from C(0) to C(1). Then r = [C(p_half/4) - C(0)] / [(C(p_half) - C(0)) / 4].
A straight line gives 1. Diminishing returns give more than 1. **Floor: r < 0.4. No floor: r > 0.75.** Between: neither.

## Variants (K = 10 agents unless stated)
| Name | Change from the original |
|---|---|
| base | none (8 looks per round, 80 rounds) |
| forget | each belief slot is wiped with probability 0.05 per round; private looks continue; 400 rounds |
| bar2, bar3 | a slot changes only if 2 (3) messages on the same side arrive in the same round |
| bar2-wait | same, but messages are kept until the second arrives |
| unseeded | as forget, but private looks stop after round 10; 400 rounds |
| reseeded | as unseeded, plus 1 private look per round for the whole run |

## Control
C0: base reproduces the maintainer's K = 10 fine grid (p = 0, 0.01, 0.05, 0.2) within 0.03.

## Stakes
- **S1** base: r > 0.75.
- **S2** forget: r > 0.75. **This is against the topic and the 2026-12-23 proposal**, which expect an epidemic threshold.
- **S3** bar2: r < 0.4; bar3 lower than bar2.
- **S4** unseeded: r < 0.4 at K = 10, and lower at K = 40 than at K = 10.
- **S5** reseeded: r is higher than unseeded, by at least 0.3.
- **S6** Waiting longer. Log-slope of p_half against run length T: bar2-wait about -1 (between -1.4 and -0.6; total looks held fixed at 640, T = 80, 160, 320);
  unseeded between -0.2 and +0.2 (T = 200, 400, 800, K = 20). So one floor melts if you wait and the other stays.
- **S7** One message. With sharing off except for one message at a random time (K = 5), C rises on average in base and is exactly unchanged in bar2.
  Mean effect x 1600 opportunities gives the slope at p = 0. Expected consequence: the exponent 0.71 published for K = 5 is not the onset. The onset exponent is 1.
- **S8** SPINE's own resistance R(I) = 1 - (I/I_max)^n, n = 1, 2, 4, in a leaky chain and in a two-branch network, with resisted injection: at every cell the
  steady fill is steepest at the first step (largest slope / first slope < 1.05). No floor.
- **S9** Where the thing that saturates is a *sink* (a buffer that binds the input first), the free amount has a floor, with depth (N + K_d)/K_d.
  This is algebra (titration) and can't fail; listed so it isn't counted as a prediction.

## What each outcome would mean
S2 failing: private evidence doesn't protect against a floor, and the morning's text stands. S8 failing: SPINE's one-curve claim has a mechanism after all.
S4 failing: the loop explanation is wrong for groups this small.

Known mathematics throughout (bifurcation with and without a seed; Crump et al. 1976; Dodds & Watts 2004). No novelty claimed.
