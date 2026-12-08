"""
Post hoc companion to level_ratio_cell.py (not registered): the phase-correlation length xi(K) and window order
R(w) on the same lattice and seed, so the rival's "one correlation length crossing nested windows" can be read off.
C(r) = |< exp(i(theta_x - theta_{x+r})) >| along both axes, averaged over sites and 6 snapshots.
xi = smallest r with C(r) < 1/2 (reported as > L/2 if never).
"""
import json
import sys
from multiprocessing import Pool

import numpy as np

D, DT, BURN, NSNAP, GAP = 0.1, 0.02, 200.0, 6, 50.0
L = 128
KGRID = [2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 24]
WS = (4, 8, 16, 32)


def drift(th, omega, K):
    inf = (np.sin(np.roll(th, 1, 0) - th) + np.sin(np.roll(th, -1, 0) - th)
           + np.sin(np.roll(th, 1, 1) - th) + np.sin(np.roll(th, -1, 1) - th))
    return omega + (K / 4.0) * inf


def run(args):
    K, seed = args
    rng0 = np.random.default_rng(seed)
    omega = rng0.standard_normal((L, L))
    th = rng0.uniform(-np.pi, np.pi, (L, L))
    rng = np.random.default_rng(seed + int(round(K * 1000)) + 99)
    amp = np.sqrt(2 * D * DT)
    for _ in range(int(BURN / DT)):
        th = th + DT * drift(th, omega, K) + amp * rng.standard_normal((L, L))
    C = np.zeros(L // 2 + 1)
    Rw = {w: [] for w in WS}
    for _ in range(NSNAP):
        for _ in range(int(GAP / DT)):
            th = th + DT * drift(th, omega, K) + amp * rng.standard_normal((L, L))
        u = np.exp(1j * th)
        for r in range(L // 2 + 1):
            c = 0.5 * (np.abs(np.mean(u * np.conj(np.roll(u, r, 0)))) + np.abs(np.mean(u * np.conj(np.roll(u, r, 1)))))
            C[r] += c / NSNAP
        for w in WS:
            n = L // w
            Rw[w].append(float(np.abs(u.reshape(n, w, n, w).mean(axis=(1, 3))).mean()))
    below = np.where(C < 0.5)[0]
    xi = int(below[0]) if below.size else None
    out = {"K": K, "seed": seed, "xi": xi, "C": [float(x) for x in C[:33]], "Rw": {str(w): float(np.mean(v)) for w, v in Rw.items()}}
    print(f"xi seed={seed} K={K} xi={xi}", file=sys.stderr, flush=True)
    return out


def main():
    seed = int(sys.argv[1]) if len(sys.argv) > 1 else 20261208
    with Pool(2) as p:
        res = p.map(run, [(K, seed) for K in KGRID])
    json.dump(res, open("level_ratio_xi_output.json", "w"), indent=1)
    print("  K    xi   C(4)  C(8)  C(16) C(32) |  R(4)  R(8)  R(16) R(32)")
    for r in res:
        c = r["C"]
        print(f"{r['K']:4.0f} {str(r['xi']):>5} {c[4]:.3f} {c[8]:.3f} {c[16]:.3f} {c[32]:.3f} | "
              + " ".join(f"{r['Rw'][str(w)]:.3f}" for w in WS))


if __name__ == "__main__":
    main()
