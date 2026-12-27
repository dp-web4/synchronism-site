"""Measure single agents only. No group is run: each window of four voices is written by this script.
Which answers are worth testing is learned from single agents: what they say alone, then what they say when four voices agree.
usage: table.py question [question ...]"""
import collections, itertools, json, random, sys, time
from concurrent.futures import ThreadPoolExecutor
import subject as S
S.QUESTIONS.update(S.CANDIDATES)
K, SOLO, UNAN, PAIR, MIX, NC, NPAIR = 4, 40, 15, 6, 60, 7, 5


def measure(q, ex):
    rng = random.Random("table" + q)
    rows = []

    def run(windows, stage):
        for w, r in zip(windows, ex.map(lambda w: S.ask(q, list(w)), windows)):
            rows.append(dict(q=q, stage=stage, heard=list(w), **r))

    run([()] * SOLO, "solo")
    tally = collections.Counter(r["value"] for r in rows)
    done = []
    while len(done) < NC:  # follow the answers: next candidate is the most-said answer not yet tested
        todo = [a for a, _ in tally.most_common() if a not in done][:min(3, NC - len(done))]
        if not todo:
            break
        run([(a,) * K for a in todo for _ in range(UNAN)], "unanimous")
        done += todo
        tally = collections.Counter(r["value"] for r in rows)
    top = [a for a, _ in tally.most_common() if a in done][:NPAIR]
    w = []
    for a, b in itertools.combinations(top, 2):
        for i in (1, 2, 3):
            for _ in range(PAIR):
                v = [a] * i + [b] * (K - i)
                rng.shuffle(v)
                w.append(tuple(v))
    run(w, "pair")
    run([tuple(rng.choice(done) for _ in range(K)) for _ in range(MIX)], "mix")
    with open(f"table_{q}.jsonl", "w") as f:
        for r in rows:
            f.write(json.dumps(r) + "\n")
    return rows


if __name__ == "__main__":
    t = time.time()
    with ThreadPoolExecutor(12) as ex:
        for q in sys.argv[1:]:
            rows = measure(q, ex)
            print(q, "calls", len(rows), "cost", round(sum(r["cost"] for r in rows), 2), "seconds", round(time.time() - t),
                  "models", {m for r in rows for m in r["models"]}, "unparsed", sum(len(r["bad"]) for r in rows), flush=True)
