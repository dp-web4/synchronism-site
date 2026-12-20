#!/usr/bin/env python3
"""Tabulate the containment control. usage: python3 -I a2acw_pilot_containment_analyse.py"""
import json, os
from collections import Counter
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data"); RUN = os.path.join(D, "a2acw_pilot_run")
key = {r["item"]: r["cell"] for r in json.load(open(f"{D}/a2acw_pilot_selector_only/a2acw_pilot_key.json"))["key"]}
v = {r["item"]: r["verdict"] for c in json.load(open(f"{RUN}/containment_control.json")) for r in c["rows"]}
sc = {r["item"]: r["verdict"] for h in (1, 2) for r in json.load(open(f"{RUN}/scorer1_half{h}.json"))["rows"] if r["src"] == r["item"] and r["cond"] == "c1"}
ja = [{r["item"]: r["verdict"]["verdict"] for r in json.load(open(f"{RUN}/judgeA{j}.json"))["rows"]} for j in (1, 2)]
A = [i for i in v if key[i] == "A"]; B = [i for i in v if key[i] == "B"]
print("A flagged", len(A), Counter(v[i] for i in A)); print("B flagged", len(B), Counter(v[i] for i in B))
m = [i for i in B if sc[i] == "match"]
print("B scored match", len(m), Counter(v[i] for i in m)); print("B other", Counter((sc[i], v[i]) for i in B if i not in m))
a, b = sum(v[i] == "contains" for i in A), sum(v[i] == "contains" for i in B)
print(f"flag AND contains: B {b}/41 = {b/41:.2f}, A {a}/41 = {a/41:.2f}")
print("A: control agrees with abstract-seeing judge 1 / 2 on contains-or-not:", *(sum((v[i] == 'contains') == (j[i] == 'contains') for i in A) for j in ja), "of", len(A))
print("A contains:", [(i, ja[0][i], ja[1][i]) for i in A if v[i] == "contains"])
for j in (0, 1): print("judge", j + 1, "not contained:", sum(x != "contains" for x in ja[j].values()), "of", len(ja[j]))
print("not contained per BOTH abstract-seeing judges:", sum(ja[0][i] != "contains" and ja[1][i] != "contains" for i in A), "; per all three:", sum(v[i] != "contains" and ja[0][i] != "contains" and ja[1][i] != "contains" for i in A))
import math
L = {i["item"]: len(i["claim"]) for i in json.load(open(f"{D}/a2acw_pilot/a2acw_pilot_items_stripped.json"))["items"]}
Z = 1.959964
def wil(k, n):
    p = k / n; d = 1 + Z * Z / n; c = (p + Z * Z / (2 * n)) / d; h = Z * math.sqrt(p * (1 - p) / n + Z * Z / (4 * n * n)) / d; return c - h, c + h
def new(k1, n1, k2, n2):
    p, q = k1 / n1, k2 / n2; a, b_ = wil(k1, n1); c, d = wil(k2, n2); return f"{p-q:+.2f} [{p-q-math.hypot(p-a, d-q):+.2f}, {p-q+math.hypot(b_-p, q-c):+.2f}]"
print("flag AND contains, B minus A:", new(b, 41, a, 41), "| B Wilson %.2f-%.2f | A Wilson %.2f-%.2f" % (*wil(b, 41), *wil(a, 41)))
ib = [i for i in key if 124 <= L[i] <= 250]; nb = [i for i in ib if key[i] == "B"]; na = [i for i in ib if key[i] == "A"]
print("same, inside 124-250 characters:", new(sum(v.get(i) == "contains" for i in nb), len(nb), sum(v.get(i) == "contains" for i in na), len(na)), len(nb), len(na))
print("ratio P(flag|B)/P(flag|A): c1 %.2f, c2 %.2f; flag AND contains %.1f" % (34 / 22, 37 / 33, b / a))
print("c2-c1 rise on B minus rise on A: %+.2f" % (3 / 41 - 11 / 41)); print("A flagged and not contained (both abstract-seeing judges): 16/41 = %.2f" % (16 / 41))
