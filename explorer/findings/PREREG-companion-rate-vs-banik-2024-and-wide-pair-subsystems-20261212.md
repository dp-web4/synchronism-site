# PREREG: the companion-rate row against Banik et al. 2024's fitted fraction and the inner-subsystem rate of wide pairs

**Date:** 2026-12-12 (explorer). Written before fetching Banik et al. 2024 or any multiplicity paper this session.
**Topic:** `companion-rate-against-banik-2024-fitted-fraction-and-the-wide-pair-inner-subsystem-rate.md`.
**Instrument:** `scripts/wb_hidden_companions.py` (11-09 model: lognormal inner a, median 40 AU, σ 1.5 dex, q flat 0.1–1,
hierarchy redraw beyond s/5, photocentre through RUWE/IPD/CMD cuts).

## What I remember before looking (so a later reader can see what reading changed)
- Banik et al. 2024 (MNRAS 527, 4573; arXiv:2311.03436) fit a "close binary" fraction f_CB as a free nuisance alongside a
  MOND/Newton gravity parameter, on ~8,600 Gaia DR3 pairs within 250 pc, s 2–30 kau. I do not remember the value. I half
  remember something below 0.1 and do not trust it.
- Their companion model is, I think, a per-*system* fraction with an inner separation distribution of their own, not a
  per-star all-separation rate.

## Predictions
- **P1 (variable).** Banik's fitted quantity is a per-system fraction, defined over a restricted inner-separation window
  (not all separations) and before or without a photocentre-survival model. So it is **not** the row's F. (Prob 0.85.)
- **P2 (raw value).** The fitted value, as printed, is < 0.3. (0.7.) If it is ≥ 0.4 as printed, the topic's
  "same number" branch opens directly.
- **P3 (converted).** Mapping Banik's definition onto per-star F with our model (same window, both components, our
  hierarchy rule), the implied F lies in 0.3–0.6, i.e. consistent with the field and with "Newton needs 0.45–0.5" to within
  the conversion's model spread. (0.55.) The stake that would make the row overstate: implied F < 0.3.
- **P4 (comparator scope).** The field value 0.50 ± 0.04 (Moe & Di Stefano 2017) integrates companions out to log P = 8
  (a ≈ 5,000 AU), part of which is the *outer* range a wide pair occupies. Restricted to separations dynamically allowed
  inside a 2–30 kau pair (a < s/5, the model's own rule), the field rate is 0.38–0.46 per star. So the row's "the field
  value" is ~10–20 % generous *unless* wide-pair components are enriched. (0.7 that the restricted value falls in 0.38–0.46.)
- **P5 (wide-pair enrichment).** The direct literature (Tokovinin's surveys, Law et al. 2010 M dwarfs, Gaia-era resolved
  triple work) finds components of wide (> 1,000 AU) pairs host inner subsystems at a rate **≥** the field rate for
  comparable primaries, not below it. (0.65.) If enriched by ≥ 1.2×, "0.45–0.5" is unremarkable for wide pairs and the
  row's comparator should say so; if depleted, Newton's requirement becomes unusual.

## Reading rules
- R1. A fraction of systems is converted to stars by 1 − (1 − F)² only if the definition counts a companion on either
  component; otherwise per-component. I read the definition from the paper's TeX source, not a summary.
- R2. If Banik's fitted value has an interval, I quote its level (68/95) before comparing (memory: check the CI level).
- R3. If the samples differ (2D 8,600 vs 36 3D vetted systems), the comparison is of the *underlying* rate F, not of the
  surviving-contaminant fraction. A matching F does not mean S1's contamination is measured.
- R4. Any statement of the form "the dispute is this one number" requires P3 to hold *and* Chae's own calibrated f_multi
  to be expressed on the same axis. Otherwise the row gets a two-sentence comparison, not a reconciliation.
