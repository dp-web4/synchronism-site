"""P7: the author's QUMOND field against this site's gamma = 1/2 map (a0' = 1.08e-10)."""
import sys; sys.path.insert(0, '/home/dp/ai-workspace/synchronism-site/explorer/scripts/dr4_gamma_half_0101')
from common import *
import wb_gravity.gravity_models as gm, math
def ours(ge, A, gam=.5):
    C = lambda g: math.tanh(gam * math.log1p(g / (gam * A)))      # the identified scale, as in wb_qumond_monopole_boost_vs_gamma.py
    def inv(gn):
        lo, hi = gn, 1e4 * gn
        for _ in range(200):
            m = math.sqrt(lo * hi); lo, hi = (m, hi) if m * C(m) < gn else (lo, m)
        return lo
    gn = ge * C(ge); h = 1e-4; nu = ge / gn
    L = (math.log(inv(gn * (1 + h)) / (gn * (1 + h))) - math.log(inv(gn * (1 - h)) / (gn * (1 - h)))) / (2 * h); return nu * (1 + L / 3)
ge = 1.785 * 1.2e-10; gne = gm.solve_newtonian_external_field(gm.nu_simple, 1.2e-10, ge); th = gm.analytic_asymptotes(gm.nu_simple, 1.2e-10, gne)['eta_inf_qumond']
for lab, g, A in (('our map, his field and a0', ge, 1.2e-10), ('our map, his field, our scale 1.08e-10', ge, 1.08e-10), ('our map, 1.9e-10, 1.08e-10', 1.9e-10, 1.08e-10)):
    b = ours(g, A); print(f'{lab}: gravity {b:.4f} speed {b**.5:.4f} | his {th:.4f} {th**.5:.4f} | speed ratio {(b/th)**.5:.4f}')
f = gm.QumondAxisymmetricField(gm.nu_simple, 1.2e-10, gne); rM = math.sqrt(gm.G_SI * 1.13 * gm.MSUN_KG / 1.2e-10) / gm.AU_M
mu, w = np.polynomial.legendre.leggauss(40)
for r in (700, 1400, 2600, 4600, 7700, 13400, 23200, 60000):
    s = r / rM; p = np.stack([s * np.sqrt(1 - mu**2), 0 * mu, s * mu], 1); a = f.accel_cartesian(p); e = -(a * p).sum(1) * s
    print(f'r {r/1000:5.1f} kAU  mean boost in gravity {0.5*(w*e).sum():.3f}')
