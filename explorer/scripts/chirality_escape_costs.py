"""EXPLORATORY (not pre-registered, except the Session 308 part = P5).  2026-12-15
Costs of the three things a strict-neighbour rule can give up to get a lone chiral mover.
 A. Session 308's 1D stepper: norm loss at its own parameters; exact shift at dt = dx.
 B. Non-unitary nearest-neighbour rule in 3D: U = 1 - r*Sum(1-cos k_i) + i*lam*sigma.sin k.  Doublers damped, Weyl kept.
    How fast does the Weyl mode itself decay?
 C. p^4 dispersion of the exponential-tail single-Weyl map (m0 = 2), against KM3-230213A as used on 11-26.
 D. Z width.
"""
import numpy as np

# ---- A
N, Lx, dt, m, k0 = 256, 20.0, 0.005, 1.0, 3.0
x = np.linspace(0, Lx, N)                 # as in the archive script
dx = Lx / N


def run(N, dx, dt, m, steps, k0, sigma=1.0):
    x = np.linspace(0, N * dx, N)
    env = np.exp(-((x - N * dx / 4) ** 2) / (2 * sigma**2)) * np.exp(1j * k0 * x)
    ratio = k0 / (np.sqrt(k0**2 + 1) + 1)
    R, Lf = env.copy(), ratio * env
    n0 = np.sqrt(np.sum(abs(R) ** 2 + abs(Lf) ** 2) * dx)
    R, Lf = R / n0, Lf / n0
    lam = dt / dx
    out = []
    for i in range(steps):
        Rn = R - lam * (R - np.roll(R, 1))
        Ln = Lf + lam * (np.roll(Lf, -1) - Lf)
        c, s = np.cos(m * dt), np.sin(m * dt)
        R, Lf = c * Rn - 1j * s * Ln, -1j * s * Rn + c * Ln
        if i % 100 == 0:
            out.append(np.sum(abs(R) ** 2 + abs(Lf) ** 2) * dx)
    return np.sum(abs(R) ** 2 + abs(Lf) ** 2) * dx, np.array(out)


print("A. Session 308 stepper (first-order upwind), archive parameters N=256 L=20 dt=0.005 m=1 k0=3, 2000 steps")
f, o = run(N, dx, dt, m, 2000, k0)
print(f"   Courant dt/dx = {dt/dx:.4f};  norm after 2000 steps = {f:.4f} (start 1);  std/mean of sampled norms = {100*o.std()/o.mean():.2f} %")
f1, o1 = run(N, dx, dx, 0.0, 2000, k0)
print(f"   dt = dx, m = 0: norm after 2000 steps = {f1:.10f} (pure shift)")
lam = dt / dx
for kd in (k0 * dx, np.pi / 2, np.pi):
    print(f"   |u| per step at k dx = {kd:.3f}: {abs(1 - lam*(1-np.exp(-1j*kd))):.4f}")

# ---- B
print("\nB. non-unitary 6-neighbour rule")
g = np.linspace(-np.pi, np.pi, 61)
K = np.stack(np.meshgrid(g, g, g, indexing="ij"), -1)


def mod(K, r, lam2):
    W = (1 - np.cos(K)).sum(-1)
    return np.sqrt((1 - r * W) ** 2 + lam2 * (np.sin(K) ** 2).sum(-1)), 1 - r * W


for r in (0.2, 0.25, 0.30, 1 / 3, 0.35):
    a, M = mod(K, r, r)
    cor = [mod(np.array(c) * np.pi, r, r)[0] for c in ((1, 0, 0), (1, 1, 0), (1, 1, 1))]
    print(f"   r = lam^2 = {r:.3f}: max|U| on grid {a.max():.6f}; |U| at (pi,0,0),(pi,pi,0),(pi,pi,pi) = {np.round(cor,3)}")
a, M = mod(K, 0.25, 0.20)
print(f"   r=0.25, lam^2=0.20 (not tuned): decay per tick (r-lam^2)k^2/2 -> max|U| {a.max():.6f}")
rng = np.random.default_rng(1)
n = rng.normal(size=(200000, 3))
n /= np.linalg.norm(n, axis=1)[:, None]
S4 = (n**4).sum(1)
lP, EPl = 1.616e-35, 1.2209e19  # m, GeV
kpc = 3.0857e19
print("   tuned case (lam^2 = r): |U| = 1 - D k^4, D = (r*Sum n^4 - r^2)/8 ; check:", end=" ")
q = 0.05 * np.array([1, 0, 0.0])
print((1 - mod(q, .25, .25)[0]) / 0.05**4, (0.25 - 0.0625) / 8)
for name, E, L in (("IceCube Glashow 6.05 PeV, 10 kpc", 6.05e6, 10 * kpc),
                   ("IceCube 100 TeV, 10 kpc", 1e5, 10 * kpc),
                   ("IceCube 100 TeV, 1 Gpc", 1e5, 1e6 * kpc),
                   ("SN1987A 10 MeV, 51.4 kpc", 1e-2, 51.4 * kpc)):
    k = E / EPl
    for r in (0.25, 1 / 3):
        D = (r * S4 - r**2) / 8
        expo = 2 * D * k**4 * L / (lP * np.sqrt(r))
        unt = 2 * 0.5 * 0.05 * k**2 * L / (lP * np.sqrt(0.2))
        print(f"   {name:34s} r={r:.2f}: -ln P(survive) median {np.median(expo):.3g}, min over directions {expo.min():.3g},"
              f" fraction of directions with >5: {(expo>5).mean():.4f}; untuned k^2 (r-lam^2=0.05): {unt:.2g}")

# ---- C
print("\nC. dispersion of the exponential-tail single-Weyl map, m0 = 2")


def eps(K, m0=2.0):
    M = np.cos(K).sum(-1) - m0
    return np.arctan2(np.sqrt((np.sin(K) ** 2).sum(-1)), M)


kk = 0.02
for d in ((1, 0, 0), (1, 1, 0), (1, 1, 1)):
    u = np.array(d) / np.linalg.norm(d)
    eta = (eps(kk * u) ** 2 / kk**2 - 1) / kk**2
    print(f"   direction {d}: eta = {eta:.5f}   formula (1 - Sum n^4)/3 = {(1-(u**4).sum())/3:.5f}")
for lab, eta in (("Wilson r=1 (control, 11-26 value 0.529)", 0.25 - S4 / 3), ("exponential-tail map m0=2", (1 - S4) / 3)):
    print(f"   {lab}: fraction of directions with eta > 0.060 = {(eta>0.060).mean():.3f}")

# ---- D
print("\nD. Z width: strict free rule needs N_nu(light, weakly charged) >= 6")
for v, e, ref in ((2.9840, 0.0082, "LEP 2006"), (2.9963, 0.0074, "Janot & Jadach 2020")):
    print(f"   {ref}: {v} +- {e} -> (6 - N)/sigma = {(6-v)/e:.0f}")
