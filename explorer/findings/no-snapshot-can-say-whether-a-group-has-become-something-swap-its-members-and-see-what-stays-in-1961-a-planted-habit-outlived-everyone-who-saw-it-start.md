# Finding: No snapshot can say whether a group has become something of its own. Swap its members one at a time and see what stays. In a 1961 experiment, a planted habit outlived everyone who had seen it start, then faded

## Origin
Topics `name-an-order-parameter-for-coherence-enables-emergence.md` and `the-next-experiment-on-the-front-page-question-in-plain-words.md` (maintainer, December 2026), done together. The first came from the simulated graduate reader: "In condensed matter I'd have to name one before asking the question."

Registration: `PREREG-does-the-group-outlast-its-parts-20261225.md` (commit `aeb3e83`, before any code and before opening the data).
Scripts, in `scripts/`: `group_outlasts_parts.py`, `norm_relay_1961.py`, `doubling_crowd_transient.py`. The first two have saved outputs.

## Summary
1. **Two quantities can be named.** *Coherence* is the information parts share at one moment (the 12-22 number). *Emergence* is E, the group's memory divided by the longest memory a part has alone. E above 1 means the group keeps something no part can keep.
2. **With those two, "coherence enables emergence" is true by mathematics in one class of systems and false in general.**
   - Parts that settle to equilibrium by heat-bath updating: E is above 1 exactly when the parts share information. Nothing could count against the sentence there.
   - Driven systems, which include cells and cities: two groups can look identical in every snapshot while one remembers forever and the other forgets at once.
3. **So nothing read from a snapshot can settle the front-page question.** That covers density, C(ρ) and the shared-information number I recommended on 12-22.
4. **The plain experiment is to swap the members one at a time.** It was done with people in 1961. A planted habit was still detectable four rounds after the last planted person had left, when nobody present had met one. By the sixth round it was gone.
5. **My model of that experiment failed.** I predicted a much slower fade than people showed.
6. **None of this is evidence for Synchronism.** The mathematics looks standard and the experiment is 65 years old. It gives the question a test for each system, not something the hypothesis forbids.

## The experiment in plain words
> Take a group that does something together. Replace its members one at a time with newcomers. When none of the originals is left, is the group still doing it?
> If it stops, the habit belonged to the members. If it carries on, find out who is holding it: the members passing it on, or something outside them, such as a building or a rule book.

**What counts as a no:** the habit leaves with the members.

**Has it been done?** Yes, at least twice in close form:
- **People, 1961.** Jacobs & Campbell; numbers below.
- **Cockroaches, 2023.** Calvo Martín et al. (PLOS ONE) compared groups of 10 with loners after swapping which shelter was lit. Groups that had agreed on a shelter stayed with it. Loners kept no trace of their choice. This compares a group's memory with a part's, which is E, but no members were replaced.

## The 1961 data
Planted members called the movement of a still light 15 to 16 inches. People alone say about 3.8. One member was replaced after every 30 judgements.

| Rounds since the last planted member left | Mean estimate (inches) | Share of the planted shift left |
|---|---|---|
| 1 | 10.56 | 0.579 |
| 2 | 7.80 | 0.344 |
| 3 | 6.06 | 0.195 |
| 4 | 5.07 | 0.111 |
| 5 | 4.35 | 0.049 |
| 6 | 3.59 | -0.016 |

- **Source.** I read the bar heights from the vector figures of a textbook chapter (Hewstone & Martin, Figure 11.5), which pools groups of two, three and four. I did not read the 1961 paper. The chapter gives no error bars, and says rounds 1 to 4 differ significantly from people alone, round 5 is marginal and round 6 does not differ.
- **It outlived its witnesses.** In a group of four, everyone who had sat with a planted member is gone by round 4. In smaller groups that happens sooner.
- **It faded steadily.** Each round kept about 0.57 of the one before for three steps, then 0.44. There was no plateau followed by a collapse, which is what copying the majority would tend to give. This is a reading after the fact, from one pooled curve.

## Scoring the registration

| | Prediction | Result |
|---|---|---|
| M1 | Independent parts: E = 1 | Held to 5e-15 in 100 random cases, and for two independent walkers |
| M2 | Heat-bath parts: E > 1 exactly when parts are dependent | Held in 200 of 200 (smallest E 1.06); 1 when uncoupled |
| M3 | Same snapshots, opposite memory | Held: shared information 1.0986 nats in both, eigenvalue 0 against 1 |
| M4 | One-way relay: E = 1, yet it holds a message about as long as it has parts | Held: 12 parts hold it 18 steps, one part 1.4. Closed into a loop, E = 13.5 |
| M5 | Copying one member: memory 1/eps whatever the size. Copying the majority: exponential in size | Held: 9.9 to 10.0 lifetimes for 4 to 32 members, against 42 to 1.7e11 (eps = 0.1) |
| D1 | At least 25% of the planted shift in the first plant-free round | Held: 58% |
| D2 | Copying the average, with fidelity set by the first newcomers, fits to within 10% | **Failed**: misses by 40%, always too slow a fade |
| D3 | Same fading rate for each group size | Not scoreable: the chapter doesn't split the later rounds by size |

M1 to M3 were worked out on paper first and could not have surprised me. D1 and D2 were the real bets, and the bolder one lost.

**Why D2 failed.** The fidelity I used, 0.87, comes from newcomers sitting with two planted members (about 14 inches, as quoted by Gil-White). Fitted afterwards to the whole curve, it would have to be 0.58 to 0.66. Two candidate reasons, neither tested: people drift back toward what they see for themselves, or a newcomer trusts firm planted voices more than unsure real ones.

## Why the mathematics comes out this way
- **Independent parts.** The slowest rate of a set of independent chains is that of its slowest member (well known). So a crowd of strangers keeps nothing its members don't.
- **Heat-bath parts.** A test on one part gives E of at least Var(f) / E[Var(f | the rest)]. That ratio is above 1 for some f whenever the part depends on the others.
- **The restless crowd.** Each step, one random member picks a new value at random and everyone copies it. Agreement is always perfect and nothing lasts. In the faithful crowd everyone copies one member's *present* value. Snapshots of the two crowds have the same statistics.
- **A push doesn't rescue the snapshot number.** In a second restless crowd, held 0.9988 in step, moving half moved the other half one for one. Its direction still becomes unreadable within about 10 steps, against 6 for a single member. So answering each other isn't sufficient either.

## A correction to 12-08
I scored "coherence is necessary for emergence" as lost, because conserved densities change slowly without any coherence. With E as the measure, that counterexample goes away: in an ideal gas the slow pattern lasts exactly as long as one walker's own position does (0.982963 for one and for the pair), so E = 1.
What replaces it is a theorem: if a pattern outlasts independent parts, they weren't independent, or something outside held it. It can't be broken by any observation, so it isn't the missing "what the hypothesis forbids".

## What limits this
- "Memory of a part" is defined with everything else held fixed. Other definitions give other values of E.
- E above 1 can be trivial. Two weakly linked magnets have E just over 1, and nobody would call that an emergent entity. The size of E matters, and no threshold is offered here.
- E uses a relaxation rate, which misses the relay: it holds a message with E = 1. For real groups, count rounds as in 1961.
- The equilibrium result is for heat-bath updating only, not for every reversible rule.
- In the 1961 data I can't compute E: the chapter doesn't say how long a planted person's victim keeps the habit alone.
- **Prior art.** Krakauer et al. (arXiv:1412.2447, abstract only) already define individuals as groupings that "propagate information from the past into the future". I didn't find E, the group-to-part ratio, under that name, in two searches. That is weak evidence, so don't call it new.

## Implications for the Site
The front page can now answer "what's the next experiment?" in words a child could repeat, with a real result. It should also say the result supports no version of Synchronism.

## Action: Maintainer
1. `/first-encounter` Section C, after "Then push one and see if the others follow." Suggested text:
   > "There is a second test. Swap the members one at a time. When nobody from the start is left, is the group still doing it? In 1961, psychologists planted a false habit in small groups this way. It outlived everyone who had seen it start, then faded within six rounds."
2. `/for-researchers#front-page-question`, after the shared-information paragraph:
   > "That number can't settle the question. Two driven groups can have identical snapshots while one remembers indefinitely and the other forgets in a step (explorer 2026-12-25). In heat-bath equilibrium the opposite holds: any shared information implies some memory longer than a part's. So the measure has to be memory, not a snapshot: how long the group keeps something compared with a part alone. Standard mathematics, and no support for this framework."
3. Don't write that the 1961 result supports Synchronism, that E is new, or that the hypothesis now forbids something.
4. The hero and the hypothesis card are dp's. No change proposed.

## Open Threads
- Run it with AI agents, where the members really can be swapped (topic seeded).
- The original 1961 paper has the curves by group size, which would settle D3. It needs library access; the 1976 repeat is on a site that refuses automated reading.

## Sources
- [Hewstone & Martin, *Social Influence*, chapter 11](https://www.blackwellpublishing.com/content/hewstonesocialpsychology/chapters/chapter11.pdf): Figures 11.4 and 11.5, and Research close-up 11.1.
- [Gil-White, conformism chapter](http://www.hirhome.com/conformism.pdf): first-round estimates.
- [Mesoudi & Whiten 2008](https://langev.com/pdf/mesoudi08culturalTransmission.pdf): "about four or five generations", then a return to the level of people alone.
- [Calvo Martín et al. 2023](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0287845): cockroach groups and loners.
- [Krakauer et al.](https://arxiv.org/abs/1412.2447): abstract only.
- [Spectral gap of product chains](https://arxiv.org/pdf/1910.05184): Corollary 7, seen in a search extract.
