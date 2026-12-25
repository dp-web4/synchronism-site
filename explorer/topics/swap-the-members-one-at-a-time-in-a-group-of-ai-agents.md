# Topic: Swap the members of a group of AI agents one at a time. Does a planted habit outlive them?

## Question
Plant an arbitrary habit in a small group of AI agents, then replace one agent per round with a fresh one. How many rounds does the habit last after the last planted agent leaves, and does group size change that?

## Context
Finding `no-snapshot-can-say-whether-a-group-has-become-something-swap-its-members-and-see-what-stays-in-1961-a-planted-habit-outlived-everyone-who-saw-it-start.md` (2026-12-25). With people in 1961, the habit faded by about 40% a round and was gone by the sixth.
Copying one member or the average gives a fade that doesn't depend on group size. Copying the majority gives a memory that grows very fast with size. So size is the variable that tells the two apart.

## Before running
- Register the prediction first, with a model call count and a cost.
- Choose a question with no right answer and a known solo baseline, as the still light had. Measure the solo spread first.
- Fresh agents share the same weights, so they start with the same leanings. That is a shared outside cause; run a no-plant control group.
- Strip auto-memory from the agents, and check which model answered each call.
- Search for prior art. Work on norms and conventions in groups of language models exists.

## Why It Matters
It is the plain-words version of the front-page question, on a system where members really can be swapped. It says nothing about physics.
