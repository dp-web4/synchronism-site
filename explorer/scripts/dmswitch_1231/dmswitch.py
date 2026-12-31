"""Can the dark-matter-density switch of Desmond, Jain & Sakstein (1907.03778) sit below the Sun and still lower H0?
PREREG: findings/PREREG-can-the-dark-matter-density-switch-sit-below-the-sun-20261231.md. Runs in well under a minute."""
import json, os, sys
SEC = sys.argv[1] if len(sys.argv) > 1 else "main"      # main | n4258 | halo | moon | width
import numpy as np
D0 = os.path.dirname(os.path.abspath(__file__))
rng = np.random.default_rng(1231)
# paper table 3: logR dlogR logc dlogc logM dlogM ; paper table 2: D ; R16 table 5: sig(mB) , sig(mu_ceph)
T = """N4258 2.75 .13 .93 .20 13.01 .39 7.54 0 0
M101 2.61 .14 .99 .22 12.59 .43 6.71 .117 .045
N1015 2.54 .13 1.01 .23 12.39 .38 31.58 .123 .081
N1309 2.51 .13 1.03 .23 12.31 .39 31.96 .116 .055
N1365 3.02 .15 .83 .16 13.83 .44 18.26 .125 .057
N1448 2.76 .14 .93 .20 13.04 .43 18.29 .116 .045
N2442 2.75 .14 .93 .19 13.00 .42 20.05 .142 .053
N3021 2.59 .13 1.00 .23 12.55 .39 31.59 .117 .090
N3370 2.59 .13 1.00 .22 12.52 .39 25.97 .115 .049
N3447 2.25 .13 1.10 .28 11.52 .38 24.08 .124 .043
N3972 2.51 .11 1.01 .23 12.30 .34 20.77 .116 .070
N3982 2.59 .12 .99 .23 12.53 .35 22.25 .115 .069
N4038 2.72 .15 .97 .19 12.93 .44 18.11 .114 .112
N4424 2.34 .13 1.07 .26 11.79 .38 16.44 .109 .292
N4536 3.00 .16 .86 .17 13.77 .48 15.18 .124 .053
N4639 2.61 .12 1.00 .22 12.60 .37 20.25 .115 .071
N5584 2.56 .12 1.00 .24 12.43 .37 22.76 .115 .046
N5917 2.30 .13 1.08 .29 11.66 .38 28.35 .115 .102
N7250 2.38 .12 1.06 .26 11.91 .35 19.94 .115 .078
U9391 2.29 .12 1.09 .28 11.62 .37 38.35 .114 .063"""
T = {l.split()[0]: [float(x) for x in l.split()[1:]] for l in T.split("\n")}
CEN = json.load(open(D0 + "/centres.json"))
B = np.array([[4.45, 3.79], [4.34, 3.58], [4.18, 3.46], [4.0, 3.48], [3.81, 3.58], [3.67, 3.92], [3.58, 3.95]]).ravel()
A, H, HCMB, SUN, LIM = 1.3, 74.03, 67.4, 1.0e7, 1.2e-5
ceph = {h: [] for h in T}
for l in open(D0 + "/R22_orig19_NIR.out"):
    s = l.split()
    if s and s[0] in ceph:
        ra, de = float(s[1]), float(s[2]); r0, d0 = CEN[s[0]][:2]
        dx = (ra - r0) * np.cos(np.radians(d0)); dy = de - d0
        ceph[s[0]].append((np.radians(np.hypot(dx, dy)) * T[s[0]][6] * 1e3, float(s[8])))   # kpc, sigma H
ceph = {h: np.array(v) for h, v in ceph.items()}
HOSTS = [h for h in T if h != "N4258"]
NMC = 1500

def densities(h, mode="main", n=NMC):
    R, dR, c, dc, M, dM = T[h][:6]
    a = rng.normal(size=(n, 1)); b = rng.normal(size=(n, 1))
    if mode == "anti": b = -0.7 * a + np.sqrt(1 - .49) * b
    if mode == "noscatter": a = a * 0; b = b * 0
    Rv, cc, Mv = 10 ** (R + dR * a), 10 ** (c + dc * b), 10 ** (M + dM * a)
    rs = Rv / cc; rhos = Mv / (4 * np.pi * rs ** 3 * (np.log1p(cc) - cc / (1 + cc)))
    x = np.sqrt(1.5) * np.maximum(ceph[h][:, 0], .05) / rs
    return rhos / (x * (1 + x) ** 2)
def switch(rho, r0, q):                       # unscreened degree 0..1
    if np.isinf(q): return (rho < r0) * 1.0
    return 1 / (1 + np.exp(np.clip(q * np.log(rho / r0), -500, 500)))
BB = {h: rng.choice(B, size=(NMC, len(ceph[h]))) for h in T}
def Kh(h, rho, r0, q, e):
    k = (1 + e * switch(rho, r0, q)) ** ((A + 2 * BB[h]) / 4); w = ceph[h][:, 1] ** -2
    K = (k * w).sum(1) / w.sum(); return K, np.sqrt(np.maximum((k * k * w).sum(1) / w.sum() - K * K, 0))
def run(rho, r0, q, e, wN=0.0):
    num = den = 0; tot = cnt = 0
    for h in HOSTS:
        K, s = Kh(h, rho[h], r0, q, e); sm, smu = T[h][7:9]
        v = np.log(10) ** 2 * (sm ** 2 / 25 + .002 ** 2) + (np.log(10) / 5 * smu) ** 2 + s ** 2
        num = num + 1 / K / v; den = den + 1 / v
        f = switch(rho[h], r0, q); tot += f.mean(0).sum(); cnt += f.shape[1]
    H0 = H * num / den
    if wN: H0 = H0 * Kh("N4258", rho["N4258"], r0, q, e)[0] ** wN
    return tot / cnt, np.median(H0), np.percentile(H0, [16, 84])
def emax(f): return np.interp(f, [.1, .15, .2, .25, .3, .4, .45, .6, .8, 1], [.070, .054, .049, .0425, .0385, .0345, .032, .0275, .0235, .021])
def rho0_max(q, e, lim=LIM, sun=SUN):         # highest switch density with slope at the Sun below lim
    if np.isinf(q): return sun
    f = np.logspace(-8, 0, 40001); z = f ** q; s = e * q * z / (1 + z) / (1 + z + e * z)
    ok = np.where(s > lim)[0]; return sun * (f[ok[0] - 1] if len(ok) else 1)
def raised(rho, q, wN=0.0, lim=LIM, sun=SUN):
    e = .05
    for _ in range(10):
        r0 = rho0_max(q, e, lim, sun); f = run(rho, r0, q, e)[0]; e = .5 * e + .5 * float(emax(f))
    return (e, r0) + run(rho, r0, q, e, wN)

rho = {h: densities(h) for h in T}
f, h0, pc = run(rho, SUN, np.inf, .03); S0 = H - h0
print(f"Cepheids: {sum(len(ceph[h]) for h in HOSTS)} in 19 hosts, {len(ceph['N4258'])} in N4258")
print(f"GATE  paper case: unscreened {f:.3f} (0.38-0.52), H0 {h0:.2f} [{pc[0]:.2f},{pc[1]:.2f}] (71.5-72.1); shift {S0:.2f}")
lr = np.concatenate([np.log10(rho[h]).ravel() for h in HOSTS]); print(f"  pooled log density {lr.mean():.2f} +- {lr.std():.2f}")
med = {h: np.log10(np.median(rho[h])) for h in T}; print("  median log density by host:", {h: round(v, 2) for h, v in med.items()})
if SEC == "main":
  print("\nSTEP moved down (Moon satisfied by construction)")
  print("  factor below Sun | unscreened | kept at e=.03 | e at TRGB limit | kept")
  for F in (1, 1.6, 2, 2.8, 4, 10, 30):
      f, h0, _ = run(rho, SUN / F, np.inf, .03); e = float(emax(f)); g = run(rho, SUN / F, np.inf, e)[1]
      print(f"  {F:5} {f:.3f}  {(H-h0)/S0:.2f}  {e:.3f}  {(H-g)/S0:.2f}  H0={g:.2f}")
def table(rho, lim=LIM, sun=SUN, qs=(2, 4, 6, 8, 10, 15, 20, 30, 50, 100, 500)):
    print("  q | factor (e=.03) kept | raised: e, factor, unscreened, H0, kept")
    for q in qs:
        r0 = rho0_max(q, .03, lim, sun); f1, h1, _ = run(rho, r0, q, .03); e, r2, f2, h2, _ = raised(rho, q, lim=lim, sun=sun)
        print(f"  {q:4} | {SUN/r0:7.2f} {(H-h1)/S0:.2f} | {e:.3f} {SUN/r2:7.2f} {f2:.3f} {h2:.2f} {(H-h2)/S0:.2f}")
if SEC == "main": print("\nSMOOTH switch at the highest density the Moon allows"); table(rho)

if SEC == "n4258":
  print("\nN4258 (taken as fully screened in the paper)")
  rN = rho["N4258"]; print(f"  below 1e7: {(rN < SUN).mean():.3f}; no halo scatter: {(densities('N4258','noscatter')[0] < SUN).mean():.3f}; radii kpc {np.percentile(ceph['N4258'][:,0],[5,50,95]).round(1)}")
  for lab, w in (("weight .12 (R19)", .12), ("weight 1/3", 1 / 3), ("sole anchor", 1.0)):
      out = [f"paper case kept {(H-run(rho, SUN, np.inf, .03, w)[1])/S0:.2f}"]
      for F in (2.8, 10): out.append(f"step/{F} {(H-run(rho, SUN/F, np.inf, .03, w)[1])/S0:.2f} (without {(H-run(rho, SUN/F, np.inf, .03)[1])/S0:.2f})")
      out.append(f"q=10 raised {(H-raised(rho,10,w)[3])/S0:.2f}"); print(f"  {lab}: " + "; ".join(out))
if SEC == "halo":
  print("\nROBUSTNESS (kept shift relative to each variant's own paper case)")
  for lab, mode in (("concentration anti-correlated", "anti"), ("no halo scatter", "noscatter")):
      r = {h: densities(h, mode) for h in T}; f, h0, _ = run(r, SUN, np.inf, .03); keep = S0; S0 = H - h0
      print(f" {lab}: paper case unscreened {f:.3f}, H0 {h0:.2f}"); table(r, qs=(4, 10, 20, 50)); S0 = keep
if SEC == "moon":
  for lim in (.9e-5, 4e-5): print(f" Moon limit {lim}"); table(rho, lim=lim, qs=(4, 10, 20))
  print(" Sun at 1.6e7 (switch allowed up to there)"); table(rho, sun=1.6e7, qs=(4, 10, 20, 50))
if SEC == "width":
  for extra in (0, .25, .37):                      # the paper's curves peak at 0.64-0.82, i.e. widths 0.49-0.62 dex
      r = {h: rho[h] * 10 ** (extra * rng.normal(size=(NMC, 1))) for h in T}
      sd = np.median([np.log10(r[h]).std() for h in HOSTS]); f, h0, _ = run(r, SUN, np.inf, .03); S0 = H - h0
      print(f" extra host scatter {extra}: typical width {sd:.2f} dex; paper case unscreened {f:.3f}, H0 {h0:.2f}; step/2.8 unscreened {run(r, SUN/2.8, np.inf, .03)[0]:.3f}"); table(r, qs=(4, 10, 20))
