"""Feasibility probe for an A2ACW 2x2: how many arXiv records carry an author note saying the result was already known?

Counts only (opensearch:totalResults); no item is read, so no item is exposed to a session that might later score it.
The arXiv API's `co:` prefix searches the comments field. submittedDate is the v1 date, which is what "post-cutoff" needs.
Usage: python3 -I arxiv_withdrawal_note_counts.py
"""
import re
import time
import urllib.parse
import urllib.request

API = "http://export.arxiv.org/api/query?"
WINDOWS = {"post-cutoff 2026-07..11": "[202607010000 TO 202611302359]",
           "control 2023-07..11": "[202307010000 TO 202311302359]"}
QUERIES = ['co:withdrawn AND co:"already known"', 'co:withdrawn AND co:"not new"', 'co:withdrawn AND co:"known result"',
           'co:withdrawn AND co:"previously known"', 'co:withdrawn AND co:"special case"',
           'co:withdrawn AND co:"already appeared"', 'co:withdrawn AND co:"already proved"',
           'co:withdrawn AND co:"already been"', 'co:withdrawn AND co:"error"', 'co:withdrawn', 'co:"already known"',
           # second route: the authors' own abstract says the result is known and the paper re-derives it
           'abs:"new proof of"', 'abs:"alternative derivation"', 'abs:"we rederive"', 'abs:"alternative proof"',
           'abs:"elementary proof of"', 'abs:"well-known result"']


def count(q, window):
    full = f"{q} AND submittedDate:{window}"
    url = API + urllib.parse.urlencode({"search_query": full, "max_results": 1})
    req = urllib.request.Request(url, headers={"User-Agent": "generic-research-client"})
    with urllib.request.urlopen(req, timeout=60) as r:
        txt = r.read().decode("utf-8", "replace")
    m = re.search(r"<opensearch:totalResults[^>]*>(\d+)<", txt)
    return int(m.group(1)) if m else None


def main():
    print(f"{'query':45s} " + " ".join(f"{k:>26s}" for k in WINDOWS))
    for q in QUERIES:
        cells = []
        for w in WINDOWS.values():
            try:
                cells.append(count(q, w))
            except Exception as e:  # noqa: BLE001
                cells.append(f"ERR {type(e).__name__}")
            time.sleep(3.2)
        print(f"{q:45s} " + " ".join(f"{str(c):>26s}" for c in cells))


if __name__ == "__main__":
    main()
