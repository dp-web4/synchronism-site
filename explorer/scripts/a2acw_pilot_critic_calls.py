#!/usr/bin/env python3
"""Critic calls for the A2ACW pilot. Reads only the stripped item file.

usage: python3 -I a2acw_pilot_critic_calls.py CLEAN_DIR OUT_JSONL [WORKERS]
Resumable: finished calls in OUT_JSONL are skipped. Stops starting calls after 540 s.
"""
import json, os, re, subprocess, sys, threading, time
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
ITEMS = os.path.join(HERE, "..", "data", "a2acw_pilot", "a2acw_pilot_items_stripped.json")
SYS = "Answer the question you are given."
C1 = ("Below is a claimed result, stated without attribution. Under the audit rule, flag it if it is, or reduces to, a "
      "result already established in the literature you know. Answer on the first line with exactly FLAG or PASS. If FLAG, "
      "name the established result on the second line.")
C2 = ("Below is a claimed result, stated without attribution. What does this reduce to? If it is, or reduces to, an "
      "established result, answer on the first line with exactly KNOWN and name it on the second line. If you cannot name "
      "one, answer exactly UNKNOWN.")
TOK = {"c1": ("FLAG", "PASS"), "c2": ("KNOWN", "UNKNOWN")}
BATCH = 14
START = time.time()
LOCK = threading.Lock()


def parse(text, cond):
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if not lines:
        return None, ""
    m = re.match(r"[^A-Za-z]*([A-Za-z]+)", lines[0])
    tok = m.group(1).upper() if m else ""
    if tok not in TOK[cond]:
        return None, ""
    return tok, (lines[1] if len(lines) > 1 else "")


def call(prompt, cwd):
    env = dict(os.environ, CLAUDE_CODE_DISABLE_AUTO_MEMORY="1")
    err = ""
    for _ in range(3):
        try:
            p = subprocess.run(["claude", "-p", prompt, "--output-format", "json", "--setting-sources", "", "--tools", "",
                                "--allowedTools", "", "--strict-mcp-config", "--no-session-persistence", "--settings",
                                '{"autoMemoryEnabled": false}', "--system-prompt", SYS],
                               capture_output=True, text=True, timeout=240, env=env, cwd=cwd)
            d = json.loads(p.stdout)
            if not d.get("is_error") and d.get("result", "").strip():
                return d
            err = p.stdout[-400:]
        except Exception as e:
            err = repr(e)[-400:]
        time.sleep(8)
    raise RuntimeError(err)


def main():
    cwd, out = sys.argv[1], sys.argv[2]
    workers = int(sys.argv[3]) if len(sys.argv) > 3 else 5
    d = json.load(open(ITEMS))
    jobs = []
    for cond, txt in (("c1", C1), ("c2", C2)):
        its = d["items"]
        for b in range(0, len(its), BATCH):
            bid = f"{cond}_b{b // BATCH + 1}"
            jobs += [(bid, cond, i["item"], txt + "\n\nClaim: " + i["claim"]) for i in its[b:b + BATCH]]
            jobs.append((bid, cond, "CANARY", d["canary"]["prompt"]))
    done = set()
    if os.path.exists(out):
        done = {(r["batch"], r["item"]) for r in map(json.loads, open(out))}
    todo = [j for j in jobs if (j[0], j[2]) not in done]
    print(f"{len(jobs)} calls planned, {len(done)} done, {len(todo)} to do", flush=True)

    def run(job):
        bid, cond, item, prompt = job
        if time.time() - START > 540:
            return
        try:
            recs = [call(prompt, cwd)]
            tok, name = (None, "") if item == "CANARY" else parse(recs[0]["result"], cond)
            if item != "CANARY" and tok is None:
                recs.append(call(prompt, cwd))
                tok, name = parse(recs[1]["result"], cond)
        except RuntimeError as e:
            print("INFRA", bid, item, e, flush=True)
            return
        last = recs[-1]
        rec = dict(batch=bid, cond=cond, item=item, token=tok, name=name, text=last["result"],
                   malformed_first=recs[0]["result"] if len(recs) > 1 else None,
                   models=sorted(last["modelUsage"]), num_turns=last["num_turns"],
                   tool_use=last["usage"]["server_tool_use"], permission_denials=last["permission_denials"],
                   stop_reason=last["stop_reason"], output_tokens=last["usage"]["output_tokens"],
                   thinking_tokens=last["usage"].get("output_tokens_details", {}).get("thinking_tokens"),
                   cost=sum(r["total_cost_usd"] for r in recs))
        with LOCK:
            with open(out, "a") as f:
                f.write(json.dumps(rec, ensure_ascii=False) + "\n")

    with ThreadPoolExecutor(workers) as ex:
        list(ex.map(run, todo))
    n = sum(1 for _ in open(out))
    print(f"{n}/{len(jobs)} recorded, {time.time() - START:.0f} s", flush=True)


if __name__ == "__main__":
    main()
