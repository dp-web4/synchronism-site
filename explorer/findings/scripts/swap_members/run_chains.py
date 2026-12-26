"""The experiment: swap members one at a time. Each finished chain is appended to chains.jsonl; rerun to resume."""
import json, os, random, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
from subject import ask

TURNS, NREP, WORKERS = 3, 10, 14
PLANT = [15.0, 15.5, 16.0]
OUT = "chains.jsonl"
lock = threading.Lock()


def run_chain(q, N, arm, rep):
    rng = random.Random(f"{q}{N}{arm}{rep}")
    planted = arm != "none"
    members, joined, nid, log, calls = [], {}, 1, [], []
    for _ in range(N):  # first N-1 are plants in planted arms; the last is always a real agent
        members.append(nid); joined[nid] = 1; nid += 1
    plants = set(members[:-1]) if planted else set()
    for r in range(1, N - 1 + TURNS * N + 1):
        for m in members:
            if m in plants:
                a = rng.choice(PLANT) if q == "dot" else arm
            else:
                tr = [(rr, "You" if w == m else f"Participant {w}", x) for rr, w, x in log if rr >= joined[m]]
                res = ask(q, tr)
                a = res["value"]
                calls.append((res["models"], res["cost"]))
            log.append((r, m, a))
        members.pop(0)
        members.append(nid); joined[nid] = r + 1; nid += 1
    d = dict(q=q, N=N, arm=arm, rep=rep, log=log, plants=sorted(plants), n_calls=len(calls),
             cost=sum(c for _, c in calls), models=sorted({x for ms, _ in calls for x in ms}))
    with lock, open(OUT, "a") as f:
        f.write(json.dumps(d) + "\n")


if __name__ == "__main__":
    done = set()
    if os.path.exists(OUT):
        done = {(d["q"], d["N"], d["arm"], d["rep"]) for d in map(json.loads, open(OUT))}
    jobs = [(q, N, arm, rep) for N in (6, 4, 2) for rep in range(NREP)
            for q, arms in (("dot", ("high", "none")), ("blicket_toma", ("blicket", "toma"))) for arm in arms]
    jobs += [("fep_zup", 2, arm, rep) for rep in range(NREP) for arm in ("fep", "zup")]
    jobs = [j for j in jobs if j not in done]
    t = time.time()
    with ThreadPoolExecutor(WORKERS) as ex:
        list(ex.map(lambda j: run_chain(*j), jobs))
    print("chains", len(jobs), "seconds", round(time.time() - t))
