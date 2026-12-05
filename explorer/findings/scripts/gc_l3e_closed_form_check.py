#!/usr/bin/env python3
r"""Explorer 2026-12-05. Two checks on the L3 + g_ext law of gc_l3_wilson_and_galactic_field.py (not fits).

(A) Code vs closed form. With a UNIFORM external field g_e inside the body (refraction switched off), the extra Jeans
pressure from Psi_e = C'(rho) g_e^2/8piG is exactly
      P_e(r) = int_r^rt rho dPsi_e = K [ C(rho) - C(rho_t) - rho C'(rho) + rho_t C'(rho_t) ],   K = g_e^2 / 8 pi G
(integration by parts; rho_t = rho at the outer grid edge). Compare to the code's P(L3+g_ext) - P(L3) on a catalogue
Wilson model, and print how much refraction changes it.

(B) P6 (registered): the same closed form across a cold/warm neutral-medium boundary at the Sun, D = 0, at the registered
knee (gamma 2, rho_c 0.161), g_e = 233^2/8.1 kpc. Uniform-field value and a refraction-bracket (g_e C_out/C_in).
"""
import math, numpy as np
import gc_l3_wilson_and_galactic_field as W

G, RHO_C, GAMMA, Cfl, dC = W.G, W.RHO_C, W.GAMMA, W.Cfl, W.dC


def pressure(M, r_c, r_t, gfun):
    """3-D isotropic pressure profile on the Wilson model (same grid/shape code as sigma_beta_profile)."""
    r = np.unique(np.concatenate([np.geomspace(max(1e-3, r_t * 1e-5), r_t * (1 - 1e-9), 700),
                                  r_t - np.geomspace(1e-6 * r_t, 0.5 * r_t, 300)]))
    shape = np.interp(r / r_t, W.WT_Y, W.wilson_shape(r_t / r_c)) + 1e-300
    m_in = 4 * math.pi * r**2 * shape
    Mc = np.concatenate([[4 / 3 * math.pi * r[0]**3 * shape[0]], 4 / 3 * math.pi * r[0]**3 * shape[0]
                         + np.cumsum((m_in[1:] + m_in[:-1]) / 2 * np.diff(r))])
    A = M / Mc[-1]; rho = A * shape; g = gfun(G * A * Mc / r**2, rho, r)
    integ = rho * g; dP = (integ[:-1] + integ[1:]) / 2 * np.diff(r)
    return r, rho, np.concatenate([np.cumsum(dP[::-1])[::-1], [0.0]])


def part_a():
    S = [s for s in W.S28 if s['name'] == 'NGC 288'][0]; c = S['c']; ge = W.GEXT[S['name']]
    M, rc, rt = c['M'], c['r_c'], c['r_t']
    r, rho, P0 = pressure(M, rc, rt, W.B.make_l3D(0.0))
    real_l1 = W.l1_mode
    W.l1_mode = lambda C, r: (r.copy(), np.ones_like(r), 0.0)          # uniform field, no refraction
    _, _, Pu = pressure(M, rc, rt, W.make_l3e(ge))
    W.l1_mode = real_l1
    _, _, Pr = pressure(M, rc, rt, W.make_l3e(ge))
    K = ge**2 / (8 * np.pi * G); rt_ = rho[-1]
    cf = K * (Cfl(rho / RHO_C) - Cfl(rt_ / RHO_C) - rho * dC(rho, RHO_C, GAMMA) + rt_ * dC(rt_, RHO_C, GAMMA))
    print(f"(A) NGC 288 catalogue Wilson model, g_ext {ge:.2f} (km/s)^2/pc, K {K:.1f} Msun pc^-3 (km/s)^2")
    print(f"{'r/pc':>7s} {'rho':>9s} {'dP code(unif)':>13s} {'closed form':>11s} {'ratio':>6s} {'dP refracted':>12s} {'dsig2 refr':>10s}")
    for x in (0.5, 2, 5, 10, 20, 30, 40):
        i = np.argmin(abs(r - x))
        du, dr_ = Pu[i] - P0[i], Pr[i] - P0[i]
        print(f"{r[i]:7.2f} {rho[i]:9.3g} {du:13.2f} {cf[i]:11.2f} {du/cf[i]:6.3f} {dr_:12.2f} {dr_/rho[i]:10.2f}")


def part_b():
    Msun_pc3 = 1.98847e30 / (3.08568e16)**3             # kg/m^3
    rho_n = lambda n: n * 1e6 * 1.4 * 1.6735e-27 / Msun_pc3   # n [cm^-3], mu = 1.4 -> Msun/pc^3
    ge = 233.0**2 / 8100.0; K = ge**2 / (8 * np.pi * G)
    unit = Msun_pc3 * 1e6 / 1.380649e-23 / 1e6           # Msun pc^-3 (km/s)^2 -> P/k in K cm^-3
    print(f"\n(B) P6: g_e(Sun) {ge:.2f} (km/s)^2/pc = {ge*1e6/3.08568e16:.2e} m/s^2; K = {K:.0f} Msun pc^-3 (km/s)^2 "
          f"= P/k {K*unit:.3g} K cm^-3; rho_c <-> n = {RHO_C/rho_n(1):.2f} cm^-3")
    for n_in, n_out in ((50, 0.5), (20, 0.5), (50, 0.2), (10, 1.0), (5, 0.5)):
        ri, ro = rho_n(n_in), rho_n(n_out)
        Ci, Co = Cfl(ri / RHO_C), Cfl(ro / RHO_C)
        brk = Ci - Co - ri * dC(ri, RHO_C, GAMMA) + ro * dC(ro, RHO_C, GAMMA)
        dP = K * brk * unit
        print(f"  n_in {n_in:4.0f} / n_out {n_out:4.1f}: C {Ci:.3f}/{Co:.3f}  bracket {brk:.3f}  dP/k uniform {dP:9.3g}  "
              f"refraction-low (x(C_out/C_in)^2) {dP*(Co/Ci)**2:9.3g}  vs CNM p/k 10^3.58 = {10**3.58:.0f}: x{dP*(Co/Ci)**2/10**3.58:.0f}-{dP/10**3.58:.0f}")


def part_c():
    """POST-REGISTRATION (not in the PREREG): the WNM -> CNM jump at every (gamma, rho_c) pair the archive carries
    (PAIRS of gc_refraction_l2_vs_l3.py), uniform field and the dielectric-sphere interior factor
    (3 C_out / (C_in + 2 C_out))^2. Also the striction-potential well depth dPsi = K [C'(rho_out) - C'(rho_in)] per unit
    mass, as a velocity sqrt(2 dPsi)."""
    Msun_pc3 = 1.98847e30 / (3.08568e16)**3
    rho_n = lambda n: n * 1e6 * 1.4 * 1.6735e-27 / Msun_pc3
    unit = Msun_pc3 * 1e6 / 1.380649e-23 / 1e6
    ge = 233.0**2 / 8100.0; K = ge**2 / (8 * np.pi * G); f = 0.315
    print(f"\n(C) post hoc: WNM (n 0.5) -> CNM (n 50) at every archived knee; Sun, D = 0; CNM p/k 10^3.58")
    for gm, rc in ((0.489, 0.161), (2.0, 0.161), (0.489, 1.225), (2.0, 12.12), (0.489, 0.0079)):
        Cx = lambda r: f + (1 - f) * np.tanh(gm * np.log1p(r / rc))
        dCx = lambda r: (1 - f) * gm / np.cosh(gm * np.log1p(r / rc))**2 / (rc + r)
        ri, ro = rho_n(50), rho_n(0.5)
        brk = Cx(ri) - Cx(ro) - ri * dCx(ri) + ro * dCx(ro)
        F2 = (3 * Cx(ro) / (Cx(ri) + 2 * Cx(ro)))**2
        dP = K * brk * unit; dpsi = K * (dCx(ro) - dCx(ri))
        print(f"  gamma {gm:5.3f} rho_c {rho_n(1) and rc:7.4f} (n_c {rc/rho_n(1):7.2f}): bracket {brk:.3f}  dP/k {dP:9.3g} "
              f"(sphere {dP*F2:9.3g})  x{dP*F2/10**3.58:6.0f}-{dP/10**3.58:6.0f} CNM  well sqrt(2 dPsi) {np.sqrt(2*dpsi):5.1f} km/s")


if __name__ == '__main__':
    part_a(); part_b(); part_c()
