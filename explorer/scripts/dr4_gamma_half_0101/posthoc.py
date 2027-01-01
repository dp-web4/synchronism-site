"""POST-HOC variant. usage: posthoc.py MODE NOISE SPEED_HALF_WIDTH TEMPLATES   Ladder F0..F4, lnL at each alpha."""
import sys; sys.path.insert(0, '/home/dp/ai-workspace/synchronism-site/explorer/scripts/dr4_gamma_half_0101')
from common import *
from multiprocessing import Pool
MODE = sys.argv[1]; NOISE = float(sys.argv[2]) if len(sys.argv) > 2 else 1.
HW = float(sys.argv[3]); ee, re, ve, sig, T = load(TMP + sys.argv[4], noise=NOISE)
TRI = triples(re, ve, sig); rc = np.sqrt(re[:-1] * re[1:]); nr = len(rc)
CH = np.repeat((.5 * (ve[1:] + ve[:-1]))[None], nr, 0); CH = CH / CH.sum(1, keepdims=True)
WG = np.array([powerlaw_weights(ee, g) for g in GAM])
ALPH = np.array([-.3, -.15, 0, .1, .15, .2, .3, 1.0]); S = np.array([1.])
def binaries(a):
    """(13 slopes, rows, V) and (11 ecc bins, rows, V) at alpha a"""
    G = np.array([[warp_row(w @ T['newton'][:, r], w @ T['mond_simple'][:, r], ve, a) for r in range(nr)] for w in WG])
    E = np.array([[warp_row(T['newton'][i, r], T['mond_simple'][i, r], ve, a) for r in range(nr)] for i in range(len(ee) - 1)])
    return G, E
S = np.array([1.]) if HW == 0 else 1 + np.linspace(-HW, HW, 2 * round(HW / .0125) + 1)
rf = rowfrac(re); real = 'real' in MODE
if real:
    EDG = np.concatenate([np.linspace(0, 2.8, 36), [5.]]); ROWS = [[0, 1], [5, 6]]; rpiv = [1., 17.3]
else: EDG = ve; ROWS = [[r] for r in range(nr)]; rpiv = rc
def red(A):                                 # (..., rows, V) -> (..., fit rows, fit cells)
    A = np.asarray(A); sh = A.shape[:-2]; A = A.reshape(-1, nr, len(ve) - 1); o = []
    for a in A: o.append([rebin(sum(rf[r] * a[r] for r in rr) / sum(rf[r] for r in rr), ve, EDG) for rr in ROWS])
    return np.array(o).reshape(sh + (len(ROWS), len(EDG) - 1))
TR = red(TRI); CR = red(CH)
wch = lambda f: np.clip(f * (np.array(rpiv) / 10) ** 1.5, 0, .45)
def world(a, f, g, fc, N):
    G, _ = binaries(a); j = np.interp(g, GAM, np.arange(13)); i = int(j); t = j - i
    b = red((1 - t) * G[i] + t * G[min(i + 1, 12)]); w = wch(fc)[:, None]
    return N[:, None] * ((1 - w) * ((1 - f) * b + f * TR[0]) + w * CR)
if real:
    F = json.load(open('fig1_counts.json')); D = np.array([F[k]['counts'] + [F[k]['N'] - F[k]['N_in']] for k in ('control', 'wide')]); N = D.sum(1)
else:
    N = np.array([0., 0, 0, 0, 0, 0, 0]); N[:2] = 6157 * rf[:2] / rf[:2].sum(); N[2:5] = 3658 * rf[2:5] / rf[2:5].sum(); N[5:] = 661 * rf[5:] / rf[5:].sum()
if MODE in ('ideal', 'mondideal', 'mondreal'): D = world(.1375 if MODE == 'ideal' else 1., .1207, 1.714, .0076, N)
SC = lambda A, s: np.array([[rescale(x, ve, s) for x in y] for y in A])
def one(a):
    G, E = binaries(a); R = range(len(ROWS)); out = {}
    def L(P): return (D[None] * np.log(np.maximum(P, 1e-10))).sum(2)
    bG = red(G); f = np.linspace(0, .5, 51)[:, None, None, None]; best0 = best2 = -1e99
    for fc in (0, .004, .0076, .012, .02, .04, .08):
        w = wch(fc)[None, None, :, None]; P = (1 - w) * ((1 - f) * bG[None] + f * TR[0][None, None]) + w * CR[None, None]
        l = (D * np.log(np.maximum(P, 1e-10))).sum(3)           # f, gamma, row
        x = l.sum(2); i = np.unravel_index(x.argmax(), x.shape)
        if x.max() > best0: best0 = x.max(); out['F0'] = (x.max(), dict(f=float(f[i[0], 0, 0, 0]), g=float(GAM[i[1]]), fc=fc))
        y = l.max(1).sum(1); k = y.argmax()
        if y.max() > best2: best2 = y.max(); out['F2'] = (y.max(), dict(f=float(f[k, 0, 0, 0]), g=GAM[l[k].argmax(0)].tolist()))
    comp = np.stack([*TR, CR], -1)                             # rows, cells, 4
    def perrow(bs): # bs (B, rows, cells, Kb)
        ls = []; ws = []; gp = 0
        for r in R:
            X = np.concatenate([bs[:, r], np.repeat(comp[r][None], len(bs), 0)], -1); l, w, g = em(D[r], X); ls.append(l); ws.append(w); gp = gp + g
        return np.array(ls), ws, gp
    l, w, gp = perrow(bG[..., None]); t = l.sum(0); i = t.argmax()
    out['F1'] = (t[i], dict(g=float(GAM[i]), f=[round(1 - float(w[r][i, 0]), 3) for r in R], gap=round(float(gp[i]),3)))
    b3 = b4 = -1e99
    for s in S:
        l, w, gp = perrow(red(SC(G, s))[..., None]); t = l.max(1).sum(); ii = l.argmax(1)
        if t > b3: b3 = t; out['F3'] = (t, dict(s=float(s), g=GAM[ii].tolist(), f=[round(1 - float(w[r][ii[r], 0]), 3) for r in R], gap=round(float(gp[ii].max()),3)))
        l, w, gp = perrow(np.moveaxis(red(SC(E, s)), 0, -1)[None]); t = l.sum()
        if t > b4: b4 = t; out['F4'] = (t, dict(s=float(s), f=[round(float(w[r][0, 11:].sum()), 3) for r in R], e=[(w[r][0, :11] / w[r][0, :11].sum()).round(3).tolist() for r in R], gap=round(float(gp[0]),3)))
    return a, out
if __name__ == '__main__':
    import time; t0 = time.time()
    with Pool(1) as p: res = dict(p.map(one, ALPH, chunksize=1))
    print('speed half-width', HW, sys.argv[4], 'mode', MODE, 'noise', NOISE, 'pairs', round(float(D.sum())))
    for k in ('F0', 'F1', 'F2', 'F3', 'F4'):
        l = np.array([res[a][k][0] for a in ALPH]); i = l.argmax(); z = lambda a: np.sqrt(max(0, 2 * (l[i] - l[list(ALPH).index(a)])))
        print(f'{k}: best alpha {ALPH[i]:+.2f}  z(MOND) {z(1.0):5.2f}  z(Newton) {z(0.0):5.2f}  signed 2dlnL N-M {2*(l[2]-l[-1]):.1f}')
        for a in (0.0, 1.0): print('    alpha', a, res[a][k][1])
    print('seconds', round(time.time() - t0, 1))
