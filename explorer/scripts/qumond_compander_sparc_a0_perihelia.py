import sys, numpy as np
sys.path.insert(0, "/home/dp/ai-workspace/synchronism-site/explorer/scripts")
import tail_envelope_perihelia as T
# SPARC-profiled a0' (Upsilon free, all galaxies) from cassini_both_families_upsilon_free_output.txt
fits = {0.489: 4.6581e-11, 1.0: 1.1131e-10, 2.0: 2.4026e-10, 3.0: 3.6972e-10}
for gam, a0p in fits.items():
    def d(g, gam=gam, a0p=a0p):
        go = g
        for _ in range(80):
            go = g / np.tanh(gam * np.log1p(go / a0p))
        return go / g - 1
    z = T.z_exact(d)
    w = max(z, key=lambda p: abs(z[p]))
    print(f"QUMOND/algebraic compander gamma={gam} a0'={a0p:.3e}: max|z|={abs(z[w]):.3e} ({w}); Saturn z={z['Saturn']:.3g}, Mars z={z['Mars']:.3g}")
