"""
Post hoc mechanism check (not registered): does the B2 block swap leave level 2 partly open at high K because it
creates topological defects (vortices) that the twin carries for a long time?
Also removes the one global relative rotation (Goldstone mode) before scoring.
Counts plaquette winding numbers in twin A and twin B2 at h = 0, 0.5, 2, 8, 32, and d2(B2)/d2(C) out to h = 32.
"""
import numpy as np
import entity_criterion_intervention as ei


def vortices(th):
    def w(a):
        return (a + np.pi) % (2 * np.pi) - np.pi
    d1 = w(np.roll(th, -1, 1) - th)
    d2 = w(np.roll(np.roll(th, -1, 1), -1, 0) - np.roll(th, -1, 1))
    d3 = w(np.roll(th, -1, 0) - np.roll(np.roll(th, -1, 1), -1, 0))
    d4 = w(th - np.roll(th, -1, 0))
    q = np.rint((d1 + d2 + d3 + d4) / (2 * np.pi))
    return int(np.abs(q).sum())


def torus_winding(th):
    """Mean over rows (cols) of the net phase winding around the torus along x (y), in units of 2 pi."""
    def w(a):
        return (a + np.pi) % (2 * np.pi) - np.pi
    wx = np.rint(w(np.roll(th, -1, 1) - th).sum(1) / (2 * np.pi))
    wy = np.rint(w(np.roll(th, -1, 0) - th).sum(0) / (2 * np.pi))
    return np.concatenate([wx, wy])


def run(K, nsnap=4):
    L, DT = ei.L, ei.DT
    rng0 = np.random.default_rng(ei.SEED)
    omega = rng0.standard_normal((L, L))
    th = rng0.uniform(-np.pi, np.pi, (L, L))
    rng = np.random.default_rng(ei.SEED + int(round(K * 1000)) + 99)
    amp = np.sqrt(2 * ei.D * DT)
    for _ in range(int(ei.BURN / DT)):
        th = th + DT * ei.drift(th, omega, K) + amp * rng.standard_normal((L, L))
    marks = [0.0, 0.5, 2.0, 8.0, 32.0]
    rows = {m: [] for m in marks}
    wins = {}
    for _ in range(nsnap):
        for _ in range(int(ei.GAP / DT)):
            th = th + DT * ei.drift(th, omega, K) + amp * rng.standard_normal((L, L))
        tw = {"A": th.copy(), "B2": ei.swap_blocks(th, rng), "C": rng.uniform(-np.pi, np.pi, (L, L))}
        s = 0
        for m in marks:
            while s * DT < m - DT / 2:
                xi = amp * rng.standard_normal((L, L))
                for k in tw:
                    tw[k] = tw[k] + DT * ei.drift(tw[k], omega, K) + xi
                s += 1
            Y2 = {k: ei.levels(v)[2] for k, v in tw.items()}
            # remove the single global relative rotation between twin and original (Goldstone direction)
            phi = np.angle(np.sum(np.exp(1j * (tw["B2"] - tw["A"]))))
            rot = np.abs(Y2["B2"] * np.exp(-1j * phi) - Y2["A"]).mean() / np.abs(Y2["C"] - Y2["A"]).mean()
            wdiff = float(np.mean(torus_winding(tw["B2"]) != torus_winding(tw["A"])))
            wins.setdefault(m, []).append(wdiff)
            rows[m].append((vortices(tw["A"]), vortices(tw["B2"]),
                            np.abs(Y2["B2"] - Y2["A"]).mean() / np.abs(Y2["C"] - Y2["A"]).mean(), rot, abs(phi)))
        th = tw["A"]
    print(f"K={K}")
    for m in marks:
        a = np.array(rows[m])
        print(f"  h={m:5.1f}  vortices A={a[:,0].mean():7.1f}  B2={a[:,1].mean():7.1f}  Delta2={a[:,2].mean():.3f}"
              f"  Delta2_globalrot_removed={a[:,3].mean():.3f}  |phi|={a[:,4].mean():.3f} rad"
              f"  frac rows/cols with changed torus winding={np.mean(wins[m]):.3f}")


if __name__ == "__main__":
    for K in (6, 12, 24):
        run(K)
