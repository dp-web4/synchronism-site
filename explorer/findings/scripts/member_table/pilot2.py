"""Second pilot, single agents only: candidate questions. Alone, then after four voices agree on the favourite."""
import collections, json, time
from concurrent.futures import ThreadPoolExecutor
import subject as S
S.QUESTIONS.update(S.CANDIDATES)
t = time.time()
rows = []
with ThreadPoolExecutor(18) as ex:
    jobs = [(q, []) for q in S.CANDIDATES for _ in range(20)]
    res = list(ex.map(lambda j: S.ask(*j), jobs))
    rows += [dict(q=q, heard=h, **r) for (q, h), r in zip(jobs, res)]
    fav = {q: collections.Counter(r["value"] for r in rows if r["q"] == q).most_common(1)[0][0] for q in S.CANDIDATES}
    jobs = [(q, [fav[q]] * 4) for q in S.CANDIDATES for _ in range(15)]
    res = list(ex.map(lambda j: S.ask(*j), jobs))
    rows += [dict(q=q, heard=h, **r) for (q, h), r in zip(jobs, res)]
with open("pilot2.jsonl", "w") as f:
    for r in rows:
        f.write(json.dumps(r) + "\n")
for q in S.CANDIDATES:
    for h in ([], [fav[q]] * 4):
        print(q, h, dict(collections.Counter(r["value"] for r in rows if r["q"] == q and r["heard"] == h).most_common(10)))
print("calls", len(rows), "seconds", round(time.time() - t), "cost", round(sum(r["cost"] for r in rows), 3),
      "unparsed", sum(len(r["bad"]) for r in rows), "models", {m for r in rows for m in r["models"]})
