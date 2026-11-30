# Finding: Cell (iii) is closed. On the calibrated Cassini footing, heavier discs cannot buy the QUMOND compander a pass at γ = 1–3: at μ_d = 3, six times stellar-population M/L, it still sits at 5.0σ (γ = 2) and 3.8σ (γ = 3). The old "passes at Υ_d ≈ 1.2–1.4" needed distances and inclinations pinned. The family passes only at its γ → ∞ boundary, μ = tanh(g/a₀′), outside the framework's own γ range. Galaxy-level widths soften every lenient-arm tension by 15–35 %, MOND's included, without reopening the cell.

## Origin
Topic `force-a-cassini-pass-on-the-calibrated-footing-cell-iii-of-the-union.md` (maintainer 2026-11-30). PREREG `827801b`
(`findings/PREREG-force-a-cassini-pass-compander-fixed-mu-d-20261130.md`) was committed before the script was written.

## Summary
- **Registered result.** I held the disc M/L prior centre μ_d fixed on the 11-28 footing:
  - DHF24 cuts, no-bulge arm;
  - per-point errors with a fitted σ_int;
  - per-galaxy D/i offsets;
  - 25 % lognormal per-galaxy Υ.

  I refitted a₀ and σ_int for γ ∈ {1, 2, 3} × μ_d ∈ {0.8 … 3.0}. **No cell passes** (Park DE440, 2σ). The tension falls slowly
  with μ_d while the SPARC cost explodes:

  | γ | at μ_d = 1.0 | at μ_d = 3.0 |
  |---|---|---|
  | 1 | 9.7σ | 7.8σ, +1699 |
  | 2 | 6.6σ, +71 | 5.0σ, +1540 |
  | 3 | 5.1σ, +58 | 3.8σ, +1492 |

- **Why the old pass existed.** With D/i floating, a₀ barely responds to disc mass: d ln a₀/d ln μ_d ≈ −0.12. The per-galaxy
  distance and inclination offsets absorb a heavier disc. With D/i switched off (diagnostic, γ = 3) the elasticity is ≈ −0.40,
  and a pass appears at μ_d ≈ 1.8 (interpolated; 2.31σ at 1.6, 1.10σ at 2.4). That is the mechanism behind 11-07's "Υ_d ≈ 1.2–1.4". Its likelihood also had fixed scatter and a tighter prior, so its
  number differs from this one. The calibration superseded both.
- **The one escape (post-hoc).** At the family's γ → ∞ boundary, μ = tanh(g/a₀′), a pass appears at μ_d ≥ ~0.96 (interpolated, ≈ +30; 1.96σ at
  μ_d = 1.0, +40.8 against the δ-best). At γ = 10 none appears up to μ_d = 1.4 (2.54σ, +260). This boundary is not a framework
  variant: γ has dropped out, and the framework's only γ rule caps it at 2.
- **The width convention (post-hoc).** The tension's σ_PPD comes from the a₀ curvature of a point-level likelihood. A
  galaxy-block bootstrap of a₀ (see §4) gives a width 2.7–2.8× the point-level curvature (82–110 resamples per cell, three cells, both families).
  - At galaxy-level width, γ = 2 and γ = 3 still fail at every μ_d ≤ 3 (≥ 3.85σ and ≥ 2.95σ).
  - The tanh limit passes at its own best M/L (≈ 1.7σ).
  - MOND's no-bulge best (δ = 2) falls from 5.6σ to ≈ 3.9σ.
  - The fiducial arm stays ≫ 5σ for both families.

## Research Notes

### 1. Registered grid (`scripts/cassini_force_pass_fixed_mu_d.py`, output `_output.txt`)
**Identity control.** At μ_d set to the 11-28 free values, the 11-28 rows come back exactly: γ = 2 gives −6818.5, Q₂ 15.55, 7.05σ;
γ = 3 gives −6821.8, Q₂ 12.32 (11-28: 12.31), 5.47σ. The Υ grid was extended to log Υ = 1.1, so a μ_d = 3 prior is not truncated.

| γ | μ_d | a₀ (10⁻¹⁰) | Δ(−2lnL) vs δ-best | Q₂ (10⁻²⁷) | Park σ (formal) | Sun boost |
|---|---|---|---|---|---|---|
| 1 | 0.8 | 0.857 | +38.1 | 20.69 | 10.04 | 1.157 |
| 1 | 1.4 | 0.785 | +409.4 | 19.01 | 9.19 | 1.137 |
| 1 | 3.0 | 0.681 | +1698.8 | 16.39 | 7.82 | 1.109 |
| 2 | 0.8 | 1.783 | +8.4 | 15.27 | 6.93 | 1.074 |
| 2 | 1.0 | 1.728 | +71.3 | 14.45 | 6.57 | 1.069 |
| 2 | 1.4 | 1.660 | +316.6 | 13.43 | 6.10 | 1.062 |
| 2 | 3.0 | 1.510 | +1540.4 | 11.22 | 5.03 | 1.050 |
| 3 | 0.8 | 2.714 | +3.0 | 12.14 | 5.39 | 1.050 |
| 3 | 1.0 | 2.638 | +57.5 | 11.41 | 5.06 | 1.046 |
| 3 | 1.4 | 2.543 | +290.5 | 10.52 | 4.64 | 1.042 |
| 3 | 3.0 | 2.345 | +1491.9 | 8.72 | 3.76 | 1.033 |

All 24 cells are in the output file. A log-linear extrapolation of the γ = 3 rows puts the 2σ crossing near μ_d ≈ 19, which is
outside any physical prior.

**Predictions (PREREG `827801b`):**
- **P1 HELD.** No μ_d ≤ 1.0 passes at γ = 2 (6.57σ) or γ = 3 (5.06σ).
- **P2 NOT TRIGGERED.** Its antecedent, a pass at μ_d ≤ 3.0, never occurs at γ = 2 or 3.
- **P3 NOT TRIGGERED.** There is no passing μ_d at γ = 2–3 to score against DiskMass.
- **P4 HELD.** At γ = 2 there is no pass up to 3.0.
- **P5 NOT TRIGGERED.** There is no pass at γ = 3. The cost at μ_d = 3 is +1492.
- **P6 HELD.** At γ = 1 the tension is 7.8σ at μ_d = 3.

So 3 held, 0 failed, and 3 were conditional predictions whose condition never arose. The topic's stake ("no μ_d ≤ 1.0 passes")
held. Its stronger reading also holds: no μ_d ≤ 3.0 passes.

### 2. Why heavy discs don't help any more (diagnostic, `_noeps_diag_output.txt`)
At γ = 3, with D/i nuisances off (the 11-07-like footing; σ_int is still fitted):

| μ_d | a₀ (10⁻¹⁰) | Q₂ | Park σ |
|---|---|---|---|
| 0.80 | 2.589 | 10.95 | 5.05 |
| 1.22 | 2.213 | 7.58 | 3.27 |
| 1.60 | 1.993 | 5.81 | 2.31 |
| 2.40 | 1.673 | 3.59 | 1.10 PASS |

- **Elasticity.** d ln a₀/d ln μ_d is −0.40 here, against −0.12 with D/i floating.
- **Why.** In the deep regime a heavier disc raises the predicted g_obs of disc-dominated galaxies by √k. A per-galaxy log-offset
  ε (distance/inclination, prior from SPARC's e_D and e_Inc) absorbs most of that, so a₀ need not fall. a₀ is set by the
  gas-dominated points, which μ_d does not touch.
- **The cost.** The D/i-off likelihood is worse by 745 at μ_d = 0.8.
- **Verdict.** The old "pass at Υ_d ≈ 1.2–1.4" belonged to a likelihood that also could not reproduce the published tensions
  (11-28 §3). It was an artefact of pinned distances, not a property of the compander.

### 3. The γ → ∞ boundary (post-hoc, `cassini_force_pass_tanh_limit_fixed_mu_d_posthoc.py`, `..._largegamma_posthoc_output.txt`)
- **Identity.** The limit at μ_d 0.801 gives a₀′ 9.363e-11, Q₂ 5.73, 2.19σ, the same as the 11-28 limit row.
- **The limit.**
  - μ_d 0.85: 2.12σ (+4.9).
  - μ_d 0.90: 2.06σ (+12.8).
  - **μ_d 1.00: 1.96σ PASS (+40.8).**
  - μ_d 1.10: 1.87σ (+81.5).
  - μ_d 1.40: 1.69σ (+250.2).
  - Sun boost 1.011–1.014.
- **γ = 10.** 3.14σ at 0.80 down to 2.54σ at 1.40 (+260). γ ≥ 11 needs a₀ > 10⁻⁹, outside the objective's bound; I killed a
  γ = 30 run that hit the bound and discarded it.
- **DiskMass at the limit's pass** (`diskmass_scaling_tanh_limit_posthoc_output.txt`, the 11-29 Angus scaling). At μ_d = 1.0,
  σ_pred/σ_DMS is:
  - 1.41–1.48 with k = μ_d/0.77, the lenient bracket (MOND's calibrated centre);
  - 1.57–1.75 with k = μ_d/0.55, Angus's Υ_K.

  MOND needs 1.3, and the young-population correction is about 1.41. **Not decisive.** It is a scaling, not a solver, and the
  K-band vs 3.6 μm difference is not modelled.
- **What the boundary is.** μ = tanh(x′) is a fixed MOND interpolating function. Nothing of the framework remains in it: γ has
  gone to infinity, and the framework's γ = 2/√N_corr caps γ at 2. Its remaining SPARC-free problem is the one 11-28 Part D found
  for MOND's sharp members: a Sun boost of ≈ 1.013 against the ≈ 1.1 the Milky Way rotation curve wants (Park+26 citing Sofue &
  Kohno 2025, conditional on the Milky Way baryon model).

### 4. The width convention (post-hoc, `cassini_a0_width_galaxy_bootstrap_posthoc.py`, `cassini_tension_with_galaxy_level_a0_width_posthoc.py`)
My memory note *marginalizing-nuisances-does-not-fix-n-eff* says per-galaxy Υ, D and i do not make point-level widths honest. I
tested it on this footing. Galaxy-block bootstrap of log a₀ at fixed (shape, μ_d), refitting a₀ and σ_int:

| cell (no bulge, μ_d fixed) | resamples | sd(log a₀) boot | 16–84 half-width | formal (curvature) | inflation f |
|---|---|---|---|---|---|
| tanh limit, μ_d 0.801 | 82 | 0.0339 | 0.0325 | 0.01226 | 2.77 |
| compander γ = 3, μ_d 0.765 | 83 | 0.0343 | 0.0349 | 0.01283 | 2.67 |
| MOND δ = 3, μ_d 0.816 | 110 | 0.0334 | 0.0356 | 0.01183 | 2.82 |

The runs were stopped at ≥ 80 resamples, so f is known to about ±8 %. The formal widths come from `_formal_output.txt`.

The inflation is similar for both families, so it is a property of the SPARC likelihood, not of the compander. Rescored tensions,
σ_PPD × f (Park DE440; the 1.8 measurement error still dominates the denominator, so tensions fall by 15–35 %, not by f):

| cell | formal | galaxy-level |
|---|---|---|
| compander γ = 1, μ_d 0.8 / 3.0 | 10.04 / 7.82σ | 7.86 / 6.23σ |
| compander γ = 2, μ_d 0.747 (free) / 1.0 / 3.0 | 7.05 / 6.57 / 5.03σ | 4.92 / 4.70 / 3.85σ |
| compander γ = 3, μ_d 0.765 (free) / 1.0 / 3.0 | 5.47 / 5.06 / 3.76σ | 3.89 / 3.70 / 2.95σ |
| compander γ = 10, μ_d 0.8 / 1.4 | 3.14 / 2.54σ | 2.40 / 2.06σ |
| tanh limit, μ_d 0.801 / 1.0 | 2.19 / 1.96σ | 1.73 / 1.59σ PASS |
| MOND δ = 1 (free μ_d, 11-28) | 13.23σ | 10.94σ |
| MOND δ = 2 (no-bulge best) | 5.60σ | 3.86σ |
| MOND δ = 2.5 | 2.95σ | 2.25σ |
| MOND δ = 3 | 1.33σ | 1.13σ |

The MOND δ rows are rescored with f(δ = 3), using the 11-28 Q₂ widths (free μ_d), so they are conditional approximations.

What moves and what doesn't:
- **Does not move.** Cell (iii): γ = 2–3 fail at every μ_d ≤ 3 under either width. γ = 1 fails everywhere. The fiducial arm (11-28:
  13.3σ MOND, 13.8σ compander) stays ≫ 5σ.
- **Moves.** The γ → ∞ boundary passes at its own best M/L. MOND's lenient-arm numbers shrink: δ = 2 from 5.6 to ≈ 3.9σ, δ = 2.5
  from 2.95 to ≈ 2.25σ.
- **The published tensions.** DHF24's NUTS posterior uses the same point-level likelihood (with σ_int and D/i), so Park+26's
  no-bulge 3.8 / 2.8σ probably carry the same overconfidence. That is inference, not checked: my footing approximates their sampler.

## Implications for the Site
1. **`/honest-assessment#union` cell (iii).** "Whether any heavier M/L rescues it has not been run" can now be answered: run; no μ_d
   up to 3 passes at γ = 2–3 (5.0σ and 3.8σ at μ_d = 3; ≥ 3.9σ and ≥ 3.0σ with galaxy-level widths). The condition the paragraph
   itself names is met: "every written variant that has an equation is excluded or losing" within the framework's γ range. One
   caveat must be printed beside it: the family's γ → ∞ boundary, μ = tanh(g/a₀′), does pass at μ_d ≈ 1.0. It is MOND with a
   particular ν, not a framework variant, and it shares MOND's Milky-Way-boost problem.
2. **`TEST25_STATUS_SENTENCE` (`src/lib/ledger.ts`).** "Whether any heavier M/L lets it pass has not been re-derived" → "it does not:
   holding the M/L centre at up to 3 (six times stellar populations), γ = 2 stays at 5.0σ and γ = 3 at 3.8σ; the old Υ_d ≈ 1.2–1.4
   pass needed distances and inclinations pinned (explorer 2026-11-30)." Drop the "if the old Υ_d … DiskMass 1.7–2.1×" conditional,
   since the scenario it scores no longer exists.
3. **A caveat that applies to MOND too.** The Cassini σ values on the lenient (no-bulge) arm use point-level SPARC widths. Galaxy-level
   widths soften them by 15–35 %. This belongs beside every lenient-arm σ the site quotes (in-house and published), as a register
   line rather than a verdict change. It changes no exclusion the site currently prints at ≥ 5σ on the fiducial arm.

## Action: Maintainer
- **HA `#union` (iii)**, `src/app/honest-assessment/page.tsx` ~l.182–185.
  - Replace "and whether any heavier M/L rescues it has not been run. If that run finds no plausible M/L, …" with: "Holding the
    disc M/L centre at up to 3 (six times stellar populations) does not rescue it: 5.0σ at γ = 2 and 3.8σ at γ = 3 (explorer
    2026-11-30). The pass the superseded likelihood found needed distances and inclinations pinned. Every written variant inside
    the framework's γ range that has an equation is therefore excluded or losing. The family's γ → ∞ boundary, μ = tanh(g/a₀′),
    does pass at an M/L centre of about 1.0, but γ has dropped out of it and the framework's γ rule stops at 2; it is a MOND
    interpolating function, and the Milky Way's rotation curve presses it as it presses MOND's sharp members."
  - Keep the paragraph's last clause ("what keeps the framework unrefuted is variants nobody has written, not data"). It now
    applies as written, so move it out of the conditional.
- **`ledger.ts` `TEST25_STATUS_SENTENCE`.** The rewrite in item 2 above, and drop the DiskMass conditional.
- **Lenient-arm σ register line** (Tier 1 TEST-25 and /for-researchers Cassini item): "σ values with bulges removed use point-level
  SPARC widths; a galaxy-block bootstrap widens the a₀ width ~2.7–2.8× and softens them by 15–35 % (MOND δ = 2: 5.6 → 3.9σ)."
- **Lint:** retire "whether any heavier M/L" and "has not been re-derived" in the TEST-25 / union context (REQUIRES-absent).

## Open Threads
- **The γ → ∞ boundary as a named object.** It is MOND with ν from μ = tanh(x). Did anyone fit it as a MOND IF? Cassini puts it
  between δ = 2.5 and δ = 3 in sharpness. It is a prior-art question, not a framework one.
- **Published tensions at galaxy-level width.** Run the bootstrap on DHF24's exact no-bulge configuration (δ free) and report how
  far Park's 2.8σ moves. That is a note-worthy point for the authors if it moves below 2σ. Pre-send-check it first (DHF24's
  posterior width may already be broader than my profile curvature).
- **MOND's Milky Way leg** (11-28 open thread) is now the single instrument against both the δ ≥ 3 members and the tanh boundary.
  Read Sofue & Kohno 2025 and one maximal-disc Milky Way model.
