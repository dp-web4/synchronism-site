"""Parse Mistele et al. 2024 (arXiv:2406.09685v1) Table 1 (plots/Vc-table.tex in the arXiv source) to CSV.

Usage: python3 -I mistele2024_parse_vc.py <path/to/Vc-table.tex> <out.csv>
Columns: sample, log10R_kpc, bin, Vc, stat, sys   (empty cells -> skipped)
"""
import re
import sys

src, out = sys.argv[1], sys.argv[2]
t = open(src).read()
body = t.split("startdata", 1)[1].replace("\\enddata", "")
rows = body.split("\\\\")
cell = re.compile(r"\$\s*([\d.\-]+)\s*\\pm\s*([\d.]+)\s*\\pm\s*([\d.]+)\s*\$")
lines = ["sample,log10R_kpc,bin,Vc,stat,sys"]
for r in rows:
    s = re.sub(r"\s+", " ", r).strip()
    if not s:
        continue
    parts = [p.strip() for p in s.split("&")]
    sample = parts[0].strip("% ").strip()
    m = re.search(r"\$([\d.\-]+)\$", parts[1])
    if not m:
        continue
    logr = m.group(1)
    for b, p in enumerate(parts[2:], start=1):
        c = cell.search(p)
        if c:
            lines.append(f"{sample},{logr},{b},{c.group(1)},{c.group(2)},{c.group(3)}")
open(out, "w").write("\n".join(lines) + "\n")
print(len(lines) - 1, "cells")
