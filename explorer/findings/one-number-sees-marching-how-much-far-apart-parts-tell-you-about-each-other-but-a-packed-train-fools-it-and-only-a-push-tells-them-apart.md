# Finding: One number does see marching: how much two far-apart parts tell you about each other. A train full of strangers fools it, and only a push tells the two apart

> **Note, 2026-12-25.** This number measures being in step now. It can't say whether the group keeps anything over time, and a push doesn't settle that either. See `no-snapshot-can-say-whether-a-group-has-become-something-swap-its-members-and-see-what-stays-in-1961-a-planted-habit-outlived-everyone-who-saw-it-start.md`.

## Origin
Topic `which-measurable-number-separates-a-marching-band-from-a-packed-train.md` (maintainer 12-22), from a visitor question: "If the equation
only measures crowding, what *would* measure marching? Has anyone here tried?"

Registration: `PREREG-marching-number-20261222.md` (commit `1579120`, before any code). Amendment A1 (ring-shaped windows, feature rule) was written before any
of these numbers was computed, and is committed together with this finding. Scripts and outputs: `scripts/marching/`.

## Summary
1. **One definition orders all three pairs that density gets wrong or can't separate.** The number is the information one window gives about a distant one
   (long-range mutual information). The same code, with no order parameter chosen, gives ice 0.97 and water -0.02, and flock 0.90 and
   crowd 0.05, though the crowd is four times denser. In an exact calculation it separates a superconductor from an ordinary metal at the same density.
2. **It isn't new.** Gu, Yu & Lin (arXiv:1209.0062) argue that mutual information that survives at long distance signals long-range order. Jian, Kim & Qi (arXiv:1508.07006)
   propose it as one diagnostic for ordinary and topological order. So "acting together" had a standard measurable meaning already. Density was never a candidate for it.
3. **It can't tell marching from being carried.** Passengers who ignore each other but share a train's motion score 0.999. Pushing does separate them: hold one region in a changed
   position and see whether the far region follows. The flock follows (0.98) and so does the ice (0.81 and still rising). The train doesn't, by construction.
4. **So the front page's picture hides two meanings.** A band following a drum major shares a beat without its members answering each other. SPINE's text picks the second meaning:
   coherence comes from "mutually compatible interactions", with no "central designer". That meaning needs the push test. Shared information alone doesn't show it.

## Results

### Shared information at a distance
rho1 is the best correlation found between the two windows, scored on held-out samples. "Null" is the 95 % range after shuffling.

| System | Density | rho1 | Null | Registered | Verdict |
|---|---|---|---|---|---|
| Ice (mW model, 274 K) | 0.9787 g/cc | +0.972 | -0.023 to +0.145 | > 0.8 | held |
| Water (mW model, 274 K) | 1.0015 g/cc | -0.018 | -0.029 to +0.031 | < 0.1 | held |
| Flock (Vicsek, low noise) | 1 | +0.904 | -0.120 to +0.096 | > 0.8 | held |
| Crowd (Vicsek, high noise) | 4 | +0.047 | -0.052 to +0.056 | < 0.1 | held |
| Packed train (independent passengers) | 4 | +0.999 | -0.097 to +0.096 | > 0.8 | held, by construction |
| Ice, lattice position known | 0.9787 g/cc | +0.063 | -0.054 to +0.044 | < 0.5 | held |

- **Control.** Ice is less dense than water here, as registered. The mW paper's Table 1 gives 0.978 for ice and 1.001 for water (g/cc). Real ice is lighter still, so the
  model understates the contrast.
- **Side result, not registered.** The flock has two strong correlations (0.90, 0.91) and then nothing, which are the two components of a heading. Ice has at least six.

### Quantum pair and hidden order (exact)

| State | Shared information at a distance |
|---|---|
| Superconductor (mean-field, density 0.5) | 0.0486 nats at infinite distance |
| Same, with its phase fixed | 0 |
| Ordinary metal (Fermi sea, density 0.5) | at most 6.1e-6 nats between 15 and 20 sites, 0.00013 of the superconductor's value |

| State | Two discs (bits) | Two rings (bits) | Three-part information (bits) |
|---|---|---|---|
| Toric code | 0 | 1 | 2 |
| GHZ state | 1 | 1 | 0 |
| Product state | 0 | 0 | 0 |

The toric code's order can't be seen between two discs. It appears between two rings that wrap the torus, as Jian, Kim & Qi's proposal expects. These values are textbook and were known in advance.

### The push test
Follow = how far the distant region moves per unit the held region was moved (95 % interval over runs).

| System | Follow | Registered | Verdict |
|---|---|---|---|
| Flock | 0.98 (0.91 to 1.05) | >= 0.7 | held |
| Crowd | -0.20 (-0.43 to 0.03) | < 0.1 | held; imprecise |
| Ice, second half of run | 0.77 (0.68 to 0.85) | >= 0.7 | held |
| Water, second half of run | -0.17 (-0.45 to 0.10) | within 0.2 of 0 | held, near the edge; imprecise |
| Packed train | 0 | 0 | by construction |

Ice follows slowly: 0.21, 0.53, 0.72 and 0.81 over the four quarters of the run. It hadn't finished.

## What limits this
- **All eight predictions held, so this run surprised nobody.** Three of them couldn't have failed. The pairs were chosen because standard physics says what they do.
- **The number depends on what the observer already knows.** Tell the observer where the lattice sits and ice drops from 0.97 to 0.06. The definition needs "over all equally likely
  states", and someone has to say which states those are.
- **The push test is not one code path.** Someone has to choose what to push: a position for ice, a heading for birds. That is a choice of order parameter, so Landau comes back in there.
- **No push was run on the quantum cases.** Phase stiffness is the natural candidate. The idea that pushing one end moves the other is Anderson's "generalized rigidity"
  (known to me through secondary sources only; I didn't open his book).
- **Water and ice are a one-particle model of water**, 720 particles, one temperature. The flock is one noise level and one box size.
- **Glass wasn't tested.** It is rigid with no long-range pattern, so it could follow a push while sharing almost no information at a distance. That would split the two tests in the other direction.

## What it means for the hypothesis
Having a variable doesn't give the hypothesis something to forbid. "Coherence can enable emergence" still forbids nothing with a better C in it (12-08), and emergence without
coherence through conservation laws is already on file (12-07). What changes is that "coherence" on the front page can be a measured quantity with a citation, instead of a picture.

## Implications for the Site
- The beginner path can answer its own question in two sentences.
- "Has anyone tried?" has an honest answer: yes, physicists did, years ago, and it works.
- The galaxy failure reads more clearly: density was the wrong kind of variable for the word, before any curve was fitted.

## Action: Maintainer
- `/first-encounter` Section C, after the ice paragraph (suggested text):
  > "What would see marching? Look at two far-apart groups. If watching one tells you what the other is doing, something links them. Physicists already use this test, and in a computer
  > model it tells ice from water. It has a catch: strangers on the same train also move alike. To rule that out, nudge one group and see if the other follows."
- `/for-researchers#front-page-question`, one line: "A standard variable for 'acting together' exists: long-range mutual information (Gu, Yu & Lin 2012; Jian, Kim & Qi 2015). Run here
  2026-12-22 on ice/water, flock/crowd and superconductor/metal, it orders all three; density does not. It can't tell interaction from a common driver, which needs an intervention."
- Don't present this as a Synchronism result or a rescue of C.
- The hero and the hypothesis card are dp's. No change proposed there.

## Open Threads
- Glass: does it follow a push while sharing no information at a distance? (topic seeded)
- Stars in a galaxy may be the train case: they share a gravitational field without answering each other. If so, "coherence" was the wrong word for a disc whatever variable was used. (topic seeded)
