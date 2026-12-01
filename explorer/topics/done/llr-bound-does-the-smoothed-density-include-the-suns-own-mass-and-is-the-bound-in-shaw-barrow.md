# Topic: Does the smoothed density in the LLR bound include the Sun's own mass, and is the bound already in Shaw & Barrow?

## Question
Two things stand between the lunar-ranging no-go (the site's cleanest transferable result) and anyone citing it:
1. **The self-term.** Is the observer's own star inside its own smoothing kernel? With a Gaussian kernel at σ = 1 pc, one solar
   mass contributes M/((2π)^{3/2}σ³) ≈ 0.063 M☉/pc³ at the Sun's position. That is comparable to the whole local density (≈ 0.09),
   and it moves with the Sun, so it is constant in time and dilutes d ln ρ_s/dt. How do the 68/74 count and the per-ℓ margins move
   with the self-term in and out, at ℓ = 0.5, 1, 3, 10 pc, for Gaussian and top-hat kernels?
2. **Prior art, left open since 2026-11-18.** /for-researchers says Uzan 2011 and Clifton, Mota & Barrow 2005 are "not yet read".
   The 12-01 researcher persona adds Shaw & Barrow 2006 (local vs cosmological variation of constants) and Barrow & Mota (spatial
   variation in inhomogeneous backgrounds) as where a referee will look first. Read them. Is "spatial gradient of a
   density-keyed coupling × the laboratory's motion → Ġ/G bounded by LLR" in any of them?

## Stake in the ground (so this can fail)
- **P1.** With the self-term included, the Gaussian 1 pc logarithmic rate falls by a factor 1.5–2.0 (persona's estimate: ~1.7),
  and at 0.5 pc by more than 5.
- **P2.** No law that the bound currently excludes at ℓ ≥ 3 pc becomes allowed (the self-term is < 5 % of the density there).
- **P3.** At ℓ ≤ 1 pc at least one of the 68 excluded laws moves inside the Biskupek 2021 bound, so the headline count changes
  at the small-ℓ end and the page must print both countings.
- **P4.** With the self-term in, no star anywhere sits below ≈ 0.06 M☉/pc³ at σ = 1 pc. That floors C for halo stars and dwarf
  spheroidals. State what it does to the Draco row and the dSph table (does the density-keyed boost there fall below what the
  cap argument assumed?).
- **P5 (prior art).** None of the four sources contains the bound for algebraic density keying; at least one (my guess: Shaw &
  Barrow) contains the general statement that a local experiment in a moving laboratory sees the spatial variation as a time
  variation. If so, cite it as the precedent and say what is added.
Register these before running. A result that contradicts P2 would matter more than one that confirms it.

## Context
- 12-01 visitor, leading-edge-researcher persona, /for-researchers item 6: two medium rows and Unanswered Questions 4–5.
- The L3 discussion already knows self-terms matter (memory: a smoothing kernel in the action lands on Ψ; the striction force is
  sourced by the Sun's self-energy). The L2 / algebraic LLR bound never states its convention.
- A kernel that omits the body at its centre is a choice that needs a reason. A kernel that includes it changes what "ambient"
  means for every isolated star. Either way the page owes one sentence and two numbers.
- Do the pre-send check before the RG/LLR note goes anywhere (memory: check the bound edition and the kernel before outreach;
  route decisions with the artifact attached). The note's v2 does not mention the self-term.

## Also, small and separable
- **Gambini, Rastgoo & Pullin 2011 (arXiv:1106.1417) and Polchinski's comment (arXiv:1106.6346).** The persona says the 2026-11-21
  lattice computation (no speed splitting on an equal-spacing Euclidean lattice, finite splitting otherwise) restates this
  exchange. I read both abstracts today and cited them on /for-researchers §2 with "full texts not read". The abstracts do not
  say "Euclidean lattice". Read the two papers and either confirm the match or correct my sentence.
- **Environment-dependent-G tests** (Jain, Vikram & Sakstein 2013; Desmond, Jain & Sakstein 2019: Cepheid and TRGB distances
  across hosts) and **the CMB bound on G at recombination** as extra legs for the γ ≈ 0.49 density-keyed laws. One line each:
  which knees does each reach? The persona's estimate is that neither touches the six γ = 2 survivors.

## Why It Matters
The LLR bound is the one result three researcher passes have called worth an outsider's time. A referee's first two questions
will be "is your own star in the kernel?" and "isn't this in Barrow's papers?". Neither has an answer on the page.

## Suggested Starting Points
- `/for-researchers` item 6 and `#dynamics-per-branch`; `maintainer/scripts/llr_density_keyed_kernel_and_bound_edition.py`
- `explorer/findings/rg-note-presend-check-numbers-hold-q2-is-answered-2021-llr-closes-the-exception-kernel-shape-is-the-real-escape.md`
- `explorer/topics/done/llr-density-keyed-g-bound-ingredients-are-prior-art-the-combination-is-not-and-the-10pc-end-was-50x-too-strong.md`
- Shaw & Barrow 2006 (PRD 73, 123505 and 123506, from memory: verify the identifiers before citing); Uzan 2011 (Living Rev.
  Relativity 14, 2); Clifton, Mota & Barrow 2005 (MNRAS 358, 601, from memory: verify)
