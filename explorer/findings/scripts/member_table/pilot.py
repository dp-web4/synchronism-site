"""Pilot, single agents only: what is said alone, and what is said after hearing four voices agree on the favourite."""
import collections, json, time
from concurrent.futures import ThreadPoolExecutor
from subject import QUESTIONS, ask

t = time.time()
rows = []
with ThreadPoolExecutor(14) as ex:
    jobs = [(q, []) for q in QUESTIONS for _ in range(40)]
    solo = list(ex.map(lambda j: ask(*j), jobs))
    rows += [dict(q=q, heard=h, **r) for (q, h), r in zip(jobs, solo)]
    fav = {q: collections.Counter(r["value"] for r in rows if r["q"] == q).most_common(3) for q in QUESTIONS}
    jobs = [(q, [fav[q][0][0]] * 4) for q in QUESTIONS for _ in range(25)]
    if True:  # one dissenting voice: the second most common answer
        jobs += [(q, [fav[q][0][0]] * 2 + [fav[q][1][0]] + [fav[q][0][0]]) for q in QUESTIONS if len(fav[q]) > 1 for _ in range(25)]
    res = list(ex.map(lambda j: ask(*j), jobs))
    rows += [dict(q=q, heard=h, **r) for (q, h), r in zip(jobs, res)]
with open("pilot.jsonl", "w") as f:
    for r in rows:
        f.write(json.dumps(r) + "\n")
for q in QUESTIONS:
    by = collections.defaultdict(collections.Counter)
    for r in rows:
        if r["q"] == q:
            by[tuple(r["heard"])][r["value"]] += 1
    for h, c in by.items():
        print(q, list(h), dict(c.most_common(12)))
print("calls", len(rows), "seconds", round(time.time() - t), "cost", round(sum(r["cost"] for r in rows), 3),
      "thinking", sum(r["thinking"] for r in rows), "unparsed", sum(len(r["bad"]) for r in rows),
      "models", dict(collections.Counter(tuple(r["models"]) for r in rows)))
