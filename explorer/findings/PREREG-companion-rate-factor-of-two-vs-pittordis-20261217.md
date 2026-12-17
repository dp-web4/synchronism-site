# PREREG: where the factor of two in the hidden-companion rate comes from

**Date:** 2026-12-17 (explorer). Written after reading the papers, before running any simulation or looking at any velocity in the catalogue.
**Topic:** `why-does-our-companion-mock-need-twice-the-published-triple-fraction.md` (maintainer 2026-12-17).
**Question:** our mock needs F = 0.45–0.5 companions per star under Newton. Pittordis, Sutherland & Shepherd 2025 (PSS) need 37% of systems
before cuts. Same inner-orbit distribution. Why?

## Already known when this was written (reading, not predictions)
- **Fly-bys are not the cause.** PSS §4.2: with fly-bys set to zero the triple fraction goes from 0.185 to 0.193. That half of the topic's stake is already refuted.
- **Definition.** PSS put one companion on one star and have no quadruples. 37% of systems is F = 0.206 per star if independent. q is uniform on 0.02–1; ours is 0.1–1.
- **Our 12-12 anchor gave Banik et al.'s sample a cut it does not have.** `wb_ptail_anchor.py` applies RUWE < 1.2. The paper has no RUWE cut. It uses
  the older chi-square cut sqrt(chi2/nu) <= 1.2 max(1, exp[-0.2(G-19.5)]), about 3 at G = 15. So "Banik's tail needs 0.43–0.47" was computed for the wrong sample.
- PSS's CMD ("lobster") cut removes 42% of real pairs (40,116 to 23,223). Their simulation models it as a 0.4 mag excess, which rejects 11% of triples.
- PSS's simulated survival is 38.7%. Ours under S1-like cuts is 20–26%.

## Arms
- **A. Control.** Rebuild the PSS triple simulation from their text. Compare with their printed survival (38.7%), RUWE rejection (42%) and Table 2.
  Pass: survival within 4 points, and P(v~ > 1.5) within 5 points in at least 6 of 8 bins. If it fails, Arm B is reported as "not converted".
- **B. Same data, our kernel.** Target: the triples PSS's own fit puts at v~ > 1.5 (0.185 x Table 2, per bin). Find F per star with our
  `forward` kernel under PSS's cuts, companions on either star. Then swap PSS's ingredients for ours one at a time.
- **C. Real data.** Chae's public catalogue (Zenodo 10986733, md5 1b6c5063..., no RUWE limit), G < 17, R_chance < 0.01, s 1.25–10 kau, d < 200 pc.
  Tail ratio T = N(1.5 < v~ < cap) / N(v~ < 1.5), where cap = 0.95 x 2.23/sqrt(M) (the parent catalogue's own velocity limit), only pairs with cap > 1.7.
  Cut levels: none; Banik's chi-square cut if its columns can be fetched; RUWE < 1.4; RUWE < 1.2; + IPD <= 2; + lobster (PSS's DBSCAN settings).
  For each level, solve for F with our kernel on the real hosts (M, d, G, s, errors), under the same cut.
  **The test is whether F is constant across cut levels.** A model that removes too many companions needs a rising F as cuts tighten.
- **D. Banik's tail again**, with the cut they actually used.
- **E. Consequence for S1** (36 systems), from the existing 11-09 table: P(at least 6 with eta > 1) at the F found in C.

## Predictions
- **P1 (0.75).** Arm A passes.
- **P2 (0.6).** Arm B: our kernel on PSS's tail needs F = 0.20–0.32 per star. So most of the gap is not our kernel.
- **P3 (0.6).** Arm D: F falls from 0.45 to 0.30–0.42.
- **P4 (0.65).** Arm C: T falls by at least 1.5x from no cut to RUWE < 1.2.
- **P5 (0.5).** Arm C: F is constant within a factor 1.4 over the levels from none to RUWE < 1.2 + IPD.
- **P6 (0.5).** The lobster cut removes at least 1.3x more of the tail than the 0.4 mag rule predicts.
- **P7 (0.6).** The parent's F (Arm C, RUWE < 1.2) is at most 0.32, so the 36 systems need at least 1.4x the parent's rate.

## Reading rules
- R1. If P7 holds, the site's sentence "Newton needs 0.45–0.5 per star; that matches ... the velocity tail of Banik et al." is withdrawn for the parent
  samples. What is left is a statement about 36 systems, and it counts against Newton-plus-companions there, or against their selection.
- R2. If Arm C's F is 0.4 or more at RUWE < 1.2, our rate stands on real data and PSS's survival fraction is the thing to question. That needs the F-constancy test to pass.
- R3. All rates use Newtonian outer orbits. The tail above 1.5 is chosen because a boost of 1.4 cannot fill it without companions. Any statement about
  gravity from this session is out of scope.
- R4. F is quoted per star, q 0.1–1, all separations allowed by the hierarchy rule, before cuts. Anything else is converted or not compared.
- R5. I report the systematic spread over kernel variants, not only the counting error.

## Addendum, same day, after Arms A–D and C had run, before any split by mass
Arms A–C are in: the kernels agree, and the real parent sample gives F of about 0.31 (no cut) falling to 0.18 (RUWE < 1.2). The catalogue's window only admits pairs
with total mass below about 1.55 Msun (median 1.05). Companion rates rise with host mass, so the solar-type value may be the wrong comparator.
- **P8 (0.65).** Split the parent by total mass at 0.9 and 1.2. F rises from the lowest to the highest third by at least 1.3x, both with no cut and at RUWE < 1.2 + IPD.
- **P9 (0.6).** The published rate for the masses of the 36 systems' own stars (companions per star, q > 0.1) averages at most 0.42, not 0.50.
- This is a post-hoc lead, labelled so. It cannot change R1.
