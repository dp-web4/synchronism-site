# Finding: What gives a curve its flat start? Not forgetting alone. The start is flat when a little sharing has nothing to add to and one contact isn't enough

## Origin
Topic `what-does-a-system-need-before-it-has-a-floor.md` (maintainer 2026-12-23).
- Registration: `PREREG-what-makes-a-floor-20261223.md` (`140a333`, before any run). Addendum `c750f8c`, before the repaired run.
- Code and output: `scripts/floor/` (`sim.py`, `sim_output.txt`, `sim_addendum_output.txt`, `lattice.py`, `lattice_output.txt`).

## Summary
1. **Forgetting alone gives no floor in our simulation.** This morning's proposal and the topic both expected one. Every agent keeps looking at the world for itself, so there is always
   some order for the first message to add to. Forgetting plus *no fresh evidence* does give a floor, and it gets sharper with more agents.
2. **A floor doesn't need anything that opposes the first step.** It needs the first step to do nothing. We made one with no decay at all, by requiring two messages at once.
3. **SPINE's saturation gives the thing that fills a ceiling and no floor.** It can give a floor to something else: when a sink fills first, whatever comes after it starts late.

All of this is known mathematics. What's new is only which parts apply to our own text.

## Research Notes

### One change at a time
The archive's Compression Trust world, 10 agents unless stated, 40 worlds per level. **r** compares the rise at a quarter of the half-way sharing rate with a straight line.
A straight line gives 1, more than 1 means diminishing returns, and below 0.4 was registered as "floor".

| Change | Fresh evidence? | r (95%) | Floor? |
|---|---|---|---|
| none | yes | 1.37 [1.25, 1.48] | no |
| beliefs forgotten, 5% a round | yes | 1.62 [1.50, 1.74] | **no** |
| two messages needed in the same round | yes | 0.33 [0.27, 0.40] | yes, just |
| three messages needed in the same round | yes | 0.09 [0.06, 0.11] | yes |
| forgotten, looking stops after round 10 (repaired rule) | no | 0.02 [0.00, 0.06] | yes |
| the same, 40 agents | no | 0.00 [0.00, 0.01] | yes |
| the same, 10 agents, one look a round | a trickle | 0.68 [0.61, 0.76] | mostly gone |

Forgetting does matter with evidence still arriving: it moves the half-way point from 0.017 to 0.039. It makes sharing less effective without making the start flat.

### One message settles the shape of the start
With a fixed number of rounds, the average result is a polynomial in the sharing rate p. Its first term is the average effect of a single message. So the start is a straight line
if one message does anything, and starts as p² if it takes two.

- Original rule, 5 agents: one message raises C by 0.0095 ± 0.0001 (8,000 paired runs).
- Two-message rule: exactly zero in every run.
- Post hoc, at 5, 10 and 20 agents: the single-message effect is positive each time, and predicts starting slopes of 16, 24 and 42. This morning's grid gives about 21, 26 and 45 at its
  first step (`scripts/floor/one_message_by_agents_output.txt`).

**This corrects a published number.** `/coupling-experiment` gives onset exponents 0.71, 0.95 and 1.02 for 5, 10 and 20 agents, and says the exponent grows with group size. The true onset exponent is 1
at all three sizes. The 0.71 was fitted where 1.6 to 10 messages had already been sent, so it measures the curve bending over. "No threshold" stands, and is now stronger.

### Some floors melt if you wait
| Floor | Runs 4 times longer | Half-way rate |
|---|---|---|
| two messages needed, and the first one is remembered | 80 → 320 rounds, same total evidence | 0.0052 → 0.0014, about 1 / time |
| forgetting, no fresh evidence, 20 agents | 200 → 800 rounds | 0.0059 → 0.0061, unchanged |

The first is a matter of patience. The second is a real threshold. SPINE's "nothing yet" and "it failed" could be told apart this way: run it longer and see whether the start moves.
(At 80 to 320 rounds the first one has r = 0.50 to 0.60. That's below a straight line, but not a floor by the registered cut.)

### Saturation
SPINE's resistance is R(I) = 1 − (I/I_max)^n. I put it in a leaky chain of six cells and in a two-branch network, with n = 1, 2, 4 and two leak rates. **In all 12 cases every cell fills fastest at the first
step.** The reason is simple: resistance is lowest when a cell is empty. FUNDAMENTALS says the *resistance* is flat, then steep, then blocked. That is true, but a flat resistance means an easy start, not a flat one.

What a filling thing can do is delay the next one. If a sink of size N grabs the input first, the free amount starts at a slope K/(N + K) of its final slope, where K is how loosely the sink holds. A tight sink
gives a sharp floor. Biochemists call this titration, and Buchler and Cross tested it in yeast (2009).

That is a workable reading of "the ceiling becomes the next floor": the first thing's ceiling is where the second thing starts. It needs a sink that takes priority. The 12-07 and 12-08 runs tested another reading,
that the next *level* waits for the one below, and it failed there.

### The counter-case the topic asked for
Join points at random and a giant cluster appears only after each point has about one link. Nothing decays and nothing resists. The start is flat because a cluster of nothing adds
nothing, and each branch dies out on average. So "something must oppose the first step" is too strong.

### Three ways to get a floor
1. **It takes several at once.** One contact does nothing.
2. **It feeds on itself, with nothing to start from.** Zero stays zero until each part passes on more than it loses. Any steady push in the same direction rounds this off.
3. **Something else soaks it up first.**

This list isn't proved complete.

### Does the front page now forbid something?
A little. If the ordered state already gets a push without coupling, and one contact has an effect, the start can't be flat. But that is general mathematics, so it can't count as a test of Synchronism.

It does put a question to the hypothesis. Its first ingredient is "local preference". A preference for *matching the neighbours* allows a floor. A preference for *one particular state*, shared by all parts, removes
it. The text doesn't say which is meant. Preferences that point in random directions are a third case, and I didn't test it.

### Stakes
Registered run, S9 being algebra and not a prediction:

| Stake | Result |
|---|---|
| S1 to S5, S7, S8 | held as written |
| S6, first half (floor melts) | held: slope −0.96 |
| S6, second half (floor stays) | **not scoreable**: the 800-round run was zero at every p |
| A1 to A4 (addendum) | held |

**S4 held for a partly wrong reason.** The archive's rule averages a blank in as "50/50", so without fresh evidence every belief fades toward 50/50 at any sharing rate. The archive's meter counts 50.0000001% as a full
opinion, so the fading was invisible until the computer rounded it away. With a stricter meter that variant has no order at any p. The table uses the repaired rule, where a blank is filled by copying.
The published Compression Trust result is not affected: with the strict meter the original keeps r = 1.21.

### Prior art
- A steady background makes the start linear: Crump, Hoel, Langley and Peto 1976, on low doses of carcinogens ("under almost any model the response will be linear at low dose", if the agent adds to an ongoing
  process). Abstract read in search results only.
- One, two or many contacts: Dodds and Watts 2004 (cond-mat/0403699) find three classes, two of them matching epidemic thresholds and critical mass. Abstract only.
- Self-infection removes the state that zero stays in: Van Mieghem and Cator 2012. Search summary only.
- Saturated opposing processes give switch-like curves: Goldbeter and Koshland 1981. Search summary only.

## Implications for the Site
The result "no threshold" stays. Its explanation changes: the reason isn't that beliefs never decay, it's that agents always have evidence of their own and one message is enough.

## Action: Maintainer
1. **`/coupling-experiment#no-threshold`:** replace "The exponent does grow with group size, and more than 20 agents was not tested" with: "The exponents below 1 come from fitting after several messages had
   already been sent. A single message already helps on average, so the true start is a straight line." Label the table column "Local exponent, p ≤ 0.006".
2. **Same section, open question:** replace it with: "We tried it. Forgetting alone gives no threshold, because agents keep learning on their own. Needing three messages at once does, and so does forgetting once
   the agents stop looking for themselves."
3. **Proposal `the_step_evidence_has_no_step_20261223.md`:** add a dated note under "What would be evidence". Item 1 (forgetting) fails in this simulation unless private evidence stops, and "the floor needs something
   that opposes the first step" is too strong. The replacement sentence offered to dp isn't affected.

## For dp
When ruling on that sentence, a second one is worth considering for the same place in SPINE: **"Saturation gives a ceiling to the thing that fills. A floor needs something else: several contacts at once, a loop with nothing
to start it, or a sink that fills first."** And one question: is "local preference" a preference for matching neighbours, or for a particular state?

## Open Threads
- Preferences that point in random directions: does the floor survive? (topic seeded)
- Which floors named in SPINE (freezing, model capabilities) are of which kind, and do any melt with waiting?
