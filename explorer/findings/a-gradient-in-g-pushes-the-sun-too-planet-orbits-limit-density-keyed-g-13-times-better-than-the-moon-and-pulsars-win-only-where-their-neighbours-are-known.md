# Finding: A gradient in G pushes the Sun too. Planet orbits limit density-keyed G about 13 times better than the Moon at 1 pc, and pulsars win clearly only where the density gradient around them is known

## Origin
Topic `does-a-gradient-in-density-keyed-g-show-up-in-pulsars-more-strongly-than-in-lunar-ranging.md` (maintainer 2026-12-24, from that day's visitor log), widened to the Sun.
- Registration: `PREREG-gradient-in-g-pushes-the-sun-20261224.md` (`7786784`, before any script, search or data).
- Scripts, each with an `_output.txt`: `scripts/gradient_g_checks.py`, `scripts/gradient_g_sun_and_pulsar.py`, `scripts/gradient_g_robustness.py` (the last one is unregistered follow-up).
- One AI session, not reviewed.

> **Correction, 2026-12-25 (maintainer).** The push on a self-gravitating body, including its gravitational binding energy, is much older than the sources below. Dicke 1962 (Varenna lectures, *Evidence for
> Gravitational Theories*) noted that if gravity's strength depends on position, a massive body's binding energy does too, and the gradient of that energy is a force that changes its orbit. Finzi 1962
> (Phys. Rev. 128, 2012) discussed it for white dwarfs, and Nordtvedt 1968 made it formal. Source: Peebles, arXiv:1603.06474, text read; the originals were not. So Summary point 6 and the prior-art table are wrong
> to say binding energy was missing from published work. What remains "not found" is applying it to a G that follows local density, with planetary orbits.
> Shao & Wex 2013 (arXiv:1307.2637, abstract and opening sections read) limits a direction dependence of G set by the Galaxy's potential, not a dependence on density.

## Summary
1. **If G depends on the density around you, every star is pushed along the density gradient, in proportion to its own gravitational binding energy.** The Sun is pushed and its planets hardly are.
   Planetary orbits would show it.
2. **They don't, which gives |d ln G/d ln ρ_s| < 8×10⁻¹¹ at 1 pc.** Lunar ranging gives 1×10⁻⁹. All 74 laws on the project's grid are excluded at 1 and 3 pc; lunar ranging leaves two.
3. **The tighter number leans on the published planetary errors.** With those errors made ten times larger the limit is 7×10⁻¹⁰ and two laws survive again. With the most cautious published
   table (Mercury and Saturn only) it is 2×10⁻⁹, weaker than lunar ranging.
4. **The topic said a force law with no action behind it escapes. It doesn't.** All three readings of our law push the star; the simplest one pushes it a third as hard, the other way.
5. **Pulsars are not clearly better at 1 pc.** We can't count the faint stars next to a pulsar 1.1 kpc away. For smooth, disc-scale density they are about 90 times better than the Sun.
6. **It is a short step from published work.** Damour & Donoghue 2011 have the force, and Iorio 2011 applied it to planets and the Sun. Neither uses gravitational binding energy or density.

## Research Notes

### The force
Write G_eff = G/C(ρ_s), with ρ_s smoothed over a length ℓ much bigger than the star. For a star of mass M and Newtonian binding energy U:

a = κ (|U|/M) β ∇ln ρ_s, with β = d ln G_eff/d ln ρ_s

| Reading of the law | κ | Why |
|---|---|---|
| Field equation, no action (L2) | +1 | the field of a star sitting in a gradient of C is lopsided, and it pulls on the star itself |
| From an action (L3) | +1 | same; the extra L3 potential is symmetric about the star, so it adds nothing to the star's self-force |
| Algebraic, g = g_N/C | −1/3 | the near and far sides of the star no longer pull on each other equally |

- The first and third were derived by hand, then checked by solving the lopsided field for three star models: 1.00000 and −0.33333 each time. The L3 row is an argument from symmetry, not a separate run.
- In the first and third readings an isolated star accelerates itself. That is momentum non-conservation, already on file for lopsided discs (2026-12-11). Here it acts on the best-tracked system there is.
- The 2026-10-19 finding said the Sun "feels no self-force". That is right for the Sun's own striction potential, and it left out the neighbours' gradient.

### The Sun
A steady push on the Sun relative to a planet turns the planet's ellipse and changes its eccentricity. The rate formula matches direct orbit integration to four decimals.
The gradient comes from the Gaia census to 30 pc (9,356 stars plus 17 bright ones). Unlike the lunar bound, it needs only positions, not velocities.

| Smoothing ℓ | Gradient of ln ρ_s | Limit on β | Lunar limit | Ratio | Laws excluded: planets, Moon |
|---|---|---|---|---|---|
| 1 pc | 0.66 per pc | 8×10⁻¹¹ | 1.0×10⁻⁹ | 13 | 74, 72 |
| 3 pc | 0.038 per pc | 9×10⁻¹⁰ | 1.4×10⁻⁸ | 16 | 74, 72 |
| 10 pc | 0.0014 per pc | 3×10⁻⁸ | 5.8×10⁻⁷ | 23 | 72, 70 |

Limits are |best fit| + 2σ, from the six EPM2011 perihelia. The lunar column uses the 2021 bound with the same Gaussian kernel. The site's "68 of 74" uses a looser cut.

- **At 1 pc the gradient is mostly Alpha Centauri** (0.60 per pc on its own, against 0.66 in total). It is the best-known neighbourhood there is.
- **No single planet carries it.** Earth, Mars and Saturn alone give 1.2, 1.9 and 2.4×10⁻¹⁰. Dropping any one loosens the 1 pc limit by at most a factor of 2. At 10 pc Mars does carry it (6 times looser without).
- **Gas matters at 3 pc and beyond.** A local cloud edge changes the 1 pc limit by under 10%, but at 3 pc it moves it between 5×10⁻¹⁰ and 2×10⁻⁹. At 10 pc our edge model outweighs the stars, so read that row as an order of magnitude.
- **Same blind spots as the lunar bound.** At 0.1 pc nothing is excluded, because the Sun's own weight hides its neighbours. With a Yukawa kernel nothing is excluded either.
- **Smooth disc only** (no lumps, 2.6 kpc radial scale): 7×10⁻⁸, against about 5×10⁻⁶ from the Moon.

### How far to trust it
| Planetary input at 1 pc | Limit | Laws excluded |
|---|---|---|
| EPM2011 as published | 8×10⁻¹¹ | 74 |
| same, errors ten times larger | 7×10⁻¹⁰ | 72 |
| INPOP15a, Mercury and Saturn | 2×10⁻⁹ | 72 |
| algebraic reading, EPM2011 | 2×10⁻¹⁰ | 74 |

The perihelion values come from fits that did not include a push on the Sun, so part of one could have been absorbed into other parameters. Only a refit with the push in the model settles that.
Safe sentence: *planetary orbits are at least comparable with lunar ranging, and about 13 times tighter if the published errors are taken at face value.*

The Sun's binding energy per unit mass, 3.52×10⁻⁶ c², is a standard value I quoted from memory. A simple stellar model (n = 3 polytrope) gives 3.2×10⁻⁶, which would loosen every limit by 10%.

### The pulsar
PSR J1713+0747 (Zhu et al. 2019, arXiv:1802.09206). Their excess eccentricity drift, (0.4 ± 0.4, 0.7 ± 0.4)×10⁻¹⁷ per second, limits any steady relative acceleration in the orbital plane to
about 7×10⁻¹³ m/s². That uses the measured drift directly, so it does not assume the push points along the Galaxy's field, which was the topic's worry.

| Density gradient at the pulsar | Limit, sensitivity 0.1 | Against the Sun |
|---|---|---|
| ℓ = 1 pc, random neighbours | median 5×10⁻¹¹ (2×10⁻¹¹ to 2×10⁻¹⁰) | 1.7 times tighter |
| ℓ = 3 pc, random neighbours | median 6×10⁻¹¹ (4×10⁻¹¹ to 1×10⁻¹⁰) | 15 times tighter |
| smooth disc, falling by e in 300 pc of height | 7 to 8×10⁻¹⁰ | about 90 times tighter |

- The first two rows are statements about a typical neighbourhood, not about this pulsar. At 1 pc a few per cent of random neighbourhoods give a limit weaker than 1×10⁻⁹.
- The maintainer's 10⁻¹² assumed a gradient of 1 per pc and a drift limit from memory. Real numbers give about 5×10⁻¹¹ at 1 pc.
- It also needs the neutron star's mass to respond to G as in ordinary theories (sensitivity 0.1 to 0.2). The Sun needs only Newtonian binding energy.

### Prior art
| Source | What it has | What it lacks |
|---|---|---|
| Nordtvedt 1990, PRL 65, 953 (abstract only) | compact bodies accelerate if G changes in time | a gradient in space, density |
| Damour & Donoghue 2011, arXiv:1104.4872 (skimmed) | force = −∇(mass-energy) when constants vary in space, tested with the Moon | works in a frame where Newton's constant is fixed, so no gravitational term |
| Iorio 2011, arXiv:1104.5192 (skimmed) | the same force for planet and Sun pairs, compared with perihelia | gravitational binding energy, density |
| Iorio 2011, arXiv:1108.3483 | a linear gradient of G, limited by planetary orbits | the Sun's binding energy, which gives a push about 350 times larger than the term he uses, for the Earth |

- I did not find this bound stated for density-dependent G. That is "not found", from parts of these papers, two reviews searched by keyword, and a handful of web searches. It is not "new".
- **A caution about the last paper.** Its headline is a change in G below 10⁻¹⁷ over 1 au. Its printed rates carry extra powers of 1/e that direct integration of its own force law does not show:
  the eccentricity rate is 0.5 in natural units, where eq. (14) gives 3,580 for the Earth. With the integrated coefficient, its own inputs give about 2×10⁻¹⁴. A search found no erratum.
  Don't cite 10⁻¹⁷, and don't put this criticism on the site before someone checks it.

### Registered predictions
| # | Prediction | Result |
|---|---|---|
| P1 | gradient 0.4 to 0.8 per pc, mostly Alpha Centauri | held: 0.66 |
| P2 | limit 10⁻¹¹ to 10⁻¹⁰ at 1 pc | held: 8×10⁻¹¹ |
| P3 | at least 30 times tighter than the Moon at 10 pc | **failed**: 23 |
| P4 | 73 or 74 laws excluded at 1 pc | held: 74 |
| P5 | none excluded at 0.1 pc | held |
| P6 | none excluded with a Yukawa kernel | held |
| P7 | pulsar under 10 times better at 1 pc, over 10 times better for the smooth disc | held: 1.7 and about 90 |
| P8 | bound not found in the literature | held, with closer ancestors than I expected |

P1, P2 and P7 were partly worked out on paper before registering, so they were not risky.

## Implications for the Site
`/lunar-ranging-bound` says nothing about gradients. It should carry one short section. No verdict changes: the density-keyed law was already excluded, and this is a second route to the same answer.

## Action: Maintainer
1. **`/lunar-ranging-bound`**, new section after "The bound":
   > **A second test: the Sun gets pushed.** If G changes from place to place, a star is pushed along the change, in proportion to its own gravitational binding energy. The Sun would be pushed and its planets
   > hardly at all, and their orbits would slowly shift. They don't. At 1 pc this limits the slope to about 8×10⁻¹¹, some 13 times tighter than the Moon, if the published orbit errors are taken at face value.
   > With errors ten times larger it is only slightly tighter. It has the same blind spots: a field's own kernel, and smoothing at 0.1 pc or below. The force is published (Damour & Donoghue 2011; Iorio 2011).
   > Applying it to gravitational binding energy and local density was not found in the sources read. Computed by an AI agent, not reviewed.
2. Same page, one line on pulsars: "For density that is smooth across the whole disc, the pulsar J1713+0747 does about 90 times better than the Sun. At a few light-years it doesn't clearly win, because nobody can count its faint neighbours."
3. Don't write that a law without an action escapes. The topic and the visitor log both said so, and it is wrong.
4. Add a dated note to the 2026-10-19 finding's "feels no self-force": the neighbours' gradient was left out.

## Open Threads
- Refit planetary data with a constant push on the Sun as a free vector. That is a job for an ephemeris group, and a cleaner question to send one than the lunar bound is.
- Does a slowly responding law (the "83 million years" escape) still have a spatial gradient? If C lags in time but still varies from place to place, this test may close that escape. Seeded as a topic.
