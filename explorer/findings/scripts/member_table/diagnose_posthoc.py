"""POST HOC. Where the table missed, was it only too small? Add the answers given inside five of the groups, then forecast the other five
(and the other way round). By construction a complete table can't fail, so a repair is expected; the size of the repair is the information."""
import collections, json, random
import numpy as np
import forecast as F
from score import D, FC, tv

print("\n\n=== diagnosis ===")
for q in FC:
    G = sorted((d for d in D if d["q"] == q), key=lambda d: d["rep"])
    base = F.load(q)
    keys = {tuple(sorted(r["heard"])) for r in base if r["heard"]}
    steps = [(tuple(sorted(s[i - 4:i])), s[i]) for s in (d["answers"] for d in G) for i in range(4, len(s))]
    seen = sum(w in keys for w, _ in steps) / len(steps)
    before, after, lim = [], [], []
    for half in (0, 1):
        tr, te = [d["answers"] for d in G if d["rep"] % 2 == half], [d["answers"] for d in G if d["rep"] % 2 != half]
        extra = [dict(stage="group", heard=s[i - 4:i], value=s[i]) for s in tr for i in range(4, len(s))]
        rng = random.Random(q + str(half))
        new = F.simulate(q, base + extra, "table", rng, 400)
        real = F.tail(te)
        before.append(tv(real, FC[q]["table"])); after.append(tv(real, F.tail(new)))
        lim.append(np.percentile([tv(F.tail(rng.sample(new, len(te))), F.tail(new)) for _ in range(300)], 95))
    print(f"{q}: windows met that the table had measured {seen:.2f}; distance to held-out groups before {np.mean(before):.2f}, "
          f"after adding answers from inside groups {np.mean(after):.2f} (sampling alone allows {np.mean(lim):.2f})")
