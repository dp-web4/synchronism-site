"""Saturated bodies against diffuse gas under a density-keyed law with matter following -grad(Phi) (L2).

Executes saturated_vs_diffuse_split_l2_PREREG.md (committed 549c3dd before this file existed).
Reuses, unchanged: the 74-law grid (llr_self_term_in_and_out.law_grid), the laws (density_keyed_gdot_solar_motion),
the Gaussian kernel weight (rg_smoothing_length_window.gauss_W).
Usage: python3 -I saturated_vs_diffuse_split_l2.py
"""
import os
import sys

import numpy as np
from scipy.optimize import brentq

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import density_keyed_gdot_solar_motion as S  # noqa: E402
import rg_smoothing_length_window as W       # noqa: E402
import llr_self_term_in_and_out as L         # noqa: E402

NH = 0.0346                                   # Msun/pc^3 per H nucleus per cm^3, with helium (1.4 m_H)
PH = {"hot": 0.003 * NH, "warm": 0.4 * NH, "cold": 30 * NH, "mol": 300 * NH}
MIXES = {"warm-dominated": {"hot": 0.20, "warm": 0.78, "cold": 0.02},
         "hot-dominated": {"hot": 0.60, "warm": 0.38, "cold": 0.02}}
ELLS = (0.01, 0.03, 0.1, 0.3)


def bruggeman(cs, fs):
    """Effective permittivity for spherical inclusions: sum f (C - Ce)/(C + 2 Ce) = 0."""
    cs, fs = np.asarray(cs, float), np.asarray(fs, float)
    if np.ptp(cs) < 1e-14:
        return float(cs[0])
    g = lambda ce: float(np.sum(fs * (cs - ce) / (cs + 2 * ce)))
    return brentq(g, cs.min(), cs.max(), xtol=1e-14, rtol=1e-13)


def accel(c_i, c_eff):
    """Acceleration, in units of Newton, inside a spherical region of permittivity c_i in the effective medium."""
    return 3.0 / (c_i + 2.0 * c_eff)


def extra_laws():
    return [("RG disc single set e0=.661 Q=1.79 rc=4.3e-3", lambda rho: S.C_rg(rho, 4.3e-3, 1.79, 0.661), 4.3e-3, 0.661)]


def controls():
    print("0. Identity controls")
    for c in (0.315, 0.089):
        ce = bruggeman([c, c, c], [0.2, 0.78, 0.02])
        print(f"   single phase C = {c}: C_eff = {ce:.6f}; medium gets {accel(c, ce):.4f} (1/C = {1 / c:.4f}); "
              f"a saturated body gets {accel(1.0, ce):.4f} (09-15: {3 / (1 + 2 * c):.4f})")
    # dilute limit: Bruggeman -> Maxwell Garnett, C_eff = C_m (1 + 3 f (C_i - C_m)/(C_i + 2 C_m))
    cm, ci, f = 0.4, 1.0, 1e-4
    print(f"   dilute limit: Bruggeman {bruggeman([cm, ci], [1 - f, f]):.8f}, "
          f"Maxwell Garnett {cm * (1 + 3 * f * (ci - cm) / (ci + 2 * cm)):.8f}")
    print(f"   phase densities (Msun/pc^3): " + ", ".join(f"{k} {v:.3g}" for k, v in PH.items()))


def simple_version(laws):
    print("\n1. Simple version (P1): star with C_in at its own kernel weight + warm density, pure warm ambient")
    for ell in ELLS:
        for m in (1.0, 0.5, 0.1):
            rho_star = m * W.gauss_W(0.0, ell) + PH["warm"]
            n = 0
            for _, Cf, _, _ in laws:
                cw, cin = Cf(PH["warm"]), Cf(rho_star)
                if (cin + 2 * cw) / (3 * cw) >= 1.21:
                    n += 1
            print(f"   ell = {ell:g} pc, m = {m:g} Msun (own weight {m * W.gauss_W(0.0, ell):.3g}): "
                  f"acceleration ratio >= 1.21 for {n}/{len(laws)}")


def row(Cf, mix, ell, m=1.0):
    fr = MIXES[mix]
    names = list(fr)
    cs = [Cf(PH[k]) for k in names]
    ce = bruggeman(cs, [fr[k] for k in names])
    cw = Cf(PH["warm"])
    c_star = Cf(m * W.gauss_W(0.0, ell) + PH["warm"])
    c_mol = Cf(PH["mol"])
    a_w, a_star, a_mol = accel(cw, ce), accel(c_star, ce), accel(c_mol, ce)
    return dict(ce=ce, cw=cw, c_star=c_star, c_mol=c_mol, a_w=a_w, a_star=a_star, a_mol=a_mol,
                v_star=np.sqrt(a_w / a_star), v_mol=np.sqrt(a_w / a_mol),
                a_w_par=1 / ce, a_w_perp=1 / cw)


def effective_medium(laws):
    print("\n2. Effective medium (P2, P6): velocity split V(warm HI)/V(saturated), 1 Msun star and molecular gas")
    out = {}
    for mix in MIXES:
        for ell in ELLS:
            rs = [row(Cf, mix, ell) for _, Cf, _, _ in laws]
            vs = np.array([r["v_star"] for r in rs])
            vm = np.array([r["v_mol"] for r in rs])
            out[(mix, ell)] = rs
            print(f"   {mix:15s} ell = {ell:<5g}: star split >= 5%: {np.sum(vs >= 1.05):2d}, >= 10%: {np.sum(vs >= 1.10):2d}, "
                  f">= 20%: {np.sum(vs >= 1.20):2d} | molecular split >= 5%: {np.sum(vm >= 1.05):2d}, "
                  f">= 10%: {np.sum(vm >= 1.10):2d}, >= 20%: {np.sum(vm >= 1.20):2d}  (of {len(laws)})")
    return out


def by_family(laws, out):
    print("\n3. Which laws (ell = 0.1 pc; molecular split, which needs no star and no ell)")
    for mix in MIXES:
        rs = out[(mix, 0.1)]
        print(f"   {mix}:")
        groups = {}
        for (name, _, rc, f), r in zip(laws, rs):
            key = name.split(" rc=")[0]
            groups.setdefault(key, []).append((rc, r["v_mol"], r["v_star"], 3 / (1 + 2 * r["ce"]), r["a_w"]))
        for key, lst in groups.items():
            lst.sort()
            cells = " ".join(f"{rc:.2g}:{vm:.2f}" for rc, vm, *_ in lst)
            print(f"     {key:28s} rc:V_HI/V_CO  {cells}")


def named(laws, out):
    print("\n4. Named laws (P3, P4), both mixes, ell = 0.1 pc")
    names = [n for n, *_ in laws]
    pick = [i for i, n in enumerate(names) if n.startswith("RG")]
    pick += [i for i, (n, _, rc, _) in enumerate(laws) if "g=2.0" in n and rc <= 1e-3 and n.startswith("FW f")]
    for mix in MIXES:
        print(f"   {mix}:")
        for i in pick:
            r = out[(mix, 0.1)][i]
            print(f"     {names[i]:46s} C_warm {r['cw']:.3f} C_eff {r['ce']:.3f} | boost: warm {r['a_w']:.3f} "
                  f"(slab range {min(r['a_w_par'], r['a_w_perp']):.3f}-{max(r['a_w_par'], r['a_w_perp']):.3f}), "
                  f"star {r['a_star']:.3f}, CO {r['a_mol']:.3f}, 1/C_eff {1 / r['ce']:.3f} | "
                  f"V_HI/V_star {r['v_star']:.3f}, V_HI/V_CO {r['v_mol']:.3f}")


def sensitivity(laws):
    print("\n5. Sensitivity of the count (molecular split >= 10%) to the warm density and to the hot fraction")
    for n_w in (0.1, 0.2, 0.4, 1.0):
        cells = []
        for fh in (0.0, 0.2, 0.6, 0.9):
            cnt = 0
            for _, Cf, _, _ in laws:
                cs = [Cf(PH["hot"]), Cf(n_w * NH), Cf(PH["cold"])]
                ce = bruggeman(cs, [fh, 0.98 - fh, 0.02])
                v = np.sqrt((Cf(PH["mol"]) + 2 * ce) / (Cf(n_w * NH) + 2 * ce))
                cnt += v >= 1.10
            cells.append(f"f_hot {fh:g}: {cnt:2d}")
        print(f"   n_warm = {n_w:g} cm^-3: " + " | ".join(cells))


def posthoc(laws):
    print("\n6. Added after the readers returned (not registered). Hot fraction 0.2 / 0.6.")
    print("   a. Counts at dwarf-galaxy and Milky Way warm densities, molecular (or HII-region) split thresholds")
    for n_w in (0.1, 0.2, 0.4):
        cells = []
        for fh in (0.2, 0.6):
            v = []
            for _, Cf, _, _ in laws:
                ce = bruggeman([Cf(PH["hot"]), Cf(n_w * NH), Cf(PH["cold"])], [fh, 0.98 - fh, 0.02])
                v.append(np.sqrt((Cf(PH["mol"]) + 2 * ce) / (Cf(n_w * NH) + 2 * ce)))
            v = np.array(v)
            cells.append(f"f_hot {fh}: >=5% {np.sum(v >= 1.05)}, >=10% {np.sum(v >= 1.10)}, >=20% {np.sum(v >= 1.20)}")
        print(f"      n_warm = {n_w} cm^-3: " + " | ".join(cells))
    print("   b. Smallest knee with a split >= 10% at n_warm = 0.4 (Msun/pc^3), per family, f_hot 0.2 / 0.6")
    fams = {}
    for name, Cf, rc, f in laws:
        if not name.startswith("FW f"):
            continue
        fams.setdefault(name.split(" rc=")[0], []).append((rc, Cf))
    for key, lst in fams.items():
        out = []
        for fh in (0.2, 0.6):
            hit = []
            for rc, Cf in sorted(lst, key=lambda t: t[0]):
                ce = bruggeman([Cf(PH["hot"]), Cf(PH["warm"]), Cf(PH["cold"])], [fh, 0.98 - fh, 0.02])
                if np.sqrt((Cf(PH["mol"]) + 2 * ce) / (Cf(PH["warm"]) + 2 * ce)) >= 1.10:
                    hit.append(rc)
            out.append(f"{min(hit):.3g}" if hit else "none")
        print(f"      {key}: {out[0]} / {out[1]}")
    print("   c. Terminal-velocity shift for a split s at a tangent point: dv = s x V_c(R). V_c = 210 km/s:")
    print("      " + ", ".join(f"{int(round(100 * s))}% -> {210 * s:.0f} km/s" for s in (0.05, 0.10, 0.20)))
    print("      observed CO - HI = +7 km/s, scatter ~6 km/s each (McClure-Griffiths & Dickey 2016); predicted sign is HI above CO")
    print("   d. Saturated-tracer boost ceiling 3/(1 + 2 C_floor): " + ", ".join(
        f"floor {f}: {3 / (1 + 2 * f):.3f} (1/floor {1 / f:.2f})" for f in (0.089, 0.315, 0.56, 0.661)))


def main():
    laws = L.law_grid()
    print(f"laws: {len(laws)} (+ {len(extra_laws())} extra, reported in part 4 only)\n")
    controls()
    simple_version(laws)
    out = effective_medium(laws)
    by_family(laws, out)
    allp = laws + extra_laws()
    out_all = {(mix, 0.1): [row(Cf, mix, 0.1) for _, Cf, _, _ in allp] for mix in MIXES}
    named(allp, out_all)
    sensitivity(laws)
    posthoc(laws)


if __name__ == "__main__":
    main()
