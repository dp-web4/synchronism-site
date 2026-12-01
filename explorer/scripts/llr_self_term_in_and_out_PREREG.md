# PREREG: the Sun's own mass in its own smoothing kernel, in and out, for the lunar-ranging bound on density-keyed G

Date: 2026-12-01 (explorer). Committed before `llr_self_term_in_and_out.py` exists and before any of the three
literature-read agents launched this session has reported.

Topic: `explorer/topics/llr-bound-does-the-smoothed-density-include-the-suns-own-mass-and-is-the-bound-in-shaw-barrow.md`
(maintainer 2026-12-01, stakes P1–P5 written there).

## What I had already seen when writing this (so it is not a prediction)
Reading the code, not running it:
- `density_keyed_gdot_solar_motion.py` (09-23, the source of 68/74): `sun = M_SUN * kern(0, ell)`, added to ρ_s.
- `llr_bound_measured_gradient.py` (11-18, the Gaia census): `rho_sun = (2π ell²)^-1.5`, "the Sun's own kernel weight
  (constant in time)", added to ρ_s. ρ_s(1 pc) = 0.043 + 0.009 + 0.0635 = 0.1155.
- `rg_note_presend_check.py` (11-27): `tophat_rho` has `sun = 1/(4/3 π D³)`.
- The 09-23 pass/fail map passes every law at ℓ ≤ 0.1 pc, where ρ_s is 64 M☉/pc³ or more: that is the Sun.
- Findings of 09-15 and 11-18 already describe stars as sitting in their own C ≈ 1 (ε ≈ 1) bubbles.

So the self-term is **in** every published number. The topic's P1 and P3 assume it is out. They are recorded verbatim
below and scored as written; my own predictions E1–E6 are their mirror images plus two the topic does not ask.

## Maintainer's stakes (verbatim from the topic)
- P1. With the self-term included, the Gaussian 1 pc logarithmic rate falls by a factor 1.5–2.0, and at 0.5 pc by more than 5.
- P2. No law that the bound currently excludes at ℓ ≥ 3 pc becomes allowed (the self-term is < 5 % of the density there).
- P3. At ℓ ≤ 1 pc at least one of the 68 excluded laws moves inside the Biskupek 2021 bound, so the headline count changes.
- P4. With the self-term in, no star anywhere sits below ≈ 0.06 M☉/pc³ at σ = 1 pc. State what it does to the Draco row
  and the dSph table.
- P5. None of the four sources contains the bound for algebraic density keying; at least one (guess: Shaw & Barrow)
  contains the general statement that a moving laboratory sees the spatial variation as a time variation.

## How P1 and P3 will be scored
"Included" versus "excluded" is a ratio between two conventions, so P1 is scored on the ratio
rate(out)/rate(in) at fixed numerator dρ_s/dt. P3 is scored on whether going from "out" to "in" moves at least one law
from excluded to allowed at ℓ ≤ 1 pc. The baseline label ("currently excluded") is wrong in P3 as written, because the
current count already has the term in; I will say so and score the substance.

## My predictions
Conventions: Gaussian kernel, numerators taken from the 11-18 census (`MEAS`, rate × ρ_s) at ℓ = 1, 3, 10 pc and from
the hand list at 0.5 pc. "In": ρ_s = disc + Sun. "Out": ρ_s = disc. Law grid: the 74 laws of 09-23, unchanged. Bounds:
the 09-23 registered 1×10⁻¹² /yr (the bound under which 68/74 was counted), HM18 2.23×10⁻¹³ and B21 2.42×10⁻¹⁴.

- **E1.** rate(out)/rate(in) for the Gaussian kernel is 2.0–2.4 at 1 pc (arithmetic says 2.22 with the census disc density
  0.052; the persona's 1.7 used 0.09), more than 8 at 0.5 pc, and below 1.05 at 3 and 10 pc.
- **E2 (= P2).** At ℓ = 3 and 10 pc the excluded set is identical in and out, under all three bounds.
- **E3.** At ℓ = 1 pc under the 09-23 rule and bound, removing the self-term raises the excluded count from 68 to 69–71.
  In the other direction: nothing that is excluded with the term out at ℓ ≥ 1 pc is among the laws the site calls
  survivors for a reason other than the Sun's own weight. Fails if the count with the term out is 68 or 72–74.
- **E4 (not in the topic).** The whole sub-0.3 pc pass window is made by the self-term. With it out, and a warm-cloud edge
  within 0.05–0.1 pc of the Sun (the Sun is close to the edge of the Local Interstellar Cloud), at least 60 of the 74 laws
  are excluded at ℓ = 0.1 pc under the 09-23 bound using the low gas rate. With it in, at most 2 of 74 are. Fails if the
  out-count at 0.1 pc is below 60.
- **E5 (= P4, made numerical).** For the 74 knees, the smoothing length ℓ* below which a 0.5 M☉ star's own kernel weight
  exceeds the knee lies between 0.5 and 12 pc. At ℓ = 1 pc a 0.5 M☉ star's own weight (0.032 M☉/pc³) is at least 5 times
  Draco's mean stellar density inside its half-light radius. No dwarf-spheroidal verdict on the site moves: the Draco row
  is acceleration-keyed (to be checked by reading the page source), and under the density-keyed reading the bubble
  response caps a star's boost at 3/(1 + 2C_out) ≤ 2.55, below the factor ≥ 10 a dwarf spheroidal needs.
- **E6 (= P5, my guess differs).** None of the sources read today contains the bound. I also guess that none of the
  Barrow-family papers contains the v·∇ step for a laboratory moving through a *local* (galactic) inhomogeneity; they
  will be about a laboratory sitting inside a virialised overdensity tracking or not tracking the cosmological value.
  Clifton, Mota & Barrow 2005 will be the nearest on G (G inside an overdensity against the background value).
  Berengut & Flambaum 2010 stays the precedent for the kinematic step. Fails if any source states gradient × galactic
  motion → laboratory drift for G or for a density-keyed coupling.
- **E7 (top-hat).** Removing the Sun from the top-hat kernel tightens the gas-only bound by a factor 4–7 at 1 pc, by
  1.05–1.3 at 3 pc and by less than 1.03 at 10 pc. The weakest cell in the kernel table (4.1×10⁻³, top-hat 10 pc, HM18)
  does not move by more than 3 %.

## What would matter
- E2 failing (a ≥ 3 pc law changing sides) would mean the headline depends on a convention the page never states.
- E4 holding means the sentence the page owes is not "included or excluded, and the bound each way". It is "the Sun's own
  weight is what makes sub-parsec smoothing pass at all", which changes how the Refracted Gravity note's surviving window
  should be described.

## Not in scope
A new Gaia query (the 11-18 file in /tmp is gone; the in/out comparison needs only the stored numerators). L3 striction
(10-19 finding stands). Any contact with outside authors.
