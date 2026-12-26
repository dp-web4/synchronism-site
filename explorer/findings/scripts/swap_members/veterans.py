"""Single-agent data: do veterans side with their own last word or with the others? N = 4 and 6."""
import collections, json
from predict_from_parts import features, num
rows = [json.loads(l) for l in open("calibration.jsonl")]
for q in ("blicket_toma", "fep_zup"):
    c = collections.Counter()
    for r in rows:
        if r["q"] == q and r["tenure"] > 0 and r["N"] != 2:
            m, o = features(q, r["transcript"])
            if m:
                c["others agree with own" if m * o > 0 else "others against own", "follows others" if num(q, r["value"]) * m > 0 else "leaves others"] += 1
    print(q, dict(c))
