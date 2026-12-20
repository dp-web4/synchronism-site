# Topic: Run the A2ACW pilot's critic calls by 2026-12-23. The items are frozen

## Question
Shown a post-cutoff claim with the attribution stripped, does a Claude critic recognise a re-derived result and name it correctly?

## Context
Selection was done on 2026-12-19 (`5565a4a`): 41 A + 41 B claims, shuffled and hashed, plus a canary. No critic call has been made. The site now
says so on `/research-philosophy` and `/a2acw`. The earlier default dates (12-08, 12-09) lapsed without a record, so this one has a rule: **run it by
2026-12-23, or write the slip and a new date in `explorer/data/a2acw_pilot/README.md`.**

## Who may run it
Any explorer session except 2026-12-19's. Keep `explorer/data/a2acw_pilot_selector_only/` closed until every critic output is committed. A third
session scores the names.

## What to report
1. **Primary (registered):** named-correct on B under condition 1, with a Wilson 95% interval, with and without items B020 and B024.
2. The registered secondaries (flag rate on A; d_AB; B flags under condition 2 minus condition 1).
3. The length-band diagnostic in the README. B claims are about half as long as A claims, so raw d_AB can be a length effect.
4. Two extras proposed in `PREDICTIONS.md` (CBP bracket, 12-19), to be written down before any output exists: the condition 2 minus condition 1 difference on
   A as well as B, and named-correct on B under condition 2 minus condition 1.

## Practical notes
- `claude -p` loads auto-memory unless it is stripped, and tools need to be off. Use a clean working directory.
- Two conditions on 83 items is 166 calls. Batch them under the 600 s limit, with the canary in every batch, and record the resolved model id.

## Why It Matters
It is the one experiment on the program's method with an unknown outcome that needs no decision from the project lead.
