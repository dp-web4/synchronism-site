'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

const approaches = [
  { name: 'Phase transition (none exists)', exists: false, threshold: 0.48, range: [0.45, 0.52], method: 'Claimed: the C value at which a discontinuity appears in the coherence equations. But C(ρ) = tanh(γ ln(ρ/ρ_crit + 1)) is smooth and concave in ρ, with no critical point and no inflection on a linear density axis (on a log axis its steepest point is C* = 1/(2γu*), C* = ½ at γ = ½, a property of the chosen axis, not a transition; see Coherence Function), so there is no transition for this analysis to locate. The 0.48 is not the output of any computation on that curve.' },
  { name: 'Integrated information', threshold: 0.50, range: [0.47, 0.53], method: 'Asserted: no measurement maps integrated information (IIT-Φ) onto C; no calibration exists' },
  { name: 'Neural binding threshold', threshold: 0.52, range: [0.48, 0.55], method: 'Asserted: minimum C for stable multi-scale neural synchronization; no measurement maps neural synchrony onto C' },
  { name: 'Self-modeling criterion', threshold: 0.49, range: [0.45, 0.53], method: 'Asserted: C at which a system can represent its own coherence state; no measurement maps self-modelling onto C' },
  { name: 'Metabolic criticality', threshold: 0.51, range: [0.47, 0.54], method: 'Asserted: C at which metabolic energy sustains coherent processing; no measurement maps metabolism onto C' },
  { name: 'Mirror self-recognition', threshold: 0.50, range: [0.46, 0.54], method: 'Asserted: C at the age of mirror self-recognition (~18 months); no measurement maps development onto C' },
  { name: 'Anesthesia onset', threshold: 0.50, range: [0.48, 0.52], method: 'Asserted, not a prediction: C at propofol-induced loss of consciousness; no measurement maps EEG or dose onto C' },
  { name: 'Sleep-wake boundary', threshold: 0.49, range: [0.44, 0.53], method: 'Asserted: C at which coherent waking experience ceases; no measurement maps sleep stages onto C' },
];

// 2026-10-13: an approach the page itself says does not exist is drawn hollow and kept out of the mean and spread
// (a simulated-visitor researcher persona noticed it still contributed to the "8 approaches" statistics).
const counted = approaches.filter((a) => (a as { exists?: boolean }).exists !== false);

export default function ConsciousnessDemo() {
  const [highlighted, setHighlighted] = useState<number | null>(null);

  const svgW = 600;
  const svgH = 300;
  const pad = { top: 30, right: 30, bottom: 40, left: 200 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const cMin = 0.35;
  const cMax = 0.65;

  const toX = (c: number) => pad.left + ((c - cMin) / (cMax - cMin)) * plotW;
  const toY = (i: number) => pad.top + (i / (approaches.length - 1)) * plotH;

  return (
    <>
      <Breadcrumbs currentPath="/consciousness-demo" />
      <h1>Consciousness Threshold Demo</h1>
      <ValidationBadge status="speculative" label="Speculative — no calibration exists" />
      <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', marginTop: '0.75rem', maxWidth: '65ch' }}>
        <p style={{ margin: '0 0 0.5rem' }}><strong>What this shows, in three points.</strong> It is a static chart: tap or hover a row for its notes; there are no controls.</p>
        <ol style={{ margin: 0, paddingLeft: '1.3rem' }}>
          <li><strong>The density-keyed C cannot move in a brain.</strong> Brain tissue is about 1&nbsp;g/cm&sup3; (&asymp;&nbsp;1.5&times;10<sup>22</sup>&nbsp;M&#x2609;/pc&sup3;),
            about 22 orders of magnitude above every knee on this site, so C is pinned near 1 for every &gamma; on file. Sleep and anaesthesia happen at fixed
            tissue density, so this C cannot track them at all.</li>
          <li><strong>The seven estimates below agree because they share one assumption.</strong> Each picks the middle of a 0-to-1 range, so each lands near
            0.50 by construction. Their agreement is not evidence.</li>
          <li><strong>A real target exists, and nothing connects to it.</strong> The Perturbational Complexity Index separates conscious from unconscious
            states at PCI* = 0.31 (Casali et al. 2013; Casarotto et al. 2016, 150 subjects). No map from C to PCI has been written.</li>
        </ol>
      </div>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <details style={{ marginBottom: '1rem' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>The full audit: which C this is, what the one cited test measured, and why the convergence is circular (optional)</summary>
        <div style={{
          background: 'rgba(56,189,248,0.08)',
          border: '1px solid rgba(56,189,248,0.3)',
          borderRadius: '0.375rem',
          padding: '0.75rem 1rem',
          marginBottom: '0.75rem',
          fontSize: '0.88rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: 'var(--color-accent-blue)' }}>Is this the same C as the rest of the site? The same <em>formula</em>, the density-keyed
          variant &mdash; and that is exactly why the page reads strangely (stated 2026-09-10; corrected 2026-10-09 from a flat
          &ldquo;Yes&rdquo;).</strong>{' '}
          The <strong>C</strong> here is the 0&nbsp;&rarr;&nbsp;1 output of the density-keyed
          C<sub>&rho;</sub>&nbsp;=&nbsp;tanh(&gamma;&nbsp;ln(&rho;/&rho;<sub>crit</sub>&nbsp;+&nbsp;1)). It is <em>not</em> the C behind the
          site&apos;s galaxy fits: those use acceleration-keyed variants (C<sub>g</sub>, C<sub>a</sub>, order 0.3&ndash;1 on SPARC
          discs), while C<sub>&rho;</sub> on the same discs runs from ~10<sup>&minus;3</sup> to ~1 depending on which knee is used (~10<sup>&minus;3</sup> at the
          retired units-hybrid knee; up to 0.99 in bright disc centres at the archive&apos;s 0.028&middot;V<sup>0.5</sup>; 0.31&ndash;0.49 at the free fit;
          until 2026-11-30 this said &ldquo;~10<sup>&minus;3</sup> or below&rdquo;, true only at the first). Either way it is a different function of a
          different variable. <strong>And it cannot move across these transitions at all.</strong> Brain tissue is about 1&nbsp;g/cm&sup3;
          (&asymp;&nbsp;1.5&times;10<sup>22</sup>&nbsp;M&#x2609;/pc&sup3;), some 22 orders of magnitude above every knee the site uses, so C<sub>&rho;</sub> &ge; 0.98 for every
          &gamma; &ge; 0.046 on file (reaching 0.50 would need &gamma; &asymp; 0.01). More basically, anesthesia and falling asleep happen at fixed tissue
          density. The superconductor objection (<a href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&gamma; Calculator</a>) applies word for word: a metal has the same electron density above and below its
          transition, so a density-keyed formula cannot describe that transition. These rows would need a non-density input the framework has not
          defined. See the glossary&apos;s{' '}
          <Link href="/glossary#which-c-which-gamma" style={{ color: 'var(--color-accent-blue)' }}>Which C? Which &gamma;?</Link> entry. This demo asks
          <em> where on that one axis consciousness might sit</em>, and its honest answer is: nobody can currently
          say, because <strong>no calibration procedure maps EEG, fMRI, or IIT-&Phi; onto the C axis at all.</strong>
          Two separate readers (a casual reader and a technical writer, both 2026-09-10) reported that the unlabelled
          reuse of &ldquo;C&rdquo; next to galaxy rotation is what triggers a crank-detector &mdash; so it is worth
          being blunt about the structure: <em>the claim that one variable spans quantum coherence, galaxy dynamics and
          consciousness is the framework&apos;s central ontological bet, and it is the single least supported thing
          here.</em> If it is wrong, it is wrong in the most ordinary way &mdash; a number that happens to land in
          [0,&nbsp;1) in three places is not evidence that it is the same number. The sections below argue that against
          this page&apos;s own headline.
        </div>
        <div style={{
          background: 'rgba(239,68,68,0.07)',
          border: '1px solid rgba(239,68,68,0.3)',
          borderRadius: '0.375rem',
          padding: '0.75rem 1rem',
          marginBottom: '0.75rem',
          fontSize: '0.85rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#ef4444' }}>What the one cited test actually measured (correction 2026-07-08):</strong>{' '}
          <a href="https://github.com/dp-web4/gnosis-research" style={{ color: 'var(--color-accent-blue)' }}>gnosis-research</a>{' '}
          Session 63 — the only empirical test ever cited for this threshold — did not
          measure Synchronism&apos;s C. It measured SNARC <code>salience_total</code> &mdash; in plain words, a
          hand-coded salience score from the lab&apos;s own agent-memory tool, built from five components (surprise,
          novelty, arousal, conflict, reward). It is not a measure of neural or physical coherence. Technically, a weighted mean of
          those five hand-coded salience heuristics, computed by <em>one shared scoring function</em> across
          8 agent instances (so the instances are not independent). That variable&apos;s operating mean
          was 0.640 &plusmn; 0.0196 (SD; corrected 2026-07-30 &mdash; the ±0.018 previously printed here was
          inconsistent with its own t-statistic, caught by a simulated-visitor persona backing SD out of t = &Delta;/SEM),
          which rejects 0.50 <em>as the operating mean of that variable</em>{' '}
          (t = 20.19, p &#x2248; 1.8&times;10<sup>&minus;7</sup>, n = 8). No calibration maps salience
          — or any measurement — onto the C-axis, so this is a <strong>wrong-variable
          test</strong>: the C &#x2248; 0.50 threshold remains <strong>untestable as stated</strong>,
          not empirically refuted. Note also that the convergence data displayed below (mean 0.501 over the seven approaches that exist)
          are a <em>different dataset</em> from Session 63&apos;s — the caption and the chart were
          never about the same numbers.
          <br /><br />
          <strong style={{ color: '#ef4444' }}>Removed claim:</strong> a previous version of this page
          said C &#x2248; 0.64 was &ldquo;also rejected at p &lt; 0.0001.&rdquo; A 2026-07-07 audit that
          walked every site p-value back to primary files found <strong>no source for that claim in any
          repository</strong> — it entered in a 2026-06-23 editorial pass; gnosis-research&apos;s own
          follow-ups (Sessions 64, 68) claim the opposite (0.64 &ldquo;validated&rdquo;). What Session
          63&apos;s own data <em>do</em> exclude as the operating mean: &#x03C6;<sup>&minus;1</sup> = 0.618
          (p = 0.0155) and 2/3 (p = 0.0064) — so the &ldquo;golden ratio&rdquo; reading fails on
          its own aggregate as well (see{' '}
          <a href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</a>).
          The 8-approach convergence shown below is a
          geometric artifact, not an empirical finding — see details in the calibration caveat. This
          demo is retained as an illustration of <em>why</em> a geometric coincidence looked meaningful:
          any approach that picks the midpoint of a [0,1)-bounded output range will land near 0.50 by construction.
        </div>
        <div style={{
          background: 'rgba(245,158,11,0.08)',
          border: '1px solid rgba(245,158,11,0.3)',
          borderRadius: '0.375rem',
          padding: '0.75rem 1rem',
          marginBottom: '1rem',
          fontSize: '0.85rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#f59e0b' }}>Calibration caveat:</strong>{' '}
          C &#x2248; 0.50 is the <strong>output-range midpoint</strong> of [0, 1) &mdash; a geometric label,
          not an <em>independently measured</em> value. The convergence of 7 approaches on a mean of 0.501 (the seven: 0.50, 0.52, 0.49, 0.51, 0.50, 0.50, 0.49, listed 2026-10-27 so the mean can be checked; no spread is quoted, see the note under the chart; 8 and 0.499 &#x00B1; 0.012 before 2026-10-13, which counted the phase-transition row the page says does not exist) is <strong>circular,
          not empirical</strong>: all of them share the same framework assumptions and the same unvalidated calibration,
          and none of them measures C. Every approach that picks the midpoint of a [0,1)-bounded output range will
          land near 0.50 by construction. No calibration procedure exists to map actual EEG, fMRI,
          or IIT-&#x03A6; measurements to the C-axis &mdash; and IIT&apos;s &#x03A6; is not bounded on [0,&nbsp;1) in
          the first place, so placing it at a &ldquo;midpoint&rdquo; needs a normalisation this page does not supply.
          <p style={{ margin: '0.75rem 0 0 0' }}>
            <strong style={{ color: '#f59e0b' }}>Correction (2026-09-07) &mdash; the geometry argument this
            caveat used to make was false at the framework&apos;s own best-fit &#x03B3;.</strong> Before that date this
            box argued that &ldquo;dC/d&#x03C1; is maximized at &#x03C1; = 0, so there is no inflection point.&rdquo;
            That is true in <em>linear</em> &#x03C1; and irrelevant, because every plot on this site is in{' '}
            <em>log</em> &#x03C1;. Maximising dC/d(ln&#x03C1;) for C = tanh(&#x03B3;&thinsp;ln(1+u)), u = &#x03C1;/&#x03C1;<sub>crit</sub>,
            gives the condition <strong>C* = 1/(2&#x03B3;u*)</strong>. At &#x03B3; = &frac12; &mdash; where the DESI fit on the mean matter density lands (the point where the cosmology
            reduces to &Lambda;; the SPARC &#x03B3; &asymp; 0.49 is a fit in acceleration, a different variable, so it says nothing
            about a density axis) &mdash; this closes on u* = 2 and <strong>C* = 0.50 exactly</strong> (check:
            C = u/(u+2) = 0.5 and 1/(2&middot;&frac12;&middot;2) = 0.5). At &#x03B3; = 2 it moves to C* &#x2248; 0.60.
            So at &#x03B3; &#x2248; &frac12; (not the framework&apos;s registered &#x03B3; = 2), C = 0.50 <em>is</em> the point of maximum
            sensitivity of coherence to log-density. That makes it dynamically distinguished <em>under a log-density
            measure</em> (C* &#x2248; 0.497 at &#x03B3; = 0.487, the DESI value). On linear &#x03C1; the maximum sensitivity is at
            &#x03C1; = 0, where C = 0, so the distinction depends on choosing log &#x03C1; as the measure. Nothing
            yet makes log &#x03C1; the natural measure for a consciousness threshold.
            The <em>conclusion</em> of this caveat is unchanged and does not need the geometry argument: the seven
            &ldquo;methods&rdquo; inherit one calibration and none of them measures C, which is circularity, not
            coincidence. But the old rebuttal was wrong, and a reader who checked the derivative would have found
            the site refuting itself with false algebra. Over-refuting costs the same credibility as overclaiming.
            Raised by a simulated-visitor researcher persona, 2026-09-07.
          </p>
          
          <p style={{ margin: '0.75rem 0 0 0' }}>
            <strong style={{ color: '#f59e0b' }}>Sharper: the scatter is not just
            uninformative &mdash; it is too small to be honest.</strong> If the 7 approaches really were
            independent estimators of a psychological threshold, a spread of about 0.01 (the seven values listed above; this page no longer quotes it as a result, see the note under the chart) would be an{' '}
            <em>implausibly</em> tight agreement &mdash; a Millikan-style clustering signature, which is
            evidence that estimators inherited each other&apos;s assumptions rather than evidence that they
            agree. Independent methods for a quantity this loosely defined should scatter by far more than 1.2%
            of the range. So the low scatter is a <em>diagnostic of shared derivation</em>, not weak support:
            it points the same direction as the geometric-midpoint argument above, and it does so from the
            statistics alone, without needing to know how the seven approaches were built. Raised by a visitor
            physics persona, 2026-08-08.
          </p>
        </div>
        </details>
        <p>
          The 8 rows below (7 approaches, plus one drawn hollow because it does not exist) converge on C &#x2248; 0.50 — an illustration of how the geometric
          midpoint artifact operates. The convergence was shown to be forced (geometric, not empirical) and
          the threshold itself remains untestable as stated (no measurement maps to C). One of the eight,
          &ldquo;phase transition analysis&rdquo;, has nothing to analyse: the C(&rho;) curve has no critical point
          and, on a linear density axis, no inflection (on a log-density axis it has one steepest point, at C* = 1/(2&gamma;u*) with u = &rho;/&rho;<sub>crit</sub> (not the log argument), which is C* = &frac12; at &gamma; = &frac12;; a steepest point on a chosen axis is not a phase transition; see <Link href="/coherence-function" style={{ color: 'var(--color-accent-blue)' }}>Coherence Function</Link>),
          so there is no phase transition for it to locate. It is relabelled below rather than removed, so the
          count of eight stays visible. Tap or hover over each to see the methodology.
        </p>

        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
            {/* C = 0.50 vertical line */}
            <line
              x1={toX(0.50)} y1={pad.top - 10}
              x2={toX(0.50)} y2={pad.top + plotH + 10}
              stroke="#8b5cf6" strokeWidth="2" strokeDasharray="6 3"
            />
            <text x={toX(0.50)} y={pad.top - 15} textAnchor="middle" fill="#8b5cf6" fontSize="11" fontWeight="bold">
              C = 0.50
            </text>

            {/* Grid lines */}
            {[0.40, 0.45, 0.50, 0.55, 0.60].map(v => (
              <g key={v}>
                <line x1={toX(v)} y1={pad.top} x2={toX(v)} y2={pad.top + plotH} stroke="rgba(255,255,255,0.06)" />
                <text x={toX(v)} y={svgH - 10} textAnchor="middle" fill="#6b7280" fontSize="9">
                  {v.toFixed(2)}
                </text>
              </g>
            ))}

            {/* Approach data */}
            {approaches.map((a, i) => {
              const y = toY(i);
              const isHovered = highlighted === i;
              return (
                <g
                  key={a.name}
                  onMouseEnter={() => setHighlighted(i)}
                  onMouseLeave={() => setHighlighted(null)}
                  onClick={() => setHighlighted(i)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Label */}
                  <text
                    x={pad.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    fill={isHovered ? '#f9fafb' : '#9ca3af'}
                    fontSize="10"
                  >
                    {a.name}
                  </text>
                  {/* Range bar */}
                  <line
                    x1={toX(a.range[0])} y1={y}
                    x2={toX(a.range[1])} y2={y}
                    stroke={isHovered ? '#8b5cf6' : 'rgba(139,92,246,0.4)'}
                    strokeWidth={isHovered ? 3 : 2}
                    strokeDasharray="3 3"
                  />{/* dashed since 2026-12-03: an asserted band, not an error bar (researcher pass) */}
                  {/* Point estimate */}
                  <circle
                    cx={toX(a.threshold)}
                    cy={y}
                    r={isHovered ? 6 : 4}
                    fill={(a as { exists?: boolean }).exists === false ? 'none' : '#8b5cf6'}
                    stroke={isHovered ? '#fff' : (a as { exists?: boolean }).exists === false ? '#8b5cf6' : 'none'}
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}

            {/* X axis */}
            <text x={pad.left + plotW / 2} y={svgH - 2} textAnchor="middle" fill="#9ca3af" fontSize="11">
              Coherence threshold C
            </text>
          </svg>
        </div>

        {/* Detail card */}
        {highlighted !== null && (
          <div className="card card-highlight" style={{ marginBottom: '1rem' }}>
            <h3>{approaches[highlighted].name}</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              {approaches[highlighted].method}
            </p>
            <p style={{ fontFamily: 'monospace', color: 'var(--color-accent-violet)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
              C = {approaches[highlighted].threshold.toFixed(2)} &nbsp;
              (asserted band {approaches[highlighted].range[0].toFixed(2)}&ndash;{approaches[highlighted].range[1].toFixed(2)}, not an uncertainty: nothing was measured)
            </p>
          </div>
        )}

        {highlighted === null && (
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center' }}>
            Tap or hover over an approach to see details. The dashed bars are asserted ranges, not uncertainties: nothing on this chart was measured.
          </p>
        )}

        <h2>The Convergence</h2>
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            The mean threshold across the {counted.length} approaches that exist is C = <strong>{(counted.reduce((s, a) => s + a.threshold, 0) / counted.length).toFixed(3)}</strong>{' '}
            (the &ldquo;phase transition&rdquo; row, hollow in the chart, is excluded: C(&rho;) has no critical point).
            In plain terms: every approach picks the midpoint of the output range. How tightly they cluster says nothing more, because
            the midpoint was the shared starting assumption, so this page no longer quotes a spread. (Until 2026-10-21 this line gave a
            root-mean-square spread about 0.50 of 0.010 and &ldquo;all within &#x00B1;0.03&rdquo;; a researcher simulated-visitor persona
            pointed out that a spread around a value fixed by definition reads like independent agreement. Until 2026-10-13 the
            non-existent row was also included: 8 approaches, 0.499 &#x00B1; 0.012.)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            <strong>Important:</strong> all 7 approaches (and the excluded phase-transition row) were developed within Synchronism and share the
            same tanh-based assumptions. Convergence on 0.50 is expected for any approach that picks
            the output-range midpoint of a [0,1)-bounded function &mdash; it does not constitute independent empirical evidence. Because the agreement
            is built in, it cannot tell a real threshold from a mathematical artifact.
            External calibration (e.g., mapping propofol-stage EEG power spectra to a computed C value)
            is required to distinguish these.
          </p>
        </div>

        <h2>Why the Convergence Is Not Evidence</h2>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><strong>C &#x2248; 0.50 is the output-range midpoint, and the seven estimates are one estimate.</strong> The convergence is forced by shared calibration — every approach keyed to the midpoint of [0,1) lands near 0.50 by construction, and none of the seven measures C independently. <em>Not</em> forced by the shape of C(&#x03C1;): at &#x03B3; = &frac12;, C = 0.50 is exactly the log-density inflection (C* = 1/(2&#x03B3;u*) &rarr; u* = 2), so the function <em>does</em> distinguish that value &mdash; see the corrected calibration caveat above. The circularity is the finding; the geometry is not. (gnosis-research Session 63&apos;s p&lt;0.0001 rejection concerned a different variable — SNARC salience, not C; see the correction banner above.)</li>
        </ul>
        <h2>What Would Still Falsify C(&#x03C1;)-Based Consciousness More Broadly</h2>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li>EEG/fMRI mapping establishing a C threshold at a different value than any of the 7 approaches predict</li>
          <li>Species with demonstrably different C thresholds at the same density</li>
          <li>A calibration protocol mapping IIT-Φ or EEG phase to the C-axis (does not exist yet)</li>
        </ul>
        <div style={{ background: 'rgba(56, 189, 248, 0.07)', border: '1px solid rgba(56, 189, 248, 0.25)', borderRadius: '0.375rem', padding: '0.75rem 1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginTop: '1rem' }}>
          <strong style={{ color: '#38bdf8' }}>The calibration target that already exists:</strong>{' '}
          &ldquo;no calibration procedure exists&rdquo; is true of the C-axis &mdash; but neuroscience
          does have an empirically validated consciousness-threshold measurement this page should name:
          the <strong>Perturbational Complexity Index</strong> (PCI, Casali et al. 2013), whose cutoff
          PCI* = 0.31 was validated on 150 subjects across wakefulness, sleep, anesthesia, and
          disorders of consciousness (Casarotto et al. 2016): it separated conscious from unconscious states in all 150 benchmark subjects,
          and detected consciousness in about 95% of minimally conscious patients (two different numbers, often merged). That makes the gap
          here <em>engageable, not just lamentable</em>: a C&rarr;PCI mapping would need (1) an
          operational rule computing C from TMS-EEG response data, and (2) a demonstration that the
          framework&apos;s predicted C threshold maps onto PCI* = 0.31 rather than being fit to it.
          Until someone attempts that mapping &mdash; or shows why none can exist &mdash; the
          consciousness sector&apos;s honest status is <em>untested against the one calibrated
          instrument available</em>, which is a sharper statement than &ldquo;no calibration
          exists.&rdquo; (Research-repo proposal: c_observable_calibration_gap.md.)
        </div>
      </section>

      <RelatedConcepts currentPath="/consciousness-demo" />
    </>
  );
}
