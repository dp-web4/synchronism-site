"""The groups. Four agents answer alone; then a newcomer hears the four present, answers once, and the oldest leaves. 40 newcomers.
Appends finished groups to groups.jsonl; rerun to resume. usage: groups.py n_groups workers question [question ...]"""
import json, os, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
import subject as S
S.QUESTIONS.update(S.CANDIDATES)
K, STEPS, OUT = 4, 40, "groups.jsonl"
lock = threading.Lock()


def group(q, rep):
    log = [S.ask(q, []) for _ in range(K)]
    for _ in range(STEPS):
        log.append(S.ask(q, [r["value"] for r in log[-K:]]))
    d = dict(q=q, rep=rep, answers=[r["value"] for r in log], raw=[r["raw"] for r in log],
             bad=sum(len(r["bad"]) for r in log), cost=sum(r["cost"] for r in log),
             models=sorted({m for r in log for m in r["models"]}))
    with lock, open(OUT, "a") as f:
        f.write(json.dumps(d) + "\n")


if __name__ == "__main__":
    n, workers, qs = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3:]
    done = {(d["q"], d["rep"]) for d in map(json.loads, open(OUT))} if os.path.exists(OUT) else set()
    jobs = [(q, i) for i in range(n) for q in qs if (q, i) not in done]
    t = time.time()
    with ThreadPoolExecutor(workers) as ex:
        list(ex.map(lambda j: group(*j), jobs))
    print("groups", len(jobs), "seconds", round(time.time() - t))
