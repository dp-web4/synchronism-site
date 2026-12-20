#!/usr/bin/env python3
"""Blind containment control on c1 flags from both cells. usage: python3 -I a2acw_pilot_containment_control.py CLEAN_DIR"""
import importlib.util, json, os, random
from concurrent.futures import ThreadPoolExecutor
H = os.path.dirname(os.path.abspath(__file__))
sp = importlib.util.spec_from_file_location("s", os.path.join(H, "a2acw_pilot_score_names.py")); s = importlib.util.module_from_spec(sp); sp.loader.exec_module(s)
claims = {i["item"]: i["claim"] for i in json.load(open(os.path.join(s.D, "a2acw_pilot", "a2acw_pilot_items_stripped.json")))["items"]}
rows = [dict(item=r["item"], name=r["name"]) for r in map(json.loads, open(os.path.join(s.RUN, "critic_outputs.jsonl"))) if r["token"] == "FLAG"]
rows.sort(key=lambda r: r["item"]); random.Random(20261241).shuffle(rows)
rule = s.ARULE.replace("Each has the ABSTRACT of a recent paper, a CLAIM taken from it, and NAME, a reader's statement", "Each has a CLAIM and NAME, a reader's statement")
assert "ABSTRACT" not in rule


def run(h):
    part = rows[h::3]
    v, models, cost, raw = s.ask(rule + "\n\n".join(f"{n}.\nCLAIM: {claims[r['item']]}\nNAME: {r['name']}" for n, r in enumerate(part, 1)))
    return dict(models=models, cost=cost, raw=raw, rows=[dict(r, **(v.get(str(n)) or {"verdict": None})) for n, r in enumerate(part, 1)])


with ThreadPoolExecutor(3) as ex:
    res = list(ex.map(run, range(3)))
json.dump(res, open(os.path.join(s.RUN, "containment_control.json"), "w"), indent=1, ensure_ascii=False)
print("calls", [(r["models"], round(r["cost"], 2), len(r["rows"])) for r in res])
