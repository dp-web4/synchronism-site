"""Locate the symmetry break: growth rate of the side from a small nudge. usage: scan2.py RE"""
import sys, os
Re=float(sys.argv[1]); sys.argv=["x","none"]
exec(open(os.path.dirname(os.path.abspath(__file__))+"/arms.py").read())
fl=chan(Re); fl.run(80*HU); fl.f=.5*(fl.f+mirror(fl.f)); erase_side(fl,-99,99,.01); fl.run(60*HU)
r=fl.run(160*HU,[(NYc//2,XS+k*h) for k in (4,6)])/UU; t=np.arange(len(r))/HU
r=r-0; b=[abs(r[int(a*HU):int((a+20)*HU),1].mean()) for a in range(0,160,20)]
print("Re %g"%Re,"side at 6h per 20 h/U:",["%.2e"%x for x in b],"rate per h/U %.4f"%np.polyfit(np.arange(8)*20,np.log(b),1)[0])
