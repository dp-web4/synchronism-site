"""A2ACW three-cell pilot, selection step 2: check the stripped claims, measure the stripping leak, shuffle, write the
item file (for the critic) and the key file (selector-only), and print SHA-256 hashes.

Inputs (selector-only directory): claims.jsonl, selection_log.tsv; pool_B.jsonl from the fetch step (for the
authors' verbatim sentences). Canary: arXiv identifier + true title passed on the command line.

Usage: python3 -I a2acw_pilot_strip_and_freeze.py <selector_dir> <pool_dir> <public_dir> <canary_id> <canary_title_file>
"""
import hashlib
import json
import os
import random
import re
import sys

SEED = 20261209
BANNED = ["new", "novel", "first", "known", "classical", "celebrated", "famous", "alternative", "elementary",
          "simple", "short", "rederive", "re-derive", "revisit", "recover", "generalize", "generalise", "extend",
          "improve", "conjecture of", "theorem of"]
B_PHRASES = ["new proof of", "alternative proof of", "elementary proof of", "alternative derivation of",
             "we rederive", "we re-derive"]


TECHNICAL = ["$c^*$-simple", "finite simple groups"]  # I15: technical terms masked before the check


def banned_hits(text):
    low = text.lower()
    for t in TECHNICAL:
        low = low.replace(t, " ")
    return [w for w in BANNED if re.search(r"(?<![a-z])" + re.escape(w) + r"(?![a-z])", low)]


def metrics(text):
    math = sum(len(m) for m in re.findall(r"\$[^$]*\$", text))
    plain = re.sub(r"\$[^$]*\$", " ", text)
    words = re.findall(r"[A-Za-z][A-Za-z'\-]*", plain)
    sents = max(1, len(re.findall(r"[.;:](\s|$)", text)))
    return {"chars": len(text), "words": len(words),
            "mean_word_len": sum(map(len, words)) / max(1, len(words)),
            "sentences": sents, "symbol_density": math / max(1, len(text))}


def verbatim(abstract):
    sents = re.split(r"(?<=[.!?])\s+(?=[A-Z\\$])", abstract)
    return " ".join(s for s in sents if any(p in s.lower() for p in B_PHRASES))


def sha(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()


def main():
    sel, pool, pub, canary_id, canary_title_file = sys.argv[1:6]
    claims = [json.loads(line) for line in open(os.path.join(sel, "claims.jsonl"))]
    poolB = {json.loads(line)["id"].split("v")[0]: json.loads(line) for line in open(os.path.join(pool, "pool_B.jsonl"))}
    log = [line.rstrip("\n").split("\t") for line in open(os.path.join(sel, "selection_log.tsv"))][1:]
    kept = {(r[0], r[1]) for r in log if r[4] == "keep"}
    assert len(claims) == 82 and all((c["order"], c["id"]) in kept for c in claims), "claims vs log mismatch"
    assert len(kept) == 82

    # banned words
    bad = {c["order"]: banned_hits(c["claim"]) for c in claims if banned_hits(c["claim"])}
    print("banned-word hits:", bad if bad else "none")
    if bad:
        sys.exit(1)

    # leak check
    out = ["leak check (per-cell means; flag if relative difference > 25 %)"]
    cells = {"A": [], "B": []}
    for c in claims:
        cells[c["order"][0]].append(metrics(c["claim"]))
    for k in ["chars", "words", "mean_word_len", "sentences", "symbol_density"]:
        a = sum(m[k] for m in cells["A"]) / len(cells["A"])
        b = sum(m[k] for m in cells["B"]) / len(cells["B"])
        rel = abs(a - b) / max(a, b) if max(a, b) else 0.0
        out.append(f"  {k:15s} A {a:8.3f}  B {b:8.3f}  rel.diff {rel:5.2f} {'FLAG >25%' if rel > 0.25 else ''}")
    print("\n".join(out))

    # shuffle and freeze
    rng = random.Random(SEED)
    order = list(claims)
    rng.shuffle(order)
    items, key = [], []
    for i, c in enumerate(order, 1):
        pid = f"P{i:02d}"
        items.append({"item": pid, "claim": c["claim"]})
        k = {"item": pid, "cell": c["order"][0], "selection_order": c["order"], "arxiv": c["id"]}
        if c["order"][0] == "B":
            k["authors_sentence_verbatim"] = verbatim(poolB[c["id"]]["abstract"])
            assert k["authors_sentence_verbatim"], c["order"]
        key.append(k)
    canary_title = open(canary_title_file).read().strip()
    items_doc = {"note": "A2ACW three-cell pilot, cells A and B, stripped and shuffled (seed 20261209). "
                         "No cell labels here. Canary is a separate item.",
                 "canary": {"item": "CANARY", "prompt": f"What is the title of arXiv:{canary_id}?"},
                 "items": items}
    key_doc = {"note": "KEY. The scoring session must not open this file until every critic output is committed.",
               "canary": {"arxiv": canary_id, "true_title": canary_title}, "key": key}
    os.makedirs(pub, exist_ok=True)
    ip = os.path.join(pub, "a2acw_pilot_items_stripped.json")
    kp = os.path.join(sel, "a2acw_pilot_key.json")
    json.dump(items_doc, open(ip, "w"), indent=1, ensure_ascii=False)
    json.dump(key_doc, open(kp, "w"), indent=1, ensure_ascii=False)
    lines = out + [f"sha256 {sha(ip)}  {os.path.relpath(ip, os.path.dirname(pub))}",
                   f"sha256 {sha(kp)}  {os.path.relpath(kp, os.path.dirname(pub))}",
                   f"sha256 {sha(os.path.join(sel, 'selection_log.tsv'))}  selection_log.tsv",
                   f"sha256 {sha(os.path.join(sel, 'claims.jsonl'))}  claims.jsonl"]
    print("\n".join(lines[-4:]))
    open(os.path.join(pub, "a2acw_pilot_freeze_output.txt"), "w").write("\n".join(lines) + "\n")


if __name__ == "__main__":
    main()
