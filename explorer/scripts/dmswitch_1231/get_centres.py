"""Fetch host-galaxy centres (J2000, deg) by name. Generic client; public object names only. Parallel, time-limited."""
import json, re, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
H = {"M101": "M101", "U9391": "UGC9391"}
for n in "1015 1309 1365 1448 2442 3021 3370 3447 3972 3982 4038 4258 4424 4536 4639 5584 5917 7250".split():
    H["N" + n] = "NGC" + n

def sesame(name):
    for base in ("https://cds.unistra.fr/cgi-bin/nph-sesame/-oI/SNV?", "https://vizier.cfa.harvard.edu/viz-bin/nph-sesame/-oI/SNV?"):
        try:
            t = urllib.request.urlopen(base + name, timeout=20).read().decode()
            m = re.search(r"%J\s+([\d.]+)\s+([+-][\d.]+)", t)
            if m: return float(m[1]), float(m[2]), "sesame"
        except Exception as e: err = str(e)
    return None

def ned(name):
    try:
        d = json.dumps({"name": {"v": name}}).encode()
        r = urllib.request.Request("https://ned.ipac.caltech.edu/srs/ObjectLookup", data=b"json=" + d)
        j = json.loads(urllib.request.urlopen(r, timeout=20).read())
        p = j["Preferred"]["Position"]; return p["RA"], p["Dec"], "ned"
    except Exception as e: return None

with ThreadPoolExecutor(10) as ex:
    S = dict(zip(H, ex.map(sesame, H.values()))); N = dict(zip(H, ex.map(ned, H.values())))
print("host sesame ned", file=sys.stderr)
out = {}
for h in H:
    print(h, S[h], N[h], file=sys.stderr); out[h] = N[h] or S[h]
json.dump(out, open(sys.argv[1], "w"), indent=0)
