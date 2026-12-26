"""POST HOC control: one voice heard; only the speaker's label changes. Single agents, no groups."""
import collections
from concurrent.futures import ThreadPoolExecutor
from subject import QUESTIONS, ask
jobs = [(q, lab, o) for q in ("fep_zup", "blicket_toma") for lab in ("Participant 1", "Participant 7", "Participant 99")
        for o in QUESTIONS[q]["options"] for _ in range(25)]
with ThreadPoolExecutor(8) as ex:
    res = list(ex.map(lambda j: ask(j[0], [(1, j[1], j[2])]), jobs))
c = collections.Counter((j[0], j[1], j[2], r["value"] == j[2]) for j, r in zip(jobs, res))
for k in sorted({k[:3] for k in c}):
    print(k, "repeats the word heard:", c[(*k, True)], "of 25")
