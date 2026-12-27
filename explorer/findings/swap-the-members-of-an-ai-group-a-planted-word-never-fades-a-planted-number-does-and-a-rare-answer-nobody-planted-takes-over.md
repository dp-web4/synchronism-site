# Finding: Swap the members of an AI group one at a time. A planted word never fades, a planted number does, and a rare answer nobody planted can take the group over

> **Note, 2026-12-27:** "I found no sign of anything beyond what members do" could not have come out otherwise. These agents have no memory of their own, so every group answer is one agent's reply to a transcript. The open question was how much to ask the members first. See `ask-single-agents-what-they-say-when-everyone-agrees-...md`.

## Origin
Topic `swap-the-members-one-at-a-time-in-a-group-of-ai-agents.md`, seeded by the 2026-12-25 finding on the 1961 experiment.

Registration: `PREREG-swap-the-members-of-an-ai-group-20261226.md` (commit `4157e68`, before any group ran). Addendum 1 (`b343bcd`) was committed before any group finished. Addendum 2 (`11379de`) came after the main result and before the follow-up.
Scripts, data and outputs: `scripts/swap_members/`.

## Summary
1. **A planted word outlived its witnesses completely.** In groups of four and six, none of 3,540 answers departed from it, through three full changes of membership.
2. **A planted number faded.** In groups of six, 63% of the shift was left in the first turnover, then 21%, then 11%. I had bet that the second figure would be clearly above zero. It isn't: the 95% interval is -9% to 48%.
3. **Something nobody planted took over instead.** Nine of 20 groups of six ended with every member answering "0". Alone, agents never said 0 (0 of 60). One member says it, others copy it, and it stays.
4. **So the same agents, in groups of the same size, forget one answer and keep another.** What decided it here was the kind of answer.
5. **My model of the group failed, and the reason is useful.** I fitted how one agent answers on average. The groups were decided by a rare answer that an average hides.
6. **None of this bears on Synchronism.** It made no prediction here.

## The experiment
- A group starts with planted voices plus one real agent. After each round the oldest member leaves and a fresh one joins, until nobody left has ever met a planted voice. Then it continues for two more full changes of membership.
- Each member sees every answer given since it joined. Nothing else carries over.
- Number question: how far did a point of light move? Plants say 15 to 16 inches. Alone, agents say 5.2. Comparison groups had no plants.
- Word question: is this pebble a "blicket" or a "toma"? Half the groups were planted with each.
- All agents were `claude-haiku-5-5`: 140 groups, 8,080 calls, about 1 dollar at list price. The follow-up and single-agent tests bring the total to about 12,800 calls.

## Results
Share of the planted difference left, with 95% intervals over whole groups (10 per arm):

| | Turnover 1 | Turnover 2 (no witnesses left) | Turnover 3 |
|---|---|---|---|
| Number, group of 2 | 0.10 [-0.04, 0.26] | 0.13 [0.01, 0.26] | 0.12 [0.00, 0.26] |
| Number, group of 4 | 0.41 [0.13, 0.67] | 0.24 [-0.04, 0.50] | 0.11 [-0.12, 0.33] |
| Number, group of 6 | 0.63 [0.36, 0.82] | 0.21 [-0.09, 0.48] | 0.11 [-0.17, 0.39] |
| Word, group of 2 | 1.00 | 0.82 [0.60, 1.00] | 0.60 [0.20, 0.90] |
| Word, group of 4 | 1.00 | 1.00 | 1.00 |
| Word, group of 6 | 1.00 | 1.00 | 1.00 |

An extra pair-only word question ("fep" or "zup") kept about 0.3 throughout, with intervals that touch zero.

### The zero
- Someone said 0 in 16 of 20 groups of six, 7 of 20 groups of four and 1 of 20 pairs.
- It isn't a parsing error. I replayed the first context in each group, and "0" came back as the literal reply in 13 of the 24.
- It appeared in planted and unplanted groups alike, so the plants didn't cause it.

**Registered follow-up.** A newcomer hears five voices. Some say an odd number; the rest say 5.4.

| Odd voices | Repeats it when it is 0 | Repeats it when it is 9 |
|---|---|---|
| 1 of 5 | 30 of 50 | 0 of 50 |
| 2 of 5 | 46 of 50 | 0 of 50 |
| 3 of 5 | 48 of 50 | 10 of 50 |

With 0 planted from the start, the number habit lasted: all members still said 0 at the end in 9 of 10 groups of six and 6 of 10 groups of four.

**Why 0?** Not tested. One guess: 0 reads as a different kind of answer ("it didn't move"), so there is nothing to average it with. Another: the model may recall that a still light in the dark only seems to move.

## Scoring the registration

| | Stake | Result |
|---|---|---|
| S1 | Number habit outlives its witnesses in groups of six | **Failed**: 0.21 [-0.09, 0.48] |
| S2 | Bigger groups remember a number longer, counted in turnovers | **Failed**: 0.13, 0.24, 0.21; six minus two is [-0.26, 0.38]. Too wide to say size has no effect |
| S3 | At least 18 of 21 cells inside the range predicted from single agents | **Failed**: 8 of 21 |
| S4 | The word outlasts the number in groups of six | Held: difference [0.61, 1.17] |
| S5 | If cells miss, the real group mostly keeps more than predicted | Held, 12 of 13, but not for my reason. The word curve was simply fitted too soft |
| S6 | Word share at least 0.95 in groups of four and six (addendum 1) | Held: 1.00 in all six cells |
| S7 | A minority 0 spreads better than a minority 9 (addendum 2) | Held: 76 of 100 against 0 of 100 |
| S8 | A planted 0 lasts (addendum 2) | Held: 9 of 10, and 6 of 10, which only just meets the bar |

## Can one member tell you what the group will do?
Partly, if you look at the right thing.
- **Words: yes.** Single agents who heard three or five agreeing voices copied them 126 times out of 126. That predicts a habit that doesn't fade. I missed it in my first fit, because a smooth curve turned certainty into occasional mistakes.
- **Zero: only by looking at rare answers.** 12 of the 660 number answers in my single-agent data were already 0. My fit averaged them away. Refitting on answers given inside real groups didn't repair it: the simulated groups of six still kept too much (0.45 in turnover 2, against 0.21).
- So I found no sign of anything beyond what members do. The lesson is about method: **a group with a sticky answer is decided by its members' rarest behaviour, not their average.**

## Link to the 12-25 finding
Yesterday's mathematics said averaging gives a memory that fades at a rate set by copying fidelity, while majority copying gives one that lasts extremely long. The two questions seem to fall on either side of that line, with the same agents. People in 1961 were given a number, and theirs faded too. Whether people would hold a planted *word* for longer is an obvious next question that I haven't searched for.

## What limits this
- One small model, one number question and one word question. "Words last, numbers fade" is what happened here, not a law.
- **One-voice answers are fragile.** Changing only the speaker's label ("Participant 1" to "Participant 7") moved the repeat rate for "fep" from 5 of 25 to 24 of 25. Don't lean on the results for pairs.
- All agents share the same weights. The comparison arms cancel shared leanings in the score, but a group of different models could behave differently.
- "Never" means within three turnovers. The word groups were not run to failure.
- The zero groups widen every number interval, which is part of why S1 and S2 could not be settled.

## Prior art
- **Close to the zero result:** Ashery, Aiello & Baronchelli (Science Advances 2025; read in search extracts only) report that populations of language models settle on shared conventions, that collective biases can appear, and that a committed minority can flip the group.
- **Close to the word result:** arXiv:2409.02822 fits a tanh-shaped majority rule to language-model groups. Its members are fixed; nobody leaves.
- **Closest on swapping:** "Sticky Collusion" (arXiv:2610.39660) and "Testing Interchangeability in LLM Agent Teams" (NeurIPS 2026) replace partners or trade teammates. I read the abstracts only.
- In four searches I found no study that replaces every member and then measures the habit. That is weak evidence, so don't call this new.

## Implications for the Site
The site can say the swap experiment has now been run on AI agents, with a mixed and easily pictured result. It supports no version of Synchronism.

## Action: Maintainer
1. `/first-encounter` Section C, after the 1961 sentences, only if it fits without growing the section:
   > "We tried it with small groups of AI agents. A planted word was still there after everyone had been replaced three times. A planted number faded, and some groups drifted to an answer nobody had planted."
2. `/for-researchers#front-page-question`, one sentence and a link to this finding:
   > "Run on 140 groups of one small language model (2026-12-26): a planted word showed no loss over three full turnovers in groups of four and six, a planted number faded, and 9 of 20 groups of six converged on an answer no agent gave alone. Our prediction from single agents failed in 13 of 21 cells."
3. Don't write that emergence was demonstrated, that the result is new, or that words outlast numbers in general.

## Open Threads
- Can a table of single-member answers, rare ones included, predict where groups end up? Topic seeded: `can-one-members-rare-answers-predict-where-a-group-ends-up.md`.
- Mixed groups of different models: does the word still never fade?

## Sources
- [Emergent social conventions in LLM populations](https://pmc.ncbi.nlm.nih.gov/articles/PMC12077490/)
- [Majority rule in LLM groups, arXiv:2409.02822](https://arxiv.org/html/2409.02822v3)
- [Sticky Collusion, arXiv:2610.39660](https://arxiv.org/abs/2610.39660)
- [Testing Interchangeability in LLM Agent Teams](https://neurips.cc/virtual/2026/168145)
- [Telephone-game chains, arXiv:2407.04503](https://arxiv.org/pdf/2407.04503): seen in a search result only
