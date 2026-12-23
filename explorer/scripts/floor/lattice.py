"""S8: does SPINE's resistance R(I)=1-(I/Imax)^n give a floor in the input dial?  S9: titration sink (algebra)."""
import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import root
def rhs(I, J, G, leak, n):
    R = 1-np.clip(I, 0, 1)**n; d = I[None]-I[:,None]               # d[i,j]=I_j-I_i
    F = G*np.maximum(d, 0)*R[:,None]                             # into i from higher neighbour j, resisted by receiver
    s = F.sum(1)-F.sum(0)-leak*I; s[0] += J*R[0]; return s
def chain(m):
    G = np.zeros((m, m))
    for i in range(m-1): G[i,i+1] = G[i+1,i] = 1
    return G
def branch():                                                      # 0 feeds A(1, strong) and B(2, weak)->3
    G = np.zeros((4, 4))
    for a,b,g in ((0,1,20),(0,2,.2),(2,3,1)): G[a,b] = G[b,a] = g
    return G
Js = np.concatenate([np.linspace(.002, .1, 25), np.logspace(-1, 3, 121)[1:]])
if __name__ == '__main__':
    for nm, G in (('chain of 6', chain(6)), ('two branches', branch())):
        for leak in (.05, .5):
            for n in (1, 2, 4):
                x = np.zeros(len(G)); X = []
                for J in Js:
                    x = solve_ivp(lambda t, y: rhs(y, J, G, leak, n), (0, 400/leak), x, method='LSODA', rtol=1e-10, atol=1e-13).y[:,-1]
                    s = root(rhs, x, args=(J, G, leak, n), tol=1e-13)
                    if s.success and np.abs(s.x-x).max() < 1e-4: x = s.x
                    assert np.abs(rhs(x, J, G, leak, n)).max() < 1e-7, (nm, n, J)
                    X.append(x.copy())
                X = np.vstack([np.zeros(len(G)), X]); sl = np.diff(X, axis=0)/np.diff(np.r_[0, Js])[:,None]
                k = sl.argmax(0)
                print('%-13s leak=%.2f n=%d  max/first slope per cell: %s   at J=%s  top fill %s' % (nm, leak, n, np.round(sl.max(0)/sl[0], 3), np.round(Js[k], 3), np.round(X[-1], 3)))
    print('S9 sink N=1: free amount, max slope/first slope')
    for Kd in (1, .1, .01):
        p = np.linspace(0, 3, 30001); b = p-1-Kd; f = (b+np.sqrt(b*b+4*Kd*p))/2; s = np.diff(f)/np.diff(p); print('  Kd=%.2f  first slope %.4f (algebra %.4f)' % (Kd, s[0], Kd/(1+Kd)))
