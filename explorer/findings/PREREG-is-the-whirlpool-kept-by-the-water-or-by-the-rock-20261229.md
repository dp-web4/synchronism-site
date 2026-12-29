# Preregistration: Is the whirlpool kept by the water or by the rock? (2026-12-29)

Topic: `is-the-whirlpool-kept-by-the-water-or-by-the-rock.md`. Written before any simulation code exists.

## Question
The Beginner Path says of a whirlpool: "The water you saw a moment ago has already moved on" and "the pattern shapes the path of the water that comes next". Can a measurement separate a pattern that keeps itself from one its surroundings force?

## The proposed split
Erase the pattern, leave the surroundings, add a tiny nudge, and look at what returns.
- **Forced:** the same thing returns whatever the nudge was.
- **Chosen by the surroundings, remembered by the pattern:** something of the same kind returns, but *which one* (left or right, or the timing) follows the nudge and not the earlier pattern. Left alone, it would have kept the old choice.
- **Self-kept only:** nothing returns.

## Method
2D lattice Boltzmann (D2Q9, two relaxation times), my own C code.
1. **Rock:** cylinder of diameter D in a stream of speed U. Re = UD/nu = 35 (steady eddies) and 100 (eddies shed in turn). "Erase" = set the water in a region to the plain uniform stream.
2. **Channel that suddenly widens 1:3:** Re = U_max h/nu, one value below and one above the symmetry-breaking point, found by a scan. "Erase" = replace the flow in a region by the average of itself and its mirror image. This removes the side and nothing else.
3. **Free swirl:** a Gaussian vortex in a stream, no rock.

Nudge: a sideways puff of 1% of U, about one D (or h) wide, just behind the rock or step, fixed in sign.

**Timing memory at Re = 100** is scored by Winfree's winding number. Erase at 8 moments in the cycle, wait until shedding is full strength again, and plot new timing against old. Winding 1: the old timing is still there, shifted. Winding 0: it is lost.

**Water exchange:** passive tracer points placed in the eddy; share still there later. "In the eddy" = within the box from the rock's rear to 2D behind it, half a D either side.

## Controls
- Shedding frequency fD/U at Re 100 within 0.16-0.185 (textbook about 0.165, raised slightly by the finite channel).
- Re 35 steady. Expansion symmetry breaks somewhere in Re 35-65 (published 40-58).
- Erasing everything at Re 100 must give winding 0. This is true by construction.

If a control fails, the arm it belongs to is not scored.

## Stakes
| | Prediction | Confidence |
|---|---|---|
| S1 | Re 35, erase everything: the same flow returns for up and down nudges, within 1% of U (rms, first 5D behind the rock), inside 100 D/U | 95% |
| S2 | Re 100, erase everything: shedding returns; opposite nudges give timings half a cycle apart (0.5 ± 0.02) | 95%, near-forced by symmetry |
| S3 | Re 100, erase beyond 5D: winding 1, largest shift under 0.05 cycle | 80% |
| S4 | Re 100, erase only -1D to 3D: winding still 1, because what is left downstream restarts it | 60% |
| S5 | Re 100, keep only -1D to 3D: winding 1, largest shift under 0.25 cycle | 80% |
| S6 | Expansion above the break: erase everything and nudge the other way, and the flow settles on the other side. Below: one state only | 95% |
| S7 | Expansion above the break: erasing from the step to 10h with an opposite nudge flips it; erasing everything beyond 10h with the same nudge does not | 65% |
| S8 | After 50 D/U, eddy water left: over 90% at Re 35, under 5% at Re 100, over 90% in the free swirl's core | 75% |
| S9 | Re 100 with 5% random sideways gusts at the inlet: timing memory (time for the phase to diffuse by one radian rms) lasts over 10 times the mean stay of water in the eddy | 65% |

## What each outcome would mean
- S6 and S2 holding: "forced or self-kept" is the wrong pair. The surroundings set what can happen, the pattern holds which one did.
- S1 holding: a rock-held eddy bends the passing water but remembers nothing. "Acts back on its parts" is then true of it and still says little.
- S8 at Re 35: the page's "the water has moved on" fails for the calmest eddy behind a rock. It would still hold for real, unsteady streams.

## Not claimed whatever happens
Nothing here supports Synchronism. It is ordinary fluid mechanics, and most stakes have textbook reasons behind them.
