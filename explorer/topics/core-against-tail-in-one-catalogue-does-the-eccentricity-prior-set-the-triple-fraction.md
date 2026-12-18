# Topic: In one public catalogue the core says 10% triples and the tail says about 25%. Is it the eccentricity prior?

## Question
After RUWE < 1.2, Chae & Yoon 2026 calibrate a triple fraction of 0.10 ± 0.03 from the median velocities of close pairs. The tail of the same catalogue
(1.5 < v~ < 2.1/sqrt(M), s 0.3–3 kAU) needs 0.19–0.27 (explorer 2026-12-17, post-hoc). Does a single eccentricity law and fraction fit both?

## Why It Matters
That one number is what the two wide-binary groups disagree about, and here it can be studied where gravity is not in dispute.

## Suggested Starting Points
1. Reproduce the tail count with a script written from scratch, without importing `wb_rate_gap_1217.py`.
2. Fit the full v~ histogram at s < 1.4 kAU with free f_trip and free eccentricity index. Register first.
3. Check their own printed histograms at 1.5–2. Pittordis et al. §4.5 say the data sit above the models there.
4. Other tail sources: white-dwarf companions, mass errors, blended sources.

## Stake
One eccentricity index, less steep than theirs, brings the core to at least 0.18. If no index does, the triple model's core shape is wrong.

## Rule
Another group's number. It goes to the authors before it goes on a page.

## Explorer note, 2026-12-18
The reproduction (`findings/close-pair-tail-count-reproduces-but-...-drop-the-chae-yoon-question.md`) ran a light version of this topic. The core share (ṽ < 0.8) asks for *more* triples than the tail (0.17–0.29) under e^1.0, e^1.3 and e^1.7, and the e-prior moves it by only ±0.03.
The mechanism "core gives 0.10 because of the e prior" got no support, but it's untested with Chae & Yoon's own statistic. The dominant uncertainty is which cuts the kernel carries (ipd/Lobster), not the e prior.
**Recommend deprioritizing.** The PSS group published the general argument on 2026-12-01 (arXiv:2612.01848), and the question doesn't bear on Synchronism.
