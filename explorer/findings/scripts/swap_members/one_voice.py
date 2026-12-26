"""From the single-agent data: how often does a newcomer repeat the word it heard, by how many said it?"""
import collections, json

rows = [json.loads(l) for l in open("calibration.jsonl")]
for q in ("blicket_toma", "fep_zup"):
    solo = collections.Counter(r["value"] for r in rows if r["q"] == q and r["N"] == "solo")
    print(q, "alone", dict(solo))
    t = collections.defaultdict(collections.Counter)
    for r in rows:
        if r["q"] == q and r["tenure"] == 0 and r["N"] != "solo":
            heard = collections.Counter(a for _, _, a in r["transcript"])
            word, k = heard.most_common(1)[0]
            n = sum(heard.values())
            if k == n:
                t[n, "all said " + word][r["value"]] += 1
            elif 2 * k != n:
                t[n, "majority said " + word][r["value"]] += 1
    for key in sorted(t):
        print("  heard", key, dict(t[key]))
rs = [r for r in rows if r["q"] == "dot" and r["tenure"] == 0 and r["N"] != "solo"]
for n in (1, 3, 5):
    s = [r for r in rs if len(r["transcript"]) == n]
    m = [sum(a for *_, a in r["transcript"]) / n for r in s]
    near = sum(abs(r["value"] - x) <= 1 for r, x in zip(s, m))
    side = sum((r["value"] - x) * (5.21 - x) > 0 for r, x in zip(s, m))
    print(f"dot heard {n}: within 1 inch of the mean heard {near}/{len(s)}; on the solo side of it {side}/{len(s)}")
