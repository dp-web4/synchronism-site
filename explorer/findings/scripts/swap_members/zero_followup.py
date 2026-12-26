"""Registered follow-up (addendum 2). S7: does a lone 0 spread better than a lone 9? S8: does a planted 0 stay?
usage: zero_followup.py minority | chains6 | chains4"""
import collections, json, random, sys
from concurrent.futures import ThreadPoolExecutor
import run_chains as R
from subject import ask
mode = sys.argv[1]
if mode == "minority":
    rng = random.Random(7)
    jobs = []
    for odd in (0.0, 9.0):
        for k in (1, 2, 3):
            for _ in range(50):
                v = [odd] * k + [5.4] * (5 - k)
                rng.shuffle(v)
                jobs.append((odd, k, [(1, f"Participant {i+1}", x) for i, x in enumerate(v)]))
    with ThreadPoolExecutor(8) as ex:
        res = list(ex.map(lambda j: ask("dot", j[2]), jobs))
    c = collections.Counter((j[0], j[1], r["value"] == j[0]) for j, r in zip(jobs, res))
    for odd in (0.0, 9.0):
        for k in (1, 2, 3):
            vals = collections.Counter(r["value"] for j, r in zip(jobs, res) if j[:2] == (odd, k))
            print(f"{k} of 5 voices say {odd:g}, the rest 5.4: newcomer says {odd:g} {c[odd, k, True]} of 50; most common {vals.most_common(4)}")
else:
    N = int(mode[-1])
    R.PLANT[:] = [0.0]
    R.OUT = f"zero_chains{N}.jsonl"
    with ThreadPoolExecutor(5) as ex:
        list(ex.map(lambda i: R.run_chain("dot", N, "zero", i), range(10)))
    D = [json.loads(l) for l in open(R.OUT)]
    last = [[a for r, _, a in d["log"] if r == d["log"][-1][0]] for d in D]
    ans = [a for d in D for _, m, a in d["log"] if m not in d["plants"]]
    print(f"N={N}: groups all 0 in the last round {sum(set(x) == {0} for x in last)} of {len(D)}; "
          f"real answers that were 0: {sum(a == 0 for a in ans)} of {len(ans)}; models {({m for d in D for m in d['models']})}")
    print("  last rounds:", last)
