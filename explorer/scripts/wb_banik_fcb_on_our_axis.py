#!/usr/bin/env python3
"""PREREG eceeed9 (2026-12-12). Put Banik et al. 2024's fitted close-binary population and the 11-09 physical companion
model on one axis: the per-star rate, among in-sample stars, of companions whose sky-velocity perturbation lands in the
v~ tail band. Also: the field companion rate restricted to orbits allowed inside a wide pair (P4).

Banik nominal (Table MCMC_inferences, mode and 68%): f_CB = 0.6281 (+0.0105 -0.0120) per star, independent per component;
k_CB = 2.52e-3; a_int/a log-flat over 1.5 dex below k_CB; CB e ~ (g+1) e^g with g = 2.04; q ~ q^0.4; photocentre factor
|q~ - L~| sqrt(1 + dM~); constant velocity over the baseline (their App.: wrong below ~3.2 AU). Variants: Flat 1 dex
0.5651 (k 2.05e-3), Tri 1.5 dex 0.5951 (k 3.40e-3).
Ours: wb_hidden_companions.forward (lognormal a, median 40 AU, 1.5 dex; q flat 0.1-1; hierarchy a(1+e) < s/5; 34-month
5-parameter fit), with Banik-like cuts: RUWE < 1.2 (bracket 1.4), third star resolved if theta >= 0.5" and G_c < 20,
IPD proxy (0.2-1", dG < 4), no CMD cut, d < 250 pc, G < 17."""
import numpy as np
import wb_hidden_companions as H

rng = np.random.default_rng(20261212)
GM = 1.32712440018e20 / 1.495978707e11          # (m/s)^2 * AU per Msun
N = 400000
MWB = 1.5                                       # Msun, WB total used for v_c (Banik sample median-ish)
BANDS = [("dv~ 0.75-5 (tail-producing)", 0.75, 5.0), ("dv~ 1.5-5", 1.5, 5.0), ("dv~ > 5 (exits sample)", 5.0, np.inf),
         ("dv~ < 0.75 (in the core)", 0.0, 0.75)]
RSKY = [("2-5 kAU", 2.0, 5.0), ("5-12 kAU", 5.0, 12.0), ("12-30 kAU", 12.0, 30.0)]


def rsky_draw(lo, hi, n):
    return 10 ** rng.uniform(np.log10(lo), np.log10(hi), n)


def banik_kernel(rsky, k_cb, width=1.5, shape="flat", gam=2.04):
    n = len(rsky)
    a_wb = 1000 * rsky * 10 ** rng.uniform(0.0, 0.15, n)          # AU; a >= r_sky roughly, crude deprojection
    if shape == "flat":
        x = rng.uniform(-width, 0, n)
    else:                                                          # triangular in log, mode at centre
        x = -width * (1 - (rng.uniform(0, 1, n) + rng.uniform(0, 1, n)) / 2)
    a_in = k_cb * a_wb * 10 ** x
    M1 = rng.uniform(0.5, 1.2, n)
    q = rng.uniform(0, 1, n) ** (1 / 1.4)                          # p(q) ~ q^0.4
    Mt = M1 * (1 + q)
    e = rng.uniform(0, 1, n) ** (1 / (gam + 1))
    Mn = rng.uniform(0, 2 * np.pi, n)
    E = H._kepler(Mn, e)
    r = a_in * (1 - e * np.cos(E))
    v = np.sqrt(GM * Mt * np.maximum(2 / r - 1 / a_in, 0))       # m/s relative
    qt = q / (1 + q)
    Lt = q**4 / (1 + q**4)
    Mest = M1 * (1 + q**4) ** 0.25
    fpb = np.abs(qt - Lt) * np.sqrt(Mt / Mest)
    ct = rng.uniform(-1, 1, n)
    vsky = v * fpb * np.sqrt(1 - ct**2)
    vc = np.sqrt(GM * MWB / (1000 * rsky))
    return vsky / vc, a_in


def pop(n, dmax=250.0):
    d = dmax * rng.uniform(0.02, 1, n) ** (1 / 2.5)
    Mp = rng.uniform(0.5, 1.2, n)
    Gabs = 4.8 + 10 * np.log10(1.0 / Mp)
    G = Gabs + 5 * np.log10(d / 10)
    return Mp, d, G


def our_kernel(rsky, ruwe_max=1.2, q_mode="flat", a_med=40.0):
    n = len(rsky)
    Mp, d, G = pop(n)
    ok = G < 17
    o = H.forward(rng, Mp, d, G, s_kau=rsky, q_mode=q_mode, a_med=a_med)
    k = o["ruwe"] < ruwe_max
    Gc = G + o["dG"]
    k &= ~((o["theta"] >= 0.5) & (Gc < 20))                     # Banik faint-star third-star rejection
    k &= ~((o["theta"] >= 0.2) & (o["theta"] < 1.0) & (o["dG"] < 4))   # IPD proxy
    vsky = np.hypot(o["k_pm"][:, 0], o["k_pm"][:, 1])
    vc = np.sqrt(GM * MWB / (1000 * rsky))
    p0 = (o["ruwe_plain"] < ruwe_max)[ok].mean()
    return (vsky / vc)[ok], k[ok], p0, o["a"][ok]


def insample_rate_banik(f, dv, lo, hi):
    out = (dv > 5).mean()
    return f * ((dv >= lo) & (dv < hi)).mean() / (1 - f * out)   # renormalised after v~ < 5, per star (approx)


def insample_rate_ours(F, dv, k, p0, lo, hi):
    band = (k & (dv >= lo) & (dv < hi)).mean()
    keep = (k & (dv < 5)).mean()
    return F * band / ((1 - F) * p0 + F * keep)


def solve_F(target, dv, k, p0, lo, hi):
    Fs = np.linspace(0.001, 1.0, 2000)
    r = np.array([insample_rate_ours(F, dv, k, p0, lo, hi) for F in Fs])
    if r.max() < target:
        return np.nan, r.max()
    return Fs[np.argmax(r >= target)], r.max()



def main():
    print("=== P4. Field companion rate restricted to orbits allowed inside a wide pair (a(1+e) < s/5 ~ a < s/5 here)")
    print("    Raghavan+2010 lognormal log P[d] ~ N(5.03, 2.28), normalised to MDS17 0.50 over log P 0.2-8; M_tot 1.5 Msun")
    lp = rng.normal(5.03, 2.28, 2_000_000)
    lp = lp[(lp > 0.2) & (lp < 8)]
    a_au = ((10**lp / 365.25) ** 2 * 1.5) ** (1 / 3)
    for s in (1.0, 2.0, 5.0, 10.0, 30.0):
        fr = (a_au < 1000 * s / 5).mean()
        print("    s = %4.0f kAU: fraction of MDS 0.50 at a < s/5 = %.3f  -> restricted field rate %.3f per star" % (s, fr, 0.5 * fr))
    print("    fraction of the 0.50 at log P > 7 (a > ~%.0f AU): %.3f" % (((1e7 / 365.25) ** 2 * 1.5) ** (1 / 3), (lp > 7).mean()))
    print("    per-dex density of the 0.50 in a, peak (AU, per dex): ", end="")
    h, ed = np.histogram(np.log10(a_au), bins=np.arange(-2, 4.01, 0.25))
    dens = 0.5 * h / h.sum() / 0.25
    print("%.3f at log a = %.2f" % (dens.max(), ed[np.argmax(dens)] + 0.125))

    print("\n=== Banik window in AU and the field rate inside it")
    for lab, lo, hi in RSKY:
        rs = rsky_draw(lo, hi, 200000)
        _, ain = banik_kernel(rs, 2.52e-3)
        lo5, hi5 = np.percentile(ain, [5, 95])
        fr = ((a_au > np.percentile(ain, 2)) & (a_au < np.percentile(ain, 98))).mean()
        print("  r_sky %-9s a_int 5-95%%: %.2f-%.1f AU; field (MDS 0.50) companions per star in the 2-98%% range: %.3f; Banik f_CB/field = %.1fx" % (lab, lo5, hi5, 0.5 * fr, 0.628 / (0.5 * fr)))

    print("\n=== Banik kernel: where the fitted CBs land (fraction of CBs per band), nominal")
    for lab, lo, hi in RSKY:
        rs = rsky_draw(lo, hi, N)
        dv, _ = banik_kernel(rs, 2.52e-3)
        print("  r_sky %-9s " % lab + "  ".join("%s %.3f" % (b[0].split(" (")[0], ((dv >= b[1]) & (dv < b[2])).mean()) for b in BANDS))

    print("\n=== Our kernel (F per star, field-shaped a), Banik-like cuts: survival and bands among ALL companions")
    ours = {}
    for rm in (1.2, 1.4):
        for lab, lo, hi in RSKY:
            rs = rsky_draw(lo, hi, N)
            dv, k, p0, a = our_kernel(rs, ruwe_max=rm)
            ours[(rm, lab)] = (dv, k, p0)
            print("  RUWE<%.1f r_sky %-9s surv %.3f p0 %.3f | " % (rm, lab, k.mean(), p0) + "  ".join("%s %.3f" % (b[0].split(" (")[0], (k & (dv >= b[1]) & (dv < b[2])).mean()) for b in BANDS))

    print("\n=== THE CONVERSION. In-sample per-star rate of tail-producing companions; Banik nominal and variants; F that our model needs")
    variants = [("nominal 0.628 (68%: 0.616-0.639), k 2.52", 0.6281, 2.52e-3, 1.5, "flat"),
                ("f_CB lower 68% edge 0.616", 0.6161, 2.52e-3, 1.5, "flat"),
                ("Flat 1 dex 0.565, k 2.05", 0.5651, 2.05e-3, 1.0, "flat"),
                ("Tri 1.5 dex 0.595, k 3.40", 0.5951, 3.40e-3, 1.5, "tri"),
                ("authors' floor ~0.50, k 2.52", 0.50, 2.52e-3, 1.5, "flat"),
                ("fixed 0.30 (rejected, dlnP 413)", 0.30, 2.52e-3, 1.5, "flat")]
    for bandlab, blo, bhi in BANDS[:2]:
        print("  band %s" % bandlab)
        for vlab, f, kcb, w, sh in variants:
            row = []
            for lab, lo, hi in RSKY:
                rs = rsky_draw(lo, hi, N)
                dvb, _ = banik_kernel(rs, kcb, width=w, shape=sh)
                tgt = insample_rate_banik(f, dvb, blo, bhi)
                cells = []
                for rm in (1.2, 1.4):
                    dv, k, p0 = ours[(rm, lab)]
                    Fn, rmax = solve_F(tgt, dv, k, p0, blo, bhi)
                    cells.append(("F=%.2f" % Fn) if np.isfinite(Fn) else ("F>1 (max %.3f)" % rmax))
                row.append("%s: R_B %.3f -> %s / %s" % (lab, tgt, *cells))
            print("    %-40s %s" % (vlab, " | ".join(row)))

    print("\n=== Reverse: what Banik-style f_CB our F = 0.30, 0.45, 0.50 corresponds to (same band, nominal kernel shape), RUWE<1.2")
    for F in (0.3, 0.45, 0.5):
        row = []
        for lab, lo, hi in RSKY:
            dv, k, p0 = ours[(1.2, lab)]
            r_ours = insample_rate_ours(F, dv, k, p0, 0.75, 5.0)
            rs = rsky_draw(lo, hi, N)
            dvb, _ = banik_kernel(rs, 2.52e-3)
            pb = ((dvb >= 0.75) & (dvb < 5)).mean()
            po = (dvb > 5).mean()
            # solve f * pb / (1 - f*po) = r  ->  f = r / (pb + r*po)
            row.append("%s: f_CB-equiv %.3f" % (lab, r_ours / (pb + r_ours * po)))
        print("  F = %.2f  %s" % (F, " | ".join(row)))


if __name__ == "__main__":
    main()
