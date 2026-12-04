import sys, json; sys.argv = ['x', 'catalogue', '0']
exec(open('gc_l3_on_refit_and_smoothing.py').read().split("if __name__")[0])
RK = json.load(open('gc_l3_refit_K_l3_0.json'))
print("King, L3 D=0 best fits: where is the net force outward?  (r in pc; mass fraction of the cluster in the outward zone)")
fr_all, in_data = [], 0
for S, x in zip(S28, RK):
    rt = S['rt_H'] * 10**x['lrt']; M = S['c']['M'] * 10**x['lf']; rc = S['c']['r_c']
    cap = {}
    def gf(gN, rho, r):
        out = make_l3D(0.0)(gN, rho, r); cap.update(r=r, rho=rho, out=out, gs=gN / Cfl(rho / RHO_C)); return out
    sigma_beta_king(M, rc, rt, gf, S['r'], x['beta'])
    r, rho, out = cap['r'], cap['rho'], cap['out']
    neg = out < 0
    if not neg.any():
        print(f"  {S['name']:9s} none"); continue
    m = 4 * math.pi * r**2 * rho; dm = np.concatenate([[0], (m[1:] + m[:-1]) / 2 * np.diff(r)])
    frac = dm[neg].sum() / dm.sum(); fr_all.append(frac)
    r_lo, r_hi = r[neg].min(), r[neg].max()
    knee = r[np.argmin(abs(rho / RHO_C - 1))]
    ov = r_lo < S['rmax']; in_data += ov
    print(f"  {S['name']:9s} outward r {r_lo:6.1f}-{r_hi:6.1f}  (r_t {rt:6.1f}, knee rho=rho_c at {knee:6.1f}, data to {S['rmax']:5.1f})"
          f"  mass frac {frac:.3f}  {'OVERLAPS DATA' if ov else ''}")
print(f"median mass fraction in outward zone {np.median(fr_all):.3f}; clusters whose outward zone starts inside the data: {in_data}")
