#!/bin/bash
O=/tmp/march1222
{ for s in 1 2 3 4 5 6; do echo "1024 32 0.2 1000 100 $s $O/flock_$s.bin 0"; done
  for s in 1 2 3 4 5 6; do echo "4096 32 0.9 100 100 $s $O/crowd_$s.bin 0"; done
  for s in 21 22 23; do echo "1024 32 0.2 1000 50 $s $O/hflock_$s.bin 1"; done
  for s in 21 22 23; do echo "4096 32 0.9 100 100 $s $O/hcrowd_$s.bin 1"; done; } | xargs -P6 -L1 /tmp/vicsek
