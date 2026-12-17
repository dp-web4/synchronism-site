#!/usr/bin/env python3
"""Post-hoc (2026-12-17): on Chae's public catalogue, after RUWE<1.2 and relative PM error < 0.005 (Chae & Yoon 2026 sec 5.2.1), how many pairs
should sit at 1.5 < v~ < cap if the triple fraction after cuts is 0.10 +- 0.03 (their core calibration), and how many do?
Uses the PSS kernel (the one they adopt) and ours; one companion per system, as they assume. argv: real_csv"""
import sys
import numpy as np
import wb_real_vs_mock_2d as R
import wb_rate_gap_1217 as Z
import wb_pss_rebuild_1217 as P

rng = np.random.default_rng(17)
D = R.load(sys.argv[1])
Q = R.derive(D)
cap = 0.95 * 2.23 / np.sqrt(Q["M"])
rel = np.ones(len(cap), bool)
for a in ("1", "2"):
    for c in ("ra", "dec"):
        rel &= np.abs(D["mu" + a + c + "_err[mas/yr]"]) < 0.005 * np.abs(D["mu" + a + c + "[mas/yr]"])
base = (np.maximum(D["ruwe1"], D["ruwe2"]) < 1.2) & (D["R_chance"] < 0.01) & (cap > 1.7) & rel
for a, b in ((0.3, 0.7), (0.7, 1.4), (1.4, 3.0), (3.0, 10.0)):
    m = base & (D["s[kau]"] >= a) & (D["s[kau]"] < b) & (Q["d"] > 50)
    h = np.repeat(np.where(m)[0], max(1, 40000 // m.sum()))
    vt = Q["vt"][m]
    nt, nc = ((vt > 1.5) & (vt < cap[m])).sum(), (vt < 1.5).sum()
    strict = m & (D["R_chance"] < 1e-3)
    ts = (strict & (Q["vt"] > 1.5) & (Q["vt"] < cap)).sum() / (strict & (Q["vt"] < 1.5)).sum()
    print("s %.1f-%.1f kau: N(v~<1.5) %d, tail observed %d; tail ratio %.4f, with R<1e-3 %.4f" % (a, b, nc, nt, nt / nc, ts))
    for lab, kern in (("PSS kernel", lambda r, M, d, s: Z.comp_pss(r, M, d, s)), ("our kernel", lambda r, M, d, s: Z.comp_ours(r, M, d, s))):
        M1, M2, d, s = D["M1[Msun]"][h], D["M2[Msun]"][h], Q["d"][h], D["s[kau]"][h]
        X = Z.Pairs(rng, M1, M2, d, s, kern, rng.standard_normal(len(h)) * Q["sE"][h], rng.standard_normal(len(h)) * Q["sN"][h])
        k1, k2 = Z.cut(X.c1, X.G1, 1.2, ipd=None, cmd=None), Z.cut(X.c2, X.G2, 1.2, ipd=None, cmd=None)
        ch = cap[h]
        va, vb, v0 = X.vt["a"], X.vt["b"], X.vt["0"]
        pt = np.concatenate([((va > 1.5) & (va < ch))[k1], ((vb > 1.5) & (vb < ch))[k2]]).mean()
        pc = np.concatenate([(va < 1.5)[k1], (vb < 1.5)[k2]]).mean()
        b0t, b0c = ((v0 > 1.5) & (v0 < ch)).mean(), (v0 < 1.5).mean()
        f = np.linspace(0, 0.8, 8001)
        r = (f * pt + (1 - f) * b0t) / (f * pc + (1 - f) * b0c)
        e = np.sqrt(nt)
        print("    %s: f_trip from tail %.3f [%.3f, %.3f]; tail expected at f_trip 0.07/0.10/0.13: %s" % (
            lab, np.interp(nt / nc, r, f), np.interp((nt - e) / nc, r, f), np.interp((nt + e) / nc, r, f), np.round([nc * np.interp(x, f, r) for x in (0.07, 0.10, 0.13)], 0)), flush=True)
