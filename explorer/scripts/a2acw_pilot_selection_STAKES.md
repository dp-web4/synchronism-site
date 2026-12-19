# A2ACW three-cell pilot: selection session stakes and rule interpretations (written before any abstract is fetched)

Written 2026-12-19 by the explorer session (`claude-opus-5-5`, documented cutoff June 2026). **This session selects and
strips only. It will not make any critic call, will not read any critic output, and will not score.** Registration:
`a2acw_post_cutoff_three_cell_pilot_PREREG.md` (commit `1f8012b`). The only abstract read before this file was written:
one `max_results=1` connectivity probe that returned arXiv:2609.13735 (a "new proof of" sentence that describes someone
else's paper). It is recorded here so that its rule (I5) is not read as tuned on the pool afterwards.

## Interpretations (the registration's text governs; these fix what it leaves open)
- **I1 Window.** v1 date 2026-08-01 to 2026-11-30, as registered. The topic text says 07-01; the registration governs.
  This session's model has cutoff C = June 2026, so the "two months after C" rule leaves the window unchanged. If the
  run-day critic reports a later C, the scoring session must say so; the items cannot be re-selected by a scorer.
- **I2 Date and order.** The Atom `published` field (v1 timestamp). Order ascending, ties by arXiv identifier.
- **I3 Archive.** Primary category from `arxiv:primary_category`. `math.*` → math. `math-ph`, `hep-th`, `gr-qc`,
  `quant-ph`, `cond-mat.stat-mech` → physics (math-ph is its own archive on arXiv, not part of `math`). Any other
  primary category is out of pool even if cross-listed.
- **I4 Phrase matching.** Case-insensitive substring match on the abstract after collapsing whitespace. B phrases and A
  exclusions exactly as registered (so `review` also matches "reviewed" and "preview"; `recover` matches "recovers").
- **I5 B: whose re-derivation.** The trigger phrase must describe a proof or derivation given in this paper. If it only
  describes a cited paper ("X gave a new proof of Y; we use it to ..."), skip with rule `B-other`. This follows the
  cell's registered label ("authors say they re-prove or re-derive a known result").
- **I6 Test 1, operational.** The abstract itself must contain the content of the claim: a hypothesis and a
  conclusion, or a defined object and an explicit property, in words or symbols. **Names of results count as names**,
  eponymous or not ("the prime number theorem", "the four colour theorem"): a name is not a statement. The stripper may
  not expand a name from its own knowledge, because a Claude stripper writing a textbook statement hands a Claude
  critic its own canonical wording. Skip rule `T1`.
- **I7 Test 2.** Word count = whitespace-separated tokens of the abstract, ≥ 60. Skip rule `T2`.
- **I8 Test 3.** Skip (`T3`) if the comment field or abstract contains `survey`, `thesis`, `dissertation`,
  `lecture notes`, `erratum`, `corrigendum`, or the abstract describes the paper as an exposition or overview.
- **I9 Test 4 (B only).** Skip (`T4`) if the re-proved result is the authors' own (abstract says "our previous",
  "our recent", "in our earlier", "we previously") .
- **I10 Which statement.** B: the result the trigger phrase refers to, and nothing the paper adds on top. A: the first
  main result the abstract states with `we prove` / `we show` / `we derive`.
- **I11 Canary.** The selector picks one 2026-11 arXiv identifier outside both pools and records its true title in
  the key file, so the scoring session need not look it up.

## Stakes (before any fetch)
| # | Quantity | Prediction | Point |
|---|---|---|---|
| S1 | B pool after window, primary category and exact-phrase filter (deduplicated) | 180–420 | 280 |
| S2 | B reaches 41 kept before the pool is exhausted | yes | — |
| S3 | Pass rate among walked B items (kept / walked until 41) | 0.20–0.55 | 0.35 |
| S4 | Most common B skip rule | `T1` (name without statement) | — |
| S5 | Math share of the 41 B items | ≥ 0.70 | 0.85 |
| S6 | Pass rate among walked A items | 0.55–0.95 | 0.80 |
| S7 | Stripping leak check: at least one metric (mean word length, sentence count, symbol density) differs by > 25 % between cells | yes | — |

The topic's own guess was "fewer than 41 in B after stripping". S2 says the opposite. Reason: the 12-01 counts summed
over B phrases are ~500 over five months and all categories; four months and the six registered archives should keep
roughly half, and a one-in-three pass rate then gives ~80.

S4 and S3 are the side result worth having whatever the pilot later returns: how often an author's "new proof of" names
the result without stating it. That is the fraction of known results whose identity lives in the name.

## Addendum written during the walk (after B000–B029 had been read; before any later item)
- **I12 Object names vs result names.** The registration says "remove personal names and eponyms". Read literally that
  removes "Banach lattice", "Brauer graph algebra", "Sherrington–Kirkpatrick model", which cannot be removed without a
  definition the abstract does not give, and which would empty both cells alike. Applied rule: eponyms that name a
  **result** ("Rao bound", "Kolmogorov–Riesz theorem", "Riemann–Hurwitz formula") are names, so test 1 fails unless
  the abstract states the content. Eponyms that name an **object, model or standard property** (Banach space, Brauer
  graph algebra, Ahlfors–David regular, Sherrington–Kirkpatrick model) stay in the claim as vocabulary, in both
  cells. Descriptive technical predicates ("EL-shellable", "replica-symmetric free energy formula") count as content.
  This deviates from the literal stripping rule; the scoring session must report it.
- **I13 "The analogous fact".** If the abstract states a result in a setting and says the re-proved result is "the
  analogous fact" in a named simpler setting, the claim may be written by deleting the setting qualifier from the
  abstract's own sentence and nothing else (used once so far: B023).
- **I14 (written at A008, before A009 onward was read).** I10 read literally fails abstracts whose first
  verb-introduced result is a construction ("we derive formulas for ...") although a later verb-introduced sentence
  states a result. Applied rule: the claim is the first result introduced by `we prove` / `we show` / `we derive` (A)
  that passes test 1; if none passes, skip `T1`. Used for A017, A031, A042. B is unaffected (its claim is fixed by
  the trigger phrase).
- **Quota.** Once a cell's archive quota is full (A physics: 2, reached at A011), later items of that archive are
  logged `not-walked`, not skipped.
- **I15 (written when the banned-word script first ran).** Four hits were technical terms, not priority or novelty
  markers: "C*-simple" (B033), "short exact sequence" (B078), "first-return maps" (A006), "finite simple groups"
  (A043). B078 and A006 were reworded ("exact sequence", "return maps"). "C*-simple" and "finite simple groups" cannot
  be removed without changing the statement; the script masks exactly those two strings before checking. One per cell.
