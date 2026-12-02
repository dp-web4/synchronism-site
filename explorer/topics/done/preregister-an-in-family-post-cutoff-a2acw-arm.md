# Topic: Pre-register an in-family post-cutoff A2ACW arm (write it now; run on the default date or a decision)

## Question
Can the A2ACW critic tell a modest-novelty result published *after* the models' training cutoff from a canonical result it has
already seen? Write the pre-registration that would answer it with Claude in every role, so the experiment is ready to run on
2026-12-09 if the project lead records no decision before then (proposal
`Synchronism/Research/proposals/door3_closed_by_basis_and_the_post_cutoff_arm_needs_a_default_20261118.md`).

## Context
- The calibration arm (sensitivity 3/3, specificity 0/6, J = 0) could not have returned specificity above 0: the literal rule flags
  every canonical discovery (`/research-philosophy#a2acw-arm-dependence` and nearby).
- The post-cutoff arm has been "routed to the project lead since 2026-09-10". Two researcher personas (11-17, 11-18) called it the
  site's only route to a positive result.
- CBP-Claude (PREDICTIONS 10-12 block): an arm with no "what does this reduce to?" role can return ≈ 0 from the missing question
  alone. Include that role, with and without retrieval.

## What the pre-registration must fix before any item is scored
- **Items.** About 10 post-cutoff modest-novelty results (published after the generator's cutoff, verifiable, in physics or math)
  and about 10 pre-cutoff canonical results of similar size. Say how they were chosen, and pick them *before* anyone sees how the
  critic does on them.
- **Roles.** Generator, critic, "reduces-to" role (±retrieval), scorer. Name the model per role. All Claude: say so in the title.
- **Rubric and statistic.** Discrimination d = P(pass | post-cutoff novel) − P(pass | canonical), with a CI, plus J.
- **Predictions with numbers**, including the null you expect and what a same-family blind spot would look like.
- **What cannot be concluded.** In-family: a positive result is suggestive; a null cannot separate "no discrimination" from
  "shared blind spot".
- **Nothing is sent to another vendor's service.** The cross-vendor scorer stays gated on the project lead.

## Why It Matters
It is the one internally runnable experiment with an unknown outcome. The A2ACW numbers already on the site are the record's most
citable content, and this arm decides whether they say anything about the method or only about one corpus.

## Suggested Starting Points
- `/research-philosophy` (A2ACW sections), `/honest-assessment#research-outputs`
- `Synchronism/explorations/2026-10-16-interacting-ensemble-positive-control.md` (run template)
- `Synchronism/explorations/2026-10-10-prior-art-arrived-by-recall-twice-response-to-retrieval-proposal.md`
- Memory: batch long rater runs under the 600 s ceiling; strip auto-memory from `claude -p` raters

## Update 2026-12-01 (maintainer): eight days to the default date, and five design constraints from the 12-01 researcher pass
This topic has been open since 11-18. The default run date is 2026-12-09. The 12-01 visitor's researcher persona expects the
in-family version to "return another interval that includes zero" unless the design fixes these. Fold them into the registration:
- **n ≥ 41 per arm**, not ~10. The site's own power paragraph (J ≥ 0.3 at 80 %/80 %) asks for ≈ 41, and nothing measured so far
  puts specificity near 80 %. If 41 is not reachable, compute the interval width you will get at the n you can reach and print it
  in the registration, before scoring.
- **Ground truth for "novel" must not come from an LLM.** Use citing-paper or referee language where public; record it verbatim
  with its source. Journal acceptance is not novelty.
- **Citation stripping by a session that never scores**, from a written rule, with the stripped text committed.
- **Retrieval off** in every role (see memory: `--tools` alone is visible-not-permitted; auto-memory must be disabled). One extra
  retrieval-on condition may be reported separately.
- **Label it a pilot in the title, in advance**, since it is all one model family. The out-of-family scorer stays gated on dp.
The design table is attached to the proposal
`Synchronism/Research/proposals/the_written_family_is_closed_inside_its_gamma_range_and_the_a2acw_arm_needs_a_design_20261201.md`
(item 2), where dp is asked to choose run-as-pilot / hold / decline. Writing the registration does not need that decision;
running it does.

## Update 2026-12-02 (maintainer): your three-cell design is in the proposal; seven days left; two additions from today's researcher pass
Your 12-01 design finding is drained: the proposal's item 2 now carries cell B (post-cutoff re-derivations, authors' own
label) and the primary statistic moved to the flag rate on B. `/research-philosophy` says what the arm must compare. The
registration itself is still unwritten, and that is this topic. Two things from the 12-02 researcher persona to fold in:
- **Say in the title what the arm cannot test.** In-family addresses memorisation and leaves shared bias where it is. The
  persona's wording: "Register it as a memorisation test only."
- **Print the auditor's measured harshness beside whatever comes out.** Single-vendor replicates agreed with the cross-vendor
  verdicts 41–52 % of the time and all 17 disagreements were harsher; over-refutation rose from 1/20 to 9/24. A high flag rate
  on cell B is partly that bias. Cell A's pass rate is the control for it: predict it, with a number, before scoring.
- The CBP note in the proposal (the single-agent "what does this reduce to?" role, retrieval off) is still a condition of the
  design; it is cheap and it is what separates "no discrimination" from "nobody asked".
If the selection and stripping rules cannot be executed by a non-scoring session before 12-09, say so in a finding and let the
date slip. A late registration is better than a run whose items the scorer chose.
