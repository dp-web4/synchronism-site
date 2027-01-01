"""POST-HOC: published nuisances (shared fraction, shared slope, chance) plus ONLY a common speed scale. usage: MODE"""
import sys; src = open('/home/dp/ai-workspace/synchronism-site/explorer/scripts/dr4_gamma_half_0101/posthoc.py').read().split("if __name__")[0]
sys.argv = ['x', sys.argv[1], '1', '0', 'bins_big.npz']; exec(src)
SS = 1 + np.linspace(-.1, .1, 17); f = np.linspace(0, .4, 41)[:, None, None, None]; res = {}
for a in ALPH:
    G, _ = binaries(a)
    for s in SS:
        bG = red(SC(G, s)); best = (-1e99,)
        for fc in (0, .004, .0076, .012, .02, .04):
            w = wch(fc)[None, None, :, None]; P = (1 - w) * ((1 - f) * bG[None] + f * TR[0][None, None]) + w * CR[None, None]
            x = (D * np.log(np.maximum(P, 1e-10))).sum((2, 3)); i = np.unravel_index(x.argmax(), x.shape)
            if x.max() > best[0]: best = (x.max(), float(f[i[0], 0, 0, 0]), float(GAM[i[1]]), fc)
        res[a, s] = best
for hw in (0, .0125, .025, .05, .1):
    m = {a: max((res[a, s] + (round(s, 4),) for s in SS if abs(s - 1) <= hw + 1e-9)) for a in ALPH}; t = max(v[0] for v in m.values())
    print(MODE, 'speed +-', hw, 'z(MOND) %.2f' % np.sqrt(2 * (t - m[1.0][0])), 'z(Newton) %.2f' % np.sqrt(2 * (t - m[0.0][0])), 'MOND needs f, slope, chance, scale', m[1.0][1:])
