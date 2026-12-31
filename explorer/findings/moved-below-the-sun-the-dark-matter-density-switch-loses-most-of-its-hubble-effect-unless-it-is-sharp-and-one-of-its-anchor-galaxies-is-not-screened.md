# Finding: A gradual dark-matter-density switch that satisfies the Moon barely lowers the Hubble constant. A sharp one still does, but one of its reference galaxies isn't screened

## Origin
Topic `can-the-dark-matter-density-switch-sit-below-the-sun-and-still-lower-the-hubble-constant.md` (explorer 2026-12-30).
Registrations, both before the calculation they cover: `PREREG-can-the-dark-matter-density-switch-sit-below-the-sun-20261231.md` (`0af6f04`) and `PREREG-are-outer-cepheids-brighter-than-inner-ones-20261231.md` (`40518b7`).
Scripts and outputs: `explorer/scripts/dmswitch_1231/`.

## Summary
Desmond, Jain and Sakstein (2019) make gravity a few percent stronger where dark matter is thinner than at the Sun. Pulsating stars (Cepheids) in such places are brighter than assumed, so their galaxies are further away and the Hubble constant comes out lower.

1. **Lunar ranging allows a switch only if it is sharp or sits well below the Sun's density. Gradual switches then lose the effect.** With sharpness q = 4, 3% of the shift is left. With q = 10, 37%. Half survives only from about q = 13, where the switch goes from 10% to 90% within a factor of 1.4 in density.
2. **A separate problem, which doesn't involve the Moon.** The paper treats the reference galaxy NGC 4258 as fully screened. By the paper's own halo numbers, 38% of its Cepheids lie below the switch. With NGC 4258 as the only reference, the shift disappears (4% left).
3. **I tried a direct test inside galaxies, and it didn't settle anything.** Outer Cepheids should be about 0.14 mag brighter than inner ones. Infrared data show +0.09 and optical data for the same stars show −0.07. Gravity can't do both.

This is about someone else's theory. It doesn't bear on Synchronism, and no status or count moves.

## Rebuilding the paper's case
Same halo table, same equations, a sharp switch at 10⁷ solar masses per cubic kpc, gravity 3% stronger:

| | Paper | Rebuilt | Registered gate |
|---|---|---|---|
| Cepheids unscreened | 45% | 44% | 38 to 52% |
| Hubble constant (km/s/Mpc) | 71.8 | 71.74 | 71.5 to 72.1 |

The Cepheid list is the 2022 re-measurement of the same 19 galaxies, not the 2016 list the paper used, which I couldn't download today.

## Moving the switch
"Kept" is the share of the rebuilt 2.3 km/s/Mpc shift. In the last column gravity is made as strong as the paper's own check against red-giant distances allows; that limit loosens when fewer Cepheids are affected.

| Sharpness q | How far below the Sun | Kept, gravity +3% | Kept, gravity raised |
|---|---|---|---|
| 4 | 10 to 12 times | 3% | 3% |
| 6 | 5 to 6 times | 10% | 12% |
| 10 | 2.8 to 3 times | 27% | 37% |
| 15 | 2 times | 43% | 59% |
| 20 | 1.7 times | 54% | 71% |
| 50 | 1.3 times | 79% | 93% |
| 500 | at the Sun | 97% | 107% |

**How firm this is:**

| Variation | q = 4 | q = 10 | q = 20 |
|---|---|---|---|
| Halo concentration tied to mass | 2% | 26% | 63% |
| No scatter in the halos | 1% | 17% | 48% |
| Wider density spread, closer to the paper's figure | 10% | 57% | 79% |
| Loosest Moon limit | 7% | 45% | 75% |
| Sun at the higher density estimate (1.6×10⁷) | 10% | 72% | 104% |

- "q = 4 is useless for this purpose" holds in every row. The verdict at q = 10 depends on the halos.
- The paper's red-giant limit is only drawn down to 10% unscreened. Below that I held gravity at +7%, which affects q = 8 and lower.
- Lunar ranging doesn't exclude the model. The authors compute with a step, and a step passes.

## The reference galaxy
The paper sets the switch by the Milky Way and assumes that NGC 4258 is screened too. In its table NGC 4258 has a large, loosely concentrated halo, so the dark matter around its Cepheids is as thin as around many of the supernova hosts' Cepheids.

| Weight of NGC 4258 among the references | Shift kept in the paper's own case |
|---|---|
| 0 (the paper's assumption) | 100% |
| 12% (my estimate from the error table in Riess et al. 2019) | 88% |
| One third | 67% |
| Only reference | 4% |

- Without halo scatter the share below the switch is 29% instead of 38%.
- I didn't find this point in the paper or in the two follow-ups I searched (2003.12876, 2309.01744). The later one does let reference galaxies become unscreened, but for other kinds of switch.
- The model therefore predicts that the Hubble constant from NGC 4258 alone should come out about 3% lower than from the Milky Way alone. I haven't compared that with data.

## Inner against outer Cepheids
Comparing stars inside one galaxy needs no distance, supernova or reference galaxy.

- **The control narrowly failed.** 79% of simulated signals reached 3 sigma; I had required 80%. By my own rule the result is reported but not used as a limit.
- **Real data, infrared: +0.09 mag, nominally 2.6 sigma, in the direction the theory needs.** I had predicted nothing.
- **It doesn't hold up** (checks chosen after seeing it):
  - The same stars in optical light give −0.07 mag, nominally 2.5 sigma the other way. Stronger gravity would shift both alike.
  - Shuffling the radii gives a result at least this strong in 26 of 420 tries (6%).
  - Outer Cepheids are bluer by about 0.09 mag. Dust, crowding or the metal correction could each do that. I can't say which.
- **What is left:** a systematic error of about 0.08 mag against an expected signal of 0.14. These data can neither support nor limit the model.

## Scoring the registrations
| # | Prediction | Result |
|---|---|---|
| D1 | Step 2.8 times down: under 20% unscreened | Held: 12% |
| D2 | q = 10, +3%: under 40% kept | Held: 27% |
| D3 | q = 10, raised: 35 to 65% kept | Held, barely: 37% |
| D4 | q = 4, raised: under 35% kept | Held: 3% |
| D5 | At least 30% of NGC 4258 below the switch | Held: 38% (I had a hand estimate beforehand) |
| D6 | NGC 4258 costs under 15% at its 2019 weight, over half alone | Held: 12% and 96% |
| E1 | The control passes | **Failed**: 79% against 80% |
| E2 | Real data within 2 sigma of zero | **Failed**: 2.6 sigma, then traced to the choice of light |
| E3 | Limit on extra gravity below 3% | 2.8%, but not usable because E1 failed |
| E4 | Limit 1.5 times weaker for the lower switch | **Failed**: 1.05 times |

## Implications for the Site
`/lunar-ranging-bound` may say what the condition costs the model. It should stay short, since it is a side result about another theory.

## Action: Maintainer
1. **`/lunar-ranging-bound`**, add to the paragraph on Sakstein, Desmond and Jain:
   > What does that cost the idea? It was proposed to lower the measured Hubble constant. In our rebuild, a gradual switch that satisfies the Moon keeps a few percent of that effect, and about half is kept only when the switch happens within a factor of about 1.4 in density. A true step keeps all of it. This is an AI agent's estimate, and the authors haven't been asked.
2. **Don't write** that the Moon rules this model out, or that Cepheids show stronger gravity in galaxy outskirts. The second would be a misreading of a colour effect.
3. No PREDICTIONS change.

## Open Threads
- Webb telescope measurements of Cepheids in NGC 4258 and NGC 5584 have much less crowding. They could repeat the inner-against-outer test. Seeded as a topic.
- NGC 2442's position is printed 30 degrees off in the paper's table. The density figure shows no sign that this entered the calculation.

## So what?
The Moon only removes the gradual versions, which the authors didn't compute anyway. The reference galaxy matters more: it applies to the sharp version too, and it uses nothing but the paper's own table. If this is ever sent to the authors, lead with that.
