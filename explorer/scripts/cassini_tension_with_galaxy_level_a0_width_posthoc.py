"""POST-HOC (explorer 2026-11-30): rescore every fixed-mu_d Cassini cell with the galaxy-block-bootstrap a0 width.
Inputs: bootstrap files (BOOT lines: cell la0 sint) for cells lim / g3 / d3; formal sigma(log a0) from the full fits
(lim 0.01226, g3 0.01283, d3 0.01183). Inflation f = sd_boot / sd_formal. sigma_PPD,gal = f * sigma_PPD (cell's printed width).
Tension = (Q2 - 1.6)/hypot(1.8, sigma_PPD,gal), Park DE440. Also the 11-28 delta rows for comparison.
Usage: python3 this.py boot_lim.txt boot_g3.txt boot_d3.txt
"""
import re
import sys
import numpy as np

FORMAL = {'lim': 0.01226, 'g3': 0.01283, 'd3': 0.01183}
f = {}
for path in sys.argv[1:4]:
    rows = [l.split() for l in open(path) if l.startswith('BOOT')]
    cell = rows[0][1]
    la = np.array([float(r[2]) for r in rows])
    lo, hi = np.percentile(la, [16, 84])
    f[cell] = la.std(ddof=1) / FORMAL[cell]
    print(f"{cell}: N_boot {len(la)} sd(log a0) {la.std(ddof=1):.4f} (16-84 half-width {(hi-lo)/2:.4f}) "
          f"formal {FORMAL[cell]:.4f} -> inflation f = {f[cell]:.2f}")

pat = re.compile(r"(gamma\s+([\d.]+)|tanh-limit) mu_d\s+([\d.]+).*? d\s+([+-][\d.]+) \| Q2\s+([\d.]+)±([\d.]+).*?Park\s+([\d.-]+)σ")
files = ['cassini_force_pass_fixed_mu_d_output.txt', 'cassini_force_pass_fixed_mu_d_largegamma_posthoc_output.txt',
         'cassini_force_pass_tanh_limit_fixed_mu_d_posthoc_output.txt']
print("\ncell | d(-2lnL) | Q2 | sigma_PPD formal -> gal | Park formal -> gal-level")
seen = set()
for fn in files:
    for line in open(fn):
        m = pat.search(line)
        if not m:
            continue
        lab = 'limit' if m.group(1) == 'tanh-limit' else f"gamma {float(m.group(2)):g}"
        key = (lab, m.group(3))
        if key in seen:
            continue
        seen.add(key)
        q, s, d, t0 = float(m.group(5)), float(m.group(6)), float(m.group(4)), float(m.group(7))
        fi = f['lim'] if lab == 'limit' else f['g3']
        tg = (q - 1.6) / np.hypot(1.8, fi * s)
        print(f"{lab:9s} mu_d {float(m.group(3)):5.3f} | {d:+8.1f} | {q:5.2f} | {s:.2f} -> {fi*s:.2f} | {t0:5.2f} -> {tg:5.2f}σ"
              f"{'  PASS' if tg <= 2 else ''}")

print("\n11-28 delta rows (free mu_d), rescored with f(d3):")
for dl, q, s in ((2.0, 12.59, 0.78), (2.5, 7.20, 0.61), (3.0, 4.07, 0.44), (1.0, 26.25, 0.48), (1.5, 19.71, 0.66)):
    print(f"delta {dl}: Q2 {q} ± {s} -> ± {f['d3']*s:.2f}: {(q-1.6)/np.hypot(1.8, s):.2f} -> {(q-1.6)/np.hypot(1.8, f['d3']*s):.2f}σ")
