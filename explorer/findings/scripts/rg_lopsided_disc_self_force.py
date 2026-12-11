#!/usr/bin/env python3
"""
Explorer 2026-12-11 -- Refracted Gravity self-force on an observed-lopsided disc.
PREREG: findings/PREREG-rg-lopsided-disc-self-force-20261211.md (commit 81ad3a8, before this file existed).

Field equation  div(eps(rho) grad Phi) = 4 pi G rho,  matter moved by g = -grad Phi (L2).
eps = e0 + (1-e0) * x^(2Q)/(1+x^(2Q)),  x = rho/rho_c   (== the Q*ln tanh form).

Linear in the lopsidedness: rho = rho0(R,z) + rho1(R,z) cos(phi), Phi = Phi0 + f cos(phi),
eps = eb + eps1 cos(phi), eps1 = (d eps/d ln rho) * rho1/rho0.
  m=0:  L0(eb) Phi0 = 4 pi G rho0
  m=1:  L1(eb) f    = 4 pi G rho1 - D(eps1) Phi0
Net force (x toward the heavy side, phi = 0):
  direct   F_x = -pi * Int [ rho0 (f_R + f/R) + rho1 Phi0_R ] R dR dz          (full z)
  identity F_x = -(1/8G)  Int [ 2 (Phi0_R f_R + Phi0_z f_z) eb_R + |grad Phi0|^2 (eps1_R + eps1/R) ] R dR dz
Units: kpc, Msun, km/s.
"""
import sys, math
import numpy as np
import scipy.sparse as sp
from scipy.sparse.linalg import spsolve

G = 4.30091e-6                     # kpc (km/s)^2 / Msun
ACC_SI = 1e6 / 3.0857e19           # (km/s)^2/kpc -> m/s^2
A0 = 1.2e-10                       # m/s^2
GYR = 3.15576e16                   # s
KPC = 3.0857e19                    # m
PC3 = 1e9                          # Msun/pc^3 -> Msun/kpc^3

CAL = {'DMS mean': (0.56, 0.92, 7.4e-4), 'DMS joint': (0.661, 1.79, 4.3e-3), 'E0 mean': (0.089, 0.47, 8.3e-3)}


def faces(fine_len, d_fine, ratio, outer):
    f = list(np.arange(0.0, fine_len + 1e-9, d_fine))
    d = d_fine
    while f[-1] < outer:
        d *= ratio
        f.append(f[-1] + d)
    return np.array(f)


def sech2(u):
    e = np.exp(-2.0 * np.abs(u))
    return 4.0 * e / (1.0 + e) ** 2


def density(Rc, zc, model, Ms=4e10, h=3.0, z0=3.0 / 7.3, Mg=1e10, hg=6.0, zg0=0.15):
    R, Z = np.meshgrid(Rc, zc, indexing='ij')
    if model == 'R':   # as fitted by Cesare+2020: exponential vertical stars (Eq. A.11, h_z from Eq. A.12), razor-thin gas
        hz = h / 10 ** (0.367 * math.log10(h) + 0.708)
        rs = Ms / (2 * math.pi * h * h) * np.exp(-R / h) / (2 * hz) * np.exp(-np.abs(Z) / hz)
        rg = np.zeros_like(rs)
        rg[:, 0] = Mg / (2 * math.pi * hg * hg) * np.exp(-Rc / hg) / (2 * zc[0] * 2)   # all gas in the first cell (|z| < zf[1])
        return rs, rg
    rs = Ms / (2 * math.pi * h * h) * np.exp(-R / h) / (2 * z0) * sech2(Z / z0)
    if model == 'A':
        rg = np.zeros_like(rs)
    else:
        zg = zg0 * np.exp(R / 12.0) if model == 'C' else zg0 * np.ones_like(R)
        rg = Mg / (2 * math.pi * hg * hg) * np.exp(-R / hg) / (2 * zg) * sech2(Z / zg)
    return rs, rg


def wprof(Rc, kind, h=3.0):
    band = np.linspace(1.5 * h, 2.5 * h, 201)
    if kind == 'a':
        raw = lambda r: 1 - np.exp(-r / h)
        w = raw(Rc) / raw(band).mean()
    else:
        w = Rc / band.mean()
        w = np.minimum(w, 2.0)
    return w


def build(Rf, zf, eps_c, m, bc_val=None):
    """Volume-integrated operator  div(eps grad .) - m^2 eps ./R^2  (symmetric). Returns A, b_bc."""
    Rc = 0.5 * (Rf[1:] + Rf[:-1]); dR = np.diff(Rf)
    zc = 0.5 * (zf[1:] + zf[:-1]); dz = np.diff(zf)
    NR, NZ = len(Rc), len(zc)
    idx = lambda i, j: i * NZ + j
    rows, cols, vals = [], [], []
    diag = np.zeros(NR * NZ); b = np.zeros(NR * NZ)
    # R faces interior
    for i in range(NR - 1):
        ef = 2 * eps_c[i] * eps_c[i + 1] / (eps_c[i] + eps_c[i + 1])
        T = Rf[i + 1] * ef * dz / (Rc[i + 1] - Rc[i])
        k1 = idx(i, np.arange(NZ)); k2 = idx(i + 1, np.arange(NZ))
        rows += [k1, k2]; cols += [k2, k1]; vals += [T, T]
        diag[k1] -= T; diag[k2] -= T
    # outer R boundary (Dirichlet)
    i = NR - 1; k = idx(i, np.arange(NZ))
    T = Rf[-1] * eps_c[i] * dz / (Rf[-1] - Rc[i])
    diag[k] -= T
    if bc_val is not None:
        b[k] -= T * bc_val(Rf[-1], zc)
    # z faces interior
    for j in range(NZ - 1):
        ef = 2 * eps_c[:, j] * eps_c[:, j + 1] / (eps_c[:, j] + eps_c[:, j + 1])
        T = Rc * dR * ef / (zc[j + 1] - zc[j])
        k1 = idx(np.arange(NR), j); k2 = idx(np.arange(NR), j + 1)
        rows += [k1, k2]; cols += [k2, k1]; vals += [T, T]
        diag[k1] -= T; diag[k2] -= T
    j = NZ - 1; k = idx(np.arange(NR), j)
    T = Rc * dR * eps_c[:, j] / (zf[-1] - zc[j])
    diag[k] -= T
    if bc_val is not None:
        b[k] -= T * bc_val(Rc, zf[-1])
    if m:
        diag -= (m * m * eps_c * dR[:, None] * dz[None, :] / Rc[:, None]).ravel()
    rows.append(np.arange(NR * NZ)); cols.append(np.arange(NR * NZ)); vals.append(diag)
    A = sp.csr_matrix((np.concatenate(vals), (np.concatenate(rows), np.concatenate(cols))), shape=(NR * NZ, NR * NZ))
    return A, b


def run(cal, model='B', wkind='a', d_fine=0.1, dz_fine=0.025, newton=False, verbose=False):
    Rf = faces(60.0, d_fine, 1.05, 1000.0)
    zf = faces(4.0, dz_fine, 1.04, 1000.0)
    Rc = 0.5 * (Rf[1:] + Rf[:-1]); zc = 0.5 * (zf[1:] + zf[:-1])
    dR = np.diff(Rf); dz = np.diff(zf)
    NR, NZ = len(Rc), len(zc)
    rs, rg = density(Rc, zc, model)
    rho0 = rs + rg
    w = wprof(Rc, wkind)[:, None]
    rho1 = w * rho0                                     # per unit A1
    V = Rc[:, None] * dR[:, None] * dz[None, :]         # per radian; full volume = 2*pi*V*2 (z halves)
    M = 4 * math.pi * np.sum(rho0 * V)
    if newton:
        e0 = 1.0; eb = np.ones_like(rho0); dedl = np.zeros_like(rho0)
    else:
        e0, Q, rc = cal; rc *= PC3
        rho_eps = rs if model == 'R' else rho0           # razor-thin gas never sets eps (delta function)
        with np.errstate(divide='ignore'):
            lx = np.log(np.maximum(rho_eps, 1e-300) / rc)
        y = np.exp(np.clip(2 * Q * lx, -700, 700))
        s = y / (1 + y)
        eb = e0 + (1 - e0) * s
        dedl = (1 - e0) * 2 * Q * s * (1 - s)          # d eps / d ln rho
    eps1 = dedl * w                                     # per unit A1
    # m=0
    bc0 = lambda R, z: -G * M / (e0 * np.sqrt(np.asarray(R) ** 2 + np.asarray(z) ** 2))
    A0m, b0 = build(Rf, zf, eb, 0, bc0)
    Phi0 = spsolve(A0m.tocsc(), (4 * math.pi * G * rho0 * V).ravel() + b0).reshape(NR, NZ)
    # D(eps1) Phi0 with the same face stencil (arithmetic face eps1), interior faces only
    D = np.zeros((NR, NZ))
    e1f = 0.5 * (eps1[1:, :] + eps1[:-1, :])
    TR = Rf[1:-1, None] * e1f * dz[None, :] / (Rc[1:] - Rc[:-1])[:, None]
    flux = TR * (Phi0[1:, :] - Phi0[:-1, :])
    D[:-1, :] += flux; D[1:, :] -= flux
    e1f = 0.5 * (eps1[:, 1:] + eps1[:, :-1])
    TZ = (Rc * dR)[:, None] * e1f / (zc[1:] - zc[:-1])[None, :]
    flux = TZ * (Phi0[:, 1:] - Phi0[:, :-1])
    D[:, :-1] += flux; D[:, 1:] -= flux
    A1m, _ = build(Rf, zf, eb, 1, None)
    f = spsolve(A1m.tocsc(), (4 * math.pi * G * rho1 * V - D).ravel()).reshape(NR, NZ)
    # gradients at centres (even in z: use mirrored ghost for z-derivative at the first cell)
    P0R = np.gradient(Phi0, Rc, axis=0)
    zz = np.concatenate([-zc[::-1], zc])
    P0z = np.gradient(np.concatenate([Phi0[:, ::-1], Phi0], 1), zz, axis=1)[:, NZ:]
    fR = np.gradient(f, Rc, axis=0)
    fz = np.gradient(np.concatenate([f[:, ::-1], f], 1), zz, axis=1)[:, NZ:]
    ebR = np.gradient(eb, Rc, axis=0)
    e1R = np.gradient(eps1, Rc, axis=0)
    W = Rc[:, None] * dR[:, None] * dz[None, :] * 2      # R dR dz, both z halves
    T1 = -math.pi * np.sum(rho0 * (fR + f / Rc[:, None]) * W)
    T2 = -math.pi * np.sum(rho1 * P0R * W)
    Fdir = T1 + T2
    Fid = -(1 / (8 * G)) * np.sum((2 * (P0R * fR + P0z * fz) * ebR + (P0R ** 2 + P0z ** 2) * (e1R + eps1 / Rc[:, None])) * W)
    # component and inner/outer split (direct form)
    def part(mask):
        return -math.pi * np.sum(mask * (rho0 * (fR + f / Rc[:, None]) + rho1 * P0R) * W), 4 * math.pi * np.sum(mask * rho0 * V)
    inner = (Rc < 6.0)[:, None] * np.ones((1, NZ))
    Fin, Min = part(inner); Fout, Mout = part(1 - inner)
    stars = np.where(rho0 > 0, rs / np.maximum(rho0, 1e-300), 0)
    Fst, Mst = part(stars)
    # rotation curve and transition radius
    vc = np.sqrt(np.maximum(Rc * P0R[:, 0], 0))
    ir = np.argmin(np.abs(Rc - 6.0))
    g2h = P0R[ir, 0]
    itr = np.argmax(eb[:, 0] < 0.5 * (1 + e0)) if not newton else ir
    return dict(M=M, Fdir=Fdir, Fid=Fid, T1=T1, T2=T2, Rc=Rc, vc=vc, g2h=g2h, Rtr=Rc[itr], gtr=P0R[itr, 0],
                Fin=Fin, Min=Min, Fout=Fout, Mout=Mout, Fst=Fst, Mst=Mst, NR=NR, NZ=NZ)


def acc_si(F, M, A1=0.1):
    return A1 * F / M * ACC_SI


if __name__ == '__main__':
    print('=== Controls ===')
    for res in ((0.1, 0.025), (0.05, 0.0125)):
        r = run(None, 'B', 'a', *res, newton=True)
        print(f"Newton eps=1, grid dR={res[0]} dz={res[1]} ({r['NR']}x{r['NZ']}): T1={r['T1']:.4e} T2={r['T2']:.4e} "
              f"direct sum={r['Fdir']:.3e}  ({abs(r['Fdir'])/abs(r['T1']):.2e} of T1)")
        sys.stdout.flush()
    print()
    print('=== RG runs (per A1 = 0.1; x axis toward the heavy side) ===')
    out = {}
    for cal in CAL:
        for model in ('A', 'B', 'C'):
            for wk in ('a', 'b'):
                if cal != 'DMS mean' and (model != 'B' or wk != 'a'):
                    continue
                r = run(CAL[cal], model, wk)
                out[(cal, model, wk)] = r
                a = acc_si(r['Fdir'], r['M']); ai = acc_si(r['Fid'], r['M'])
                print(f"{cal:9s} model {model} w_{wk}: M={r['M']:.3e}  a_dir={a:+.3e} m/s2 ({a/A0:+.2e} a0)  "
                      f"a_id={ai:+.3e} (id/dir {ai/a:.3f})  |T1|/|F|={abs(r['T1']/r['Fdir']):.1f}  "
                      f"g(2h)={r['g2h']*ACC_SI:.2e}  R_tr={r['Rtr']:.1f} g(R_tr)={r['gtr']*ACC_SI:.2e}  "
                      f"vc(6,15,30)={np.interp([6,15,30], r['Rc'], r['vc']).round(0)}")
                sys.stdout.flush()
    print()
    print('=== Convergence, registered row (DMS mean, B, w_a) ===')
    r2 = run(CAL['DMS mean'], 'B', 'a', 0.05, 0.0125)
    r1 = out[('DMS mean', 'B', 'a')]
    print(f"coarse a={acc_si(r1['Fdir'], r1['M']):+.4e}  fine a={acc_si(r2['Fdir'], r2['M']):+.4e}  "
          f"ratio {r2['Fdir']/r1['Fdir']:.4f};  identity fine/direct fine {r2['Fid']/r2['Fdir']:.4f}")
    print()
    print('=== Splits, registered row ===')
    r = r1
    for lab, F, Mm in (('R<6 kpc', r['Fin'], r['Min']), ('R>6 kpc', r['Fout'], r['Mout']), ('stars', r['Fst'], r['Mst']),
                       ('gas', r['Fdir'] - r['Fst'], r['M'] - r['Mst'])):
        print(f"  {lab:8s}: share of F {F/r['Fdir']:+.3f}, mass share {Mm/r['M']:.3f}, a_part {acc_si(F, Mm):+.3e} m/s2")
    print()
    print('=== CM kinematics, registered row, A1 = 0.1 ===')
    a = abs(acc_si(r['Fdir'], r['M']))
    for t in (0.1, 1.0, 10.0):
        ts = t * GYR
        print(f"  fixed pattern t={t:5.1f} Gyr: v={a*ts/1e3:8.2f} km/s  d={0.5*a*ts*ts/KPC:9.3f} kpc")
    vc6 = np.interp(6.0, r['Rc'], r['vc'])
    Om = vc6 / 6.0 * 1.0227                     # Gyr^-1 (1 km/s/kpc = 1.0227 /Gyr)
    kap = math.sqrt(2) * Om                     # flat-curve approximation
    for lab, Op in (('slow mode 5/Gyr', 5.0), (f'kinematic |Om-kappa| at 2h = {abs(Om-kap):.1f}/Gyr', abs(Om - kap))):
        Os = Op / GYR
        print(f"  rotating pattern ({lab}): bounded excursion 2a/Op^2 = {2*a/Os**2/KPC:.3f} kpc, "
              f"abrupt-switch-on drift a/Op = {a/Os/1e3:.2f} km/s = {a/Os*GYR/KPC:.2f} kpc/Gyr")
    d1 = 0.5 * a * GYR ** 2 / KPC
    print(f"\nSTAKE (1/2 a t^2 > 3 kpc at 1 Gyr, A1=0.1, fixed pattern): d = {d1:.2f} kpc -> {'HOLDS' if d1 > 3 else 'FAILS'}")
