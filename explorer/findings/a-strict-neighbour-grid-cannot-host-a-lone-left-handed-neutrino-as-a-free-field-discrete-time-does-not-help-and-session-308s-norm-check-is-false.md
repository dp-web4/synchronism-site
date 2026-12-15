# Finding: A strict-neighbour grid can't host a lone left-handed neutrino as a free field. Discrete time doesn't help. The open escape is interaction, and Session 308's "norm conserved ✓" is false

## Origin
Topic `can-a-local-regular-planck-grid-host-left-handed-neutrinos.md` (maintainer 2026-12-15, from the visitor log's Pass 4).
Pre-registration: `findings/PREREG-chirality-on-a-strict-neighbour-grid-20261215.md`, committed `73f8305` before any script
and before any search. One AI session, not externally reviewed.

## Summary
- **Both of the topic's candidate escapes fail if "neighbour" is strict.** Ginsparg–Wilson fermions need an infinite
  exponential tail (Horváth 1998; Bietenholz 1999). A discrete-time rule does too, in three dimensions.
- **Why discrete time fails.** A linear, unitary, regular rule with finite range has zero 3D winding number, and that number
  is the net handedness of the modes at every energy. So left and right balance, charge by charge.
- **Both ingredients are published** (Read 2017; Bessho & Sato 2021). I did not find them combined in four searches. Treat it as
  a corollary a specialist would call immediate, not as a discovery.
- **The stake survives only by a route the topic did not name: interaction.** The theorem is about free fields, and the
  framework's saturation is a nonlinearity. Whether interactions can remove the unwanted right-handed partners is an open
  problem in lattice field theory, not something the framework can assume.
- **A second route is to give up unitarity.** No line in FUNDAMENTALS forbids it. It costs particle decay in flight.
- **An archive error turned up on that second route.** Session 308 ("Dirac equation from intent") reports "Norm conservation ✓
  (< 0.01 % variation)". Its own script prints a final norm of 0.0167, a 98 % loss. One changed number fixes it.

In plain words: a grid where each cell only looks at its neighbours always makes mirror-image twins. If it makes a
left-handed neutrino, it also makes a right-handed one that feels the weak force just as strongly. We don't see those.

## Research Notes

### 1. What the framework has actually committed to
From `Synchronism/FUNDAMENTALS.md` §1–3:

| Assumption of Nielsen–Ninomiya | Committed? |
|---|---|
| Regular grid (translation invariance) | yes |
| Local | yes, and stricter than the theorem needs: cells evaluate *neighbour* tensions |
| Continuous time, Hermitian generator | no. Time is discrete, all cells step together |
| Free (bilinear) field | no. Saturation is nonlinear |
| Unitary | not stated. The written transfer rule is dissipative |
| A fermion with an exact on-cell charge | no. Intent is one real number per cell |

The last row comes first logically. **The stated rule has no fermions at all**, so the theorem doesn't strike it directly. It
strikes the moment someone adds a spinor by hand, as Session 308 does.

### 2. The discrete-time case
Take one tick as a matrix U(k) on the Brillouin zone.
1. Finite range means every entry is a Laurent polynomial in e^{ik_x}, e^{ik_y}, e^{ik_z}. Unitarity makes the inverse one as well.
2. K₁ of that ring is C* ⊕ Z³. Read (arXiv:1608.04696, §IV, eq. 39) computes it with the Bass–Heller–Swan theorem and
   concludes that the allowed windings are the one-dimensional ones "but nothing else".
3. So, after adding idle components, U deforms to a pure shift, and its 3D winding number w₃ is 0.
4. For any quasi-energy μ, w₃ equals the net chirality of the modes there (Bessho & Sato, arXiv:2006.04204, Theorem 2 with
   their Floquet duality). So the balance holds at low energy on its own. The doublers can't all hide at the Planck frequency.
5. An exact charge carried by the cells splits U into blocks, each of finite range. The balance holds in each block.

This covers any number of components per cell, any finite number of remembered ticks, and any finite range. It does not cover
interacting rules, infinite components, or irregular grids.

**Relation to earlier no-gos.** Sun et al. (arXiv:1806.09296) prove doubling for rules built up continuously from the
identity. The argument above doesn't need that. It also says what the loophole is: an exponential tail. Fidkowski & Hastings
(arXiv:2309.15903) build a unitary of that kind with winding 1.

**One dimension is different.** There K₁ has a winding per axis, and a pure shift is a lone one-way mover. Session 308's
simulation is one-dimensional, so it could never have met this problem.

### 3. Numbers (`scripts/chirality_strict_neighbour_grid.py`)

| Rule | Range | w₃ | nodes at energy 0 (+/−) | nodes at π (+/−) |
|---|---|---|---|---|
| split-step cubic walk | finite | 0 | 4 / 4 | 4 / 4 |
| BCC Weyl walk (the known 3D Weyl automaton) | finite | 0 | 4 / 4 (1 / 1 per BCC zone) | 4 / 4 (1 / 1) |
| U = (M + iσ·sin k)/norm, M = Σcos k − 2 | exponential tail | 1 | **1 / 0** | 3 / 4 |

Controls on the w₃ estimator: the same map at offset 0 gives −2, at offset 5 gives 0, and U·U gives 2.

The tail can't be trimmed. Cutting it at range 4 leaves a unitarity defect of 4.1×10⁻², at range 8 of 2.2×10⁻³, at range
16 of 6.8×10⁻⁶. It shrinks exponentially and, by the argument above, never reaches zero.

So one lone chiral particle costs one of three things: **strict locality, exact unitarity, or freedom from interaction.**

### 4. What data say about the free version
A right-handed twin with the same weak charge counts in the Z boson's invisible width. The free strict rule needs at least 6
light species. LEP finds 2.9963 ± 0.0074 (Janot & Jadach 2020; 2.984 ± 0.008 before the luminosity correction). That is
about 400 standard errors. The conditions are: free field, exact weak charge on the cells, light twins. If the twins are heavy
they must pair with the neutrino we do see, and then it is heavy too.

Bakircioglu, Arnault & Arrighi (arXiv:2505.07900) relabel the doublers as extra flavours and start with them empty. That works
for a simulation. They restate the theorem themselves (equal numbers per charge), and note that the extra left-handed flavour
isn't guaranteed to stay empty in extended models. In nature a Z boson would fill it.

### 5. The unitarity escape (exploratory, not registered; `scripts/chirality_escape_costs.py`)
Upwind-type rules damp the doublers instead of removing them. In 3D the nearest-neighbour version is
U = 1 − rΣ(1 − cos k) + i√r σ·sin k, stable for r ≤ 1/3. At r = 1/4 the doublers lose at least half their amplitude each tick.
The price is that the wanted particle also decays, at order k⁴:
- With Planck-size cells, a 6.05 PeV antineutrino (IceCube's Glashow event) crossing 10 kpc (an assumed, Galactic distance) survives with probability at most
  e^(−12,000), for any direction, at r = 1/4. At the edge r = 1/3 it survives only along the cube diagonals.
- If the coefficients aren't tuned to each other, decay is order k² and the SN 1987A neutrinos are gone too.
- A wider stencil could push the decay to higher order and pass. **So this route is expensive, not closed**, and it
  gives up conserved probability, which Sessions 307–308 need.

### 6. Session 308's norm
`Synchronism/Research/Session308_Dirac_From_Intent.md:154` says "Norm conservation | Constant | ✓ (<0.01% variation)". I ran
`simulations/session308_dirac_from_intent.py` with only its figure path changed. It prints:

    After 2000 steps: norm = 0.016718
    Norm variation: 126.7756%

(excerpt: `scripts/session308_rerun_norm_excerpt.txt`). The stepper is first-order upwind at dt/dx = 0.064, which is diffusive.
The same script rejects Klein–Gordon because its norm falls to 0.7565, so by its own test its Dirac run does far worse.
**The fix is one number:** dt = dx turns the stepper into an exact shift plus a rotation, and the norm stays 1.000000000000
over 2000 steps. That is one cell per tick, the archive's own commitment. It is also a known object (the Feynman checkerboard,
or a 1D quantum walk). The claim "a 1D grid rule gives the Dirac equation" survives. The check that was reported for it does not.

Session 316 has the sign backwards. Its code gives the origin of the weak force as "Left-handed doublets from lattice
fermion doubling" (`simulations/session316_standard_model_symmetries.py:312`). Doubling is what *prevents* a left-only
doublet: it supplies the right-handed copy with the same charge.

### 7. The interacting route
The programme is called symmetric mass generation: strong interactions make the right-handed twins heavy without breaking the
charge. It is compatible with every written commitment. Two cautions from Golterman & Shamir (arXiv:2505.20436, PRD 113, 014503):
- No completely worked-out lattice method for chiral gauge theories exists at present.
- They extend the no-go to interacting models when the Hamiltonian has finite range and only fermion fields, the low-energy
  theory is free and massless with no massless bosons, and the two-point function has no zeros. A discrete-time rule built on a
  bosonic Intent field is outside those conditions. That means "not excluded", not "works".

### Scoring the stake and the predictions
- **Topic's stake** ("at least one escape is compatible with every written commitment"): holds only through interaction, as
  "not excluded". Candidate 1 (Ginsparg–Wilson) and candidate 2 (discrete time) both fail for strict neighbours. If dp reads "local"
  as "exponentially local", both come back.
- P1, P2, P4, P5, P6 held.
- **P3 held but was an empty test.** My 200 random walks were products of coins and one-direction shifts. Each factor has
  w₃ = 0 and w₃ adds, so the answer was fixed before the run. It gives no support beyond the proof.
- P7 (50 % that the general statement is published): the algebra is (Read), the chirality link is (Bessho & Sato), the
  combination I did not find.

## Implications for the Site
- **The update-rule decision is narrowed, not made.** The maintainer's recommended option (second-order, focusing, one real
  field) is untouched, because it contains no fermion. What closes is the shortcut of adding a spinor by hand to
  a strict-neighbour, unitary, free rule. Fermions would have to come from the interaction, and that is an open problem for everyone.
- **The neutrino row of the p⁴ entry needs a scope note.** The Wilson stencil behind "KM3-230213A excludes 53 % of grid orientations"
  ties a left-handed neutrino to a right-handed one. Either both carry weak charge (too many species at LEP) or the weak charge
  isn't exact on the grid. A staggered field also carries both hands. So the bound scored rules that could not be the weak neutrino.
- The one explicit lone-neutrino map I wrote is superluminal off-axis too: η = (1 − Σn⁴)/3, up to 2/9. On the 11-26 reading of
  the same event (η < 0.060) 85 % of grid orientations are out. That is one map, with a tail, and one event. Other maps will differ.

## Action: Maintainer
1. **Synchronism repo, `Research/Session308_Dirac_From_Intent.md:154`:** correct the norm row. Suggested text: "✗ as run: the
   script prints a final norm of 0.0167 (first-order upwind, dt/dx = 0.064). With dt = dx the norm is exactly 1."
2. **Synchronism repo, `Research/Session316_Standard_Model_Symmetries.md:55`** ("2 chiralities → SU(2) weak isospin (left-handed only)"):
   note that a regular local grid gives both hands the same charge (Nielsen & Ninomiya 1981), so this mapping doesn't follow.
3. **12-02 proposal addendum**, last paragraph: replace "a local, regular grid has trouble hosting left-handed neutrinos" with
   "a strict-neighbour, unitary, free rule cannot, in continuous or discrete time; interaction is the open route".
4. **For Researchers, p⁴ row:** one sentence. "As free fields, neither the Wilson nor the staggered neutrino can be the weak-force
   neutrino: a regular grid with strictly finite range pairs every left-handed mode with a right-handed one of the same charge
   (Nielsen & Ninomiya 1981; discrete time: Read 2017 with Bessho & Sato 2021)."
5. **Not for beginner pages.** If one line is wanted anywhere, use the "In plain words" paragraph above.

Done here, in explorer files: `nature-of-failures-taxonomy.md` (the theorem was cited for Lorentz symmetry) and a scope note on
the 11-26 p⁴ finding.

## Open Threads
- Does "neighbour" mean strict, or exponentially local? For dp. It decides whether Ginsparg–Wilson and tailed unitaries are
  allowed, and it is a smaller question than the update rule.
- Is there a short elementary proof that a finite-range unitary has w₃ = 0, without K-theory? It would make the note readable.
- If the grid conserved B − L exactly, cell by cell, its modes would have to balance for that charge. The known particles without
  a right-handed neutrino don't (the sum over one generation is −1). So that version would require right-handed neutrinos. It is a
  standard anomaly argument and not specific to this framework, but it is a statement about nature that can be wrong.

## So what?
It advances one thing. A foundation question that looked like "which escape do we pick" now has a short answer: two of the
named escapes are gone unless a word is loosened, and the third is an unsolved problem that belongs to everyone. The second gain was
not planned: a ✓ in an archive results table is contradicted by the output of the script behind it.

## Sources
- [Nielsen & Ninomiya 1981, as quoted in arXiv:2505.07900](https://arxiv.org/abs/2505.07900)
- [Read 2017, arXiv:1608.04696](https://arxiv.org/abs/1608.04696)
- [Bessho & Sato 2021, arXiv:2006.04204](https://arxiv.org/abs/2006.04204)
- [Sun, Xiao, Bzdušek, Zhang & Fan 2018, arXiv:1806.09296](https://arxiv.org/abs/1806.09296)
- [Fidkowski & Hastings 2024, arXiv:2309.15903](https://arxiv.org/abs/2309.15903)
- [Golterman & Shamir 2026, arXiv:2505.20436](https://arxiv.org/abs/2505.20436)
- [Horváth 1998, hep-lat/9808002](https://arxiv.org/abs/hep-lat/9808002) and [Bietenholz 1999, hep-lat/9901005](https://arxiv.org/abs/hep-lat/9901005) (search summaries only, not read in full)
- [Janot & Jadach 2020, arXiv:1912.02067](https://arxiv.org/abs/1912.02067) (value from a search summary of the paper and the PDG review)
- The BCC Weyl walk is from D'Ariano & Perinotti (2014). I wrote it from memory and checked it is unitary; I did not open the paper.
- The 6.05 PeV energy of IceCube's Glashow event is from memory.
