"""POST HOC checks on the inner/outer signal. usage: break_it.py shuffle SEED N | optical | colour | crowd | hosts"""
import sys, os
import numpy as np
arg = sys.argv[1:]; sys.argv = ["x", "none", "1"]
import inner_outer as I
G, ALL, HO = I.G, I.ALL, I.HO
def sub(m): return {h: {k: v[m(h)] for k, v in G[h].items() if k != "pk"} for h in ALL}
if arg[0] == "shuffle":                       # stars keep their magnitude, colour, metal; only the radius is dealt out again
    rng = np.random.default_rng(int(arg[1])); out = []
    pk = {h: I.cutprior(h, 1.0, G[h]["r"]) for h in ALL}
    for _ in range(int(arg[2])):
        D = {}
        for h in ALL:
            p = rng.permutation(len(G[h]["r"])); D[h] = {k: v[p] for k, v in G[h].items()}; D[h]["r"] = G[h]["r"]; D[h]["pk"] = pk[h]
        s = I.summ(I.fit(D, ALL, 1.0)); out.append((s[0], s[3]))
    np.save(f"/tmp/dj1231/shuf_{arg[1]}.npy", np.array(out))
if arg[0] == "optical":
    O = {}
    for l in open(I.M.D0 + "/optical_wes_R22_for19fromR16.dat"):
        s = l.split()
        if s and s[0] in G: O[(s[0], s[1], s[2])] = (float(s[7]), float(s[8]), float(s[5]))
    K = {h: [] for h in ALL}
    for l in open(I.M.D0 + "/R22_orig19_NIR.out"):
        s = l.split()
        if s and s[0] in K: K[s[0]].append(O.get((s[0], s[1], s[2]), (np.nan,) * 3))
    D, N = {}, {}
    for h in ALL:
        o = np.argsort(I.M.ceph[h][:, 0]); a = np.array(K[h])[o]; d = G[h]; ok = np.isfinite(a[:, 0])
        vi = a[:, 2]; b = {k: v[ok] for k, v in d.items()}; D[h] = dict(b, y=(a[:, 0] - 1.3 * vi)[ok], s=a[ok, 1]); N[h] = b
    print("stars with both bands:", sum(len(v["r"]) for v in D.values()), "of", sum(len(v["r"]) for v in G.values()))
    I.show("same stars, infrared W_H", I.fit(N, ALL, 1.0)); I.show("same stars, optical W_I = I - 1.3 (V-I)", I.fit(D, ALL, 1.0))
    I.show("optical, 19 hosts", I.fit(D, HO, 1.0)); I.show("optical, N4258", I.fit(D, ["N4258"], 1.0))
    d15 = {h: {k: v[D[h]["P"] > 15] for k, v in D[h].items()} for h in ALL}; I.show("optical, P > 15 d", I.fit(d15, ALL, 1.0))
if arg[0] == "colour":
    vi = {}
    for h in ALL: vi[h] = np.array([r[1] for r in I.rows[h]])[np.argsort(I.M.ceph[h][:, 0])]
    for R in (0., .2, .55):
        I.show(f"dust coefficient {R} instead of .386", I.fit({h: dict(G[h], y=G[h]["y"] + (.386 - R) * vi[h]) for h in ALL}, ALL, 1.0))
    I.show("V-I itself in place of W (positive = outer bluer)", I.fit({h: dict(G[h], y=vi[h] - 3.3 * G[h]["x"], s=np.full(len(vi[h]), .15)) for h in ALL}, ALL, 1.0))
if arg[0] == "crowd":
    rk = {h: np.arange(len(G[h]["r"])) / len(G[h]["r"]) for h in ALL}
    I.show("inner third removed", I.fit(sub(lambda h: rk[h] > 1 / 3), ALL, 1.0)); I.show("outer third removed", I.fit(sub(lambda h: rk[h] < 2 / 3), ALL, 1.0))
    md = {h: np.median(G[h]["s"]) for h in ALL}
    I.show("less crowded half (small listed error)", I.fit(sub(lambda h: G[h]["s"] <= md[h]), ALL, 1.0)); I.show("more crowded half", I.fit(sub(lambda h: G[h]["s"] > md[h]), ALL, 1.0))
if arg[0] == "hosts":
    LP = {}
    for h in ALL:
        p = I.fit(G, [h], 1.0); s = I.summ(p); LP[h] = p; print(f"  {h:6} n={len(G[h]['r']):3} delta {s[0]:+.3f} [{s[1]:+.3f},{s[2]:+.3f}] {s[3]:+.1f} sigma")
    for F in (.25, .5, 1.0, 2.0, 4.0): I.show(f"switch at 1e7/{F}", I.fit(G, ALL, F))
