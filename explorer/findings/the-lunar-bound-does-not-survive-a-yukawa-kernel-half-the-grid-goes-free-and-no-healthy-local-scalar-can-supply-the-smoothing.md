# Finding: The lunar-ranging bound does not carry over to a smoothing scalar field. Half the grid then passes every Solar-System test. But no healthy local linear scalar can supply that smoothing at parsec range

## Origin
Topic `does-the-lunar-ranging-bound-survive-when-the-smoothing-comes-from-a-real-scalar-field.md` (maintainer 2026-12-16, from the
simulated researcher reader's question).
PREREG `findings/PREREG-yukawa-smoothing-lunar-bound-and-scalar-reciprocity-20261216.md`, commit `4fa56ee`, before either script existed.
Scripts: `scripts/yukawa_smoothing_lunar_bound.py` and `scripts/scalar_smoothing_reciprocity.py`, each with an `_output.txt`.
One AI session, not reviewed.

## Summary
- **The bound fails for a Yukawa kernel.** At ℓ = 1 pc, lunar ranging excludes 68 of 74 laws with a Gaussian kernel and 0 of 74 with a
  Yukawa kernel. The Sun's own weight at 1 AU is 1.6×10⁴ M☉/pc³, so the passing stars change ln ρ_s about 2×10⁵ times more slowly.
- **The planets bring back only the shallow half.** Perihelia exclude all 36 laws with γ = 0.489, by 6.7×10³σ or more. They exclude none of
  the 36 laws with γ = 2 at 1 or 3 pc, and 8 of them at 10 pc. At 1 pc, 37 of 74 laws pass everything in the Solar System. The topic's
  stake 2 ("most of them again") fails.
- **A healthy field cannot do this smoothing.** If ρ sources the field, the field pushes back on ρ, and C(ρ_s) pushes back on the field.
  To keep ρ_s close to the smoothed density at 1 pc, the field's own force on matter must be about 10² to 10⁹ times gravity. That holds for
  all 74 laws, each at its own knee.
- **So what the bound tests is a kernel put in by hand.** The page should say which kernels (flat inside about 0.1 pc) and that no local
  linear field theory supplies one.

## Research Notes

### 1. Why the kernel matters
A linear scalar of mass 1/ℓ has the kernel e^(−r/ℓ)/(4πℓ²r), which diverges at r = 0. Inside ℓ the smoothed density is then
proportional to the Newtonian potential. A density-keyed law becomes a **potential-keyed** law near any star.

| Kernel, ℓ = 1 pc | Sun's weight at 1 AU (M☉/pc³) | d ln ρ_s/dt (per yr) | excluded, 10⁻¹² cut | excluded, 2021 bound |
|---|---|---|---|---|
| Gaussian | 0.063 | 2.33×10⁻⁵ | 68 | 72 |
| squared propagator, e^(−r/ℓ)/(8πℓ³) | 0.040 | 1.02×10⁻⁵ | 68 | 72 |
| Yukawa | 1.64×10⁴ | 1.15×10⁻¹⁰ | 0 | 0 |

- The Gaussian row reproduces the published 2.3×10⁻⁵ and 68/74 from a fresh download of the same Gaia query (9,356 rows).
- The squared propagator is also built from a field's range, but it is finite at the origin, and it behaves like the Gaussian. So the
  dividing line is the kernel's value near the origin, not whether its tail is exponential.
- At 10 pc the Yukawa rate excludes 16 of 74 under the 2021 bound, all with γ = 0.489. The planets exclude those anyway.

### 2. The planets
Under a Yukawa kernel G_eff differs between orbits: 1 − C falls as a power 2γ of the Sun's weight, so δg/g grows as r^(2γ).

| ℓ | excluded by perihelia (L2 and L3 alike) | pass planets and lunar ranging |
|---|---|---|
| 1 pc | 37: all 36 with γ = 0.489, RG elliptical | 37: all 36 with γ = 2, RG disc |
| 3 pc | 37: the same | 37: the same |
| 10 pc | 46: those, RG disc, and 8 with γ = 2 (Saturn) | 28, all γ = 2 |

- 22 of the 37 free laws at 1 pc are not Newtonian in the local disc (d ln C/d ln ρ above 10⁻³ at 0.052 M☉/pc³; C as low as 0.55). In this
  reading they hide because each star sits in its own saturated bubble. The galaxy results on file still apply to them.
- **The action halves the effect.** Adding the striction force gives 0.500 of the L2 tail for γ = 2 and 0.503 for γ = 0.489, at either ℓ. On
  paper it is ½ for any power law and any ℓ ≫ r. No verdict changes.
- *Not included:* planets were treated as test bodies. A planet that saturates its own surroundings feels at most ⅓ less of the L2 tail.
  Under L3 the correction is larger for Jupiter and Saturn (a hand estimate nearly cancels the tail for Saturn at γ = 0.489). The γ = 0.489
  verdicts do not need them: the weakest one rests on Mars, whose self-term is about 2 %. The L3 verdicts on γ = 2 at 10 pc do rest on
  Saturn and are provisional.

### 3. Can a field supply the smoothing? Reciprocity says no
Take the action the site already uses (L3) and let a healthy scalar ψ carry the smoothing:

L = −C(ρ_s)|∇Φ|²/8πG − ρΦ − ½(∇ψ)² − ½m²ψ² + gρψ,  with ρ_s = (m²/g)ψ, ℓ = 1/m, Λ = g²ℓ².

Two terms come out that the hand-made kernel leaves out:
- ρ_s = K ∗ (ρ − C′(ρ_s)·P/Λ), with P = |∇Φ|²/8πG. The gravitational field energy acts as negative density.
- Matter feels an extra potential −Λρ_s, an attraction of strength α = Λ/(4πGℓ²) times gravity inside ℓ.

A small Λ spoils the smoothing, and a large Λ makes a strong fifth force. Keeping the first term below ρ needs
**α ≥ A₀ = C′Σ²/(2ℓ²ρ)**, with Σ = g_obs/4πG. The measured G already contains α, so G_N = G(1 + α), and then α = A₀(1 + α)² has
no solution at all once A₀ > ¼. No light-bending test is needed for that.

| Where | ℓ = 1 pc | ℓ = 10 pc | laws with A₀ > ¼ at 1 / 3 / 10 pc |
|---|---|---|---|
| each law's knee, g = 10⁻¹¹ m/s² (weakest case) | 94 to 1.7×10⁹ | 0.94 to 1.7×10⁷ | 74 / 74 / 74 |
| at the Sun, g = 2.1×10⁻¹⁰ | 0.02 to 8.8×10⁵ | 2×10⁻⁴ to 8.8×10³ | 71 / 69 / 66 |

- The three exceptions at the Sun (1 pc) have d ln C/d ln ρ ≤ 7×10⁻⁸ there, so they do nothing locally.
- The smallest range that works at the knee is 19 pc for the most favourable law and 82 kpc for the least. If light does not feel the
  scalar (conformal coupling), Cassini raises the smallest to 2.7 kpc.
- **Several mixed fields do not help.** For healthy linear fields the response functions obey D₁₂² ≤ D₁₁D₂₂ (matter to ρ_s, matter to
  matter, ρ_s to itself), so the same bound holds with ℓ the longest range in the kernel. In 3,000 random healthy mass matrices the ratio
  never fell below 1 (smallest 1.055). This covers the squared propagator, which two mixed scalars can make.
- **Check on the derivation.** I wrote the action on a grid, differentiated it numerically and solved for the stationary point. The shift in
  ρ_s matches the field equation to six decimals at every α solved, and the first-order formula to 0.2 % at α = 100. The matter potential
  from dS/dρ equals Φ − Λρ_s to six decimals. Below α ≈ 2.5 in that toy my continuation stopped converging. I do not know whether
  solutions end there or the solver does.

### 4. What this does not rule out
- **Nonlinear fields** (chameleon, symmetron). They are already listed as escapes from the lunar bound. Hinterbichler & Khoury 2010
  (arXiv:1001.4525, eqs. 4–7) is the textbook case: V_eff depends on ambient ρ, and the Milky Way and the Sun are screened.
- **A nonlocal kernel taken as an effective theory.** Written locally, the kernel needs a multiplier pair with one wrong-sign kinetic
  term. I would have called that a ghost. Foffa, Maggiore & Mitsou (arXiv:1311.3421) argue such ghosts "do not describe actual propagating
  degrees of freedom" when the extra homogeneous solution is discarded, at the price that the equations are effective ones. So this
  route is open, and in it the kernel is an input. That is the hand-made case the bound tests.
- **L2 without an action.** It has no reciprocity, and also no momentum conservation.
- **Scalar–tensor theories with C multiplying the curvature.** Argued, not computed: there the field is also sourced by ρc², which at the Sun
  is about 10⁷ times the field energy P, so the push-back should be worse.

### 5. Prior art
- March, Bertolami, Muccino & Dell'Agnello (arXiv:2312.14618) is a thirteenth source and a near neighbour: a density-dependent screening
  length, tested with lunar ranging. They use the Earth–Moon differential fall toward the Sun, not Ġ/G, with local layered densities. The
  parts read do not discuss motion through the Galaxy. The middle sections were read only as a summary.
- I did not find the reciprocity argument applied to density-keyed G in one short search. The ingredients are standard linear-response
  facts. Do not call it new.

### 6. Registered predictions
| | Prediction | Result |
|---|---|---|
| A1 | Yukawa rate ≥ 10⁴ lower; ≤ 2 laws excluded (2021 bound, 1 pc) | held: 2×10⁵ lower, 0 |
| A2 | planets exclude all γ = 0.489 and RG elliptical, no γ = 2; about 37 free | held: 37 |
| A3 | at 10 pc, some but fewer than 10 γ = 2 laws excluded, by Saturn | held: 8 |
| A4 | L3 tail is half the L2 tail | held to 0.6 % |
| A5 | squared propagator excludes ≥ 60 at 1 pc | held: 68 |
| B1 | A₀ > ¼ at the knee for all 74 at 1, 3, 10 pc | held |
| B2 | the same at the Sun, except near-Newtonian laws | held: 71 |
| B3 | formula to 1 % at small shift; no violation in 1,000 two-scalar matrices | held |

Everything held because I had done the arithmetic by hand first, as the registration says. The refuted expectation is the topic's stake 2.

## Implications for the Site
- The page's statement is right for the kernels it used. Its open question now has an answer in two halves: yes, a scalar's kernel
  escapes lunar ranging; and no, a healthy local linear scalar cannot be the source of the smoothing.
- The result becomes narrower and easier to defend: *if you smooth density over 1–10 pc by hand, with a kernel flat inside about 0.1 pc,
  lunar ranging limits the response.* That covers Refracted Gravity's averaging if it is a plain average.
- Refutation count unchanged. This removes generality from one result and adds a constraint on completions.

## Action: Maintainer
1. `/lunar-ranging-bound`, first paragraph and "What it assumes": add that the kernel must be flat near its centre (Gaussian, top-hat, squared
   propagator). Scope "68 of the 74" to the Gaussian.
2. Same page, "What escapes": add "Smoothing by a massive scalar field (Yukawa kernel): the Sun's own weight saturates the law. At 1 pc lunar
   ranging excludes none of the 74; planetary perihelia exclude 37; the other 37 pass."
3. Same page, replace the "Open question" box: "A linear scalar field that smooths density over parsecs must also pull on matter. Keeping the
   smoothing intact needs a pull at least about 90 times gravity at 1 pc for every law tried, so no such healthy local field works. Open:
   nonlinear fields, and kernels treated as an effective theory."
4. Prior-art fold: add arXiv:2312.14618 as a near neighbour (thirteenth source, partly read).
5. Nothing for beginner pages.

## For the project lead
My recommendation on sending the page to a specialist: wait until items 1–3 are on it. After that the first question they would ask is
answered on the page, and the question for them is smaller: is the hand-made-kernel bound worth stating, and is it known?

## Open Threads
- Does Refracted Gravity ever say what its average is? If it is a plain volume average, the bound applies as written.
- Wide binaries under a Yukawa kernel. The page says they need ℓ ≫ 10⁴ AU, which was for flat kernels. By hand, at 0.1 pc from a solar-mass
  star the free γ = 2 laws differ from Newton by about 0.2 % or less, so they should pass. Not run.
- The L3 two-body force for planets in their own bubble, needed for Saturn at 10 pc.
- With the push-back dominant, a healthy scalar makes C fall as the field strengthens, the opposite of MOND. That looks general (an infimum
  of linear functions is concave). If it is, it says why density-keying and MOND cannot be one healthy theory. Not checked.
