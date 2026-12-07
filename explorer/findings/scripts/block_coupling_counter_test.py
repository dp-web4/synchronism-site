"""
Block-coupling counter-test (PREREG-block-coupling-counter-test-20261207.md, commit 6981bef).

Same lattice, seeds, twins and measures as entity_criterion_intervention.py (12-06 A2), plus a block term
F_i(K_B) of one of three designs, coupling each 4x4 block to its 4 nearest-neighbour blocks:
  R  rigid:       every unit of block b gets (K_B/4) sum_b' sin(psi_b' - psi_b)       (collective mode only)
  P  phase field: unit j of block b gets     (K_B/4) sum_b' sin(psi_b' - theta_j)
  M  mean field:  unit j of block b gets     (K_B/4) sum_b' Im(Y1_b' exp(-i theta_j))
Extra measures: Delta1mod (modulus-only level-1 closure), R2 = <|Y2|>.

usage: python3 block_coupling_counter_test.py [designs] [Ks] [KBs]    e.g.  R,P,M 0,2 0,0.5,1,2,4,8,16,32
"""
import json
import sys
from multiprocessing import Pool

import numpy as np

SEED = 20261206
D, DT, BURN = 0.1, 0.02, 200.0
L, b, B = 64, 4, 16
NB = L // b
HS = (0.5, 2.0, 8.0)
NSNAP = 6
GAP = 50.0


def up(x):
    return np.repeat(np.repeat(x, b, 0), b, 1)


def nnsum(z):
    return np.roll(z, 1, 0) + np.roll(z, -1, 0) + np.roll(z, 1, 1) + np.roll(z, -1, 1)


def drift(th, omega, K, design, KB):
    out = omega
    if K != 0:
        inf = (np.sin(np.roll(th, 1, 0) - th) + np.sin(np.roll(th, -1, 0) - th)
               + np.sin(np.roll(th, 1, 1) - th) + np.sin(np.roll(th, -1, 1) - th))
        out = out + (K / 4.0) * inf
    if KB != 0:
        u = np.exp(1j * th)
        Y1 = u.reshape(NB, b, NB, b).mean(axis=(1, 3))
        if design == "R":
            psi = np.angle(Y1)
            rate = (np.sin(np.roll(psi, 1, 0) - psi) + np.sin(np.roll(psi, -1, 0) - psi)
                    + np.sin(np.roll(psi, 1, 1) - psi) + np.sin(np.roll(psi, -1, 1) - psi))
            out = out + (KB / 4.0) * up(rate)
        elif design == "P":
            S = nnsum(Y1 / np.maximum(np.abs(Y1), 1e-12))
            out = out + (KB / 4.0) * np.imag(up(S) * np.conj(u))
        elif design == "M":
            S = nnsum(Y1)
            out = out + (KB / 4.0) * np.imag(up(S) * np.conj(u))
        else:
            raise ValueError(design)
    return out


def levels(th):
    m, ns = B // b, L // B
    u = np.exp(1j * th)
    Y1 = u.reshape(NB, b, NB, b).mean(axis=(1, 3))
    P = Y1 / np.maximum(np.abs(Y1), 1e-12)
    Y2 = P.reshape(ns, m, ns, m).mean(axis=(1, 3))
    return u, Y1, Y2


def scramble_units(th, rng):
    blk = th.reshape(NB, b, NB, b).transpose(0, 2, 1, 3).reshape(NB, NB, b * b).copy()
    for i in range(NB):
        for j in range(NB):
            blk[i, j] = blk[i, j][rng.permutation(b * b)]
    return blk.reshape(NB, NB, b, b).transpose(0, 2, 1, 3).reshape(L, L)


def swap_blocks(th, rng):
    m, ns = B // b, L // B
    blk = th.reshape(NB, b, NB, b).transpose(0, 2, 1, 3).copy()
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
    design, K, KB = args
    rng0 = np.random.default_rng(SEED)
    omega = rng0.standard_normal((L, L))
    th = rng0.uniform(-np.pi, np.pi, (L, L))
    rng = np.random.default_rng(SEED + int(round(K * 1000)) + 99)   # same stream as 12-06 A2
    amp = np.sqrt(2 * D * DT)
    f = lambda x: drift(x, omega, K, design, KB)
    for _ in range(int(BURN / DT)):
        th = th + DT * f(th) + amp * rng.standard_normal((L, L))
    keys = ["d1B1", "d1C", "m1B1", "m1C", "d2B2", "d2C", "mB1", "mC"]
    acc = {h: {k: [] for k in keys} for h in HS}
    R1s, R2s = [], []
    for snap in range(NSNAP):
        for _ in range(int(GAP / DT)):
            th = th + DT * f(th) + amp * rng.standard_normal((L, L))
        _, Y1, Y2 = levels(th)
        R1s.append(float(np.abs(Y1).mean()))
        R2s.append(float(np.abs(Y2).mean()))
        twins = {"A": th.copy(), "B1": scramble_units(th, rng), "B2": swap_blocks(th, rng),
                 "C": rng.uniform(-np.pi, np.pi, (L, L))}
        hi = 0
        nsteps = int(max(HS) / DT)
        for s in range(1, nsteps + 1):
            xi = amp * rng.standard_normal((L, L))
            for k in twins:
                twins[k] = twins[k] + DT * f(twins[k]) + xi
            t = s * DT
            if hi < len(HS) and abs(t - HS[hi]) < DT / 2:
                h = HS[hi]
                lv = {k: levels(v) for k, v in twins.items()}
                uA, Y1A, Y2A = lv["A"]
                acc[h]["d1B1"].append(np.abs(lv["B1"][1] - Y1A).mean())
                acc[h]["d1C"].append(np.abs(lv["C"][1] - Y1A).mean())
                acc[h]["m1B1"].append(np.abs(np.abs(lv["B1"][1]) - np.abs(Y1A)).mean())
                acc[h]["m1C"].append(np.abs(np.abs(lv["C"][1]) - np.abs(Y1A)).mean())
                acc[h]["d2B2"].append(np.abs(lv["B2"][2] - Y2A).mean())
                acc[h]["d2C"].append(np.abs(lv["C"][2] - Y2A).mean())
                acc[h]["mB1"].append(np.abs(lv["B1"][0] - uA).mean())
                acc[h]["mC"].append(np.abs(lv["C"][0] - uA).mean())
                hi += 1
        th = twins["A"]
    out = {"design": design, "K": K, "KB": KB, "R1": float(np.mean(R1s)), "R2": float(np.mean(R2s)), "h": {}}
    for h in HS:
        a = {k: float(np.mean(v)) for k, v in acc[h].items()}
        a["Delta1"] = a["d1B1"] / a["d1C"]
        a["Delta1mod"] = a["m1B1"] / a["m1C"]
        a["Delta2"] = a["d2B2"] / a["d2C"]
        a["micro_relax"] = a["mB1"] / a["mC"]
        out["h"][str(h)] = a
    print(f"{design} K={K} KB={KB} done R1={out['R1']:.3f}", file=sys.stderr, flush=True)
    return out


def main():
    designs = (sys.argv[1] if len(sys.argv) > 1 else "R,P,M").split(",")
    Ks = [float(x) for x in (sys.argv[2] if len(sys.argv) > 2 else "0,2").split(",")]
    KBs = [float(x) for x in (sys.argv[3] if len(sys.argv) > 3 else "0,0.5,1,2,4,8,16,32").split(",")]
    tag = sys.argv[4] if len(sys.argv) > 4 else "output"
    jobs = []
    for K in Ks:
        if 0.0 in KBs:
            jobs.append(("R", K, 0.0))
        for d in designs:
            for KB in KBs:
                if KB != 0:
                    jobs.append((d, K, KB))
    with Pool(4) as p:
        res = p.map(run, jobs, chunksize=1)
    json.dump({"L": L, "D": D, "nsnap": NSNAP, "rows": res},
              open(f"block_coupling_counter_test_{tag}.json", "w"), indent=1)
    for h in HS:
        print(f"\nh = {h}")
        print(" des   K    KB    R1    R2   | Delta1 Delta1mod Delta2  micro")
        for r in res:
            q = r["h"][str(h)]
            print(f"  {r['design']}  {r['K']:4.1f} {r['KB']:5.1f}  {r['R1']:.3f} {r['R2']:.3f} | {q['Delta1']:.3f}  "
                  f"{q['Delta1mod']:.3f}    {q['Delta2']:.3f}  {q['micro_relax']:.3f}")


if __name__ == "__main__":
    main()
