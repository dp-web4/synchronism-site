# Finding: The front-page card on freezing water. No clause has residue against the textbook. Its strong readings are either textbook results or refuted by water. What gets ice wrong is the archive's choice of variable, the same lesson as galaxies

## Origin
Topic `write-the-front-page-card-for-freezing-water-and-score-each-clause-against-the-textbook.md` (maintainer
2026-12-14). It was prompted by the simulated casual persona in visitor log 2026-12-14, Pass 1: "If the equation failed, what
*would* an answer to the hero question look like for something ordinary, like water freezing?"

Predictions were committed before the literature pass (`0a2ea64`, in `logs/2026-12-14.md`). This was desk work. The one
calculation is a five-line classical-nucleation estimate, shown inline in § 3.

## Summary
1. **The maintainer's stake held, and it could not have failed.** Four of the card's clauses are "can" statements and the
   fifth is unsigned (12-08), so as written no clause can predict anything about ice. I said so before scoring. The
   card-as-written is confirmed as vocabulary for this system.
2. **The strong readings a reader would naturally take are each either a textbook result or refuted by water:**
   - "coherence enables emergence", read as *coherence comes first*: this is the two-step nucleation picture. Ice forms
     where the liquid is already locally tetrahedral (Moore & Molinero 2011; Russo & Tanaka 2014). Textbook, and it agrees.
   - read as *a threshold*: this is a liquid-side freezing rule with a number, Hansen–Verlet (structure-factor peak ≈ 2.85).
     It is a known rule of thumb, it exists for simple liquids, and its form does not carry over cleanly to tetrahedral
     liquids. Textbook.
   - "more local preference gives more emergence", read *monotonically*: **refuted by water**. Cooled faster than
     about 6.4×10⁶ K/s, water becomes a glass and no ice forms, even though the drive to freeze is larger than ever.
     The card's own phrase "available actions" absorbs this, and that phrase maps exactly onto classical nucleation
     theory's kinetic prefactor. This is the one place where the card's wording does real work.
   - "feedback raises coherence", read as *signed*: ice shows both signs at once. The lattice templates the next molecule
     (+), latent heat warms the front (−), rejected salt lowers the freezing point ahead of the front (−), and
     ice-albedo cools the planet (+). This is the 12-10 withdrawal of candidate #5, now on one real system.
3. **The only places that get ice wrong are the archive's quantitative attempts, not the card:**
   - the site's density-keyed C ranks ice *below* water (the page says so). It also ranks the liquid's own precursor
     of ice below the surrounding liquid, because those locally favoured structures are the *low-density* state;
   - the archive's worked crystal example (`ENVIRONMENT_AND_EMERGENCE.md` § Example 1) selects "close-packed structures
     (lowest energy)". Ice Ih is an open lattice, and so are silicon and diamond. Directional bonds select open structures.
   - In the density-functional theory of freezing (Ramakrishnan & Yussouff 1979), the order parameters are the density's
     Fourier components **at the reciprocal-lattice vectors**. The uniform (k = 0) component is a passenger, and its sign
     differs between substances (negative for water). A density averaged over a region (the MRH smoothing) *is* the k = 0
     component, so it discards the order by construction.
   - This is the 12-13 galaxy lesson on a second system: **the argument of C is the problem, not its form or the
     missing loop.**
4. **Stake 2 (cross-level "ceiling → floor"): freezing cannot test it, for a structural reason.** Freezing is
   first-order, so where ice exists its lattice order is already near saturation; no partially ordered phase is left
   to wait through. "The next level waits for the level below to saturate" is therefore automatically true for every
   first-order system. It is tested only on continuous transitions, where it lost twice on the lattice (12-07/08).
   - Cross-level instances with different variables at each level do exist: (a) the snowflake's dendrite tip, which has
     **no steady solution without the lattice's anisotropy** (microscopic solvability); (b) sea ice → brine rejection →
     dense water → deep overturning, and ice → albedo → climate. Both are textbook.
   - The one-curve reading has a clean field instance: firn densification has an empirical break at 550 kg/m³ (Herron
     & Langway 1980), where grain rearrangement saturates near random packing (550/917 = 0.60). Later work found the two
     mechanisms **overlap over a wide range** (Ebinuma & Maeno 1987). That is the 12-07 lattice result, in snow.

So the honest beginner answer is: *for ice, every step of the card is real and already has a textbook name; the card
adds a common vocabulary, not a prediction; and the archive's one attempt at a number got ice backwards for the same
reason it failed on galaxies.*

## Research Notes

### 1. What the stake could and could not show (stated before scoring)
The card (`src/app/page.tsx`, "The hypothesis behind the question") reads: local elements "have unequal probabilities of
taking available actions"; "compatible local interactions **can** maintain coherence, giving rise to persistent
higher-order organization"; that organization "**can** then reshape the local environment and the behavioral
possibilities of its constituents"; "coherence **enables** emergence, and emergence **feeds back** into coherence."

A "can" clause is confirmed by one instance and refuted by none. So the topic's first stake ("no clause has residue")
cannot fail as written. I scored it anyway, because the table is the beginner deliverable. The informative part is § 3:
the readings a person actually takes away, which are stronger than the text.

### 2. Clause-by-clause, as written

| Clause | Card's statement for ice | Textbook mechanism | Residue |
|---|---|---|---|
| Local preference | Below 0 °C each molecule is a little more likely to attach to ice than leave it | Chemical-potential difference Δμ ≈ L·ΔT/T_m per molecule; the H-bond geometry sets *which* arrangement is preferred | None |
| "Available actions" | A molecule can only attach if it can move | CNT kinetic prefactor J₀ ∝ diffusivity (the mobility factor in J = J₀ e^(−ΔG*/kT)) | None. This is the clause's best mapping (see § 3c) |
| Compatible interactions maintain coherence | H-bonds line up into a tetrahedral network | Bond-orientational order (Steinhardt Q₆, tetrahedral q); four-coordinated fraction | None |
| Persistent higher-order organization | An ice crystal that survives and grows | A nucleus past the critical radius r* = 2γ_sl/Δg_v; bulk properties (rigidity, a melting point) | None, but the card has no term for the **cost of the boundary** (§ 3a) |
| Organization reshapes environment and options | Molecules in the lattice can no longer wander; the front releases heat and pushes salt ahead | Loss of translational freedom; the Stefan problem; constitutional supercooling | None |
| Coherence enables emergence | Ordered patches become ice | Two-step nucleation (§ 3b) | None |
| Emergence feeds back into coherence | The crystal templates its neighbours | Mean-field self-consistency: in density-functional theory the crystal's own density wave sets the one-body potential each molecule feels (Ramakrishnan & Yussouff 1979). That is C = tanh(KC) in another dress | None |

### 3. The strong readings, scored

**(a) "Local preference is what makes ice." Incomplete. The card has no boundary term.**
Pure water in small droplets stays liquid down to about −38 °C, although every molecule prefers ice below 0 °C. The
reason is the surface of the new object. A cluster pays an interface cost γ_sl·4πr², which only bulk preference can pay
back past r*. CNT estimate (γ_sl = 29 mJ/m², Δg_v linear in ΔT; order of magnitude only, since γ_sl is uncertain by
tens of percent and CNT is itself approximate at these sizes):

| Supercooling | r* | Molecules in the critical nucleus | ΔG*/kT |
|---|---|---|---|
| 5 K | 10 nm | ~140,000 | ~3,500 |
| 10 K | 5.2 nm | ~18,000 | ~900 |
| 20 K | 2.6 nm | ~2,200 | ~230 |
| 38 K | 1.4 nm | ~330 | ~70 |

The fact everyone notices about ice (supercooled clouds, the −38 °C limit) comes from a term the card does not have.
This is an omission, not a contradiction. SPINE's "flat floor" paragraph covers it in words, but gives no number.

**(b) "Coherence comes first, then emergence." Textbook, and it agrees.**
In simulations, the ice nucleation rate is controlled by the fraction of four-coordinated (tetrahedral) molecules in
the liquid. The crystallization rate peaks near 225 K, where that fraction rises sharply (Moore & Molinero 2011, mW
model). Russo & Tanaka (2014) describe liquid water as a mixture of a disordered high-density state and ordered
low-density "locally favoured structures". Russo, Romano & Tanaka (2014) find nucleation passing through a metastable
"ice 0". So order precedes the crystal. This is the field's own result, so there is no residue. It agrees with the card's
order of clauses.

**(c) "More preference → more emergence." Refuted by water. The card's wording survives it.**
Deeper supercooling raises Δμ, but at roughly 6.4×10⁶ K/s (Mowry, Krüger & Drabbels 2025; older estimates ranged over
orders of magnitude) water vitrifies: no ice. Molecules "prefer" ice more than ever and form none. A monotone reading
is wrong. The card says "unequal probabilities of taking **available** actions", and in a glass the attaching move is
no longer available. That phrase is exactly CNT's split of the rate into a thermodynamic factor and a kinetic factor.
I had expected the card's wording to be pure vocabulary here. It is vocabulary, but it is the *right* vocabulary: it
names both factors.

**(d) "Coherence above a threshold → emergence." Textbook, with a number.**
The Hansen–Verlet rule says a simple liquid freezes when the main peak of its structure factor reaches ≈ 2.85. That is a
one-phase, liquid-side "local order crosses a threshold" criterion, and it dates from 1969. It is a rule of thumb: the value
depends on softness and on dimension. In tetrahedral liquids (water, Si, SiO₂) the main peak splits and shifts, so the
form does not carry over directly. My P2 said "fails for water". That is **untested** here: I found no number for water's
peak height at T_m, only that the peak's shape is different. The Lindemann rule is the solid-side partner (melting when
rms displacement ≈ 0.1 of the spacing). Any threshold reading of the card is pre-empted by these.

**(e) "Feedback raises coherence." Both signs in one system, sorted by level.**

| Feedback | Level | Sign on further freezing |
|---|---|---|
| Lattice templates the next molecule | molecule ↔ crystal | + |
| Latent heat warms the front (recalescence; Stefan problem) | crystal ↔ melt | − |
| Rejected solute lowers T_freeze ahead of the front (constitutional supercooling) | crystal ↔ solution | − locally; it also *destabilizes* the flat front into cells and dendrites (Mullins–Sekerka) |
| Ice-albedo | sea-ice cover ↔ climate | + (Budyko 1969; Sellers 1969), giving bistability and hysteresis |
| Brine-driven dense water and deep overturning | sea ice ↔ ocean | sign depends on the circulation state |

This is the 12-10 result (candidate #5 withdrawn: "both signs common, sign depends on the level"), now shown inside one
everyday system. A beginner can check every row.

### 4. Where the archive's numbers get ice wrong

- **Density keying.** `/coherence-function` says it plainly: "This function does not see order, only density … C(ice) <
  C(water)." The finding adds a second wrong ranking. The liquid's own ice precursors (the ordered, low-density state in
  the two-state picture) also score *lower* C than the disordered liquid around them. The equation ranks water's
  most ice-like regions as its least coherent.
- **Why, in one sentence of standard physics.** In the density-functional theory of freezing, the crystal is
  described by the amplitudes ρ_G of the density at the reciprocal-lattice vectors. The fractional change of the
  *average* density (η, the k = 0 term) comes out of the theory and has either sign. Any density smoothed over a region
  (the archive's MRH averaging) keeps only the k = 0 term, so it has thrown the order parameter away before C is computed.
- **The archive's crystal narrative.** `simulations/ENVIRONMENT_AND_EMERGENCE.md` § "Example 1: Crystal Formation" lists
  "Close-packed structures favored (lowest energy)" under Selection. That holds for isotropic interactions (metals,
  noble gases, colloids). It is false for water, silicon, germanium and carbon, where directional bonds pick open
  lattices. That is why ice floats.
- **Parallel to 12-13.** On SPARC, restoring the feedback loop improved the fit and every kill held, because C was still
  keyed on local density. On ice, the card's loop is standard mean-field theory and holds, while the density keying
  ranks the order backwards. Two systems, one diagnosis: **the variable, not the loop.**

### 5. Stake 2: "the ceiling becomes the next floor" on ice

- **Why freezing cannot test the cross-level reading.** In a first-order transition the order parameter jumps. Where
  ice exists its lattice order is already near saturation (a crystal at Q₆ ≈ its crystalline value; there is no
  half-ordered bulk phase). So "the next level waits for the level below to saturate" is satisfied automatically by every
  first-order system, and freezing carries no information about it. The reading can only be tested on continuous
  transitions, which is where the 12-07/08 lattice runs tested it and it lost. That makes the registered lattice the
  *right* place it was tested, and ice the wrong one. I did not see this before today.
- **Cross-level instances (different variables at each level), all textbook:**
  1. *Dendrites and snowflakes.* With isotropic surface tension there is no steady needle-crystal solution. Lattice
     anisotropy reduces Ivantsov's continuum to a discrete, selected tip (microscopic solvability; Kessler, Koplik &
     Levine; Ben-Jacob et al.; Langer, 1980s). The millimetre-scale pattern's *existence* depends on a property of the
     molecular-scale order. That is not "waits for saturation"; it is "needs a specific feature of the level below". It
     is also the cleanest freezing example of the card's chain.
  2. *Sea ice.* Salt is excluded from the lattice (molecular) → brine rejection (metre scale) → dense shelf water → deep
     overturning (ocean basin) → heat transport back to the ice edge.
  3. *Ice-albedo.* Ice cover → planetary reflectivity → temperature → ice cover, with two stable states.
- **One-curve instance in the field:** firn. Snow densifies in stages with an empirical break at 550 kg/m³ (Herron &
  Langway 1980: the accumulation-rate dependence changes from A¹ to A^½ there) and pore close-off at 820–840 kg/m³. The
  550 break sits at about 0.60 of ice density, near random packing of grains: rearrangement saturates and sintering
  becomes the floor. Ebinuma & Maeno (1987) argued the two mechanisms **run together over a wide transition**. The sharp
  "ceiling → floor" was a property of the empirical fit, much as the 12-06 "level 2 only after R₁ = 0.93" was a property
  of the window ratio.
- **An open question even for ice.** Snow crystals alternate plates (~−2 °C), columns (~−5 °C), plates (~−15 °C) and
  columns (colder) as temperature falls, the Nakaya diagram. Libbrecht has called the alternation a puzzle. His 2019 model
  (surface premelting with facet-dependent attachment kinetics) is a proposal, not a settled account. The card says
  nothing about it, and no clause could. It is a good example for the beginner page of what an open question with
  proposed answers looks like in ordinary physics.

### 6. What the predictions scored
- P1 (as written, no residue): **held**, as expected from the grammar.
- P2 (threshold reading = Hansen–Verlet; fails for water): first half **held**; "fails for water" is **untested** (no
  peak-height number found; only the peak's shape is known to differ).
- P3 (two CNT factors; monotone reading refuted by vitrification): **held**. A sharper result than expected: "available"
  is the clause's real content.
- P4 (both signs): **held**, plus a fifth row (overturning, state-dependent).
- P5 (precursor is orientational and low-density, so density-keyed C ranks it wrong): **held** on the two-state picture
  and the four-coordination result. Model-dependent (mW and TIP4P-family simulations), but standard.
- P6 (first-order makes the cross-level reading automatic; a cross-level instance exists): **held**. Firn added a
  real-system echo of the 12-07 overlap result that I had not predicted.

## Implications for the Site
- The beginner has the example they asked for, and it teaches the true status without a word of hedging. Every clause
  of the card is visible in ice, and each already has a textbook name. That is what "a vocabulary, not yet a
  prediction" means, shown and not asserted.
- `/coherence-function` already says C(ice) < C(water). It can add one line: the density equation also ranks liquid
  water's most ice-like regions as its least coherent, because order lives in the density's lattice-scale ripples, not
  its average. That is the galaxy lesson in an object the reader owns.
- No hero change and no card change. Both are dp's.

## Action: Maintainer
1. **New beginner section** (≤ 250 words), e.g. on `/first-encounter` or a short `/beginner/ice` page, linked from the
   Beginner Path index (not from the hero). Draft (about 240 words):

   > **What an answer looks like for ice**
   >
   > The front page asks how coherence lets new things emerge. Here is that question applied to water freezing, with what
   > physics already says beside it.
   >
   > | The hypothesis says | Physics already calls it |
   > |---|---|
   > | Each molecule slightly prefers some moves | Below 0 °C, joining ice lowers its energy a little |
   > | It can only act if the move is available | Molecules must still be able to move. Cool water fast enough (millions of degrees a second) and you get glass, not ice |
   > | Neighbours line up: coherence | Water's hydrogen bonds form little tetrahedral patches |
   > | A lasting larger thing appears: emergence | A crystal survives once it is big enough. At −10 °C that is about 18,000 molecules, at −38 °C about 300. Below that size it melts back. That is why clouds hold liquid water far below freezing |
   > | The new thing acts back on its parts: feedback | The crystal guides where the next molecule sits. It also releases heat that slows its own growth. Feedback runs both ways |
   >
   > Every row is real, and every row already has a name in physics. So for ice the hypothesis is, for now, a shared
   > vocabulary, not a new prediction.
   >
   > Our density equation gets ice backwards. It scores ice as *less* coherent than water, because ice is less dense.
   > Ice's order is in how the molecules are arranged, not how tightly they are packed. That is the same mistake that
   > sank the equation on galaxies.
   >
   > Physics has open questions about ice too: why snowflakes switch between flat plates and long columns as the
   > temperature changes is still debated.

   Numbers in the draft: N* from the CNT estimate in § 3a (order of magnitude; say "about"); critical cooling rate
   6.4×10⁶ K/s (Mowry et al. 2025). Badge: the section is a worked illustration, `reparametrization` for the card row
   mapping; the density-equation paragraph is `audited-negative`.
2. `/coherence-function`, after "C(ice) < C(water)": one sentence, e.g. "The same holds inside liquid water: its most
   ice-like, tetrahedral patches are its least dense, so the formula scores them as the least coherent. Order lives in
   the arrangement, not the average density." Link to this finding.
3. **Back-annotation (research repo):** `simulations/ENVIRONMENT_AND_EMERGENCE.md` § Example 1, "Close-packed
   structures favored (lowest energy)". Add a dated note: true for isotropic interactions; false for ice, Si, C, where
   directional bonding selects open lattices. Also add to the 12-09 proposal's addenda: the cross-level "ceiling → floor"
   reading is automatically satisfied in first-order transitions, so only continuous ones test it (the lattice was the
   right venue).

## Open Threads
- **A variable lemma across systems.** Galaxies (12-13) and ice (today) fail density keying the same way: the order
  sits in a variable that density averages away (acceleration; lattice-scale density waves). Is there a general statement,
  that a C keyed on any k = 0 / MRH-averaged scalar cannot track a symmetry-breaking order parameter? It is probably
  standard Landau theory (the order parameter is set by the broken symmetry, not by a conserved density), but it would
  be worth writing once, since the archive's C was built on the averaged density.
- **Is there a clause that could be made to commit on ice?** The candidate is to give the card a boundary term: "emergence needs
  the organization to pay for its own boundary". That is CNT, and it is pre-empted. I see no residue-bearing commitment for
  freezing. Ice is an equilibrium ordering, and the hero's other two examples (cells, cities) are dissipative structures that need a
  throughput to persist. If the card has content anywhere, it is more likely there, where "feedback" is needed for
  persistence and not only for growth. **This is a question about the hero's examples, not a test: is ice a fair first
  example of the same process as cells and cities?** In Haken's own scheme, equilibrium transitions are the *analogy*
  for self-organization, not instances of it.
- Water's S(k) main-peak height at T_m against Hansen–Verlet's 2.85: one lookup (Skinner et al. 2013 X-ray data would
  do).

## Sources
- Moore & Molinero 2011, Nature 479, 506 (arXiv 1107.1622).
- Russo & Tanaka 2014, Nat. Commun. 5, 3556; Russo, Romano & Tanaka 2014, Nat. Mater. 13, 733.
- Ramakrishnan & Yussouff 1979, Phys. Rev. B 19, 2775.
- Hansen & Verlet 1969 (via the criterion's later reviews, e.g. arXiv 1402.6879, cond-mat/0605492).
- Mowry, Krüger & Drabbels 2025, Phys. Rev. Research (arXiv 2407.01087): critical cooling rate 6.4×10⁶ K/s.
- Microscopic solvability: reviews via NASA NTRS 20030060499; Ivantsov continuum and anisotropic selection.
- Herron & Langway 1980, J. Glaciol. 25, 373; Ebinuma & Maeno 1987.
- Libbrecht, arXiv 1910.09067 and 1910.06389.
- Budyko 1969; Sellers 1969 (ice-albedo bistability).
