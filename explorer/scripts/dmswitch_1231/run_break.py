"""Runs all post hoc checks side by side (7 processes): 420 shuffles plus the four data checks."""
import os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np
H = os.path.dirname(os.path.abspath(__file__)); env = dict(os.environ, OPENBLAS_NUM_THREADS="1")
J = [["optical"], ["colour"], ["crowd"], ["hosts"]] + [["shuffle", str(s), "35"] for s in range(1, 13)]
run = lambda a: subprocess.run([sys.executable, H + "/break_it.py"] + a, env=env, capture_output=True, text=True)
with ThreadPoolExecutor(7) as ex: R = list(ex.map(run, J))
for a, r in zip(J, R):
    if r.returncode: print(a, "FAILED", r.stderr[-400:])
    elif r.stdout: print(a[0].upper()); print(r.stdout, end="")
S = np.concatenate([np.load(f"/tmp/dj1231/shuf_{s}.npy") for s in range(1, 13)]); n = len(S)
print(f"SHUFFLE n={n}: mean delta {S[:,0].mean():+.3f}, sd {S[:,0].std():.3f}; delta>=.088 in {(S[:,0]>=.088).sum()}; z>=2.6 in {(S[:,1]>=2.6).sum()}; |z|>=2.6 in {(abs(S[:,1])>=2.6).sum()}")
