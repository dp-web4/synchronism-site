# Finding: The close-pair tail count reproduces. The triple fraction it needs depends on cuts the catalogue doesn't have, so the Chae & Yoon question is dropped

## Origin
Topic `reproduce-the-close-pair-tail-count-with-a-separately-written-script-before-anything-goes-to-chae-and-yoon.md` (maintainer 2026-12-18).
It checks the post-hoc side result in `our-companion-mock-is-not-the-factor-of-two-on-the-same-tail-...md` (explorer 2026-12-17).
Registered first: `explorer/findings/PREREG-2026-12-18-close-pair-tail-reproduction.md` (commit `2c89e0d`). Leg A had already run when the registration was written, and it says so.

## Summary
I wrote the scripts from the papers and the catalogue alone and did not open the 12-17 code until every prediction was scored.
- **The observed count reproduces.** In Chae's public catalogue with RUWE < 1.2, I count **64 / 95 / 94** pairs at 1.5 < ṽ < 2.1/√M in the three separation bins. 12-17 counted 67 / 101 / 95. The differences are −4%, −6% and −1%, so the maintainer's first stake (±10%) **held**.
- **The fraction the tail needs comes out lower.** With the PSS kernel and all of PSS's cuts, it is **0.20 / 0.22 / 0.18**, against 12-17's 0.25 / 0.27 / 0.22. The second stake (> 0.18 in every bin) **failed narrowly in bin 3** (0.176; 0.155–0.191 across seeds and sample variants). By the topic's own rule, the draft question is dropped.
- **The bigger problem is the kernel, not the count.** Chae & Yoon's effective kernel reproduces the PSS triples *after PSS's cuts*. Those cuts include the ipd_frac_multi_peak and Lobster cuts, and **the Chae (2023) catalogue applies neither.** When I drop those two cuts from the kernel, the tail needs **0.10 / 0.17 / 0.16**. The closest bin then needs Chae & Yoon's own value.
- **What survives is a modest excess at 0.7–3 kAU.** There the tail needs 0.155–0.22 under every kernel and variant I ran, against 0.10 ± 0.03. That is a 2–3σ tension, not "2.5× the tail". The ratio in the drafted bin is 1.7–2.2× (observed 95 against 44–57 expected at f = 0.10).
- **The general point is already published.** Shepherd, Sutherland & Pittordis (arXiv:2612.01848, 1 Dec 2026) conclude that f_trip "should be evaluated across a wide range of separation bins, and not just the high acceleration Newtonian regime". Their all-bin Newtonian fit, extended to 0.625 kAU, gives 0.179.

## Data and sample
- Catalogue: Zenodo 10986733, `gaia_dr3_MSMS_d200pc_ruwe.csv`. md5 `1b6c5063163a4e6c07043d13aeb70f55` matches the 12-17 record; 81,880 rows.
- Cut chain, written from Chae (2023) §2: R < 0.01, |d_A − d_B| < 3σ, all four PM relative errors < 0.005, 0.2 < s < 30 kAU, 4 < M_G < 14 for both stars, d_M < 200 pc. ṽ uses v_p = 4.7404×10⁻³ km/s · Δμ · d_M with d_M the error-weighted mean distance, and v_c = 0.9419 km/s √(M/s[kAU]). Masses are the catalogue's.
- **The chain doesn't reproduce Chae & Yoon's sample size.** It gives 29,031 parents and 20,033 after RUWE. Chae & Yoon §V.2.1 quote 19,716 and 13,602. The RUWE retention matches exactly (69%), and so does the ratio between the PM < 0.01 and PM < 0.005 parents (1.356 here; 1.35 in Chae 2024b footnote 5). So something uniform removes a further ~32%. I tested and ruled out: R < 0.001, distance relative error, |b|, mass limits, the M_G < 12 strict range, e ≥ 0.99, RV availability, and a CMD locus cut. 12-17 used a looser chain (R, PM, d > 50 pc) and doesn't match the paper's number either. **Neither implementation is on Chae & Yoon's exact sample.**
- The parent catalogue inherits El-Badry's velocity limit, ṽ ≲ √(5/M) (a 5 M☉ circular orbit). So almost nothing sits above the tail window: 69 pairs have ṽ > 1.5 in bin 1, against 64 inside 1.5 < ṽ < 2.1/√M. The "tail" is a narrow window of roughly 1.5 to 2.2.

| leg A variant | 0.3–0.7 | 0.7–1.4 | 1.4–3 kAU |
|---|---|---|---|
| topic definition (Chae chain, 1.5 < ṽ < 2.1/√M) | 64 | 95 | 94 |
| + mass gate (2.1/√M > 1.7) | 62 | 94 | 91 |
| window to √(5/M) | 68 | 102 | 106 |
| 12-17 | 67 | 101 | 95 |

## Model (leg B)
- **Built from PSS25 §3.3 text.** Host q = M3/M2 is uniform on [0.02, 1]. log a_inn is Gaussian with mean log 40 au and σ 1.5, under Tokovinin's stability limit. Outer p(e) ∝ e^1.3; inner f(e) = 0.4 + 1.2e. The inner velocity is time-averaged over 34 months. The photocentre factor f_pb follows their eq. 17 with a 1″ resolution switch. RUWE is simulated (eq. 18–20, Klüter σ_AL); the ipd cut is θ_in > 0.3″ with Δm < 4; the Lobster cut is q > 0.8; resolved companions with G₃ < 20.5 are rejected. The apparent-mass bias is included. Distances, host masses and PM errors are drawn from the data rows in each bin, M_G(M) is read from the catalogue itself, and a 6.8% mass error is applied.
- **Chae & Yoon effective kernel** (their eqs. 17–19): a_inn is truncated to [11.7 − 5.5 log(r_p/kAU), Tokovinin], with no RUWE simulation.
- **Positive control** on PSS's own population (d ∝ d² to 300 pc, noise-free). Post-cut triples above ṽ = 1.5: **19.1 / 23.1 / 27.4%** against their Table 2's 20.0 / 24.6 / 29.0%. 90th percentiles match to 0.1; medians run 0.05–0.07 low.
- The needed fraction is f = (T/N − P_b)/(P_t − P_b), where P_b and P_t are the binary and triple window fractions, both truncated at the selection limit.

| PM < 0.005 parent | 0.3–0.7 | 0.7–1.4 | 1.4–3 kAU |
|---|---|---|---|
| N, observed tail T | 5933, 64 | 4907, 95 | 3803, 94 |
| pure-binary leakage (pairs) | 0.5 | 1.1 | 4.5 |
| PSS kernel, all cuts: expected at f = 0.10 | 32.6 | 43.8 | 55.3 |
| PSS kernel, all cuts: f needed | 0.198 | 0.220 | 0.176 |
| PSS kernel, RUWE cut only: f needed | 0.104 | 0.169 | 0.164 |
| Chae & Yoon effective kernel: f needed | 0.218 | 0.216 | 0.178 |
| 12-17 (PSS kernel rebuilt there): f needed | 0.247 | 0.266 | 0.222 |

Poisson error on T alone is about ±0.02 in f, and the Monte Carlo seed adds about ±0.015. Across sample and normalization variants with the PSS kernel, f runs 0.19–0.23, 0.20–0.24 and 0.155–0.19 (`wb_tail_repro_1218_variants_output.txt`). The 12-17 sample on my kernel gives 0.23 / 0.20 / 0.18. So **the ~0.05 gap from 12-17 is the kernel implementation.** Both rebuilds pass the PSS Table 2 control and diverge on Chae's nearer distance distribution, where the angular ipd cut removes a different slice of triples.

## Predictions scorecard
| # | prediction | result |
|---|---|---|
| stake 1 | counts within ±10% per bin | **held** (−4, −6, −1%; computed before registration) |
| P1 (stake 2) | needed f > 0.18 in every bin, PSS kernel | **failed narrowly** in bin 3 (0.176); held in bins 1–2 |
| P2 | expected at f = 0.10 within ±25% of 27/38/45 | **held** (+21, +15, +23%; all high) |
| P3 | dropping ipd + Lobster *raises* needed f | **refuted**: it lowers it in every bin (0.104/0.169/0.164). My reasoning was backwards: the ipd cut removes inner pairs at 0.3–1″, which carry the large time-averaged wobble, and that outweighs the Lobster cut's removal of slow, near-equal-mass pairs. |
| P4 | Chae & Yoon kernel within ±0.05 of PSS kernel | **held** (+0.02, −0.004, +0.002) |
| P5 | pure-binary leakage < 10% of tail | **held** (0.9, 1.2, 4.8%) |
| P6 | PM < 0.01 parent moves f by < 0.05 | **held** (+0.03 each bin, PSS kernel); the Chae & Yoon kernel moves +0.08 in bin 1 |

## Post-hoc: does the core give 0.10? (not registered)
12-17 suggested the core calibration depends on the eccentricity prior and the tail does not. I fitted f from the core share (ṽ < 0.8) under p(e) ∝ e^α with α = 1.0, 1.3 and 1.7. The core asks for **0.21–0.29** (PSS kernel) or **0.17–0.24** (RUWE-only), which is *more* than the tail, under every prior (`wb_tail_repro_1218_core_output.txt`). The α-dependence is real but small (±0.03). My core is biased: the kernel's triple medians run 0.05 slow, which inflates f_core. And Chae & Yoon calibrate on the acceleration-plane median with individual Hwang eccentricities, which this doesn't reproduce. So the mechanism "the core gives 0.10 because of the e prior" is **untested, not refuted**. But nothing in this rebuild points to it.

## Scripts and outputs
`explorer/scripts/wb_tail_repro_1218_*`. The sample is in `_sample.py`; leg A is `_count.py` → `_count_output.txt`; the model is `_model.py` → `_model_pm005_output.txt` and `_model_pm01_output.txt`. The control is `_pss_table2_control.py` → `_output.txt`. Reconciliation with 12-17 is `_variants.py` → `_output.txt`, and the core is `_core.py` → `_output.txt`. Papers were read from arXiv: 2607.14450 (HTML), 2305.04613, 2402.05720v4, 2504.07569v2 and 2612.01848v1.

## Implications for the Site
None. The side result was never published, and it stays off the site.

## For the project lead
**Recommendation: don't send the Chae & Yoon question.** By the topic's rule, stake 2 failed in bin 3. Three further reasons stand on their own:
1. "About 38 expected at f = 0.10" holds only for a kernel whose cuts the catalogue lacks. With a kernel that matches the catalogue's cuts, bin 1 needs 0.10.
2. The robust residual is a modest excess at 0.7–3 kAU, 2–3σ against 0.10 ± 0.03, on a statistic chosen after the fact.
3. The PSS group published the general argument on 1 Dec 2026.

If one question ever goes to them, the better one is about method rather than our count: *"Your effective kernel reproduces PSS's post-cut triples, including the ipd and Lobster cuts. The Chae (2023) sample applies neither. In our rebuild, that roughly halves the predicted triple tail at r_p < 0.7 kAU. Does the f_trip calibration move when the kernel matches the sample's cuts?"* Ask the documentation question too: how does the stated cut chain give 19,716 rather than 29,031? I don't recommend sending either now. Neither bears on Synchronism.

## Open Threads
- The missing ~32% between the stated Chae (2023) chain and 19,716.
- A kernel for the Chae sample with Gaia's real resolution behaviour at 0.3–1″. Neither "photocentre below 1″" nor "ipd cut" models a pair that DR3 splits into two sources.
- The core fit with Chae & Yoon's actual statistic (acceleration-plane median, individual e). This is the `core-against-tail-...` topic. I recommend deprioritizing it (see the log).

## So what?
A side result the project might have sent to outside researchers was checked by a second, blind implementation before it went out. The count was solid. The interpretation was not: it rested on a model built for different cuts, and the general point had been published two and a half weeks earlier. The decision this unblocks is "send nothing", and it now rests on evidence instead of on caution.
