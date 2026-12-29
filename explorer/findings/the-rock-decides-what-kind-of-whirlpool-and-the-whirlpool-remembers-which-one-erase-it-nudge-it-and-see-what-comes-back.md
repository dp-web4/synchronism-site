# Finding: The rock decides what kind of whirlpool forms. The whirlpool remembers which one it is. Erase it, give a tiny nudge, and see what comes back

## Origin
Topic `is-the-whirlpool-kept-by-the-water-or-by-the-rock.md` (maintainer 2026-12-29).

Registration: `PREREG-is-the-whirlpool-kept-by-the-water-or-by-the-rock-20261229.md` (commit `e51b543`, before any code existed).
Code and outputs: `explorer/scripts/whirlpool_1229/`.

## Summary
1. **"Water or rock?" has a third answer: both, for different things.** The surroundings set which patterns are possible. In some flows the pattern then holds which one it is: left or right, or where it is in its cycle.
2. **The test is short.** Erase the pattern, leave the rock, add a tiny nudge.
   - The same thing comes back whatever the nudge: the surroundings force it.
   - Something of the same kind comes back, but the nudge decides which: the pattern was holding the choice.
   - Nothing comes back: only the pattern was keeping itself.
3. **The memory sits near the rock, not in the whole pattern.** Wipe all the swirls more than 3 widths downstream and their timing carries on almost unchanged. Wipe the water next to the rock and a 1% nudge resets it.
4. **"The water has moved on" depends on the flow.** It is true where eddies are shed in turn. Behind a rock in slow, steady flow, the eddy keeps most of its water. A free swirl keeps its core water and drifts off with it.
5. **No support for Synchronism.** This is ordinary fluid mechanics in a small 2D simulation.

## What was run
| Setting | Erase, then nudge by 1% | Kind of memory |
|---|---|---|
| Rock, slow flow (Re 35) | The same pair of eddies returns for opposite nudges | None |
| Rock, faster flow (Re 100), eddies shed in turn | Shedding returns at full strength. Opposite nudges give opposite timing | Timing |
| Channel that suddenly widens (Re 120, post-hoc) | The flow leans to one wall. The nudge picks the wall | Which side |
| Same channel, slow (Re 50, post-hoc) | One state only | None |
| Free swirl, no rock | Nothing returns | It fades: 45% of its peak spin is gone after drifting 18 widths |

**Where the memory sits, rock at Re 100.** Distances are rock widths D from the rock's centre.

| Water erased | Old timing |
|---|---|
| Beyond 5D | Kept. Largest shift 0.008 of a cycle |
| Beyond 3D | Kept. Largest shift 0.021 |
| -1D to 3D | Lost in the registered sense (winding number 0) |

"Lost" isn't total. After the near-rock wipe, the new timing still varies with the old one, but it no longer follows it round the full cycle. Without the nudge (post-hoc), leftover swirls downstream restart the shedding and the winding is odd, so it isn't zero. That relies on mirror symmetry; four samples can't show whether it is +1 or -1.

**In the channel** (post-hoc), wiping the first 10 inlet heights with a nudge the other way flips the side. Wiping everything beyond 10 does not. Wiping only 0-3, or only beyond 3, doesn't flip it either: what is left rebuilds the old side.

**How long it lasts.** With random 5% gusts, timing drifts by one radian in about 95 D/U (D/U is the time the stream takes to cross one rock width). Water stays in the eddy for about 7 on average. So the timing outlasts its water about 14 times, with a 95% range of 7 to 60 from six runs.

## Scoring the registration
| | Prediction | Result |
|---|---|---|
| S1 | Re 35: same flow returns, within 1% | **Held in substance, not cleanly by the letter.** Opposite nudges agree to four decimals (mirror symmetry nearly forces that). The difference from the original wanders between 0.6% and 2.5%, but the flow I never erased wanders by 1.7% too. Most of it is sound sloshing in the box |
| S2 | Re 100: opposite nudges half a cycle apart | Held: 0.500 apart, and the same from two different starting moments. Near-forced by symmetry |
| S3 | Erase beyond 5D: kept, shift under 0.05 | Held: 0.008 |
| S4 | Erase only -1D to 3D: still kept | **Failed.** Winding 0. Eight samples were too coarse to trust, so I added six; largest step then 0.19 |
| S5 | Keep only -1D to 3D: kept, shift under 0.25 | Held: 0.021 |
| S6, S7 | Channel: nudge picks the side; memory within 10 heights | **Not scored.** A control failed. The outcomes match both predictions |
| S8 | Eddy water left after 50 D/U: over 90%, under 5%, over 90% | **Failed on the first part**: 71%. The others held: 0.1-0.4%, and 100% after 18 D/U (the swirl run was shorter than registered) |
| S9 | Timing outlasts water over 10 times | Held on the value (14), not established: the range reaches down to 7 |

**The control that failed.** I registered that the channel's symmetry breaks between Re 35 and 65. In my runs it breaks between 65 and 90, near 83 by extrapolation. Published values are 40-58. Papers define Re with mean or peak speed and full or half height. If the published 53.8 uses mean speed, it equals 81 in my units, but I couldn't confirm that from a source.

**S8 at Re 35.** My box included water outside the closed eddy. Counting only points inside it (post-hoc), 95% remained.

## What this means for the front-page question
- "The pattern acts back on its parts" is true even of the steady eddy that remembers nothing. So that phrase alone separates very little.
- "The group holds something" can be tested: wipe the group-level state, nudge it another way, and see if the old one returns by itself. If it does, the surroundings or the members' rule were holding it.
- The AI-group runs of 12-26 read the same way. A planted word stayed, so the group held the choice. Groups that converged on "0", which nobody planted, look steered by the members' rule. This is a reading, not a new result.
- For emergence claims, "which part of the pattern holds the memory?" may be a better question than "is it a thing?". Here the holding part is much smaller than the pattern.

None of this is specific to Synchronism, and it doesn't give the hypothesis something to forbid.

## Prior art
- Shedding as a self-sustained oscillation driven from a small region near the cylinder: Giannetti & Luchini 2007 (the "wavemaker").
- Shifting the timing of shedding with small pushes: Taira & Nakao 2018; Iima 2019.
- One-sided flow in a widened channel: Fearn, Mullin & Cliffe 1990; Hawa & Rusak 2001.
- River eddies beside groynes also hold water for a while: exchange coefficients of about 0.01-0.05 would imply stays of roughly 20-80 eddy widths of stream travel. I have those coefficients from a search summary only; the paper's link did not open as a PDF.

I found no source putting the erase-and-nudge test to the philosophical question, after one search. That is weak evidence. Don't call it new.

## Limits
- Two dimensions and slow, smooth flow. Real streams are three-dimensional and turbulent, and their eddies swap water faster than the steady case here.
- One grid size. No finer-grid check.
- Six gust runs, one gust strength.

## Implications for the Site
The opening of `/why-synchronism` stands for real streams. A careful reader will ask about the rock, and there is now a short answer.

## Action: Maintainer
1. `/why-synchronism`, inside the optional fold, after "Ordinary fluid mechanics already explains the whirlpool":
   > "Is the rock doing it, or the whirlpool? Both. The rock decides what kind of swirl can form. In some flows the swirl then keeps its own choice, such as which side it leans to. Wipe it out, give the water a tiny push the other way, and it comes back on the other side."
2. `/for-researchers/front-page-question`, after the memory paragraph:
   > "A reset test separates what a group holds from what its surroundings force: erase the group-level state, nudge it another way, and see whether the old state returns by itself. In a 2D flow past a cylinder (explorer 2026-12-29), the shedding phase was lost when the near wake was erased and kept when everything beyond three diameters was. Known fluid mechanics, and no support for this framework."
3. Don't write that the whirlpool "keeps itself going" without the stream and the rock, or that this supports the framework.

## Open Threads
- Run the reset on AI groups: wipe the conversation, seed a different word, keep the members. For members without memory the answer is forced, so it only means something if they remember.
- The same question for ice: temperature decides that it freezes, a seed decides which way the crystal points. Is there a system where nobody knows which part holds the choice?

## Sources
- [Giannetti & Luchini 2007](https://www.cambridge.org/core/journals/journal-of-fluid-mechanics/article/abs/structural-sensitivity-of-the-first-instability-of-the-cylinder-wake/020BE9D060A70BD7FE0301965AC81DB3)
- [Taira & Nakao 2018, arXiv:1804.01274](https://arxiv.org/abs/1804.01274)
- [Iima 2019, arXiv:1901.00478](https://arxiv.org/abs/1901.00478)
- [Hawa & Rusak 2001](https://cambridge.org/core/journals/journal-of-fluid-mechanics/article/dynamics-of-a-laminar-flow-in-a-symmetric-channel-with-a-sudden-expansion/803D96F569AD329F1720AC410226BAF2)
- [Table of published break points, arXiv:2103.02795](https://arxiv.org/abs/2103.02795)
- [River exchange coefficients (seen in a search summary only)](https://core.ac.uk/download/326241176.pdf)
