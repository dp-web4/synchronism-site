"""Whose theory does the lunar bound limit? Three small calculations. PREREG 189ac64. Runs in seconds.
A. kappa-model eq. (1) read literally, with a kappa that changes in time and is shared by both bodies: what does an orbit do?
B. Dark-matter-density-keyed G with its threshold at the Sun's density: how sharp or how displaced must the switch be?
C. Error on the 1 pc bound (Gaussian kernel): masses, distances, velocities, background, missing-RV term.
"""
import numpy as np
from scipy.integrate import solve_ivp
LLR = 2.4e-14            # 2-sigma |Gdot/G| per yr (Biskupek, Mueller & Torre 2021)
KMS = 1.0227e-6          # pc/yr per km/s

print("A. d/dt(kappa s') = -GM kappa s/|kappa s|^3, kappa = exp(H t); GM = 1, circular start")
def orbit(H, mode):
    # state s, u = kappa s'. mode 'literal': eq (1). mode 'footnote': R = kappa s inseparable, R'' = -R/R^3
    def f(t, y):
        s, u = y[:2], y[2:]
        k = np.exp(H * t) if mode == 'literal' else 1.0
        R = k * s
        return np.r_[u / k, -R / np.linalg.norm(R) ** 3]
    T = 2 * np.pi * 60
    return solve_ivp(f, (0, T), [1, 0, 0, 1], rtol=1e-11, atol=1e-13, dense_output=True), T
def fits(H, mode):
    sol, T = orbit(H, mode)
    t = np.linspace(0, T, 60001); y = sol.sol(t)
    k = np.exp(H * t) if mode == 'literal' else 1.0
    R = k * np.hypot(y[0], y[1]); ph = np.unwrap(np.arctan2(y[1], y[0]))
    n = np.gradient(ph, t); m = (t > 50) & (t < T - 50)
    return np.polyfit(t[m], np.log(R[m]), 1)[0] / H, -np.polyfit(t[m], np.log(n[m]), 1)[0] / H
for H in (1e-5, 3e-5):
    a, b = fits(H, 'literal'); print(f"  H={H:g} literal: (dR/dt)/R = {a:.3f} H, (dP/dt)/P = {b:.3f} H (analytic 2, 3)")
a, b = fits(1e-5, 'footnote'); print(f"  footnote reading: {a:.1e}, {b:.1e} (control, 0)")
print("  Equivalent Gdot/G: -2H from the orbit size, -1.5H from the period.")
for lab, r in (("kappa/kappa_M = 0.456 (their Sigma 152 vs 500)", 0.456), ("0.2 (centre ~55x denser)", 0.2)):
    # kappa_M/kappa = 1+ln(rho_M/rho)  ->  dln kappa = (kappa/kappa_M) dln rho
    for sm, rate in (("Gaussian sigma 1 pc", 2.3e-5), ("sigma 3 pc", 1.7e-6), ("sigma 10 pc", 4e-8), ("smooth disc", 2e-9)):
        g = 1.5 * r * rate; print(f"  {lab}; {sm}: |Gdot/G|_eq = {g:.1e}/yr, {g/LLR:.1e} x limit")

print("\nB. G(rho_DM) with a smooth switch at the Sun's dark matter density")
for vR in (11.0, 5.0):
    for sl in (1.0, 2.0):
        rate = sl * vR * KMS / 8200
        print(f"  Sun inward {vR} km/s, halo slope -{sl}: dln rho/dt = {rate:.1e}/yr -> |dlnG/dln rho_DM| < {LLR/rate:.1e}")
rate = 1.0 * 11 * KMS / 8200; lim = LLR / rate
for dG in (0.05, 0.15):
    # G/GN = 1 + dG * f, f = 1/(1+(rho/rho_c)^p): slope = dG p f(1-f)
    for p in (1, 2, 4, 10):
        at = dG * p / 4
        x = np.linspace(0, 60, 600001)       # x = ln(rho_sun/rho_c)
        f = 1 / (1 + np.exp(np.minimum(p * x, 700))); s = dG * p * f * (1 - f)
        xmin = x[np.argmax(s < lim)]
        print(f"  dG/G={dG}, power p={p}: slope at threshold {at:.1e} = {at/lim:.0f} x limit; threshold must sit a factor {np.exp(xmin):.3g} below the Sun")

print("\nC. Error budget on the 1 pc bound (Gaussian, sigma = 1 pc)")
rng = np.random.default_rng(1230); N = 200000
g = lambda c, e: rng.normal(c, e, N)
def draw(name, m, me, d, de, v, ve): return g(m, me), g(d, de), g(v, ve)
# masses: alpha Cen AB 1.0788+0.9092 (dynamical), Proxima 0.122, Barnard 0.162, others with 10%
S = [("aCenAB", 1.988, .004, 1.332, .001, -22.4, .3), ("Proxima", .122, .003, 1.302, .0003, -22.2, .1),
     ("Barnard", .162, .007, 1.828, .0002, -110.5, .3), ("Wolf359", .11, .011, 2.41, .001, 19.0, .5),
     ("Lal21185", .39, .02, 2.547, .001, -84.7, .3), ("Sirius", 3.08, .03, 2.64, .01, -5.5, .5),
     ("Luy726-8", .20, .02, 2.68, .01, 29.0, 2), ("Ross154", .17, .017, 2.976, .001, -10.7, .5),
     ("Procyon", 2.10, .04, 3.51, .02, -3.2, .5), ("61Cyg", 1.33, .05, 3.49, .01, -65.0, .5)]
C0 = (2 * np.pi) ** -1.5
num = np.zeros(N); disc = np.zeros(N); num2 = np.zeros(N)
for s in S:
    m, d, v = draw(*s); W = C0 * np.exp(-d ** 2 / 2)
    num += -m * W * d * v * KMS; disc += m * W
    if s[0] not in ("aCenAB", "Proxima", "Barnard"): num2 += -m * W * d * v * KMS
miss = rng.normal(0, 1, N) * 0.04 * np.median(num)       # stars without velocities: ~4% (11-18)
gas_r = rng.uniform(-1, 1, N) * 8e-7 * 0.115              # gas edge term, up to 8e-7/yr (11-18)
def rep(lab, rho, n=num):
    b = LLR / (np.abs(n + miss + gas_r) / rho); q = np.percentile(b, [2.5, 16, 50, 84, 97.5])
    print(f"  {lab}: rate {np.median(n/rho):.2e}/yr; limit median {q[2]:.2e}, 68% {q[1]:.2e}-{q[3]:.2e}, 95% {q[0]:.2e}-{q[4]:.2e}")
    return b
print(f"  stars actually inside the kernel: {np.median(disc):.4f}; Sun {C0:.4f}; smooth stand-in used so far 0.043 (Msun/pc3)")
base = rep("printed denominator, fixed (0.052 + Sun)", np.full(N, 0.052 + C0))
gas = rng.uniform(0.0, 0.02, N)                             # local gas: bubble-empty to twice the local cloud
b1 = rep("printed stars, gas 0-0.02, stars 0.043+-0.004", g(.043, .004) + gas + C0)
b2 = rep("actual stars in kernel, gas 0-0.02", disc + gas + C0)
b3 = rep("same plus 0.010+-0.003 dark matter", disc + gas + C0 + g(.010, .003))
b4 = rep("without aCen system and Barnard, printed denominator", np.full(N, 0.052 + C0), num2)
print(f"  largest shift of the median from printed: {max(abs(np.median(b)/np.median(base)-1) for b in (b1,b2,b3)):.1%}")
print(f"  widest 95% edge from printed median: {max(max(abs(np.percentile(b,q)/np.median(base)-1) for q in (2.5,97.5)) for b in (b1,b2,b3)):.1%}")

print("\nD. Threshold a factor 1.6 below the Sun (the higher local density in the authors' footnote 7): sharpness needed")
for dG in (0.05, 0.15):
    p = np.linspace(0.5, 80, 80000); z = np.exp(-p * np.log(1.6)); s = dG * p * z / (1 + z) ** 2
    ok = p[np.max(np.where(s > lim)[0]) + 1]
    print(f"  dG/G={dG}: power p > {ok:.0f}, i.e. the switch goes 10-90% within a factor {np.exp(2*np.log(9)/ok):.2f} in density")
print("\nE. Literal kappa equation in metres a year (Moon recedes 0.038 m/yr in all, tides included)")
for sm, rate in (("sigma 3 pc", 1.7e-6), ("sigma 10 pc", 4e-8), ("smooth disc", 2e-9)):
    print(f"  {sm}: " + ", ".join(f"kappa/kappa_M={r}: {2*r*rate*3.844e8:.2g} m/yr" for r in (0.456, 0.2)))
