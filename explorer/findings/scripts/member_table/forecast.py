"""Forecast groups from single-agent answers only. Three forecasts, from least to most measured:
  alone   the group ends on what one agent says alone
  copy    each newcomer repeats a random voice with probability c, else answers as if alone (c fitted to the table)
  table   each newcomer answers as single agents did in the most similar windows we measured
Writes forecast.json."""
import collections, glob, json, math, random

K, STEPS, LAST, NN, SIMS = 4, 40, 16, 8, 1000
WORDS = {"smell", "coin", "shape", "pebble"}


def load(q):
    """All single-agent answers to this question: the table plus the two pilots."""
    rows = [json.loads(l) for l in open(f"table_{q}.jsonl")]
    return rows + [dict(json.loads(l), stage="pilot") for fn in ("pilot.jsonl", "pilot2.jsonl") for l in open(fn)
                   if json.loads(l)["q"] == q]


def dist(q, a, b):
    if q in WORDS:
        return K - sum((collections.Counter(a) & collections.Counter(b)).values())
    f = lambda w: sorted(math.log1p(abs(float(x))) for x in w)
    return sum(abs(x - y) for x, y in zip(f(a), f(b)))


def fit_copy(rows):
    """Probability c that best explains how often the answer is one of the voices heard."""
    solo = [r["value"] for r in rows if not r["heard"]]
    ps = collections.Counter(solo)
    best = None
    for i in range(100):
        c, ll = i / 100, 0
        for r in rows:
            if r["heard"]:
                p = c * r["heard"].count(r["value"]) / K + (1 - c) * (ps[r["value"]] + 0.1) / (len(solo) + 1)
                ll += math.log(p)
        if best is None or ll > best[0]:
            best = (ll, c)
    return best[1]


def simulate(q, rows, kind, rng, sims=SIMS):
    solo = [r["value"] for r in rows if not r["heard"]]
    heard = [r for r in rows if r["heard"]]
    c, memo, runs = fit_copy(rows), {}, []

    def nxt(w):
        if kind == "copy":
            return rng.choice(w) if rng.random() < c else rng.choice(solo)
        key = tuple(sorted(w))
        if key not in memo:
            d = sorted((dist(q, key, r["heard"]), i) for i, r in enumerate(heard))
            cut = d[NN - 1][0] + 1e-9  # all windows as near as the eighth nearest
            memo[key] = [heard[i]["value"] for x, i in d if x <= cut]
        return rng.choice(memo[key])

    for _ in range(sims):
        s = [rng.choice(solo) for _ in range(K)]
        for _ in range(STEPS):
            s.append(nxt(s[-K:]))
        runs.append(s)
    return runs


def tail(runs):
    """Share of each answer over the last 16 answers of each group (four full turnovers)."""
    n = collections.Counter(a for s in runs for a in s[-LAST:])
    t = sum(n.values())
    return {a: x / t for a, x in n.most_common()}


if __name__ == "__main__":
    out = {}
    for fn in sorted(glob.glob("table_*.jsonl")):
        q = fn[6:-6]
        rows, rng = load(q), random.Random("fc" + q)
        solo = [r["value"] for r in rows if not r["heard"]]
        out[q] = dict(alone={a: n / len(solo) for a, n in collections.Counter(solo).most_common()}, c=fit_copy(rows))
        for kind in ("copy", "table"):
            runs = simulate(q, rows, kind, rng)
            out[q][kind] = tail(runs)
            out[q][kind + "_locked"] = sum(len(set(s[-LAST:])) == 1 for s in runs) / len(runs)
        show = lambda d: ", ".join(f"{a} {x:.2f}" for a, x in list(d.items())[:5])
        print(f"{q}: copying c={out[q]['c']:.2f}\n  alone: {show(out[q]['alone'])}\n  copy:  {show(out[q]['copy'])}"
              f"\n  table: {show(out[q]['table'])} | groups locked on one answer {out[q]['table_locked']:.2f}")
        un = collections.defaultdict(collections.Counter)
        for r in rows:
            if r["stage"] == "unanimous":
                un[r["heard"][0]][r["value"]] += 1
        for a, n in un.items():
            print(f"    hears four times {a}: {dict(n.most_common(5))}")
    json.dump(out, open("forecast.json", "w"), indent=1)
