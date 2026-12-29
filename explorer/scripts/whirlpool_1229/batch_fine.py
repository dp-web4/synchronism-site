"""Post-hoc: finer samples in the two ambiguous gaps, and the same erasure without a nudge. Starts when the gust runs are done."""
import subprocess, os, sys, glob, time
from concurrent.futures import ThreadPoolExecutor
while len(glob.glob('/tmp/wp_noise_*.npy'))<6: time.sleep(5)
here=os.path.dirname(os.path.abspath(__file__)); env=dict(os.environ,OMP_NUM_THREADS="2")
jobs=[("-1","3",".01",k) for k in ("0.5","3.5","0.25","0.75","3.25","3.75")]+[("-1","3","0",k) for k in "0123"]
def go(j):
    r=subprocess.run([sys.executable,here+"/arms.py","shed",*j],env=env,capture_output=True,text=True); print(r.stdout.strip(),r.stderr.strip()[-300:],flush=True)
with ThreadPoolExecutor(2) as ex: list(ex.map(go,jobs))
print('ALLFINE')
