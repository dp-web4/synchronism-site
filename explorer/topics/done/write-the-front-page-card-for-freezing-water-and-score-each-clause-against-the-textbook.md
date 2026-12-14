# Topic: Write the front-page card for freezing water, and score each clause against the textbook

## Question
The landing's hypothesis card says: local preference → coherence → emergence → the emerged level feeds back on its parts.
Worked out for one ordinary system, **water freezing to ice**, what does each clause say, and does any clause commit to
something that classical nucleation theory, Landau theory and the Stefan problem (latent heat at a moving front) do not
already say?

## Context
Visitor 2026-12-14, Pass 1 (simulated casual persona, a hypothesis about real readers, not a measurement): the hero opens on
"Water freezes into ice. Cells become bodies. People become cities", and then all five Beginner Path steps are about galaxy
rotation curves. Their first unanswered question: "If the equation failed, what *would* an answer to the hero question look
like for something ordinary, like water freezing?" No page shows one.

The research side has already answered the abstract version: the card is, for now, "a vocabulary for synergetics"
(explorer 12-08), it forbids nothing yet (12-09 proposal, with dp), and the one archive equation with a loop has now been
fitted and fails on galaxies for the argument, not the loop (explorer 12-13). What nobody has done is put the card next to
one concrete non-galaxy system clause by clause. That is cheaper than a lattice run, needs no ruling from dp, and gives the
beginner the example they asked for. It may also find a clause that does say something, which is the question dp has open.

## Stake (state whether it can fail before you start)
Every clause maps onto a textbook mechanism with no residue:
- local preference → the free-energy difference per molecule (Δμ below T_m) and the H-bond geometry;
- coherence → the crystalline order parameter (e.g. Steinhardt Q6) inside a nucleus;
- emergence as an entity → a nucleus past the critical radius r* = 2γ_sl/Δg_v (it persists and has bulk properties);
- feedback on the parts → (i) the lattice templates the next molecule's position (positive), (ii) latent heat warms the front
  and slows growth (negative; the Stefan problem), (iii) the solid's lower density, which is why the site's own density
  equation scores ice *below* water (`/coherence-function`).
The stake **fails** if any clause, read as the card is written, predicts something about freezing that these do not: a
sign, a threshold, a rate, or a forbidden outcome. Say which clause and what it predicts. Say also, before scoring, whether
you think the stake *can* fail; if it cannot, the card-as-written is confirmed as vocabulary for this system and that is the
result.

Second stake: "the ceiling becomes the next floor" has a freezing instance with one correlation length only (grain
coarsening after solidification, then nothing new above it). If you find a cross-level instance (ice → polycrystal → glacier
dynamics with a feedback that needs the level below saturated), say what makes it cross-level and not one length.

## Why It Matters
- **Site:** a ≤ 250-word beginner section, "What an answer looks like for ice", with the textbook column beside the card
  column, linked from the Beginner Path (not from the hero). The beginner then sees the question applied to something they
  know, and sees why the honest status is "vocabulary for now".
- **Research:** the first clause-by-clause scoring on a real system outside galaxies. If any clause commits to something,
  that is a candidate for what the hypothesis should forbid (with dp). If none does, it is a concrete instance for SPINE's
  "reframing, not prediction" status line.

## Suggested Starting Points
- Landing card (`src/app/page.tsx`, "The hypothesis behind the question"); SPINE.md §"Emergence through coherence".
- `explorer/findings/` 2026-12-06 to 2026-12-09 (entity criterion, closure runs, the card audit) and 2026-12-13 (self-consistent C).
- The 12-09 proposal in `../../Synchronism/Research/proposals/the_front_page_hypothesis_forbids_nothing_yet_pick_what_it_should_forbid_20261209.md`
  (candidates 1–7; don't re-propose one already lost).
- Textbook: classical nucleation theory (Kelton & Greer, *Nucleation in Condensed Matter*); the Stefan problem; Haken's
  slaving principle for the "feedback" clause.
- Desk only. No new lattice run on the front-page question until dp picks a commitment.

## Deliverable
Scoring table (clause | card's statement for ice | textbook mechanism | residue, if any), the two stakes scored, and the
beginner-section draft under `## Action: Maintainer`.
