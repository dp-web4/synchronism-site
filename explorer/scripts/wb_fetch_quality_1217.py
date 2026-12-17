#!/usr/bin/env python3
"""Arm C of PREREG 2026-12-17: fetch Gaia DR3 quality columns for every pair with G<17, s 1.25-10 kau, R_chance<0.01.
Public ids only, ESA Gaia archive TAP. Selection does not use velocities. argv: real_csv out_csv"""
import csv
import sys
import time
import urllib.parse
import urllib.request
import numpy as np

path, out = sys.argv[1], sys.argv[2]
rows = list(csv.DictReader(open(path)))


def col(k):
    return np.array([float(r[k]) if r[k] not in ("", "nan") else np.nan for r in rows])


s, R, d = col("s[kau]"), col("R_chance"), col("d1[pc]")
G = np.maximum(col("MagG1") + col("A_G1[mag]"), col("MagG2") + col("A_G2[mag]")) + 5 * np.log10(d / 10)
sel = np.where((s > 1.25) & (s < 10) & (R < 0.01) & (G < 17))[0]
ids = sorted({rows[i]["source_id1"] for i in sel} | {rows[i]["source_id2"] for i in sel})
print("pairs", len(sel), "sources", len(ids), flush=True)
URL = "https://gea.esac.esa.int/tap-server/tap/sync"
COLS = "source_id,phot_g_mean_mag,ipd_frac_multi_peak,astrometric_chi2_al,astrometric_n_good_obs_al,ruwe,non_single_star"
with open(out, "w") as f:
    head = False
    for st in range(0, len(ids), 400):
        q = "SELECT %s FROM gaiadr3.gaia_source WHERE source_id IN (%s)" % (COLS, ",".join(ids[st:st + 400]))
        data = urllib.parse.urlencode(dict(REQUEST="doQuery", LANG="ADQL", FORMAT="csv", QUERY=q)).encode()
        txt = ""
        for _ in range(5):
            try:
                txt = urllib.request.urlopen(urllib.request.Request(URL, data=data), timeout=120).read().decode()
                if txt.startswith("source_id"):
                    break
            except Exception as ex:
                txt = "ERR %s" % ex
            time.sleep(5)
        ls = txt.strip().split("\n")
        if not ls[0].startswith("source_id"):
            print("failed chunk", st, ls[0][:100], flush=True)
            continue
        if not head:
            f.write(ls[0] + "\n")
            head = True
        f.write("\n".join(ls[1:]) + "\n")
        f.flush()
        if st % 4000 == 0:
            print("done", st, flush=True)
print("finished", flush=True)
