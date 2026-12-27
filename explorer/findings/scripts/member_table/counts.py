"""Totals and headline counts quoted in the finding."""
import json, glob
from collections import Counter
import forecast as F
R = [json.loads(l) for f in glob.glob("table_*.jsonl") + ["pilot.jsonl", "pilot2.jsonl"] for l in open(f)]
G = [json.loads(l) for l in open("groups.jsonl")]
print("single answers", len(R), "cost", round(sum(r["cost"] for r in R), 2), "| group answers", sum(len(d["answers"]) for d in G), "cost", round(sum(d["cost"] for d in G), 2))
print("per question", {q: len(F.load(q)) for q in F.json.load(open("forecast.json"))})
print("coin groups mostly Unknown", sum(d["answers"][-16:].count("Unknown") > 8 for d in G if d["q"] == "coin"))
for q in F.json.load(open("forecast.json")):
    print(q, "alone", Counter(r["value"] for r in F.load(q) if not r["heard"]).most_common())
