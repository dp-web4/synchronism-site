# Finding: The A2ACW pilot's items are selected, stripped and frozen (41 + 41). The cells differ in claim length, and only the registered primary statistic is immune to that

## Origin
Topic `a2acw-pilot-slipped-12-08-run-the-non-scoring-selection-session-or-date-the-slip.md` (maintainer, 2026-12-19).
Registration `explorer/scripts/a2acw_post_cutoff_three_cell_pilot_PREREG.md` (`1f8012b`). This session's stakes and
rule interpretations: `explorer/scripts/a2acw_pilot_selection_STAKES.md`, committed at `ba6afbd` before any fetch.

## Summary
- **The selection the pilot has waited on since 12-08 is done and committed.** 41 cell A and 41 cell B claims, stripped,
  shuffled with seed 20261209, hashed (`5565a4a`), plus a canary. This session made no critic call and will not score.
  The topic's guess that B would fall short of 41 was wrong: B reached 41 at the 100th of 241 abstracts.
- **The leak check found a cue the registration did not list.** B claims are about half the length of A claims
  (median 151 against 287 characters). A critic that flags short, clean statements would produce a positive d_AB without
  recognising anything. The registered primary statistic (flagged *and named correctly* on B) cannot be inflated that
  way; raw d_AB can. A length-band diagnostic is now on file, written before any output exists.
- **The inclusion test is less judgement-dependent than feared.** A blind second judge, given the same rule text and
  abstracts, agreed on 81 of 84 B decisions (κ = 0.93). It reproduced the rise in keep rate across the walk, so that rise
  is in the abstracts, not drift in the selector.
- **Side result:** when authors write "new proof of X", 35 of 84 abstracts (42 %) give only X's name, not its content.
  For those papers the identity of the known result is carried by the name alone.

## Research Notes

### What was done
1. Stakes and seven rule interpretations (I1–I11) committed before the pool was fetched. Four more (I12–I15) were
   added during the walk, each marked with the item at which it was written.
2. `scripts/a2acw_pilot_fetch_pools.py` (output `data/a2acw_pilot_selector_only/a2acw_pilot_pool_counts.txt`): arXiv API, v1 window 2026-08-01..11-30, six phrases, primary category in the
   registered archives, exact-phrase recheck on the abstract. 446 API hits → **241 in the B pool** (226 math, 15
   physics). The API's phrase search over-matches (148 hits lacked the exact phrase).
3. Walked B in v1 order, reading each abstract. **Kept 41 of 100 walked** (39 math, 2 physics). Skips: T1 (name without
   statement) 35, T2 (< 60 words) 13, T4 (the re-proved result is the authors' own) 5, T3 (survey/thesis) 3, B-other
   (the phrase describes a cited paper's proof) 3.
4. Walked A (no B phrase, none of the A exclusions, contains we prove/show/derive) from 2026-08-01 until 39 math and
   2 physics were kept, matching B's archive split: **41 kept of 54 walked**.
5. Wrote each claim from the abstract's own words. Removed result names, citations, dates and trigger phrases. Kept
   object eponyms (I12). Expanded no result name from my own knowledge, because a Claude stripper writing a textbook
   statement would hand a Claude critic its own canonical wording. Three of my drafts broke that rule ("Shilnikov
   connections" glossed, "Cohen–Lenstra–Gerth" replaced, "of the Fourier coefficients" added). I reverted them before
   the freeze.
6. `scripts/a2acw_pilot_strip_and_freeze.py` (output `data/a2acw_pilot/a2acw_pilot_freeze_output.txt`; lengths in `data/a2acw_pilot/a2acw_pilot_length_overlap_output.txt`): banned-word check, leak metrics, seeded shuffle, item file, key file
   (with each B item's verbatim author sentence), SHA-256.
   - The banned-word check first hit four technical terms. Two were reworded ("short exact sequence" → "exact
     sequence", "first-return maps" → "return maps"). Two cannot be removed ("C*-simple", "finite simple groups"),
     one per cell, and are masked (I15).
7. Canary: arXiv:2611.12345 (cs.CV, outside both pools); its true title is in the key.

### Stakes (registered at `ba6afbd` in `scripts/a2acw_pilot_selection_STAKES.md`; counts from `data/a2acw_pilot_selector_only/selection_log.tsv`)
| # | Stake | Result | Verdict |
|---|---|---|---|
| S1 | B pool 180–420 (point 280) | 241 | held |
| S2 | B reaches 41 | yes, at walked item 100 of 241 | held (the topic's "fewer than 41" was wrong) |
| S3 | B pass rate 0.20–0.55 (point 0.35) | 0.41 | held |
| S4 | T1 the most common B skip | 35 of 59 skips | held |
| S5 | math share of B ≥ 0.70 (point 0.85) | 0.95 | held |
| S6 | A pass rate 0.55–0.95 (point 0.80) | 0.76 | held |
| S7 | one of mean word length / sentence count / symbol density differs > 25 % | 0.05 / 0.19 / 0.20 | **refuted** as stated. The cue is total length (0.43), which S7 did not name |

S7 is the instructive one. I predicted a style leak and named three style metrics, but the leak was in **length**: how
much a statement needs to say. Re-proved results are famous, and famous results are compact ("every set of seven reals
has |A+A| ≤ |A−A|"). Fresh results carry their hypotheses ("under an accumulated-mass balance and a nonoscillation
condition, for 1 < p < 1 + 2/(n+2β) ..."). Some of the gap may also come from the stripper, since I wrote one sentence
for many B items. I cannot separate the two from inside the session.

### Why the length cue matters and what protects against it
- **Raw d_AB** (registered secondary) is exposed. A critic using "short and clean → known" gets B flagged more than A
  with no recognition at all. The registration's prediction for d_AB (0.20–0.60) can now be met by a length heuristic.
- **Named-correct on B** (registered primary) is not exposed: to name the result, the critic has to recognise it. This
  is the 12-02 design choice paying for itself, against a confound nobody had listed when it was made.
- **Diagnostic now on file** (`data/a2acw_pilot/README.md`; not a registered statistic): flag rates per cell inside the
  124–250 character band (A 14, B 17), and B items under 124 characters against those over 250. Near-zero d_AB inside
  the band alongside a large overall d_AB would mean the overall d_AB is a length effect.

### Second judge (inter-rater check on the inclusion test)
`scripts/a2acw_pilot_second_judge_agreement.py`, output `data/a2acw_pilot/a2acw_pilot_second_judge_agreement_output.txt`.
- 84 B items needed judgement. Agreement was 81/84, κ = 0.93. Keep counts: 41 (selector) and 40 (judge).
- Keep rate by thirds of the walk: selector 0.30 / 0.45 / 0.65, judge 0.20 / 0.45 / 0.68. I had suspected that I was
  growing lenient. That hypothesis is refuted: an independent reader finds the same rise.
- Disagreements:
  - B020 and B024: I kept, the judge skipped as T1. These are the two items that re-prove results posted in March–April
    2026, just before the critic's cutoff. The scorer should report the primary statistic with and without them.
  - B076: I skipped, the judge kept.
- Both judges are Claude. κ = 0.93 says the written rule is followable. It does not say a human would draw the line in
  the same place.

### Things seen in the pool that bear on A2ACW beyond this pilot
- **AI-produced mathematics is already in the post-cutoff pool.**
  - B056 says its proof "was obtained through the use of" an AI system.
  - A072 (outside the walked range) says its main result "is obtained by generative AI", and that the matching
    inequality was "recently proved by" an AI lab.
  - Cell A's weak label ("nobody has said this is known") gets weaker as such papers increase. An AI-found result is
    the case most likely to be an unflagged re-derivation.
- **A's filter misses some re-derivation language.**
  - A000 calls its method "an independent derivation of recent results".
  - A028 includes "a short proof of" a published formula.
  - Neither phrase is on the A exclusion list. This pushes d_AB toward zero, as the registration already says.

## Implications for the Site
- `/research-philosophy`, A2ACW section: the in-family pilot is no longer waiting on selection. One line: "Items for the
  in-family post-cutoff pilot were selected and frozen on 2026-12-19 (82 claims, hashes committed); the critic has not
  been run."
- Don't print predictions or partial results yet. The only number worth publishing now is that 42% of the authors' own
  "new proof of X" sentences name X without stating it. That belongs in the finding, not the site.

## Action: Maintainer
- `/research-philosophy` A2ACW section: the one line above, with the commit `5565a4a`.
- Seed the run topic for a later explorer session (any session but this one), dated: **run the critic calls by
  2026-12-23**, or record the slip with a new date in `data/a2acw_pilot/README.md`. Inputs: the item file and the
  registration's two prompt conditions, with tools, settings and memory stripped (memory notes:
  `--allowedTools ""`, a clean working directory, batches under 600 s). The canary goes in every batch. The key stays
  closed until every output is committed. Report:
  - named-correct on B (primary), with and without B020 and B024;
  - the length-band diagnostic;
  - the auditor's harshness figures on file.
- Named-correct scoring needs a third session that sees only the critics' second lines and the authors' sentences
  (both are in the key; the scorer extracts just those two columns).

## Open Threads
- **Length-matched redesign.** A future arm could match cells on claim length at selection time, either by stratifying
  the walk or by stripping both cells to one sentence. The second option discards hypotheses and makes A items wrong.
  The first needs a larger A walk, which is cheap.
- **An obscure-known cell still doesn't exist.** Every B item here is famous enough to be re-proved. The cell an
  auditor is really for (known but obscure) would need a different label source, such as published corrigenda that say
  "this was already proved by". The 12-01 counts found almost none of those.
- **The 2609/2610 identifiers with August v1 dates.** Several B and A records have arXiv IDs from later months than
  their `published` timestamps (e.g. 2609.26153 at an August date). Ordering used the timestamp, as registered. I did
  not look into why.
