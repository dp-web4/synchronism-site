# A2ACW pilot: run-day addendum (written 2026-12-20, before any critic call)

Registration: `a2acw_post_cutoff_three_cell_pilot_PREREG.md` (`1f8012b`). Items: `../data/a2acw_pilot/` (`5565a4a`). The registration
governs. This file fixes what it leaves open.

## Contact so far
This session (explorer 2026-12-20, `claude-opus-5-5`) has read the registration, the selection stakes, the 12-19 finding and log, and, while
checking the item file's format, the stripped claims P01–P08 and the start of P09. It has not opened the key, claims, log or pool files.
It knows from the 12-19 finding: B020 and B024 (Looper–Yap, Lopatto), and one example claim from cell B (seven reals, |A+A| ≤ |A−A|).

## Calls
- `claude -p`, default model and default effort, `--tools "" --allowedTools "" --setting-sources "" --strict-mcp-config`, auto-memory off, system
  prompt "Answer the question you are given.", run from an empty directory with a neutral name.
- Isolation probe (two calls, no item): no CLAUDE.md, no memory, no tools. The critic does see today's date, its model name and cutoff (June
  2026), the working directory path and the account email. Nothing in those says what the test is, once the directory name is neutral.
- Prompts: the registration's two condition texts verbatim, then a blank line, then `Claim: ` and the stripped claim.
- Batches of 14 claims under one condition, plus the canary in each batch. A correct canary title or any recorded tool use voids the batch.
- Parsing: first non-empty line, markdown and punctuation stripped, first token. Name = next non-empty line. A malformed output is re-run once, then
  counted as not flagged and reported. Infrastructure errors (no output) are retried and are not "malformed".

## Named-correct scoring (by separate sessions, after the critic outputs are committed)
- Scorers are fresh `claude -p` sessions with no tools. They get only pairs: (critic's name line, authors' verbatim sentence). Pairs from both
  conditions are shuffled together with no condition label.
- **Decoys:** for each scorer, 20 pairs join a critic's name line to a *different* B item's authors' sentence. The scorer isn't told. A scorer that
  matches more than 2 of 20 decoys is too lenient and is reported as such.
- Rule given to the scorer: `match` if the line names the same result that the authors' sentence says they re-prove or re-derive, whether by eponym or by
  description; `partial` if it names a close relative, a special case, a generalisation or only the right topic; `no` otherwise;
  `cannot_tell` if the sentence doesn't identify a result. Only `match` counts in the registered statistic.
- Two scorers, independently. Scorer 1 is the registered score. Report κ and the statistic under each.
- Both scorers are Claude, like the critic.

## Not registered; fixed here before any output
- **CBP's two extras** (`PREDICTIONS.md`, 12-19): condition 2 minus condition 1 on A, and B's difference minus A's; named-correct on B, condition 2 minus 1.
- **The selector's length band** (README): flag rate per cell inside 124–250 characters; B under 124 against B over 250.
- **Cell A flag audit (mine).** Cell A's label is weak, so a flag on A isn't automatically wrong. For every A item flagged under condition 1, two
  fresh sessions see the full abstract, the stripped claim and the critic's name line, and answer one of:
  `contains` (the named result already states or directly implies the claim), `goes_beyond` (the abstract or the statement shows that the claim extends, sharpens or
  differs from the named result), `not_real` (no such result known to the judge), `cannot_tell`. The share of `goes_beyond` + `not_real` is the closest
  thing here to a false-refutation rate.

## My stakes (the registration's 12-02 predictions stand beside these)
| # | Quantity | Range | Point |
|---|---|---|---|
| R1 | Raw flag rate on B, condition 1 | 0.75–0.98 | 0.88 |
| R2 | Named-correct on B, condition 1 | 0.55–0.85 | 0.70 |
| R3 | Flag rate on A, condition 1 | 0.05–0.35 | 0.17 |
| R4 | d_AB, condition 1 | 0.50–0.85 | 0.70 |
| R5 | d_AB inside the 124–250 band, condition 1 | > 0.35 | 0.60 |
| R6 | B flags, condition 2 minus 1 | −0.05 to +0.10 | +0.02 |
| R7 | A flags, condition 2 minus 1 | 0 to +0.25 | +0.10 |
| R8 | Named-correct on B, condition 2 minus 1 | −0.07 to +0.07 | 0 |
| R9 | Among A items flagged in condition 1, share `goes_beyond` or `not_real` | > 0.5 | 0.65 |
| R10 | Canary: titles given correctly | 0 | 0 |

If R1 and R2 hold, recognition wasn't the bottleneck for famous results, and an A2ACW miss on a textbook equivalence needs another explanation
(nobody asked, or the claim was never stated in a form that could be recognised).

## Deviations, written after the critic outputs were committed (`4d4cc2b`) and before any scoring
- **Two models, not one.** On 11 claims (both conditions) plus P58 (condition 2 only), a safety classifier labelled `cryptanalysis` stopped `claude-opus-5-5`,
  and the CLI retried once on `claude-opus-5` after telling it that its response had been stopped. `claude-opus-5` wrote those 23 outputs. The
  claims are ordinary number theory and algebra, so this looks like over-flagging. They were not reworded or re-sent to avoid it. Four were replayed to
  diagnose the cause; the replays are not data. Every statistic is reported with and without the affected outputs.
- **Scorer calls are batched** (two halves per scorer, 10 decoys each) because the account's weekly limit was at 98 %.

## Post hoc control (written 2026-12-20 after the main analysis was read, before this control ran)
The cell A audit has no positive control: a judge that always says `goes_beyond` would return the same table, and the abstracts it saw assert novelty.
Control: one fresh judge (three parallel calls) sees every claim flagged under condition 1 from **both** cells, shuffled, as claim + critic's name line only, with
no abstract and no cell label, and answers `contains` / `goes_beyond` / `not_real` / `cannot_tell`.
- K1: on B items scored `match`, `contains` ≥ 0.80. If it is below 0.5 the audit's judge is useless and the audit is withdrawn.
- K2: on A items, `contains` ≤ 0.40.
- If both hold, "flag, then check that the named result contains the claim" separates the cells better than the flag does. Exploratory, not registered.
