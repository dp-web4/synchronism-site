"""Can a strict-neighbour, unitary, regular, discrete-time grid host a lone Weyl fermion?  (2026-12-15)

Pre-registration: findings/PREREG-chirality-on-a-strict-neighbour-grid-20261215.md

One-tick symbol U(k): T^3 -> U(N).  Two quantities:
  W3  = (1/24 pi^2) int d^3k eps_{abc} Tr[(U^-1 d_a U)(U^-1 d_b U)(U^-1 d_c U)]
        computed with exact (FFT) derivatives on an L^3 grid.
  nodes: for 2-band SU(2) symbols, points with U = +1 (quasi-energy 0) and U = -1 (quasi-energy pi), with chirality
        sign det d(a_i)/d(k_j), U = d + i sigma.a.
"""
import itertools
import numpy as np
from scipy.optimize import least_squares

s0 = np.eye(2, dtype=complex)
sx = np.array([[0, 1], [1, 0]], complex)
sy = np.array([[0, -1j], [1j, 0]])
sz = np.diag([1, -1]).astype(complex)
S = [sx, sy, sz]


def grid(L):
    k = 2 * np.pi * np.arange(L) / L
    return np.stack(np.meshgrid(k, k, k, indexing="ij"), -1)


def w3(U):
    """U: array (L,L,L,N,N).  Spectral derivatives: exact for trigonometric polynomials resolved by the grid."""
    L = U.shape[0]
    f = np.fft.fftfreq(L, 1.0 / L)
    f = np.where(np.abs(f) == L / 2, 0, f)
    Ui = np.conj(np.swapaxes(U, -1, -2))
    A = []
    for ax in range(3):
        sh = [1] * 5
        sh[ax] = L
        dU = np.fft.ifft(1j * f.reshape(sh) * np.fft.fft(U, axis=ax), axis=ax)
        A.append(Ui @ dU)
    tr = np.einsum("...ij,...ji->...", A[0], A[1] @ A[2] - A[2] @ A[1])
    # eps sum = 3 * Tr A0[A1,A2]
    val = 3 * tr.sum() * (2 * np.pi / L) ** 3 / (24 * np.pi**2)
    return val


def unitarity_defect(U):
    N = U.shape[-1]
    return np.abs(U @ np.conj(np.swapaxes(U, -1, -2)) - np.eye(N)).max()


def expi(theta, M):
    """exp(i theta M) with M^2 = 1, theta array."""
    return np.cos(theta)[..., None, None] * np.eye(M.shape[0]) + 1j * np.sin(theta)[..., None, None] * M


# ---------- named 2-band walks ----------
def split_step(k):
    return expi(-k[..., 0], sx) @ expi(-k[..., 1], sy) @ expi(-k[..., 2], sz)


def bcc_weyl(k):
    """BCC Weyl walk (d, a form).  U = d - i sigma.a with
    d  = cx cy cz + sx sy sz ; ax = sx cy cz - cx sy sz ; ay = cx sy cz + sx cy sz ; az = cx cy sz - sx sy cz.
    Arguments are k_i/sqrt3 -> here theta_i, each 2 pi periodic; the BCC zone is covered once by a quarter... so we list
    nodes on the cubic 2pi torus and report modulo the BCC identifications theta -> theta + pi(two of three)."""
    c, s = np.cos(k), np.sin(k)
    cx, cy, cz = c[..., 0], c[..., 1], c[..., 2]
    x, y, z = s[..., 0], s[..., 1], s[..., 2]
    d = cx * cy * cz + x * y * z
    a = [x * cy * cz - cx * y * z, cx * y * cz + x * cy * z, cx * cy * z - x * y * cz]
    return d[..., None, None] * s0 - 1j * sum(a[i][..., None, None] * S[i] for i in range(3))


def overlap_like(k, m0=2.0):
    c, s = np.cos(k), np.sin(k)
    M = c.sum(-1) - m0
    n = np.sqrt(M**2 + (s**2).sum(-1))
    return (M / n)[..., None, None] * s0 + 1j * sum((s[..., i] / n)[..., None, None] * S[i] for i in range(3))


def vec(Uf, q):
    U = Uf(np.asarray(q)[None, :])[0]
    d = np.trace(U).real / 2
    a = np.array([np.trace(U @ M).imag / 2 for M in S])
    return d, a


def nodes(Uf, n=9, seed=0):
    """All isolated points with a(k)=0, i.e. U=+-1, on [0,2pi)^3, with chirality."""
    rng = np.random.default_rng(seed)
    g = np.linspace(0, 2 * np.pi, n, endpoint=False)
    out = []
    for q0 in itertools.product(g, g, g):
        r = least_squares(lambda q: vec(Uf, q)[1], np.array(q0) + rng.normal(0, 0.05, 3), xtol=1e-14, ftol=1e-14)
        if np.abs(r.fun).max() > 1e-9:
            continue
        q = np.mod(r.x + 1e-6, 2 * np.pi) - 1e-6
        if any(np.abs(np.exp(1j * q) - np.exp(1j * p[0])).max() < 1e-4 for p in out):
            continue
        h = 1e-5
        J = np.array([(vec(Uf, q + h * e)[1] - vec(Uf, q - h * e)[1]) / (2 * h) for e in np.eye(3)]).T
        out.append((q, vec(Uf, q)[0], np.linalg.det(J)))
    return out


def report_nodes(name, Uf, n=9):
    ns = nodes(Uf, n)
    print(f"\n{name}: {len(ns)} isolated nodes")
    for e, lab in ((1, "eps=0 "), (-1, "eps=pi")):
        sel = [x for x in ns if np.sign(x[1]) == e]
        if len(sel) > 16:
            print("  many", lab, len(sel))
        for q, d, J in sel[:16]:
            print(f"   {lab} k/pi = {np.round(q/np.pi,4)}  det J = {J:+.4f}")
        print(f"   {lab}: + {sum(x[2]>1e-6 for x in sel)}  - {sum(x[2]<-1e-6 for x in sel)}  degenerate {sum(abs(x[2])<=1e-6 for x in sel)}")


# ---------- random finite-range unitary walks ----------
def haar(N, rng):
    z = rng.normal(size=(N, N)) + 1j * rng.normal(size=(N, N))
    q, r = np.linalg.qr(z)
    return q * (np.diag(r) / np.abs(np.diag(r)))


def random_walk(k, N, steps, rng):
    """Product of coins and conditional shifts.  Each shift moves a random projector by a random unit/diagonal hop."""
    U = np.broadcast_to(haar(N, rng), k.shape[:3] + (N, N)).copy()
    reach = np.zeros(3, int)
    for _ in range(steps):
        rank = rng.integers(1, N)
        v = haar(N, rng)[:, :rank]
        P = v @ v.conj().T
        hop = rng.integers(-1, 2, 3)
        reach += np.abs(hop)
        ph = np.exp(-1j * (k @ hop))[..., None, None]
        U = (ph * P + (np.eye(N) - P)) @ U
        U = haar(N, rng) @ U
    return U, reach


def fermi_chirality(U, eps):
    """Not used for the claim; W3 is the invariant."""


if __name__ == "__main__":
    print("=== controls on the W3 estimator ===")
    for L in (16, 24, 32, 48):
        k = grid(L)
        print(f" overlap-like m0=2, L={L}: W3 = {w3(overlap_like(k)):.6f}")
    k = grid(32)
    print(" overlap-like m0=4 (other phase, 1<..):", np.round(w3(overlap_like(k, 0.0)), 4), "(m0=0)")
    print(" overlap-like m0=5 (trivial):", np.round(w3(overlap_like(k, 5.0)), 4))
    UU = overlap_like(k)
    print(" product U.U (additivity, expect 2x):", np.round(w3(UU @ UU), 4))
    print(" product U.U^dag.split:", np.round(w3(UU @ np.conj(np.swapaxes(UU, -1, -2)) @ split_step(k)), 4))

    print("\n=== P1/P2 named strict-range walks ===")
    print(" split-step cubic W3 =", np.round(w3(split_step(k)), 10), " unitarity defect", unitarity_defect(split_step(k)))
    print(" BCC Weyl W3 =", np.round(w3(bcc_weyl(k)), 10), " unitarity defect", unitarity_defect(bcc_weyl(k)))
    report_nodes("split-step cubic", split_step)
    report_nodes("BCC Weyl walk (cubic 2pi torus = 4 copies of BCC zone)", bcc_weyl)
    report_nodes("overlap-like m0=2 (exponential tail)", overlap_like)

    print("\n=== P3 random strict-range walks ===")
    rng = np.random.default_rng(20261215)
    worst, nontriv, n = 0, 0, 0
    reaches = []
    while n < 200:
        N = int(rng.integers(2, 5))
        steps = int(rng.integers(3, 8))
        U, reach = random_walk(grid(24), N, steps, rng)
        w = w3(U)
        worst = max(worst, abs(w))
        nontriv += abs(w) > 0.5
        reaches.append(reach.max())
        n += 1
    print(f" 200 walks: max |W3| = {worst:.2e}; |W3|>0.5 in {nontriv}; max reach per axis {max(reaches)} (median {np.median(reaches)})")

    print("\n=== P4 truncating the exponential tail ===")
    L = 64
    k = grid(L)
    U = overlap_like(k)
    R = np.fft.ifftn(U, axes=(0, 1, 2))
    f = np.abs(np.fft.fftfreq(L, 1.0 / L))
    d = np.maximum.reduce(np.meshgrid(f, f, f, indexing="ij"))
    amp = np.sqrt((np.abs(R) ** 2).sum((-1, -2)) / 2)
    prev = None
    for rr in (0, 1, 2, 3, 4, 6, 8, 10, 12, 16):
        Rt = np.where((d <= rr)[..., None, None], R, 0)
        Ut = np.fft.fftn(Rt, axes=(0, 1, 2))
        out = (amp[d > rr] ** 2).sum()
        sv = np.linalg.svd(Ut, compute_uv=False)
        print(f" range {rr:2d}: max unitarity defect {unitarity_defect(Ut):.3e}  smallest singular value {sv.min():.4f}"
              f"  weight outside range {out:.3e}  amp at distance {rr} on axis {amp[rr,0,0]:.3e}")
