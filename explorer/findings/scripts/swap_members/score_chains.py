"""Score the registered stakes S1-S5. Unit of resampling: the whole group."""
import json, re
import numpy as np
from predict_from_parts import num

rng = np.random.default_rng(26)
B, TURNS, SOLO = 5000, 3, 5.21
ARMS = {"dot": ("high", "none"), "blicket_toma": ("blicket", "toma"), "fep_zup": ("fep", "zup")}
D = [json.loads(l) for l in open("chains.jsonl")]


def blocks(d):
    """Group mean per plant-free turnover."""
    N, by = d["N"], {}
    for r, _, a in d["log"]:
        by.setdefault(r, []).append(num(d["q"], a))
    x = np.array([np.mean(by[r]) for r in sorted(by) if r >= N])
    assert len(x) == TURNS * N
    return x.reshape(TURNS, N).mean(1)


def arms(q, N):
    return [np.array([blocks(d) for d in D if (d["q"], d["N"], d["arm"]) == (q, N, a)]) for a in ARMS[q]]


def full(q):
    return 15.5 - SOLO if q == "dot" else 2.0


def boot(q, N):
    h, l = arms(q, N)
    i, j = rng.integers(0, len(h), (B, len(h))), rng.integers(0, len(l), (B, len(l)))
    return (h[i].mean(1) - l[j].mean(1)) / full(q)


pred = {}
cur = None
for line in open("predict_from_parts_output.txt"):
    if m := re.match(r"(\w+): solo", line):
        cur = m[1]
    if "predicted" in line:
        N = int(re.search(r"N=(\d)", line)[1])
        v = [[float(x) for x in g.split()] for g in re.findall(r"\[([^\]]+)\]", line)]
        pred[cur, N] = v

if __name__ == "__main__":
    print("chains", len(D), "calls", sum(d["n_calls"] for d in D), "cost", round(sum(d["cost"] for d in D), 2),
          "models", {m for d in D for m in d["models"]})
    inside, miss, bs = 0, [], {}
    for q, N in [(q, N) for q in ("dot", "blicket_toma") for N in (2, 4, 6)] + [("fep_zup", 2)]:
        h, l = arms(q, N)
        s = (h.mean(0) - l.mean(0)) / full(q)
        b = bs[q, N] = boot(q, N)
        lo, hi = np.percentile(b, [2.5, 97.5], 0)
        p, plo, phi = pred[q, N]
        print(f"\n{q} N={N} groups {len(h)}+{len(l)}; arm means {h.mean(0).round(2)} | {l.mean(0).round(2)}")
        for t in range(TURNS):
            ok = plo[t] <= round(s[t], 2) <= phi[t]
            inside += ok
            if not ok:
                miss.append((q, N, t + 1, "more" if s[t] > phi[t] else "less"))
            print(f"  turnover {t+1}: share left {s[t]:.2f} [{lo[t]:.2f}, {hi[t]:.2f}]  predicted {p[t]} [{plo[t]}, {phi[t]}] {'in' if ok else 'OUT'}")
    ci = lambda x: np.percentile(x, [2.5, 97.5]).round(3)
    print("\nS1 number N=6 turnover 2 interval", ci(bs["dot", 6][:, 1]))
    print("S2 6-4", ci(bs["dot", 6][:, 1] - bs["dot", 4][:, 1]), "4-2", ci(bs["dot", 4][:, 1] - bs["dot", 2][:, 1]),
          "6-2", ci(bs["dot", 6][:, 1] - bs["dot", 2][:, 1]))
    print("S3 cells inside", inside, "of 21; misses", miss)
    print("S4 word-number N=6 turnover 3", ci(bs["blicket_toma", 6][:, 2] - bs["dot", 6][:, 2]))
