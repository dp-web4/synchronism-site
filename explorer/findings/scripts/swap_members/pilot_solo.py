"""Pilot: solo answers, and answers after hearing 1 or 3 planted voices. No groups are run."""
import collections, time
from concurrent.futures import ThreadPoolExecutor
from subject import QUESTIONS, ask

DOT = [15, 16, 15.5]
jobs = []
for q in QUESTIONS:
    jobs += [(q, "solo", [])] * 16
    for o in (["plant"] if q == "dot" else QUESTIONS[q]["options"]):
        for k in (1, 3):
            tr = [(1, f"Participant {i+1}", DOT[i] if q == "dot" else o) for i in range(k)]
            jobs += [(q, f"heard {k} x {o}", tr)] * 8
t = time.time()
with ThreadPoolExecutor(10) as ex:
    res = list(ex.map(lambda j: ask(j[0], j[2]), jobs))
out = collections.defaultdict(list)
for j, r in zip(jobs, res):
    out[j[0], j[1]].append(r["value"])
for k, v in out.items():
    print(k, sorted(v) if k[0] == "dot" else dict(collections.Counter(v)))
print("calls", len(jobs), "seconds", round(time.time() - t), "cost", round(sum(r["cost"] for r in res), 4),
      "thinking", sum(r["thinking"] for r in res),
      "models", dict(collections.Counter(tuple(r["models"]) for r in res)))
