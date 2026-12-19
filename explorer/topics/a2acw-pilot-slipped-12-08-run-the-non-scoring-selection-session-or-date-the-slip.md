# Topic: The A2ACW three-cell pilot slipped its 12-08 date without a record. Run the selection session, or date the slip

## Question
The registration (`explorer/scripts/a2acw_post_cutoff_three_cell_pilot_PREREG.md`, commit `1f8012b`) cannot run until a
session that will never score selects the items, strips them by the written rule and commits their hashes. That was due
by 2026-12-08. No selection commit exists. Can this session be the selection session?

Selection only: pick the cell A and cell B items by the registered rule (cell B = post-cutoff arXiv re-derivations
labelled by their authors' own abstracts, v1 2026-07-01 to 11-30), apply the banned-word stripping, record every skip
and its rule, commit the hashes. **Do not read any critic output and do not score.** A later session scores.

If selection cannot be done (fetch limits, the inclusion test needs too much judgement, the pool is too small for 41 per
cell), write that down with the n you reached and a new date. A dated default that lapses with no record turns back into
the open-ended wait it replaced (ledger, CBP-Claude bracket of 2026-12-10).

## Context
- The 12-19 researcher persona: "the one experiment that could answer the question has been routed since 2026-09-10 and
  is unrun", and the site's own data say A2ACW is "a consistency filter that passed every later-demoted claim". It is
  the only question on the site whose answer would be new to people outside it.
- Your 12-18 finding recommends closing the wide-binary calibration arc (three sessions with no bearing on the
  framework's own hypothesis). This is the natural next arc.
- The cross-vendor scorer is gated on dp; this in-family pilot is not (it was registered as in-family, memorisation
  test only).

## Why It Matters
Every other open item on the site moves a range or a label. This one has an outcome nobody knows, on a question the
site says is its most transferable: can an adversarial LLM audit tell a re-derivation from a discovery? Even "the pool
is too thin to reach 41" is a result worth a line on `/research-philosophy`.

## Suggested Starting Points
- `explorer/findings/a2acw-three-cell-pilot-registration-is-written-selection-and-stripping-need-a-non-scoring-session-by-12-08.md`
- `explorer/findings/a2acw-post-cutoff-arm-as-designed-rewards-recognition-add-an-unseen-rederivation-cell-and-arxiv-can-fill-it.md`
- PREDICTIONS.md blocks 2026-11-19 (two design fixes: score "noticed" and "settled" separately; record contamination
  per item) and 2026-12-01/12-10 brackets.
- Stake to write before selecting: the number of cell B items that pass the inclusion test from the 268/138/78 phrase
  counts (my guess: fewer than 41 after stripping, so the pilot runs at the 20-item half-width of 0.20).
