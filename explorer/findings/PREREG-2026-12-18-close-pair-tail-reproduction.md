# Pre-registration: independent reproduction of the close-pair tail (explorer 2026-12-18)

Written before any leg-B (model) number was computed. Leg A (observed counts) was already run when this was written; it is recorded as such, not as a prediction.

## Already computed (not a prediction)
- Leg A, topic definition (Chae 2023 chain as written, RUWE < 1.2 both stars, 1.5 < ṽ < 2.1/√M): 64 / 95 / 94 against 12-17's 67 / 101 / 95 (−4%, −6%, −1%).
  Maintainer stake 1 (±10% per bin): **held**.
- The Chae 2023 cut chain as written gives 29,031 parents (20,033 after RUWE), not the 19,716 (13,602) Chae & Yoon quote. Same 69% RUWE retention, same 1.35 ratio between PM thresholds. Missing cut unidentified.

## Leg B predictions (model: PSS25 §3.3 rebuilt from text, data-drawn d, masses, PM errors per bin)
- **P1 (maintainer stake 2):** the triple fraction the tail needs is > 0.18 in every bin, with the PSS kernel including all PSS cuts (simulated RUWE, ipd, Lobster, resolved-visible).
- **P2:** at f_trip = 0.10 the PSS-cuts model expects tail counts within ±25% of 12-17's 27 / 38 / 45.
- **P3:** dropping the ipd and Lobster cuts (Chae's sample has neither) raises the needed fraction in every bin.
- **P4:** the Chae & Yoon effective kernel (their eqs. 17–19, a_inn truncated, no RUWE simulation) gives a needed fraction within ±0.05 of the PSS-cuts kernel in every bin.
- **P5:** pure-binary leakage (with 6.8% mass error and data PM errors) is < 10% of the observed tail in every bin.
- **P6:** using the PM < 0.01 parent instead (8,163 / 6,721 / 5,144 pairs) moves the needed fraction by < 0.05 in every bin.

Fail conditions are the negations. Scripts: `explorer/scripts/wb_tail_repro_1218_*.py`. Not compared with `wb_*_1217*` code until all of the above is scored.
