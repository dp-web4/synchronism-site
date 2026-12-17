#!/usr/bin/env python3
"""MIGHTEE-HI/LADUMA 2026 (arXiv:2608.03576v2) in compander terms. Exploratory, not registered.

1. Their fitted interpolating function is g_obs = g_bar [1 - exp(-(g_bar/a0)^(d/2))]^(-1/d) with a0 = 1.86, d = 4.1 (+1.4/-0.68)
   (sec. 4.3; d = 1 is the McGaugh RAR). Which compander gamma draws the closest curve, g_obs*tanh(gamma ln(1+g_obs/a0')) = g_bar,
   and how far off is it in dex? No galaxy data are used, so nothing here is a likelihood or a sigma.
2. a0(z): their slope a1 = -1.60 +/- 2.33 (MIGHTEE+LADUMA alone, a0(0) = 1.54) against cH(z) (a1 = a0*dE/dz) and constant a0.
3. The level row for Parameter Derivations with 1.50 +/- 0.05 in place of 1.69 +/- 0.13.
"""
import numpy as np
from scipy.optimize import brentq, minimize

lg = np.linspace(-12.2, -9.3, 59)          # plotted g_bar range of their Fig. 7
gb = 10**lg / 1e-10                         # units 1e-10 m/s^2

def delta_obs(gb, a0, d):
    return gb * (1 - np.exp(-(gb / a0)**(d / 2)))**(-1 / d)

def comp_obs(gb, gam, a0p):
    out = []
    for g in gb:
        f = lambda u: np.exp(u) * np.tanh(gam * np.log1p(np.exp(u) / a0p)) - g
        out.append(np.exp(brentq(f, np.log(g) - 1, np.log(g) + 12, rtol=1e-12)))
    return np.array(out)

def tanh_obs(gb, A):                        # gamma -> infinity limit, mu = tanh(g/A)
    out = []
    for g in gb:
        f = lambda u: np.exp(u) * np.tanh(np.exp(u) / A) - g
        out.append(np.exp(brentq(f, np.log(g) - 1, np.log(g) + 12, rtol=1e-12)))
    return np.array(out)

rms = lambda a, b: np.sqrt(np.mean((np.log10(a) - np.log10(b))**2))

print('target: delta-family curve; rms and max offset in dex over log g_bar = -12.2..-9.3, a0-prime refit each time')
for d, a0, tag in [(1.0, 1.50, 'd=1 fit'), (3.42, 1.86, 'd low edge'), (4.1, 1.86, 'd best'), (5.5, 1.86, 'd high edge')]:
    y = delta_obs(gb, a0, d)
    print(f'-- {tag}: d={d}, a0={a0}')
    for gam in (0.5, 1.0, 2.0, 3.0, 5.0, 20.0):
        r = minimize(lambda p: rms(comp_obs(gb, gam, np.exp(p[0])), y), [np.log(a0 * gam)], method='Nelder-Mead',
                     options=dict(xatol=1e-4, fatol=1e-7))
        m = comp_obs(gb, gam, np.exp(r.x[0]))
        print(f'   gamma={gam:5.1f}  a0p={np.exp(r.x[0]):8.3f}  rms={r.fun:.4f}  max={np.max(np.abs(np.log10(m / y))):.4f}')
    r = minimize(lambda p: rms(tanh_obs(gb, np.exp(p[0])), y), [np.log(a0)], method='Nelder-Mead', options=dict(xatol=1e-4, fatol=1e-7))
    print(f'   tanh limit    A={np.exp(r.x[0]):8.3f}  rms={r.fun:.4f}')

Om = 0.315
E = lambda z: np.sqrt(Om * (1 + z)**3 + 1 - Om)
print('\na0(z) slope, MIGHTEE+LADUMA alone: a1 = -1.60 +/- 2.33, a0(0) = 1.54')
pred = 1.54 * 1.5 * Om
print(f'  cH(z) predicts a1 = {pred:.2f}: {(pred + 1.60) / 2.33:.2f} sigma;  constant a0: {1.60 / 2.33:.2f} sigma')
print('\nlevel row, anchor 1.50 +/- 0.05 de-evolved from z_s, against Ciocan 2.38 (+0.061/-0.051 1 sigma)')
for zs in (0.04, 0.05, 0.08):
    for zt in (1.0, 0.87):
        f = E(zt) / E(zs); p = 1.50 * f; s = (2.38 - p)
        err = np.hypot(0.051 if s > 0 else 0.061, 0.05 * f)
        print(f'  z_s={zs}: branch A at z={zt}: {p:.2f}, offset {s / err:+.2f} sigma')
