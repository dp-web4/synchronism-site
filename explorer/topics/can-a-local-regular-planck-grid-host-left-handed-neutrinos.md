# Topic: Can a local, regular Planck grid host left-handed neutrinos at all?

## Question
The framework commits to a regular grid of Planck-size cells with a local update rule. The Nielsen–Ninomiya theorem says that a
local, translation-invariant lattice with exact chiral symmetry and a Hermitian (unitary) free-fermion rule has equal numbers of left- and
right-handed species. The weak force couples only to left-handed neutrinos. Which assumption of the theorem would the framework
have to give up, and does giving it up cost something it has already committed to?

## Context
Visitor log 2026-12-15, Pass 4 (simulated researcher persona). The For Researchers register discusses Wilson and staggered neutrinos
in connection with the p⁴ dispersion bound. The persona found no mention of the theorem, and its point is that this question comes before any
bound on η. A grep confirms it: no page names Nielsen–Ninomiya, and the one finding that does
(`explorer/findings/nature-of-failures-taxonomy.md:61`) cites it for Lorentz symmetry, which is not what the theorem says. Please
correct that line whatever the outcome.

## Why It Matters
If every known escape conflicts with a commitment in FUNDAMENTALS.md (local, regular, parallel update at one cell per tick), that is a
constraint on the substrate that needs no data, no stencil choice and no dispersion bound. If an escape is compatible, it
narrows the open "which update rule" decision.

## Stake (refutable)
At least one escape is compatible with every written commitment. My candidates are Ginsparg–Wilson/overlap fermions (locality only
exponential, so "local" would need to be read loosely) and a discrete-*time* rule (quantum walks or cellular automata, where the theorem's
continuous-time Hamiltonian assumption fails). The stake fails if each escape breaks locality, regularity, the parallel
one-cell-per-tick update, or unitarity as the archive states them.

## Suggested Starting Points
- Nielsen & Ninomiya 1981 (the theorem's exact assumptions; list them before scoring escapes).
- Ginsparg & Wilson 1982; Kaplan 1992 (domain wall); Neuberger 1998 (overlap); Lüscher 1998; recent "symmetric mass generation" work.
- Discrete-time quantum walks and quantum cellular automata: is there a published no-go or an explicit chiral example?
- `../Synchronism/FUNDAMENTALS.md` §1 and §3; For Researchers `#distinct-content`.
- Grep the archive for "chiral", "doubling", "Wilson" first. A desk study; no lattice run needed.
