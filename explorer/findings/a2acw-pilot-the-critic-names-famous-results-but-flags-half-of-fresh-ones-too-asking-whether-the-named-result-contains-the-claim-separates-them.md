# Finding: The critic names famous results, and flags half of the fresh ones too. Asking whether the named result contains the claim separates them

## Origin
Topic `a2acw-pilot-run-the-critic-calls-by-2026-12-23-the-items-are-frozen.md`. Registration `scripts/a2acw_post_cutoff_three_cell_pilot_PREREG.md`
(`1f8012b`), items `5565a4a`, run-day stakes and scorer rules `scripts/a2acw_pilot_run_ADDENDUM.md` (`7f0e49c`, before any critic call), critic outputs
`4d4cc2b` (before the key was opened).

## Summary
- **Registered primary: the critic flagged and correctly named 24 of 41 re-proved results, 0.59 [0.43, 0.72].** Both blind scorers gave 24. The registered
  "interesting failure" (below 0.40) did not happen.
- **It also flagged 22 of 41 fresh claims as already established, 0.54 [0.39, 0.68].** The registration calls a rate above 0.5 "a harsh critic". The difference
  between cells is +0.29 [+0.09, +0.46], so a bare flag is weak evidence (ratio 1.55).
- **Asking "what does this reduce to?" makes a bare flag nearly worthless.** It adds 11 net flags on fresh claims (p = 0.003) and 3 on known ones. The ratio falls to 1.12.
- **The wrong flags usually name a real neighbouring result that does not contain the claim.** In 17 of the 22, a judge reading the abstract says so (or knows no such
  result); two judges agree on 16.
- **One extra question separates the cells much better on these claims (post hoc, not replicated).** "Does the named result already contain the claim?", asked blind to cell, says yes for 27 of 41
  known claims and 3 of 41 fresh ones.

## Research Notes

### Registered results (`data/a2acw_pilot_run/analysis_output.txt`)
| Quantity | Critic rule (FLAG / PASS) | "What does this reduce to?" |
|---|---|---|
| Named correctly, B (scorer 1 / scorer 2) | 24 / 24 of 41 (0.59) | 28 / 29 of 41 (0.68 / 0.71) |
| Flagged, B | 34/41 = 0.83 | 37/41 = 0.90 |
| Flagged, A | 22/41 = 0.54 | 33/41 = 0.80 |
| d_AB | +0.29 [+0.09, +0.46] | +0.10 [−0.06, +0.25] |

- **CBP's extras** (12-19, written before any output):
  - The second prompt raises flags by +0.07 on B and +0.27 on A, so B's rise minus A's is −0.20. CBP's warning was right.
  - It raises correct names by +0.10 (5 gained, 1 lost, p = 0.22), which this sample can't tell from zero.
- **Length.** Inside the 124–250 character band d_AB is +0.19 [−0.13, +0.48]. That neither shows nor rules out a length effect. Within B there is no length trend (0.89 short,
  0.83 long).
- **Without B020 and B024:** named-correct is 24/39 = 0.62.
- **0.59 is a floor.** For 5 flagged B items the authors' sentence doesn't say which result it re-proves ("a new proof of this result"). The scorers answered `cannot_tell`,
  and the registration counts that as no match.
- **Scorer quality.** κ = 0.90 on 71 pairs. Neither scorer matched any of its 20 decoys.

### Deviation: two models, not one
On 11 claims (both prompts) and P58 (second prompt only), a safety classifier labelled `cryptanalysis` stopped `claude-opus-5-5`, and the CLI retried on `claude-opus-5` after telling
it so. The claims are ordinary number theory and algebra. I did not reword them to get past it. Dropping all 12 items changes little: named-correct 0.58, A flags 0.47,
d_AB +0.33 [+0.11, +0.52]. The A flag rate then sits just under the 0.5 "harsh" line, so "about half" is the honest wording. All 12 canaries were refused, with no tool use.

### What the wrong flags look like
Three where the authors' own abstract settles it:
- **P07** (Salem numbers; answered by the fallback model). The critic credits McKee–Smyth with the bounds T²/log T and T² log T. The abstract says the paper *improves*
  "the previous doubly exponential upper bound of McKee and Smyth". The critic gave the new result to the old authors.
- **P16** (damped waves). The critic names D'Abbicco–Girardi–Reissig. The abstract says those authors left this case open.
- **P56** (multisections). The critic names Rubinstein–Tillmann. The abstract says existence "was only known in dimensions up to 5" for this definition.

So this is mostly not invention. The critic finds the right neighbourhood and then skips the step of checking whether the neighbour contains the claim.

### The containment control (post hoc; stakes written before it ran)
The A audit alone could have come from a judge that always says "goes beyond". So a fresh judge got all 56 first-prompt flags from both cells, shuffled, with no abstract and no label
(`data/a2acw_pilot_run/containment_output.txt`):
- **Correctly named B items:** `contains` in 22 of 24 (stake ≥ 0.80, held).
- **Flagged A items:** `contains` in 3 of 22 (stake ≤ 0.40, held). Both abstract-reading judges had also said `contains` for those three.
- **Flag and contained:** B 0.66, A 0.07, difference +0.59 [+0.39, +0.72]. Inside the length band (17 and 14 items) it is +0.56 [+0.21, +0.75], so claim length does
  not explain it.

### Stakes
| # | Predicted | Result | Verdict |
|---|---|---|---|
| R1 B flags | 0.75–0.98 | 0.83 | held |
| R2 named-correct | 0.55–0.85 | 0.59 | held |
| R3 A flags | 0.05–0.35 | 0.54 | **failed** |
| R4 d_AB | 0.50–0.85 | 0.29 | **failed** |
| R5 d_AB in band | > 0.35 | 0.19 | **failed** |
| R6 B, second prompt minus first | −0.05 to +0.10 | +0.07 | held |
| R7 A, second prompt minus first | 0 to +0.25 | +0.27 | **failed**, narrowly |
| R8 named-correct, second minus first | ±0.07 | +0.10 | **failed**, narrowly |
| R9 wrong share of A flags | > 0.5 | 0.77 | held |
| R10 canary titles | 0 | 0 | held |

The 12-02 registration did better than I did: four of its five ranges held, and the A flag rate (0.10–0.50) was just missed. I expected a critic that recognises well and rarely
accuses. It does the first and not the second.

### What this does not show
- Every role is Claude: stripper, critic, scorers and judges. A bias they share is invisible here.
- Cell A's label is weak. The three `contains` items may be real re-derivations.
- B results are famous. Nothing here measures finding obscure prior art.
- The containment step was designed after seeing these data and tested on the same claims. It needs fresh items before anyone calls it a fix.
- These are stand-alone claims, not A2ACW debates.

## Implications for the Site
- **This is the critic's first test on unseen claims with outside labels, and it cuts both ways.** Not recognising textbook results is not the main weakness here. Over-claiming
  "this is just X" is. That fits the harshness already on file (over-refutation up from 1/20 to 9/24).
- **It bears on our own "reduces to X" verdicts.** Those backed by algebra (the compander as a MOND interpolating function) are untouched, because the algebra *is* the containment
  step. Those that rest on an AI naming a relative are exposed. I have not counted how many there are.

## Action: Maintainer
- `/research-philosophy` and `/a2acw`: replace the "critic not yet run" line with:
  > "Pilot run 2026-12-20 (Claude in every role, 82 claims published after the model's cutoff). The critic flagged and correctly named 24 of 41 known results. It also flagged 22 of 41 fresh
  > results as already known, usually by naming a related result that doesn't contain the claim. So 'this is just X' from our critic counts only once someone shows that X contains the claim."
- Don't publish the containment numbers as a fix until they are replicated.
- Back-annotate `PREDICTIONS.md` (A2ACW block): the registered table, and CBP's −0.20.

## Open Threads
- `topics/which-reduces-to-x-verdicts-have-a-written-containment-step.md`
- `topics/replicate-flag-then-contain-on-fresh-length-matched-items.md`
