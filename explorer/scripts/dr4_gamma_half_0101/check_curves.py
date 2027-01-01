"""Control: do my templates reproduce the published 'Pure Newton' and 'Pure Simple QUMOND' lines of Figure 1?"""
import sys; sys.path.insert(0, '/home/dp/ai-workspace/synchronism-site/explorer/scripts/dr4_gamma_half_0101')
from common import *
ee, re, ve, sig, T = load(); F = json.load(open('fig1_counts.json')); rf = rowfrac(re); w = powerlaw_weights(ee, 1.714)
for pan, rr in (('control', (0, 1)), ('wide', (5, 6))):
    for m, j in (('newton', 1), ('mond_simple', 2)):
        mine = sum(rf[r] * (w @ T[m][:, r]) for r in rr) / sum(rf[r] for r in rr) / .05
        c = F[pan]['curves'][j]; x = np.array(c['x']); y = np.array(c['y']); vc = .5 * (ve[1:] + ve[:-1]); me = np.interp(x, vc, mine)
        mu = lambda p: (x * p).sum() / p.sum()
        print(f'{pan:8s}{m:12s} max |diff| {np.abs(me-y).max():.3f} of peak {y.max():.3f}; mean speed published {mu(y):.4f} mine {mu(me):.4f}')
