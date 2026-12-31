"""Runs the 200-set control for the three switches over 7 processes (25 sets per job)."""
import glob, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); env = dict(os.environ, OPENBLAS_NUM_THREADS="1")
jobs = [(F, s) for F in ("1", "1.6", "2.8") for s in range(1, 9)]
with ThreadPoolExecutor(7) as ex:
    rc = list(ex.map(lambda j: subprocess.run([sys.executable, H + "/inner_outer.py", "control", j[0], "25", str(j[1])], env=env, stdout=subprocess.DEVNULL).returncode, jobs))
print("failed jobs:", sum(r != 0 for r in rc))
for F in (1.0, 1.6, 2.8):
    for inj in (.144, 0.0):
        R = np.concatenate([np.load(f"/tmp/dj1231/ctl_{F}_{inj}_{s}.npy") for s in range(1, 9)])
        print(f"switch 1e7/{F}, injected {inj}: n={len(R)}, mean recovered {R[:,0].mean():+.3f} +- {R[:,0].std()/len(R)**.5:.3f}, scatter {R[:,0].std():.3f}, "
              f">=3 sigma {(R[:,3]>=3).mean():.0%}, >=2 sigma {(R[:,3]>=2).mean():.0%}, median 95% limit dG/G<{np.median(R[:,5]):.4f}, "
              f"true value above own limit {(R[:,4]<inj).mean():.0%}")
