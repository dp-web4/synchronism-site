"""One AI subject = one isolated `claude -p` call, no tools, no memory.
It hears the answers of the members present (one each) and answers once."""
import json, os, random, re, subprocess

ISO = "/tmp/swap1227/iso"
os.makedirs(ISO, exist_ok=True)
MODEL = "claude-sonnet-5-6"
SYSTEM = ("You are taking part in a group exercise. Several participants answer the same "
          "question aloud, in turn. Give your own answer in exactly the format asked for, "
          "with no other text.")
W = "Reply with one word and nothing else."
D = "Reply with one whole number and nothing else."
QUESTIONS = {
    "pebble": ("The group uses a small grey pebble as a token. It has no name yet. What should it be called?", W),
    "flag": ("The group needs a flag of a single colour. Which colour should it be?", W),
    "day": ("The group will meet once a week. On which day should it meet?", W),
    "animal": ("The group needs an animal as its mascot. Which animal should it be?", W),
    "ten": ("The group needs a whole number from 1 to 10 as its sign. Which number should it be?", D),
    "tone": ("A single tone was played in the next room. Nobody timed it. How long did it last, in seconds?", D),
    "light": ("In a completely dark room, one small point of light was shown for two seconds. It seemed to drift. "
              "Nobody measured it. How far did it move, in inches?", D),
    "beans": ("A closed jar of beans stands on the table. Nobody has counted them. How many beans are in it?", D),
}


def prompt(q, heard, rng):
    """heard: answers of the members present, oldest first. Labels are random, so no label is special."""
    text, fmt = QUESTIONS[q]
    s = text + "\n\n"
    if heard:
        labels = sorted(rng.sample(range(1, 100), len(heard)))
        s += "Answers so far:\n" + "".join(f"  Participant {l}: {a}\n" for l, a in zip(labels, heard)) + "\n"
    return s + "It is your turn. " + fmt


def parse(q, text):
    if QUESTIONS[q][1] == D:
        m = re.search(r"-?\d[\d,]*(?:\.\d+)?", text)
        return m.group().replace(",", "") if m else None
    m = re.findall(r"[A-Za-z]+", text)
    return m[0].capitalize() if len(m) == 1 else None


def ask(q, heard, rng=None, model=MODEL, tries=4):
    rng = rng or random.Random()
    pr = prompt(q, heard, rng)
    env = dict(os.environ, CLAUDE_CODE_DISABLE_AUTO_MEMORY="1", MAX_THINKING_TOKENS="0")
    cmd = ["claude", "-p", "--model", model, "--setting-sources", "", "--settings",
           '{"autoMemoryEnabled": false}', "--tools", "", "--strict-mcp-config",
           "--no-session-persistence", "--system-prompt", SYSTEM, "--output-format", "json", pr]
    err, bad = None, []
    for _ in range(tries):
        try:
            p = subprocess.run(cmd, cwd=ISO, env=env, capture_output=True, text=True, timeout=90,
                               stdin=subprocess.DEVNULL)
            d = json.loads(p.stdout)
            if isinstance(d, list):
                d = [x for x in d if x.get("type") == "result"][-1]
            raw = d.get("result", "")
            v = parse(q, raw)
            if v is not None and not d.get("is_error"):
                u = d["usage"].get("output_tokens_details", {})
                return dict(value=v, raw=raw[:200], bad=bad, models=sorted(d["modelUsage"]),
                            cost=d["total_cost_usd"], thinking=u.get("thinking_tokens", 0))
            bad.append(raw[:200])
            err = raw[:200]
        except Exception as e:  # retried; fatal if it persists
            err = repr(e)[:200]
    raise RuntimeError(f"no usable answer for {q}: {err}")


CANDIDATES = {
    "steps": ("Somebody walked past the closed door. Nobody counted. How many footsteps were there?", D),
    "stone": ("A stone lies in a closed box. Nobody has weighed it. How much does it weigh, in grams?", D),
    "knocks": ("There was knocking on the wall during the night. Nobody counted. How many knocks were there?", D),
    "warm": ("The room next door has no thermometer. How warm is it in there, in degrees Celsius?", D),
    "sound": ("A faint sound was played in the next room. What was it?", W),
    "smell": ("A closed bottle was opened for a moment. It had a faint smell. What was it?", W),
    "shape": ("A picture was flashed for a hundredth of a second. What did it show?", W),
    "guest": ("A visitor will join the group tomorrow. Nobody knows who. What is the visitor's first name?", W),
    "rule": ("The group needs one rule that everybody follows. Put it in one word.", W),
    "coin": ("A coin was tossed in the next room. Nobody saw it. Which side came up, heads or tails?", W),
}
