"""
08-17 §15 entity criterion on a locally coupled noisy Kuramoto lattice, two levels.
Registered in findings/PREREG-entity-criterion-two-level-kuramoto-lattice-20261206.md (commit 21f6916).

Closure  eps_l(h)   = 1/2 ln det S(Y'|Y) / det S(Y'|Y,X)          (Gaussian transfer entropy X -> Y)
Slaving  sigma_l(h) = I(X';X|Y) / I(X';X)                          (fraction of micro memory bypassing Y)
Out of sample: fit first half, score second half; per cell, mean over cells.

usage: python3 entity_criterion_lattice.py [--L 64] [--T 2000] [--out file.json] [--K 0,1,...]
"""
import argparse
import json
import sys
from multiprocessing import Pool

import numpy as np

SEED = 20261206
D = 0.1
DT = 0.02
SAMPLE_EVERY = 25          # 0.5 time units
BURN = 200.0
b, B = 4, 16
HS = (1, 4, 16)
KGRID = [0, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24]


def simulate(K, L, T):
    """Returns Y1 for all b-blocks (Tn, nb*nb) complex and unit phasors of a 2-step checkerboard of blocks
    (Tn, nsel, b*b) complex (memory: level-1 statistics use 1/4 of blocks; deviation logged in the finding)."""
    rng0 = np.random.default_rng(SEED)
    omega = rng0.standard_normal((L, L))
    th = rng0.uniform(-np.pi, np.pi, (L, L))
    rng = np.random.default_rng(SEED + int(round(K * 1000)) + 7)
    amp = np.sqrt(2 * D * DT)
    nburn = int(BURN / DT)
    nrec = int(T / DT)
    nb = L // b
    Tn = nrec // SAMPLE_EVERY
    Y1 = np.empty((Tn, nb * nb), dtype=np.complex64)
    sel = [(i, j) for i in range(0, nb, 2) for j in range(0, nb, 2)]
    Xs = np.empty((Tn, len(sel), b * b), dtype=np.complex64)
    k4 = K / 4.0
    j = 0
    for s in range(nburn + nrec):
        if K > 0:
            inf = (np.sin(np.roll(th, 1, 0) - th) + np.sin(np.roll(th, -1, 0) - th)
                   + np.sin(np.roll(th, 1, 1) - th) + np.sin(np.roll(th, -1, 1) - th))
            th = th + DT * (omega + k4 * inf) + amp * rng.standard_normal((L, L))
        else:
            th = th + DT * omega + amp * rng.standard_normal((L, L))
        if s >= nburn and (s - nburn) % SAMPLE_EVERY == 0 and j < Tn:
            u = np.exp(1j * th)
            blk = u.reshape(nb, b, nb, b).transpose(0, 2, 1, 3).reshape(nb, nb, b * b)
            Y1[j] = blk.mean(-1).reshape(-1)
            for q, (a1, a2) in enumerate(sel):
                Xs[j, q] = blk[a1, a2]
            j += 1
        if s >= nburn and (s - nburn) % SAMPLE_EVERY == 0:
            th = np.mod(th + np.pi, 2 * np.pi) - np.pi
    return Y1[:j], Xs[:j], [a1 * nb + a2 for (a1, a2) in sel]


def c2r(z):
    """complex (..., n) -> real (..., 2n)"""
    return np.concatenate([z.real, z.imag], axis=-1).astype(np.float64)


def resid_logdet(tgt, reg, ntr):
    """Out-of-sample residual covariance logdet of least-squares prediction of tgt from reg (+intercept)."""
    n = tgt.shape[0]
    if reg is None:
        A = np.ones((n, 1))
    else:
        A = np.concatenate([np.ones((n, 1)), reg], axis=1)
    beta, *_ = np.linalg.lstsq(A[:ntr], tgt[:ntr], rcond=1e-10)
    res = tgt[ntr:] - A[ntr:] @ beta
    S = np.atleast_2d(np.cov(res, rowvar=False))
    sign, ld = np.linalg.slogdet(S)
    return ld if sign > 0 else np.nan


def level_stats(Y, X, h, floor_shift=True):
    """Y: (T, ncell) complex; X: (T, ncell, m) complex. Returns per-level mean eps, floor, sigma."""
    T, nc = Y.shape
    n = T - h
    ntr = n // 2
    eps, flo, sig, iyy = [], [], [], []
    for c in range(nc):
        y0 = c2r(Y[:n, c:c + 1]); y1 = c2r(Y[h:, c:c + 1])
        x0 = c2r(X[:n, c]); x1 = c2r(X[h:, c])
        ld_0 = resid_logdet(y1, None, ntr)
        ld_r = resid_logdet(y1, y0, ntr)
        ld_f = resid_logdet(y1, np.concatenate([y0, x0], 1), ntr)
        eps.append(0.5 * (ld_r - ld_f))
        iyy.append(0.5 * (ld_0 - ld_r))
        if floor_shift:
            xs = np.roll(c2r(X[:, c]), T // 2, axis=0)[:n]
            ld_s = resid_logdet(y1, np.concatenate([y0, xs], 1), ntr)
            flo.append(0.5 * (ld_r - ld_s))
        # slaving
        a = resid_logdet(x1, None, ntr)
        bb = resid_logdet(x1, x0, ntr)
        cc = resid_logdet(x1, y0, ntr)
        dd = resid_logdet(x1, np.concatenate([y0, x0], 1), ntr)
        Ixx = 0.5 * (a - bb)
        Ixx_y = 0.5 * (cc - dd)
        sig.append(Ixx_y / Ixx if Ixx > 0 else np.nan)
    eps = np.array(eps); iyy = np.array(iyy)
    kap = eps / (iyy + eps)
    return float(np.nanmean(eps)), float(np.nanmean(flo)) if flo else None, float(np.nanmean(sig)), \
        float(np.nanstd(eps) / np.sqrt(nc)), float(np.nanmean(iyy)), float(np.nanmedian(kap))


def run_K(args):
    K, L, T = args
    Y1all, X1, selidx = simulate(K, L, T)
    Y1all = Y1all.astype(np.complex128); X1 = X1.astype(np.complex128)
    Tn = Y1all.shape[0]
    nb = L // b
    Y1 = Y1all[:, selidx]
    R1 = float(np.abs(Y1all).mean())
    # level 2: normalized block phasors as elements
    P = Y1all / np.maximum(np.abs(Y1all), 1e-12)
    P = P.reshape(Tn, nb, nb)
    m = B // b
    ns = L // B
    X2 = P.reshape(Tn, ns, m, ns, m).transpose(0, 1, 3, 2, 4).reshape(Tn, ns * ns, m * m)
    Y2 = X2.mean(-1)
    R2 = float(np.abs(Y2).mean())
    # amplitude-weighted super-block order parameter of units (secondary, reported only)
    Rsb = float(np.abs(Y1all.reshape(Tn, ns, m, ns, m).mean(axis=(2, 4))).mean())
    out = {"K": K, "R1": R1, "R2": R2, "R_superblock_units": Rsb, "h": {}}
    for h in HS:
        e1, f1, s1, se1, i1, k1 = level_stats(Y1, X1, h)
        e2, f2, s2, se2, i2, k2 = level_stats(Y2, X2, h)
        out["h"][str(h)] = {"eps1": e1, "floor1": f1, "sigma1": s1, "eps1_se": se1, "Iyy1": i1, "kappa1": k1,
                            "eps2": e2, "floor2": f2, "sigma2": s2, "eps2_se": se2, "Iyy2": i2, "kappa2": k2}
    print(f"K={K} done R1={R1:.3f} R2={R2:.3f}", file=sys.stderr, flush=True)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--L", type=int, default=64)
    ap.add_argument("--T", type=float, default=8000.0)
    ap.add_argument("--K", type=str, default=None)
    ap.add_argument("--procs", type=int, default=4)
    ap.add_argument("--out", type=str, default="entity_criterion_lattice_output.json")
    a = ap.parse_args()
    Ks = KGRID if a.K is None else [float(x) for x in a.K.split(",")]
    with Pool(a.procs) as pool:
        res = pool.map(run_K, [(K, a.L, a.T) for K in Ks])
    res.sort(key=lambda r: r["K"])
    with open(a.out, "w") as f:
        json.dump({"L": a.L, "T": a.T, "D": D, "dt": DT, "b": b, "B": B, "seed": SEED, "rows": res}, f, indent=1)
    for h in HS:
        print(f"\nh = {h} samples ({h*0.5} time units)")
        print(" K     R1    R2   | eps1   floor1  Iyy1  kap1  sig1 | eps2   floor2  Iyy2  kap2  sig2")
        for r in res:
            q = r["h"][str(h)]
            print(f"{r['K']:5.1f} {r['R1']:.3f} {r['R2']:.3f} | {q['eps1']:+.4f} {q['floor1']:+.4f} {q['Iyy1']:.3f} "
                  f"{q['kappa1']:+.3f} {q['sigma1']:+.3f} | {q['eps2']:+.4f} {q['floor2']:+.4f} {q['Iyy2']:.3f} "
                  f"{q['kappa2']:+.3f} {q['sigma2']:+.3f}")


if __name__ == "__main__":
    main()
