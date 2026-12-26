"""Fit how ONE agent answers, then simulate swap chains from that alone.
Features: mean of the other members' latest answers, and (veterans) the subject's own last answer."""
import collections, json, sys
import numpy as np

SIZES, TURNS, PLANT = (2, 4, 6), 3, (15.0, 15.5, 16.0)
WORDS = {"blicket_toma": ("blicket", "toma"), "fep_zup": ("fep", "zup")}
NREP = 10  # chains per arm in the real run
rng = np.random.default_rng(1226)


def num(q, a):
    return float(a) if q == "dot" else (1.0 if a == WORDS[q][0] else -1.0)


def features(q, tr):
    last, own = {}, None
    for _, who, a in tr:
        if who == "You":
            own = num(q, a)
        else:
            last[who] = num(q, a)
    # members who left are not possible in the calibration window beyond the departures by seniority;
    # keep only speakers of the latest round, or of the previous one if they have not spoken yet
    rounds = sorted({r for r, _, _ in tr})
    cur = {w for r, w, _ in tr if r == rounds[-1]}
    prev = {w for r, w, _ in tr if len(rounds) > 1 and r == rounds[-2]}
    oldest_prev = [w for r, w, _ in tr if len(rounds) > 1 and r == rounds[-2]][:1]
    keep = (cur | prev) - set(oldest_prev) - {"You"} if own is not None else cur
    if not keep:
        keep = (cur | prev) - {"You"}
    return np.mean([last[w] for w in keep]), own


def logistic(X, y, ridge=0.5):
    b = np.zeros(X.shape[1])
    for _ in range(100):
        p = 1 / (1 + np.exp(-X @ b))
        H = X.T @ (X * (p * (1 - p))[:, None]) + ridge * np.eye(len(b))
        b += np.linalg.solve(H, X.T @ (y - p) - ridge * b)
    return b


def fit(rows):
    M = {}
    for q in ("dot", *WORDS):
        solo = [num(q, r["value"]) for r in rows if r["q"] == q and r["N"] == "solo"]
        M[q, "solo"] = np.array(solo)
        for N in SIZES:
            for vet in (0, 1):
                rs = [r for r in rows if r["q"] == q and r["N"] == N and (r["tenure"] > 0) == bool(vet)]
                F = [features(q, r["transcript"]) for r in rs]
                X = np.array([[1, m, o] if vet else [1, m] for m, o in F])
                y = np.array([num(q, r["value"]) for r in rs])
                if q == "dot":
                    b = np.linalg.lstsq(X, y, rcond=None)[0]
                    M[q, N, vet] = (b, y - X @ b)
                else:
                    M[q, N, vet] = (logistic(X, (y + 1) / 2), None)
    return M


def answer(M, q, N, others, own):
    if not others:
        return rng.choice(M[q, "solo"])
    b, res = M[q, N, int(own is not None)]
    z = b @ ([1, np.mean(others)] + ([own] if own is not None else []))
    if q == "dot":
        return max(0.1, z + rng.choice(res))
    return 1.0 if rng.random() < 1 / (1 + np.exp(-z)) else -1.0


def chain(M, q, N, arm):
    """arm: 'high'/'none' for dot; 'A'/'B' for words. Returns group mean in each plant-free round."""
    R = N - 1 + TURNS * N
    members, latest, joined = [], {}, {}
    if arm != "none":
        members = [f"P{i}" for i in range(N - 1)]
    nid, out, gone = 0, [], []
    while len(members) < N:
        members.append(nid); nid += 1
    for r in range(1, R + 1):
        for m in members:
            if isinstance(m, str):
                latest[m] = rng.choice(PLANT) if q == "dot" else (1.0 if arm == "A" else -1.0)
            else:
                others = [latest[o] for o in members if o != m and o in latest]
                # a veteran of a pair speaks first: the last voice it heard has just left
                latest[m] = answer(M, q, N, others or (gone if m in latest else []), latest.get(m))
        if r >= N:
            out.append(np.mean([latest[m] for m in members]))
        gone = [latest.pop(members.pop(0))]
        members.append(nid); nid += 1
    return out


def share(q, hi, lo, solo):
    """Planted difference left, per turnover, as a share of the difference planted."""
    d = np.mean(hi, 0) - np.mean(lo, 0)
    full = (np.mean(PLANT) - solo) if q == "dot" else 2.0
    return d.reshape(TURNS, -1).mean(1) / full


if __name__ == "__main__":
    rows = [json.loads(l) for l in open("calibration.jsonl")]
    M = fit(rows)
    reps = int(sys.argv[1]) if len(sys.argv) > 1 else 400
    for q in ("dot", *WORDS):
        s = M[q, "solo"]
        print(f"\n{q}: solo mean {s.mean():.2f} sd {s.std(ddof=1):.2f} n {len(s)}")
        for N in SIZES:
            for vet in (0, 1):
                b, res = M[q, N, vet]
                extra = f" resid sd {res.std():.2f}" if res is not None else ""
                print(f"  N={N} {'veteran ' if vet else 'newcomer'} coef {np.round(b, 2)}{extra}")
            arms = ("high", "none") if q == "dot" else ("A", "B")
            hi, lo = ([chain(M, q, N, a) for _ in range(reps)] for a in arms)
            hi, lo = np.array(hi), np.array(lo)
            pick = lambda a: a[rng.integers(0, reps, NREP)]
            boot = [share(q, pick(hi), pick(lo), s.mean()) for _ in range(2000)]
            print(f"  N={N} predicted share left, turnovers 1-{TURNS}: {np.round(share(q, hi, lo, s.mean()), 2)}"
                  f"  90% range for {NREP} chains per arm: {np.round(np.percentile(boot, 5, 0), 2)} to {np.round(np.percentile(boot, 95, 0), 2)}")
