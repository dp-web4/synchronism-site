"""POST HOC: is the zero real? Replay contexts in which 0 first appeared, and print raw replies."""
import collections, json
from concurrent.futures import ThreadPoolExecutor
from subject import ask
D = [json.loads(l) for l in open("chains.jsonl") if '"dot"' in l]
first_zero = []
for d in D:
    joined = {}
    for i, (r, m, a) in enumerate(d["log"]):
        joined.setdefault(m, r)
        if a == 0:
            tr = [(rr, "You" if w == m else f"Participant {w}", x) for rr, w, x in d["log"][:i] if rr >= joined[m]]
            first_zero.append((d["N"], d["arm"], d["rep"], r, r - joined[m], tr)); break
n = collections.Counter((d["N"], d["arm"]) for d in D)
z = collections.Counter(x[:2] for x in first_zero)
print("groups in which someone said 0:", {str(k): f"{z[k]} of {n[k]}" for k in sorted(n)})
def small(x): return 0 < x < 1
print("answers between 0 and 1:", sum(small(a) for d in D for _, _, a in d["log"]))
stay = [(d["N"], sum(a == 0 for r, m, a in d["log"] if r == max(x[0] for x in d["log"]))) for d in D]
print("zeros in the last round, by group:", collections.Counter(stay))
jobs = [x for x in first_zero for _ in range(8)]
with ThreadPoolExecutor(12) as ex:
    res = list(ex.map(lambda x: ask("dot", x[5]), jobs))
for k, x in enumerate(first_zero):
    print(x[:5], "joined" if x[4] == 0 else "veteran", "| heard last", [a for *_, a in x[5][-(x[0]-1):]], "| raw:", collections.Counter(r["raw"][:60] for r in res[8*k:8*k+8]))
cal = [json.loads(l) for l in open("calibration.jsonl")]
c = [r for r in cal if r["q"] == "dot"]
print("zeros in single-agent calibration:", sum(r["value"] == 0 for r in c), "of", len(c), "| alone:", sum(r["value"] == 0 for r in c if r["N"] == "solo"), "of 60; raw of zeros", collections.Counter((r["N"], r["tenure"], r["raw"][:60]) for r in c if r["value"] == 0))
