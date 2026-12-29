"""Old timing against new timing after an erasure; winding number of the map."""
import numpy as np, glob, os
T=1142; TU=200; r=np.load('/tmp/wp_ref.npy'); t=np.arange(len(r))
def fit(v,t,w):
    M=np.c_[np.cos(w*t),np.sin(w*t),np.ones(len(t))]; c=np.linalg.lstsq(M,v,rcond=None)[0]
    return (np.arctan2(-c[1],c[0])/(2*np.pi))%1, np.hypot(c[0],c[1])
ws=2*np.pi/np.linspace(1120,1165,451); res=[]
for w in ws:
    M=np.c_[np.cos(w*t),np.sin(w*t),np.ones(len(t))]; res.append(((r-M@np.linalg.lstsq(M,r,rcond=None)[0])**2).sum())
w=ws[int(np.argmin(res))]; print('period D/U',2*np.pi/w/TU)
wrap=lambda x:(x+.5)%1-.5
for A,B,n in [(5.,99.,.01),(3.,99.,.01),(-1.,3.,.01),(-99.,99.,.01),(-99.,99.,-.01)]:
    ks=[k for k in range(8) if os.path.exists(f'/tmp/wp_shed_{A}_{B}_{n}_{k}.npy')]
    if not ks: continue
    old,new,amp=[],[],[]
    for k in ks:
        v=np.load(f'/tmp/wp_shed_{A}_{B}_{n}_{k}.npy'); t0=k*T//8+1; tt=np.arange(len(v))+t0
        s=slice(-4*T,None); p,a=fit(v[s],tt[s],w); m=(t>=len(r)-4*T); p0,a0=fit(r[m],t[m],w)
        new.append(p); amp.append(a/a0); old.append(k/8)
    sh=wrap(np.array(new)-p0)                       # shift against the undisturbed run
    full=np.array(old)+sh                           # new timing as a function of old timing
    line=f'erase {A:g}..{B:g} nudge {n:g} k={ks} amp {np.round(amp,2)} shift {np.round(sh,3)}'
    if len(ks)==8:
        d=wrap(np.diff(np.append(full,full[0]))); line+=f' WINDING {d.sum():.2f} largest step {abs(d).max():.2f}'
    else: line+=f' new timing {np.round(full%1,3)}'
    print(line)
