"""Measure single agents only: how one agent answers inside a made-up transcript.
The voices it hears are random numbers or words we wrote. No answer is fed to another agent."""
import collections, json, random, time
from concurrent.futures import ThreadPoolExecutor
from subject import QUESTIONS, ask

rng = random.Random(1226)
PER_CELL = 100
QS = ["dot", "blicket_toma", "fep_zup"]


def half(x):
    return round(2 * x) / 2


def synth(q, N, tenure):
    """Subject joined `tenure` rounds ago, so `tenure` members (juniors) speak after it."""
    centre, p = rng.uniform(3, 17), rng.random()
    base = {}

    def say(who):
        if q == "dot":
            base.setdefault(who, min(20, max(1, rng.gauss(centre, 2.5))))
            return half(max(0.5, base[who] + rng.gauss(0, 0.5)))
        A, B = QUESTIONS[q]["options"]
        base.setdefault(who, A if rng.random() < p else B)
        return base[who] if rng.random() < 0.9 else (A if base[who] == B else B)

    tr, me = [], 100
    for k in range(tenure + 1):
        r = k + 1
        members = list(range(me - (N - 1) + k, me + k + 1))  # oldest first; newest last
        for m in members:
            if m == me and k == tenure:
                return tr
            tr.append((r, "You" if m == me else f"Participant {m}", say(m)))


jobs = [(q, "solo", 0, []) for q in QS for _ in range(60)]
for q in QS:
    for N in (2, 4, 6):
        for i in range(PER_CELL):
            jobs.append((q, N, 0, synth(q, N, 0)))
            t = rng.randint(1, N - 1)
            jobs.append((q, N, t, synth(q, N, t)))

if __name__ == "__main__":
    t0 = time.time()
    with ThreadPoolExecutor(14) as ex:
        res = list(ex.map(lambda j: ask(j[0], j[3]), jobs))
    with open("calibration.jsonl", "w") as f:
        for (q, N, ten, tr), r in zip(jobs, res):
            f.write(json.dumps(dict(q=q, N=N, tenure=ten, transcript=tr, **r)) + "\n")
    print("calls", len(jobs), "seconds", round(time.time() - t0), "cost", round(sum(r["cost"] for r in res), 3),
          "models", dict(collections.Counter(tuple(r["models"]) for r in res)))
