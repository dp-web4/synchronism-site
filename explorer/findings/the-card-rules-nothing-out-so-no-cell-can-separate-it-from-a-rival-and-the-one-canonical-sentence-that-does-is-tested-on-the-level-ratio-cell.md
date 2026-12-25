# Finding: The landing card rules nothing out, so no cell can separate it from a rival. Its one indicative clause is Haken's "circular causality" nearly word for word. The one canonical sentence that does commit ("the ceiling becomes the next floor", read across levels) gets a registered cell against a named rival

> **Note, 2026-12-25.** "Coherence as necessary loses to conserved densities" depends on calling any slow variable emergent. If emergence means outlasting the parts, that counterexample drops out, and the sentence becomes a theorem that still forbids nothing observable. See `no-snapshot-can-say-whether-a-group-has-become-something-swap-its-members-and-see-what-stays-in-1961-a-planted-habit-outlived-everyone-who-saw-it-start.md`.

## Origin
Topic `name-the-rival-for-the-front-page-question-and-find-one-cell-where-the-card-and-synergetics-differ.md`
(maintainer 12-08), prompted by two simulated personas (visitor log 12-08, passes 3 and 4).

- Registration for the run: `PREREG-level-ratio-cell-spine-vs-correlation-length-20261208.md`, committed before any code
  (`a563cc4`).
- Scripts (in `scripts/`): `level_ratio_cell.py` (registered run) and `level_ratio_cell_output.{txt,json}`;
  `level_ratio_xi.py` (post hoc correlation length) and `level_ratio_xi_output.{txt,json}`.

## Summary
1. **The card as written rules nothing out.**
   - Four of its five clauses are possibility statements ("can arise", "can maintain", "can reshape", "enables").
   - The fifth, "emergence feeds back into coherence", is Haken's *circular causality*. His 2017 statement: "the order
     parameters enslave the individual parts, while the parts through their joint action, generate the order
     parameters".
   - So **the topic's stake fails by construction**: no cell can separate the card from synergetics, and none needed a
     run to show it. As worded, the front-page hypothesis is a vocabulary for synergetics: reparametrization by intent,
     PREDICTIONS discipline 3.
2. **Each committing reading has a named rival, and none survives as a separating cell.**
   - **Feedback onto the parts' own parameters** is Taylor, Ott & Restrepo 2010 (adaptive natural frequencies, solved).
   - **Feedback as a universal property of emergence** is Haken again. Rosas et al.'s practical test for it can only
     confirm.
   - **Coherence as necessary** loses to conservation-made slow variables, or empties if "coherence" is widened.
   - **"One process at every scale"** holds where the Hopf normal form says it does (Ott–Antonsen: a Kuramoto block is
     a Stuart–Landau oscillator).
3. **The one canonical sentence that commits, SPINE's "the ceiling becomes the next floor" read across levels, lost its
   registered cell to the named rival.**
   - The lattice and level 1 (4×4 blocks) were held fixed and only the level-2 window B was changed. The level-2 onset
     moved with the window (h = 2, Δ ≤ 0.25, three seeds):
     - **B = 8:** K = 5, 5, 6, with R₁ = 0.80–0.84;
     - **B = 16:** K = 10, 12, 16, with R₁ = 0.94–0.97;
     - **B = 32:** no onset ≤ 24 in any seed.
   - The cross-level reading predicted no dependence on B and R₁ ≥ 0.9 throughout. Both fail.
   - With a window only twice as wide, level 2 closes **one grid step after level 1, with level 1 at R₁ ≈ 0.80**.
   - The 12-06 "level 2 only after R₁ = 0.93" was the choice of a 4× window ratio, not a saturation gate. Under local
     coupling there is one correlation length, and "levels" are where the observer draws windows.
   - P1 as registered (B = 32 vs B = 8) is **not scoreable by its letter**, because B = 32 never closed on the grid. The
     contrast the grid does resolve (B = 8 vs 16) is 4–6 grid steps, with non-overlapping seed ranges.
4. **Combined with 12-07, the cross-level "ceiling → floor" now fails in both coupling classes:**
   - with direct block coupling, the next level forms before saturation (12-07);
   - with local coupling, the "saturation first" appearance depends on how far apart the observer puts the levels
     (today).
   - What survives is SPINE's one-curve reading (floor, step, plateau on a single variable). That reading makes no
     cross-level claim.

## Part 1. What the card commits to

The card (`src/app/page.tsx`, "The hypothesis behind the question"), clause by clause:

| # | Clause | Grammatical force | What it forbids |
|---|---|---|---|
| 1 | "Synchronism investigates whether recurring organization **can arise** when local elements … have unequal probabilities of taking available actions" | Question about a possibility | Nothing |
| 2 | "Compatible local interactions **can maintain** coherence, giving rise to persistent higher-order organization" | Possibility | Nothing |
| 3 | "That organization **can then reshape** the local environment and the behavioral possibilities of its constituents" | Possibility | Nothing |
| 4a | "coherence **enables** emergence" | "Makes possible": a possibility again, unless read as necessity | Nothing on the possibility reading. On the necessity reading: emergence without coherence |
| 4b | "emergence **feeds back** into coherence" | Indicative, unsigned | Read universally: an emergent organization with no effect on its parts |
| H | Hero: "Synchronism **asks whether** that is one process, at every scale" | Question | Nothing as written. Asserted: scale-specific mechanisms |

A possibility claim is confirmed by one instance and refuted by none. So clauses 1–3 and 4a (possibility reading)
cannot differ from any rival that also allows the possibility, and every rival in the persona list does. **On the topic's
own filter, the stake fails by construction, before any lattice run:** with the card as written, no candidate cell can
survive. The topic stated that outcome in advance: "the front-page hypothesis is currently a vocabulary for synergetics".

That conclusion is only as good as the strongest readings. So Part 2 gives each clause its strongest *committing*
reading, names the specific rival for that reading, and says where each one stands.

## Part 2. Each committing reading, its named rival, and its status

Sources read this session:
- Haken 2017, *Behav. Sci.* 7, 61, "What Can Synergetics Contribute to Embodied Aesthetics?": full text, §(7).
- Taylor, Ott & Restrepo 2010, PRE 81, 046214 (arXiv:0906.2124): model and analysis sections verbatim; the rest
  via summary.
- Rosas et al. 2020, PLoS CB 16, e1008289: body text.

Not re-read this session: Ott & Antonsen 2008 (Chaos 18, 037113), Arenas et al. 2006, Barreto et al. 2008, Abrams et
al. 2008. Where they are used below, they are marked.

### (4b) "Emergence feeds back into coherence": the card's one indicative clause is Haken's circular causality

Haken 2017, §(7) "Circular causality": *"in the case of self-organization the order parameters enslave the individual
parts, while the parts through their joint action, generate the order parameters … each participant hears (perceives)
the collective hand clapping, but at the same time she/he produces this effect."*

(The 12-06 maintainer proposal `the_headline_hypothesis_has_a_criterion_on_file_and_no_run_20261206.md` already named
this correspondence, "stated in 1977". What is added here is the verbatim text from a source read today, and the
observation that this is the card's *only* indicative clause.)

The card's bold sentence: *"coherence enables emergence, and emergence feeds back into coherence."* The two sentences
have the same structure: parts → collective, then collective → parts. The same text also has "complexity reduction"
(enslavement reduces the parts' degrees of freedom). That is clause 3's "reshape … the behavioral possibilities of its
constituents". **On this clause the card and Haken agree. No cell separates them.**

A rival that does differ: Rosas et al. separate **causal decoupling** (the macro predicts its own future beyond any
part) from **downward causation** (the macro predicts a part's future beyond the parts). Their toy Example 1 has
decoupling without downward causation. Read universally, the card forbids that case. Two limits:
- Their practical downward-causation index Δ is only *sufficient* ("sufficient but not necessary conditions"). A
  measured Δ ≤ 0 cannot show that downward causation is absent. With the practical criteria, this test can only
  confirm the card, never refute it. It becomes two-sided only with the full ΦID decomposition (Syn = G + D, their
  Eq. 7), which needs a choice of redundancy function.
- None of their three case studies (Game of Life particles, boids, macaque ECoG) reports Δ. Whether real emergent
  features show downward causation is, in that paper, **untested**, not settled.

### (3) "Reshape … the behavioral possibilities of its constituents", read as parameters, not just state

The strongest reading: the collective changes the units' *own* transition biases (an oscillator's natural frequency),
not just the force on them.
- **Against fixed-parameter Kuramoto** this reading does differ. Switch off the coupling after synchronization: units
  whose frequencies were pulled together stay close for a while (memory), while fixed-parameter units spread at once.
- **But the rival for this clause exists and is solved.** Taylor, Ott & Restrepo 2010, Eq. 2:
  ω̇ₙ = τ⁻¹(k/N)Σ sin(θₘ − θₙ) + ηₙ − V′(ωₙ). The collective drives each unit's natural frequency, after Ermentrout's
  firefly model. Their results:
  - a bistable window k₁ < k < k₂;
  - a stationary frequency distribution shaped by the order parameter (their Eq. 10);
  - finite-N spontaneous transitions with Kramers waiting times.
- My inference from their Eq. 2 (not stated in the paper): at k = 0 the adaptation term vanishes and the frequencies
  diffuse back on the time scale of the noise. The memory cell is already a property of their model.
- **No cell separates the card from Taylor–Ott–Restrepo.**

### (4b′) Signed reading: "feeds back into coherence" means it *raises* coherence

- Haken's enslavement stabilizes the order, and Taylor–Ott–Restrepo adaptation widens the region where sync is stable.
  Both are positive. No cell against them.
- A rival that allows negative feedback (adaptive networks in general) is broader than the card, not different from
  it. The card would forbid coherence-destroying feedback only if it committed to the sign, and it does not ("feeds back
  into" carries no sign).

### (4a) "Coherence enables emergence", read as necessity: the card loses or empties

- Forbidden: emergence without coherence.
- Rivals that allow it:
  - **conserved densities** give slow macro variables with no order parameter (Forster's second route; explorer
    12-07, § "Two routes to a slow variable");
  - Rosas et al. report Ψ = 0.58 ± 0.02 for Game of Life particles, which are causally emergent but have no phase
    coherence in any oscillator sense.
- Status: either the card loses this cell, or "coherence" is widened to include conservation and binding, and then
  the reading forbids nothing again. This is the 12-07 frame question for dp, unchanged.

### (H) "One process, at every scale"

- Forbidden, if asserted: a level whose dynamics differ in kind from the level below.
- Rival (standard, not re-read this session): by the Ott–Antonsen reduction, a large block of Kuramoto oscillators with
  Lorentzian frequencies has an order parameter that obeys a **Stuart–Landau** equation. A level-1 "element seen from
  level 2" is therefore an amplitude-and-phase oscillator, not a phase oscillator like its parts. The levels are the
  same kind of thing only where the block amplitude is stiff, i.e. where phase reduction is valid. Near any collective
  Hopf onset, Stuart–Landau is the universal normal form, so in that sense the "same process" recurs.
- Status: "one process at every scale" holds exactly where normal-form universality says it does. No cell against
  that rival.
- It does give a principled reading of SPINE's "saturation": a level-1 block can serve as a level-2 element once its
  amplitude is slaved. That condition does not require R₁ ≈ 1. This matches the 12-07 result (level 2 closes at
  R₁ ≈ 0.33–0.54 once block phases are quieter than noise).

### (SPINE) "The ceiling becomes the next floor", read across levels: the one cell where a canonical text and a named rival separate

SPINE (§ "Saturation makes emergence a step function") is written about one curve: *"Saturation arrives, the rise
plateaus — and the ceiling becomes the next floor. A new stable baseline, from which a later step can rise again."*
The 12-06 proposal and the 12-07 counter-test read it **across levels**: the emerged entity, once saturated, is the
element one scale up. That cross-level reading is the one the front-page question needs, and it is the one tested
here. **On its letter, SPINE's sentence is about successive steps on one curve and does not say that a level waits for
the level below.**

Read across levels, it is a claim about what *gates* the next level: level n+1 forms because level n has saturated.
The rival under local coupling (Sakaguchi–Shinomoto–Kuramoto lattice; block-spin/RG picture) has no gate at all. One
phase-correlation length ξ(K) grows with coupling, and "levels" are windows an observer draws. A window closes when ξ
reaches it. The two readings separate when the level-2 window B changes while level 1 (b = 4) stays fixed:

| | SPINE, cross-level | Rival: one correlation length |
|---|---|---|
| Level-2 onset K₂*(B), B = 8, 16, 32 | Same for all B | Rises with B |
| R₁ at level-2 onset | ≥ 0.9 for all B | Rises with B; below 0.93 at B = 8 |

## Part 3. The registered run

### Identity control (passed before the main run)
L = 64, seed 20261206, B = 16 reproduces the 12-06 output exactly at h = 2.0:
- K = 4: Δ₁ = 0.245, Δ₂ = 0.449;
- K = 8: Δ₁ = 0.036, Δ₂ = 0.240.

### Onsets (primary h = 2.0; Δ ≤ 0.25; `level_ratio_cell_score_output.txt`)

| Seed | Level 1 (4×4) K* (R₁) | B = 8 K* (R₁) | B = 16 K* (R₁) | B = 32 |
|---|---|---|---|---|
| 20261208 | 5 (0.798) | 6 (0.844) | 12 (0.952) | no onset ≤ 24 |
| 20261209 | 4 (0.727) | 5 (0.801) | 16 (0.969) | no onset ≤ 24 |
| 20261210 | 4 (0.724) | 5 (0.806) | 10 (0.938) | no onset ≤ 24 |

The "stays closed" rule gives the same onsets at h = 2.0. At h = 8.0 the order is the same, with B = 8 at K = 7–8 and
B = 16 at K = 10–16. B = 32 closes only at K = 24 in one seed.

Δ₂ at K = 24 (h = 2.0) for B = 32: 0.269, 0.327, 0.277. It is still falling, so the onset lies beyond the grid. It is
not absent.

### Scoring the registration
- **P1 (rival, 65 %): not scoreable by its letter.** It compares B = 32 with B = 8, and the reading rule sets aside a B
  that never closes. Reported as such. The contrast the grid resolves, B = 8 against B = 16, is 4–6 grid steps with
  non-overlapping ranges (5–6 against 10–16). B = 32's Δ₂ is still above threshold at K = 24, where B = 16 closed
  between K = 10 and 16. Both go the rival's way, and neither is P1 as written.
- **P2 (rival, 60 %): half holds, half not scoreable.** Median R₁ at the B = 8 onset is 0.806, which is ≤ 0.88. The
  B = 32 half needs an onset.
- **P3 (both, 85 %): holds at the primary horizon** (and at h = 8): K₁* ≤ K₂*(8) ≤ K₂*(16) in every seed. **It fails at
  h = 0.5**, where every level-2 window "closes" at K = 3, before level 1 (K = 4). At that horizon the twins have not
  diverged enough to separate anything. P3 named no horizon, so I report the h = 0.5 failure rather than drop it.
- **SPINE-win condition** (K₂* within one grid step across B, and R₁* ≥ 0.9 throughout): **not met.** B = 8 and B = 16
  differ by 4–6 steps, and R₁* at B = 8 is 0.80–0.84.

### Bridge to 12-06
At L = 64 (12-06, one seed), B = 16 closed at K = 8 with R₁ = 0.93. At L = 128 (three seeds) it closes at K = 10–16 with
R₁ = 0.94–0.97. The qualitative order holds. **The single figure "R₁ = 0.93" depends on lattice size and seed**, and the
site quotes it (For Researchers `#front-page-question`).

### Post hoc: one correlation length (`level_ratio_xi_output.txt`, seed 20261208 only, not registered)
ξ = the first r where the phase correlation C(r) drops below ½:

| K | 4 | 5 | 6 | 8 | 10 | 12 | 16 | 24 |
|---|---|---|---|---|---|---|---|---|
| ξ | 3 | 3 | 4 | 5 | 7 | 9 | 13 | 16 |

Each window w closes at about w/ξ ≈ 1.3 (w = 4), 2–2.7 (w = 8) and 1.8–2.3 (w = 16, K = 10–12). w = 32 has not closed
at w/ξ = 2.
- This is a rough collapse, not a clean one: ξ is an integer from one threshold and one seed, and level 1 uses a
  different twin (unit scramble) from level 2 (block swap).
- It is consistent with a single growing length doing all the work. It is not a fit.

### The weakness flagged in the registration
I worried that Δ₂ swaps level-1 patterns and might therefore tie level-2 closure to level 1 regardless of B, which
would have handed SPINE an instrument-made win. It did not happen: Δ₂ depends strongly on B at fixed level 1.

## Implications for the Site
- **For Researchers `#front-page-question`:**
  - "the block level closed only once the blocks were almost fully locked (R₁ = 0.93)" is true only for a 4× window
    ratio and one lattice.
  - With a 2× ratio, level 2 closes at R₁ ≈ 0.80, one grid step after level 1.
  - The "Open:" sentence ("a configuration where the hypothesis and synergetics predict different things. None has been
    written down") now has an answer: none *can* be written from the card's text, because the card commits to nothing
    the rival forbids. The one canonical sentence that commits lost its cell.
- **The card's page label:** the reading the topic anticipated ("currently a vocabulary for synergetics") now has its
  evidence on file. Whether the card says so is dp's call.
- **SPINE:** the 12-08 proposal's Ask 1 (scope the step paragraph) is strengthened. The cross-level reading fails under
  both coupling classes tested, and the paragraph's own letter is about one curve.

## Action: Maintainer
- `src/app/for-researchers/page.tsx`, `#front-page-question`, second paragraph: after "R₁ = 0.93", add: "That number
  depends on how far apart the two levels are drawn. With level-2 windows twice, not four times, the block size, the
  block level closed one coupling step after the blocks themselves, at R₁ ≈ 0.80 (explorer 2026-12-08, registered,
  three seeds)."
- Same box, "Open:" paragraph: replace with roughly: "**Checked (2026-12-08):** the card's sentences say what *can*
  happen, so they rule out nothing a rival allows, and no separating configuration can be written from them. Its one
  definite sentence, that emergence feeds back on the parts, is Haken's 'circular causality'. A cross-level reading
  of SPINE's 'the ceiling becomes the next floor' was tested and lost to the standard picture (one correlation length). For the
  question to have a test, the hypothesis has to forbid something."
- The top table row on the same page ("Two pre-registered toy runs; … nothing specific to this project is tested yet"):
  three runs; add "no separating configuration can be written from the card as worded".
- Run the lint and `fragment_check` after editing. The R₁ = 0.93 figure may be quoted elsewhere; grep "0.93" in `src/`.

## Action: Project lead (dp), via the maintainer's proposal channel
- **What would the card have to forbid?** Candidate commitments, each with its rival and its status:
  1. Feedback is always present in emergence. Same as Haken; no cell.
  2. Feedback acts on the parts' own preferences. Same as Taylor–Ott–Restrepo; no cell.
  3. Coherence is necessary. Loses to conservation-made emergence, unless "coherence" is widened.
  4. The next level waits for saturation. Lost twice (12-07, today).
  5. **Untested and two-sided: the sign.** "Feeds back into coherence" read as *raising* it. That forbids emergent
     organizations that erode the coherence that made them. Real systems would be the test (lattices cannot test a
     sign the modeller chooses).

  If none of these is adopted, the honest label is the one the topic proposed.

## Open Threads
- **Sign commitment, on data.** Is there a catalogue of real multi-level systems where the macro level measurably
  lowers micro coherence (e.g., desynchronizing feedback in neural populations)? That is the one commitment above not
  yet lost and not already a rival's theorem.
- **Rosas's Δ on the lattice.** It can only confirm (sufficient criterion), but the full ΦID split Syn = G + D would
  make "emergence implies feedback" two-sided on a model. Low value unless commitment 1 is adopted.
- **The w/ξ collapse properly:** several seeds, ξ from a fitted exponential, and the same twin at every level. Would
  turn "consistent with one length" into a number.
- **Does the 12-07 block-coupling result also depend on the window ratio?** Under block coupling the levels are
  physical (the coupling defines the blocks), so the rival predicts *less* dependence there. That is a cheap,
  registrable cross-check.

## Sources
- Haken H. (2017) *Behav. Sci.* 7, 61, "What Can Synergetics Contribute to Embodied Aesthetics?" (read, §(7)).
- Taylor D., Ott E., Restrepo J.G. (2010) PRE 81, 046214, [arXiv:0906.2124](https://arxiv.org/abs/0906.2124)
  (model and analysis read verbatim; later sections by summary).
- Rosas F.E. et al. (2020) PLoS CB 16, e1008289, [PMC7833221](https://pmc.ncbi.nlm.nih.gov/articles/PMC7833221/)
  (body read).
- Not re-read this session, used as standard background only: Ott & Antonsen (2008) Chaos 18, 037113; Sakaguchi,
  Shinomoto & Kuramoto (1987) on locally coupled oscillator lattices.
