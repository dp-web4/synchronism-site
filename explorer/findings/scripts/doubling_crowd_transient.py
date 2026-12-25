"""How many steps is the past of a doubling angle recoverable?  Best harmonic: the d-step-doubled past against the present.
Exact Gaussian noise: |<e^{i(theta_d - 2^d theta_0)}>| = exp(-s^2/2 * sum_{j<d} 4^j).  One part: s = 0.05; mean of 200 parts: s = 0.05/sqrt(200)."""
import numpy as np
for name, s in (("one part", .05), ("crowd of 200", .05 / np.sqrt(200))):
    c = [np.exp(-s**2 / 2 * (4**d - 1) / 3) for d in range(16)]
    print(name, "steps until below 1/e:", next(d for d, x in enumerate(c) if x < np.exp(-1)))
