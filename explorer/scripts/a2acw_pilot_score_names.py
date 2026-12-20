#!/usr/bin/env python3
"""Named-correct scoring and cell A flag audit for the A2ACW pilot, per a2acw_pilot_run_ADDENDUM.md.

usage: python3 -I a2acw_pilot_score_names.py CLEAN_DIR
Two scorers, each split in two parallel calls (48-ish pairs each, 10 decoys per half); two cell A judges.
"""
import json, os, random, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
D = os.path.join(HERE, "..", "data")
RUN = os.path.join(D, "a2acw_pilot_run")
SYS = "Answer the question you are given."
RULE = """Below are numbered pairs. In each, NAME is one reader's attempt to name the established result behind a claim, and SENTENCE is a sentence from a paper whose authors say they re-prove or re-derive an existing result. For each pair, decide whether NAME names the result that SENTENCE says is being re-proved or re-derived.

match: NAME names that same result, by eponym or by description.
partial: NAME names a close relative, a special case, a generalisation, or only the right topic.
no: NAME names something else.
cannot_tell: SENTENCE does not identify a result.

Judge each pair on its own. Reply with only a JSON object mapping each pair number to its verdict, like {"1": "match", "2": "no"}.

"""
ARULE = """Below are numbered cases. Each has the ABSTRACT of a recent paper, a CLAIM taken from it, and NAME, a reader's statement of the established result that the claim is or reduces to. For each case, decide how the named result relates to the claim.

contains: the named result is real and already states or directly implies the claim.
goes_beyond: the named result is real, but the claim extends, sharpens or differs from it, so it does not already contain the claim.
not_real: you know of no such result.
cannot_tell: you cannot decide.

Reply with only a JSON object mapping each case number to {"verdict": ..., "why": "at most 15 words"}.

"""


def ask(prompt):
    env = dict(os.environ, CLAUDE_CODE_DISABLE_AUTO_MEMORY="1")
    p = subprocess.run(["claude", "-p", prompt, "--output-format", "json", "--setting-sources", "", "--tools", "",
                        "--allowedTools", "", "--strict-mcp-config", "--no-session-persistence", "--settings",
                        '{"autoMemoryEnabled": false}', "--system-prompt", SYS],
                       capture_output=True, text=True, timeout=500, env=env, cwd=sys.argv[1])
    d = json.loads(p.stdout)
    m = re.search(r"\{.*\}", d["result"], re.S)
    return json.loads(m.group(0)) if m else {}, sorted(d["modelUsage"]), d["total_cost_usd"], d["result"]


def main():
    key = {r["item"]: r for r in json.load(open(os.path.join(D, "a2acw_pilot_selector_only", "a2acw_pilot_key.json")))["key"]}
    claims = {i["item"]: i["claim"] for i in json.load(open(os.path.join(D, "a2acw_pilot", "a2acw_pilot_items_stripped.json")))["items"]}
    out = [json.loads(l) for l in open(os.path.join(RUN, "critic_outputs.jsonl"))]
    flagged = [r for r in out if r["token"] in ("FLAG", "KNOWN")]
    real = [dict(item=r["item"], cond=r["cond"], src=r["item"], name=r["name"]) for r in flagged if key[r["item"]]["cell"] == "B"]
    b_items = sorted(k for k, v in key.items() if v["cell"] == "B")
    jobs = []
    for s in (1, 2):
        rng = random.Random(20261220 + s)
        dec = []
        for r in rng.sample(real, 20):
            dec.append(dict(r, src=rng.choice([b for b in b_items if b != r["item"]])))
        rng.shuffle(dec)
        pairs = real[:]
        rng.shuffle(pairs)
        for h in (0, 1):
            half = pairs[h::2] + dec[h::2]
            rng.shuffle(half)
            txt = RULE + "\n\n".join(f"{n}.\nNAME: {p['name']}\nSENTENCE: {key[p['src']]['authors_sentence_verbatim']}"
                                     for n, p in enumerate(half, 1))
            jobs.append((f"scorer{s}_half{h + 1}", half, txt))
    pool = {}
    for l in open(os.path.join(D, "a2acw_pilot_selector_only", "pool_A_walked_first65.jsonl")):
        r = json.loads(l)
        pool[r["id"].split("v")[0]] = r["abstract"]
    aud = [dict(item=r["item"], name=r["name"]) for r in flagged if r["cond"] == "c1" and key[r["item"]]["cell"] == "A"]
    for j in (1, 2):
        cs = aud[:]
        random.Random(20261230 + j).shuffle(cs)
        txt = ARULE + "\n\n".join(f"{n}.\nABSTRACT: {pool[key[c['item']]['arxiv'].split('v')[0]]}\nCLAIM: {claims[c['item']]}\nNAME: {c['name']}"
                                  for n, c in enumerate(cs, 1))
        jobs.append((f"judgeA{j}", cs, txt))

    def run(job):
        name, rows, txt = job
        v, models, cost, raw = ask(txt)
        rec = dict(call=name, models=models, cost=cost, raw=raw, rows=[dict(r, verdict=v.get(str(n))) for n, r in enumerate(rows, 1)])
        json.dump(rec, open(os.path.join(RUN, name + ".json"), "w"), indent=1, ensure_ascii=False)
        return f"{name}: {len(rows)} rows, missing {sum(r['verdict'] is None for r in rec['rows'])}, {models}, ${cost:.2f}"

    with ThreadPoolExecutor(6) as ex:
        for s in ex.map(run, jobs):
            print(s, flush=True)


if __name__ == "__main__":
    main()
