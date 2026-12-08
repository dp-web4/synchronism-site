"""
Level-ratio cell (PREREG-level-ratio-cell-spine-vs-correlation-length-20261208.md, committed a563cc4 before this file).
Same dynamics and intervention twin as entity_criterion_intervention.py (12-06), generalized to several level-2 window
sizes B with level 1 fixed at b = 4.  Extra B2 twins (B != 16) draw from a separate RNG stream, so with L = 64,
seed 20261206 the A/B1/B2(16)/C twins consume randomness exactly as in 12-06 (identity control).

usage: python3 level_ratio_cell.py --L 128 --seeds 20261208,20261209,20261210 --Bs 8,16,32 --out file.json
       python3 level_ratio_cell.py --identity        (L=64, seed 20261206, K=4,8, B=16)
"""
import argparse
import json
import sys
from multiprocessing import Pool

import numpy as np

D, DT, BURN = 0.1, 0.02, 200.0
b = 4
HS = (0.5, 2.0, 8.0)
KGRID = [2, 3, 4, 5, 6, 7, 8, 10, 12, 16, 24]
NSNAP = 6
GAP = 50.0


def drift(th, omega, K):
    if K == 0:
        return omega
    inf = (np.sin(np.roll(th, 1, 0) - th) + np.sin(np.roll(th, -1, 0) - th)
           + np.sin(np.roll(th, 1, 1) - th) + np.sin(np.roll(th, -1, 1) - th))
    return omega + (K / 4.0) * inf


def level1(th, L):
    nb = L // b
    u = np.exp(1j * th)
    Y1 = u.reshape(nb, b, nb, b).mean(axis=(1, 3))
    return u, Y1


def level2(Y1, L, B):
    nb, m, ns = L // b, B // b, L // B
    P = Y1 / np.maximum(np.abs(Y1), 1e-12)
    return P.reshape(ns, m, ns, m).mean(axis=(1, 3))


def scramble_units(th, rng, L):
    nb = L // b
    blk = th.reshape(nb, b, nb, b).transpose(0, 2, 1, 3).reshape(nb, nb, b * b).copy()
    for i in range(nb):
        for j in range(nb):
            blk[i, j] = blk[i, j][rng.permutation(b * b)]
    return blk.reshape(nb, nb, b, b).transpose(0, 2, 1, 3).reshape(L, L)


def swap_blocks(th, rng, L, B):
    nb, m, ns = L // b, B // b, L // B
    blk = th.reshape(nb, b, nb, b).transpose(0, 2, 1, 3).copy()
    out = blk.copy()
    for I in range(ns):
        for J in range(ns):
            cells = [(I * m + p, J * m + q) for p in range(m) for q in range(m)]
            perm = rng.permutation(len(cells))
            for k, (a1, a2) in enumerate(cells):
                s1, s2 = cells[perm[k]]
                out[a1, a2] = blk[s1, s2]
    return out.transpose(0, 2, 1, 3).reshape(L, L)


def run(args):
    K, L, seed, Bs = args
    rng0 = np.random.default_rng(seed)
    omega = rng0.standard_normal((L, L))
    th = rng0.uniform(-np.pi, np.pi, (L, L))
    rng = np.random.default_rng(seed + int(round(K * 1000)) + 99)
    rng2 = np.random.default_rng(seed + int(round(K * 1000)) + 777)
    amp = np.sqrt(2 * D * DT)
    for _ in range(int(BURN / DT)):
        th = th + DT * drift(th, omega, K) + amp * rng.standard_normal((L, L))
    acc = {h: {"d1B1": [], "d1C": [], **{f"d2B2_{B}": [] for B in Bs}, **{f"d2C_{B}": [] for B in Bs}} for h in HS}
    R1s = []
    for snap in range(NSNAP):
        for _ in range(int(GAP / DT)):
            th = th + DT * drift(th, omega, K) + amp * rng.standard_normal((L, L))
        R1s.append(float(np.abs(level1(th, L)[1]).mean()))
        twins = {"A": th.copy(), "B1": scramble_units(th, rng, L)}
        twins["B2_16"] = swap_blocks(th, rng, L, 16) if 16 in Bs else None
        twins["C"] = rng.uniform(-np.pi, np.pi, (L, L))
        for B in Bs:
            if B != 16:
                twins[f"B2_{B}"] = swap_blocks(th, rng2, L, B)
        twins = {k: v for k, v in twins.items() if v is not None}
        hi = 0
        nsteps = int(max(HS) / DT)
        for s in range(1, nsteps + 1):
            xi = amp * rng.standard_normal((L, L))
            for k in twins:
                twins[k] = twins[k] + DT * drift(twins[k], omega, K) + xi
            t = s * DT
            if hi < len(HS) and abs(t - HS[hi]) < DT / 2:
                h = HS[hi]
                l1 = {k: level1(v, L)[1] for k, v in twins.items()}
                acc[h]["d1B1"].append(np.abs(l1["B1"] - l1["A"]).mean())
                acc[h]["d1C"].append(np.abs(l1["C"] - l1["A"]).mean())
                for B in Bs:
                    Y2A = level2(l1["A"], L, B)
                    acc[h][f"d2B2_{B}"].append(np.abs(level2(l1[f"B2_{B}"], L, B) - Y2A).mean())
                    acc[h][f"d2C_{B}"].append(np.abs(level2(l1["C"], L, B) - Y2A).mean())
                hi += 1
        th = twins["A"]
    out = {"K": K, "seed": seed, "L": L, "R1": float(np.mean(R1s)), "h": {}}
    for h in HS:
        a = {k: float(np.mean(v)) for k, v in acc[h].items()}
        a["Delta1"] = a["d1B1"] / a["d1C"]
        for B in Bs:
            a[f"Delta2_{B}"] = a[f"d2B2_{B}"] / a[f"d2C_{B}"]
        out["h"][str(h)] = a
    print(f"seed={seed} K={K} done R1={out['R1']:.3f}", file=sys.stderr, flush=True)
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--L", type=int, default=128)
    ap.add_argument("--seeds", type=str, default="20261208,20261209,20261210")
    ap.add_argument("--Bs", type=str, default="8,16,32")
    ap.add_argument("--K", type=str, default=None)
    ap.add_argument("--procs", type=int, default=4)
    ap.add_argument("--out", type=str, default="level_ratio_cell_output.json")
    ap.add_argument("--identity", action="store_true")
    a = ap.parse_args()
    if a.identity:
        L, seeds, Bs, Ks = 64, [20261206], [16], [4.0, 8.0]
    else:
        L, seeds, Bs = a.L, [int(s) for s in a.seeds.split(",")], [int(x) for x in a.Bs.split(",")]
        Ks = KGRID if a.K is None else [float(x) for x in a.K.split(",")]
    jobs = [(K, L, s, Bs) for s in seeds for K in Ks]
    with Pool(a.procs) as p:
        res = p.map(run, jobs)
    res.sort(key=lambda r: (r["seed"], r["K"]))
    json.dump({"L": L, "b": b, "Bs": Bs, "seeds": seeds, "D": D, "nsnap": NSNAP, "rows": res}, open(a.out, "w"), indent=1)
    for h in HS:
        print(f"\nh = {h}")
        print(" seed      K     R1   | Delta1 | " + "  ".join(f"D2(B={B})" for B in Bs))
        for r in res:
            q = r["h"][str(h)]
            print(f"{r['seed']} {r['K']:5.1f} {r['R1']:.3f} | {q['Delta1']:.3f}  | "
                  + "  ".join(f"{q[f'Delta2_{B}']:.3f}   " for B in Bs))


if __name__ == "__main__":
    main()
