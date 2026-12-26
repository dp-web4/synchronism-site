"""POST HOC: single groups, dissent counts, spread between groups."""
import json
import numpy as np
from predict_from_parts import num, fit, chain
import predict_from_parts as P
D = [json.loads(l) for l in open("chains.jsonl")]
def rounds(d):
    by = {}
    for r, m, a in d["log"]:
        by.setdefault(r, []).append(num(d["q"], a))
    return np.array([np.mean(by[r]) for r in sorted(by) if r >= d["N"]]), by
cal = [json.loads(l) for l in open("calibration.jsonl")]
M = fit(cal)
for N in (2, 4, 6):
    for arm in ("high", "none"):
        T = np.array([rounds(d)[0] for d in D if (d["q"], d["N"], d["arm"]) == ("dot", N, arm)])
        S = np.array([chain(M, "dot", N, arm) for _ in range(300)])
        print(f"dot N={N} {arm}: last-turnover group means {np.sort(T[:, -N:].mean(1)).round(1)}  sd {T[:, -N:].mean(1).std(ddof=1):.2f} (simulated {S[:, -N:].mean(1).std():.2f})")
        if N == 6:
            print("   round means", T.mean(0).round(1))
            for t in T[:10]: print("   ", t.round(1))
for q in ("blicket_toma", "fep_zup"):
    for N in (2, 4, 6):
        ds = [d for d in D if d["q"] == q and d["N"] == N]
        if not ds: continue
        real = dis = flips = 0
        for d in ds:
            for r, m, a in d["log"]:
                if m not in d["plants"]:
                    real += 1; dis += a != d["arm"]
            flips += np.sign(rounds(d)[0][-1]) != num(q, d["arm"])
        print(q, N, "real answers", real, "not the planted word", dis, "| groups not unanimous for it at the end", flips, "of", len(ds))
        print("   by arm:", {a: sum(rounds(d)[0][-1] == num(q, a) for d in ds if d["arm"] == a) for a in sorted({d["arm"] for d in ds})}, "of 10 still unanimous for the planted word")
