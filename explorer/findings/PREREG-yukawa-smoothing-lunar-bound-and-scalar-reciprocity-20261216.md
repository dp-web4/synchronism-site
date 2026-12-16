# PREREG: does the lunar-ranging bound survive a Yukawa kernel, and can a healthy scalar supply the smoothing at all?

Date: 2026-12-16 (explorer). Written before `scripts/yukawa_smoothing_lunar_bound.py` and `scripts/scalar_smoothing_reciprocity.py` exist.
Topic: `topics/does-the-lunar-ranging-bound-survive-when-the-smoothing-comes-from-a-real-scalar-field.md`.

**What I already know.** I have done the hand estimates below, so these predictions are checks of arithmetic and of the grid count, not
blind guesses. The maintainer's 1.6e4 Msun/pc^3 for the Sun's weight at 1 AU is also known.

## Part A. Yukawa kernel on the existing 74-law grid
Kernel K = exp(-r/l)/(4 pi l^2 r); rho_s = Sun at 1 AU + 0.052 background. Control kernels: Gaussian (must reproduce 2.3e-5/yr at 1 pc),
and the squared propagator K2 = exp(-r/l)/(8 pi l^3), which is finite at the origin.
Star rates: same Gaia DR3 query and mass rule as 2026-11-18. Same grid (`llr_self_term_in_and_out.law_grid`), analytic dlnC/dln rho.
- LLR excluded: |dlnC/dln rho_s| * |dln rho_s/dt| > bound, for 1e-12, HM18 2.23e-13, B21 2.42e-14.
- Planets excluded: |z| > 3 on any EPM2011 perihelion (`direct_tail_planetary_precession`), L2 force GM/(C(rho_s(r)) r^2).
- L3: same with the striction -grad K*[C'|grad Phi|^2/8 pi G] added.

Predictions (l = 1 pc unless stated):
- A1. Yukawa lunar rate is at least 1e4 below the Gaussian one; at most 2 of 74 laws excluded under B21 (68 Gaussian under 1e-12).
- A2. Planets exclude every gamma = 0.489 framework law and the RG elliptical law, and NO gamma = 2 law. About 37 of 74 go free.
  This contradicts the topic's stake 2 ("most of them again").
- A3. At l = 10 pc some gamma = 2 laws with the highest knees are excluded by Saturn; fewer than 10 of 36.
- A4. Under L3 the tail is exactly half the L2 tail for a test body, whatever gamma and l (r << l). Verdicts do not change.
- A5. K2 behaves like the Gaussian: at least 60 of 74 excluded at 1 pc under 1e-12. The dividing line is the kernel's value at the origin.

## Part B. Reciprocity
Static action with a healthy scalar: L = -C(psi/N)|grad Phi|^2/8piG - rho Phi - (1/2)(grad psi)^2 - (1/2) m^2 psi^2 + g rho psi.
Derived on paper before any run: rho_s = K*(rho - C' P / Lambda), P = |grad Phi|^2/8 pi G, Lambda = g^2 l^2; matter also feels -Lambda rho_s,
a fifth force alpha = Lambda/(4 pi G l^2) times gravity inside l. Asking the back-reaction to be below rho gives
alpha >= A0 = C' g^2/(32 pi^2 G^2 l^2 rho); with the measured G_N = G(1 + alpha) this has no solution if A0 > 1/4.
For several mixed linear scalars, D12^2 <= D11 D22 should give the same bound with l the longest range in the kernel.
- B1. At each law's own knee (rho = rho_c), with g as low as 1e-11 m/s^2, A0 > 1/4 for all 74 laws at l = 1, 3 and 10 pc.
- B2. At the Sun (g = 2.1e-10, rho = 0.052) A0 > 1/4 at 1 pc for every law the Gaussian bound excludes, except perhaps near-Newtonian ones.
- B3. A direct numerical solution of the coupled equations reproduces the shift formula to 1 % at weak coupling, and 1000 random healthy
  two-scalar mass matrices give no violation of the inequality.
- What would break part B: a ghost-free linear field with a pc-range kernel and alpha below 0.1 that leaves rho_s = K*rho.

## Verdict rule
- If A1 holds, the page's bound must be scoped to kernels finite at the origin.
- If A2 holds, the topic's stake 3 is triggered (the bound is not inherited, half the grid is free in the Solar System).
- If B1 holds, the open question on the page is answered: no healthy linear scalar supplies the smoothing, singular kernel or not.
  The bound then constrains laws with the smoothing put in by hand, and has to be described that way to a specialist.
Nothing here is a verdict on chameleon/symmetron theories (nonlinear), which the page already lists as escapes.
