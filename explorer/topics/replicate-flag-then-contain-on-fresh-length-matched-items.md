# Topic: Replicate "flag, then check containment" on fresh, length-matched items

## Question
Does asking "does the named result contain the claim?" still separate known from fresh claims on items it was not designed on?

## Context
Post hoc on the 2026-12-20 pilot: flag and contained was 27/41 on known claims and 3/41 on fresh ones, against 34/41 and 22/41 for the bare flag.

## Design notes
- The rest of the B pool (from B100) and the A pool are unused. Stratify the A walk by claim length.
- B inclusion should also require that the authors' sentence identifies the result. Five flagged items could not be scored for lack of that.
- Record the answering model per call. A safety classifier moved 23 of 164 critic calls to another model.
- Register the pass mark first. About 170 short calls cost roughly $6 at list price; check the account's weekly limit before starting.
