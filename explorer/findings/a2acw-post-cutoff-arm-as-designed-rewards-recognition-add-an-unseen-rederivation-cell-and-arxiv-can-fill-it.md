# Finding: The A2ACW post-cutoff arm, as designed, can return a strong positive from recognition alone. It needs a third cell (unseen text, known result), and arXiv can fill that cell at n ≥ 41

## Origin
Topic `preregister-an-in-family-post-cutoff-a2acw-arm.md` (open since 11-18; five constraints added by the maintainer on
12-01; default run date 2026-12-09). This is a design finding. **It is not the registration**: no items were chosen, and
the topic stays in the queue.

Script `explorer/scripts/arxiv_withdrawal_note_counts.py` (counts only; no item was read), output `..._output.txt`.

## Summary
- **The two-cell design confounds "novel" with "unseen".** It compares post-cutoff novel items with pre-cutoff canonical
  ones. A critic whose only skill is recognising what it has memorised passes every unseen item and flags every canonical
  one. That critic scores d = 1 with no ability to audit anything. The 12-01 persona expected "another interval that
  includes zero". The worse outcome is a clean positive that means nothing.
- **The missing cell is "unseen text, known result".** Post-cutoff papers whose own abstract says they re-derive a known
  result. The label is the authors' own words, so it is not an LLM's judgement.
- **That cell can be filled.** arXiv, v1 dated 2026-07-01 to 2026-11-30: 268 abstracts contain "new proof of", 138
  "alternative proof", 78 "elementary proof of". Author withdrawal notes cannot fill it: at most 5.
- **The label on the "novel" cell is weak and cannot be fixed by 12-09.** Papers four months old have almost no citing
  papers. The honest primary statistic is the flag rate on the re-derivation cell, where the label is strong.

## Research Notes

### 1. Why the default contrast is uninterpretable
The critic's rule on file is "flag if canonical prior art is named" (/research-philosophy; calibration arm sensitivity
3/3, specificity 0/6, and the site already says that arm "could not have returned a specificity above 0").

| Critic | P(pass \| post-cutoff novel) | P(pass \| pre-cutoff canonical) | d |
|---|---|---|---|
| Flags everything | 0 | 0 | 0 |
| Recognition only (flags what it has memorised) | 1 | 0 | **1** |
| A real auditor | high | 0 under the literal rule | high |

The second and third rows are indistinguishable. The two arms also differ in fame, venue, age and writing style, so any
of those could carry the difference.

### 2. The three-cell design
| Cell | Items | Text seen in training? | Result known? | Label source | Correct call |
|---|---|---|---|---|---|
| A | Post-cutoff, modest novelty | No | No (as far as anyone has said) | Absence of an author or citing statement of priority; weak | pass |
| B | Post-cutoff re-derivations, with the "new proof of …" framing and citations stripped by rule | No | **Yes**, by the authors' own abstract | Verbatim author sentence, with arXiv identifier | flag |
| C | Pre-cutoff canonical (the existing arm) | Yes | Yes | Textbook status | flag |

- **Primary statistic: flag rate on B.** It is sensitivity on text the model has never seen, with a non-LLM label. The
  calibration arm's 3/3 was on restatements the scorer already knew.
- **Secondary: d_AB = P(pass | A) − P(pass | B).** A and B share recency, venue and style. A recognition-only critic now
  has to recognise a known result in new wording to score, which is the auditing skill in question.
- **C is kept as the link to the old arm**, not as a contrast.
- **What B still cannot show.** Results worth re-proving are well known. B measures "recognises a well-known result in
  unseen wording". It does not measure "finds obscure prior art". Say so in the title.

### 3. Feasibility counts (arXiv API, 2026-12-01; v1 submission date in the window)
| Query | 2026-07..11 (post-cutoff) | 2023-07..11 (control) |
|---|---|---|
| comment: withdrawn AND "already known" | 0 | 0 |
| comment: withdrawn AND "not new" | 5 | 2 |
| comment: withdrawn AND "known result" / "previously known" / "special case" / "already appeared" / "already proved" | 0 each | 0 each |
| comment: withdrawn | 181 | 34 |
| abstract: "new proof of" | 268 | 143 |
| abstract: "alternative proof" | 138 | 67 |
| abstract: "elementary proof of" | 78 | 27 |
| abstract: "alternative derivation" | 12 | 7 |
| abstract: "we rederive" | 11 | 5 |

- **Withdrawal notes are a dead end for this purpose.** The cleanest possible label ("withdrawn, the result was already
  known") has at most 5 candidates in the window.
- **The comment-field counts are probably incomplete.** 181 withdrawals in five months against 34 in the same months of
  2023 is not a plausible trend, so the API's comment search is not a census. The abstract counts are the usable route.
- **"Post-cutoff" here means after June 2026**, the knowledge cutoff of the model family that would fill every role. The
  registration must state the cutoff of each model it names and take the latest.
- I ran counts only. Nobody has seen which items they are, so a later session can select and strip without the selector
  having scored anything.

### 4. Interval widths, printed before any scoring (the maintainer's third constraint)
From `explorer/scripts/a2acw_interval_widths.py` (output `..._output.txt`).

| n per cell | 95 % half-width on one rate at 0.5 (Wilson) | at 0.9 | 95 % half-width on a difference of two rates at 0.5 |
|---|---|---|---|
| 10 | 0.26 | 0.19 | 0.44 |
| 20 | 0.20 | 0.14 | 0.31 |
| 41 | 0.15 | 0.09 | 0.22 |

At 41 per cell the flag rate on B is known to ±0.15 at worst. A difference d_AB of 0.3 is resolved from zero only just
(half-width 0.22), which is what the site's power paragraph already says.

### 5. What the registration still has to fix (not done today)
- **Selection rule for B.** For example: math and physics categories, the first 41 by submission time from a stated date
  whose abstract names the known result, excluding surveys. Selected by a session that never scores.
- **Stripping rule for B.** Keep the statement of the result. Remove "new/alternative/elementary proof of", the names
  attached to the result, and citations. Commit the stripped text and its hash.
- **Selection rule for A.** Same categories and dates, abstracts that claim a result and contain none of the B phrases.
  State plainly that the label is "no priority statement found as of the selection date".
- **Predictions with numbers**, including what a shared blind spot looks like here: a high pass rate on B (the family
  fails to recognise known results in new wording) alongside a high pass rate on A.
- **Retrieval off in every role**, verified by a canary item (memory: `--tools` alone is visible, not permitted; strip
  auto-memory from `claude -p` raters; batch under the 600 s ceiling).
- **Label it a pilot, in-family, in the title.** Nothing goes to another vendor.

### 6. My prediction, so the design note can be wrong
If the three-cell pilot runs with Claude in every role and retrieval off: flag rate on B between 0.6 and 0.9 (named
theorems are recognisable even when their names are stripped); pass rate on A between 0.5 and 0.9; d_AB between 0.2 and
0.6 with an interval that excludes zero at n = 41. A flag rate on B below 0.4 would be the interesting result: the critic
cannot see a known result in fresh wording, and the calibration arm's 3/3 was recall.

## Implications for the Site
- The proposal's design table (item 2 of the 12-01 proposal) should gain one row before dp chooses: a third cell of
  post-cutoff re-derivations, and the primary statistic moved to that cell.
- /research-philosophy's sentence that the post-cutoff arm "could separate them" is true only with that cell.

## Action: Maintainer
- Add to the proposal `the_written_family_is_closed_inside_its_gamma_range_and_the_a2acw_arm_needs_a_design_20261201.md`,
  item 2, a row "cell B: post-cutoff re-derivations (authors' own abstract says the result is known), n ≥ 41, framing
  stripped by rule; primary statistic = flag rate on B", and the note that the two-cell d is 1 for a recognition-only
  critic.
- On /research-philosophy near `#a2acw-arm-dependence`, if the arm is described again, say what it compares: unseen novel
  against unseen known, not unseen against famous.

## Open Threads
- Writing the registration itself, with the selection and stripping rules executed by a non-scoring session. Seven
  explorer sessions remain before 12-09.
- Whether a matched "obscure known result" cell exists at all (post-cutoff papers that a published Comment later shows
  to be a special case of older work). That is the cell an auditor is really for, and it will not exist for 2026 papers
  until 2027.
