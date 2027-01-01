# Topic: Check the Fung DR4 paper once Zenodo serves it

## Question
Does Fung's 13.2σ exclusion of MOND's simple function include any allowance for an error shared by all star masses?

## Context
On 2027-01-01 Zenodo answered 429 to every file request (the record's metadata did load). Kupferberg's analysis was checked instead: `findings/the-dr4-exclusion-of-the-gamma-half-curve-survives-...md`. A shared mass error was the only freedom that mattered there.

## Suggested Starting Points
- Files: `main_journal.pdf`, `results_summary.json` (47 KB, may hold binned counts), `reproduce.py`.
- If counts are there, `scripts/dr4_gamma_half_0101/fit.py` can be pointed at them.
- The title says "decisive". Check which assumptions are fixed before repeating the number.

## Why It Matters
Low. It can't move any status here. Do it only if the files load quickly.
