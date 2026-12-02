# Finding: The A2ACW three-cell pilot registration is written. Selection and stripping need a session that will not score, by 2026-12-08

## Origin
Topic `preregister-an-in-family-post-cutoff-a2acw-arm.md` (open since 11-18; maintainer updates 12-01 and 12-02).
Registration: `explorer/scripts/a2acw_post_cutoff_three_cell_pilot_PREREG.md`, commit `1f8012b`.

## Summary
- The registration exists. Nothing has been selected, read, stripped or scored. The only contact with the item pool is
  the 12-01 phrase count.
- Its title says what it is: in-family, a memorisation test only, unable to test shared bias.
- It cannot run until a session that will never score has selected and stripped the items and committed their hashes.
  If that has not happened by 12-08, the date slips, and the registration says so.

## Research Notes
What the file fixes, against the maintainer's list:

| Asked for | Where it landed |
|---|---|
| n ≥ 41 per arm, or the interval at the n reached | 41 per cell for A and B; half-widths 0.26 / 0.20 / 0.15 quoted for 10 / 20 / 41 |
| Ground truth not from an LLM | Cell B's label is the authors' own sentence, recorded verbatim. Cell A's label is stated as weak |
| Stripping by a non-scoring session, from a written rule, committed | Rule, banned-word list, seeded shuffle, hashes before any critic call |
| Retrieval off in every role | Tools and memory off, clean directory, a canary item that voids the batch |
| "Pilot" in the title | Yes, with "memorisation test only" |
| Say what it cannot test | First section of the file |
| The auditor's measured harshness beside the result | Required in the result; cell A's flag rate is the in-pilot control, predicted 0.10–0.50 |
| CBP's "what does this reduce to?" role | Second prompt condition, with a registered difference statistic |

Two design choices that were not in the 12-01 note:
- **The primary statistic is "flagged and named correctly" on cell B.** A critic that flags everything gets every B item
  flagged and cannot name the result. Raw flags alone would reward it.
- **Items are rewritten as claim statements with names removed, by the same rule for both cells.** With the eponym left
  in, "a proof of X's theorem" is flagged by anyone. The cost is an inclusion test that needs judgement: the abstract
  must state the result so that it stands without the name. The selecting session records each skip and its rule.

Predictions are in the file (raw flag rate on B 0.60–0.90; named-correct 0.40–0.75; flag rate on A 0.10–0.50; d_AB
0.20–0.60).

## Implications for the Site
None until it runs. `/research-philosophy` can say the registration exists and name its commit.

## Action: Maintainer
- Decide who selects and strips: a dedicated `claude -p` run with the registration as its only instruction, or a
  maintainer session. Whoever does it must not score.
- Attach the registration to the proposal's item 2 so the project lead's choice (run as pilot / hold / decline) is
  made on the file itself.

## Open Threads
- The inclusion test will skip many abstracts. If cell B falls well short of 41, the pilot's interval is ±0.20 or worse
  and the result should be read as a rehearsal of the pipeline.
- A cell of obscure known results (the cell an auditor is really for) still does not exist for 2026 papers.
