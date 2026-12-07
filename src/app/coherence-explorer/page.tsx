'use client';

import { useState, useMemo } from 'react';
import { gammaBand, gammaBandLabel } from '@/lib/gammaBands';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

function coherence(rho: number, gamma: number, rhoCrit: number): number {
  if (rho <= 0 || rhoCrit <= 0) return 0;
  return Math.tanh(gamma * Math.log(rho / rhoCrit + 1));
}

const PRESET_CAPTIONS: { g: number; short: string; label: string }[] = [
  { g: 0.046, short: 'γ = 0.05 · density fit (loses to MOND)', label: 'γ = 0.046 — the density version’s free fit to galaxies (its fitted knee is off this axis, so the drawn curve is not that fit; it lost, ΔBIC +2843). At this γ the rise spans about 13 powers of ten of density, more than this chart shows, so at the default ρ_crit the curve stops short of the C = 0.5 line.' },
  { g: 0.49, short: 'γ = 0.49 · galaxy fit', label: 'γ = 0.49 — the galaxy fit of the acceleration version (MOND there); drawn here for its shape only' },
  { g: 0.5, short: 'γ = ½ · MOND’s μ (if fed acceleration)', label: 'γ = ½ exactly — the same curve as MOND’s formula (MOND’s simple μ function; see note below)' },
  { g: 1.0, short: 'γ = 1 · start', label: 'γ = 1 — the starting value (display only)' },
  { g: 2.0, short: 'γ = 2 · original guess', label: 'γ = 2 — steep: the framework’s original guess (disfavoured on SPARC at about 2σ once each law gets its own M/L; not excluded)' },
];

export default function CoherenceExplorer() {
  // Default is the SPARC free-γ fit of the ACCELERATION-keyed law (≈0.49; the density-keyed free fit is 0.046), not the original γ=2 galaxy guess that
  // the site's own tests refuted — visitor 2026-07-30 (casual persona) found γ=2 as the
  // opening default confusing next to /core-idea's own "refuted" label for that value.
  // 2026-11-16 (casual visitor): default moved to γ = 1, a display value. 0.49 is the acceleration-keyed fit, and the page
  // had to explain that it does not describe the density curve drawn here; a beginner only needs to drag γ.
  const [gamma, setGamma] = useState(1.0);
  const [rhoCrit, setRhoCrit] = useState(1.0);
  const [logScale, setLogScale] = useState(true);

  const points = useMemo(() => {
    const pts: { x: number; y: number }[] = [];
    const steps = 200;
    for (let i = 0; i <= steps; i++) {
      const frac = i / steps;
      const rho = logScale
        ? Math.pow(10, -2 + frac * 6)
        : frac * rhoCrit * 20;
      const c = coherence(rho, gamma, rhoCrit);
      pts.push({ x: rho, y: c });
    }
    return pts;
  }, [gamma, rhoCrit, logScale]);

  const svgW = 600;
  const svgH = 300;
  const pad = { top: 20, right: 30, bottom: 40, left: 50 };
  const plotW = svgW - pad.left - pad.right;
  const plotH = svgH - pad.top - pad.bottom;

  const xMin = logScale ? -2 : 0;
  const xMax = logScale ? 4 : rhoCrit * 20;

  const pathD = useMemo(() => {
    return points.map((p, i) => {
      const xVal = logScale ? Math.log10(p.x) : p.x;
      const px = pad.left + ((xVal - xMin) / (xMax - xMin)) * plotW;
      const py = pad.top + (1 - p.y) * plotH;
      return `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)}`;
    }).join(' ');
  }, [points, logScale, xMin, xMax, plotW, plotH, pad.left, pad.top]);

  const band = gammaBand(gamma);
  const regime = band.id === 'collective' ? `${gammaBandLabel(gamma)}: many-body by γ = 2/√N_corr, yet C is lower here, the formula’s sign inversion` : gammaBandLabel(gamma);
  const regimeColor = band.color;

  return (
    <>
      <Breadcrumbs currentPath="/coherence-explorer" />
      <h1>Coherence Explorer</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem', maxWidth: '60ch' }}>
        <strong>What this toy is for:</strong> seeing the shape of the S-curve and what &#x03B3; does to it. It does
        not model any real material, and the density axis has no units. It opens at &#x03B3; = 1, a middle value picked for display, not a fitted number. <strong>One thing to try first:</strong> drag &#x03B3; up to 2 (the framework&apos;s original guess), then
        down to 0.5 and watch the S slide to the right and widen a little (its midpoint moves about sixfold in density; its rise
        widens from 1.3 to 1.9 dex). That is what happens when the curve is fitted
        to galaxies, and at &#x03B3; = &frac12; the curve has exactly the shape of MOND&apos;s formula (when it is fed acceleration instead of density), which is why the galaxy fit is not a new prediction.
      </p>

      {/* Badge moved below the intro 2026-11-21 (casual visitor: jargon before touching anything); label in plain words */}
      <ValidationBadge status="reparametrization" label="At one dial setting (γ = ½) this curve is a formula physics already had (MOND's, when fed acceleration; and, in the dark-energy sector, standard cosmology's Λ, the cosmological constant), so it is not new" />
      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div className="card" style={{ marginBottom: '1.5rem' }}>
          <svg viewBox={`0 0 ${svgW} ${svgH}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1.0].map(v => {
              const y = pad.top + (1 - v) * plotH;
              return (
                <g key={v}>
                  <line x1={pad.left} y1={y} x2={pad.left + plotW} y2={y} stroke="rgba(255,255,255,0.1)" />
                  <text x={pad.left - 8} y={y + 4} textAnchor="end" fill="#6b7280" fontSize="10">{v.toFixed(2)}</text>
                </g>
              );
            })}
            {/* C = 0.50 threshold */}
            <line
              x1={pad.left} y1={pad.top + 0.5 * plotH}
              x2={pad.left + plotW} y2={pad.top + 0.5 * plotH}
              stroke="#f59e0b" strokeDasharray="4 4" strokeWidth="1"
            />
            <text x={pad.left + plotW + 4} y={pad.top + 0.5 * plotH + 4} fill="#f59e0b" fontSize="9">C=0.50</text>
            {/* Axes */}
            <line x1={pad.left} y1={pad.top} x2={pad.left} y2={pad.top + plotH} stroke="#6b7280" />
            <line x1={pad.left} y1={pad.top + plotH} x2={pad.left + plotW} y2={pad.top + plotH} stroke="#6b7280" />
            {/* X axis label */}
            <text x={pad.left + plotW / 2} y={svgH - 4} textAnchor="middle" fill="#9ca3af" fontSize="11">
              {logScale ? 'log₁₀(ρ)' : 'ρ'}
            </text>
            {/* Axis anchors (visitor 2026-10-10, casual persona: "I can't tell where a galaxy, a gas or a solid would sit").
                The axis has no units, so the honest anchors are relative to the knee. */}
            {logScale && (() => {
              const kneeX = pad.left + ((Math.log10(rhoCrit) - xMin) / (xMax - xMin)) * plotW;
              return (
                <>
                  <text x={pad.left + 4} y={pad.top + plotH - 6} fill="#9ca3af" fontSize="8.5">&larr; sparse: far below the knee (at the archive knee a typical disc point sits ~10× below it; some bright centres cross it)</text>
                  <text x={pad.left + plotW - 4} y={pad.top + 12} textAnchor="end" fill="#9ca3af" fontSize="8.5">far above the knee: dense, parts act together &rarr;</text>
                  {kneeX > pad.left && kneeX < pad.left + plotW && (
                    <>
                      <line x1={kneeX} y1={pad.top} x2={kneeX} y2={pad.top + plotH} stroke="#9ca3af" strokeDasharray="2 3" strokeWidth="1" />
                      <text x={kneeX + 3} y={pad.top + plotH - 18} fill="#9ca3af" fontSize="8.5">&rho; = &rho;<tspan baselineShift="sub" fontSize="6.5">crit</tspan> (reference scale); C = {Math.tanh(gamma * Math.LN2).toFixed(2)} at this &#x03B3;</text>
                    </>
                  )}
                </>
              );
            })()}
            {/* Y axis label */}
            <text x={12} y={pad.top + plotH / 2} textAnchor="middle" fill="#9ca3af" fontSize="11" transform={`rotate(-90,12,${pad.top + plotH / 2})`}>
              C(ρ)
            </text>
            {/* Curve */}
            <path d={pathD} fill="none" stroke="#8b5cf6" strokeWidth="2.5" />
          </svg>
        </div>

        <p style={{ marginBottom: '1rem' }}>
          Adjust &#x03B3; and &#x03C1;<sub>crit</sub> to see how the coherence function
          C(&#x03C1;) = tanh(&#x03B3; &middot; ln(&#x03C1;/&#x03C1;<sub>crit</sub> + 1)) responds.
          The dashed amber line marks C = 0.50; the dotted knee marker (&#x03C1; = &#x03C1;<sub>crit</sub>) is <em>not</em> where C = 0.5 &mdash; the curve&apos;s value there depends on &#x03B3; (its label shows it).
        </p>

        {/* Orientation line above the sliders (visitor 2026-09-23: beginners met the γ default with no frame). */}
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
          <strong>Before you drag:</strong> &#x03B3; is a shape dial. Drag it and watch the S change; that is all this toy shows.
          No setting here is one the framework predicts. The buttons are values the site discusses; what each one was fitted to is in the
          note below the sliders. All the &#x03B3; values in use, with their variables: <Link href="/glossary#which-c-which-gamma" style={{ color: 'var(--color-accent-blue)' }}>Which C? Which &#x03B3;?</Link>
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="card">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <strong>&#x03B3;, how wide the switch is</strong> = <span style={{ fontFamily: 'monospace', color: 'var(--color-accent-violet)' }}>{gamma < 0.1 ? gamma.toFixed(3) : gamma.toFixed(2)}</span>
              {gamma > 0 && <span title="Width of the rise from C = 0.1 to C = 0.9, in decades of density (1 dex = a factor of 10). Above γ ≈ 1 it barely shrinks; more γ mostly moves the rise to lower density." style={{ color: 'var(--color-text-muted)', fontSize: '0.8em' }}> &middot; width {Math.log10((Math.exp(Math.atanh(0.9) / gamma) - 1) / (Math.exp(Math.atanh(0.1) / gamma) - 1)).toFixed(2)} dex <span style={{ color: 'var(--color-text-muted)' }}>(the rise from 10% to 90% takes a {(() => { const w = Math.log10((Math.exp(Math.atanh(0.9) / gamma) - 1) / (Math.exp(Math.atanh(0.1) / gamma) - 1)); return w < 3 ? `${Math.round(Math.pow(10, w))}×` : `10^${w.toFixed(0)}×`; })()} increase in density)</span></span>}
            </label>
            <input
              type="range" min="0.01" max="4.0" step="0.01" value={gamma}
              onChange={e => setGamma(parseFloat(e.target.value))}
              style={{ width: '100%' }}
            />
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
              {PRESET_CAPTIONS.map(p => (
                <button key={p.g} type="button" onClick={() => setGamma(p.g)} title={p.label}
                  style={{ fontSize: '0.72rem', padding: '0.2rem 0.5rem', borderRadius: '0.3rem', cursor: 'pointer',
                    border: `1px solid ${Math.abs(gamma - p.g) < 0.005 ? '#8b5cf6' : 'var(--color-border)'}`,
                    background: Math.abs(gamma - p.g) < 0.005 ? 'rgba(139,92,246,0.18)' : 'transparent',
                    color: 'var(--color-text-secondary)' }}>
                  {p.short}
                </button>
              ))}
            </div>
            {/* 2026-11-24: short button labels, long explanation as a caption after clicking (casual simulated-visitor persona). */}
            {(() => { const sel = PRESET_CAPTIONS.find(p => Math.abs(gamma - p.g) < 0.005); return sel ? (
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', marginTop: '0.3rem' }}>{sel.label}</p>
            ) : null; })()}
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', marginTop: '0.3rem' }}>
              <strong>Why two galaxy buttons?</strong> 0.05 is what you get when this density curve is fitted to galaxies, and it lost.
              0.49 is the fit when the same curve is fed acceleration instead of density, and then it is MOND&apos;s curve.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.72rem', marginTop: '0.3rem' }}>
              Presets are values of &#x03B3; the site discusses, not physical systems: the density axis has no units, so no
              preset puts you &ldquo;at&rdquo; a galaxy, a metal, or a brain. For named systems via N<sub>corr</sub>, use the{' '}
              <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Calculator</Link>.
            </p>
            <p style={{ color: regimeColor, fontSize: '0.8rem', marginTop: '0.25rem' }}>{regime} <span style={{ color: 'var(--color-text-muted)' }}>(label from the audited-negative N<sub>corr</sub> map, whose sign is inverted; see the caveat above)</span></p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.15rem' }}>
              Higher &#x03B3; = the rise starts earlier (at lower density) and narrows a little: the 10&ndash;90% width goes from 1.93 dex at &#x03B3; = 0.49 to 1.33 dex at &#x03B3; = 2 and 1.20 dex at &#x03B3; = 10, approaching 1.17 dex as &#x03B3; grows without bound, so no setting makes it abrupt. Lower &#x03B3; = a slower fade spread over more factors of ten. (The framework also wrote &#x03B3; = 2/&#x221A;N<sub>corr</sub>, which would make <em>more</em> correlated systems <em>gentler</em>. That runs backwards against real condensed-matter physics and is audited-negative; see the <a href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Calculator</a>. Treat &#x03B3; here as a shape dial only.)
            </p>
            <details style={{ marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer', fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>For physicists: which &#x03B3; belongs to which curve (the button values, their fits, and why they fail)</summary>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.15rem' }}>
              The 0.49 button is the value SPARC galaxy data prefer when the <em>acceleration-keyed</em> version
              is fit freely (0.489). The <em>density-keyed</em> version &mdash; the one this tool&apos;s &#x03C1;/&#x03C1;<sub>crit</sub> axis
              draws &mdash; fit freely to SPARC runs to &#x03B3; = 0.046 instead: the fit keeps only a weak density response (boost &prop; &#x03C1;<sup>&minus;0.10</sup>, with its knee fitted at 4.4&times;10<sup>&minus;6</sup> M<sub>&#x2609;</sub>/pc&sup3;, below every disc; it beats a constant boost by &Delta;BIC +945, so the fit&apos;s response is weak, not off; that response is g<sub>bar</sub>&apos;s, not density&apos;s: at fixed g<sub>bar</sub>, local density adds nothing (partial slope +0.003, 95% CI &minus;0.022 to +0.027), and a model that never sees &#x03C1; reproduces the data&apos;s density slope to 0.2%, explorer 2026-11-04)
              (see <Link href="/core-idea#density-fit" style={{ color: 'var(--color-accent-blue)' }}>Core Idea</Link>).
              &#x03B3; = 2 was the framework&apos;s original galaxy guess &mdash; refuted (drag the slider up to see it).
              <strong style={{ color: '#f87171' }}> The 0.49 value is dead on two fronts, not one:</strong>{' '}
              &#x03B3; &#x2248; 0.49 reproduces MOND on SPARC <em>and</em> fails the Cassini Solar-System bound. Desmond, Hees &amp;
              Famaey 2024 (MNRAS 530, 1781) exclude MOND&apos;s simple &#x03BC; at 8.7&#x03C3; fiducial (1.9&#x03C3; with M/L freedom and bulge
              galaxies removed). They tested MOND&apos;s functions, not this compander: the simple &#x03BC; is this curve at &#x03B3; = &frac12; exactly,
              with a<sub>0</sub>&prime; rescaled, and 0.49 sits inside SPARC&apos;s error (&plusmn;0.11) of &frac12;, so the transfer to 0.49 is this site&apos;s, not
              theirs (TEST-25 on <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link>). This site&apos;s own run on the compander, calibrated against both published
              analyses (2026-11-28), gives 11&ndash;14&#x03C3; with bulges kept, and 7&#x03C3; at &#x03B3; = 2 and 5.5&#x03C3; at &#x03B3; = 3 with bulges removed and M/L free.
              The family has a sharpness ceiling (&mu; = tanh as &#x03B3; &rarr; &infin;, still 2.2&#x03C3;), which MOND&apos;s sharper members do not share.
              (Until 2026-11-30 this said 14.5&ndash;19.3&#x03C3; with M/L pinned, and that passing needs a disc M/L more than twice stellar values; both came from an
              older likelihood without distance or inclination nuisances.)
              At the &#x03B3; galaxies prefer the bound fails; and once a<sub>0</sub> is taken from SPARC at each &#x03B3;, no &#x03B3; up to 3 passes Cassini (an earlier scan with a<sub>0</sub> held fixed had &#x03B3; &#x2273; 1.5 passing; corrected 2026-11-06). And the S-shape you see is a property of the log axis: with the density-keyed
              knee at &#x03C1;<sub>crit</sub> = 0.029&middot;V&sup2; (the units hybrid, not the archive&apos;s 0.028&middot;V<sup>0.5</sup>, at which the median is 0.0975 and 45 of 122 galaxies have points above the knee; explorer 2026-11-13), SPARC samples x = &#x03C1;/&#x03C1;<sub>crit</sub> at a median of ~7&times;10<sup>&minus;5</sup>,
              where C = &#x03B3;x to 1.8% at worst (0.22&times; the data&apos;s precision on C) &mdash; a straight line. This tool
              cannot show that regime: its log axis stops at x = 10<sup>&minus;3</sup> and on the linear axis x &lt; 10<sup>&minus;3</sup> is 1/20,000 of the width, so
              read the straight-line statement from the numbers, not the chart (explorer measurement 2026-09-03). The free density fit puts the knee elsewhere: at 4.4&times;10<sup>&minus;6</sup> M<sub>&#x2609;</sub>/pc&sup3;, below every disc, so its discs sit at x ~ 10&sup3;&ndash;10&#x2075; in the log regime, not the linear one, where C runs about 0.31&ndash;0.49 and &#x03B3; and &#x03C1;<sub>c</sub> are separately identified. (The page opened at &#x03B3; = 0.49 until 2026-11-16; it now opens at a display value of 1.)
            </p>
            <p style={{ color: '#fbbf24', fontSize: '0.75rem', marginTop: '0.35rem', borderLeft: '2px solid rgba(245,158,11,0.6)', paddingLeft: '0.5rem' }}>
              <strong>Two models, one curve (added 2026-09-06).</strong> &ldquo;&#x03B3; &#x2248; 0.49 fits SPARC and fails
              Cassini&rdquo; is a fact about the <em>acceleration-keyed</em> branch, x = g<sub>obs</sub>/a<sub>0</sub>&prime;
              (the compander used as an implicit interpolating function and solved for g<sub>obs</sub>; see{' '}
              <Link href="/galaxy-rotation" style={{ color: '#fbbf24' }}>Galaxy Rotation</Link>).
              &ldquo;SPARC sits at x ~ 7&times;10<sup>&minus;5</sup> where C = &#x03B3;x&rdquo; is a fact about the units-hybrid knee of the{' '}
              <em>density-keyed</em> branch, x = &#x03C1;/&#x03C1;<sub>crit</sub>. The slider draws one curve; the site&apos;s
              galaxy numbers come from two different arguments of it, and no single model both fits the RAR and is linear
              over all of SPARC. The two are compared head-to-head on{' '}
              <Link href="/coherence-function" style={{ color: 'var(--color-accent-blue)' }}>The Coherence Function</Link>{' '}
              (density-keyed loses at &#x0394;BIC +2843).
            </p>
            <details style={{ color: 'var(--color-text-muted)', fontSize: '0.72rem', margin: '0.2rem 0 0 0.5rem' }}>
              <summary style={{ cursor: 'pointer' }}>Revision note</summary>
              The caption above led with &ldquo;fails the Cassini Solar-System bound at ~18&#x03C3;&rdquo;; it then led with the published 8.7&#x03C3; as &ldquo;the figure to quote&rdquo;, saying the in-house number was larger only because 2,807 points were treated as independent. Until 2026-11-27 it also credited the 8.7&#x03C3; to &#x03B3; &#x2248; 0.49 directly; DHF tested MOND&apos;s functions, and the in-house spread is an M/L-prior effect (researcher simulated-visitor persona, 2026-11-27). This box wrote the acceleration-keyed branch as x = g<sub>bar</sub>/a<sub>0</sub>; the SPARC fit that gives &#x03B3; &#x2248; 0.49 keys on g<sub>obs</sub> implicitly (explicit g<sub>bar</sub> keying is the floored TEST-09/10 form).
            </details>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', marginTop: '0.35rem', borderLeft: '2px solid rgba(139,92,246,0.6)', paddingLeft: '0.5rem' }}>
              <strong style={{ color: '#a78bfa' }}>What &#x03B3; = &frac12; shows:
              MOND.</strong> Set &#x03B3; = 1/2 exactly and the compander collapses algebraically to
              C(x) = x/(x+2) = &#x03BC;<sub>simple</sub>(x/2) &mdash; MOND&apos;s simple interpolating function,
              the factor of 2 absorbed by the fitted &#x03C1;<sub>crit</sub>. SPARC&apos;s fits (0.489 &plusmn; 0.11 with M/L frozen; centres 0.58&ndash;0.62 when M/L, distance and inclination are refit per galaxy, 95% ranges about 0.43&ndash;0.95) are consistent with that
              point, and equally with McGaugh&apos;s empirical galaxy formula, which this template matches at &#x03B3; &#x2248; 0.595 (explorer 2026-11-15). So the fitted curve is a known MOND-family function, not an alternative to one.
            </p>
            </details>
            {gamma > 1.5 && (
              <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.75rem', marginTop: '0.25rem' }}>
                N<sub>corr</sub> = {(4 / (gamma * gamma)).toFixed(1)} &mdash; mean-field approximation weakens as N<sub>corr</sub> approaches 1
              </p>
            )}
          </div>
          <div className="card">
            <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
              <strong>Reference density &mdash; saturation knee</strong> (&#x03C1;<sub>crit</sub>) = <span style={{ fontFamily: 'monospace', color: 'var(--color-accent-blue)' }}>{rhoCrit.toFixed(2)}</span>
            </label>
            <input
              type="range" min="0.01" max="10.0" step="0.01" value={rhoCrit}
              onChange={e => setRhoCrit(parseFloat(e.target.value))}
              style={{ width: '100%' }}
            />
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.25rem' }}>
              Lower &#x03C1;<sub>crit</sub> moves the whole curve left, and higher moves it right. It sets the scale, not the shape, and it does not mark a transition.
            </p>
            <details style={{ marginTop: '0.4rem' }}>
            <summary style={{ cursor: 'pointer', fontSize: '0.78rem', color: 'var(--color-text-secondary)' }}>For physicists: why this slider carries no shape information, and where C = 0.5 sits</summary>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.75rem', marginTop: '0.25rem', borderLeft: '2px solid rgba(139,92,246,0.6)', paddingLeft: '0.5rem' }}>
              <strong style={{ color: '#a78bfa' }}>This slider carries no shape information &mdash; and that is the
              point (added 2026-08-08).</strong> C depends on &#x03C1; and &#x03C1;<sub>crit</sub> only through the
              single ratio x = &#x03C1;/&#x03C1;<sub>crit</sub>, <em>exactly</em>, not just asymptotically. On the
              log axis this slider therefore performs a rigid horizontal translation by
              &minus;log<sub>10</sub>&#x03C1;<sub>crit</sub> and changes nothing about the curve&apos;s shape:
              the tool is a <strong>one-parameter family plus a pan control</strong>, presented as two parameters.
              That is not a UI nit, but it is not a &#x03B3;&#x2194;&#x03C1;<sub>crit</sub> degeneracy either (corrected 2026-09-29): a pan and a shape parameter are separately identifiable once data cross the knee, and
              SPARC does identify the shape (&#x03B3; = 2 and &#x03B3; = 0.489 differ by ΔBIC 184 with a&#x2080;&prime; profiled in both).
              What the galaxy fit cannot do is tell its shape from MOND&apos;s: the identified shape near &#x03B3; = &frac12; <em>is</em> the
              simple &#x03BC;, and in the deep regime only the combination &#x03B3;/a&#x2080;&prime; is measured. Read the abscissa as
              log<sub>10</sub>(&#x03C1;/&#x03C1;<sub>crit</sub>) &mdash; dimensionless &mdash; and the pan is
              the only thing this slider can express.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.15rem' }}>
              <strong>Note:</strong> &#x03C1;<sub>crit</sub> is a <em>saturation knee</em>, not a critical density
              in the phase-transition sense. At &#x03C1; = &#x03C1;<sub>crit</sub> and the current
              &#x03B3; = {gamma < 0.1 ? gamma.toFixed(3) : gamma.toFixed(2)}, C = tanh({gamma < 0.1 ? gamma.toFixed(3) : gamma.toFixed(2)}&middot;ln2) &#x2248;{' '}
              {Math.tanh(gamma * Math.LN2).toFixed(3)} — the &ldquo;+1&rdquo; regulator inside the ln breaks
              sigmoid symmetry, so &#x03C1;<sub>crit</sub> is not the curve&apos;s midpoint.
              The C = 0.50 midpoint sits at &#x03C1; &#x2248;{' '}
              <strong>{(Math.exp(Math.atanh(0.5) / gamma) - 1).toPrecision(3)}&middot;&#x03C1;<sub>crit</sub></strong>.
              {' '}<em>This offset is &#x03B3;-dependent and moves as you drag the slider</em> (corrected
              2026-07-27 — this note used to quote the &#x03B3;=2 value 0.32 as if it were a general
              property, which goes wrong the moment the slider it accompanies is touched: at the
              SPARC-preferred &#x03B3; = 0.49 the midpoint is at 2.07&middot;&#x03C1;<sub>crit</sub>,
              i.e. <em>above</em> the knee).
            </p>
            </details>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '1rem' }}>
          <button
            onClick={() => setLogScale(!logScale)}
            style={{
              background: logScale ? 'var(--color-accent-violet)' : 'transparent',
              color: logScale ? '#fff' : 'var(--color-text-secondary)',
              border: '1px solid var(--color-accent-violet)',
              borderRadius: '4px',
              padding: '0.25rem 0.75rem',
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            Log scale
          </button>
          <button
            onClick={() => setLogScale(!logScale)}
            style={{
              background: !logScale ? 'var(--color-accent-violet)' : 'transparent',
              color: !logScale ? '#fff' : 'var(--color-text-secondary)',
              border: '1px solid var(--color-accent-violet)',
              borderRadius: '4px',
              padding: '0.25rem 0.75rem',
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            Linear scale
          </button>
        </div>

        <h2>Key Values</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>C(&#x03C1;<sub>crit</sub>)</p>
            <p style={{ fontFamily: 'monospace', fontSize: '1.2rem' }}>
              {coherence(rhoCrit, gamma, rhoCrit).toFixed(4)}
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>C(10&#x03C1;<sub>crit</sub>)</p>
            <p style={{ fontFamily: 'monospace', fontSize: '1.2rem' }}>
              {coherence(rhoCrit * 10, gamma, rhoCrit).toFixed(4)}
            </p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>C(100&#x03C1;<sub>crit</sub>)</p>
            <p style={{ fontFamily: 'monospace', fontSize: '1.2rem' }}>
              {coherence(rhoCrit * 100, gamma, rhoCrit).toFixed(4)}
            </p>
          </div>
        </div>

        {/* 2026-12-06: the explanation cards moved below the controls (all four simulated-visitor personas: ~2,000 words before the slider). */}
        <h2 style={{ marginTop: '2rem' }}>What the curve means</h2>
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-violet)' }}>
          <h3 style={{ marginBottom: '0.5rem' }}>What is coherence?</h3>
          <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.95rem', marginBottom: '0.75rem', fontStyle: 'italic' }}>
            Coherence &#x2248; 0 is like a crowd of strangers in a plaza &mdash; everyone moving independently, no shared rhythm.
            Coherence &#x2248; 1 is like a marching band &mdash; everyone in lockstep.
            This curve shows how a system transitions between the two as density increases.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
            This tool plots the coherence function &mdash; the single equation at the heart of Synchronism.
            It takes a density (&#x03C1;) and returns a coherence value between 0 (sparse/independent)
            and 1 (dense/collective).
          </p>
          <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
            After trying &#x03B3;, move &#x03C1;<sub>crit</sub>: it slides the curve sideways without changing its shape.
          </p>
          <details style={{ marginBottom: '0.25rem' }}>
          <summary style={{ cursor: 'pointer', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            For physicists: what the formula gets wrong, the &#x03B3; regimes, and the fine print
          </summary>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem', marginTop: '0.5rem', padding: '0.5rem 0.75rem', background: 'rgba(139,92,246,0.07)', borderRadius: '0.375rem', borderLeft: '2px solid rgba(139,92,246,0.4)' }}>
            <strong>What this shows / what it gets wrong:</strong> the tool shows how the curve&apos;s
            shape responds to its two settings, &#x03B3; and &#x03C1;<sub>crit</sub> (density is the axis, not a setting) &mdash; that part is faithful. What the formula gets
            wrong, and you should know before sliding: the &#x03B3; = 2/&#x221A;N<sub>corr</sub> sharpness
            rule runs <em>backwards</em> against real condensed-matter physics (the most correlated
            systems get the flattest curves; real BCS transitions are among nature&apos;s sharpest), and
            the &#x201C;&#x03C1;<sub>crit</sub>&#x201D; slider marks a <em>saturation knee</em>, not the
            curve&apos;s midpoint &mdash; at &#x03C1;<sub>crit</sub> and &#x03B3; = 2 the curve already reads
            C &#x2248; 0.88, and the true C = 0.5 midpoint sits near 0.32&#x00B7;&#x03C1;<sub>crit</sub>.
            Both numbers are &#x03B3;-specific: the live readout by the &#x03C1;<sub>crit</sub> slider
            recomputes them as you drag &#x03B3;. Details in the caveats below.
          </p>
          <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem', padding: '0.5rem 0.75rem', background: 'rgba(239,68,68,0.06)', borderRadius: '0.375rem', borderLeft: '2px solid rgba(239,68,68,0.4)' }}>
            <strong>&#x26A0; Terminology note for physicists:</strong> &ldquo;Coherence&rdquo; here means <em>density-driven collective ordering</em> (C&nbsp;&#x2248;&nbsp;0 = sparse/independent; C&nbsp;&#x2248;&nbsp;1 = dense/collective). It is a <em>different quantity</em> from <strong>quantum phase coherence</strong> as used in condensed-matter physics (off-diagonal long-range order), not its opposite: the two axes are orthogonal. Macroscopic quantum states show why &mdash; BEC/BCS condensates are simultaneously quantum-coherent <em>and</em> collective. That this equation nonetheless places them at low C (their large N<sub>corr</sub> flattens the curve through &#x03B3; = 2/&#x221A;N<sub>corr</sub>) is a property of that audited-negative, sign-inverted &#x03B3; map, not a sign that the two quantities run against each other.
            <details style={{ marginTop: '0.35rem' }}>
              <summary style={{ cursor: 'pointer' }}>Revision note</summary>
              This note previously called site coherence &ldquo;<em>anti-correlated</em> with quantum phase coherence&rdquo; and, two sentences later, &ldquo;orthogonal&rdquo;; this note and the paragraph above it also labelled C&nbsp;&#x2248;&nbsp;0 &ldquo;quantum-like&rdquo; and C&nbsp;&#x2248;&nbsp;1 &ldquo;classical-like.&rdquo; Only &ldquo;orthogonal&rdquo; is defensible (condensates are both quantum-coherent and collective), so the anti-correlation wording and the quantum/classical labels were removed.
            </details>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
            <strong>&#x03B3;</strong> = 2/&#x221A;N<sub>corr</sub> was proposed as the transition sharpness. What it actually sets is the
            initial slope (C &#x2248; &#x03B3;x at low density), how fast C approaches 1 and, below &#x03B3; &asymp; 1, the width of the switch (in dex, where 1 dex = a factor of 10 in density: 13 dex at &#x03B3; = 0.046, 1.9 at &frac12;); for &#x03B3; above ~1 it mostly moves the knee
            (toward 0.77&nbsp;&#x03C1;<sub>crit</sub>/&#x03B3; as &#x03B3; grows, from 2u&nbsp;tanh&nbsp;u = 1; that asymptote is 13% low at &#x03B3; = 1 and 7% low at &#x03B3; = 2, against the exact inflection at 0.89 and 0.42&nbsp;&#x03C1;<sub>crit</sub>; corrected 2026-11-13 from 15% and 8%. In this sentence &ldquo;knee&rdquo; means the inflection point of C on a log-density axis, which at &#x03B3; &asymp; &frac12; sits near 2&#x03C1;<sub>crit</sub>, close to the C = 0.5 point; the chart&apos;s dotted marker is &#x03C1; = &#x03C1;<sub>crit</sub>, and &rho;<sub>crit</sub> itself is a reference scale, not the half-way point: C(&#x03C1;<sub>crit</sub>) = tanh(&#x03B3; ln 2), 0.60 at the default &#x03B3; = 1 and 0.33 at the fitted &#x03B3; &#x2248; 0.49) rather than sharpening it, so it trades off against &#x03C1;<sub>crit</sub>{' '}
            (<a href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>derivation</a>; added 2026-10-23).
            High &#x03B3; (&gt; 1.4, small N<sub>corr</sub>) = <em>single-particle / uncorrelated</em> regime (ideal gases, free atoms);
            &#x03B3; &#x2248; 1 = where the archive&apos;s fitted chemistry &#x03B3; values cluster &mdash; nothing in C(&#x03C1;) singles it out (<a href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Boundary</a>, retracted 2026-08-09);
            low &#x03B3; (&lt; 0.6, large N<sub>corr</sub>) = <em>many particles moving together</em> (BEC, superconductors, superfluids) &mdash; which does <strong>not</strong> mean C near 1: low &#x03B3; gives <em>low</em> C at any plottable density (see &ldquo;What to notice&rdquo; below).
            Note: these labels come only through &#x03B3; = 2/&#x221A;N<sub>corr</sub>, the relation this page&apos;s caveat below calls sign-inverted, so under that inversion they point the wrong way (flagged 2026-10-22). They describe the <em>number of correlated degrees of freedom</em>, not the standard quantum/classical distinction — BEC and BCS superconductors appear in the &ldquo;collective&rdquo; basin, which is correct (they have large N<sub>corr</sub>).
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.5rem', padding: '0.5rem 0.75rem', background: 'rgba(239,68,68,0.06)', borderRadius: '0.375rem', borderLeft: '2px solid rgba(239,68,68,0.4)' }}>
            <strong>&#x26A0; Sign-inversion caveat:</strong> &#x03B3; = 2/&#x221A;N<sub>corr</sub> is <em>structurally
            inverted</em> relative to real condensed-matter physics — more correlation (larger N<sub>corr</sub>) gives a{' '}
            <em>smaller</em> &#x03B3;, i.e. a <em>flatter</em> transition, assigning the flattest curve to BCS
            superconductors (which have a sharp real T<sub>c</sub>) and the sharpest curve to an ideal gas (which has
            no real phase transition). See the{' '}
            <a href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Calculator</a>{' '}
            for the full sign-inversion accounting.
          </p>
          <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.85rem' }}>
            <strong>What to notice:</strong> Move &#x03B3; from 2.0 downward and watch the curve slide right and widen.
            Nothing special happens to the curve at &#x03B3; &#x2248; 1: it is
            not a steepness extremum, and the old label placing chemistry and biology at a &#x03B3; &#x2248; 1 boundary was
            retracted on <a href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Boundary</a> (chemistry
            &#x03B3; values were fitted there; no biology placement follows from C). Notice also the two presets
            &#x03B3; = 0.49 (&ldquo;galaxy fit&rdquo;) and &#x03B3; = &frac12; (&ldquo;same curve as MOND&rdquo;): they are almost the same
            number because the free galaxy fit lands on MOND&apos;s curve. That is why the fit is not a new prediction. (The slope is actually largest at &#x03C1; = 0 on a linear
            &#x03C1; axis; on a log axis, the peak slope grows as &#x03B3; <em>increases</em> &mdash;
            e.g. peak dC/d(ln&#x03C1;) &#x2248; 0.375 at &#x03B3;=2 vs exactly 0.25 at &#x03B3;=0.5, i.e.
            per decade on this chart&apos;s log&#x2081;&#x2080; axis &#x2248; 0.86 vs &#x2248; 0.58 (multiply by ln&nbsp;10
            &#x2248; 2.303) &mdash; consistent with &#x03B3;=2 being the sharpest curve. Corrected 2026-09-15: these
            were per-e-fold values labelled per decade.)
            The slider goes down to &#x03B3; = 0.01: on the canonical ladder BEC sits near
            &#x03B3; &#x2248; 2&#xD7;10<sup>&#x2212;3</sup> (N<sub>corr</sub> = 10<sup>6</sup>) and BCS
            superconductors near &#x03B3; &#x2248; 6&#xD7;10<sup>&#x2212;4</sup>{' '}
            (N<sub>corr</sub> = 10<sup>7</sup>) &mdash; both below the slider&apos;s floor (use the{' '}
            <a href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Calculator</a>{' '}
            to reach those regimes). At very low &#x03B3; the curve is nearly flat <em>near C&nbsp;=&nbsp;0</em> &mdash; a very
            long, gentle ramp. At &#x03B3; = 0.01, C is still only 0.23 at 10<sup>10</sup>&times;&#x03C1;<sub>crit</sub>,
            and reaching C = 0.5 takes ~10<sup>24</sup>&times;. <strong>Turning &#x03B3; down lowers C</strong> over any
            density range you can plot, even though the &ldquo;many correlated particles&rdquo; label above sounds like
            the opposite.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            <strong>Why &#x03B3; is decoupled from N<sub>corr</sub> here:</strong> This tool sets &#x03B3;
            directly to explore how curve shape depends on &#x03B3;, independently of any
            physical system. The relationship &#x03B3; = 2/&#x221A;N<sub>corr</sub> links &#x03B3; to
            real systems &mdash; use the{' '}
            <a href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; Calculator</a>{' '}
            to enter a physical N<sub>corr</sub> and see where a real system lands.
          </p>
          </details>
        </div>

        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.2)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.88rem' }}>
          <strong>What the symbols do, in plain language:</strong>
          <ul style={{ marginTop: '0.5rem', marginBottom: 0, color: 'var(--color-text-secondary)' }}>
            <li><strong>ln(x)</strong> — logarithm: it compresses huge ranges into small ones. A density 1,000× bigger becomes only ~7 units bigger inside the equation (natural log); on this chart&apos;s base-10 axis the same jump is 3 gridlines. The compression does <em>not</em> let one curve span quantum to cosmic scales: at any sharp γ the tanh saturates within ~1.6 decades of the knee, which is why the &ldquo;80 orders of magnitude&rdquo; unification was refuted (Session 633; corrected here 2026-09-14).</li>
            <li><strong>tanh(u)</strong> — the &ldquo;S-curve&rdquo; shape. At u = 0 it returns 0; as u grows it rises, steeply at first, and levels off toward 1. Here u = &#x03B3; ln(1 + &#x03C1;/&#x03C1;<sub>crit</sub>) is never negative, so C always runs from 0 (no density) to 1 (very dense). Think of a dimmer whose response &#x03B3; sets: gradual at &#x03B3; &#x2248; &frac12;, steeper at large &#x03B3;.</li>
            <li><strong>&#x03B3;</strong> — small &#x03B3; = a long gentle ramp; above &#x03B3; &asymp; 1, more &#x03B3; mostly slides the curve left and narrows it only a little. No &#x03B3; makes the rise sudden: the 10&ndash;90% width is 1.50 dex at &#x03B3; = 1, 1.33 at 2 and 1.20 at 10, and never goes below 1.17 dex, its limit as &#x03B3; grows without bound (see the readout). That floor comes from the +1 in ln(1 + &#x03C1;/&#x03C1;<sub>crit</sub>), not from tanh (<a href="/coherence-function#what-the-template-forbids" style={{ color: 'var(--color-accent-blue)' }}>why</a>). <strong>Warning first:</strong> the framework&apos;s rule for <em>which</em> material gets which &#x03B3; (&#x03B3; = 2/&radic;N<sub>corr</sub>: free atoms &rarr; 2, superconductors &rarr; ~6×10⁻⁴) runs backwards against real condensed-matter physics, where superconductors switch on abruptly. So treat this tool as a shape toy for learning the curve, not a map of real materials (details further down).</li>
            <li><strong>&#x03C1;<sub>crit</sub></strong> — the density where the dimensionless argument x = &#x03C1;/&#x03C1;<sub>crit</sub> equals 1; a reference point set by fitting, not a physical critical point and <em>not</em> the curve&apos;s midpoint: C(&#x03C1;<sub>crit</sub>) = tanh(&#x03B3; ln 2) is &#x03B3;-dependent (0.327 at &#x03B3; = 0.49, 0.60 at &#x03B3; = 1, 0.88 at &#x03B3; = 2 &mdash; the three values printed on three pages of this site are all correct, at those three &#x03B3;).</li>
          </ul>
        </div>
      </section>

      <RelatedConcepts currentPath="/coherence-explorer" />
    </>
  );
}
