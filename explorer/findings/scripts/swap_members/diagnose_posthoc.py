"""POST HOC. Refit the one-agent rule on answers given inside real groups, then simulate the groups again.
If that reproduces the curves, the made-up transcripts were the problem, not the one-agent description."""
import json, sys
import numpy as np
import predict_from_parts as P

D = [json.loads(l) for l in open("chains.jsonl")]
only = sys.argv[1]
cal = [json.loads(l) for l in open("calibration.jsonl")]
rows = [r for r in cal if r["N"] == "solo"]
for d in D:
    seen = {}
    plants = set(d["plants"])
    first = {}
    for i, (r, m, a) in enumerate(d["log"]):
        first.setdefault(m, r)
        if m in plants:
            continue
        tr = [(rr, "You" if w == m else f"P{w}", x) for rr, w, x in d["log"][:i] if rr >= first[m]]
        if any(w != "You" for _, w, _ in tr):
            rows.append(dict(q=d["q"], N=d["N"], tenure=r - first[m], transcript=tr, value=a))

P.WORDS = {k: v for k, v in P.WORDS.items() if k == only}
P.SIZES = tuple(sorted({d["N"] for d in D if d["q"] == only}))
use = [r for r in rows if r["q"] in (only, "dot")]
if only != "dot":  # fit() always fits dot; give it only what it needs
    P.SIZES = P.SIZES
M = P.fit(use)
solo = M[only, "solo"].mean()
for N in P.SIZES:
    for vet in (0, 1):
        b, res = M[only, N, vet]
        print(f"{only} N={N} {'veteran ' if vet else 'newcomer'} coef {np.round(b, 2)}" + (f" resid sd {res.std():.2f}" if res is not None else ""))
    a = ("high", "none") if only == "dot" else ("A", "B")
    hi, lo = ([P.chain(M, only, N, x) for _ in range(300)] for x in a)
    print(f"  N={N} simulated from in-group answers, turnovers 1-3: {np.round(P.share(only, hi, lo, solo), 2)}")
