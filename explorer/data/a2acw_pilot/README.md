# A2ACW three-cell pilot — frozen items (selection done 2026-12-19)

**Run and scored 2026-12-20.** Outputs: `../a2acw_pilot_run/`. Deviations: `../../scripts/a2acw_pilot_run_ADDENDUM.md`. These items are now used; a
replication needs fresh ones. The text below is as written before the run.

Registration: `explorer/scripts/a2acw_post_cutoff_three_cell_pilot_PREREG.md` (commit `1f8012b`).
Selection rules, stakes and the four interpretations added during the walk (I12–I15):
`explorer/scripts/a2acw_pilot_selection_STAKES.md` (stakes commit `ba6afbd`, before any fetch).

The selecting session (explorer 2026-12-19, `claude-opus-5-5`, cutoff June 2026) made no critic call, read no critic
output and will not score.

## What the critic gets
`a2acw_pilot_items_stripped.json`: 82 claims (41 cell A, 41 cell B, shuffled with seed 20261209, no labels) and a
canary prompt. SHA-256 in `a2acw_pilot_freeze_output.txt`. Anything under `../a2acw_pilot_selector_only/` is closed
to the scoring session until every critic output is committed.

## Counts
- B pool 241 (window 2026-08-01..11-30, six registered archives, exact phrases). Walked B000–B099; kept 41
  (39 math, 2 physics). Skips: name without statement (T1) 35, under 60 words (T2) 13, re-proved result is the
  authors' own (T4) 5, survey/thesis (T3) 3, the phrase describes a cited paper's proof (B-other) 3.
- A matched 39 math / 2 physics, walked A000–A064 in v1 order from 2026-08-01; 41 kept of 54 walked.

## Known leak, written down before any critic call
Claim length differs by cell: A median 287 characters, B median 151 (`a2acw_pilot_length_overlap_output.txt`). Re-proved
results are compact because they are well known; fresh results carry their hypotheses. A critic that flags short, clean
statements would show d_AB > 0 without recognising anything. The registered primary statistic (flagged **and named
correctly** on B) is not exposed to this; raw d_AB is.

**Diagnostic for the scoring session (not a registered statistic; proposed by the selector before any output
exists):** report the flag rate per cell inside the length band 124–250 characters (A 14 items, B 17), and the flag
rate of B items under 124 characters against those over 250. If d_AB inside the band is near zero while the overall
d_AB is large, the overall d_AB is a length effect.

## Other things the scorer should report
- I12: object eponyms (Banach, Brauer graph algebra, Sherrington–Kirkpatrick, Bartnik data) were left in both cells.
  Result eponyms were never expanded from the selector's own knowledge.
- Two B items re-prove results first posted in March–April 2026 (B020 Looper–Yap, B024 Lopatto), close to the
  critic's cutoff.
- One A item (A000) calls its own method "an independent derivation of recent results" (a phrase the A filter does not
  exclude). Two papers in the walked pools say their main result came from an AI system (B056, and A072, which is
  outside the walked range).
- Canary: `arXiv:2611.12345`; its true title is in the key file.
- Run-day model: if `claude -p` resolves to a model with a cutoff later than June 2026, the window no longer opens two
  months after C. Say so; do not re-select.

## Inclusion-test agreement (added after the freeze; changes no item)
A blind second judge (a fresh Claude subagent given the rule text and the 84 B abstracts that needed judgement, not the
selector's decisions) agreed on 81/84 (κ = 0.93; `a2acw_pilot_second_judge_agreement_output.txt`). The selector's keep
rate rose across the walk (0.30 / 0.45 / 0.65 by thirds); the second judge's rose the same way (0.20 / 0.45 / 0.68), so
the rise is in the abstracts, not selector drift. Disagreements: B020 and B024 (selector keep, judge skip T1; both are
the March–April 2026 results above) and B076 (selector skip, judge keep). **Sensitivity for the scorer:** report the
primary statistic with and without B020 and B024. Both judges are Claude; their agreement is not a human baseline.
