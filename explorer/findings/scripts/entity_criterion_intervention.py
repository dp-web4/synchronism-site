"""
Interventional version of the 08-17 §15 closure test (PREREG amendment A2, 2026-12-06).

Same lattice as entity_criterion_lattice.py. After burn-in, at a snapshot, three twins run with IDENTICAL noise:
  A   original state
  B1  units permuted at random within every 4x4 block  -> every Y1 unchanged (hence Y2 unchanged)
  B2  whole 4x4 block phase patterns permuted among the 16 blocks of each 16x16 super-block
      (frequencies stay on their sites)                 -> every Y2 unchanged, X2 rearranged
  C   all phases redrawn uniformly                      -> positive control: full reset
Divergence d_l^V(h) = mean over cells |Y_l^V(t0+h) - Y_l^A(t0+h)|.
Interventional closure index  Delta1(h) = d1^B1/d1^C,  Delta2(h) = d2^B2/d2^C   (0 = macro future blind to the change)
Micro relaxation (slaving)    m^B1(h)  = mean unit |e^{i th^B1} - e^{i th^A}|  /  same for C
"""
import json
import sys
from multiprocessing import Pool

import numpy as np

SEED = 20261206
D, DT, BURN = 0.1, 0.02, 200.0
L, b, B = 64, 4, 16
HS = (0.5, 2.0, 8.0)
KGRID = [0, 0.5, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24]
NSNAP = 6
GAP = 50.0


def drift(th, omega, K):
    if K == 0:
        return omega
    inf = (np.sin(np.roll(th, 1, 0) - th) + np.sin(np.roll(th, -1, 0) - th)
           + np.sin(np.roll(th, 1, 1) - th) + np.sin(np.roll(th, -1, 1) - th))
    return omega + (K / 4.0) * inf


def levels(th):
    nb, m, ns = L // b, B // b, L // B
    u = np.exp(1j * th)
    Y1 = u.reshape(nb, b, nb, b).mean(axis=(1, 3))
    P = Y1 / np.maximum(np.abs(Y1), 1e-12)
    Y2 = P.reshape(ns, m, ns, m).mean(axis=(1, 3))
    return u, Y1, Y2


def scramble_units(th, rng):
    nb = L // b
    blk = th.reshape(nb, b, nb, b).transpose(0, 2, 1, 3).reshape(nb, nb, b * b).copy()
    for i in range(nb):
        for j in range(nb):
            blk[i, j] = blk[i, j][rng.permutation(b * b)]
    return blk.reshape(nb, nb, b, b).transpose(0, 2, 1, 3).reshape(L, L)


def swap_blocks(th, rng):
    nb, m, ns = L // b, B // b, L // B
    blk = th.reshape(nb, b, nb, b).transpose(0, 2, 1, 3).copy()  # (nb, nb, b, b)
    out = blk.copy()
    for I in range(ns):
        for J in range(ns):
            cells = [(I * m + p, J * m + q) for p in range(m) for q in range(m)]
            perm = rng.permutation(len(cells))
            for k, (a1, a2) in enumerate(cells):
                s1, s2 = cells[perm[k]]
                out[a1, a2] = blk[s1, s2]
    return out.transpose(0, 2, 1, 3).reshape(L, L)


def run_K(K):
    rng0 = np.random.default_rng(SEED)
    omega = rng0.standard_normal((L, L))
    th = rng0.uniform(-np.pi, np.pi, (L, L))
    rng = np.random.default_rng(SEED + int(round(K * 1000)) + 99)
    amp = np.sqrt(2 * D * DT)
    for _ in range(int(BURN / DT)):
        th = th + DT * drift(th, omega, K) + amp * rng.standard_normal((L, L))
    acc = {h: {"d1B1": [], "d1C": [], "d2B2": [], "d2C": [], "mB1": [], "mC": [], "d2B1": []} for h in HS}
    R1s = []
    for snap in range(NSNAP):
        for _ in range(int(GAP / DT)):
            th = th + DT * drift(th, omega, K) + amp * rng.standard_normal((L, L))
        R1s.append(float(np.abs(levels(th)[1]).mean()))
        twins = {"A": th.copy(), "B1": scramble_units(th, rng), "B2": swap_blocks(th, rng),
                 "C": rng.uniform(-np.pi, np.pi, (L, L))}
        t, hi = 0.0, 0
        nsteps = int(max(HS) / DT)
        for s in range(1, nsteps + 1):
            xi = amp * rng.standard_normal((L, L))
            for k in twins:
                twins[k] = twins[k] + DT * drift(twins[k], omega, K) + xi
            t = s * DT
            if hi < len(HS) and abs(t - HS[hi]) < DT / 2:
                h = HS[hi]
                lv = {k: levels(v) for k, v in twins.items()}
                uA, Y1A, Y2A = lv["A"]
                acc[h]["d1B1"].append(np.abs(lv["B1"][1] - Y1A).mean())
                acc[h]["d1C"].append(np.abs(lv["C"][1] - Y1A).mean())
                acc[h]["d2B2"].append(np.abs(lv["B2"][2] - Y2A).mean())
                acc[h]["d2B1"].append(np.abs(lv["B1"][2] - Y2A).mean())
                acc[h]["d2C"].append(np.abs(lv["C"][2] - Y2A).mean())
                acc[h]["mB1"].append(np.abs(lv["B1"][0] - uA).mean())
                acc[h]["mC"].append(np.abs(lv["C"][0] - uA).mean())
                hi += 1
        # continue the original trajectory from A (twins discarded)
        th = twins["A"]
    out = {"K": K, "R1": float(np.mean(R1s)), "h": {}}
    for h in HS:
        a = {k: float(np.mean(v)) for k, v in acc[h].items()}
        a["Delta1"] = a["d1B1"] / a["d1C"]
        a["Delta2"] = a["d2B2"] / a["d2C"]
        a["Delta2_unitscramble"] = a["d2B1"] / a["d2C"]
        a["micro_relax"] = a["mB1"] / a["mC"]
        out["h"][str(h)] = a
    print(f"K={K} done", file=sys.stderr, flush=True)
    return out


def main():
    Ks = KGRID if len(sys.argv) < 2 else [float(x) for x in sys.argv[1].split(",")]
    with Pool(4) as p:
        res = p.map(run_K, Ks)
    res.sort(key=lambda r: r["K"])
    json.dump({"L": L, "D": D, "nsnap": NSNAP, "rows": res}, open("entity_criterion_intervention_output.json", "w"), indent=1)
    for h in HS:
        print(f"\nh = {h}")
        print("  K     R1   | Delta1  Delta2  Delta2(unit-scramble)  micro_relax | d1C   d2C")
        for r in res:
            q = r["h"][str(h)]
            print(f"{r['K']:5.1f} {r['R1']:.3f} | {q['Delta1']:.3f}  {q['Delta2']:.3f}  {q['Delta2_unitscramble']:.3f}"
                  f"                {q['micro_relax']:.3f} | {q['d1C']:.3f} {q['d2C']:.3f}")


if __name__ == "__main__":
    main()
