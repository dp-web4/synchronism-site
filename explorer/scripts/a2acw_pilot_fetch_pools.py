"""A2ACW three-cell pilot, selection step 1: fetch the B and A candidate pools from the arXiv API and apply every
mechanical rule of the registration (window, primary category, phrases, exclusions, test 2, test 3 keyword part).

Judgement rules (test 1, I5, I9 and I8's "exposition" clause) are NOT applied here; the selecting session applies
them by reading, in pool order, and records each decision in a2acw_pilot_selection_log.tsv.

Usage: python3 -I a2acw_pilot_fetch_pools.py <raw_dir> <out_dir>
Writes <out_dir>/pool_B.jsonl and pool_A.jsonl (ordered by v1 time, then id) and a2acw_pilot_pool_counts.txt.
"""
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

API = "https://export.arxiv.org/api/query?"
NS = {"a": "http://www.w3.org/2005/Atom", "x": "http://arxiv.org/schemas/atom",
      "o": "http://a9.com/-/spec/opensearch/1.1/"}
WIN = "[202608010000 TO 202611302359]"
A_WIN = "[202608010000 TO 202608062359]"   # earliest days only: A is walked earliest-first and needs ~41 kept
B_PHRASES = ["new proof of", "alternative proof of", "elementary proof of", "alternative derivation of",
             "we rederive", "we re-derive"]
A_EXCL = ["survey", "review", "lecture notes", "revisit", "well-known", "classical result", "recover"]
A_NEED = ["we prove", "we show", "we derive"]
T3_WORDS = ["survey", "thesis", "dissertation", "lecture notes", "erratum", "corrigendum"]
PHYS = {"math-ph", "hep-th", "gr-qc", "quant-ph", "cond-mat.stat-mech"}


def archive(cat):
    if cat.startswith("math."):
        return "math"
    if cat in PHYS:
        return "physics"
    return None


def norm(s):
    return re.sub(r"\s+", " ", s or "").strip()


def fetch(query, raw_dir, tag):
    out, start = [], 0
    while True:
        url = API + urllib.parse.urlencode({"search_query": query, "start": start, "max_results": 200,
                                            "sortBy": "submittedDate", "sortOrder": "ascending"})
        path = os.path.join(raw_dir, f"{tag}_{start:05d}.xml")
        if not os.path.exists(path):
            req = urllib.request.Request(url, headers={"User-Agent": "generic-research-client"})
            for attempt in range(4):
                try:
                    with urllib.request.urlopen(req, timeout=90) as r:
                        data = r.read()
                    break
                except Exception:  # noqa: BLE001
                    time.sleep(10 * (attempt + 1))
            else:
                raise RuntimeError(f"fetch failed: {tag} {start}")
            with open(path, "wb") as f:
                f.write(data)
            time.sleep(3.5)
        root = ET.parse(path).getroot()
        total = int(root.find("o:totalResults", NS).text)
        entries = root.findall("a:entry", NS)
        for e in entries:
            pc = e.find("x:primary_category", NS)
            com = e.find("x:comment", NS)
            out.append({"id": e.find("a:id", NS).text.rsplit("/", 1)[-1],
                        "published": e.find("a:published", NS).text,
                        "title": norm(e.find("a:title", NS).text),
                        "abstract": norm(e.find("a:summary", NS).text),
                        "primary": pc.get("term") if pc is not None else "",
                        "comment": norm(com.text) if com is not None else ""})
        start += 200
        if start >= total or not entries:
            return out, total


def mech(rec):
    """Mechanical skips shared by both cells. Returns a rule tag or None."""
    if len(rec["abstract"].split()) < 60:
        return "T2"
    blob = (rec["comment"] + " " + rec["abstract"]).lower()
    if any(w in blob for w in T3_WORDS):
        return "T3"
    return None


def main():
    raw_dir, out_dir = sys.argv[1], sys.argv[2]
    os.makedirs(raw_dir, exist_ok=True)
    os.makedirs(out_dir, exist_ok=True)
    lines = []
    # ---- B
    seen = {}
    for ph in B_PHRASES:
        recs, total = fetch(f'abs:"{ph}" AND submittedDate:{WIN}', raw_dir, "B_" + ph.replace(" ", "_"))
        lines.append(f"API total abs:\"{ph}\" in window (all categories): {total}")
        for r in recs:
            seen.setdefault(r["id"].split("v")[0], r)
    b = []
    drop = {"window": 0, "category": 0, "phrase-not-exact": 0}
    for k, r in seen.items():
        if not ("2026-08-01" <= r["published"][:10] <= "2026-11-30"):
            drop["window"] += 1
            continue
        if archive(r["primary"]) is None:
            drop["category"] += 1
            continue
        low = r["abstract"].lower()
        hits = [p for p in B_PHRASES if p in low]
        if not hits:
            drop["phrase-not-exact"] += 1
            continue
        r["archive"], r["phrases"], r["mech_skip"] = archive(r["primary"]), hits, mech(r)
        b.append(r)
    b.sort(key=lambda r: (r["published"], r["id"]))
    lines.append(f"B union of API hits: {len(seen)}; dropped {drop}; B pool: {len(b)} "
                 f"(math {sum(r['archive'] == 'math' for r in b)}, physics {sum(r['archive'] == 'physics' for r in b)}); "
                 f"mechanical skips in pool: T2 {sum(r['mech_skip'] == 'T2' for r in b)}, "
                 f"T3 {sum(r['mech_skip'] == 'T3' for r in b)}")
    with open(os.path.join(out_dir, "pool_B.jsonl"), "w") as f:
        for r in b:
            f.write(json.dumps(r) + "\n")
    # ---- A
    q = "(" + " OR ".join(f'abs:"{p}"' for p in A_NEED) + f") AND submittedDate:{A_WIN}"
    recs, total = fetch(q, raw_dir, "A")
    lines.append(f"API total for A query, {A_WIN} (all categories): {total}")
    a, bids = [], set(seen)
    for r in recs:
        if not ("2026-08-01" <= r["published"][:10] <= "2026-11-30") or archive(r["primary"]) is None:
            continue
        low = r["abstract"].lower()
        if any(p in low for p in B_PHRASES) or any(p in low for p in A_EXCL):
            continue
        if not any(p in low for p in A_NEED):
            continue
        if r["id"].split("v")[0] in bids:
            continue
        r["archive"], r["mech_skip"] = archive(r["primary"]), mech(r)
        a.append(r)
    a.sort(key=lambda r: (r["published"], r["id"]))
    lines.append(f"A pool (first days): {len(a)} (math {sum(r['archive'] == 'math' for r in a)}, "
                 f"physics {sum(r['archive'] == 'physics' for r in a)}); earliest {a[0]['published'] if a else '-'}, "
                 f"latest {a[-1]['published'] if a else '-'}")
    with open(os.path.join(out_dir, "pool_A.jsonl"), "w") as f:
        for r in a:
            f.write(json.dumps(r) + "\n")
    txt = "\n".join(lines)
    print(txt)
    with open(os.path.join(out_dir, "a2acw_pilot_pool_counts.txt"), "w") as f:
        f.write(txt + "\n")


if __name__ == "__main__":
    main()
