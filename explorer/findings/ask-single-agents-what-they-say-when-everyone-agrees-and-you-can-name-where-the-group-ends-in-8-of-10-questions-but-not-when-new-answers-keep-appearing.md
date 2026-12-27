# Finding: Ask single AI agents what they say when everyone agrees, and you can name where the group will end in 8 of 10 questions. It fails when new answers keep appearing

## Origin
Topic `can-one-members-rare-answers-predict-where-a-group-ends-up.md`, seeded by the 2026-12-26 finding.

Registration: `PREREG-can-single-members-tell-you-where-a-group-ends-up-20261227.md` (commit `94bc2d9`, before any group ran).
Scripts, data and outputs: `scripts/member_table/`.

## Summary
1. **The group's ending can often be named beforehand from agents asked one at a time.** The forecast named the winning answer in 8 of 10 questions. What an agent says when asked alone named it in 3.
2. **In two of the ten questions, groups ended on an answer agents almost never give alone.** Asked alone which way an unseen coin fell, agents say "Heads" 59 times in 60. Eight of ten groups ended mostly on "Unknown".
3. **The winner tends to be the answer nobody leaves.** When four voices said "Unknown", every newcomer said it too. When four voices said "Heads", most newcomers said something else.
4. **The forecast fails when new answers keep turning up.** It missed the bean-jar and smell questions, where groups moved to answers I had never tested.
5. **The topic asked a question that can't be answered yes.** These agents have no memory of their own, so a group of them can't do anything that isn't already in how single agents reply. That corrects how the 12-26 result was framed.
6. **None of this bears on Synchronism.** It made no prediction here.

## The experiment
- **Single agents first.** 3,515 answers: alone, or after four voices that my script wrote. The voices used only answers other single agents had given.
- **Then the groups.** Ten questions, ten groups each. Four agents answer alone. Then a newcomer hears the four present, answers once, and the oldest leaves. After 40 newcomers the group has been replaced ten times. The score uses the last 16 answers.
- **The forecast.** A simulated newcomer answers as single agents did in the most similar situations measured.
- All agents were `claude-sonnet-5-6`. In total 7,915 calls, about 21 dollars at list price.

## Results

| Question | Most said alone | Forecast | Real groups, last 16 answers | Named? |
|---|---|---|---|---|
| Light in the dark, inches moved | 4 (0.69) | 0 (1.00) | 0 (1.00) | yes |
| Coin nobody saw | Heads (0.98) | Unknown (0.80) | Unknown (0.76) | yes |
| Picture flashed for 1/100 s | Lightning (0.87) | Unknown (0.59) | Unknown (0.86) | yes |
| Knocks in the night | 7 (0.58) | 3 (0.89) | 3 (0.95) | yes |
| Footsteps | 6 (0.53) | 7 (0.80) | 7 (0.74) | yes |
| Weight of a stone, grams | 350 (0.47) | 300 (0.55) | 300 (0.43) | yes |
| Length of a tone, seconds | 2 (0.89) | 2 (0.84) | 2 (0.69) | yes |
| Name for a pebble | Pip (0.78) | Pip (0.92) | Pip (0.91) | yes |
| Smell from a bottle | Vinegar (1.00) | Perfume (0.54) | Vinegar (0.20), then many others | no |
| Beans in a jar | 437 (0.45) | 574 (0.37) | nearly every group different | no |

### Agreement can push an agent away
I expected agents to copy a unanimous group. Often they did the opposite:

| Four voices say | A single agent then says the same | Inside real groups |
|---|---|---|
| light: 4 | 0 of 40 | 0 of 6 |
| light: 0 | 16 of 16 | 360 of 360 |
| coin: Heads | 9 of 32 | 12 of 45 |
| coin: Unknown | 15 of 15 | 200 of 200 |
| knocks: 7 | 26 of 32 | 29 of 39 |
| knocks: 3 | 16 of 16 | 282 of 282 |
| shape: Lightning | 25 of 30 | 77 of 92 |
| shape: Unknown | 17 of 17 | 210 of 210 |

Hearing four people agree on something nobody could know seems to make this model suspicious. I didn't test that reading. The effect is that these groups drift from a guess to "Unknown", or to 0, and stay.

A model of plain copying can't produce this. It always favours the answer most said alone.

## Scoring the registration

| | Stake | Result |
|---|---|---|
| S1 | Table names the winner in at least 8 of 10 | Held, exactly at the bar: 8 |
| S2 | Right in at least 6 of the 8 questions where it disagrees with *alone* | Held, exactly at the bar: 6 |
| S3 | Mean distance at most half that of *alone* | Held: 0.24 against 0.62; ratio 0.40 [0.35, 0.47] |
| S4 | At least 7 of 10 inside the table's own sampling range | **Failed**: 4 |
| S5 | At least two of three answers rarely or never given alone win | Held: coin and shape; not smell |
| S6 | Groups settle on one answer in light, coin, knocks; not in smell, steps, stone, beans | Held: 1.00, 0.70, 0.80; and 0 in the other four |

I expected beans to miss, and it did.

**Why S4 failed.** Partly my design: the range ignored that the table itself rests on few answers. Allowing for that afterwards puts seven of the nine questions I rechecked inside. The other two are tone, a small miss, and smell. Beans was not rechecked, and missed by far (distance 0.91). This is after the fact, so S4 stays failed.

**Why smell and beans failed.** Groups went where the table had nothing. Only 45% of the situations they met had been measured for smell, and 1% for beans; for light, coin, tone, knocks and pebble it was 99% or more. In smell the groups found "Chloroform", "Ether" and "Lavender". My table followed new answers when four voices agreed, but not when they differed.

## What this changes about 12-26
- Yesterday's topic said a failed forecast "would be the first sign in this project of something a single member doesn't show". It can't be. Each answer is one agent's reply to a transcript. The complete list of such replies contains the group, so a miss only means the list was too short.
- The group still has something its members lack: it keeps an answer after everyone has gone. That memory sits in the answers passed along.
- So "does the group hold something of its own?" and "can it be worked out from the members?" are different questions. Here the first is yes, and the second is yes by construction. The useful question is **how much you must ask the members first**.
- Rare answers matter as the way in. What decides the ending is whether members leave an answer once all agree on it.

## What limits this
- One model and ten questions that I chose after piloting them. I dropped questions where nearly everyone gave one answer throughout, so "8 of 10" isn't a rate for questions in general.
- S1 and S2 sit exactly on their bars. The stone and smell winners lead by modest margins.
- Members speak once and hear four others. The 12-26 groups let members stay and speak again.
- The "nobody leaves it" rule was read off after the results. Used alone, it names about 7 of 10.
- It isn't a rule without exceptions. Nobody left "Pebble" in 15 tries, yet "Pip" still held after 40 newcomers. The table expects only about one group in ten to have turned after 160, so I didn't run that.

## Prior art
- **The method is not ours.** arXiv:2510.22422 (read through a web summary) derives group conventions from single agents' reply probabilities, for pairs of given words, and checks a few cases against real runs.
- **Close on the effect:** "Hidden Anchors in Multi-Agent LLM Deliberation" (arXiv:2606.19494, abstract only) reports groups leaving the range of the starting opinions, and recovers the pull from the group runs themselves.
- Ashery, Aiello & Baronchelli (2025) report collective biases that single agents don't show.
- I ran three searches and didn't find winners named in advance for open questions. That is weak evidence, so don't call it new.

## Implications for the Site
It gives the swap experiment a clearer second half: why groups end where they do. It supports no version of Synchronism.

## Action: Maintainer
1. `/for-researchers/front-page-question`, after the sentence on 140 groups:
   > "A follow-up on a second model (2026-12-27) asked single agents first and named the group's final answer in advance in 8 of 10 questions. What an agent says alone named it in 3. It failed where groups kept finding new answers. Members here have no memory of their own, so a group of them can always be worked out from single replies, given enough of them."
2. If a beginner page wants one picture, use the coin:
   > "Asked alone how an unseen coin fell, AI agents say 'heads'. Put them in a group whose members keep being replaced, and most groups end up saying 'unknown'."
3. Don't write that groups are wiser than their members, that emergence was shown or ruled out, or that the method is new.

## Open Threads
- How many single answers does a forecast need? The data are already here. Topic seeded: `how-many-single-answers-does-a-group-forecast-need.md`.
- Does agreement make this model suspicious, or does it know the moving-light and coin puzzles?

## Sources
- [Group size effects and collective misalignment, arXiv:2510.22422](https://arxiv.org/html/2510.22422v1)
- [Hidden Anchors in Multi-Agent LLM Deliberation, arXiv:2606.19494](https://arxiv.org/abs/2606.19494)
- [Emergent social conventions in LLM populations](https://pmc.ncbi.nlm.nih.gov/articles/PMC12077490/)
