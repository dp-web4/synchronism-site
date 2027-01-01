'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { GAMMA2_VERDICT_SHORT } from '@/lib/ledger';
import { GAMMA_BANDS, GAMMA_DEEP_COLLECTIVE_EDGE } from '@/lib/gammaBands';
import { GAMMA_PRESETS, gammaFromNcorr, GALAXY_PIN_GAMMA, GALAXY_SPARC_GAMMA } from '@/lib/gammaPresets';
import { typeset } from '@/lib/typeset';

function regimeInfo(g: number): { label: string; color: string; desc: string } {
  if (g > 1.4) return { label: `${GAMMA_BANDS.single.name} (${GAMMA_BANDS.single.range}: earliest rise)`, color: GAMMA_BANDS.single.color, desc: 'Few correlated particles; large γ makes C(ρ) rise earliest (the knee moves to about 0.77 ρ_crit/γ), but no steeper: the 10–90% width falls only from 1.50 dex at γ = 1 toward a 1.17-dex limit, so the family has no sharp member. Note: per Caveat 2, γ assigns the earliest rise to the least collective systems, opposite to condensed-matter intuition.' };
  if (g >= 0.6) return { label: `${GAMMA_BANDS.crossover.name} (${GAMMA_BANDS.crossover.range}; the "boundary" reading is retracted)`, color: GAMMA_BANDS.crossover.color, desc: 'Crossover band (0.6 ≤ γ ≤ 1.4, i.e. N_corr ≈ 2.04–11.1, whole counts 3–11). C(ρ) has no phase transition here: tanh is smooth, so this is a crossover in γ, not a critical point. Fitted chemistry γ values cluster near this band, and the consciousness-threshold conjecture was placed here historically; neither placement follows from the equation.' };
  if (g >= GAMMA_DEEP_COLLECTIVE_EDGE) return { label: `${GAMMA_BANDS.collective.name}, upper part (0.2 ≤ γ < 0.6: later rise)`, color: GAMMA_BANDS.collective.color, desc: 'Enzymes, magnets, large cooperative ensembles. C(ρ) rises late and slowly (C(ρ_crit) runs from 0.14 at γ = 0.2 to 0.39 at γ = 0.6). Note (Caveat 2): large N_corr → small γ → latest, lowest-slope rise — γ assigns the flattest curve to strongly correlated systems, although superconductors have sharp ones.' };
  return { label: `${GAMMA_BANDS.collective.name}, deep end (γ < 0.2: flattest)`, color: GAMMA_BANDS.collective.color, desc: 'Superconductors, BEC, superfluids (N_corr ≫ 1). C(ρ) rises very slowly: across this chart it stays near 0, reaching 1 only at far higher densities. Note (Caveat 2): the smallest γ values (flattest C(ρ) curves) go to the most collective systems — BCS superconductors (N_corr~10⁷, γ~6×10⁻⁴) have the flattest transition in this formula, while real BCS has a very sharp Tc.' };
}

const presets = GAMMA_PRESETS;

// Short button labels (2026-11-28: a technical-writer visitor found labels running to 26 words).
// The full label from gammaPresets.ts is kept: it shows as a caption under the buttons when that
// preset is selected, and in the Example column of the table below.
const SHORT_PRESET_LABEL: Record<number, string> = {
  1: 'Ideal gas',
  17: 'Galaxy (fitted)',
  10000000: 'BCS superconductor',
};

export default function GammaCalculator() {
  const [ncorr, setNcorr] = useState(4);
  const [logMode, setLogMode] = useState(false);
  // The "What just changed" box narrates a preset; it stays hidden until the reader changes an input.
  const [touched, setTouched] = useState(false);

  const gamma = gammaFromNcorr(ncorr);
  const regime = regimeInfo(gamma);

  return (
    <>
      <Breadcrumbs currentPath="/gamma-calculator" />
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
        <h1 style={{ margin: 0 }}>&#x03B3; Calculator <span style={{ fontSize: '0.55em', fontWeight: 400, color: 'var(--color-text-muted)' }}>&mdash; a &#x03B3; formula kept to show how it fails</span></h1>
        {/* Plain-words variant of NCORR_FORMULA_BADGE_LABEL (technical-writer visitor 2026-12-11: "BCS"/"BECs" before expansion). */}
        <ValidationBadge status="audited-negative" label="a guess; wrong for superconductors, and no temperature axis" />
      </div>
      <p style={{ color: 'var(--color-text-primary)', fontSize: '1rem', marginBottom: '0.5rem' }}>
        <strong>This formula is wrong, and the tool shows where.</strong> It computes
        &#x03B3; = 2/&#x221A;N<sub>corr</sub>, the framework&apos;s original guess for &#x03B3;. It is not a
        way to estimate &#x03B3;. <strong>What to watch:</strong> click the presets from gas to superconductor. The more
        particles move together (bigger N<sub>corr</sub>), the <em>smaller</em> &#x03B3; gets, which makes the curve gentler. Real
        collective systems get sharper, not gentler, so the formula points the opposite way from what the idea needed.
      </p>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div className="card" style={{ marginBottom: '1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0 0 0.5rem' }}>
            <strong>N<sub>corr</sub></strong> = how many particles move together as one correlated unit (1 for a single
            atom; 10&#x00B2;&#x2074;, every atom, for a crystal oscillating in phase, the illustrative value on &#x03B3; Parameter). Dimensionless.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem', margin: '0 0 0.5rem' }}>
            Before you set a value: no protocol exists for getting N<sub>corr</sub> from a system&apos;s physics without
            first fitting &#x03B3; to its observed behavior (Caveat 3, below), so a value entered here is a guess you supply, not a
            measurement the tool can check. The presets are back-fits too.
          </p>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            N<sub>corr</sub>: <span style={{ fontFamily: 'monospace' }}>{ncorr.toLocaleString()}</span>
          </label>
          {logMode ? (
            <input
              type="range" min="0" max="7" step="0.01"
              aria-label="N_corr, number of particles that move together (logarithmic scale)"
              aria-valuetext={ncorr.toLocaleString()}
              value={Math.log10(ncorr)}
              onChange={e => { setTouched(true); setNcorr(Math.round(Math.pow(10, parseFloat(e.target.value)))); }}
              style={{ width: '100%' }}
            />
          ) : (
            <input
              type="range" min="1" max="1000" step="1"
              aria-label="N_corr, number of particles that move together" value={Math.min(ncorr, 1000)}
              onChange={e => { setTouched(true); setNcorr(parseInt(e.target.value)); }}
              style={{ width: '100%' }}
            />
          )}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
            <button
              onClick={() => setLogMode(false)}
              style={{
                background: !logMode ? 'var(--color-accent-violet)' : 'transparent',
                color: !logMode ? '#fff' : 'var(--color-text-secondary)',
                border: '1px solid var(--color-accent-violet)',
                borderRadius: '4px',
                padding: '0.2rem 0.6rem',
                cursor: 'pointer',
                fontSize: '0.8rem',
              }}
            >
              Linear (1–1000)
            </button>
            <button
              onClick={() => setLogMode(true)}
              style={{
                background: logMode ? 'var(--color-accent-violet)' : 'transparent',
                color: logMode ? '#fff' : 'var(--color-text-secondary)',
                border: '1px solid var(--color-accent-violet)',
                borderRadius: '4px',
                padding: '0.2rem 0.6rem',
                cursor: 'pointer',
                fontSize: '0.8rem',
              }}
            >
              Log (1–10⁷)
            </button>
          </div>
        </div>

        <h2>Presets</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
          {presets.map(p => (
            <button
              key={p.label}
              onClick={() => { setTouched(true); setNcorr(p.ncorr); setLogMode(p.ncorr > 1000); }}
              style={{
                background: ncorr === p.ncorr ? 'var(--color-accent-violet)' : 'var(--color-dark-surface)',
                color: ncorr === p.ncorr ? '#fff' : 'var(--color-text-secondary)',
                border: '1px solid var(--color-dark-border)',
                borderRadius: '4px',
                padding: '0.3rem 0.75rem',
                cursor: 'pointer',
                fontSize: '0.85rem',
              }}
            >
              {SHORT_PRESET_LABEL[p.ncorr] ?? p.label}
            </button>
          ))}
        </div>
        {presets.find(p => p.ncorr === ncorr && SHORT_PRESET_LABEL[p.ncorr]) && (
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginTop: '-1rem', marginBottom: '1.5rem' }}>
            <strong>Selected preset:</strong> {presets.find(p => p.ncorr === ncorr)!.label}
          </p>
        )}
        {/* Curve first, then the readout: on a phone the buttons and the curve must be on screen together. */}
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            <strong>&#x03B3; = {gamma < 0.01 ? <>{(gamma / Math.pow(10, Math.floor(Math.log10(gamma)))).toFixed(1)}&times;10<sup>{Math.floor(Math.log10(gamma))}</sup></> : gamma.toFixed(2)}</strong> gives the violet curve. Gray is &#x03B3; = 2, for comparison.
          </p>
          <svg viewBox="0 0 560 240" role="img" aria-label={`The coherence S-curve at gamma = ${gamma < 0.001 ? gamma.toExponential(2) : gamma.toFixed(3)}: larger gamma means a steeper switch, smaller gamma a flatter curve`} style={{ width: '100%', height: 'auto' }}>
            <line x1="50" y1="200" x2="530" y2="200" stroke="var(--color-dark-border, #374151)" strokeWidth="1" />
            <line x1="50" y1="20" x2="50" y2="200" stroke="var(--color-dark-border, #374151)" strokeWidth="1" />
            <text x="42" y="204" fill="#9ca3af" fontSize="11" textAnchor="end">0</text>
            <text x="42" y="34" fill="#9ca3af" fontSize="11" textAnchor="end">1</text>
            <text x="30" y="115" fill="#9ca3af" fontSize="12" textAnchor="middle" transform="rotate(-90 30 115)">coherence C</text>
            <text x="290" y="228" fill="#9ca3af" fontSize="12" textAnchor="middle">density &#x03C1;/&#x03C1;<tspan baselineShift="sub" fontSize="9">crit</tspan> (log scale: 0.01 &rarr; 100)</text>
            <line x1="290" y1="20" x2="290" y2="200" stroke="#9ca3af" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
            <text x="295" y="192" fill="#9ca3af" fontSize="10">&#x03C1;<tspan baselineShift="sub" fontSize="8">crit</tspan></text>
            {/* ghost reference: gamma = 2 */}
            <polyline
              points={Array.from({ length: 81 }, (_, i) => {
                const lx = -2 + (4 * i) / 80;
                const c = Math.tanh(2 * Math.log(1 + Math.pow(10, lx)));
                return `${50 + ((lx + 2) / 4) * 480},${200 - c * 180}`;
              }).join(' ')}
              fill="none" stroke="#6b7280" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.55" strokeLinejoin="round"
            />
            {/* live curve at current gamma */}
            <polyline
              points={Array.from({ length: 81 }, (_, i) => {
                const lx = -2 + (4 * i) / 80;
                const c = Math.tanh(gamma * Math.log(1 + Math.pow(10, lx)));
                return `${50 + ((lx + 2) / 4) * 480},${200 - c * 180}`;
              }).join(' ')}
              fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeLinejoin="round"
            />
            <circle cx="290" cy={200 - Math.tanh(gamma * Math.log(2)) * 180} r="4" fill="#8b5cf6" />
            <text x="298" y={Math.max(32, Math.min(176, 196 - Math.tanh(gamma * Math.log(2)) * 180))} fill="#c4b5fd" fontSize="10">
              C(&#x03C1;<tspan baselineShift="sub" fontSize="8">crit</tspan>) = {Math.tanh(gamma * Math.log(2)).toFixed(gamma < 0.01 ? 4 : 2)}
            </text>
          </svg>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.5rem 0 0' }}>
            Try it: click &ldquo;Ideal gas&rdquo; (&#x03B3;=2, the violet curve that rises earliest) then
            &ldquo;BCS superconductor&rdquo; (&#x03B3;&asymp;6&times;10<sup>&minus;4</sup>) and watch the curve
            collapse to nearly flat. A superconductor is one of the most collective states known, and the formula gives it the flattest curve.
          </p>
        </div>

        {/* 2026-12-16: the curve sits directly under the presets and the long readout below it, so a preset tap is visible on a phone. */}
        <div className="card card-highlight" style={{ textAlign: 'center', padding: '2rem', marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>N<sub>corr</sub> = {ncorr.toLocaleString()}</p>
          <p style={{ fontFamily: 'monospace', fontSize: '2.5rem', color: 'var(--color-accent-violet)', margin: '0.5rem 0' }}>
            &#x03B3; = {gamma < 0.001 ? <>{(gamma / Math.pow(10, Math.floor(Math.log10(gamma)))).toFixed(2)}&times;10<sup>{Math.floor(Math.log10(gamma))}</sup></> : gamma.toFixed(4)}
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: '0 0 0.5rem' }}>
            C(&#x03C1;<sub>crit</sub>) = {Math.tanh(gamma * Math.log(2)).toFixed(gamma < 0.01 ? 4 : 2)}
          </p>
          <p style={{ color: regime.color, fontSize: '1rem', fontWeight: 'bold' }}>
            {typeset(regime.label)}{' '}
            <span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--color-text-muted)' }}>
              — a label from the formula, not a physical classification
            </span>
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>{typeset(regime.desc)}</p>
          {touched && presets.find(p => p.ncorr === ncorr) && (
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem', textAlign: 'left', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem' }}>
              <strong style={{ color: 'var(--color-accent-violet)' }}>What just changed, and why it matters:</strong>{' '}
              {presets.find(p => p.ncorr === ncorr)!.story}
            </p>
          )}
        </div>

        <div style={{ marginBottom: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(245,158,11,0.07)', borderRadius: '6px', borderLeft: '3px solid #f59e0b' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            <strong>⚠ Preset caveat:</strong> N<sub>corr</sub> values in the presets are approximate estimates, not measured physical pair counts. The BCS superconductor preset uses N<sub>corr</sub> = 10<sup>7</sup>, within the physical range: about 10<sup>3</sup>–10<sup>12</sup>, depending on the counting convention (every electron in a coherence volume, or only the pairs near the Fermi surface) and the metal (Nb, Pb, Al). The{' '}
            <Link href="/crossover-regime-visualizer" style={{ color: '#f59e0b' }}>Crossover Regime Visualizer</Link>{' '}
            uses different Ncorr estimates for some systems. How to count N<sub>corr</sub> for a real system is an open question: no operational, scale-invariant recipe for N<sub>corr</sub> exists yet.
          </p>
        </div>

        {/* 2026-12-06: explanation moved below the controls (simulated-visitor personas: ~2,150 words before the slider). */}
        <h2 style={{ marginTop: '2rem' }}>Why this formula fails</h2>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
        <strong>In one sentence: &#x03B3; sets how wide the coherence S-curve&apos;s rise is</strong> as density
        rises. Small &#x03B3; = a slow fade stretched over many powers of ten. Big &#x03B3; = the rise comes earlier, but it does not
        become a switch: however big &#x03B3; gets, going from 10% to 90% still takes about a factor of 15 in density. The live curve above redraws
        as you change N<sub>corr</sub>.
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
        <strong>Does that contradict &ldquo;superconductors score low C&rdquo; on other pages?</strong> No, it is the same fact. The flat curve <em>is</em> the low C. &ldquo;Backwards&rdquo; compares that output with the real material. And C(ρ) has no temperature in it, so it cannot describe a superconductor&apos;s transition at all: the only input is an N<sub>corr</sub> assigned by hand, which has no measurement protocol.
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
        So the rule gives the flattest curve to the most collective system. Changing its sign would not help, because this curve has no sharp version at any &#x03B3;.
        Read the numbers here as what the formula says, not as physical estimates.
      </p>

        {/* Load-bearing caveats — promoted to top */}
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #f59e0b', background: 'rgba(245, 158, 11, 0.05)' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: '0.25rem', fontSize: '0.9rem' }}>
            Three caveats:
          </p>
          <ol style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', paddingLeft: '1.25rem', margin: 0, lineHeight: 1.7 }}>
            <li>
              <strong>&#x03B3; = 2/&#x221A;N<sub>corr</sub> is motivated, not rigorously derived.</strong> The 1/&#x221A;N scaling is a dimensional ansatz inspired by fluctuation theory — <em>not</em> a consequence of the central limit theorem (CLT), which governs sample-mean fluctuation, not transition sharpness. The factor of 2 is not derived from first principles.
              {' '}<a href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)', fontSize: '0.85rem' }}>See Where the Parameters Come From for what is and isn&apos;t derived &rarr;</a>
            </li>
            <li>
              <strong>Statistics do not fix the exponent, and the result is wrong.</strong> A transition&apos;s rounding shrinks as 1/&#x221A;N with the total size of a system, and grows as &#x221A;N<sub>corr</sub> with the
              size of the blocks that move together. The two counts point opposite ways (<a href="/parameter-derivations#gamma-rule" style={{ color: 'var(--color-accent-blue)' }}>more</a>). What counts against the rule is its output: the earliest rise goes to an ideal gas,
              which has no real transition, and the flattest curve to a BCS superconductor, which has a sharp T<sub>c</sub>.
            </li>
            <li>
              <strong>Preset N<sub>corr</sub> values are back-fits, not measurements.</strong> For BCS superconductors, the physical count is about 10<sup>3</sup>–10<sup>12</sup>, depending on the counting convention and the metal; the preset uses N<sub>corr</sub> = 10<sup>7</sup>, within that range — fitted to produce a plausible γ (6.32×10<sup>−4</sup>), not derived from the Hamiltonian (the energy function that sets the dynamics). No protocol exists for converting a system&apos;s Hamiltonian into N<sub>corr</sub> without first fitting γ to observed behavior. Every γ &ldquo;prediction&rdquo; is therefore a consistency check on a back-fitted parameter, not a first-principles result.
            </li>
          </ol>
        </div>

        <details className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #ef4444', background: 'rgba(239, 68, 68, 0.05)', color: 'var(--color-text-secondary)', fontSize: '0.88rem', lineHeight: 1.65 }}>
          <summary style={{ cursor: 'pointer' }}><strong>What the framework&apos;s own galaxy numbers give in this tool</strong></summary>
          <p>
            Turning the rule around, N<sub>corr</sub> = (2/&#x03B3;)&sup2;. The original galaxy guess, &#x03B3; = {GALAXY_PIN_GAMMA}, gives N<sub>corr</sub> = 1: an ideal gas. The best fit to galaxy
            rotation, &#x03B3; &#x2248; {GALAXY_SPARC_GAMMA}, gives about 17, between liquid water (4) and an enzyme&apos;s active site (30). A superconductor gets 10⁷.
          </p>
          <p style={{ marginBottom: 0 }}>
            So either the rule does not apply to galaxies, and is not a framework-wide relation, or a galaxy is about as organized as a small protein pocket.
            Flipping the exponent to &#x03B3; = 2&#x221A;N<sub>corr</sub> does not help: the fitted value would need 0.06 correlated units, less than one.
          </p>
        </details>

        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-blue)' }}>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
            <strong>What this tool does:</strong> N<sub>corr</sub> is the count of particles that move as a correlated unit &mdash; dimensionless, no units.
            For a single atom, N<sub>corr</sub> = 1. For a crystal oscillating in phase, the illustrative value used on{' '}
            <a href="/gamma-parameter" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Parameter</a> is N<sub>corr</sub> = 10&#x00B2;&#x2074; (every
            atom). No protocol exists for measuring N<sub>corr</sub>, so any value is illustrative.
            This tool maps that count to &#x03B3; = 2/&#x221A;N<sub>corr</sub> and shows which physical regime results.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: 0 }}>
            C(&#x03C1;) itself is a smooth crossover, not a phase transition (tanh has no non-analyticity), and nothing in it singles
            out &#x03B3; &#x2248; 1 (<a href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>the &#x03B3; &#x2248; 1 Band</a>).
            The presets:
            {' '}<strong>BCS</strong> = Bardeen-Cooper-Schrieffer superconductors (electrons paired by phonons, conventional: Al, Nb, Pb);
            {' '}<strong>BEC</strong> = Bose-Einstein Condensate (ultra-cold atoms collapsed into a single quantum state).
            Both are quantum systems that appear in the &ldquo;collective&rdquo; regime because they have large N<sub>corr</sub>.
          </p>
        </div>

          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            <strong>Two different &ldquo;galaxy&rdquo; &#x03B3;&apos;s, on purpose.</strong> The gray &#x03B3; = 2 is the
            framework&apos;s <em>original guess</em> for galaxies (it is also the ideal-gas preset, N<sub>corr</sub> = 1);
            SPARC rotation curves disfavour it. The &ldquo;Galaxy&rdquo; preset&apos;s &#x03B3; &#x2248; 0.49 (0.485 = 2/&#x221A;17 in the table, the N<sub>corr</sub> = 17 it reads back to) is the
            <em> best fit</em> to those curves, read back into N<sub>corr</sub> &#x2248; 17; that fit is MOND&apos;s
            formula and fails a Solar System test. It is the fit with the equation fed <em>acceleration</em>; fed density,
            as the framework states it, the best fit is &#x03B3; = 0.046 and it loses to the acceleration version by
            &Delta;BIC +2843 (BIC, the Bayesian information criterion, scores a fit and charges for extra parameters; a gap above 10 is decisive; see the <a href="/coherence-explorer" style={{ color: 'var(--color-accent-blue)' }}>Coherence Explorer</a>), so
            a third &ldquo;galaxy &#x03B3;&rdquo; exists and it is the refuted one. Neither is a value the framework predicts. The full list of &#x03B3;
            values in use is in the <a href="/glossary#which-c-which-gamma" style={{ color: 'var(--color-accent-blue)' }}>Glossary: Which C? Which &#x03B3;?</a>
          </p>

        <div style={{ marginBottom: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(139,92,246,0.07)', borderRadius: '6px', borderLeft: '3px solid var(--color-accent-violet)' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            <strong>Where &#x03B3; lands when data chooses (2026-07-22 mechanism):</strong> fit free on SPARC
            galaxy data, &#x03B3; converges to 0.49 — and that number now has an identified meaning. &#x03B3; sets
            the curve&apos;s <em>Newtonian-return exponent</em> q = 2&#x03B3; (C approaches 1 like
            (1+&#x03C1;/&#x03C1;<sub>crit</sub>)<sup>&minus;2&#x03B3;</sup>). Within this one-parameter family the
            SPARC transition shape maps onto q &asymp; 0.98 (a free-Hill fit to the same data gives n = 0.975); the
            asymptotic return itself is not constrained by SPARC, which reaches only moderate accelerations (an
            exponential return fits equally well). q = 1 is the value hard-coded in
            MOND&apos;s &ldquo;simple&rdquo; &#x03BC;-function, so &#x03B3; = 0.49 is not a constant awaiting
            derivation: it is the tanh family&apos;s encoding of MOND. What counts against the framework&apos;s asserted
            &#x03B3; = 2 is the bend: at g<sub>bar</sub> = a&#x2080; it boosts gravity 1.31 times, against about 1.6 for the functions that fit. SPARC verdict: {GAMMA2_VERDICT_SHORT}. See{' '}
            <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-violet)' }}>Galaxy Rotation</Link>.
          </p>
        </div>

        <h2>Quick Reference</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-dark-border)' }}>
                <th style={{ textAlign: 'left', padding: '0.4rem' }}>N<sub>corr</sub></th>
                <th style={{ textAlign: 'left', padding: '0.4rem' }}>&#x03B3;</th>
                <th style={{ textAlign: 'left', padding: '0.4rem' }}>Regime</th>
                <th style={{ textAlign: 'left', padding: '0.4rem' }}>Example</th>
              </tr>
            </thead>
            <tbody>
              {presets.map(p => {
                const g = gammaFromNcorr(p.ncorr);
                const r = regimeInfo(g);
                return (
                  <tr key={p.label} style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                    <td style={{ padding: '0.4rem', fontFamily: 'monospace' }}>{p.ncorr.toLocaleString()}</td>
                    <td style={{ padding: '0.4rem', fontFamily: 'monospace', color: 'var(--color-accent-violet)' }}>
                      {g < 0.01 ? g.toExponential(2) : g.toFixed(3)}
                    </td>
                    <td style={{ padding: '0.4rem', color: r.color }}>{typeset(r.label)}</td>
                    <td style={{ padding: '0.4rem', color: 'var(--color-text-muted)' }}>{typeset(p.label)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <RelatedConcepts currentPath="/gamma-calculator" />
    </>
  );
}
