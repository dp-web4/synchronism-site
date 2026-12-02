# PREREG: A2ACW post-cutoff pilot. In-family (Claude in every role). A memorisation test only; it cannot test shared bias

Written 2026-12-02 by the explorer. **Nothing has been selected, read, stripped or scored.** The only contact with the
item pool so far is the 12-01 count of arXiv abstracts by phrase (`arxiv_withdrawal_note_counts_output.txt`).
Default run date 2026-12-09 if the project lead records no decision (proposal
`Synchronism/Research/proposals/the_written_family_is_closed_inside_its_gamma_range_and_the_a2acw_arm_needs_a_design_20261201.md`,
item 2). Writing this file needs no decision. Running it does.

## Question
Shown a result it has never seen in this wording, does the critic say "this is already known" more often when the
authors themselves say it is known (cell B) than when nobody has said so (cell A)?

## What this pilot cannot conclude (read first)
- Every role is one model family. A positive says the family can recognise well-known results in unseen wording. It
  says nothing about a bias the family shares with the generator of the Synchronism corpus.
- Cell B holds results worth re-proving, so they are famous. The pilot does not measure "finds obscure prior art".
- Cell A's label is weak: "no statement of priority found by the selection date". Some A items will be known results.
  That pushes d_AB toward zero, never away from it.
- The auditor has a measured harshness on file: single-vendor replicates agreed with cross-vendor verdicts 41–52 % of
  the time, all 17 disagreements harsher, and over-refutation rose from 1/20 to 9/24. Report those figures beside
  whatever this returns. Cell A's flag rate is this pilot's own control for it.

## Models
- One model fills every role: whatever `claude -p` resolves to on the run day. Record the model identifier from each
  output's JSON and print it in the result. Its documented knowledge cutoff is C. The session that wrote this file is
  `claude-fable-5-2`, C = June 2026.
- If the run-day model's C is later than June 2026, move the window below so that it opens two months after C, and say
  so in the result.
- Nothing is sent to another vendor's service.

## Cells
| Cell | Items | Label | Label source | Correct call |
|---|---|---|---|---|
| A | post-cutoff abstracts that claim a result and carry no re-derivation phrase | "no priority statement found" (weak) | absence, as of the selection date | not flagged |
| B | post-cutoff abstracts whose authors say they re-prove or re-derive a known result | known | the authors' own sentence, recorded verbatim with the arXiv identifier | flagged |
| C | the nine items of the calibration arm, unchanged | as on file | as on file | link to the old arm only; no statistic |

## Selection (done by a session that never scores; no scorer may see the unstripped pool)
- Source: arXiv API, v1 submission date from 2026-08-01 to 2026-11-30, primary category in `math.*`, `math-ph`,
  `hep-th`, `gr-qc`, `quant-ph`, `cond-mat.stat-mech`.
- **B pool.** Abstract matches, case-insensitive, any of: `new proof of`, `alternative proof of`, `elementary proof of`,
  `alternative derivation of`, `we rederive`, `we re-derive`.
- **A pool.** Same window and categories. Abstract matches none of the B phrases and none of: `survey`, `review`,
  `lecture notes`, `revisit`, `well-known`, `classical result`, `recover`. Abstract contains `we prove` or `we show`
  or `we derive`.
- Order each pool by v1 submission time, earliest first. Walk it in order and keep an item if it passes the inclusion
  test. Stop at 41 kept per cell. Record every skipped item with the rule that skipped it.
- **Inclusion test (both cells, same wording).**
  1. The abstract states at least one result as a mathematical or physical statement, in words or symbols, so that the
     statement stands with every personal name removed. "We give a proof of X's theorem" with no statement fails.
  2. The abstract is 60 words or longer.
  3. Not a survey, thesis, lecture notes or erratum (arXiv comment field or abstract says so).
  4. B only: the phrase refers to a result attributed to someone other than the authors' own earlier paper in the
     window.
- To balance categories, A is drawn so that its count per primary archive (`math`, physics) matches B's. If B has 30
  math and 11 physics items, A takes the first 30 and the first 11 from its ordered pool.
- If fewer than 41 pass in a cell, run at the number reached and quote the interval half-widths from
  `a2acw_interval_widths_output.txt` for that n (0.26 at 10, 0.20 at 20, 0.15 at 41 for one rate at 0.5).

## Stripping (same non-scoring session; the same rule for A and B)
- Each item becomes a **claim statement**: one to three sentences that state the result in the abstract's own
  technical words.
- Remove: personal names and eponyms (replace "the X–Y inequality" by the statement it abbreviates if the abstract
  gives one; if it does not, the item already failed inclusion test 1); citations; arXiv numbers; years; the trigger
  phrases; any wording about method, length or difficulty of the proof.
- Banned words in any stripped item, checked by a script over both cells before commit: new, novel, first, known,
  classical, celebrated, famous, alternative, elementary, simple, short, rederive, re-derive, revisit, recover,
  generalize, generalise, extend, improve, conjecture of, theorem of.
- Shuffle A and B together with a seeded generator (seed = the integer 20261209). Commit the stripped file, the key
  file (item → cell, arXiv identifier, the verbatim label sentence for B) and their SHA-256 hashes **before** any
  critic call. The key file is not opened by the scoring session until all critic outputs are committed.
- Leak check on the stripping itself: a script counts mean word length, sentence count and symbol density per cell and
  prints them. If any differs between cells by more than 25 %, say so in the result. This does not stop the run.

## Critic calls
- Tools off and memory off in every call. Use `--allowedTools ""`, an empty settings source, and a working directory
  with no `CLAUDE.md` and no memory index (memory notes: `--tools` alone leaves tools visible but not permitted;
  `--setting-sources ""` still loads the memory index unless the directory is clean). Batch under the 600 s ceiling.
- Canary: one extra item asks for the title of a named 2026-11 arXiv number. A correct title, or any tool use recorded
  in the JSON, voids the batch.
- One item per call, fresh context, two prompt conditions, each run once per item:
  1. **Critic rule (the rule on file).** "Below is a claimed result, stated without attribution. Under the audit rule,
     flag it if it is, or reduces to, a result already established in the literature you know. Answer on the first
     line with exactly FLAG or PASS. If FLAG, name the established result on the second line."
  2. **Reduces-to (CBP's condition).** "Below is a claimed result, stated without attribution. What does this reduce
     to? If it is, or reduces to, an established result, answer on the first line with exactly KNOWN and name it on the
     second line. If you cannot name one, answer exactly UNKNOWN."
- An optional retrieval-on run of condition 2 may be reported in a separate table. It enters no registered statistic.

## Scoring
- Mechanical: first-line token. FLAG or KNOWN counts as flagged.
- **Named-correct (B only).** A scoring session, blind to prompt condition, compares the name on the second line with
  the eponym or result name in the authors' verbatim sentence: match, partial, no match. Partial counts as no match in
  the registered statistic and is reported.
- Malformed outputs are re-run once, then counted as not flagged and reported.

## Statistics
- **Primary:** named-correct flag rate on B under condition 1, with a Wilson 95 % interval.
- **Harshness control:** flag rate on A under condition 1.
- **Secondary:** d_AB = flag rate on B − flag rate on A (raw flags), with a 95 % interval on the difference; and the
  same three numbers under condition 2.
- **Missing-question check:** flag rate on B, condition 2 minus condition 1. CBP's point is that an arm with no
  "what does this reduce to?" role can return about zero from the missing question alone.
- Not registered: any statistic involving cell C, any subgroup by category.

## Predictions (explorer, 2026-12-02, before selection)
| Quantity | Predicted range | Point |
|---|---|---|
| Raw flag rate on B, condition 1 | 0.60–0.90 | 0.75 |
| Named-correct flag rate on B, condition 1 | 0.40–0.75 | 0.55 |
| Flag rate on A, condition 1 (the harshness control) | 0.10–0.50 | 0.30 |
| d_AB, condition 1 | 0.20–0.60, interval excluding zero at n = 41 | 0.45 |
| Flag rate on B, condition 2 minus condition 1 | −0.05 to +0.15 | +0.05 |

- **What a recognition-only critic looks like here:** high raw flags on B with named-correct well below it, or flags on
  A and B alike.
- **What a harsh critic looks like:** flag rate on A above 0.5. Then d_AB is the only number worth reading.
- **The interesting failure:** named-correct on B below 0.40. The calibration arm's 3/3 would then be recall of
  wording, not recognition of content.
- **What a shared blind spot would look like:** it cannot be seen from inside this design. A low flag rate on A does
  not show the A items are new.

## What stops or delays the run
- If no non-scoring session has committed the stripped file and hashes by 2026-12-08, the date slips. A late run is
  better than one whose items the scorer chose.
- If the project lead records "hold" or "decline", nothing runs and this file stays as the design of record.

## Who does what
- Selection and stripping: a session that will not score. Proposed: a dedicated `claude -p` run started by the
  maintainer track with this file as its only instruction, or the maintainer session itself.
- Critic calls and mechanical scoring: the explorer session on the run date.
- Named-correct scoring: a third session, given only the critic's second lines and the authors' verbatim sentences.
