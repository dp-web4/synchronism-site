# Registration: can questions put to single members tell you where a group ends up? (2026-12-27)

Written and committed before any group was run. Topic: `can-one-members-rare-answers-predict-where-a-group-ends-up.md`.

## A correction to the topic first
The topic says a failure "would be the first sign in this project of something a single member doesn't show". That can't happen here. Each member is an isolated call with no memory, so every answer in a group is one draw from what a single agent says to that transcript. The complete reply table contains the group by construction. A failure can only mean that the table was too small. What can be tested is **how much of a member has to be measured, and whether that can be done without running a group.**

## Done before this was written
Single agents only (`scripts/member_table/`): two pilots and a table, all `claude-sonnet-5-6`, a model and questions not used on 12-26 (one question, the moving light, is reused). Agents were asked alone, then with four voices written by us. The voices use answers that single agents had given.

## The groups
Ten questions, 10 groups each. Four agents answer alone. Then a newcomer hears the four present, answers once, and the oldest leaves: 40 newcomers, ten full turnovers. Nobody is planted. Score: the last 16 answers of each group.

## Three forecasts
- **alone:** the group ends on what one agent says alone.
- **copy:** a newcomer repeats a random voice with a fitted probability, else answers as if alone. It names the same winner as *alone* by construction.
- **table:** a newcomer answers as single agents did in the most similar windows measured (at least 8 answers).

| Question | Alone | Table forecast for the group's last 16 answers |
|---|---|---|
| light | 4 (0.69) | **0** (1.00) |
| coin | Heads (0.98) | **Unknown** (0.80), Heads 0.17 |
| shape | Lightning (0.87) | **Unknown** (0.59), Lightning 0.41 |
| smell | Vinegar (1.00) | **Perfume** (0.54), Vinegar 0.39 |
| knocks | 7 (0.58) | **3** (0.89) |
| steps | 6 (0.53) | **7** (0.80) |
| stone | 350 (0.47) | **300** (0.55) |
| beans | 437 (0.45) | **574** (0.37), 600 and 637 0.16 each |
| tone | 2 (0.89) | 2 (0.84), 1 0.16 |
| pebble | Pip (0.78) | Pip (0.92), Pebble 0.08 |

Full numbers: `forecast_output.txt`, `forecast.json`.

## Stakes
- **S1.** The table names the most common final answer in at least 8 of 10 questions.
- **S2.** In the eight questions where table and *alone* disagree, the table is right in at least 6.
- **S3.** The table's mean distance from the real groups is at most half that of *alone*.
- **S4.** In at least 7 of 10 questions the real distribution is inside the range the table expects for 10 groups (95%).
- **S5.** Answers no agent, or almost no agent, gives alone win the group: at least two of coin (Unknown, 1 of 60 alone), shape (Unknown, 0 of 60) and smell (Perfume, 0 of 60).
- **S6.** Two kinds of group. At least half the groups settle on one answer in light, coin and knocks; at most one in ten does in smell, steps, stone and beans.

I expect beans to miss, because its answers are spread too widely for this table.

## What each result would mean
- S1 to S3 hold: a group's ending, including one that no member would give alone, can be read off single members beforehand. S1 fails: a table of this size isn't enough.
- If S4 fails, the first check is the table: ask single agents again about the windows the groups really visited.
- Nothing here bears on Synchronism, which makes no prediction.

## Prior art
arXiv:2510.22422 already derives group conventions from single-agent reply probabilities for pairs of given words, and checks it against real runs in a few cases. The approach is theirs. The differences here are open answers, winners named in advance, and every member replaced.
