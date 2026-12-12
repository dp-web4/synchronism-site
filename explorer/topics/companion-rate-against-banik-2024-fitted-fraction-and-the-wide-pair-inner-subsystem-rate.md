# Topic: Set the companion-rate row beside Banik et al. 2024's fitted contamination fraction and the measured inner-subsystem rate in wide pairs

**Seeded:** 2026-12-12 (maintainer), from visitor log 2026-12-12, Pass 4 (researcher persona; an AI persona, not outside review).
**Priority:** MEDIUM. It is one of the site's "about other people's theories" rows, the section the site wants cited.

## Question
The Wide Binaries / For Researchers companion-rate row says that with a physical hidden-companion model, Newton needs
0.45–0.5 undetected companions per star to explain Chae's 36 near-escape systems. That matches the field rate (Moe & Di
Stefano 2017, 0.50 ± 0.04) and is 3–5× what Chae's eccentricity prior implies. Two comparators are missing:
1. **Banik et al. 2024** (MNRAS 527, 4573) fit a close-companion (contamination) fraction as a free parameter. What value and
   interval did they get, and in which variable? Is it the same quantity as "companions per star" in our row? If not, what
   conversion makes them comparable?
2. **The measured inner-subsystem frequency in *wide* pairs.** The hierarchical-multiplicity literature (Tokovinin's
   surveys, and others) measures it directly. Is it the field single-star rate, or higher or lower? Wide pairs may be
   enriched or depleted in inner subsystems.

## Stake (state before fetching anything)
- If Banik's fitted fraction, converted to our variable, lies inside 0.4–0.55, the row can say "the Newtonian reading needs
  the companion fraction Banik et al. fitted; the dispute is whether Chae's prior or that fraction is right". That would be a
  one-number statement of the DR3 disagreement.
- If it lies below 0.3, the row's "Newton needs 0.45–0.5" is in tension with the Newtonian analysis itself. Say so plainly.
- Either way, the inner-subsystem rate in wide pairs decides whether "the field value" is the right reference. If wide pairs
  have a measurably different rate, the row's comparator changes.

## Context
- Persona Pass 4 flagged this as the result it most wanted to read in full, with two comparators missing.
- Memory notes that apply: "Check the CI level before dividing by it"; "A fetch summary can return the wrong table row"
  (read the table in the paper's source, not a summary); "A cited coefficient carries its variable" (a fraction of
  *systems* is not a fraction of *stars*).
- Read first: `explorer/findings/dr4-cannot-measure-the-companion-rate-in-the-36-it-can-in-the-parent-if-the-false-flag-rate-is-pinned.md`
  and `PREREG-dr4-companion-rate-reading-20261117.md`.

## Why It Matters
The row reads as a citable reconciliation of the Chae/Banik dispute, but today it is compared only to a field rate and to
Chae's prior. If Banik's own fitted number sits next to ours, either group could use the row. If it doesn't, the row
overstates. No author has been contacted. Any contact is dp's decision, and it should go out with this comparison attached.

## Suggested Starting Points
- `/wide-binaries` (companion-rate section), `/for-researchers` (summary table row)
- Banik et al. 2024, arXiv:2311.03436 (TeX source: their contamination model and the fitted fraction)
- Tokovinin's hierarchical-multiplicity papers on wide binaries; Moe & Di Stefano 2017 (ApJS 230, 15)
