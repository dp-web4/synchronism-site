"""Are outer Cepheids brighter than inner ones? PREREG-are-outer-cepheids-brighter-than-inner-ones-20261231.md
usage: inner_outer.py control|real FACTOR(s)"""
import sys, os, io, contextlib
import numpy as np
_a = sys.argv; sys.argv = [_a[0], "none"]
with contextlib.redirect_stdout(io.StringIO()): import dmswitch as M
rng = np.random.default_rng(int(1000 * float(_a[2])) + 7 + (int(_a[4]) * 1000003 if len(_a) > 4 else 0))
Z0, SZ, SL = -0.217, 0.046, 11.25
FINE = os.environ.get('FINE') == '1'
DG = np.linspace(-.4, .4, 161 if FINE else 65); BG = np.linspace(-.2, .2, 29 if FINE else 11)      # delta grid; slope offset about -3.3
rows = {h: [] for h in M.T}
for l in open(M.D0 + "/R22_orig19_NIR.out"):
    s = l.split()
    if s and s[0] in rows: rows[s[0]].append([float(s[4]), float(s[5]), float(s[7]), float(s[8]), float(s[9])])
G = {}
for h in M.T:
    a = np.array(rows[h]); r = M.ceph[h][:, 0]; o = np.argsort(r)
    P, vi, H, sg, met = a[o].T
    G[h] = dict(r=r[o], x=np.log10(P) - 1, y=H - .386 * vi, s=sg, z=met, P=P)
def cutprior(h, F, r, wide=0.0):                                       # prior on how many Cepheids lie inside the switch radius
    R, dR, c, dc, m, dm = M.T[h][:6]; n = 4000
    a, b = np.random.default_rng(5).normal(size=(2, n)); Rv, cc, Mv = 10**(R+dR*a), 10**(c+dc*b), 10**(m+dm*a)
    rs = Rv / cc; q = Mv / (4*np.pi*rs**3*(np.log1p(cc)-cc/(1+cc))) / (M.SUN / F)
    if wide: q = q * 10 ** (wide * np.random.default_rng(6).normal(size=n))
    lo, hi = np.full(n, 1e-6), np.full(n, 1e3)                         # solve x(1+x)^2 = q
    for _ in range(50):
        mid = np.sqrt(lo*hi); up = mid*(1+mid)**2 < q; lo = np.where(up, mid, lo); hi = np.where(up, hi, mid)
    rc = lo * rs / np.sqrt(1.5)
    return np.bincount(np.searchsorted(r, rc), minlength=len(r) + 1) / n     # index k: Cepheids k.. are unscreened
def fit(D, hosts, F, zs=SZ, wide=0.0, scale=True):
    """returns log-likelihood on the delta grid, slope and Z marginalised (Z analytically within a common grid)"""
    ZG = Z0 + zs * np.linspace(-3, 3, 25 if FINE else 7); L = np.zeros((len(DG), len(BG), len(ZG)))
    for h in hosts:
        d = D[h]; n = len(d["r"])
        if n < 5: continue
        w = d["s"] ** -2.; W = w.sum(); c = lambda v: v - (w * v).sum() / W
        y = c(d["y"] + 3.3 * d["x"] - Z0 * d["z"]); x = c(d["x"]); z = c(d["z"])
        f = 1.0
        if scale:                                                     # chi2/dof = 1 without the effect
            X = np.column_stack([x, z]) if n > 8 else x[:, None]
            be = np.linalg.lstsq(X * np.sqrt(w)[:, None], y * np.sqrt(w), rcond=None)[0]
            f = max(((y - X @ be) ** 2 * w).sum() / (n - 1 - X.shape[1]), .05)
        pk = d["pk"] if "pk" in d else cutprior(h, F, d["r"], wide)
        cum = lambda v: np.append(np.cumsum((w * v)[::-1])[::-1], 0)     # sum over Cepheids k..
        Wu = np.append(np.cumsum(w[::-1])[::-1], 0); uu = Wu - Wu ** 2 / W; uy, ux, uz = cum(y), cum(x), cum(z)
        k = np.where(pk > 0)[0]
        dB = BG[:, None]; dZ = (ZG - Z0)[None, :]
        base = (w*y*y).sum() - 2*dB*(w*x*y).sum() - 2*dZ*(w*y*z).sum() + dB**2*(w*x*x).sum() + dZ**2*(w*z*z).sum() + 2*dB*dZ*(w*x*z).sum()
        lin = uy[k][:, None, None] - dB[None] * ux[k][:, None, None] - dZ[None] * uz[k][:, None, None]     # k,b,z
        e = -.5 / f * (2 * DG[:, None, None, None] * lin[None] + DG[:, None, None, None] ** 2 * uu[k][None, :, None, None])
        m = e.max(1, keepdims=True); L += np.log((np.exp(e - m) * pk[k][None, :, None, None]).sum(1)) + m[:, 0] - .5 / f * base[None]
    L += -.5 * ((ZG - Z0) / zs) ** 2
    p = np.exp(L - L.max()).sum((1, 2)); return p / p.sum()
def summ(p):
    c = np.cumsum(p); q = lambda t: np.interp(t, c, DG); mean = (p * DG).sum()
    pos = np.where(DG >= 0, p, 0); ul = np.interp(.95, np.cumsum(pos) / pos.sum(), DG)
    z = np.sign(DG[p.argmax()]) * np.sqrt(max(0, 2 * np.log(p.max() / np.interp(0, DG, p))))
    return mean, q(.16), q(.84), z, ul, 10 ** (ul / SL) - 1
def show(lab, p):
    m, a, b, z, ul, e = summ(p); print(f"  {lab}: delta {m:+.3f} [{a:+.3f},{b:+.3f}] mag, {z:+.1f} sigma; 95% limit delta<{ul:.3f}, dG/G<{e:.4f}", flush=True)
ALL = list(M.T); HO = M.HOSTS; F = float(_a[2])
if __name__ == "__main__" and _a[1] == "control":
    N = int(_a[3]) if len(_a) > 3 else 200
    pk = {h: cutprior(h, F, G[h]["r"]) for h in ALL}
    for inj in (.144, 0.):
        R = []
        for _ in range(N):
            D = {}
            for h in ALL:
                d = dict(G[h]); n = len(d["r"]); k = rng.choice(n + 1, p=pk[h]); U = np.arange(n) >= k
                d["y"] = -3.3 * d["x"] + rng.normal(Z0, 0) * d["z"] - inj * U + rng.normal(size=n) * d["s"]; d["pk"] = pk[h]; D[h] = d
            R.append(summ(fit(D, ALL, F)))
        R = np.array(R)
        if len(_a) > 4: np.save(f'/tmp/dj1231/ctl_{F}_{inj}_{_a[4]}.npy', R); continue
        print(f"control switch /{F}, injected {inj}: mean recovered {R[:,0].mean():+.3f}, scatter {R[:,0].std():.3f}, >=3 sigma in {(R[:,3]>=3).mean():.0%}, median dG/G limit {np.median(R[:,5]):.4f}")
if __name__ == "__main__" and _a[1] == "real":
    print(f"REAL switch 1e7/{F}"); show("all 20 galaxies", fit(G, ALL, F)); show("19 hosts", fit(G, HO, F)); show("N4258 alone", fit(G, ["N4258"], F))
    show("without M101", fit(G, [h for h in ALL if h != "M101"], F)); show("metallicity nearly free (0.5)", fit(G, ALL, F, zs=.5))
    show("wider halo prior (+0.37 dex)", fit(G, ALL, F, wide=.37))
    cut = {h: {k: v[G[h]["P"] > 15] for k, v in G[h].items()} for h in ALL}; show("P > 15 d", fit(cut, ALL, F))
