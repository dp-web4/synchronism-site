import sys, numpy as np
sys.path.insert(0, "/home/dp/ai-workspace/synchronism-site/explorer/scripts")
sys.argv = ["x", "/tmp/wb1218/dl/cat.csv", "pm005", "400000"]
src = open("/home/dp/ai-workspace/synchronism-site/explorer/scripts/wb_tail_repro_1218_model.py").read().split('print(f"parent=')[0]
exec(compile(src, "model", "exec"))
# PSS25 population: d ∝ d^2 within 300 pc, noise-free, no mass error
dM[:] = 300 * rng.random(len(dM)) ** (1/3)
sx[:] = 0; sy[:] = 0
rows = np.where(base)[0]
def wmed(x,ww,qq=0.5): o=np.argsort(x); c=np.cumsum(ww[o]); return x[o][np.searchsorted(c,c[-1]*qq)]
for ker in ["pss","pss_ruweonly"]:
    rp,v,Me,w = simulate(rows,"trip",kernel=ker,mass_err=0.0)
    rp0,v0,Me0,w0 = simulate(rows,"trip",kernel="none",mass_err=0.0)  # no cuts at all
    for (a,b,ref) in [(1.25,1.77,(20.0,0.87,1.98)),(1.77,2.5,(24.6,0.93,2.24)),(2.5,3.5,(29.0,1.00,2.51))]:
        inb=(rp>=a)&(rp<b); ww=w*inb
        inb0=(rp0>=a)&(rp0<b)
        print(f"{ker:13s} {a}-{b}: >1.5 {100*np.sum(ww*(v>1.5))/ww.sum():5.1f}% (PSS {ref[0]})  median {wmed(v[ww>0],ww[ww>0]):.2f} (PSS {ref[1]})  p90 {wmed(v[ww>0],ww[ww>0],0.9):.2f} (PSS {ref[2]})   survival {ww.sum()/np.sum(w0*inb0):.3f}")
