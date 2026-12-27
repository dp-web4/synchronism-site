"""POST HOC. (a) S4 again, with the table's own sampling error included: resample its answers within each window, re-simulate.
(b) How safe are S1-S3 when whole groups are resampled? (c) Retention: how often a newcomer keeps the answer when all four voices agree.
usage: posthoc2.py range q ... | rest"""
import collections, json, random, sys
import numpy as np
import forecast as F


def tv(a, b):
    return 0.5 * sum(abs(a.get(k, 0) - b.get(k, 0)) for k in set(a) | set(b))


def boot_table(rows, rng):
    by = collections.defaultdict(list)
    for r in rows:
        by[tuple(sorted(r["heard"]))].append(r)
    return [dict(heard=r["heard"], value=rng.choice(g)["value"]) for g in by.values() for r in g]


D = [json.loads(l) for l in open("groups.jsonl")]
FC = json.load(open("forecast.json"))
G = {q: [d["answers"] for d in D if d["q"] == q] for q in FC}
if __name__ == "__main__" and sys.argv[1] == "range":
    for q in sys.argv[2:]:
        rng, rows, x = random.Random("b" + q), F.load(q), []
        for _ in range(100):
            runs = F.simulate(q, boot_table(rows, rng), "table", rng, 50)
            x += [tv(F.tail(rng.sample(runs, 10)), FC[q]["table"]) for _ in range(5)]
        d = tv(F.tail(G[q]), FC[q]["table"])
        print(f"{q}: distance {d:.2f}, allowed with table error {np.percentile(x, 95):.2f} {'inside' if d <= np.percentile(x, 95) + 1e-9 else 'OUTSIDE'}", flush=True)
elif __name__ == "__main__":
    rng = random.Random(3)
    s1, s2, ratio = [], [], []
    dis = [q for q in FC if max(FC[q]["table"], key=FC[q]["table"].get) != max(FC[q]["alone"], key=FC[q]["alone"].get)]
    for _ in range(2000):
        ok, dt, da = {}, [], []
        for q in FC:
            t = F.tail([rng.choice(G[q]) for _ in G[q]])
            ok[q] = max(FC[q]["table"], key=FC[q]["table"].get) == max(t, key=t.get)
            dt.append(tv(t, FC[q]["table"])); da.append(tv(t, FC[q]["alone"]))
        s1.append(sum(ok.values())); s2.append(sum(ok[q] for q in dis)); ratio.append(sum(dt) / sum(da))
    print("disagreements", len(dis), dis)
    print("S1 count over resampled groups", collections.Counter(s1), "| S2", collections.Counter(s2), "| S3 ratio", np.percentile(ratio, [2.5, 50, 97.5]).round(2))
    for q in FC:
        n = collections.defaultdict(lambda: [0, 0])
        for r in F.load(q):
            if len(set(r["heard"])) == 1:
                n[r["heard"][0]][0] += r["value"] == r["heard"][0]; n[r["heard"][0]][1] += 1
        g = collections.defaultdict(lambda: [0, 0])
        for s in G[q]:
            for i in range(4, len(s)):
                if len(set(s[i - 4:i])) == 1:
                    g[s[i - 1]][0] += s[i] == s[i - 1]; g[s[i - 1]][1] += 1
        print(q, "kept when all four agree, single agents:", {a: f"{k}/{m}" for a, (k, m) in n.items()},
              "| inside groups:", {a: f"{k}/{m}" for a, (k, m) in g.items() if m >= 5})
    rows = F.load("pebble")
    F.STEPS = 160
    runs = F.simulate("pebble", rows, "table", rng, 1000)
    for t in (44, 84, 124, 164):
        w = [s[t - 16:t] for s in runs]
        print("pebble forecast, last 16 before answer", t, "Pebble share", round(np.mean([x.count("Pebble") / 16 for x in w]), 2), "groups mostly Pebble", np.mean([x.count("Pebble") > 8 for x in w]).round(2))
    end = []
    for _ in range(150):
        rr = F.simulate("pebble", boot_table(rows, rng), "table", rng, 10)
        end.append(np.mean([x[-16:].count("Pebble") > 8 for x in rr]))
    print("groups of ten mostly Pebble at the end, 5-95% with table error", np.percentile(end, [5, 25, 50, 75, 95]))
