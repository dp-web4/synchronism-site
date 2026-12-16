"""Can a healthy linear scalar supply the pc-scale smoothing in G_eff = G/C(rho_s)? Reciprocity says what it costs.

Executes part B of ../findings/PREREG-yukawa-smoothing-lunar-bound-and-scalar-reciprocity-20261216.md (4fa56ee).
L = -C(psi/N)|grad Phi|^2/8piG - rho Phi - (1/2)(grad psi)^2 - (1/2) m^2 psi^2 + g rho psi,  N = g/m^2, l = 1/m, Lam = g^2 l^2
  => rho_s = K * (rho - C'(rho_s) P / Lam),  P = |grad Phi|^2/8piG;   matter potential Phi - Lam rho_s;
     fifth force / gravity inside l:  alpha = Lam/(4 pi G l^2);  back-reaction < rho needs alpha >= A0 = C' Sig^2/(2 l^2 rho),
     Sig = g_obs/(4 pi G).  With G_N = G (1 + alpha):  alpha = A0 (1 + alpha)^2, solvable only for A0 <= 1/4.
Usage: python3 -I scalar_smoothing_reciprocity.py
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from yukawa_smoothing_lunar_bound import RHO_BG, grp, laws, tally   # noqa: E402

G_SI = 6.6743e-11
MSUN_PC2 = 2.0890e-3          # kg/m^2
ALPHA_CASSINI = 1.25e-5       # Bertotti+ 2003 gamma-1 = (2.1 +- 2.3)e-5, lower 2-sigma edge, gamma-1 = -2 alpha/(1+alpha)


def sig(g):
    return g / (4 * np.pi * G_SI) / MSUN_PC2


def A0(L, rho, g, l):
    return L.Cp(rho) * sig(g) ** 2 / (2 * l * l * rho)


def part1():
    G = laws()
    print(f"1. A0 = fifth force (in units of gravity) needed to keep rho_s = K*rho. Sigma(1e-11) = {sig(1e-11):.2f}, "
          f"Sigma(2.1e-10) = {sig(2.1e-10):.0f} Msun/pc^2")
    for where, rho_of, gs in (("own knee", lambda L: L.rc, (1e-11, 2.1e-10)), ("Sun, rho=0.052", lambda L: RHO_BG, (2.1e-10,))):
        for g in gs:
            for l in (1.0, 3.0, 10.0):
                a = np.array([A0(L, rho_of(L), g, l) for L in G])
                bad = [L for L, x in zip(G, a) if x > 0.25]
                print(f"   {where:15s} g={g:.1e} l={l:4g} pc: A0 {a.min():.2e} .. {a.max():.2e};  A0 > 1/4: {tally(bad)}")
    l4 = np.array([np.sqrt(A0(L, L.rc, 1e-11, 1.0) / 0.25) for L in G])
    lc = np.array([np.sqrt(A0(L, L.rc, 1e-11, 1.0) / ALPHA_CASSINI) for L in G])
    print(f"   smallest l allowed at the knee, g = 1e-11: by G_N self-consistency {l4.min():.0f} .. {l4.max():.0f} pc;"
          f" by Cassini (conformal coupling) {lc.min() / 1e3:.1f} .. {lc.max() / 1e3:.0f} kpc")
    ok = [L for L in G if A0(L, RHO_BG, 2.1e-10, 1.0) <= 0.25]
    print("   laws with A0 <= 1/4 at the Sun, 1 pc: " + "; ".join(f"{L.name} (s={L.s(RHO_BG):.1e})" for L in ok))


# ---- direct check: stationary point of a discretised action, differentiated numerically (no use of the derived equations) ----
class Radial:
    def __init__(self, n=160, rmax=8.0, f=0.315, rc=0.5, gam=1.0):
        self.r = np.linspace(0, rmax, n + 1)
        self.h = self.r[1]
        self.mid = 0.5 * (self.r[1:] + self.r[:-1])
        self.vf = 4 * np.pi * self.mid ** 2 * self.h                     # link volumes
        e = np.concatenate([[0], self.mid, [rmax]])
        self.vn = 4 * np.pi / 3 * (e[1:] ** 3 - e[:-1] ** 3)             # node volumes
        self.rho = np.exp(-self.r ** 2 / 2)
        self.f, self.rc, self.gam = f, rc, gam

    def C(self, x):
        return self.f + (1 - self.f) * np.tanh(self.gam * np.log1p(x / self.rc))

    def Cp(self, x):
        h = 1e-5
        return (self.C(x + h) - self.C(x - h)) / (2 * h)

    def action(self, Phi, psi, g, rho):
        """4 pi G = 1, m = 1. Last node fixed: Phi = 0, psi free."""
        dP, ds = np.diff(Phi) / self.h, np.diff(psi) / self.h
        Cn = self.C(psi / g)
        Cf = 0.5 * (Cn[1:] + Cn[:-1])
        return (np.sum(self.vf * (-0.5 * Cf * dP ** 2 - 0.5 * ds ** 2))
                + np.sum(self.vn * (-rho * Phi - 0.5 * psi ** 2 + g * rho * psi)))

    def solve(self, g, rho, it=30, x0=None):
        n = len(self.r)
        # unknowns: Phi[0..n-2], phi_s = psi/g [0..n-1]; gradient and Hessian by complex step + local differences
        x = np.concatenate([np.zeros(n - 1), self.linear(rho)]) if x0 is None else x0.copy()

        def grad(x):
            out = np.empty(len(x))
            for i in range(len(x)):
                y = x.astype(complex)
                y[i] += 1e-30j
                out[i] = self.action(np.concatenate([y[:n - 1], [0]]), g * y[n - 1:], g, rho).imag / 1e-30
            return out
        for _ in range(it):
            g0 = grad(x)
            H = np.empty((len(x), len(x)))
            for j in range(len(x)):
                y = x.copy()
                y[j] += 1e-6
                H[:, j] = (grad(y) - g0) / 1e-6
            dx = np.linalg.solve(H, -g0)
            x = x + dx
            if np.max(np.abs(dx)) < 1e-9:
                break
        return np.concatenate([x[:n - 1], [0]]), x[n - 1:], np.max(np.abs(grad(x)))

    def linear(self, src):
        """K*src on the same grid: (1 - lap) u = src."""
        n = len(self.r)
        A = np.diag(self.vn.copy())
        w = self.vf / self.h ** 2
        for i in range(n - 1):
            A[i, i] += w[i]
            A[i + 1, i + 1] += w[i]
            A[i, i + 1] -= w[i]
            A[i + 1, i] -= w[i]
        return np.linalg.solve(A, self.vn * src)


def part2():
    print("\n2. Direct stationary point of the discretised action (4 pi G = l = 1; alpha = Lam = g^2)")
    R = Radial()
    low = np.nan
    base = R.linear(R.rho)
    x0 = None
    for g2 in (1000.0, 100.0, 50.0, 30.0, 20.0, 10.0, 8.0, 6.0, 5.0, 4.0, 3.0, 2.5, 2.0, 1.5, 1.0):      # continuation in alpha
        g = np.sqrt(g2)
        try:
            Phi, rs, res = R.solve(g, R.rho, x0=x0)
        except np.linalg.LinAlgError:
            res = np.inf
        if not res < 1e-6:
            print(f"   alpha = {g2:6g}: no converged solution by continuation (last one had min rho_s/rho_c = {low:+.3f}; the law"
                  " is undefined below -1)")
            break
        x0 = np.concatenate([Phi[:-1], rs])
        dP2 = (np.diff(Phi) / R.h) ** 2
        Pn = np.zeros(len(R.r))                      # node value of P with the same link averaging as the action
        Pn[:-1] += 0.25 * R.vf * dP2
        Pn[1:] += 0.25 * R.vf * dP2
        Pn /= R.vn
        pred = -R.linear(R.Cp(base) * Pn) / g2       # first order: C' at the unshifted density
        exact = -R.linear(R.Cp(rs) * Pn) / g2        # the field equation itself: C' at the solution
        i = int(np.argmax(np.abs(exact)))
        low = rs.min() / R.rc
        print(f"   alpha = {g2:6g}: residual {res:.0e}; centre rho_s/K*rho = {rs[0] / base[0]:.4f}; min rho_s/rho_c = {low:+.3f};"
              f" shift/first-order = {(rs - base)[i] / pred[i]:.4f}; shift/field equation = {(rs - base)[i] / exact[i]:.6f}")
    # force on matter: dS/d rho at the stationary point must be -(Phi - Lam rho_s)
    g = np.sqrt(100.0)
    Phi, rs, _ = R.solve(g, R.rho)
    for j in (5, 25, 60):
        S = []
        for sgn in (1, -1):
            rr = R.rho.copy()
            rr[j] += sgn * 1e-3
            p, q, _ = R.solve(g, rr)
            S.append(R.action(p, g * q, g, rr))
        num = -(S[0] - S[1]) / 2e-3 / R.vn[j]
        print(f"   r = {R.r[j]:.2f}: matter potential from dS/drho = {num:+.6f}; Phi - Lam rho_s = {Phi[j] - 100 * rs[j]:+.6f}")


def part3():
    print("\n3. Several mixed linear scalars: D22(0) (sum of shared a_i^2) / D12(0)^2 in units of the lightest shared mass^2 (must be >= 1)")
    rng = np.random.default_rng(16)
    for n in (2, 3, 5):
        worst = np.inf
        for _ in range(1000):
            A = rng.normal(size=(n, n))
            M2 = A @ A.T + 10 ** rng.uniform(-3, 1) * np.eye(n)        # positive definite: no ghost, no tachyon
            mu2, V = np.linalg.eigh(M2)
            a, b = V[0], V[1]                                          # overlap with the matter-coupled and C-controlling fields
            D12, D22 = np.sum(a * b / mu2), np.sum(b * b / mu2)
            worst = min(worst, D22 * np.sum(a * a) / D12 ** 2 / mu2[0])
        print(f"   {n} scalars, 1000 random healthy mass matrices: smallest value {worst:.4f}")
    # a ghost pair (Lagrange multiplier: lambda (psi - l^2 lap psi - rho)) has D11 = D22 = 0 and D12 != 0
    for k2 in (0.0, 1.0):
        Dinv = np.array([[0, 1 + k2], [1 + k2, 0]])
        D = np.linalg.inv(Dinv)
        print(f"   multiplier pair at k^2 = {k2:g}: D11 = {D[0, 0]:g}, D22 = {D[1, 1]:g}, D12 = {D[0, 1]:g};"
              f" kinetic eigenvalues {np.linalg.eigvalsh(np.array([[0, 1], [1, 0]]))}")


def main():
    part1()
    part2()
    part3()


if __name__ == "__main__":
    main()
