"""Does the 2026-02-22 Coupling-Coherence data show a threshold (a floor, then a step)?  (2026-12-23)

Origin: a simulated-visitor researcher persona noted that the page's best fit, a Hill curve with k = 0.608, has no inflection.
SPINE.md and FUNDAMENTALS.md cite the same fit as "the data preferred the step".

PREDICTIONS, written before running (not blind: the mean curve and the published fits were already seen):
 P1  With a free baseline C0 and ceiling Cmax, Hill k has a run-level bootstrap 95% interval entirely below 1.2
     and containing or below 1 (no inflection resolved at k > 1).
 P2  The published "Hill beats tanh by dAIC 4" does not survive a free baseline and ceiling: |dAIC| changes by more than 4.
 P3  The first coupling step (p 0 -> 0.005) has the largest slope of the averaged curve.
 P4  More agents do not sharpen the curve into a threshold: fitted k (free baseline) stays below 1.5 at K = 3, 5, 10.
A threshold reading needs k > 1 (a flat floor before the rise).
Analytic: Hill with k <= 1 and tanh(g ln(1+x)) at every g > 0 are concave in linear x (steepest at x = 0).
"""
import json, sys
from collections import defaultdict
import numpy as np
from scipy.optimize import curve_fit
R = sys.argv[1]
hill = lambda p,k,ph: np.where(p>0, np.maximum(p,1e-12)**k/(np.maximum(p,1e-12)**k+ph**k), 0.)
tanh = lambda p,g,pc: np.tanh(g*np.log1p(p/pc))
Bh = lambda p,c0,cm,k,ph: c0+(cm-c0)*hill(p,k,ph)
Bt = lambda p,c0,cm,g,pc: c0+(cm-c0)*tanh(p,g,pc)
def curve(res):
    d=defaultdict(list)
    for r in res: d[r['coupling']].append(r['final']['C'])
    p=np.array(sorted(d)); return p,[np.array(d[x]) for x in p]
def fit(f,p,y,s,p0,lo,hi):
    q,_=curve_fit(f,p,y,p0=p0,bounds=(lo,hi),sigma=s,maxfev=40000); r=y-f(p,*q); return q,r
HB=([.3,.95,1,.05],[0,.5,.05,1e-4],[.9,1.5,8,5]); TB=([.3,.95,1,.05],[0,.5,.01,1e-4],[.9,1.5,30,5])
def aic(r,k): n=len(r); return n*np.log((r**2).sum()/n)+2*k
p,runs=curve(json.load(open(R+'/coupling_coherence_results.json'))['results'])
y=np.array([a.mean() for a in runs]); s=np.array([a.std() for a in runs])
print('identity (published form, weighted by std, unweighted RSS):')
qh,rh=fit(hill,p,y,s,[1,.02],[.01,1e-4],[10,1]); qt,rt=fit(tanh,p,y,s,[2,.02],[.01,1e-4],[20,1])
print('  Hill k=%.3f ph=%.4f  tanh g=%.3f pc=%.5f  dAIC(tanh-Hill)=%+.2f'%(*qh,*qt,aic(rt,2)-aic(rh,2)))
print('  at p=0: data %.3f, both models 0; share of Hill RSS from that one point %.2f, tanh %.2f'%(y[0],rh[0]**2/(rh**2).sum(),rt[0]**2/(rt**2).sum()))
se=s/np.sqrt([len(a) for a in runs])
bh,r1=fit(Bh,p,y,se,*HB); bt,r2=fit(Bt,p,y,se,*TB)
print('free baseline+ceiling: Hill C0=%.3f Cmax=%.3f k=%.3f ph=%.4f chi2=%.1f | tanh C0=%.3f Cmax=%.3f g=%.3f pc=%.4f chi2=%.1f (dof %d)'%(*bh,((r1/se)**2).sum(),*bt,((r2/se)**2).sum(),len(p)-4))
print('  RMS %.4f vs %.4f; dAIC(tanh-Hill), unweighted RSS as published: %+.2f'%(np.sqrt((r1**2).mean()),np.sqrt((r2**2).mean()),aic(r2,4)-aic(r1,4)))
rng=np.random.default_rng(20261223); ks=[];ds=[]
for _ in range(1000):
    yy=np.array([rng.choice(a,len(a)).mean() for a in runs])
    try:
        q,a=fit(Bh,p,yy,se,*HB); t,b=fit(Bt,p,yy,se,*TB); ks.append(q[2]); ds.append(((b/se)**2).sum()-((a/se)**2).sum())
    except Exception: pass
print('  bootstrap (runs within level) k 95%%: %.3f to %.3f; P(k>1)=%.3f; chi2(tanh)-chi2(Hill) 95%%: %.1f to %.1f; n=%d'%(*np.percentile(ks,[2.5,97.5]),np.mean(np.array(ks)>1),*np.percentile(ds,[2.5,97.5]),len(ks)))
sl=np.diff(y)/np.diff(p); print('slopes of first 6 steps:',np.round(sl[:6],1),'max at step',int(np.argmax(sl)))
print('rise: C reaches half of its total range at p = %.3f'%np.interp(y[0]+.5*(y[-1]-y[0]),y[:21],p[:21]))
print('variations (free-baseline Hill):')
for v in json.load(open(R+'/coupling_coherence_variations.json'))['variations']:
    pv,rv=curve(v['results']); yv=np.array([a.mean() for a in rv]); sv=np.maximum(np.array([a.std() for a in rv])/np.sqrt([len(a) for a in rv]),1e-4)
    try:
        q,_=fit(Bh,pv,yv,sv,*HB); kk=[]
        for _ in range(200):
            try: kk.append(fit(Bh,pv,np.array([rng.choice(a,len(a)).mean() for a in rv]),sv,*HB)[0][2])
            except Exception: pass
        print('  %-22s K=%2d levels=%d C(0)=%.2f k=%.2f [%.2f, %.2f] ph=%.3f'%(v['label'],v['params']['n_agents'],len(pv),yv[0],q[2],*np.percentile(kk,[2.5,97.5]),q[3]))
    except Exception as e: print('  ',v['label'],'fit failed',e)
