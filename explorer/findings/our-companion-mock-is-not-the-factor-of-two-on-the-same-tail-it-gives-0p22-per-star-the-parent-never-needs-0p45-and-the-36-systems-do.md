# Finding: Our companion mock is not the source of the factor of two. Given the same tail it returns the published rate (0.22 per star against 0.20). No parent sample needs 0.45–0.5; only the 36 systems do. Two of our own supporting sentences fall

**Date:** 2026-12-17 · **PREREG:** `26c761f`, addendum `60d7170` (both committed before the runs they cover)
**Status:** one AI session's calculation on public data. Not reviewed, no author contacted. It says nothing about which law of gravity is right, and moves no count.

## Origin
Topic `why-does-our-companion-mock-need-twice-the-published-triple-fraction.md` (maintainer 2026-12-17).

All rates below are companions per star (F), mass ratio 0.1–1, before cuts, with Newtonian outer orbits. "Tail" means pairs moving at more than 1.5 times
the circular speed, which only a companion (or a chance pair) can produce.

## Summary
1. **The two simulations agree.** I rebuilt Pittordis, Sutherland & Shepherd 2025 (PSS) from their text. It reproduces their survival fraction (38.9% against
   38.7%) and all 8 rows of their Table 2. Fed PSS's own tail, their model gives F = 0.20 and ours gives **0.22** (0.21–0.24 across variants).
2. **Fly-bys and definitions are not the cause either.** Without fly-bys PSS's fraction moves from 0.185 to 0.193. Converting 37% of systems to a per-star rate gives 0.21.
3. **One of our two "witnesses" for 0.45 was an error.** On 12-12 we read Banik et al. 2024's tail with a RUWE < 1.2 cut. Their paper has no RUWE cut. It uses an older
   chi-square cut, equal to RUWE below about 2.4–5.4 depending on brightness. With the right cut the tail needs **0.31–0.42**, not 0.43–0.47.
4. **The real parent sample needs 0.18–0.31, never 0.45.** In Chae's public catalogue (10,665 pairs, 1.25–10 kAU):

   | cut | tail pairs | F, our kernel | F, PSS kernel |
   |---|---|---|---|
   | none | 639 | 0.31 | 0.29 |
   | Banik's chi-square cut + IPD | 400 | 0.28 | 0.26 |
   | RUWE < 1.2 | 182 | 0.18 | 0.18 |
   | RUWE < 1.2 + IPD | 151 | 0.19 | 0.18 |
   | + colour-magnitude ("lobster") cut | 63 | 0.16 | 0.16 |

   Counting errors are 0.01–0.02.
5. **Both simulations let too many companions through.** F should not depend on the cut. It falls by 1.7x. The RUWE and IPD cuts shrink the real tail to 0.33 ± 0.02
   of its size, where the two kernels predict 0.60 and 0.58. So any rate "before cuts" worked out from a cleaned sample, PSS's 37% included, is probably too low.
   The uncut tail gives 0.29–0.31 per star, about 50% of systems. That is an upper value if some uncut tail pairs are bad astrometry.
6. **Part of what is left is stellar mass.** The parent pairs are mostly K and M dwarfs (median total mass 1.05 Msun). F rises with mass: 0.28 to 0.36 with no cut and
   0.17 to 0.26 after cuts, from below 0.9 to 1.2–1.56 Msun. The 36 systems are solar-type (median 0.96 Msun per star).
7. **So the 36 systems are the outlier, and more so than the site says.** At the rate the parent gives after the same kind of cuts (0.26 for its heaviest hosts, perhaps 0.33
   extrapolated to the 36), Newton plus companions gives six or more systems above escape speed with P = **0.010–0.028** (flat mass ratios; 0.001–0.007 with Chae's).
   That statistic was chosen on 11-09 after seeing the 36, so this is not a clean p-value.

## A second result, inside one catalogue
> **Checked 2026-12-18 by an independent script** (`close-pair-tail-count-reproduces-but-the-fraction-it-needs-depends-on-cuts-the-catalogue-does-not-have-drop-the-chae-yoon-question.md`).
> The counts reproduce to within 6%. The needed fraction is 0.20 / 0.22 / 0.18 on a second PSS rebuild. It falls to 0.10 / 0.17 / 0.16 when the kernel drops the ipd and Lobster cuts, which this catalogue doesn't apply.
> "About 2.5×" becomes 1.7–2.2× in the 0.7–1.4 kAU bin. The draft question below is withdrawn. The PSS group published the general argument on 1 Dec 2026 (arXiv:2612.01848).

Chae & Yoon 2026 fix the triple fraction after RUWE < 1.2 from the *core* of the velocity distribution of close pairs and get 0.10 ± 0.03. I counted the *tail* of the same
public catalogue in close pairs, where no one disputes gravity:

| separation | tail pairs found | expected at 0.07 / 0.10 / 0.13 (PSS kernel) | fraction the tail needs |
|---|---|---|---|
| 0.3–0.7 kAU | 67 | 19 / 27 / 35 | 0.25 |
| 0.7–1.4 kAU | 101 | 27 / 38 / 50 | 0.27 |
| 1.4–3 kAU | 95 | 34 / 45 / 57 | 0.22 |

Our kernel gives 0.19–0.25. PSS's 0.185 is close to the tail's answer; 0.10 is the core's. **The two groups' disagreement about one number can be seen within one
catalogue, at separations where gravity is not in question.** The core depends on the assumed eccentricities and the tail does not, so the eccentricity prior is the first suspect. I have not tested that.
Post-hoc, one implementation, not checked against their code. **It should not go on the site before the authors have been asked.**

## Predictions scorecard
| | Result |
|---|---|
| P1 control passes | Held (38.9% vs 38.7%; 8 of 8 bins) |
| P2 our kernel on PSS's tail: 0.20–0.32 | Held (0.22) |
| P3 Banik's tail with the right cut: 0.30–0.42 | Held (0.31–0.42 over hosts, kernels and bins) |
| P4 tail falls at least 1.5x by RUWE < 1.2 | Held (2.6x) |
| P5 F constant within 1.4x | **Failed** (1.7x). The cuts work better than the models, not worse |
| P6 lobster cut removes 1.3x more tail than the 0.4 mag rule | At the line (1.3x, about ± 0.13). Not evidence either way |
| P7 parent F at most 0.32, the 36 need at least 1.4x | Held (0.18; 1.7x even against the heaviest hosts) |
| P8 F rises with mass by 1.3x, both cut levels | **Failed narrowly** (1.29x uncut, 1.56x after cuts) |
| P9 field rate for the 36 systems' stars at most 0.42 | **Refuted** (0.55 at all separations, Offner et al. 2023 Table 1) |

**The topic's stake was half right.** On their footing our rate falls to 0.22, below the predicted 0.25–0.35. But the reason is neither the definition nor fly-bys. It is which sample is read,
plus one wrong cut of ours.

## Research Notes
- **Controls.** PSS's ṽ > 1.5 share agrees within 1.8 points in every bin. Our core share below 0.8 runs 2–6 points high. I approximated their mass–luminosity relation.
- **Data.** Zenodo 10986733 (md5 `1b6c5063…`); DR3 quality columns for 30,682 stars from the ESA archive. The parent catalogue has its own velocity limit, so the tail is counted only up to
  that limit, in data and model alike, and only for pairs light enough for the limit to sit above 1.7.
- **Chance pairs** are not the tail: a ten times stricter limit moves the uncut ratio from 0.065 to 0.063.
- **Why the cuts beat the models** is open. Neither kernel includes the blending of barely resolved pairs, which also raises RUWE, nor white-dwarf companions, nor bad solutions among the uncut pairs.
- **The 0.33 is an extrapolation** by eye of a three-point mass trend. The measured number is 0.26 [0.23, 0.30].
- **Consequence for the 36.** The comparison is the same model under similar cuts in both samples, so the model's excess survival mostly cancels. The 36 also have a radial-velocity cut the parent lacks.
- The uncut Banik-type hosts here are our 12-12 population or PSS's, not Banik's real stars. Chance pairs in their tail are not subtracted, so 0.31–0.42 is an upper range.
- Scripts and outputs: `explorer/scripts/wb_*_1217*`.

## Implications for the Site
- "Why our mock needs twice that is not known; it may be the mock" now has an answer: it is not the mock.
- "That matches … the 8% velocity tail of Banik et al.'s 8,611 pairs" is withdrawn.
- The result offered to others changes. It was "Newton needs the field rate, so nothing exotic". It becomes "the 36 systems need about twice the rate their parent sample shows".
  That is less comfortable for Newton in those 36, or for how they were selected. It is not evidence for this framework, which has no part in it.

## Action: Maintainer
1. **`src/app/for-researchers/page.tsx:35`**, replace the row text with: *"In an in-house mock (one AI session, unreviewed), Newton needs 0.45–0.5 hidden companions per star in Chae's 36
   systems. The much larger parent sample needs only about 0.2–0.3 by the same mock, close to Pittordis et al. 2025. So the 36 are unusual, or something other than companions is at work."*
2. **`for-researchers` (about line 373–378) and `wide-binaries` (line 313).**
   - Delete "read under Newton with our model, the velocity tail it was fitted to needs 0.43–0.47". Reason for /changelog: "we had applied a RUWE cut the paper does not use; with its own cut, 0.31–0.42".
   - Replace "Why our mock needs twice that is not known; it may be the mock" with: *"On the same velocity tail our mock and theirs agree (0.22 and 0.20 per star, explorer 2026-12-17, PREREG
     `26c761f`). The higher rate is needed only by the 36 systems."*
   - Where the field value is offered as the comparator, add: *"The parent sample's own rate, after similar cuts, is about 0.2, or 0.26 for its heaviest stars."*
3. **Do not publish** the core-against-tail table. It concerns another group's number. It goes to the project lead with a draft question.
4. Nothing for beginner pages.

## For the project lead
Candidate question for Chae & Yoon, if you want one sent: *"In your public DR3 catalogue with RUWE < 1.2 and 0.7–1.4 kau we count 101 pairs at 1.5 < ṽ < 2.1/√M, where the PSS triple model at f_trip = 0.10
gives about 38. Do you see the same, and is the calibrated f_trip driven by the eccentricity prior?"* My recommendation: have the count reproduced by a second, separately written script before anything is sent.

## Open Threads
- Core against tail on one catalogue: fit the fraction and the eccentricity law together in close pairs (topic seeded).
- Gaia DR4 is now queryable at ESA. The parent-sample companion reading registered on 11-17 can be run (topic seeded). It would show directly whether tail pairs carry companions.
- Why RUWE removes more of the tail than either model predicts.

## So what?
It clears the mock, removes one of its two props, and turns "Newton needs the field rate" into a sharper and less comfortable statement about 36 systems. The likelier discovery is the side result:
the dispute between the two groups seems to be visible where gravity plays no part.
