'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import EquationDisplay from '@/components/EquationDisplay';
import ValidationBadge from '@/components/ValidationBadge';
import { NCORR_FORMULA_BADGE_LABEL } from '@/lib/ledger';
import { typeset } from '@/lib/typeset';

const steps = [
  {
    title: 'Step 1: Start with density',
    equation: 'ρ — the local mass/energy density',
    explanation: 'Everything begins with density. In a galaxy, ρ is the baryon density profile. In the chemistry fits nothing density-like goes in: each property used its own proxy for the ratio, T/θ_D for phonon properties and 13.6 eV / ionization energy for optical ones (see the Chemistry Correlation Explorer). The same equation, with a different input in each field. (Definition note: the ontology pages define ρ more broadly as "presence within a relevancy boundary" — but every density-keyed test uses exactly this physical density, and no broader form has ever been operationalized. Not every executed test is density-keyed: the galaxy RAR fits, the γ = 2 pin, TEST-09/10 and the Cassini squeeze key C on acceleration instead (see Coherence Function, "which C"). This walkthrough uses the density definition.)',
    key: 'Density is the input the framework states. In galaxies that is the refuted version: fed density, the equation loses to the same equation fed acceleration by ΔBIC +2843 (lunar laser ranging excludes it a second time only if the density is smoothed by a kernel put in by hand); the form that fits rotation curves takes acceleration, MOND\'s own variable (Glossary: Which C? Which γ?). This tour follows the equation as stated.',
  },
  {
    title: 'Step 2: Normalize by the reference density (ρ_crit)',
    equation: 'ρ / ρ_crit — dimensionless ratio',
    explanation: 'ρ_crit is a reference density — a saturation knee, not a phase-transition critical point. At γ=2: C(ρ_crit) = tanh(2·ln 2) = 0.88, not 0.5 — but at γ ≈ 0.49 (the galaxy fit of the acceleration-keyed version) it is only 0.33, so whether ρ_crit sits above or below the halfway point depends on γ. The midpoint C=0.5 sits at ρ ≈ 0.32×ρ_crit at γ = 2 and at 2.07×ρ_crit at γ = 0.49. For galaxies, the archive\'s density-keyed proposal sets ρ_crit = 0.028·V_flat^0.5 M☉/pc³ (V_flat in km/s; the 0.029·V_flat² some pages used is the units-hybrid form, a units slip no archive fit uses; the Galaxy Curve Plotter keeps it selectable for comparison; see MRH and Where the Parameters Come From); that branch is excluded on SPARC, and the surviving galaxy fits key on acceleration instead (Step 7). The ratio ρ/ρ_crit tells you where you are relative to the saturation region.',
    key: 'ρ_crit is a saturation knee, not a critical density — calling it "transition density" is misleading. Where it sits on the curve is γ-dependent and must always be quoted with its γ: C(ρ_crit) = 0.88 at γ = 2, but 0.33 at the SPARC-fitted γ ≈ 0.49 (acceleration-keyed fit) — near saturation in one case, well below the halfway point in the other.',
  },
  {
    title: 'Step 3: Take the natural logarithm',
    equation: 'ln(ρ/ρ_crit + 1) — natural log scaling',
    explanation: 'Plain version first (the same treatment tanh gets in Step 5): ln is a compression ruler — it measures a number by how many times you would multiply e (≈2.7) to reach it, so it grows achingly slowly: ln(10) ≈ 2.3, ln(1,000) ≈ 6.9, ln(a billion) ≈ 20.7. Every later formula that contains ln is doing exactly this: converting "how big is the density?" into "how many multiplicative steps big is it?" — read it that way and the rest of the walkthrough follows. Now the fine print: the ln looks like it does the heavy lifting — "compressing" a huge density range into something tanh can handle. But an exact algebraic identity makes that motivation empty. Set x = ρ/ρ_crit. Then tanh(γ·ln(1+x)) ≡ [(1+x)^2γ − 1] / [(1+x)^2γ + 1] — exactly, from tanh(u) = (e^2u−1)/(e^2u+1). The whole equation is an ordinary rational (Hill-type) saturation function of (1+x)^2γ; the tanh∘ln decomposition is one way of writing it, with no transcendental content of its own. Any saturating rational function "spans 80 orders of magnitude" for free, so compression was never the reason to use it. What the ln does do is set the tail: 1−C falls as a power law, 2x^(−2γ), which is what makes γ = ½ equal MOND\'s simple function; tanh(γx) would have an exponential tail. The +1 keeps the argument ≥ 1 so ln ≥ 0 and C ≥ 0 at any density. (Identity verified numerically to machine precision across γ ∈ {6×10⁻⁴, 0.49, 2} and x from 10⁻⁶ to 10⁴⁰; stated here 2026-07-10; derived independently by two successive internal review passes, 2026-07-09 and 2026-07-10 — the audit machinery caught it, and the identity took a day to reach this page. No external derivation is on record.)',
    key: 'C(ρ) is algebraically an exact Hill-type saturation function — the tanh∘ln form is a parametrization, not a mechanism. The earlier "ln compression is why one equation spans 80 orders of magnitude" framing was vacuous and is retired.',
  },
  {
    title: 'Step 4: Multiply by γ',
    equation: 'γ × ln(ρ/ρ_crit + 1) — scaled by γ, the switch-width setting',
    explanation: 'γ sets how gradual the rise is. Today it is fitted to data. The original rule for it, γ = 2/√N_corr, failed. That rule gives single uncorrelated particles (N_corr = 1) γ = 2, an early rise, and highly correlated systems (large N_corr, γ → 0) a curve so FLAT that C stays low at every physical density. This is the inversion the site warns about: the most collective systems (BCS superconductors, BECs) get the flattest curves and land at C ≈ 0, not high C. See the Audited-Negative honesty note below — the formula has a sign problem and a self-contradictory CLT motivation.',
    key: 'γ is the only "knob" — Audited-Negative. Sign inverted vs. mean-field physics. The γ Calculator shows the BCS reductio directly.',
  },
  {
    title: 'Step 5: Apply tanh',
    equation: 'C(ρ) = tanh(γ · ln(ρ/ρ_crit + 1))',
    explanation: 'tanh (hyperbolic tangent) is a saturation function: over all real inputs it ranges (−1, +1), but since the argument γ·ln(ρ/ρ_crit + 1) is always ≥ 0, C stays in [0, 1) — like a dimmer switch with a soft floor and soft ceiling. Feed it a small number → outputs near 0. Feed it a large number → outputs near 1. No abrupt jump — just a smooth S-curve. Any sigmoid (logistic, erf, Hill) would serve similarly — and in fact the composite tanh∘ln is not merely similar to a Hill function, it IS one exactly (Step 3\'s identity), so tanh is a parametrization choice, not a derived result. The +1 inside the log is a regulator chosen for finiteness at ρ = 0; it is load-bearing — it asymmetrizes the sigmoid, moves the knee off 0.5, and fixes the low-density power at exactly 1 (C ≈ γx as ρ → 0). How far off 0.5 depends on γ: C(ρ_crit) = tanh(γ·ln 2), which is 0.88 at γ = 2 and 0.33 at the SPARC-fitted γ ≈ 0.49. The γ = 2 value is the one this page used to quote bare; it inherits the γ = 2 pin, which the RAR disfavours at about 2σ (ΔBIC +2.7 by galaxy with each law\'s own Υ; +184 only with Υ frozen and if the 2,807 points were independent; γ = 2 is the registered value, and the RAR test that disfavours it was run on the acceleration-keyed law, not this density-keyed card), so it is not the default reading.',
    key: 'tanh is the saturation wrapper: it ensures C never leaves [0,1] no matter how large or small the input gets.',
  },
  {
    title: 'Step 6: Interpret the output',
    equation: 'C = 0 (sparse) → C → 1 (densely packed, approached but never reached)',
    explanation: 'C is a crowding score. C = 0: sparse. C → 1: densely packed, approached at high density but never reached. The proposal read these ends as no collective order and full coherence; crowding is not the same thing as acting together, which is why the site calls C a crowding score. The same output tells you different things in different domains. Note on consciousness: C ≈ 0.50 was the proposed consciousness threshold — it is untestable as stated: no calibration maps any measurement to C, and the one cited test, in a companion AI-agent project, measured a different variable: a hand-coded salience score of AI agents, not neural coherence. A prior "C ≈ 0.64 also rejected" claim had no source and was removed 2026-07-08.',
    key: 'One function, universal interpretation, domain-specific consequences — but the consciousness threshold is untestable as stated.',
  },
  {
    title: 'Step 7: Couple C to gravity',
    equation: 'g_obs = g_bar / C   (equivalently G_eff = G / C)',
    explanation: 'Steps 1–6 produce a number between 0 and 1. On its own that number does nothing; it acts on dynamics only through how it enters gravity. The framework divides by it: observed acceleration = Newtonian acceleration from the visible matter, divided by C. So C < 1 means stronger-than-Newtonian gravity, and the boost is 1/C. Three written forms use this: (a) the algebraic one above, used by the galaxy fits; (b) a field equation, ∇·[C∇Φ] = 4πGρ, which is Refracted Gravity (Matsakos & Diaferio 2016) under another name; (c) cosmology, H² = 8πGρ_m / (3C), a Cardassian-class modified Friedmann equation (Freese & Lewis 2002). Which C enters matters: the galaxy fits key C on acceleration (C as a function of g_obs/a₀′, where a₀′ is the framework\'s own fitted knee acceleration; at γ = ½ it is half of MOND\'s a₀), not on density. The floored acceleration-keyed version caps the boost at 1/Ω_m ≈ 3.17, which is what TEST-09 and TEST-10 refuted.',
    key: 'C becomes physics only through g = g_bar/C (or G → G/C). That coupling, not the tanh, is where every galaxy and cosmology test bites.',
  },
  {
    title: 'Step 8: What the equation is at γ = ½',
    equation: 'γ = ½:  C = x / (x + 2),   1/C = 1 + 2/x',
    explanation: 'At γ = ½ the Step 3 identity collapses: (1+x)^(2γ) = 1+x, so C = x/(x+2) exactly, for every x. Now put it into Step 7. Keyed on acceleration (x = g_obs/a₀′): g_bar = g_obs · C is MOND\'s "simple" interpolating function (Famaey & Binney 2005) with a₀ = 2a₀′. Keyed on the mean cosmic density (x = ρ_m/ρ_crit): ρ_m/C = ρ_m + 2ρ_crit, which is matter plus a constant, i.e. ΛCDM with ρ_Λ = 2ρ_crit. SPARC rotation curves fit γ ≈ 0.49 and DESI+CMB+SN fit γ ≈ 0.487. Both land on the one value where the function is two standard models at once, so the "agreement" between sectors cannot fail and is not evidence for the framework. The two sectors also key on different variables, so their knees (a₀′ and ρ_crit) are separate fitted numbers. The framework fixes no relation between them, which means it cannot turn the a₀ ≈ cH₀ coincidence into a derived link between a₀ and Λ.',
    key: 'At γ = ½ the one equation is MOND\'s simple μ in galaxies and Λ in cosmology. This is the most important structural fact about it: where it fits, it is known physics in different notation.',
  },
];

export default function EquationWalkthrough() {
  const [step, setStep] = useState(0);
  const current = steps[step];
  // Bring the new step's card to the top after a user-triggered change (never on first load).
  // Without this, tapping Next on a phone left the new heading ~600 px above the screen
  // (phone visitor 2026-12-10).
  const cardRef = useRef<HTMLDivElement>(null);
  const scrollPending = useRef(false);
  const goTo = (n: number) => {
    scrollPending.current = true;
    setStep(n);
  };
  useEffect(() => {
    if (!scrollPending.current) return;
    scrollPending.current = false;
    const el = cardRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }, [step]);

  return (
    <>
      <Breadcrumbs currentPath="/equation-walkthrough" />
      <h1>Equation Anatomy</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          A term-by-term tour of C(&#x03C1;) &mdash; what each piece means and why it was chosen.
          Note: tanh and &#x03B3;&nbsp;=&nbsp;2/&#x221A;N<sub>corr</sub> are motivated choices, not derived results
          (there is no derivation to walk through &mdash; only choices to examine). See the caveat blocks in each step.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', padding: '0.5rem 0.75rem', background: 'rgba(139,92,246,0.07)', borderRadius: '0.375rem', borderLeft: '2px solid rgba(139,92,246,0.4)' }}>
          <strong>Read this before Step 1:</strong> one of the terms you are about to tour is
          known-broken. The &#x03B3; = 2/&#x221A;N<sub>corr</sub> rule is <em>sign-inverted</em> against
          real finite-size scaling &mdash; more correlated systems should sharpen transitions, but this
          formula flattens them (it files BCS superconductors, among nature&apos;s sharpest transitions,
          at the flattest end). The step for &#x03B3; repeats this in its honesty note; it is stated here
          first so you don&apos;t absorb the formula as-is and get the correction only at the end.
        </p>

        {/* Variable glossary — teach before walking */}
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-violet)' }}>
          <details>
          <summary style={{ cursor: 'pointer', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            All the symbols in one table (the steps below introduce them one at a time)
          </summary>
          <table style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', borderCollapse: 'collapse', width: '100%' }}>
            <tbody>
              <tr><td style={{ padding: '0.2rem 0.5rem 0.2rem 0', fontFamily: 'monospace', color: 'var(--color-accent-violet)', whiteSpace: 'nowrap' }}>C(&#x03C1;)</td><td>The output: a crowding score from 0 (sparse) to 1 (dense). It was <em>proposed</em> as a measure of parts acting together, and it does not measure that. <span style={{ color: 'rgba(239,68,68,0.8)', fontSize: '0.8em' }}>⚠ Nor is it quantum phase coherence: BEC/BCS condensates get a low C.</span></td></tr>
              <tr><td style={{ padding: '0.2rem 0.5rem 0.2rem 0', fontFamily: 'monospace', color: 'var(--color-accent-violet)', whiteSpace: 'nowrap' }}>&#x03C1;</td><td>The local mass/energy density, the same definition Step 1 and every <em>density-keyed</em> test use (the galaxy RAR fits and the Cassini squeeze key C on acceleration instead). The universal input. (The ontology pages read &#x03C1; more broadly, as &ldquo;presence&rdquo; within a relevancy boundary; that broader reading has never been operationalized.)</td></tr>
              <tr><td style={{ padding: '0.2rem 0.5rem 0.2rem 0', fontFamily: 'monospace', color: 'var(--color-accent-violet)', whiteSpace: 'nowrap' }}>&#x03C1;<sub>crit</sub></td><td>Reference density &mdash; a saturation knee, not a critical point (the &ldquo;crit&rdquo; in the name is historical). <strong>Important:</strong> not the midpoint of C, and <em>where</em> it sits is set by &#x03B3; &mdash; C(&#x03C1;<sub>crit</sub>) = tanh(&#x03B3;&middot;ln&nbsp;2). At &#x03B3;&nbsp;=&nbsp;2 that is 0.88 (near saturation); at the SPARC-fitted &#x03B3;&nbsp;&#x2248;&nbsp;0.49 (acceleration-keyed fit) it is 0.33 (below the half-way point). Always quote the &#x03B3;: a bare &ldquo;0.88&rdquo; silently assumes the &#x03B3; = 2 pin, which the RAR disfavours at about 2&sigma; (&#x0394;BIC +2.7 by galaxy with each law&apos;s own Υ; +184 only with Υ frozen and the points treated as independent; an acceleration-keyed fit).</td></tr>
              <tr><td style={{ padding: '0.2rem 0.5rem 0.2rem 0', fontFamily: 'monospace', color: 'var(--color-accent-violet)', whiteSpace: 'nowrap' }}>&#x03B3;</td><td>Sets the width of the switch, with a floor. Small &#x03B3; widens it (the 10&ndash;90% width is 13 dex at &#x03B3; = 0.046, 1.93 at 0.49, 1.50 at 1), but no &#x03B3; narrows it below 1.17 dex (the &#x03B3; &rarr; &infin; limit; 1 dex = a factor of 10), so there is no sharp switch, and above &#x03B3; &asymp; 1 raising it mostly moves the knee. It also sets the low-density slope (C &asymp; &#x03B3;x). The original proposal was &#x03B3; = 2/&#x221A;N<sub>corr</sub>, with N<sub>corr</sub> = number of particles moving together, so one particle would give &#x03B3;=2 (the earliest rise) and a million &#x03B3;=2&times;10&#x207B;&#x00B3; (a late, very flat one). That proposal failed: its sign is inverted against real collective physics (audited-negative; see the red box below). Where &#x03B3; is used today it is fitted, not computed from N<sub>corr</sub>.</td></tr>
              <tr><td style={{ padding: '0.2rem 0.5rem 0.2rem 0', fontFamily: 'monospace', color: 'var(--color-accent-violet)', whiteSpace: 'nowrap' }}>ln</td><td>Natural logarithm — grows slowly. Doubling x doesn&apos;t double ln(x). A number 1,000&times; bigger comes out only ~7 units bigger (ln(1000)&nbsp;&#x2248;&nbsp;6.9). Note: the ln is not an independent feature — tanh(&#x03B3;&middot;ln(1+x)) is <em>exactly</em> [(1+x)<sup>2&#x03B3;</sup>&minus;1]/[(1+x)<sup>2&#x03B3;</sup>+1], a rational function of (1+x)<sup>2&#x03B3;</sup>, Hill-type (rational in x itself only when 2&#x03B3; is an integer; see Step 3). But it is not cosmetic: it turns the tail into a power law, 1&minus;C &asymp; 2x<sup>&minus;2&#x03B3;</sup>, and that is what makes &#x03B3;&nbsp;=&nbsp;&frac12; equal MOND&apos;s simple &mu;. Without it, tanh(&#x03B3;x) has an exponential tail and leaves the simple-&mu; family, with no power-law return. It would still have the right limits for a MOND &mu;. (Until 2026-11-07 this note said &ldquo;the ln is cosmetic&rdquo;; a graduate simulated-visitor persona corrected it.)</td></tr>
              <tr><td style={{ padding: '0.2rem 0.5rem 0.2rem 0', fontFamily: 'monospace', color: 'var(--color-accent-violet)', whiteSpace: 'nowrap' }}>tanh</td><td>Hyperbolic tangent — an S-shaped saturation function mapping any real number to (−1, +1); with this equation&apos;s argument (always ≥ 0) the output C stays in [0, 1). Like a dimmer switch: input near 0 → output near 0; input very large → output near 1.</td></tr>
            </tbody>
          </table>
          </details>
          
        </div>

        {/* Progress bar */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '1.5rem' }}>
          {steps.map((_, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                height: '4px',
                borderRadius: '2px',
                backgroundColor: i <= step ? 'var(--color-accent-violet)' : 'var(--color-dark-border)',
                cursor: 'pointer',
              }}
              onClick={() => goTo(i)}
            />
          ))}
        </div>

        <div ref={cardRef} className="card card-highlight" style={{ marginBottom: '1.5rem', minHeight: '250px', scrollMarginTop: '5rem' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            Step {step + 1} of {steps.length} (this tool&apos;s own tour &mdash; not a learning-path step)
          </p>
          <h2 style={{ marginBottom: '1rem' }}>{typeset(current.title)}</h2>

          <EquationDisplay size="lg">
            {typeset(current.equation)}
          </EquationDisplay>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '1rem' }}>
            {typeset(current.explanation)}
          </p>

          <p style={{ color: 'var(--color-accent-violet)', fontSize: '0.85rem', marginTop: '1rem', fontWeight: 500 }}>
            {typeset(current.key)}
          </p>

          {/* "Which C?" note at every step that quotes the SPARC γ ≈ 0.49 (visitor 2026-09-25). */}
          {/0\.49/.test(current.explanation + current.key) && (
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.75rem', borderLeft: '2px solid #f59e0b', paddingLeft: '0.6rem' }}>
              <strong style={{ color: '#f59e0b' }}>Which C?</strong> The SPARC-fitted &#x03B3; &#x2248; 0.49 came from the
              acceleration-keyed form (C keyed on g/a&#x2080;), not the density-keyed C(&#x03C1;) this tool teaches; on density
              the SPARC fit drives &#x03B3; toward 0.05. See{' '}
              <Link href="/glossary#which-c-which-gamma" style={{ color: 'var(--color-accent-blue)' }}>Which C? Which &#x03B3;?</Link>
            </p>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <button
            onClick={() => goTo(Math.max(0, step - 1))}
            disabled={step === 0}
            style={{
              background: step > 0 ? 'var(--color-dark-surface)' : 'transparent',
              color: step > 0 ? 'var(--color-text-secondary)' : 'var(--color-text-muted)',
              border: '1px solid var(--color-dark-border)',
              borderRadius: '4px',
              padding: '0.4rem 1rem',
              cursor: step > 0 ? 'pointer' : 'default',
              fontSize: '0.9rem',
            }}
          >
            &larr; Previous
          </button>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            {step + 1} / {steps.length}
          </span>
          <button
            onClick={() => goTo(Math.min(steps.length - 1, step + 1))}
            disabled={step === steps.length - 1}
            style={{
              background: step < steps.length - 1 ? 'var(--color-accent-violet)' : 'transparent',
              color: step < steps.length - 1 ? '#fff' : 'var(--color-text-muted)',
              border: '1px solid var(--color-accent-violet)',
              borderRadius: '4px',
              padding: '0.4rem 1rem',
              cursor: step < steps.length - 1 ? 'pointer' : 'default',
              fontSize: '0.9rem',
            }}
          >
            Next &rarr;
          </button>
        </div>

        {/* γ honesty note — parity with γ Calculator (Pass 2 + Pass 3, 2026-06-30) */}
        <div style={{
          background: 'rgba(239,68,68,0.07)',
          border: '1px solid rgba(239,68,68,0.35)',
          borderRadius: '0.5rem',
          padding: '0.875rem 1rem',
          marginBottom: '1.5rem',
          fontSize: '0.85rem',
          color: 'var(--color-text-secondary)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
            <strong style={{ color: '#ef4444' }}>Honesty note — γ = 2/√N<sub>corr</sub>:</strong>
            <ValidationBadge status="audited-negative" label={NCORR_FORMULA_BADGE_LABEL} />
          </div>
          <p style={{ margin: 0, lineHeight: 1.6 }}>
            Two independent failures in the formula&apos;s motivation: <strong>(1) Sign inverted.</strong>{' '}
            1/√N is a fluctuation <em>width</em> that shrinks as N grows (sharper collective behavior) —
            but sitting in the <em>rate</em> slot of tanh, larger N<sub>corr</sub> gives a{' '}
            <em>flatter</em> curve. A BCS superconductor (N<sub>corr</sub> ≈ 10<sup>7</sup>, among the
            sharpest real transitions) gets γ ≈ 6×10<sup>&#x2212;4</sup>, the flattest possible curve.
            An ideal gas (N<sub>corr</sub> = 1, no real transition) gets γ = 2, the earliest, steepest-starting rise the family allows (no γ gives a sharp switch).
            Backwards at the level of the physics, not just the prefactor.{' '}
            <strong>(2) CLT self-contradiction.</strong> The 2/√N formula invokes the Central Limit
            Theorem, which requires <em>independent</em> variables — but N<sub>corr</sub> is defined
            as the count of <em>correlated</em> ones. The statistical motivation undercuts itself before
            you reach the sign.{' '}
            <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>
              See the γ Calculator for the full reductio with interactive BCS/ideal-gas examples →
            </Link>
          </p>
        </div>

        <h2>Full Equation</h2>
        <EquationDisplay label="The Coherence Function" size="lg">
          C(&#x03C1;) = tanh(&#x03B3; &middot; ln(&#x03C1;/&#x03C1;<sub>crit</sub> + 1))
        </EquationDisplay>
      </section>

      <RelatedConcepts currentPath="/equation-walkthrough" />
    </>
  );
}
