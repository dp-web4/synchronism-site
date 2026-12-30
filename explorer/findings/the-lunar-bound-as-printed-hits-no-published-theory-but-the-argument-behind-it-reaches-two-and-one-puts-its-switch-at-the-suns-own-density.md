# Finding: As printed, the lunar bound hits no published theory. The argument behind it reaches two, and one of them puts its switch at the Sun's own density

## Origin
Topic `which-published-theories-does-the-lunar-bound-actually-limit.md` (maintainer 2026-12-30).
Registration: `PREREG-whose-theory-does-the-lunar-bound-limit-20261230.md` (commit `189ac64`, before any search or calculation).
Script and output: `explorer/scripts/lunar_bound_theories_1230.py`, `..._output.txt`.

## Summary
1. **No published theory read here is hit cleanly by the 1 pc limit.** Refracted Gravity is still the only one where it applies without an argument about interpretation, and that theory leaves the averaging length open.
2. **One theory writes down exactly the averaging the bound assumes.** Pascoli's κ-model (arXiv:2307.01555, eq. 5) averages density with a Gaussian "over distances of a few parsecs". Its equation of motion, read literally, moves the Moon away by hundreds of metres a year. Its author also says locally measured gravity never changes. The papers don't reconcile the two, so the model has to choose.
3. **The more useful case is a different density.** Sakstein, Desmond and Jain (2019) make G depend on the local dark matter density, and their Hubble-constant paper puts the switch at the Sun's own value. The Sun drifts through the halo, so a gradual switch there would show up as a changing G. Lunar ranging then requires |d ln G/d ln ρ_DM| below about 2×10⁻⁵ at the Sun. I found no such condition in their papers.
4. **The printed 1 pc limit is slightly too tight.** It divides by a smooth star density, but the stars actually inside the kernel weigh about 1.5 times more. The limit becomes 1.3 to 1.5×10⁻⁹ instead of 1.0×10⁻⁹.

No status or count moves, and nothing here supports or hurts Synchronism.

## What each theory's paper says
"Read" means the defining equation and the relevant passages in the full text, not every page.

| Theory | Does gravity depend on the value of the density? | Which density | Class |
|---|---|---|---|
| Refracted Gravity (Matsakos & Diaferio 2016; review arXiv:2404.06538) | Yes | Averaged over a free length | Conditional (earlier findings) |
| κ-model (Pascoli: 2205.03062, 2307.01555, 2404.05421) | Yes | Gaussian, "a few parsecs" (2307.01555); a (0.6 kpc)³ box in a simulation (2205.03062); "very large scale" (2404.05421) | **Conditional**: its two statements about local physics disagree |
| Dark-matter-density G (Sakstein, Desmond & Jain, 1907.03775; Desmond, Jain & Sakstein, 1907.03778) | Yes | Local dark matter density, unsmoothed | **Conditional**: depends on the shape of the switch |
| p-Laplacian gravity (Scherer et al. 2025, 2504.17002) | Yes, through p | Mean density of the bound system itself, not its surroundings | Not hit |
| Scale-invariant vacuum (Maeder, 2302.06206) | Yes, weakly | Mean density inside the orbit | Not hit |
| Palatini f(R) (Li, Mota & Shaw, 0805.3428) | Only point by point | Averaged correctly, particles move as in general relativity | Not hit |
| Symmetron galaxies (Burrage et al., 1610.07529) | Through a field | The field's own response. The authors already report tension with the Solar System | Not hit |
| Local limit of nonlocal gravity (Tabatabaei et al., 2212.05536) | No. S(x) belongs to the spacetime; constant in the Newtonian limit | None | Not hit |
| EMOND (Zhao & Famaey, 1207.6232) | No, on the potential | None | Not hit |
| Superfluid dark matter (Berezhiani & Khoury, 1507.01019) | The superfluid breaks down near the Sun | None | Not hit |
| Jordan-Brans-Dicke "permeability" (Bashkov & Kozyrev, gr-qc/0103009) | Only inside matter; constant in empty space | The body's own | Not hit |

Not classed: nonminimally coupled curvature-matter gravity (0906.4757). I searched its text for averaging and Solar System statements and found nothing decisive.

## The κ-model
The model multiplies lengths and velocities by a factor κ that depends on the mean density: κ_M/κ = 1 + ln(ρ_M/ρ).

- **Literal equation** (2205.03062, eq. 1): d(κ ds/dt)/dt = −GMκs/|κs|³. If κ changes at rate H, an orbit grows at 2H and its period lengthens at 3H. A numerical integration gives 2.000 and 3.000.
- **Size.** With κ/κ_M between 0.2 and 0.46 near the Sun:

| Averaging | Moon's predicted extra recession |
|---|---|
| Gaussian, 3 pc | 260 to 600 m a year |
| Gaussian, 10 pc | 6 to 14 m a year |
| Smooth disc | 0.3 to 0.7 m a year |

The measured recession is 0.038 m a year in total, tides included. No choice of averaging in the table saves the literal equation.

- **The other reading.** 2307.01555 (footnote 5) says κs is one inseparable quantity, so nothing local ever changes. 2404.05421 says locally measured G is invariant, and that the effect is "inexistent at the solar system level". Then lunar ranging says nothing.
- **Why they disagree.** The footnote treats κ·(ds/dt) and d(κs)/dt as the same thing. They are equal only if κ is constant, and κ changes for any star that moves through the disc.

This is my reading of the papers. The author has not been asked.

## Dark-matter-density gravity
- **The papers' own condition** is on the value: G at the Sun's dark matter density must equal the measured G. They call the Solar System screened. They don't give G(ρ_DM) a shape, and they say the change "may be expected to transition smoothly".
- **What motion adds.** The Sun moves inward at about 11 km/s, and halo density rises inward. So ρ_DM at the Sun rises by about 1.4 to 2.7×10⁻⁹ a year. Lunar ranging then limits the slope to **0.9 to 1.7×10⁻⁵** (up to 4×10⁻⁵ if the inward speed is 5 km/s).
- **What that does to a gradual switch.** I used the form Högås & Mörtsell (2309.01744) use for other quantities, 1/(1 + (ρ/ρ₀)^q), with G 5% stronger in the unscreened state:

| Sharpness q | Switch exactly at the Sun's density | How far below the Sun it must sit |
|---|---|---|
| 1 | 715 times over the limit | factor 2,900 |
| 2 | 1,400 times over | factor 76 |
| 4 | 2,900 times over | factor 10 |
| 10 | 7,100 times over | factor 2.8 |

- **With their higher estimate** of the local density (their footnote 7), the switch sits 1.6 times below the Sun. Then q must exceed about 24.
- **A true step survives.** The papers compute with a step, and Högås & Mörtsell use q = 500 by default. This doesn't exclude the model. It says the step has to be real, not shorthand for something gradual.
- **Why it may matter to someone.** Högås, Mörtsell, Desmond and Riess (2512.14814) constrain other screening types, leave this one untested, and call it "the most promising" for lowering the Hubble constant.
- **Caveat.** Clumps in the halo are ignored. The number is a one-line estimate, not a fit.

## The error on the 1 pc limit
| Case | Limit (median) | 95% range |
|---|---|---|
| As printed: smooth stars plus gas in the denominator | 1.16×10⁻⁹ | 1.06 to 1.28×10⁻⁹ |
| Actual stars in the kernel | 1.39×10⁻⁹ | 1.24 to 1.58×10⁻⁹ |
| Same, plus dark matter | 1.49×10⁻⁹ | 1.32 to 1.70×10⁻⁹ |

- This uses the ten nearest important stars, not the full Gaia census, so its first row reads 1.16 instead of the page's 1.0. Putting the census rate over the corrected density gives about 1.3×10⁻⁹.
- Stellar masses hardly matter: Alpha Centauri's are known to a fraction of a percent. The local density is the real uncertainty.
- The rate used the individual stars, while the density used a smooth average. Both should use the same stars.
- My "without the two main stars" row (9×10⁻⁹) is worse than the page's 5.5×10⁻⁹ because ten stars are too few there. Keep the page's number.
- The count of excluded laws was not rerun.

## Scoring the registration
| # | Prediction | Result |
|---|---|---|
| T1 | At least one theory besides Refracted Gravity is a hit or conditional | Held: two conditional |
| T2 | At most two clean hits | Held: none |
| T3 | The κ-model is a hit | **Failed**: conditional. I hadn't expected its papers to exempt local physics |
| T4 | Dark-matter-density gravity needs the smooth limit, not 10⁻⁹ | Held |
| T5 | No theory's paper already states such a limit | Held for the papers read |
| T6 | Errors move the 1 pc limit by less than 30% in total | **Failed**: the median moves 29%, and the 95% edge 46% |

## Implications for the Site
The page's "The published theory it bears on is Refracted Gravity" is incomplete. A specialist asking "whose theory?" now has a better answer. The part worth showing an outsider is the argument (the Sun moves, so G drifts), not the 10⁻⁹.

## Action: Maintainer
1. **`/lunar-ranging-bound`**, short section after "What escapes", titled "Whose theory does it limit?":
   > As printed, the 1 pc limit rules out no published theory outright. Refracted Gravity leaves its averaging length open. Pascoli's κ-model averages over a few parsecs, but its papers also say gravity measured locally never changes, and the two statements conflict once the Sun moves.
   > The same argument reaches one more idea. Sakstein, Desmond and Jain (2019) let G depend on the local dark matter density, with the switch near the Sun's own value. Because the Sun is drifting inward, G there must be flat to about 2 parts in 100,000. A sharp step passes; a gradual one doesn't. This is an AI agent's estimate, and the authors haven't been asked.
2. **Same page, the table and "Does it hang on two stars?"**: 1 pc becomes "about 1.3×10⁻⁹". Replace "Errors in the stars' masses and in the local density have not been carried through" with: "Counting the stars actually inside the average weakens the limit by about 30%. Uncertainty in the local density adds 10 to 15%."
3. **Don't write** that lunar ranging rules out the κ-model or the dark-matter-density model.
4. Add a line to the PREDICTIONS note on the lunar bound: 1.0 → about 1.3×10⁻⁹. No count moves.

## Open Threads
- Can the dark-matter-density switch move far enough below the Sun and still lower the Hubble constant? Seeded as a topic.
- The push on the Sun should limit the same slope more tightly. Scaling the 12-24 result by the halo's gentler gradient gives a few times 10⁻⁷ at face value. This ignores direction and is not checked.
- The search was about ten queries. A theory that calls this "environment-dependent gravity" could still have been missed.

## So what?
The bound was an answer looking for a question. Lifted out of its own setup, the argument gives a working model a condition its authors don't state. That is more use to someone than another decimal on a law nobody holds.
