"""Post-hoc (NOT registered): do the 4 S1-failing cells ('out', ell = 0.1 pc) survive the 12-01 part-C gas-edge LLR rate?
Usage: python3 -I lmc_cepheid_g_leg_followup.py"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import llr_self_term_in_and_out as L  # noqa: E402
import rg_smoothing_length_window as W  # noqa: E402

laws = L.law_grid()
ell = 0.1
for rss in (0.0835, 0.052, W.RHO_GAS):
    bbn = {n for n, Cf, *_ in laws if (0.99 - Cf(rss)) / 0.025 > 3}
    for ra in (0.01, 0.03):
        lmc = {n for n, Cf, *_ in laws
               if Cf(rss) / Cf(ra) > 0.927 + 3 * 0.051 or Cf(rss) / Cf(ra) < 0.927 - 3 * 0.037}
        cells = []
        for d_edge in (0.0, 0.05, 0.1, 0.2):
            att = np.exp(-d_edge ** 2 / (2 * ell ** 2))
            num = 0.3 * W.RHO_GAS * 10 * W.KMS / (np.sqrt(2 * np.pi) * ell) * att
            llr = set(L.excluded(laws, rss, num / rss, 1e-12))
            only = lmc - bbn - llr
            cells.append(f"edge {d_edge:g}: LLR {len(llr)}, LMC-only {len(only)}" + (f" {sorted(only)}" if only else ""))
        print(f"rho_SS {rss:.4f}, rho_LMC {ra}: BBN {len(bbn)}, LMC {len(lmc)} | " + " | ".join(cells))
