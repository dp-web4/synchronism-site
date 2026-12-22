#!/bin/bash
# usage: run_mw.sh static | follow ice | follow water   (6 jobs at a time, each about a minute or less)
O=/tmp/march1222; B=/tmp/mw_mc
if [ "$1" = static ]; then
 { for s in 1 2 3 4 5 6; do echo "ice 274 5 3 6 1500 60 60 $s $O/ice_$s.bin 1 0.978 0 0 0 0"; done
   for s in 1 2 3 4 5 6; do echo "water 274 5 3 6 1500 60 50 $s $O/water_$s.bin 1 1.0 0 0 0 0"; done; } | xargs -P6 -L1 $B 2>/dev/null
else
 python3 - $2 <<'P' | xargs -P6 -L1 $B 2>/dev/null
import numpy as np,sys
r=np.random.default_rng(1222)
for ph,rho in (("ice",0.978),("water",1.003)):
    for s in range(100,124):
        a=r.uniform(-.6,.6,3)
        if ph==sys.argv[1]: print(ph,274,5,3,6,400 if ph=="ice" else 800,20,120,s,f"/tmp/march1222/f{ph}_{s}.bin",0,rho,1,*(f"{q:.4f}" for q in a))
P
 
fi
