"""Checks behind PREREG-gradient-in-g-pushes-the-sun-20261224.md (7786784). No data needed.
1. kappa: net force on a polytrope in a uniform gradient of C, in units |U_N| grad(1/C).
2. Secular effect of a constant relative acceleration on e and the perihelion: formula against orbit integration.
3. Iorio 2011 (arXiv:1108.3483) force A = -(psi mu/r)(rhat.xi) rhat: measured secular rates against his eq. (14).
Usage: python3 -I gradient_g_checks.py
"""
import numpy as np
from scipy.integrate import cumulative_trapezoid as ct, solve_ivp

trapz = getattr(np, "trapezoid", None) or np.trapz


def polytrope(n):
    def f(x, y):
        return [y[1], -max(y[0], 0) ** n - 2 * y[1] / x]

    def ev(x, y):
        return y[0]
    ev.terminal = True
    s = solve_ivp(f, (1e-6, 20), [1, 0], events=ev, rtol=1e-10, atol=1e-12, dense_output=True)
    return s.t_events[0][0], s.sol


def kappa(n):
    """l=1 perturbation of div[C grad Phi] = 4 pi G rho, C = 1 + g z, by Green's function; G = 1, per unit g."""
    R, sol = polytrope(n)
    r = np.concatenate([np.linspace(1e-5, R, 60001), np.geomspace(R, 1e5 * R, 60001)[1:]])
    rho = np.where(r < R, np.maximum(sol(np.minimum(r, R))[0], 0) ** n, 0.0)
    dm = 4 * np.pi * rho * r * r
    m = ct(dm, r, initial=0)
    dphi0 = m / r ** 2
    U = trapz(dm * m / r, r)
    S = -(r * 4 * np.pi * rho + dphi0)
    inner = ct(r ** 3 * S, r, initial=0)
    tail = ct(S, r, initial=0)
    outer = tail[-1] - tail + S[-1] * r[-1]      # S falls as r^-2 beyond the grid
    phi = -(inner / r ** 2 + r * outer) / 3
    dphi = -(-2 * inner / r ** 3 + outer) / 3
    f_l2 = -trapz(dm * (dphi + 2 * phi / r) / 3, r)
    f_alg = trapz(dm * dphi0 * r, r) / 3         # algebraic law: g = g_N (1 - g z)
    return f_l2 / (-U), f_alg / (-U), U * R / m[-1] ** 2      # grad(1/C) = -g


def orbit(e, acc, norb=20):
    """mu = a = 1, perihelion on +x. Secular (de/dt, dvarpi/dt, da/dt) by finite difference over norb orbits."""
    def f(t, y):
        r = np.hypot(y[0], y[1])
        ax, ay = acc(y[0], y[1], r)
        return [y[2], y[3], -y[0] / r ** 3 + ax, -y[1] / r ** 3 + ay]

    def elems(y):
        r = np.hypot(y[0], y[1])
        v2 = y[2] ** 2 + y[3] ** 2
        rv = y[0] * y[2] + y[1] * y[3]
        ex = (v2 - 1 / r) * y[0] - rv * y[2]
        ey = (v2 - 1 / r) * y[1] - rv * y[3]
        return np.array([np.hypot(ex, ey), np.arctan2(ey, ex), 1 / (2 / r - v2)])
    t_end = 2 * np.pi * norb
    v0 = np.sqrt((1 + e) / (1 - e))
    s = solve_ivp(f, (0, t_end), [1 - e, 0, 0, v0], rtol=1e-12, atol=1e-13, method="DOP853")
    return (elems(s.y[:, -1]) - elems(s.y[:, 0])) / t_end


def main():
    print("1. force / (|U_N| grad(1/C)):  field equation L2 (= L3 self-force)   algebraic   [|U|R/GM^2]")
    for n in (1.0, 1.5, 3.0):
        a, b, u = kappa(n)
        print(f"   polytrope n={n}:  {a:+.5f}   {b:+.5f}   [{u:.4f}, exact {3 / (5 - n):.4f}]")
    print("\n2. constant relative acceleration A = 1e-7 (mu = a = 1): integrated / formula")
    A = 1e-7
    for e in (0.0167, 0.0934, 0.2056):
        px = orbit(e, lambda x, y, r: (A, 0.0))
        py = orbit(e, lambda x, y, r: (0.0, A))
        k = 1.5 * np.sqrt(1 - e * e) * A
        print(f"   e={e}: dvarpi/dt, A along P / [-(3/2)sqrt(1-e2)A/e] = {px[1] / (-k / e):.4f};"
              f"  de/dt, A along Q / [+(3/2)sqrt(1-e2)A] = {py[0] / k:.4f}")
    print("\n3. Iorio 2011 force, secular rates per unit psi (mu = a = 1), against his printed eq. (14)")
    p = 1e-7
    for e in (0.0167, 0.0934, 0.2056):
        px = orbit(e, lambda x, y, r: (-p * x * x / r ** 3, -p * x * y / r ** 3)) / p
        py = orbit(e, lambda x, y, r: (-p * y * x / r ** 3, -p * y * y / r ** 3)) / p
        print(f"   e={e}: |dvarpi/dt| {abs(px[1]):.3f} (printed (1-e2)/e^3 = {(1 - e * e) / e ** 3:.3g});"
              f"  |de/dt| {abs(py[0]):.3f} (printed (1-e2)/e^2 = {(1 - e * e) / e ** 2:.3g});"
              f"  |da/dt| {abs(py[2]):.4f} (printed 2/e = {2 / e:.3g})")


if __name__ == "__main__":
    main()
