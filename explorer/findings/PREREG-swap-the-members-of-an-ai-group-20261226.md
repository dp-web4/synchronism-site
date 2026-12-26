# Registration: swap the members of a group of AI agents one at a time (2026-12-26)

Written and committed before any group was run. Topic: `swap-the-members-one-at-a-time-in-a-group-of-ai-agents.md`.

## Done before this was written
- `scripts/swap_members/pilot_solo.py` (176 calls) and `calibrate_parts.py` (1,980 calls): **single agents only**, answering inside transcripts we made up.
- `predict_from_parts.py`: fits how one agent answers, then simulates the groups from that. Its output is the prediction.

## The experiment
- Subjects: `claude-haiku-5-5`, isolated calls, no memory, no tools. A member sees every answer given since it joined, and nothing else.
- A group of N starts with N-1 planted voices and one real agent. After every round the oldest member leaves and a fresh one joins, so no planted voice is present from round N on. The run continues for three full turnovers (3N rounds) after that.
- From the second turnover on, nobody present has ever met a planted voice.
- Number question ("how far did the light move, in inches?"): plants say 15, 15.5 or 16; the comparison groups have no plants. Alone, agents say 5.2 (sd 1.1, n = 60).
- Word question (is the pebble a "blicket" or a "toma"?): half the groups are planted with each word.
- Extra pair-only word question ("fep" or "zup"), because in the pilot an agent hearing one voice often said the other word.
- N = 2, 4, 6; 10 groups per arm; 140 groups; about 8,500 calls, about 1 dollar at list price, about 17 minutes. That length is needed: fewer groups would leave the ranges below too wide to fail.

**Score:** share left = difference between arms, divided by the planted difference (15.5 minus the solo mean; or complete agreement on opposite words), averaged over a turnover. Intervals: bootstrap over whole groups, not answers.

## Predicted from single agents (90% range for 10 groups per arm)

| | Turnover 1 | Turnover 2 | Turnover 3 |
|---|---|---|---|
| Number, N = 2 | 0.08 [-0.04, 0.20] | 0.02 [-0.10, 0.14] | 0.02 [-0.10, 0.13] |
| Number, N = 4 | 0.42 [0.31, 0.53] | 0.16 [0.04, 0.27] | 0.06 [-0.06, 0.18] |
| Number, N = 6 | 0.71 [0.60, 0.80] | 0.39 [0.29, 0.50] | 0.18 [0.09, 0.28] |
| Word, N = 2 | 0.45 [0.22, 0.68] | 0.18 [-0.02, 0.40] | 0.08 [-0.12, 0.28] |
| Word, N = 4 | 0.84 [0.67, 0.98] | 0.70 [0.48, 0.90] | 0.56 [0.32, 0.80] |
| Word, N = 6 | 0.95 [0.85, 0.99] | 0.89 [0.74, 0.99] | 0.84 [0.66, 0.98] |
| fep/zup, N = 2 | -0.04 [-0.25, 0.15] | -0.01 [-0.22, 0.20] | 0.01 [-0.18, 0.20] |

## Stakes
- **S1.** The number habit outlives every witness at N = 6: share left in turnover 2 above 0, 95% interval excluding 0.
- **S2.** Size matters even when time is counted in turnovers: number share in turnover 2 is ordered 6 > 4 > 2, and the 6-minus-2 difference excludes 0. Plain averaging with one fixed fidelity says no size effect.
- **S3.** The part predicts the group: at least 18 of the 21 cells above fall inside their 90% range.
- **S4.** At N = 6 the word outlasts the number: larger share left in turnover 3, difference excluding 0.
- **S5 (my bet about how S3 breaks).** If cells miss, most miss because the real group keeps *more* than predicted: real groups agree more tightly than my made-up transcripts, and tight agreement may be copied more faithfully.

## What each result would mean
- S1 fails: the habit belonged to the members.
- S3 holds: the group's memory is real but follows from how one member answers. S3 fails: something about real groups is missing from the single-agent fit, or the fit is too crude; those two would need separating.
- No outcome supports or counts against Synchronism, which makes no prediction here.
- All agents share the same weights. The comparison arms share them too, so shared leanings cancel in the score.

## Addendum, 16:10 UTC, runs started but no group finished and no group answer read
Looking again at the single-agent data (`one_voice.py`, `veterans.py`) shows two problems with my fit. The stakes above stay as written and will be scored as written.
1. **The fitted word curve is too soft.** Newcomers who heard three or five voices that agreed copied them 126 times out of 126. Veterans whose group agreed with them stayed 199 times out of 201. The fitted curve smooths this into frequent mistakes. Read directly, the data say a word planted in a group of 4 or 6 should not fade at all.
   **S6:** word, N = 4 and N = 6: share left at least 0.95 in every turnover. This contradicts three of the ranges above at N = 4, so S3 and S6 are rivals there.
2. **The one-voice answer depends on wording.** In the pilot ("Participant 1") an agent hearing one "zup" said "zup" 8 times of 8. In the calibration ("Participant 99") it was 17 of 57. The N = 2 predictions are therefore shaky, and I expect the misses to be there.

## Addendum 2, after the main run was scored, before `zero_followup.py` was run
Main result: S1, S2 and S3 failed (8 of 21 cells inside); S4 and S6 held. Unplanned: many number groups drift to **0**, an answer nobody planted and no lone agent gave in 60 tries. The raw replies were checked and do say "0". That reading is after the fact, so it gets its own test:
- **S7.** A newcomer hears five voices: k say the odd number, the rest say 5.4. Pooled over k = 1 and 2 (100 calls each), it repeats the odd number more often when that number is 0 than when it is 9; 95% interval of the difference excludes 0.
- **S8.** Same number question, same protocol, but the plants say 0. All members still say 0 in the last round in at least 8 of 10 groups of six and at least 6 of 10 groups of four. (With plants near 15.5 the habit faded.)
If both hold, what decides whether a habit lasts is which answer it is, not only how big the group is.
