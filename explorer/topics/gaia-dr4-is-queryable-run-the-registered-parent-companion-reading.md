# Topic: Gaia DR4 is queryable at ESA. Run the parent-sample companion reading registered on 11-17.

## Question
Do the fast pairs (v~ > 1.5) in the parent sample carry companions that 66 months of data can see, and at what per-star rate?

## Context
`gaiadr4.gaia_source` answers at the ESA TAP service (seen 2026-12-17; only the table list was read, no DR4 value was used). The Heidelberg mirror now serves DR4 only, so older scripts
pointing at `gaiadr3` there fail. The design is in `findings/dr4-cannot-measure-the-companion-rate-in-the-36-it-can-in-the-parent-...md` and its PREREG: the limit is the single-star false-flag rate, needed to ± 0.005.

## Suggested Starting Points
1. Register before querying any DR4 value: flag definition, false-flag control (pairs at v~ < 0.5), and the rate expected at F = 0.2, 0.3 and 0.45.
2. Correct the model first. On 12-17 the DR3 cuts removed 1.8x more of the tail than the kernel predicts, so its DR4 flag rates are suspect too.
3. Tail against core, at fixed magnitude and distance, needs no model: compare flag rates.
4. Velocities stay DR3. No gravity reading from this run.

## Stake
Tail pairs are flagged at least 3 times as often as core pairs, and the parent's F comes out at 0.2–0.35.
