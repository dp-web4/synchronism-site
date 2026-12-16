"""Lunar-ranging and planetary limits on density-keyed G when the smoothing kernel is a scalar field's (Yukawa).

Executes part A of ../findings/PREREG-yukawa-smoothing-lunar-bound-and-scalar-reciprocity-20261216.md (4fa56ee).
Kernels (unit integral): gauss (sigma = l); yukawa e^(-r/l)/(4 pi l^2 r); yuk2 e^(-r/l)/(8 pi l^3) (squared propagator).
Input: Gaia DR3 census CSV, same ADQL as llr_bound_measured_gradient.py.
Usage: python3 -I yukawa_smoothing_lunar_bound.py /tmp/gaia30_20261216/gaia30.csv
"""
import os
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import direct_tail_planetary_precession as P     # noqa: E402
import llr_bound_measured_gradient as B          # noqa: E402
import llr_self_term_in_and_out as T             # noqa: E402

AU_PC = 4.84814e-6
RHO_BG = B.RHO_STAR_SMOOTH + B.RHO_GAS_LOCAL     # 0.052
R_SUN_PC = 2.2546e-8
BOUNDS = {"1e-12": 1e-12, "HM18": 2.23e-13, "B21": 2.42e-14}
PI = np.pi
trapz = getattr(np, "trapezoid", None) or np.trapz


def K(kind, r, l):
    if kind == "gauss":
        return (2 * PI * l * l) ** -1.5 * np.exp(-r * r / (2 * l * l))
    if kind == "yukawa":
        return np.exp(-r / l) / (4 * PI * l * l * r)
    return np.exp(-r / l) / (8 * PI * l ** 3)


def dK(kind, r, l):
    if kind == "gauss":
        return -r / l ** 2 * K(kind, r, l)
    if kind == "yukawa":
        return -(1 / l + 1 / r) * K(kind, r, l)
    return -K(kind, r, l) / l


class Law:
    """Analytic 1-C, C' and s = dlnC/dln rho. Framework: f + (1-f) tanh(g ln(1+rho/rc)); RG: e0 + (1-e0)/(1+x^-2Q)."""

    def __init__(self, name, kind, f, p, rc):
        self.name, self.kind, self.f, self.p, self.rc = name, kind, f, p, rc

    def _u(self, rho):
        x = rho / self.rc
        return (1 + x, 2.0) if self.kind == "FW" else (x, 1.0)

    def one_minus(self, rho):
        u, a = self._u(rho)
        return a * (1 - self.f) / (u ** (2 * self.p) + 1)

    def C(self, rho):
        return 1 - self.one_minus(rho)

    def Cp(self, rho):
        u, a = self._u(rho)
        w = u ** (2 * self.p)
        return a * (1 - self.f) * 2 * self.p * (w / (w + 1)) / (w + 1) / (u * self.rc)

    def s(self, rho):
        return rho * self.Cp(rho) / self.C(rho)


def laws():
    out = []
    for name, _, rc, f in T.law_grid():
        if name.startswith("RG"):
            out.append(Law(name, "RG", f, 0.47 if "ellip" in name else 0.92, rc))
        else:
            out.append(Law(name, "FW", f, 0.489 if "g=0.489" in name else 2.0, rc))
    return out


def grp(L):
    return "RG" if L.kind == "RG" else f"g={L.p:g}"


def tally(sel):
    d = {}
    for L in sel:
        d[grp(L)] = d.get(grp(L), 0) + 1
    return f"{len(sel):2d} (" + ", ".join(f"{k}:{v}" for k, v in sorted(d.items())) + ")"


def star_rate(rows, kind, l, draws=1000):
    """median |d rho_s/dt| from the census, Msun/pc^3/yr."""
    rng = np.random.default_rng(20261216)
    d = np.array([r["d"] for r in rows])
    m = np.array([r["m"] for r in rows])
    has = np.array([r["rv"] is not None for r in rows])
    rv = np.array([r["rv"] if r["rv"] is not None else 0.0 for r in rows])
    c = m * dK(kind, d, l) * B.KMS
    tot = np.sum(c[has] * rv[has]) + rng.normal(0, B.SIG_VR, (draws, int((~has).sum()))) @ c[~has]
    return np.median(np.abs(tot))


def striction_ratio(L, r_pc, l):
    """a_striction r^2/GM (outward) from K*[C'|grad Phi|^2/8piG], r << l: (1/(8 pi l^2)) int C'/(C^2 r^2) dr from R_sun."""
    rr = np.geomspace(R_SUN_PC, r_pc, 4001)
    rho = K("yukawa", rr, l) + RHO_BG
    y = L.Cp(rho) / L.C(rho) ** 2 / rr ** 2
    return trapz(y * rr, np.log(rr)) / (8 * PI * l * l)


def planets(L, l, dyn):
    """Largest |z| over EPM2011 planets among those where the law's own contribution is non-zero."""
    worst = (0.0, "")
    grid = np.geomspace(0.25, 12, 160)
    st = None
    if dyn == "L3":
        st = np.array([striction_ratio(L, r * AU_PC, l) for r in grid])
    for name, (obs, sig) in P.EPM2011.items():
        a, e = P.PLANETS[name]

        def frac(ra):
            rho = K("yukawa", ra * AU_PC, l) + RHO_BG
            d = L.one_minus(rho) / L.C(rho)
            if dyn == "L3":
                d -= np.interp(np.log(ra), np.log(grid), st)
            return d
        f0 = frac(a)      # a pure 1/r^2 piece is absorbed in GM_sun and gives no precession
        lo, hi = frac(a * (1 - e)), frac(a * (1 + e))
        if abs(hi - lo) < 1e-22:
            continue
        pred = P.precession(a, e, lambda r: -P.GM / r ** 2 * (frac(r / P.AU) - f0)) / P.MAS_CY
        z = abs((pred - obs) / sig)
        if z > abs(obs / sig) + 1e-3 and z > worst[0]:
            worst = (z, name)
    return worst


def main():
    rows, added, _ = B.load(sys.argv[1], 0.2)
    G = laws()
    chk = max(abs(L.C(r) - Cf(r)) for L, (_, Cf, _, _) in zip(G, T.law_grid()) for r in (1e-3, 0.05, 1.0))
    print(f"laws {len(G)}; max |C - grid C| = {chk:.1e}; census rows {len(rows)} ({len(added)} bright added)\n")

    print("1. Sun's kernel weight, star rates, lunar bound")
    print(f"{'kernel':>7} {'l pc':>5} {'Sun@1AU':>10} {'rho_s':>10} {'drho/dt':>10} {'dln/dt':>10} {'|s| B21':>9} | laws excluded by LLR")
    for kind in ("gauss", "yuk2", "yukawa"):
        for l in (1.0, 3.0, 10.0):
            sun = K(kind, AU_PC, l)
            rho = sun + RHO_BG
            dr = star_rate(rows, kind, l)
            ex = {k: [L for L in G if L.s(rho) * dr / rho > b] for k, b in BOUNDS.items()}
            print(f"{kind:>7} {l:5g} {sun:10.4g} {rho:10.4g} {dr:10.2e} {dr / rho:10.2e} {BOUNDS['B21'] / (dr / rho):9.1e} | "
                  + " | ".join(f"{k} {tally(v)}" for k, v in ex.items()))
    print("   Earth's own Yukawa weight at 1 pc: at its surface %.0f, at the Moon %.1f Msun/pc^3"
          % (3.003e-6 * K("yukawa", 2.0647e-10, 1.0), 3.003e-6 * K("yukawa", 1.2457e-8, 1.0)))

    print("\n2. Yukawa: perihelia (EPM2011, |z| > 3)")
    surv = {}
    for dyn in ("L2", "L3"):
        for l in (1.0, 3.0, 10.0):
            z = [(L, *planets(L, l, dyn)) for L in G]
            ex = [L for L, zz, _ in z if zz > 3]
            rho = K("yukawa", AU_PC, l) + RHO_BG
            dr = star_rate(rows, "yukawa", l)
            llr = [L for L in G if L.s(rho) * dr / rho > BOUNDS["B21"]]
            free = [L for L in G if L not in ex and L not in llr]
            surv[(dyn, l)] = free
            zmin = min((t for t in z if grp(t[0]) == "g=0.489"), key=lambda t: t[1])
            zt = max((t for t in z if grp(t[0]) == "g=2"), key=lambda t: t[1])
            print(f"   {dyn} l={l:g}: planets exclude {tally(ex)}; pass planets and LLR(B21) {tally(free)}")
            print(f"        weakest g=0.489 |z| {zmin[1]:.3g} ({zmin[2]}, rc={zmin[0].rc:.3g}); strongest g=2 |z| {zt[1]:.3g}"
                  f" ({zt[2] or '-'}, rc={zt[0].rc:.3g}); RG " + ", ".join(f"{t[0].name[:8]} {t[1]:.3g}" for t in z if t[0].kind == "RG"))

    print("\n3. L3/L2 tail ratio at 1 AU (A4: 0.5)")
    for L in (G[0], G[20], G[-2]):
        for l in (1.0, 10.0):
            rho = K("yukawa", AU_PC, l) + RHO_BG
            d = L.one_minus(rho) / L.C(rho)
            print(f"   {L.name:34s} l={l:g}: delta_L2 {d:.3e}  net L3/L2 {1 - striction_ratio(L, AU_PC, l) / d:.4f}")

    print("\n4. Free laws at 1 pc (L2): G_eff spread across the planets, and C in the local disc (rho = 0.052)")
    for L in surv[("L2", 1.0)]:
        a, b = (L.one_minus(K("yukawa", r * AU_PC, 1.0) + RHO_BG) for r in (1.0, 9.537))
        print(f"   {L.name:34s} Earth-Saturn dG/G {b - a:.1e}   C(0.052) = {L.C(RHO_BG):.3f}  s = {L.s(RHO_BG):.2g}")
    n = [L for L in surv[("L2", 1.0)] if L.s(RHO_BG) > 1e-3]
    print(f"   of these, with s(0.052) > 1e-3 (not Newtonian in the local disc): {tally(n)}")


if __name__ == "__main__":
    main()
