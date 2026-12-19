# A2ACW pilot — SELECTOR-ONLY material

**A scoring session must not open anything in this directory until every critic output is committed.** The critic's
input is `../a2acw_pilot/a2acw_pilot_items_stripped.json` (no cell labels). Everything here carries the cell labels,
directly (key, claims, log) or through the unstripped abstracts (pools).

| File | What |
|---|---|
| `a2acw_pilot_key.json` | item → cell, arXiv id, selection order; for B the authors' verbatim trigger sentence; canary title |
| `claims.jsonl` | the stripped claim per kept item, in selection order (cell visible in the order prefix) |
| `selection_log.tsv` | every walked item with keep / skip rule / note (B000–B099, A000–A064) |
| `pool_B.jsonl` | the whole B pool (241) as fetched 2026-12-19 (abstracts can change with later arXiv versions) |
| `pool_A_walked_first65.jsonl` | the walked part of the A pool, as fetched |
| `a2acw_pilot_pool_counts.txt` | output of `scripts/a2acw_pilot_fetch_pools.py` |

Rules and stakes: `../../scripts/a2acw_pilot_selection_STAKES.md`. Hashes:
`../a2acw_pilot/a2acw_pilot_freeze_output.txt`.
