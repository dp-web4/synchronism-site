import sys, json; sys.argv = ['x', 'catalogue', '0']
exec(open('gc_l3_on_refit_and_smoothing.py').read().split("if __name__")[0])
R0 = json.load(open('gc_l3_refit_l3_0.json')); RN = json.load(open('gc_l3_refit_newton.json'))
def edge(S, rt, lf):
    mod = ModHubble(S['c']['M'] * 10**lf, S['c']['r_c'], rt)
    return mod.rho0 * (1 + (rt / mod.rc)**2)**-1.5 / RHO_C
print("name       rho(r_t)/rho_c at: catalogue r_t | Harris r_t | Newton best | L3 D=0 best   (r_t pc: cat / H / N / L3)")
above = {'cat': 0, 'H': 0, 'N': 0, 'L3': 0}
for S, a, b in zip(S28, RN, R0):
    rtN = S['rt_H'] * 10**a['lrt']; rt3 = S['rt_H'] * 10**b['lrt']
    e = (edge(S, S['c']['r_t'], 0), edge(S, max(S['rt_H'], 1.05*S['rmax']), 0), edge(S, rtN, a['lf']), edge(S, rt3, b['lf']))
    for k, v in zip(above, e): above[k] += v > 0.3
    print(f"{S['name']:9s} {e[0]:8.3f} {e[1]:8.3f} {e[2]:8.3f} {e[3]:8.3f}     {S['c']['r_t']:6.1f} {S['rt_H']:6.1f} {rtN:6.1f} {rt3:6.1f}")
print("count with edge density > 0.3 rho_c (C'(rho) jump region):", above)
# edge structure: NGC 104 at Harris-like r_t, beta 0
S = S28[0]; rt = S['rt_H'] * 10**R0[0]['lrt']; mod = ModHubble(S['c']['M'], S['c']['r_c'], rt)
r = np.geomspace(max(1e-3, rt*1e-5), rt*(1-1e-9), 700); x = r/mod.rc
rho = mod.rho0*(1+x**2)**-1.5
Menc = 4*math.pi*mod.rho0*mod.rc**3*(np.arcsinh(x)-x/np.sqrt(1+x**2)); gN = G*Menc/r**2
print(f"\nNGC 104 at L3-best r_t {rt:.1f}: rho(r_t)/rho_c {rho[-1]/RHO_C:.2f}")
for D in (0.0, 0.3, 1.0, 3.0):
    out = make_l3D(D)(gN, rho, r); g0 = make_l3D(D, striction=0.0)(gN, rho, r); q = out/g0
    sel_ = [0.5, 0.8, 0.9, 0.95, 0.98, 0.995]
    print(f"  D {D:3.1f}: g/gs at r/r_t " + " ".join(f"{s}:{q[np.argmin(abs(r/rt-s))]:+.2f}" for s in sel_))
