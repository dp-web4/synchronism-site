"""
Does Rosas et al. (2020) Psi = I(V_t;V_t') - sum_j I(X^j_t; V_t') fire on the plain mean of n INDEPENDENT AR(1)
processes? Analytic Gaussian value and a simulated check. Also the §15 closure eps = I(V';X|V) for the same system.
"""
import numpy as np


def gauss_mi_1d(r):
    return -0.5 * np.log(1 - r ** 2)


def analytic(n, rho):
    i_vv = gauss_mi_1d(rho)
    i_xv = gauss_mi_1d(rho / np.sqrt(n))
    return i_vv, n * i_xv, i_vv - n * i_xv


def simulate(n, rho, T=200000, seed=1):
    rng = np.random.default_rng(seed)
    x = np.zeros((T, n))
    e = rng.standard_normal((T, n)) * np.sqrt(1 - rho ** 2)
    x[0] = rng.standard_normal(n)
    for t in range(1, T):
        x[t] = rho * x[t - 1] + e[t]
    v = x.mean(1)
    r_vv = np.corrcoef(v[:-1], v[1:])[0, 1]
    r_xv = [np.corrcoef(x[:-1, j], v[1:])[0, 1] for j in range(n)]
    psi = gauss_mi_1d(r_vv) - sum(gauss_mi_1d(r) for r in r_xv)
    # closure eps: residual variance of v' | v vs v' | v, x
    A = np.column_stack([np.ones(T - 1), v[:-1]])
    res_r = v[1:] - A @ np.linalg.lstsq(A, v[1:], rcond=None)[0]
    Af = np.column_stack([A, x[:-1]])
    res_f = v[1:] - Af @ np.linalg.lstsq(Af, v[1:], rcond=None)[0]
    eps = 0.5 * np.log(res_r.var() / res_f.var())
    return psi, eps


def heterogeneous(n, T=200000, seed=2):
    """Same, but each element has its own rho (heterogeneous timescales)."""
    rng = np.random.default_rng(seed)
    rhos = rng.uniform(0.2, 0.98, n)
    x = np.zeros((T, n))
    e = rng.standard_normal((T, n)) * np.sqrt(1 - rhos ** 2)
    x[0] = rng.standard_normal(n)
    for t in range(1, T):
        x[t] = rhos * x[t - 1] + e[t]
    v = x.mean(1)
    r_vv = np.corrcoef(v[:-1], v[1:])[0, 1]
    psi = gauss_mi_1d(r_vv) - sum(gauss_mi_1d(np.corrcoef(x[:-1, j], v[1:])[0, 1]) for j in range(n))
    A = np.column_stack([np.ones(T - 1), v[:-1]])
    res_r = v[1:] - A @ np.linalg.lstsq(A, v[1:], rcond=None)[0]
    Af = np.column_stack([A, x[:-1]])
    res_f = v[1:] - Af @ np.linalg.lstsq(Af, v[1:], rcond=None)[0]
    eps = 0.5 * np.log(res_r.var() / res_f.var())
    return psi, eps, 0.5 * np.log(1 / (1 - r_vv ** 2))


if __name__ == "__main__":
    print("independent, identical AR(1): n, rho | I(V;V')  sum I(Xj;V')  Psi_analytic | Psi_sim  eps_sim")
    for n in (2, 16, 256):
        for rho in (0.5, 0.9, 0.99):
            a = analytic(n, rho)
            s = simulate(n, rho) if n <= 16 else (float("nan"), float("nan"))
            print(f"{n:4d} {rho:.2f} | {a[0]:.4f} {a[1]:.4f} {a[2]:+.4f} | {s[0]:+.4f} {s[1]:+.5f}")
    print("\nindependent, heterogeneous rho in U(0.2,0.98), n=16: Psi, eps, I(V;V')")
    print(["%+.4f" % q for q in heterogeneous(16)])
