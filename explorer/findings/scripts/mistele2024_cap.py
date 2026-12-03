"""No-CDM boost cap 1/Omega_b = 20.3 against Mistele et al. 2024 (ApJL 969, L3; arXiv:2406.09685) lensing V_c(R).

Registration: mistele2024_cap_PREREG.md (commit 2f512b4, pushed before the paper was read).
Data: the journal's machine-readable Table 1 (apjlad54b0t1_mrt.txt, fetched 2026-12-03 from content.cld.iop.org).
Masses: Table 2 of the arXiv source (properly averaged M_b,eff = <sqrt M_b>^2), converted to the linear mean <M_b>
that a per-system cap needs (<V_c^2> = B G <M_b>/R), using the paper's statement that the two differ by < 4 % except
~20 % in bin 1 (factors 1.04 / 1.25; the larger mass is the generous direction for the cap).

Usage: python3 -I mistele2024_cap.py <apjlad54b0t1_mrt.txt>
"""
import sys
import numpy as np
from scipy.stats import norm

G = 4.30091e-6          # kpc (km/s)^2 / Msun
KPC = 3.0857e19         # m
B_CAP = 1 / 0.0493      # 20.28
OMEGA_CAPS = {"1/Om=3.17": 1 / 0.315, "5.39": 5.39, "6.39": 6.39}

# Table 2 (R < 300 kpc rows), log10 M_b,eff ; ratio <M_b>/M_b,eff
MB = {
    "All": ([10.10, 10.66, 10.96, 11.29], [1.25, 1.04, 1.04, 1.04]),
    "LTG": ([10.08, 10.66, 10.95, 11.23], [1.25, 1.04, 1.04, 1.04]),
    "ETG": ([None, 10.68, 10.97, 11.30], [None, 1.04, 1.04, 1.04]),
}


def read_mrt(path):
    rows = {}
    for line in open(path):
        if len(line) < 40 or not line[26:32].strip().replace(".", "").isdigit():
            continue
        s = line[0:24].strip()
        R = float(line[25:32])
        cells = []
        for b in range(4):
            a = 33 + 21 * b
            v = line[a:a + 6].strip()
            if v:
                cells.append((b + 1, float(v), float(line[a + 7:a + 13]), float(line[a + 14:a + 20])))
        rows.setdefault(s, []).append((R, cells))
    return rows


def table(rows, sample):
    out = []
    logm, ratio = MB[sample]
    for R, cells in rows[sample]:
        for b, V, st, sy in cells:
            if logm[b - 1] is None:
                continue
            M = 10 ** logm[b - 1] * ratio[b - 1]
            gbar = G * M / R**2 * 1e6 / KPC      # (km/s)^2/kpc -> m/s^2
            out.append(dict(R=R, b=b, V=V, st=st, sy=sy, M=M, gbar=gbar))
    return out


def z_of(d, B, f, sys_on):
    s = np.hypot(d["st"], d["sy"]) if sys_on else d["st"]
    vcap2 = B * f * G * d["M"] / d["R"]
    return (d["V"] ** 2 - vcap2) / (2 * d["V"] * s)


def f_req(data, B, zc, sys_on):
    # smallest flat f with no bin above zc: per bin f_i solves z=zc
    fs = []
    for d in data:
        s = np.hypot(d["st"], d["sy"]) if sys_on else d["st"]
        num = d["V"] ** 2 - zc * 2 * d["V"] * s
        fs.append(max(num, 0) * d["R"] / (B * G * d["M"]))
    return max(fs) if fs else float("nan"), (data[int(np.argmax(fs))] if fs else None)


def main(path):
    rows = read_mrt(path)
    for sample in ["All", "LTG", "ETG"]:
        data = table(rows, sample)
        N = len(data)
        zc = norm.isf(0.05 / N)
        print(f"\n=== {sample}: {N} cells, Bonferroni z_crit = {zc:.2f} ===")
        print(" bin  R[kpc]  V±stat±sys      g_bar[m/s2]  B_req(f=1)  z(20.3,f=1,stat) z(f=5,stat) z(f=5,stat+sys)")
        for d in data:
            breq = d["V"] ** 2 * d["R"] / (G * d["M"])
            print(f" {d['b']}  {d['R']:7.1f}  {d['V']:6.1f}±{d['st']:5.1f}±{d['sy']:5.1f}  {d['gbar']:.2e}  {breq:7.1f}"
                  f"   {z_of(d, B_CAP, 1, False):6.1f}   {z_of(d, B_CAP, 5, False):6.1f}   {z_of(d, B_CAP, 5, True):6.1f}")
        ranges = {
            "all R <= 1 Mpc (paper: 'may be reliable')": lambda d: d["R"] <= 1000,
            "R <= 300 kpc (paper: conservative)": lambda d: d["R"] <= 300,
            "g_bar >= 1e-13 (B21 reliable range)": lambda d: d["gbar"] >= 1e-13,
            "all R incl. > 1 Mpc": lambda d: True,
        }
        for name, sel in ranges.items():
            sub = [d for d in data if sel(d)]
            if not sub:
                continue
            zc_s = norm.isf(0.05 / len(sub))
            for sys_on in (False, True):
                zmax = max(z_of(d, B_CAP, 5, sys_on) for d in sub)
                fr, dd = f_req(sub, B_CAP, zc_s, sys_on)
                tag = "stat+sys" if sys_on else "stat"
                print(f"  [{name}; {tag}] N={len(sub)} z_crit={zc_s:.2f}  max z(f=5)={zmax:5.1f}  "
                      f"f_req={fr:5.2f} (bin {dd['b']}, R={dd['R']:.0f})  "
                      f"f=1 excl: {max(z_of(d, B_CAP, 1, sys_on) for d in sub) > zc_s}")
        # per mass bin f_req (stat), registered sub-range breakdown
        print("  per-bin f_req (stat; z_crit of the full sample):")
        for b in range(1, 5):
            sb = [d for d in data if d["b"] == b]
            if not sb:
                continue
            out = []
            for name, sel in list(ranges.items())[:3]:
                s2 = [d for d in sb if sel(d)]
                out.append(f"{f_req(s2, B_CAP, zc, False)[0]:5.2f}" if s2 else "  -  ")
            print(f"    bin {b} (log<M>={np.log10(sb[0]['M']):.2f}): f_req [<=1Mpc, <=300kpc, gbar>=1e-13] = {out}")
        # light readings
        sub = [d for d in data if d["R"] <= 1000]
        fr1, _ = f_req(sub, B_CAP, zc, False)
        # L-visible: V^2 = f G M / R  -> f_req = B_req at cap B=1
        frv, _ = f_req(sub, 1.0, zc, False)
        # L-slip eta=0.5: V^2 = f G M/R [1 + eta (B-1)]
        frs, _ = f_req(sub, 1 + 0.5 * (B_CAP - 1), zc, False)
        print(f"  light readings, R<=1 Mpc, stat: L-boost f_req={fr1:.2f}; L-visible f_req={frv:.1f}; L-slip(0.5) f_req={frs:.2f}")
        for k, Bc in OMEGA_CAPS.items():
            print(f"  Omega_m cap {k}: f_req (R<=1 Mpc, stat) = {f_req(sub, Bc, zc, False)[0]:.2f}; "
                  f"(g_bar>=1e-13) = {f_req([d for d in data if d['gbar'] >= 1e-13], Bc, zc, False)[0]:.2f}")
    # largest z a +0.1 dex stellar-mass systematic allows: rescale M by 10^0.1 and report max z at f=1
    data = table(rows, "All")
    for d in data:
        d["M"] *= 10 ** 0.1
    zc = norm.isf(0.05 / len(data))
    print(f"\n+0.1 dex mass systematic (All): f_req R<=1Mpc = {f_req([d for d in data if d['R'] <= 1000], B_CAP, zc, False)[0]:.2f}, "
          f"R<=300 = {f_req([d for d in data if d['R'] <= 300], B_CAP, zc, False)[0]:.2f}")


if __name__ == "__main__":
    main(sys.argv[1])


def robustness(path):
    """Not registered. (1) Stouffer z per mass bin over 300 < R <= 1000 kpc, treating radii as independent
    (an UPPER bound: the cumulative deprojection correlates outer radii positively). (2) Smallest cap allowed
    with the paper's own baryons (f = 1). (3) Central-value baryon requirement M_req(<R) = V^2 R / (20.3 G)."""
    rows = read_mrt(path)
    print("\n--- robustness (not registered) ---")
    for sample in ["All", "LTG", "ETG"]:
        data = table(rows, sample)
        zc = norm.isf(0.05 / len(data))
        for f in (3.0, 5.0):
            out = []
            for b in range(1, 5):
                sb = [d for d in data if d["b"] == b and 300 < d["R"] <= 1000]
                if sb:
                    zs = [z_of(d, B_CAP, f, False) for d in sb]
                    out.append(f"bin{b} {sum(zs)/np.sqrt(len(zs)):+.1f}")
            print(f"  {sample} f={f}: Stouffer(300-1000 kpc, independence upper bound): {', '.join(out)}")
        for name, sel in [("<=1 Mpc", lambda d: d["R"] <= 1000), ("<=300 kpc", lambda d: d["R"] <= 300)]:
            sub = [d for d in data if sel(d)]
            print(f"  {sample} smallest cap allowed at f=1 ({name}): {f_req(sub, 1.0, norm.isf(0.05/len(sub)), False)[0]:.1f}")
    data = table(rows, "All")
    print("  central-value baryon requirement under the 20.3 cap, M_req(<R)/<M_b>:")
    for b in range(1, 5):
        sb = [d for d in data if d["b"] == b and d["R"] >= 100 and d["R"] <= 1000]
        print(f"    bin {b}: " + ", ".join(f"{d['R']:.0f}:{d['V']**2*d['R']/(B_CAP*G*d['M']):.1f}" for d in sb))


if __name__ == "__main__":
    robustness(sys.argv[1])
