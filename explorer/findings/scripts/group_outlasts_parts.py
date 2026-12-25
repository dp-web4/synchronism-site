"""Does a group remember longer than its parts can?  Checks M1-M5 of
PREREG-does-the-group-outlast-its-parts-20261225.md.  Exact matrices except the doubling crowd."""
import itertools
import numpy as np
from math import comb

rng = np.random.default_rng(20261225)


def relax(P):
    """Second-largest eigenvalue modulus of a discrete-time transition matrix."""
    w = np.sort(np.abs(np.linalg.eigvals(P)))[::-1]
    return w[1]


def shared_info(p, N, q):
    """Mutual information (nats) between part 0 and part N-1 for joint p over q^N states."""
    J = p.reshape((q,) * N).sum(axis=tuple(range(1, N - 1)))
    a, b = J.sum(1, keepdims=True), J.sum(0, keepdims=True)
    m = J > 1e-300
    return float((J[m] * np.log(J[m] / (a @ b)[m])).sum())


print("== M1 independent parts, random (irreversible) 3-state chains, N=4")
worst = 0
for _ in range(100):
    Ps = [rng.dirichlet(np.ones(3) * 0.5, size=3) for _ in range(4)]
    P = Ps[0]
    for Q in Ps[1:]:
        P = np.kron(P, Q)
    worst = max(worst, abs(relax(P) - max(relax(Q) for Q in Ps)))
print(f"   100 draws: max |lambda_group - lambda_slowest part| = {worst:.1e}")
L = 24
W = np.zeros((L, L))
for i in range(L):
    W[i, (i + 1) % L] = W[i, (i - 1) % L] = 0.25
    W[i, i] = 0.5
print(f"   two independent walkers on a ring of {L}: part {relax(W):.9f}, pair {relax(np.kron(W, W)):.9f}")

print("== M2 heat-bath spins, N=6, random couplings of both signs and random fields")
N = 6
S = np.array(list(itertools.product([-1, 1], repeat=N)))
idx = {tuple(s): k for k, s in enumerate(S)}


def glauber(J, h):
    E = -0.5 * np.einsum('ki,ij,kj->k', S, J, S) - S @ h
    p = np.exp(-E + E.min())
    p /= p.sum()
    G = np.zeros((2**N, 2**N))
    for k, s in enumerate(S):
        f = S[k] @ J + h
        for i in range(N):
            t = s.copy()
            t[i] = -s[i]
            r = 0.5 * (1 - s[i] * np.tanh(f[i]))
            G[k, idx[tuple(t)]] += r
            G[k, k] -= r
    return G, p


def group_time(G):
    w = np.sort(np.linalg.eigvals(G).real)[::-1]
    return -1 / w[1]


Es, bounds, dep = [], [], []
for _ in range(200):
    sc = 10 ** rng.uniform(-1.5, 0.3)
    J = np.triu(rng.normal(size=(N, N)) * sc, 1)
    J = J + J.T
    h = rng.normal(size=N) * rng.choice([0, 0.5])
    G, p = glauber(J, h)
    f = S @ J + h
    bound = max((1 - (p @ S[:, i])**2) / (p @ (1 - np.tanh(f[:, i])**2)) for i in range(N))
    Es.append(group_time(G))
    bounds.append(bound)
Es, bounds = np.array(Es), np.array(bounds)
print(f"   200 coupled draws: min E - 1 = {Es.min()-1:.2e}, median E = {np.median(Es):.2f}, max = {Es.max():.3g}")
print(f"   one-part lower bound on E respected in {int((Es >= bounds - 1e-8).sum())}/200; min bound - 1 = {bounds.min()-1:.2e}")
G, p = glauber(np.zeros((N, N)), rng.normal(size=N))
print(f"   uncoupled: E = {group_time(G):.12f}")

print("== M3 same snapshots, opposite memory (N=4, q=3)")
N3, q = 4, 3
st = np.array(list(itertools.product(range(q), repeat=N3)))
K = len(st)
agree = [k for k, s in enumerate(st) if len(set(s)) == 1]
pi = np.zeros(K)
pi[agree] = 1 / q
restless = np.zeros((K, K))   # one random part speaks a fresh random value, all copy it
restless[:, agree] = 1 / q
faithful = np.zeros((K, K))   # everyone copies one randomly chosen part's present value
for k, s in enumerate(st):
    for j in range(N3):
        faithful[k, agree[s[j]]] += 1 / N3
for name, P in (("restless", restless), ("faithful", faithful)):
    print(f"   {name}: stationary residual {np.abs(pi@P-pi).max():.1e}, shared information {shared_info(pi, N3, q):.4f} nats"
          f" (ln 3 = {np.log(3):.4f}), group eigenvalue {relax(P):.6f}")

# A second restless crowd with a strong push: angles, theta' = 2 * mean direction + noise
Nc, T, runs = 200, 60, 4000
th = rng.uniform(0, 2 * np.pi, (runs, 1)) + 0.05 * rng.normal(size=(runs, Nc))
Z = []
for t in range(T):
    Z.append(np.exp(1j * th).mean(1))
    th = 2 * np.angle(Z[-1])[:, None] + 0.05 * rng.normal(size=(runs, Nc))
Z = np.array(Z)
R = np.abs(Z).mean()
corr = [abs((Z[20 + d] * Z[20].conj()).mean()) for d in range(4)]
# push: hold half the crowd delta away from where it is, see the free half one step later
ph = rng.uniform(0, 2 * np.pi, (runs, 1))
base = ph + 0.05 * rng.normal(size=(runs, Nc))
d = 0.2
pushed = base.copy()
pushed[:, :Nc // 2] += d
n = 0.05 * rng.normal(size=(runs, Nc))
out = [2 * np.angle(np.exp(1j * x).mean(1))[:, None] + n for x in (base, pushed)]
shift = np.angle(np.exp(1j * (out[1] - out[0]))[:, Nc // 2:].mean(1)).mean() / d
print(f"   doubling crowd: in step R = {R:.4f}; free half moves {shift:.2f} per unit push of the held half;"
      f" memory at lag 0..3 = {[round(c, 3) for c in corr]} (noise floor {1/np.sqrt(runs):.3f})")

print("== M4 one-way relay against loop: x_i' = a x_i + b x_(i-1) + noise")
a, b, n = 0.5, 0.45, 12
A = a * np.eye(n) + b * np.eye(n, k=-1)
loop = A.copy()
loop[0, -1] = b
ta = -1 / np.log(a)
for name, M in (("relay", A), ("loop", loop)):
    lam = np.abs(np.linalg.eigvals(M)).max()
    x = np.zeros(n)
    x[0] = 1
    tot = []
    for t in range(200):
        tot.append(np.abs(x).sum())
        x = M @ x
    tot = np.array(tot)
    hold = int(np.argmax(tot < np.exp(-1)))
    print(f"   {name}: relaxation E = {(-1/np.log(lam))/ta if lam>a+1e-3 else 1.0:.2f}; steps until 1/e of the message is left: {hold} (part alone: {ta:.1f})")

print("== M5 turnover: one random member replaced per event; memory in member lifetimes (N events)")


def turnover(N, eps, rule):
    P = np.zeros((N + 1, N + 1))
    for k in range(N + 1):
        for old, po in ((1, k / N), (0, 1 - k / N)):
            if po == 0:
                continue
            k1, m = k - old, N - 1
            c = k1 / m if rule == 'one' else (1.0 if 2 * k1 > m else 0.0 if 2 * k1 < m else 0.5)
            u = (1 - eps) * c + eps / 2
            P[k, k1 + 1] += po * u
            P[k, k1] += po * (1 - u)
    w = np.sort(np.linalg.eigvals(P).real)[::-1]
    return -1 / np.log(w[1]) / N


for rule in ('one', 'majority'):
    for eps in (0.1, 0.3):
        print(f"   copy {rule:8s} eps={eps}: " + "  ".join(f"N={N}: {turnover(N, eps, rule):.4g}" for N in (4, 8, 16, 32)))
