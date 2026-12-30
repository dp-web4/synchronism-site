# PRE-REGISTRATION: whose published theory does the lunar-ranging bound limit? (2026-12-30)

Topic: `which-published-theories-does-the-lunar-bound-actually-limit.md`.
Written before any search today and before any new calculation. The candidate list is from memory.

## The bound
G_eff = G f(rho_s), rho_s = matter density averaged over a length l. Lunar ranging: |d ln G/d ln rho_s| below 1e-9 at 1 pc,
3 to 7e-7 at 10 pc, about 5e-6 beyond 30 pc (2021 limit, smooth disc), for a kernel flat near its centre.
Conditional on: the Sun is not screened, the response is faster than about 83 Myr.

## Counting rule, fixed now
For each theory, from its own paper, answer four questions:
- Q1. Does the strength of gravity (or of the extra force) depend on the **value** of the matter density? Dependence on distance, acceleration, potential or cosmic time does not count.
- Q2. Is that density an **average over a stated or implied region** around the point, larger than about 0.3 pc?
- Q3. Is the averaging a fixed flat-topped kernel or an unspecified "mean density" (counts), or a field's own response (does not count)?
- Q4. Does the theory apply at the Sun, with no screening or exemption for the Solar System in the paper?

Classes:
- **HIT**: yes to all four. The bound applies as printed.
- **CONDITIONAL**: yes to Q1, but the paper leaves Q2, Q3 or Q4 open. Say which.
- **NOT HIT**: no to Q1, or the paper itself fixes an answer that escapes.
A theory is classed only if the defining equation was read in the full text. Otherwise it is "not classed (abstract only)".

## Candidates from memory
1. Refracted Gravity (Matsakos & Diaferio 2016). Already CONDITIONAL (length left open).
2. The kappa-model of Pascoli and Pernas: apparent gravity depends on the mean local density. The likeliest HIT.
3. Baryon-dark matter interactions that make G depend on the local dark matter density (Sakstein, Desmond & Jain 2019).
4. Local limit of nonlocal gravity (Mashhoon and co-workers), with a susceptibility S(x).
5. Palatini f(R) and Eddington-inspired Born-Infeld, where the averaging of density is a known problem.
6. Nonminimally coupled matter-curvature gravity (Bertolami and co-workers).
7. Symmetron models of galaxy rotation (Burrage, Copeland & Millington 2017).
8. Extended MOND (Zhao & Famaey 2012), where a0 varies with environment.
9. Superfluid dark matter (Berezhiani & Khoury).
10. Anything new that the search turns up.

## Second part: error on the 1 pc rate
Using the printed inputs (alpha Cen and Barnard dominate), replace catalogue-recall masses with measured ones, and replace the
smooth stellar background in the denominator with the stars actually inside the kernel. Then propagate errors.

## Predictions
| # | Prediction | Fails if |
|---|---|---|
| T1 | At least one published theory other than Refracted Gravity is a HIT or CONDITIONAL | none is |
| T2 | At most two are clean HITs | three or more |
| T3 | The kappa-model is a HIT | any other class |
| T4 | The Sakstein-Desmond-Jain model answers yes to Q1 but the density is smooth dark matter, so the relevant limit is the smooth-disc one, not 1e-9 | its paper smooths over parsecs with lumps, or it answers no to Q1 |
| T5 | No theory's own paper already states a limit from lunar ranging on its density dependence | one does |
| T6 | Errors in masses, velocities, distances and local density move the 1 pc limit by less than 30% in total | 30% or more |

## What would change the page
- No HIT and no CONDITIONAL apart from Refracted Gravity: the page should say that nobody has proposed such a law.
- A HIT: name it, with the size of its slope at the Sun and the factor by which it exceeds the limit. Any such factor is computed only from the paper's own numbers.
