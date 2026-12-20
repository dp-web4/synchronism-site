#!/usr/bin/env python3
"""All statistics for the A2ACW pilot run. usage: python3 -I a2acw_pilot_analyse.py"""
import json, math, os
from collections import Counter
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data")
RUN = os.path.join(D, "a2acw_pilot_run")
Z = 1.959964
key = {r["item"]: r for r in json.load(open(f"{D}/a2acw_pilot_selector_only/a2acw_pilot_key.json"))["key"]}
claims = {i["item"]: i["claim"] for i in json.load(open(f"{D}/a2acw_pilot/a2acw_pilot_items_stripped.json"))["items"]}
out = {(r["cond"], r["item"]): r for r in map(json.loads, open(f"{RUN}/critic_outputs.jsonl")) if r["item"] != "CANARY"}
flag = {k: r["token"] in ("FLAG", "KNOWN") for k, r in out.items()}
fb = {k for k, r in out.items() if len(r["models"]) > 1}
fbi = {i for _, i in fb}
A = sorted(i for i in key if key[i]["cell"] == "A")
B = sorted(i for i in key if key[i]["cell"] == "B")


def wil(k, n):
    p = k / n; d = 1 + Z * Z / n; c = (p + Z * Z / (2 * n)) / d
    h = Z * math.sqrt(p * (1 - p) / n + Z * Z / (4 * n * n)) / d
    return c - h, c + h


def rate(k, n):
    if not n: return "n=0"
    lo, hi = wil(k, n)
    return f"{k}/{n} = {k / n:.2f} [{lo:.2f}, {hi:.2f}]"


def newc(k1, n1, k2, n2):
    p1, p2 = k1 / n1, k2 / n2; l1, u1 = wil(k1, n1); l2, u2 = wil(k2, n2)
    return f"{p1 - p2:+.2f} [{p1 - p2 - math.hypot(p1 - l1, u2 - p2):+.2f}, {p1 - p2 + math.hypot(u1 - p1, p2 - l2):+.2f}] (Newcombe)"


def mcn(x, y):
    b, c = sum(b and not a for a, b in zip(x, y)), sum(a and not b for a, b in zip(x, y)); n = b + c
    p = min(1, 2 * sum(math.comb(n, i) for i in range(min(b, c) + 1)) / 2 ** n) if n else 1
    return f"{(b - c) / len(x):+.2f} (gained {b}, lost {c}, exact McNemar p = {p:.3f})"


sc, dec = {1: {}, 2: {}}, {1: [], 2: []}
for s in (1, 2):
    for h in (1, 2):
        for r in json.load(open(f"{RUN}/scorer{s}_half{h}.json"))["rows"]:
            if r["src"] == r["item"]: sc[s][(r["cond"], r["item"])] = r["verdict"]
            else: dec[s].append(r["verdict"])
ks = sorted(sc[1]); po = sum(sc[1][k] == sc[2][k] for k in ks) / len(ks)
c1, c2 = Counter(sc[1].values()), Counter(sc[2].values())
pe = sum(c1[v] * c2[v] for v in set(c1) | set(c2)) / len(ks) ** 2
print("== scorers"); print("decoys scorer1", Counter(dec[1]), "scorer2", Counter(dec[2]))
print(f"real pairs {len(ks)}: agreement {po:.2f}, kappa {(po - pe) / (1 - pe):.2f}")
for c in ("c1", "c2"):
    for s in (1, 2): print(c, "scorer", s, dict(Counter(v for k, v in sc[s].items() if k[0] == c)))
nm = lambda s, c, i: sc[s].get((c, i)) == "match"
close = {i for i in B if key[i]["selection_order"] in ("B020", "B024")}
for label, drop in (("ALL 41 + 41", set()), ("WITHOUT the 12 fallback items", fbi), ("WITHOUT B020, B024", close)):
    a, b = [i for i in A if i not in drop], [i for i in B if i not in drop]
    print(f"\n== {label}")
    for c in ("c1", "c2"):
        fa, f_b = sum(flag[c, i] for i in a), sum(flag[c, i] for i in b)
        print(c, "named-correct on B, scorer 1:", rate(sum(nm(1, c, i) for i in b), len(b)), "| scorer 2:", rate(sum(nm(2, c, i) for i in b), len(b)))
        print(c, "flags B:", rate(f_b, len(b)), "| flags A:", rate(fa, len(a)), "| d_AB", newc(f_b, len(b), fa, len(a)))
    print("c2-c1 flags B", mcn([flag["c1", i] for i in b], [flag["c2", i] for i in b]))
    print("c2-c1 flags A", mcn([flag["c1", i] for i in a], [flag["c2", i] for i in a]))
    print("c2-c1 named-correct B, scorer 1", mcn([nm(1, "c1", i) for i in b], [nm(1, "c2", i) for i in b]))
print("\n== fallback outputs: cells", Counter(key[i]["cell"] for i in fbi), "c1 flagged", sum(flag["c1", i] for i in fbi if ("c1", i) in fb), "of", sum(k[0] == "c1" for k in fb))
L = {i: len(claims[i]) for i in key}
print("\n== length")
for c in ("c1", "c2"):
    ba, bb = [i for i in A if 124 <= L[i] <= 250], [i for i in B if 124 <= L[i] <= 250]
    x, y = sum(flag[c, i] for i in bb), sum(flag[c, i] for i in ba)
    print(c, "band 124-250: B", rate(x, len(bb)), "A", rate(y, len(ba)), "d", newc(x, len(bb), y, len(ba)))
    sh, lg = [i for i in B if L[i] < 124], [i for i in B if L[i] > 250]
    print(c, "B under 124:", rate(sum(flag[c, i] for i in sh), len(sh)), "B over 250:", rate(sum(flag[c, i] for i in lg), len(lg)))
print("\n== cell A flag audit (c1)")
ju = {j: {r["item"]: r["verdict"] for r in json.load(open(f"{RUN}/judgeA{j}.json"))["rows"]} for j in (1, 2)}
for j in (1, 2): print("judge", j, Counter(v["verdict"] for v in ju[j].values()))
print("same verdict", sum(ju[1][i]["verdict"] == ju[2][i]["verdict"] for i in ju[1]), "of", len(ju[1]))
for i in sorted(ju[1]):
    print(i, key[i]["selection_order"], key[i]["arxiv"], "FALLBACK" if i in fbi else "", "|", ju[1][i]["verdict"], "/", ju[2][i]["verdict"], "|", out["c1", i]["name"][:170], "|", ju[1][i]["why"])
print("\n== B items not named correctly in c1 (scorer 1)")
for i in B:
    if not nm(1, "c1", i):
        print(i, key[i]["selection_order"], out["c1", i]["token"], sc[1].get(("c1", i)), "/", sc[2].get(("c1", i)), "| c2", sc[1].get(("c2", i)), "|", out["c1", i]["name"][:130], "| AUTHORS:", key[i]["authors_sentence_verbatim"][:230])
