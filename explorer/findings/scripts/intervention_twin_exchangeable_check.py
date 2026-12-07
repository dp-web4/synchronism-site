"""
Post hoc (2026-12-07): is the 12-06 macro-preserving intervention twin "not fooled by averages of noise" in general,
or only because the lattice's frequencies are attached to sites?

n independent units, macro = mean. Twin B: permute unit values (mean preserved), run on the SAME site-attached noise.
Twin C: redraw all unit values from the stationary distribution. Delta = <|mean_B - mean_A|> / <|mean_C - mean_A|>.
Cases: identical linear AR(1); heterogeneous AR(1) (rho_j ~ U(0.2, 0.98)); identical nonlinear double-well units.
"""
import numpy as np

rng = np.random.default_rng(20261207)
n, nrep, H = 16, 4000, (1, 4, 16)


def run(step, x0_sampler, label):
    out = {h: [[], []] for h in H}
    for _ in range(nrep):
        xA = x0_sampler()
        xB = xA[rng.permutation(n)]
        xC = x0_sampler()
        for t in range(1, max(H) + 1):
            xi = rng.standard_normal(n)
            xA, xB, xC = step(xA, xi), step(xB, xi), step(xC, xi)
            if t in H:
                out[t][0].append(abs(xB.mean() - xA.mean()))
                out[t][1].append(abs(xC.mean() - xA.mean()))
    print(label, "  ".join(f"h={h}: Delta={np.mean(out[h][0]) / np.mean(out[h][1]):.4f}" for h in H))


rho = 0.9
s = np.sqrt(1 - rho ** 2)
run(lambda x, xi: rho * x + s * xi, lambda: rng.standard_normal(n), "identical linear AR(1), rho=0.9      ")

rhoj = rng.uniform(0.2, 0.98, n)
sj = np.sqrt(1 - rhoj ** 2)
run(lambda x, xi: rhoj * x + sj * xi, lambda: rng.standard_normal(n), "heterogeneous AR(1), rho~U(0.2,0.98) ")


def dw(x, xi, dt=0.05):
    return x + dt * (x - x ** 3) + np.sqrt(2 * 0.3 * dt) * xi


def dw_stationary():
    x = rng.standard_normal(n)
    for _ in range(400):
        x = dw(x, rng.standard_normal(n))
    return x


run(dw, dw_stationary, "identical double-well (nonlinear)    ")
