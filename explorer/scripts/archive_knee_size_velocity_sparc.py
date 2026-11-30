"""Is the archive knee rho_crit = 0.028 V^0.5 a size-velocity relation in disguise? (explorer 2026-11-30)
Stake (topic file, registered by the maintainer 2026-11-30): fit log R vs log V_flat on SPARC Table 1, one point per galaxy,
galaxy bootstrap; slope within 0.75 +- 0.15 AND normalisation within x2 of 0.07 kpc/(km/s)^0.75 -> the knee is a size-velocity relation.
Radii tried: R_eff (3.6um half-light, given), R_half = 1.678 R_d (exponential-disc half-light), R_d itself.
Also: the archive's own 7-galaxy table (session53_rho_crit_derivation.py lines 385-393) refit by OLS, and the normalisation
implied at the SPARC-fitted slope.
"""
import numpy as np

D = '/home/dp/ai-workspace/Synchronism/simulations/sparc_real_data/SPARC_Lelli2016c.mrt'
rows = []
for line in open(D):
    if len(line) < 99:
        continue
    try:
        name = line[0:11].strip(); reff = float(line[48:53]); rd = float(line[61:66]); vf = float(line[86:91]); q = int(line[96:99])
    except ValueError:
        continue
    rows.append((name, reff, rd, vf, q))
if len(rows) < 150:  # this copy may be whitespace-aligned rather than byte-aligned (see partBC note)
    rows = []
    for line in open(D):
        p = line.split()
        if len(p) < 18:
            continue
        try:
            rows.append((p[0], float(p[9]), float(p[11]), float(p[15]), int(p[17])))
        except ValueError:
            continue
print(f"parsed {len(rows)} galaxies")
rng = np.random.default_rng(20261130)


def fit(x, y, nb=4000):
    b, a = np.polyfit(x, y, 1)
    bs = []
    n = len(x)
    for _ in range(nb):
        i = rng.integers(0, n, n)
        bs.append(np.polyfit(x[i], y[i], 1))
    bs = np.array(bs)
    return b, a, bs[:, 0].std(), np.std(y - (a + b * x))


for qcut, lab in ((3, 'Vflat>0, all Q'), (2, 'Vflat>0, Q<=2')):
    sel = [r for r in rows if r[3] > 0 and r[4] <= qcut]
    V = np.array([r[3] for r in sel])
    print(f"\n== {lab}: N = {len(sel)} ==")
    for rlab, R in (('R_eff', np.array([r[1] for r in sel])), ('1.678 R_d', 1.678 * np.array([r[2] for r in sel])),
                    ('R_d', np.array([r[2] for r in sel]))):
        ok = R > 0
        x, y = np.log10(V[ok]), np.log10(R[ok])
        b, a, sb, sc = fit(x, y)
        # normalisation at fixed slope 0.75 (median of R/V^0.75) and slope-free comparison at V = 100 km/s
        r0_075 = 10**np.median(y - 0.75 * x)
        print(f"  {rlab:10s} slope {b:.3f} ± {sb:.3f} (boot)  scatter {sc:.3f} dex | R0 at slope 0.75: {r0_075:.3f} "
              f"kpc/(km/s)^0.75 (x{r0_075/0.07:.2f} of 0.07) | R(100 km/s) fit {10**(a+2*b):.2f} kpc vs archive {0.07*100**0.75:.2f}")
        # orthogonal / inverse regression bracket (y on x vs x on y)
        bi = 1 / np.polyfit(y, x, 1)[0]
        print(f"  {'':10s} inverse-regression slope {bi:.3f}  (bracket for errors-in-V)")

arch = [("WLM", 38, 1.6), ("DDO 154", 47, 1.5), ("NGC 3109", 67, 2.5), ("NGC 2403", 136, 3.9), ("Milky Way", 220, 3.6),
        ("NGC 7331", 250, 4.5), ("M87", 380, 7.5)]
x = np.log10([v for _, v, _ in arch]); y = np.log10([r for *_, r in arch])
b, a = np.polyfit(x, y, 1)
print(f"\narchive 7-galaxy table (S53): OLS slope {b:.3f}; mean R/V^0.75 = {np.mean([r/v**0.75 for _, v, r in arch]):.3f}")
# what B the SPARC slope implies: B = 2 - 2 delta
