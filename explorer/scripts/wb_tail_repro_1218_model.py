"""Explorer 2026-12-18, leg B: triple-fraction the close-pair tail needs, from a model rebuilt
from the text of Pittordis, Sutherland & Shepherd 2025 (arXiv:2504.07569, Sec. 3.3) and the
effective kernel of Chae & Yoon 2026 (arXiv:2607.14450, eqs. 17-19).
Independent of explorer/scripts/wb_*_1217*. Distances, host masses and PM errors are drawn from
the data rows of each separation bin.

Usage: python3 -I this.py <zenodo 10986733 csv> [parent: pm005|pm01] [nsim]
"""
import sys, numpy as np
sys.path.insert(0, __file__.rsplit("/", 1)[0])
from wb_tail_repro_1218_sample import load, chae2023

rng = np.random.default_rng(20261218)
G = 4 * np.pi**2                     # AU^3 / (Msun yr^2)
AUYR = 4.7404                        # km/s per AU/yr
T_DR3 = 34 / 12.0                    # yr
BINS = [(0.3, 0.7), (0.7, 1.4), (1.4, 3.0)]
OBS = None

# ---------------- data -----------------
D = load(sys.argv[1])
parent = sys.argv[2] if len(sys.argv) > 2 else "pm005"
NSIM = int(sys.argv[3]) if len(sys.argv) > 3 else 400_000
base = chae2023(D, pm_rel=0.005 if parent == "pm005" else 0.01)
w1, w2 = 1 / D["d1_err"]**2, 1 / D["d2_err"]**2
dM = (w1 * D["d1"] + w2 * D["d2"]) / (w1 + w2)
dmu = np.hypot(D["mu1ra"] - D["mu2ra"], D["mu1dec"] - D["mu2dec"])
vp = 4.7404e-3 * dmu * dM
Mt = D["M1"] + D["M2"]
vt = vp / (0.9419 * np.sqrt(Mt / D["s"]))
ruwe_ok = (D["ruwe1"] < 1.2) & (D["ruwe2"] < 1.2)
sx = 4.7404e-3 * dM * np.hypot(D["mu1ra_err"], D["mu2ra_err"])     # km/s, per component
sy = 4.7404e-3 * dM * np.hypot(D["mu1dec_err"], D["mu2dec_err"])

# empirical M_G(M) from the catalogue itself (all stars), for luminosities and magnitudes
mm = np.r_[D["M1"], D["M2"]]; gg = np.r_[D["MagG1"], D["MagG2"]]
edges = np.quantile(mm, np.linspace(0, 1, 60))
mc = np.array([np.median(mm[(mm >= a) & (mm < b)]) for a, b in zip(edges[:-1], edges[1:])])
gc = np.array([np.median(gg[(mm >= a) & (mm < b)]) for a, b in zip(edges[:-1], edges[1:])])
order = np.argsort(mc); mc, gc = mc[order], gc[order]
gc = np.minimum.accumulate(gc[::-1])[::-1] if False else gc  # keep as measured

def MG_of(M):
    out = np.interp(M, mc, gc)
    lo = M < mc[0]   # extrapolate faintward along the last slope; brown dwarfs dark
    slope = (gc[1] - gc[0]) / (mc[1] - mc[0])
    out = np.where(lo, gc[0] + slope * (M - mc[0]), out)
    return np.where(M < 0.075, 40.0, out)

def L_of(M):
    return 10 ** (-0.4 * MG_of(M))

def M_of_L(L):
    # invert MG_of on the tabulated range
    g = -2.5 * np.log10(np.maximum(L, 1e-30))
    return np.interp(-g, -gc, mc)          # gc decreasing with mc -> -gc increasing

def sigma_AL(Gapp):                         # Kluter et al. 2020 as quoted in PSS25 eq. 14 (micro-arcsec)
    z = 10 ** (0.4 * (np.maximum(Gapp, 14) - 15))
    u = np.sqrt(-1.631 + 680.766 * z + 32.732 * z**2)
    return (100 + 7.75 * u) / np.sqrt(9)

# ---------------- orbits -----------------
def kepler(Mean, e):
    E = Mean + e * np.sin(Mean)
    for _ in range(40):
        E = E - (E - e * np.sin(E) - Mean) / (1 - e * np.cos(E))
    return E

def rand_rot(n):
    q = rng.normal(size=(n, 4)); q /= np.linalg.norm(q, axis=1)[:, None]
    a, b, c, d = q.T
    return np.stack([np.stack([a*a+b*b-c*c-d*d, 2*(b*c-a*d), 2*(b*d+a*c)], -1),
                     np.stack([2*(b*c+a*d), a*a-b*b+c*c-d*d, 2*(c*d-a*b)], -1),
                     np.stack([2*(b*d-a*c), 2*(c*d+a*b), a*a-b*b-c*c+d*d], -1)], 1)

def orbit_state(a, e, Mtot, Mean):
    E = kepler(Mean, e)
    n = np.sqrt(G * Mtot / a**3)
    x = a * (np.cos(E) - e); y = a * np.sqrt(1 - e**2) * np.sin(E)
    den = 1 - e * np.cos(E)
    vx = -n * a * np.sin(E) / den; vy = n * a * np.sqrt(1 - e**2) * np.cos(E) / den
    z = np.zeros_like(a)
    return np.stack([x, y, z], 1), np.stack([vx, vy, z], 1)

def sample_e_outer(n):      # f(e) = 2.3 e^1.3 (Hwang+2022 power law as in PSS25)
    return np.minimum(rng.random(n) ** (1 / 2.3), 0.975)

def sample_e_inner(n):      # f(e) = 0.4 + 1.2 e  -> CDF 0.4e + 0.6e^2
    u = rng.random(n)
    return np.minimum((-0.4 + np.sqrt(0.16 + 2.4 * u)) / 1.2, 0.975)

def simulate(rows, kind, kernel="pss", mass_err=0.068):
    """kind: 'bin' or 'trip'. Returns (r_p in kau, vtilde, Mest) for accepted systems."""
    n = NSIM
    pick = rng.choice(rows, n)
    d = dM[pick]
    Ma, Mb = D["M1"][pick], D["M2"][pick]
    host_is_a = rng.random(n) < 0.5
    M1 = np.where(host_is_a, Mb, Ma)          # the single star
    M2 = np.where(host_is_a, Ma, Mb)          # host of the hidden companion
    # outer orbit: a_out ∝ a^-1.6 over 0.2-30 kau (sampled log-uniform, weighted a^-0.6)
    la = rng.uniform(np.log10(200), np.log10(30000), n); aout = 10**la
    wgt = aout ** -0.6
    eout = sample_e_outer(n)
    if kind == "trip":
        q = rng.uniform(0.02, 1.0, n); M3 = q * M2
    else:
        M3 = np.zeros(n)
    Mtrue = M1 + M2 + M3
    Rout = rand_rot(n)
    pos, vel = orbit_state(aout, eout, Mtrue, rng.uniform(0, 2*np.pi, n))
    pos = np.einsum("nij,nj->ni", Rout, pos); vel = np.einsum("nij,nj->ni", Rout, vel)
    rp = np.hypot(pos[:, 0], pos[:, 1])                    # AU
    v3 = vel.copy()
    keep = np.ones(n, bool)
    L2, L3 = L_of(M2), L_of(M3)
    M2est = np.where(M3 > 0, M_of_L(L2 + L3), M2)
    if kind == "trip":
        ein = sample_e_inner(n)
        lam, sd = np.log10(40.0), 1.5
        amax = aout * np.maximum(0.342 * (1 - eout)**2, 0.01)
        if kernel == "cy":                                 # Chae & Yoon eqs. 18-19 on r_p
            amin = 11.7 - 5.5 * np.log10(np.maximum(rp, 1) / 1000.0)
            amax = np.where(amax < amin, 1.5 * amin, amax)
            u = rng.random(n)
            from math import erf, sqrt
            Phi = lambda x: 0.5 * (1 + np.vectorize(erf)((x - lam) / (sd * sqrt(2))))
            lo, hi = Phi(np.log10(amin)), Phi(np.log10(amax))
            # inverse-CDF sampling inside [amin, amax]
            from statistics import NormalDist
            nd = NormalDist(lam, sd)
            pp = np.clip(lo + u * (hi - lo), 1e-12, 1 - 1e-12)
            ain = 10 ** np.array([nd.inv_cdf(p) for p in pp])
        else:
            ain = 10 ** rng.normal(lam, sd, n)
            keep &= ain <= amax
        Min = M2 + M3
        Pin = np.sqrt(ain**3 / Min)
        M0 = rng.uniform(0, 2*np.pi, n)
        nin = 2 * np.pi / Pin
        p0, _ = orbit_state(ain, ein, Min, M0)
        p1, v1 = orbit_state(ain, ein, Min, M0 + nin * T_DR3)
        vin = (p1 - p0) / T_DR3 if kernel == "pss" else v1   # CY: instantaneous (a_inn > ~10 au)
        Rin = rand_rot(n)
        vin = np.einsum("nij,nj->ni", Rin, vin)
        theta_in = ain / d                                   # arcsec (approx, a not projected)
        fpb = np.where(theta_in < 1.0, M3 / Min - L3 / (L2 + L3), M3 / Min)
        v3 = vel - fpb[:, None] * vin
        if kernel == "pss" or kernel == "pss_ruweonly":
            G2 = MG_of(M2) + 5 * np.log10(d / 10)
            sAL = sigma_AL(G2)
            fpb_phot = M3 / Min - L3 / (L2 + L3)
            scen = np.abs(fpb_phot) * ain / (2 * d) * 1e6    # micro-arcsec
            norb = np.minimum(1.0, T_DR3 / Pin)
            ruwe = np.sqrt(norb**4 * scen**2 + sAL**2) / sAL
            keep &= ruwe <= 1.2
            if kernel == "pss":
                dmag = MG_of(M3) - MG_of(M2)
                keep &= ~((theta_in > 0.3) & (dmag < 4))     # ipd_frac_multi_peak
                keep &= ~(M3 / M2 > 0.8)                     # Lobster
            G3 = MG_of(M3) + 5 * np.log10(d / 10)
            keep &= ~((theta_in >= 1.0) & (G3 < 20.5))       # resolved and visible -> not a 'binary'
    vpx = v3[:, 0] * AUYR + rng.normal(size=n) * sx[pick]
    vpy = v3[:, 1] * AUYR + rng.normal(size=n) * sy[pick]
    vpo = np.hypot(vpx, vpy)
    Mest = (M1 + M2est) * np.exp(rng.normal(size=n) * mass_err)
    vc = 0.9419 * np.sqrt(Mest / (rp / 1000.0))
    return rp / 1000.0, vpo / vc, Mest, wgt * keep

def window_fracs(rp, vtl, Mest, w, a, b, coef=2.1):
    inb = (rp >= a) & (rp < b)
    below = vtl < np.sqrt(5.0 / Mest)                  # El-Badry selection limit (5 Msun circular)
    tot = (w * inb * below).sum()
    tail = (w * inb * below * (vtl > 1.5) * (vtl < coef / np.sqrt(Mest))).sum()
    return tail / tot

print(f"parent={parent}  NSIM={NSIM}")
res = {}
for (a, b) in BINS:
    rows = np.where(base & ruwe_ok & (D["s"] >= a) & (D["s"] < b))[0]
    N = len(rows)
    T = ((vt[rows] > 1.5) & (vt[rows] < 2.1 / np.sqrt(Mt[rows]))).sum()
    out = {"N": N, "T": T}
    Pb = window_fracs(*simulate(rows, "bin"), a, b)
    out["Pb"] = Pb
    for ker in ["pss", "pss_ruweonly", "cy"]:
        Pt = window_fracs(*simulate(rows, "trip", kernel=ker), a, b)
        f = (T / N - Pb) / (Pt - Pb)
        out[ker] = (Pt, f, N * (0.9 * Pb + 0.1 * Pt))
    Pb0 = window_fracs(*simulate(rows, "bin", mass_err=0.0), a, b)
    out["Pb_nomasserr"] = Pb0
    res[(a, b)] = out
    print(f"\nbin {a}-{b} kau: N={N} observed tail T={T}  (T/N={T/N:.4f})")
    print(f"  pure-binary window fraction Pb={Pb:.5f} -> leakage {N*Pb:.1f} pairs ({N*Pb/T:.1%} of tail); no mass error: {N*Pb0:.1f}")
    for ker in ["pss", "pss_ruweonly", "cy"]:
        Pt, f, E10 = out[ker]
        print(f"  kernel {ker:13s} Pt={Pt:.4f}  expected at f=0.10: {E10:5.1f}   f needed: {f:.3f}")
