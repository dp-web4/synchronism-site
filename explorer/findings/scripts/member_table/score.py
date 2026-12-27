"""Score the registered stakes. Unit: the group. Distance: half the summed absolute difference between two answer distributions (0 same, 1 disjoint)."""
import collections, json, random
import numpy as np
import forecast as F

D = [json.loads(l) for l in open("groups.jsonl")]
FC = json.load(open("forecast.json"))


def tv(a, b):
    return 0.5 * sum(abs(a.get(k, 0) - b.get(k, 0)) for k in set(a) | set(b))


print("groups", len(D), "calls", sum(len(d["answers"]) for d in D), "cost", round(sum(d["cost"] for d in D), 2),
      "models", {m for d in D for m in d["models"]}, "unparsed", sum(d["bad"] for d in D))
win, tvs, inside, lock = collections.defaultdict(dict), collections.defaultdict(dict), {}, {}
for q in FC:
    runs = [d["answers"] for d in D if d["q"] == q]
    if not runs:
        continue
    real = F.tail(runs)
    rng = random.Random("score" + q)
    sims = F.simulate(q, F.load(q), "table", rng)
    noise = [tv(F.tail(rng.sample(sims, len(runs))), FC[q]["table"]) for _ in range(1000)]
    lock[q] = (sum(len(set(s[-F.LAST:])) == 1 for s in runs) / len(runs), FC[q]["table_locked"])
    for k in ("alone", "copy", "table"):
        win[q][k] = max(FC[q][k], key=FC[q][k].get) == max(real, key=real.get)
        tvs[q][k] = tv(real, FC[q][k])
    limit = np.percentile(noise, 95)
    inside[q] = tvs[q]["table"] <= limit + 1e-9
    top = lambda d: ", ".join(f"{a} {x:.2f}" for a, x in list(d.items())[:4])
    print(f"\n{q}: groups {len(runs)}; real {top(real)}\n   alone {top(FC[q]['alone'])}\n   table {top(FC[q]['table'])}"
          f"\n   winner named: {win[q]}  distance: { {k: round(v, 2) for k, v in tvs[q].items()} }; "
          f"table allowed up to {limit:.2f}: {'inside' if inside[q] else 'OUTSIDE'}; locked real {lock[q][0]:.2f} forecast {lock[q][1]:.2f}")
    print("   last answers by group:", [collections.Counter(s[-F.LAST:]).most_common(2) for s in runs])
print("\nwinner named:", {k: f"{sum(w[k] for w in win.values())} of {len(win)}" for k in ("alone", "copy", "table")})
print("mean distance:", {k: round(float(np.mean([t[k] for t in tvs.values()])), 2) for k in ("alone", "copy", "table")})
print("table inside its own sampling range:", sum(inside.values()), "of", len(inside))
