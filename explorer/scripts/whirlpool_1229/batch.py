"""Run the timing-memory jobs two at a time. Usage: batch.py"""
import subprocess, os, sys
from concurrent.futures import ThreadPoolExecutor
here = os.path.dirname(os.path.abspath(__file__))
env = dict(os.environ, OMP_NUM_THREADS="2")
jobs = [("5", "99", ".01", str(k)) for k in range(8)]
jobs += [("-1", "3", ".01", str(k)) for k in range(8)]
jobs += [("3", "99", ".01", str(k)) for k in range(8)]
jobs += [("-99", "99", n, k) for n in (".01", "-.01") for k in ("0", "3")]
def go(j):
    r = subprocess.run([sys.executable, here + "/arms.py", "shed", *j], env=env, capture_output=True, text=True)
    print(r.stdout.strip(), r.stderr.strip()[-300:], flush=True)
with ThreadPoolExecutor(2) as ex:
    list(ex.map(go, jobs))
