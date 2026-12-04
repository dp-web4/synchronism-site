'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { GAMMA2_VERDICT_SHORT, NCORR_FORMULA_BADGE_LABEL } from '@/lib/ledger';
import { GAMMA_BANDS, GAMMA_DEEP_COLLECTIVE_EDGE } from '@/lib/gammaBands';
import { GAMMA_PRESETS, gammaFromNcorr, GALAXY_PIN_GAMMA, GALAXY_SPARC_GAMMA } from '@/lib/gammaPresets';

function regimeInfo(g: number): { label: string; color: string; desc: string } {
  if (g > 1.4) return { label: `${GAMMA_BANDS.single.name} (${GAMMA_BANDS.single.range}: earliest rise)`, color: GAMMA_BANDS.single.color, desc: 'Few correlated particles; large γ makes C(ρ) rise earliest (the knee moves to about 0.77 ρ_crit/γ), but no steeper: the 10–90% width falls only from 1.50 dex at γ = 1 toward a 1.17-dex limit, so the family has no sharp member. C(ρ) near zero at galactic densities. Note: per Caveat 2, γ assigns the earliest rise to the least collective systems, opposite to condensed-matter intuition. (Row label read "γ-sharp" until 2026-11-10, under a sentence saying γ is not a sharpness; a technical-writer reader counted that as six names for one dial.)' };
  if (g >= 0.6) return { label: `${GAMMA_BANDS.crossover.name} (${GAMMA_BANDS.crossover.range}; the "boundary" reading is retracted)`, color: GAMMA_BANDS.crossover.color, desc: 'Crossover band (0.6 ≤ γ ≤ 1.4, i.e. N_corr ≈ 2.04–11.1, whole counts 3–11). C(ρ) has no phase transition here: tanh is smooth, so this is a crossover in γ, not a critical point. Fitted chemistry γ values cluster near this band, and the consciousness-threshold conjecture was placed here historically; neither placement follows from the equation.' };
  if (g >= GAMMA_DEEP_COLLECTIVE_EDGE) return { label: `${GAMMA_BANDS.collective.name}, upper part (0.2 ≤ γ < 0.6: later rise)`, color: GAMMA_BANDS.collective.color, desc: 'Enzymes, magnets, large cooperative ensembles. C(ρ) is high. Note (Caveat 2): large N_corr → small γ → latest, lowest-slope rise — γ assigns the flattest curve to strongly correlated systems, which is inverted relative to real condensed-matter physics where strong correlations produce sharp transitions.' };
  return { label: `${GAMMA_BANDS.collective.name}, deep end (γ < 0.2: flattest)`, color: GAMMA_BANDS.collective.color, desc: 'Superconductors, BEC, superfluids (N_corr ≫ 1). C(ρ) saturates near 1. Note (Caveat 2): the smallest γ values (flattest C(ρ) curves) go to the most collective systems — BCS superconductors (N_corr~10⁷, γ~6×10⁻⁴) have the flattest transition in this formula, while real BCS has a very sharp Tc. See Caveat 2 for the sign-inversion explanation.' };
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
      <p style={{ fontSize: '0.85rem', margin: '0 0 0.5rem' }}>
        <Link href="/interactive-tools" style={{ color: 'var(--color-accent-blue)' }}>&larr; Interactive Tools</Link>
      </p>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
        <h1 style={{ margin: 0 }}>&#x03B3; Calculator <span style={{ fontSize: '0.55em', fontWeight: 400, color: 'var(--color-text-muted)' }}>&mdash; a &#x03B3; formula kept to show how it fails</span></h1>
        <ValidationBadge status="audited-negative" label={`Formula ${NCORR_FORMULA_BADGE_LABEL}`} />
      </div>
      <p style={{ color: 'var(--color-text-primary)', fontSize: '1rem', marginBottom: '0.5rem' }}>
        <strong>This tool lets you explore how a failed formula fails.</strong> It computes
        &#x03B3; = 2/&#x221A;N<sub>corr</sub>, the framework&apos;s original guess for &#x03B3;, which an internal audit
        found gets the direction backwards for collective systems. It is kept so you can watch that happen, not as a
        way to estimate &#x03B3;. <strong>What to watch:</strong> click the presets from gas to superconductor. The more
        particles move together (bigger N<sub>corr</sub>), the <em>smaller</em> &#x03B3; gets, which makes the curve gentler. Real
        collective systems get sharper, not gentler, so the formula points the opposite way from what the idea needed.
      </p>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem', marginBottom: '0.5rem' }}>
        Tool type: <strong>Model Explainer &middot; Artifact Lesson</strong> (the Interactive Tools index Kind and State
        tags &mdash; Artifact Lesson is an operational state, not a level: a tool kept to show a failure, not a verdict) &middot; Claim status: <strong>Audited-Negative</strong>, the
        badge above. (Added 2026-09-15: the index and this page showed different words with no key between them.)
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
        <strong>In one sentence: &#x03B3; sets how wide the coherence S-curve&apos;s rise is</strong> as density
        rises. Small &#x03B3; = a slow fade stretched over many powers of ten. Big &#x03B3; = the rise comes earlier, but it does not
        become a switch: however big &#x03B3; gets, going from 10% to 90% still takes about a factor of 15 in density. The live curve below redraws
        as you change N<sub>corr</sub>.
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
        <strong style={{ color: 'var(--color-accent-blue)' }}>What this tool is for:</strong> pick a
        physical system (ideal gas &rarr; BEC presets) or enter N<sub>corr</sub> yourself, and see the
        &#x03B3; the formula assigns and how it reshapes the coherence S-curve. What to conclude: not a
        physical estimate, but a live demonstration of the formula&apos;s central defect &mdash; watch
        the most-correlated systems get the <em>flattest</em> curves, which is backwards.{' '}
        <strong>Why is a formula we know is wrong still interactive?</strong> So you can see the flaw
        yourself: click the &ldquo;Ideal gas&rdquo; preset, then &ldquo;BCS superconductor&rdquo; (a metal whose electrons pair up and move in lockstep, so it
        conducts with zero resistance below a critical temperature: the <em>most</em> collective system here), and
        notice the far more collective system gets the far <em>flatter</em> curve. Real superconductors
        have among the sharpest transitions in nature (sharp in temperature; this curve&apos;s axis is density, so the comparison is loose) — you just watched the formula get that backwards.{' '}
        <strong>Does that contradict &ldquo;superconductors score low C&rdquo; on other pages?</strong> No, it is the same fact. The flat curve <em>is</em> the low C. &ldquo;Backwards&rdquo; compares that output with the real material. And C(ρ) has no temperature in it, so it cannot describe a superconductor&apos;s transition at all: the only input is an N<sub>corr</sub> assigned by hand, which has no measurement protocol.
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
        &#x03B3; = 2/&#x221A;N<sub>corr</sub> assigns the <em>narrowest</em> coherence curve to the
        least-correlated system (ideal gas) and the <em>flattest</em> to the most-correlated (BCS
        superconductor) — the opposite of real condensed-matter transitions. This is a structural
        inversion in the formula (Caveat 2 below), not a calibration issue. <strong>The deeper defect is the family, not the sign:</strong> flipping the sign would not produce a sharp transition, because this curve has none at any &#x03B3;. One vivid case: &#x03B3; = 2, the framework&apos;s original galaxy value, maps to N<sub>corr</sub> = 1, the ideal-gas row, so on its own map the galaxy guess says a galaxy is &ldquo;uncorrelated&rdquo;. This tool is preserved
        for exploration; treat its outputs as &ldquo;what the inverted formula predicts&rdquo; rather
        than as physical estimates.
      </p>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        {/* Load-bearing caveats — promoted to top */}
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #f59e0b', background: 'rgba(245, 158, 11, 0.05)' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontWeight: 600, marginBottom: '0.25rem', fontSize: '0.9rem' }}>
            Three caveats before using this tool:
          </p>
          <ol style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', paddingLeft: '1.25rem', margin: 0, lineHeight: 1.7 }}>
            <li>
              <strong>&#x03B3; = 2/&#x221A;N<sub>corr</sub> is motivated, not rigorously derived.</strong> The 1/&#x221A;N scaling is a dimensional ansatz inspired by fluctuation theory — <em>not</em> a consequence of the central limit theorem (CLT), which governs sample-mean fluctuation, not transition sharpness. The factor of 2 is not derived from first principles.
              {' '}<a href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)', fontSize: '0.85rem' }}>See Parameter Derivations for what is and isn&apos;t derived &rarr;</a>
            </li>
            <li>
              <strong>The direction of the N<sub>corr</sub>→sharpness mapping is inverted relative to the stated analogy (2026-06-06).</strong> In fluctuation theory, 1/&#x221A;N is a <em>width</em> — more correlation &#x2192; smaller width &#x2192; sharper transition. But in &#x03B3; = 2/&#x221A;N<sub>corr</sub>, more correlation &#x2192; larger N<sub>corr</sub> &#x2192; smaller &#x03B3; &#x2192; <em>flatter</em> tanh. This assigns the earliest, steepest-starting rise this family allows (&#x03B3;=2; no member of the family is a sharp switch) to the least-correlated system (ideal gas, no real phase transition) and the flattest (&#x03B3;&#x2248;6&#xD7;10<sup>&#x2212;4</sup>) to the most-correlated (BCS superconductor, which has a real sharp T<sub>c</sub>). The sign of the analogy is inverted — a structural issue independent of the prefactor. See <a href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</a> and research proposal <a href="https://github.com/dp-web4/Synchronism/blob/main/Research/proposals/gamma_ncorr_sign_inversion_sharpness.md" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}><code>gamma_ncorr_sign_inversion_sharpness.md</code></a>.
            </li>
            <li>
              <strong>Preset N<sub>corr</sub> values are back-fits, not measurements.</strong> For BCS superconductors, the physical Cooper-pair coherence volume contains 10<sup>6</sup>–10<sup>9</sup> pairs; the preset uses N<sub>corr</sub> = 10<sup>7</sup> (mid-range of physical estimates) — fitted to produce a plausible γ (6.32×10<sup>−4</sup>), not derived from the Hamiltonian (the energy function that sets the dynamics). No protocol exists for converting a system&apos;s Hamiltonian into N<sub>corr</sub> without first fitting γ to observed behavior. Every γ &ldquo;prediction&rdquo; is therefore a consistency check on a back-fitted parameter, not a first-principles result.
            </li>
          </ol>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #ef4444', background: 'rgba(239, 68, 68, 0.05)' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0, lineHeight: 1.7 }}>
              <strong>Run the framework&apos;s own galaxy parameters through this tool and it refutes them.</strong>{' '}
              The galaxy sector is the one place where the framework actually uses γ. Inverting the framework&apos;s own relation, N<sub>corr</sub> = (2/&#x03B3;)²:
              the galaxy pin &#x03B3; = {GALAXY_PIN_GAMMA} quoted on <a href="/core-idea" style={{ color: 'var(--color-accent-blue)' }}>Core Idea</a> gives
              N<sub>corr</sub> = <strong>1</strong> — the <em>ideal gas</em> preset, exactly; and the SPARC best fit
              &#x03B3; &#x2248; {GALAXY_SPARC_GAMMA} quoted on <a href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</a> gives
              N<sub>corr</sub> &#x2248; <strong>17</strong>, between liquid water (4) and an enzyme active site (30).
              So the framework&apos;s original galaxy-scale parameter says a galaxy is a system of one
              correlated unit, and its data-preferred value says a galaxy is about as collectively
              organized as a small protein pocket — while a BCS superconductor in the same table gets 10⁷.
              Both galaxy numbers were published on this site for months, one arithmetic step apart, on
              pages that never cited each other. <strong>Either &#x03B3; = 2/&#x221A;N<sub>corr</sub> is void at
              galaxy scale — in which case it is not a framework-wide relation and should stop being
              presented as one — or the framework asserts the above.</strong> The SPARC row is now in the
              preset table below so the arithmetic is one click away.{' '}
              <strong>Flipping the sign does not rescue it either.</strong> An earlier finding (2026-06-06) was that flipping to
              &#x03B3; = 2&#x221A;N<sub>corr</sub> &ldquo;changes nothing calibrated&rdquo;. That held only because
              &#x03B3; = 2 sits at the fixed point N<sub>corr</sub> = 1. At N<sub>corr</sub> = 17 the flip moves &#x03B3;
              by a factor of 17, from 2/&#x221A;17 &#x2248; 0.485 to 2&#x221A;17 &#x2248; 8.25. Run the other way, the
              flipped map needs N<sub>corr</sub> = (0.489/2)&sup2; &#x2248; 0.06 to give the SPARC &#x03B3; = 0.489. That is
              less than one correlated unit, which no count of correlated units can reach. And &#x03B3; = 8.25 is not sharp either: its 10&ndash;90% width is 1.2 dex (dex = a factor of 10, so about a factor of 16 in density), against 1.17 dex at any larger &#x03B3;.
          </p>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision note</summary>
            This block was added 2026-07-27 as a fourth numbered caveat, headed &ldquo;Four caveats&rdquo;, and began
            &ldquo;Until today this page never applied its map&hellip;&rdquo;. It is a finding about the framework&apos;s
            parameters rather than a caveat on using the tool, so it now stands on its own. Its last sentence said the flip
            &ldquo;moves &#x03B3; by a factor ~8&rdquo;. The factor is N<sub>corr</sub> = 17.
          </details>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-blue)' }}>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
            <strong>What this tool does:</strong> N<sub>corr</sub> is the count of particles that move as a correlated unit &mdash; dimensionless, no units.
            For a single atom, N<sub>corr</sub> = 1. For a crystal oscillating in phase, the illustrative value used on{' '}
            <a href="/gamma-parameter" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Parameter</a> is N<sub>corr</sub> = 10&#x00B2;&#x2074; (every
            atom). No protocol exists for measuring N<sub>corr</sub>, so any value is illustrative.
            This tool maps that count to &#x03B3; = 2/&#x221A;N<sub>corr</sub> and shows which physical regime results.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: 0 }}>
            <strong>What to do with it:</strong> press the BEC and BCS presets. The formula gives them the <em>flattest</em>{' '}
            curves on the site; in reality they switch on <em>sharply</em> at a critical temperature. That mismatch is the
            audited failure this tool exists to show. (An earlier version of this line placed a chemistry regime boundary at &#x03B3; &#x2248; 1;
            that was retracted on{' '}
            <a href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Boundary</a>: chemistry &#x03B3; values
            were fitted near 1, and nothing in C(&#x03C1;) singles it out.) C(&#x03C1;) itself is a smooth crossover here, not a phase transition (tanh has no non-analyticity).
            The presets below cover common systems:
            {' '}<strong>BCS</strong> = Bardeen-Cooper-Schrieffer superconductors (electrons paired by phonons, conventional: Al, Nb, Pb);
            {' '}<strong>BEC</strong> = Bose-Einstein Condensate (ultra-cold atoms collapsed into a single quantum state).
            Both are quantum systems that appear in the &ldquo;collective&rdquo; regime because they have large N<sub>corr</sub>.
          </p>
        </div>
        <p>
          Input N<sub>corr</sub> (number of correlated particles) and see the resulting
          &#x03B3; = 2/&#x221A;N<sub>corr</sub> and what physical regime it falls in.
        </p>

        <div className="card card-highlight" style={{ textAlign: 'center', padding: '2rem', marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>N<sub>corr</sub> = {ncorr.toLocaleString()}</p>
          <p style={{ fontFamily: 'monospace', fontSize: '2.5rem', color: 'var(--color-accent-violet)', margin: '0.5rem 0' }}>
            &#x03B3; = {gamma < 0.001 ? gamma.toExponential(2) : gamma.toFixed(4)}
          </p>
          <p style={{ color: regime.color, fontSize: '1rem', fontWeight: 'bold' }}>
            {regime.label}{' '}
            <span style={{ fontSize: '0.75rem', fontWeight: 'normal', color: 'var(--color-text-muted)' }}>
              — a label per the inverted formula (Caveat 2), not a physical classification
            </span>
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>{regime.desc}</p>
          {touched && presets.find(p => p.ncorr === ncorr) && (
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem', textAlign: 'left', borderTop: '1px solid var(--color-border)', paddingTop: '0.75rem' }}>
              <strong style={{ color: 'var(--color-accent-violet)' }}>What just changed, and why it matters:</strong>{' '}
              {presets.find(p => p.ncorr === ncorr)!.story}
            </p>
          )}
        </div>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            <strong>The curve this &#x03B3; produces</strong> — C(&#x03C1;) = tanh(&#x03B3;&middot;ln(1+&#x03C1;/&#x03C1;<sub>crit</sub>))
            at your current &#x03B3; (violet), with &#x03B3; = 2 ghosted for comparison (gray).
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
            <strong>Two different &ldquo;galaxy&rdquo; &#x03B3;&apos;s, on purpose.</strong> The gray &#x03B3; = 2 is the
            framework&apos;s <em>original guess</em> for galaxies (it is also the ideal-gas preset, N<sub>corr</sub> = 1);
            SPARC rotation curves disfavour it. The &ldquo;Galaxy&rdquo; preset&apos;s &#x03B3; &#x2248; 0.49 (0.485 = 2/&#x221A;17 in the table, the N<sub>corr</sub> = 17 it reads back to) is the
            <em> best fit</em> to those curves, read back into N<sub>corr</sub> &#x2248; 17; that fit is MOND&apos;s
            formula and fails a Solar System test. It is the fit with the equation fed <em>acceleration</em>; fed density,
            as the framework states it, the best fit is &#x03B3; = 0.046 and it loses to the acceleration version by
            &Delta;BIC +2843 (see the <a href="/coherence-explorer" style={{ color: 'var(--color-accent-blue)' }}>Coherence Explorer</a>), so
            a third &ldquo;galaxy &#x03B3;&rdquo; exists and it is the refuted one. Neither is a value the framework predicts. The full list of &#x03B3;
            values in use is in the <a href="/glossary#which-c-which-gamma" style={{ color: 'var(--color-accent-blue)' }}>Glossary: Which C? Which &#x03B3;?</a>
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
            <text x="298" y={Math.max(32, 196 - Math.tanh(gamma * Math.log(2)) * 180)} fill="#c4b5fd" fontSize="10">
              C(&#x03C1;<tspan baselineShift="sub" fontSize="8">crit</tspan>) = {Math.tanh(gamma * Math.log(2)).toFixed(gamma < 0.01 ? 4 : 2)}
            </text>
          </svg>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.5rem 0 0' }}>
            Try it: click &ldquo;Ideal gas&rdquo; (&#x03B3;=2, the steep violet S) then
            &ldquo;BCS superconductor&rdquo; (&#x03B3;&asymp;6&times;10<sup>&minus;4</sup>) and watch the curve
            collapse to nearly flat — the inversion in Caveat 2, drawn live: the <em>most</em> collective
            system gets the <em>flattest</em> curve. A superconductor is one of the most collective states known,
            so it should get the sharpest switch. The formula gives it the flattest.
          </p>
        </div>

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
            derivation: it is the tanh family&apos;s encoding of MOND. The framework&apos;s asserted &#x03B3; = 2
            means q = 4 — returning to Newton far too abruptly. That is the mechanism behind the &#x03B3; = 2 pin&apos;s SPARC verdict: {GAMMA2_VERDICT_SHORT}. See{' '}
            <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-violet)' }}>Galaxy Rotation</Link>.
          </p>
        </div>

        <div className="card" style={{ marginBottom: '1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0 0 0.5rem' }}>
            <strong>N<sub>corr</sub></strong> = how many particles move together as one correlated unit (1 for a single
            atom; 10&#x00B2;&#x2074;, every atom, for a crystal oscillating in phase, the illustrative value on &#x03B3; Parameter). Dimensionless.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem', margin: '0 0 0.5rem' }}>
            Before you set a value: no protocol exists for getting N<sub>corr</sub> from a system&apos;s physics without
            first fitting &#x03B3; to its observed behavior (Caveat 3), so a value entered here is a guess you supply, not a
            measurement the tool can check. The presets are back-fits too. (Moved above the input 2026-10-10.)
          </p>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
            N<sub>corr</sub>: <span style={{ fontFamily: 'monospace' }}>{ncorr.toLocaleString()}</span>
          </label>
          {logMode ? (
            <input
              type="range" min="0" max="7" step="0.01"
              value={Math.log10(ncorr)}
              onChange={e => { setTouched(true); setNcorr(Math.round(Math.pow(10, parseFloat(e.target.value)))); }}
              style={{ width: '100%' }}
            />
          ) : (
            <input
              type="range" min="1" max="1000" step="1" value={Math.min(ncorr, 1000)}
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

        <div style={{ marginBottom: '1.5rem', padding: '0.75rem 1rem', background: 'rgba(245,158,11,0.07)', borderRadius: '6px', borderLeft: '3px solid #f59e0b' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 0 }}>
            <strong>⚠ Preset caveat:</strong> N<sub>corr</sub> values in the presets are approximate estimates, not measured physical pair counts. The BCS superconductor preset uses N<sub>corr</sub> = 10<sup>7</sup> (mid-range of physical Cooper-pair coherence volumes); physical estimates span 10<sup>6</sup>–10<sup>9</sup> pairs (Al vs. Nb vs. Pb differ significantly). The{' '}
            <Link href="/crossover-regime-visualizer" style={{ color: '#f59e0b' }}>Crossover Regime Visualizer</Link>{' '}
            uses different Ncorr estimates for some systems. How to count N<sub>corr</sub> for a real system is an open question: no operational, scale-invariant recipe for N<sub>corr</sub> exists yet.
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
                    <td style={{ padding: '0.4rem', color: r.color }}>{r.label}</td>
                    <td style={{ padding: '0.4rem', color: 'var(--color-text-muted)' }}>{p.label}</td>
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
