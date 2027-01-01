"""Shared pieces: templates, companion shapes, mixture fits. Uses Kupferberg's convolution and warping functions."""
import sys, types, json, os
os.environ.setdefault('OMP_NUM_THREADS', '1')
sys.modules['pandas'] = types.ModuleType('pandas'); sys.modules['pandas'].DataFrame = object
SRC = '/tmp/dr4chk_0101/kuprepo/src'; TMP = '/tmp/dr4chk_0101/'
sys.path.insert(0, SRC)
import numpy as np
from wb_gravity.estimators import _convolve_rows, _quantile_warp_pdf
from wb_gravity.triples import simulate_triple_population

GAM = np.round(np.arange(0, 2.41, .2), 2)
def load(path=TMP + 'bins_big.npz', noise=1.0):
    d = np.load(path); ee, re, ve = d['eedge'], d['redge'], d['vedge']
    rc = np.sqrt(re[:-1] * re[1:])
    sig = noise * np.clip(0.008 * np.sqrt(rc), .005, .05)        # cut is 0.06; speed error grows as sqrt(r)
    T = {m: np.array([_convolve_rows(d[m][i], ve, sig) for i in range(len(ee) - 1)]) for m in ('newton', 'mond_simple')}
    return ee, re, ve, sig, T
def powerlaw_weights(ee, g):
    c = (ee / .98) ** (g + 1); return np.diff(c)
def triples(re, ve, sig, n=250000):
    if os.path.exists(TMP + 'tri.npy'): return [_convolve_rows(x, ve, sig) for x in np.load(TMP + 'tri.npy')]
    a = simulate_triple_population(n, re, ve, np.random.default_rng(1), t_obs_months=66., dr4_nss_veto=True)[0]
    b = simulate_triple_population(n, re, ve, np.random.default_rng(2), t_obs_months=34., dr4_nss_veto=False)[0]
    c = simulate_triple_population(n, re, ve, np.random.default_rng(3), t_obs_months=66., ruwe_max=1e9)[0]
    np.save(TMP + 'tri.npy', np.array([a, b, c]))
    return [_convolve_rows(x, ve, sig) for x in (a, b, c)]
def rowfrac(re): p = re ** -.6; return p[:-1] - p[1:]
def rescale(p, ve, s):                      # speeds multiplied by s
    c = np.concatenate([[0], np.cumsum(p)]); q = np.diff(np.interp(ve / s, ve, c, right=c[-1])); return q / q.sum()
def rebin(p, ve, edges):
    c = np.concatenate([[0], np.cumsum(p)]); return np.diff(np.interp(edges, ve, c))
def em(n, T, it=6000, tol=.02):
    """Batched mixture ML, n (C,), T (B,C,K). Returns lnL, weights, gap, where gap bounds how far lnL is below its maximum.
    Stops when every batch member is either within tol of its maximum or provably below the best member."""
    k = n > 0; n = n[k]; T = np.maximum(T[:, k], 1e-10); B, C, K = T.shape; N = n.sum(); Tt = T.transpose(0, 2, 1)
    w = np.full((B, K, 1), 1 / K); nn = n[None, :, None]
    def step(w): return w * (Tt @ (nn / (T @ w))) / N
    def L(w): return (nn * np.log(T @ w)).sum((1, 2))
    for j in range(it // 3):
        w1 = step(w); w2 = step(w1); r = w1 - w; v = w2 - w1 - r
        a = np.clip(-np.sqrt((r * r).sum((1, 2)) / np.maximum((v * v).sum((1, 2)), 1e-300)), -200, -1)[:, None, None]
        wa = np.maximum(w - 2 * a * r + a * a * v, 1e-14); wa /= wa.sum(1, keepdims=True); wa = step(wa)
        l2 = L(w2); la = L(wa); w = np.where((la >= l2)[:, None, None], wa, w2)
        if j % 10 == 9:
            l = np.maximum(la, l2); gap = (Tt @ (nn / (T @ w))).max((1, 2)) - N
            if not ((gap > tol) & (l + gap > l.max())).any(): break
    gap = (Tt @ (nn / (T @ w))).max((1, 2)) - N
    return L(w), w[..., 0], gap
def warp_row(pn, pm, ve, a): return _quantile_warp_pdf(pn, pm, ve, a)
