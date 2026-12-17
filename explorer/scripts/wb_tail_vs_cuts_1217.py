#!/usr/bin/env python3
"""Arm C of PREREG 2026-12-17 (26c761f). Tail ratio T = N(1.5<v~<cap)/N(v~<1.5) in Chae's public DR3 catalogue at successive cut levels,
and the per-star companion rate F each level implies under Newton. If the model's survival fractions are right, F does not change with the cut.
argv: real_csv quality_csv [kernel ours|pss] [Rmax]"""
import csv
import sys
import numpy as np
from scipy.spatial import cKDTree
import wb_real_vs_mock_2d as R
import wb_rate_gap_1217 as Z
import wb_pss_rebuild_1217 as P

path, qpath = sys.argv[1], sys.argv[2]
KERN = sys.argv[3] if len(sys.argv) > 3 else "ours"
RMAX = float(sys.argv[4]) if len(sys.argv) > 4 else 0.01
rng = np.random.default_rng(1217)
D = R.load(path)
rows = list(csv.DictReader(open(path)))
Q = R.derive(D)
I = {r["source_id"]: r for r in csv.DictReader(open(qpath))}


def col(name, sid):
    return np.array([float(I[r[sid]][name]) if r[sid] in I and I[r[sid]][name] not in ("", "null") else np.nan for r in rows])


def num(k):
    return np.array([float(r[k]) if r[k] not in ("", "nan") else np.nan for r in rows])


G1, G2 = col("phot_g_mean_mag", "source_id1"), col("phot_g_mean_mag", "source_id2")
ipd = np.maximum(col("ipd_frac_multi_peak", "source_id1"), col("ipd_frac_multi_peak", "source_id2"))
uw1 = np.sqrt(col("astrometric_chi2_al", "source_id1") / (col("astrometric_n_good_obs_al", "source_id1") - 5))
uw2 = np.sqrt(col("astrometric_chi2_al", "source_id2") / (col("astrometric_n_good_obs_al", "source_id2") - 5))
MG1, MG2, B1, B2 = num("MagG1"), num("MagG2"), num("bp_rp1"), num("bp_rp2")
cap = 0.95 * 2.23 / np.sqrt(Q["M"])
base = (D["s[kau]"] > 1.25) & (D["s[kau]"] < 10) & (D["R_chance"] < RMAX) & (G1 < 17) & (G2 < 17) & np.isfinite(ipd) & np.isfinite(uw1 * uw2) & (cap > 1.7) & (np.hypot(Q["sE"], Q["sN"]) / Q["vN"] < 0.3)
print("base pairs %d (with quality columns); median d %.0f pc, M_tot %.2f, s %.1f kau; kernel %s; R<%g" % (base.sum(), np.median(Q["d"][base]), np.median(Q["M"][base]), np.median(D["s[kau]"][base]), KERN, RMAX))

# u0(G): chi2 statistic over RUWE for ordinary stars
rr1, rr2 = D["ruwe1"], D["ruwe2"]
g = np.r_[G1[base], G2[base]]
u = np.r_[uw1[base] / rr1[base], uw2[base] / rr2[base]]
gb = np.arange(8, 17.5, 0.5)
um = np.array([np.median(u[(g >= a) & (g < a + 0.5)]) if ((g >= a) & (g < a + 0.5)).sum() > 10 else np.nan for a in gb])
fin = np.isfinite(um)


def u0(G):
    return np.interp(G, gb[fin] + 0.25, um[fin])


print("u0(G) = sqrt(chi2/nu)/RUWE at G=10,12,14,16: %s -> Banik's cut equals RUWE < %s" % (np.round(u0(np.array([10, 12, 14, 16.0])), 2), np.round(Z.uwe_cut_ruwe(np.array([10, 12, 14, 16.0]), u0(np.array([10, 12, 14, 16.0]))), 2)))


def poly(br):
    x = br - 1.4
    return 6.997 + 3.229 * x - 1.282 * x**2 + 0.608 * x**3 + 0.473 * x**4 - 0.269 * x**5


def dbscan(X, eps, m):
    """DBSCAN, manhattan metric; returns the largest cluster mask."""
    t = cKDTree(X)
    nb = t.query_ball_point(X, eps, p=1)
    core = np.array([len(q) >= m for q in nb])
    lab = -np.ones(len(X), int)
    c = 0
    for i in np.where(core)[0]:
        if lab[i] >= 0:
            continue
        st = [i]
        lab[i] = c
        while st:
            j = st.pop()
            if not core[j]:
                continue
            for k in nb[j]:
                if lab[k] < 0:
                    lab[k] = c
                    st.append(k)
        c += 1
    return lab == np.bincount(lab[lab >= 0]).argmax()


dM1, dM2 = MG1 - poly(B1), MG2 - poly(B2)
ru = np.maximum(rr1, rr2)
kb = (uw1 <= 1.2 * np.maximum(1, np.exp(-0.2 * (G1 - 19.5)))) & (uw2 <= 1.2 * np.maximum(1, np.exp(-0.2 * (G2 - 19.5))))
clean = base & (ru < 1.2) & (ipd <= 2) & (B1 > 0.068) & (B1 < 3.16) & (B2 > 0.068) & (B2 < 3.16)
idx = np.where(clean)[0]
frac = {}
lob = {}
for m in (30, 60, 100, 160):
    inb = dbscan(np.column_stack([dM1[idx], dM2[idx]]), 0.08, m)
    k = np.zeros(len(base), bool)
    k[idx[inb]] = True
    lob[m] = k
    frac[m] = inb.mean()
print("lobster body (eps 0.08, manhattan): kept fraction by min_samples %s; PSS keep 0.579" % {m: round(f, 3) for m, f in frac.items()})
mbest = min(frac, key=lambda m: abs(frac[m] - 0.579))
LK = lob[mbest]
dl = dM1 - dM2
core = dl[clean & (np.abs(dl) < 1.5)]
lo, hi = np.percentile(dl[LK], [1, 99])
print("using min_samples %d; retained |dM1-dM2| 1-99%%: %.2f to %.2f mag" % (mbest, lo, hi))


def lob_keep(exc, sign):
    """Chance that a companion of luminosity excess exc leaves the pair inside the band the cut actually keeps, relative to no companion.
    Colour change is ignored, so this overstates the removal of near-equal companions a little and says nothing about faint ones."""
    x = np.sort(core[(core > lo) & (core < hi)])                    # ordinary pairs inside the band
    sh = -exc * sign                                                # brighter -> MG smaller
    return np.clip((np.searchsorted(x, hi - sh) - np.searchsorted(x, lo - sh)) / len(x), 0, 1)


vt = Q["vt"]
tail, core_v = (vt > 1.5) & (vt < cap), vt < 1.5
h = np.where(base)[0]
rep = max(1, int(60000 / len(h)))
hh = np.repeat(h, rep)
M1, M2, d, s = D["M1[Msun]"][hh], D["M2[Msun]"][hh], Q["d"][hh], D["s[kau]"][hh]
nx, ny = rng.standard_normal(len(hh)) * Q["sE"][hh], rng.standard_normal(len(hh)) * Q["sN"][hh]
kern = (lambda r, M, d, s: Z.comp_ours(r, M, d, s)) if KERN == "ours" else (lambda r, M, d, s: Z.comp_pss(r, M, d, s, q_lo=0.1))
X = Z.Pairs(rng, M1, M2, d, s, kern, nx, ny)
X.G1, X.G2 = G1[hh], G2[hh]
ch = cap[hh]
wt = lambda v: (v > 1.5) & (v < ch)
wc = lambda v: v < 1.5


def kk(rm1, rm2, ipd_=None, cmd=None, band=False):
    """Resolved companions: the parent catalogue drops pairs with a resolved third member, so theta>1 with G<20 is always out."""
    k1 = Z.cut(X.c1, X.G1, ruwe_max=rm1, ipd=ipd_, faint=1.0, cmd=cmd)
    k2 = Z.cut(X.c2, X.G2, ruwe_max=rm2, ipd=ipd_, faint=1.0, cmd=cmd)
    if band:
        k1, k2 = k1 * lob_keep(X.c1["exc"], 1.0), k2 * lob_keep(X.c2["exc"], -1.0)
    return k1 * 1.0, k2 * 1.0


R1, R2 = Z.uwe_cut_ruwe(X.G1, u0(X.G1)), Z.uwe_cut_ruwe(X.G2, u0(X.G2))
LEV = [("no astrometric cut", base, kk(1e9, 1e9)),
       ("IPD<=2 only", base & (ipd <= 2), kk(1e9, 1e9, (0.3, 9e9))),
       ("Banik chi2 cut + IPD", base & kb & (ipd <= 2), kk(R1, R2, (0.3, 9e9))),
       ("RUWE<1.4", base & (ru < 1.4), kk(1.4, 1.4)),
       ("RUWE<1.2", base & (ru < 1.2), kk(1.2, 1.2)),
       ("RUWE<1.2 + IPD", clean, kk(1.2, 1.2, (0.3, 9e9))),
       ("+ lobster | model 0.4 mag", LK, kk(1.2, 1.2, (0.3, 9e9), 0.4)),
       ("+ lobster | model = band", LK, kk(1.2, 1.2, (0.3, 9e9), None, True))]
print("\n%-28s %6s %5s  %-16s %-10s %s" % ("cut level", "N", "Ntail", "T (data)", "surv.", "F per star [16-84, counting only]"))
Fb = {}
for lab, m, (k1, k2) in LEV:
    nt, nc = (m & tail).sum(), (m & core_v).sum()
    Ct, Cc = X.coef(wt, k1, k2), X.coef(wc, k1, k2)
    T = nt / nc
    F = Z.solve(Ct, Cc, T)
    e = np.sqrt(nt) / nc
    Fb[lab] = F
    print("%-28s %6d %5d  %.4f+-%.4f  %.3f     %.3f [%.3f, %.3f]   model T at F=0.2/0.3/0.45: %s" % (lab, m.sum(), nt, T, e, 0.5 * (k1.mean() + k2.mean()), F, Z.solve(Ct, Cc, T - e), Z.solve(Ct, Cc, T + e),
          np.round([Z.count(Ct, f) / Z.count(Cc, f) for f in (0.2, 0.3, 0.45)], 4)), flush=True)

print("\nby separation (RUWE<1.2 + IPD):")
k1, k2 = LEV[5][2]
for a, b in ((1.25, 2.5), (2.5, 5), (5, 10)):
    ms, w = (D["s[kau]"] >= a) & (D["s[kau]"] < b), (s >= a) & (s < b)
    nt, nc = (clean & ms & tail).sum(), (clean & ms & core_v).sum()
    print("  s %.2f-%.1f kau: tail %d of %d, T %.4f, F %.3f" % (a, b, nt, nc, nt / nc, Z.solve(X.coef(wt, k1, k2, w=w), X.coef(wc, k1, k2, w=w), nt / nc)))
print("by distance (RUWE<1.2 + IPD):")
for a, b in ((0, 100), (100, 150), (150, 200)):
    ms, w = (Q["d"] >= a) & (Q["d"] < b), (d >= a) & (d < b)
    nt, nc = (clean & ms & tail).sum(), (clean & ms & core_v).sum()
    print("  d %d-%d pc: tail %d of %d, T %.4f, F %.3f" % (a, b, nt, nc, nt / nc, Z.solve(X.coef(wt, k1, k2, w=w), X.coef(wc, k1, k2, w=w), nt / nc)))
