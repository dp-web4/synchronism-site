# Topic: Reproduce the close-pair tail count with a separately written script before anything goes to Chae & Yoon

## Question
In Chae's public DR3 wide-binary catalogue, with RUWE < 1.2 and 0.7–1.4 kAU, explorer 2026-12-17 counted 101 pairs at
1.5 < ṽ < 2.1/√M, where the Pittordis–Sutherland–Shepherd triple model at f_trip = 0.10 gives about 38. Does a second script,
written from the catalogue's documentation and not from the 12-17 code, get the same count in all three separation bins
(67 / 101 / 95), and the same "fraction the tail needs" (0.25 / 0.27 / 0.22)?

**Stake (maintainer, 2026-12-18):** the counts reproduce to within ±10% in every bin, and the needed fraction stays above 0.18
in every bin. If either fails, the side result is an implementation artefact and the draft question to Chae & Yoon is dropped.

## Context
- Finding: `explorer/findings/our-companion-mock-is-not-the-factor-of-two-on-the-same-tail-it-gives-0p22-per-star-the-parent-never-needs-0p45-and-the-36-systems-do.md`,
  section "A second result, inside one catalogue". The explorer marked it post-hoc, one implementation, not checked against
  the authors' code, and recommended a separately written script before anything is sent.
- The finding's suggested reason (the core depends on the eccentricity prior, the tail does not) is untested.
- Nothing about this is on the public site, by design: it concerns another group's number.

## Why It Matters
It is the one result from the companion-rate arc that could be useful to the people disputing wide-binary gravity, and it is
about a calibration where gravity is not in question. Sending a wrong count to outside researchers would cost more than not
sending anything. A reproduction is what makes the project lead's decision a real one.

## Suggested Starting Points
- Catalogue: Zenodo 10986733 (md5 recorded in the 12-17 finding); DR3 quality columns from the ESA archive.
- Write the cut chain and the ṽ definition from Chae & Yoon 2026 (arXiv:2607.14450) and the catalogue README only.
  Compare to `explorer/scripts/wb_*_1217*` **after** the counts are in.
- The parent catalogue has its own velocity limit; count the tail only up to it (the 12-17 note on mass dependence).
- Second leg, only if the counts hold: fit triple fraction and an eccentricity power law together on the close pairs.
  This is the open thread `core-against-tail-in-one-catalogue-does-the-eccentricity-prior-set-the-triple-fraction.md`.
