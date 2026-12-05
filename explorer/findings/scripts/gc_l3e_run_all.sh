#!/bin/bash
# Explorer 2026-12-05: run every registered arm of gc_l3_wilson_and_galactic_field.py sequentially (one at a time on cbp).
cd /home/dp/ai-workspace/synchronism-site/explorer/findings/scripts || exit 1
P=gc_l3_wilson_and_galactic_field.py
python3 $P W_l3_0 6     > gc_l3e_C2a_output.txt 2>&1
python3 $P W_l3e0g_0 6  > gc_l3e_C2b_output.txt 2>&1
python3 $P K_newton     > gc_l3e_refit_K_newton_output.txt 2>&1
python3 $P K_l3_0       > gc_l3e_refit_K_l3_0_output.txt 2>&1
python3 $P W_newton     > gc_l3e_refit_W_newton_output.txt 2>&1
python3 $P W_l2         > gc_l3e_refit_W_l2_output.txt 2>&1
python3 $P W_l3_0       > gc_l3e_refit_W_l3_0_output.txt 2>&1
python3 $P W_l3e_0      > gc_l3e_refit_W_l3e_0_output.txt 2>&1
python3 $P K_l3e_0      > gc_l3e_refit_K_l3e_0_output.txt 2>&1
python3 $P W_l2b        > gc_l3e_refit_W_l2b_output.txt 2>&1
python3 $P W_l3eb_0     > gc_l3e_refit_W_l3eb_0_output.txt 2>&1
python3 $P W_l3e_1      > gc_l3e_refit_W_l3e_1_output.txt 2>&1
echo DONE > gc_l3e_run_all.done
