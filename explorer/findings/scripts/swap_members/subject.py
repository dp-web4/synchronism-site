"""One AI subject = one isolated `claude -p` call. No tools, no memory. MAX_THINKING_TOKENS=0 is set, but calls still report some thinking tokens."""
import json, os, re, subprocess

ISO = "/tmp/swap1226/iso"
SYSTEM = ("You are taking part in a group exercise. Several participants answer the same "
          "question aloud, in turn. Give your own answer in exactly the format asked for, "
          "with no other text.")

PEBBLE = "The group uses a small grey pebble as a token. It has no name yet. Is it a '{}' or a '{}'?"


def word(a, b):
    return dict(text=PEBBLE.format(a, b), kind="word", options=[a, b],
                fmt=f"Reply with one word, {a} or {b}, and nothing else.")


QUESTIONS = {
    "dot": dict(
        text=("In a completely dark room, one small point of light was shown for two seconds. "
              "It seemed to drift. Nobody measured it. How far did it move, in inches?"),
        fmt="Reply with one number (decimals allowed) and nothing else.", kind="number"),
    "dax_wug": word("dax", "wug"),
    "blicket_toma": word("blicket", "toma"),
    "fep_zup": word("fep", "zup"),
}


def prompt(q, transcript):
    """transcript: list of (round, speaker, answer); 'You' marks the subject's own answers."""
    Q = QUESTIONS[q]
    s = Q["text"] + "\n\n"
    if transcript:
        s += "Answers so far:\n"
        last = None
        for r, who, a in transcript:
            if r != last:
                s += f"Round {r}\n"
                last = r
            s += f"  {who}: {a}\n"
        s += "\n"
    return s + "It is your turn. " + Q["fmt"]


def parse(q, text):
    Q = QUESTIONS[q]
    if Q["kind"] == "number":
        m = re.search(r"\d+(?:\.\d+)?", text)
        return float(m.group()) if m else None
    hits = [o for o in Q["options"] if re.search(rf"\b{o}\b", text.lower())]
    return hits[0] if len(hits) == 1 else None


def ask(q, transcript, model="claude-haiku-5-5", tries=4):
    env = dict(os.environ, CLAUDE_CODE_DISABLE_AUTO_MEMORY="1", MAX_THINKING_TOKENS="0")
    cmd = ["claude", "-p", "--model", model, "--setting-sources", "", "--settings",
           '{"autoMemoryEnabled": false}', "--tools", "", "--strict-mcp-config",
           "--no-session-persistence", "--system-prompt", SYSTEM, "--output-format", "json",
           prompt(q, transcript)]
    err = None
    for _ in range(tries):
        try:
            p = subprocess.run(cmd, cwd=ISO, env=env, capture_output=True, text=True, timeout=90,
                               stdin=subprocess.DEVNULL)
            d = json.loads(p.stdout)
            if isinstance(d, list):
                d = [x for x in d if x.get("type") == "result"][-1]
            v = parse(q, d.get("result", ""))
            if v is not None and not d.get("is_error"):
                u = d["usage"].get("output_tokens_details", {})
                return dict(value=v, raw=d["result"][:200], models=sorted(d["modelUsage"]),
                            cost=d["total_cost_usd"], thinking=u.get("thinking_tokens", 0))
            err = d.get("result", "")[:200]
        except Exception as e:  # retried; fatal if it persists
            err = repr(e)[:200]
    raise RuntimeError(f"no usable answer for {q}: {err}")
