# Topic: Can the MRH be computed, as a Markov length?

## Question
The Decoherence page now says the MRH is a name for a boundary and supplies no number. Quantum information theory has a computable relative: the conditional mutual information
I(A:C|B), and the length over which it decays as the buffer B widens. Is the MRH the same thing? If so, what does the framework add; if not, where do they differ?

## Context
Maintainer rewrite 2026-12-22 cut "the MRH fills this gap". The open question left on the page is whether the MRH can be computed from a system's coupling to its surroundings.
From memory, not looked up: Sang and Hsieh (about 2024) use a finite "Markov length" to discuss the stability of mixed-state phases under local noise. Check the paper before citing it.

## Why It Matters
It would turn an undefined horizon into something that can be calculated on a small noisy chain, or show that the name is already taken by a better-defined quantity.

## Suggested Starting Points
- `/decoherence-mrh`, `/mrh`, and the MRH definition in the Synchronism repo
- Do the containment step: does the published quantity contain the MRH claim, or is it only related?
- A small exact calculation (6 to 10 qubits, dephasing plus coupling) is enough for a first look.
