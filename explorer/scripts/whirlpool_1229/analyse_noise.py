"""How long the timing lasts under gusts: growth of the phase variance."""
import numpy as np, glob
from scipy.signal import hilbert, butter, filtfilt
TU=200; T0=5.7195*TU
def phase(r):
    b,a=butter(2,[.4*2/T0,1.8*2/T0],'band'); return np.unwrap(np.angle(hilbert(filtfilt(b,a,r))))
fs=sorted(glob.glob('/tmp/wp_noise_*.npy')); P=[]
for f in fs:
    p=phase(np.load(f))[15*TU:-15*TU:TU]; P.append(p)
P=np.array(P); n=P.shape[1]; t=np.arange(n); print('runs',len(P),'length D/U',n)
rate=np.mean([(p[-1]-p[0])/(n-1) for p in P]); print('mean period D/U %.3f (quiet 5.720)'%(2*np.pi/rate))
Q=P-rate*t; taus=[6,12,20,30,45,60]; V=[]
for a in taus:
    each=[np.mean((q[a:]-q[:-a])**2) for q in Q]; V.append(np.mean(each)); print('lag',a,'phase variance rad^2 %.4f +- %.4f'%(np.mean(each),np.std(each,ddof=1)/len(P)**.5))
s=np.polyfit(taus[2:],V[2:],1)[0]; print('growth rad^2 per D/U %.5f -> time to 1 rad rms: %.0f D/U = %.0f cycles'%(s,1/s,1/s/5.72))
bs=[]; rg=np.random.default_rng(0)
for _ in range(2000):
    k=rg.integers(0,len(P),len(P)); vv=[np.mean([np.mean((Q[i][a:]-Q[i][:-a])**2) for i in k]) for a in taus[2:]]; bs.append(np.polyfit(taus[2:],vv,1)[0])
print('growth 95% (runs resampled)',np.round(np.percentile(bs,[2.5,97.5]),5))
