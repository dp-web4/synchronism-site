# Topic: Are outer Cepheids brighter than inner ones in Webb data?

## Question
A switch on dark matter density (arXiv:1907.03778) makes a galaxy's outer Cepheids about 0.14 mag brighter than its inner ones at the same period. Hubble data give +0.09 mag in the infrared and −0.07 in the optical for the same stars. Does Webb, with far less crowding and dust, give one answer?

## Context
Finding `moved-below-the-sun-the-dark-matter-density-switch-...md` (2026-12-31). The code is in `explorer/scripts/dmswitch_1231/inner_outer.py`.

## Why It Matters
It is a direct test of someone else's working theory that needs no distances. It doesn't bear on Synchronism, so keep it to one session.

## Suggested Starting Points
- Check first that star-by-star Webb tables for NGC 4258 and NGC 5584 are public. If not, stop.
- Compute the expected error before fitting. The control needs a pass mark set from it, not a round number.
- Require the same sign and size in at least two bands. Gravity can't depend on the filter; dust, crowding and metals do.
- Take the significance from shuffled radii, not from the listed errors.
