"""Side-erasure jobs, two at a time."""
import subprocess, os, sys
from concurrent.futures import ThreadPoolExecutor
here=os.path.dirname(os.path.abspath(__file__)); env=dict(os.environ,OMP_NUM_THREADS="2")
jobs=[("-99","99","-.01"),("0","10","-.01"),("10","99","-.01"),("-99","99",".01"),("-99","-98","0"),("0","3","-.01"),("3","99","-.01")]
def go(j):
    r=subprocess.run([sys.executable,here+"/sides.py","test","120",*j],env=env,capture_output=True,text=True); print(r.stdout.strip(),r.stderr.strip()[-300:],flush=True)
with ThreadPoolExecutor(2) as ex: list(ex.map(go,jobs))
