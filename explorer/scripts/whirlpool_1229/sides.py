"""Which-side memory in the widened channel.
usage: sides.py make RE TAG | sides.py test RE X0 X1 NUDGE   (region in inlet heights behind the step)"""
import sys, os
av=sys.argv[1:]; sys.argv=["x","none"]
exec(open(os.path.dirname(os.path.abspath(__file__))+"/arms.py").read())
Re=float(av[1]); fn='/tmp/wp_side_%g.npy'%Re
fl=chan(Re)
def prof(fl):
    _,u,v=macro(fl.f); return [round(float((u[1:h+1,XS+k*h].mean()-u[-h-1:-1,XS+k*h].mean())/UU),4) for k in (3,6,10,15)]
if av[0]=='make':
    fl.run(60*HU); erase_side(fl,-99,99,float(av[2])); 
    for k in range(3): fl.run(120*HU); print('make',Re,av[2],(k+1)*120,prof(fl),flush=True)
    if float(av[2])>0: np.save(fn,fl.f)
else:
    a,b,n=map(float,av[2:5]); fl.f=np.load(fn); p0=prof(fl); erase_side(fl,a,b,n); S=[prof(fl)]
    for k in range(4): fl.run(60*HU); S.append(prof(fl))
    print('test Re',Re,'erase %g..%gh nudge %g'%(a,b,n),'before',p0,'just after',S[0],'then every 60 h/U',S[1:],flush=True)
