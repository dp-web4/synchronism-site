"""Six gusty runs, two at a time."""
import subprocess, os, sys
from concurrent.futures import ThreadPoolExecutor
here=os.path.dirname(os.path.abspath(__file__)); env=dict(os.environ,OMP_NUM_THREADS="2")
def go(j):
    r=subprocess.run([sys.executable,here+"/arms.py","noise",str(j)],env=env,capture_output=True,text=True); print(r.stdout.strip(),r.stderr.strip()[-300:],flush=True)
with ThreadPoolExecutor(2) as ex: list(ex.map(go,range(1,7)))
