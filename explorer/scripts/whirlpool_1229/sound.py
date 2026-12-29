"""Is the ~1% residual in the steady arm sound (a bulk slosh) or the eddy itself?"""
import sys, os
here = os.path.dirname(os.path.abspath(__file__))
sys.argv = ["x", "none"]
exec(open(here + "/arms.py").read())
s = np.s_[(NY-1)//2-D:(NY-1)//2+D+1, XC+D//2+1:XC+D//2+5*D]
fl = base(35)
_, U0, V0 = [q.copy() for q in macro(fl.f)]
def spin(u, v): return (np.gradient(v, axis=1) - np.gradient(u, axis=0))[s]
def rep(n, fl):
    _, u, v = macro(fl.f)
    du, dv = (u-U0)[s]/UU, (v-V0)[s]/UU
    print(n, "rms %.4f" % np.sqrt((du**2+dv**2).mean()), "bulk u %.4f" % du.mean(),
          "rms without bulk %.4f" % np.sqrt(((du-du.mean())**2+(dv-dv.mean())**2).mean()),
          "spin change/spin %.4f" % np.sqrt(((spin(u, v)-spin(U0, V0))**2).mean()/(spin(U0, V0)**2).mean()), flush=True)
fl.run(3000); rep("not erased, 15 later", fl)
fl = base(35); erase_rock(fl, -99, 99, .01); fl.run(80*TU)
for k in range(5):
    fl.run(700); rep("erased, t=%.1f" % (80+3.5*(k+1)), fl)
