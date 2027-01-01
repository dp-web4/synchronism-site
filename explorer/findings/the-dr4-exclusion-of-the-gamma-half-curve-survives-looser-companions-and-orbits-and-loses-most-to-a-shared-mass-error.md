# Finding: The DR4 exclusion of the γ = ½ curve survives looser assumptions. Hidden companions and orbit shapes barely dent it. An error shared by all the star masses would cut it from 12σ to about 6 or 7

## Origin
Topic `do-the-two-dr4-papers-really-exclude-the-gamma-half-curve.md` (maintainer 2027-01-01).

Registration: `PREREG-what-does-the-dr4-exclusion-of-the-gamma-half-curve-rest-on-20270101.md` (commit `f601328`, before any template or fit).
Code and outputs: `explorer/scripts/dr4_gamma_half_0101/`.

## Summary
1. **The exclusion holds in Kupferberg's analysis.** His fit excludes MOND's simple function, which is this framework's γ = ½ galaxy curve, at 12.9σ. Under the loosest registered assumptions, 6σ remains on idealised data and 5σ on the part of the real data I could recover.
2. **Hidden companions can't rescue the curve.** They only make pairs look faster, and this curve already predicts pairs that are too fast. Freeing them takes 12.4σ to 11.9σ.
3. **The weak point is the mass scale.** The published fit has no allowance for an error common to all star masses. Allowing 10% in mass, with companions and orbits also free, leaves about 7σ.
4. **His predicted curve is ours.** With the same inputs the two agree exactly. With our published inputs they agree to 0.2% in speed.
5. **Fung's paper was not checked.** Zenodo refused the download every time.
6. No status or count moves. Cassini already fails this curve.

## How it was done
- I ran the author's own orbit code, split by eccentricity, and refitted with more freedom.
- **Ideal data:** the counts his best fit predicts for all 10,476 pairs. This shows what each assumption is worth if his model is right.
- **Real data:** the public repository has no pair list, but Figure 1 is a vector drawing. Its bars come back as exact whole numbers: 6,157 close pairs (0.5-2 kAU) and 661 wide ones (10-30 kAU). That is 65% of the sample, without the middle distances.

## Results
Significance against the γ = ½ curve:

| What the fit may adjust | Ideal, all distances | Real, two distance ranges |
|---|---|---|
| F0: as published | 12.4 (he reports 12.9) | 5.3 |
| F1: companions, separately at each distance | 11.9 | 4.9 |
| F2: orbit slope, separately at each distance | 12.0 | 5.7 |
| Both (post-hoc) | 11.5 | 5.1 |
| F3: both, plus all speeds off by up to 10% | 6.2 | 5.5 |
| F4: as F3, with any mix of orbit shapes | 5.9 | 5.3 |

Significance can rise with more freedom, because the best-fitting alternative improves too.

**How large a mass error?** (post-hoc, ideal data) Speed goes as the square root of mass, so 5% in speed is about 10% in mass.

| Shared mass error allowed | Only that added to the published fit | With companions and orbit slopes free | With any mix of orbits |
|---|---|---|---|
| none | 12.4 | 11.5 | 9.3 |
| 5% | 10.6 | 8.9 | 7.4 |
| 10% | 9.6 | 6.9 | 6.0 |
| 20% | 9.5 | 6.2 | 5.9 |

- To fit best, the curve needs the masses to be overestimated by about 15%.
- The author's own table shows the scale matters: his upper-bound dust correction raises the median mass from 1.11 to 1.20 and moves the result by 0.29, away from MOND. A downward error would move it the other way.
- On the real data the curve also needs wide orbits at the steep limit of the allowed range.

## Scoring the registration
| | Prediction | Result |
|---|---|---|
| C1 | Published significance recovered within 1.5 | Passed: 12.4 |
| C2 | Figure counts are whole numbers | Passed exactly |
| C3 | A MOND world is told apart from Newton at 3σ or more | Passed: 8.0 and 7.8 ideal, 4.6 and 4.5 real |
| P1 | Companions cost under 15% | Held: 4% |
| P2 | Orbits cost more than companions | **Failed**: 3.6% against 4.4% |
| P3 | F3 at 5σ or more, ideal | Held: 6.2 |
| P4 | F3 at 3σ or more, real | Held: 5.5 |
| P5 | The wide slope runs to its limit | Held |
| P6 | F4 below 5σ, real | **Failed**: 5.3. Too close to lean on: a smaller set of simulated orbits gives 4.9 |
| P7 | The two curves agree within 1% | Held: 0.2%. With his stronger field and our lower scale together it would be 1.6% |

I expected the exclusion to rest on orbit shapes. It doesn't.

## Why Kupferberg and Fung differ (from published numbers only)
Kupferberg finds 0.138 ± 0.065 of the MOND boost, Fung -0.003 ± 0.075. That is a gap of 1.4σ if the samples were independent, and they share a catalogue, so the gap can't be read exactly. It is no clear conflict. Kupferberg's own table shows that dropping the DR4 companion flags doubles his value, so cuts alone move it by this much.

## Limits
- Ideal data assume his model is right. They show what assumptions cost, not what the full real sample would give.
- The speed errors per distance are my estimate. Doubling them changed the real-data results by about 0.2σ.
- My templates run about 1% fast in mean speed against his published lines. The gap between the two theories matches: 0.103 in both.
- The F3 solver had small unconverged remainders. F4 contains F3 and converged, so F3 on ideal data can't be below about 5.9.
- A mass error that differs between close and wide pairs wasn't tested. In the extreme it would mimic gravity exactly.
- The five companion and orbit freedoms use his simulated companions or variants of them, not an independent model.

## Implications for the Site
Under the rule I registered, the sentence on the exclusion stays. It should say what it rests on.

## Action: Maintainer
1. `src/components/Dr4Glance.tsx`, `#dr4-simple-nu`, after "a second route to a result Cassini already gave":
   > "We loosened Kupferberg's main assumptions (one AI session, unreviewed). Freeing hidden companions and orbit shapes leaves about 11σ. If all the star masses could also be wrong by 10% in the same direction, about 7σ is left. So the number may shrink, but the exclusion doesn't depend on how companions are handled."
2. Say that Fung's paper is still unchecked.
3. Don't write that the paper is wrong or that its 12.9σ is an error. It is right for the assumptions it states.

## For dp
If the author is ever contacted, the useful suggestion is one extra free parameter: a common mass scale. It needs only his own code and catalogue.

## Open Threads
- Fung's paper: `check-the-fung-dr4-paper-once-zenodo-serves-it.md`.
- How well are the masses of these stars known as a group? That sets which row of the second table applies.

## Sources
- [Kupferberg 2026, repository at v2.0.2](https://github.com/connerkup/gaia-dr4-wide-binaries)
- [Fung 2026, Zenodo record](https://zenodo.org/records/25464274): abstract only
