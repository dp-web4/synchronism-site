'use client';

import { useState, useMemo } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { couplingCoherence, hillSigmoid } from '@/lib/equations';

// Experimental data: mean C(p) from 900 simulation runs (45 levels × 20 reps)
const DATA = [
  { p: 0.000, C: 0.339, conv: 0.209, corr: 0.550 },
  { p: 0.005, C: 0.413, conv: 0.301, corr: 0.568 },
  { p: 0.010, C: 0.459, conv: 0.351, corr: 0.601 },
  { p: 0.015, C: 0.509, conv: 0.414, corr: 0.627 },
  { p: 0.020, C: 0.528, conv: 0.432, corr: 0.646 },
  { p: 0.025, C: 0.573, conv: 0.490, corr: 0.672 },
  { p: 0.030, C: 0.580, conv: 0.490, corr: 0.688 },
  { p: 0.035, C: 0.618, conv: 0.545, corr: 0.702 },
  { p: 0.040, C: 0.619, conv: 0.538, corr: 0.712 },
  { p: 0.045, C: 0.642, conv: 0.578, corr: 0.713 },
  { p: 0.050, C: 0.661, conv: 0.595, corr: 0.735 },
  { p: 0.055, C: 0.671, conv: 0.620, corr: 0.727 },
  { p: 0.060, C: 0.677, conv: 0.615, corr: 0.746 },
  { p: 0.065, C: 0.689, conv: 0.644, corr: 0.738 },
  { p: 0.070, C: 0.697, conv: 0.642, corr: 0.758 },
  { p: 0.075, C: 0.713, conv: 0.680, corr: 0.750 },
  { p: 0.080, C: 0.722, conv: 0.680, corr: 0.767 },
  { p: 0.085, C: 0.727, conv: 0.698, corr: 0.759 },
  { p: 0.090, C: 0.733, conv: 0.694, corr: 0.773 },
  { p: 0.095, C: 0.746, conv: 0.729, corr: 0.765 },
  { p: 0.100, C: 0.754, conv: 0.726, corr: 0.784 },
  { p: 0.120, C: 0.773, conv: 0.753, corr: 0.795 },
  { p: 0.140, C: 0.800, conv: 0.792, corr: 0.808 },
  { p: 0.160, C: 0.818, conv: 0.825, corr: 0.812 },
  { p: 0.180, C: 0.823, conv: 0.834, corr: 0.813 },
  { p: 0.200, C: 0.837, conv: 0.853, corr: 0.822 },
  { p: 0.220, C: 0.850, conv: 0.874, corr: 0.828 },
  { p: 0.240, C: 0.855, conv: 0.882, corr: 0.830 },
  { p: 0.260, C: 0.860, conv: 0.892, corr: 0.830 },
  { p: 0.280, C: 0.868, conv: 0.900, corr: 0.838 },
  { p: 0.300, C: 0.872, conv: 0.904, corr: 0.843 },
  { p: 0.350, C: 0.881, conv: 0.919, corr: 0.845 },
  { p: 0.400, C: 0.893, conv: 0.932, corr: 0.856 },
  { p: 0.450, C: 0.895, conv: 0.943, corr: 0.850 },
  { p: 0.500, C: 0.899, conv: 0.951, corr: 0.851 },
  { p: 0.550, C: 0.902, conv: 0.957, corr: 0.851 },
  { p: 0.600, C: 0.907, conv: 0.960, corr: 0.858 },
  { p: 0.650, C: 0.907, conv: 0.960, corr: 0.857 },
  { p: 0.700, C: 0.918, conv: 0.972, corr: 0.868 },
  { p: 0.750, C: 0.917, conv: 0.978, corr: 0.860 },
  { p: 0.800, C: 0.921, conv: 0.987, corr: 0.860 },
  { p: 0.850, C: 0.929, conv: 0.987, corr: 0.874 },
  { p: 0.900, C: 0.929, conv: 0.988, corr: 0.873 },
  { p: 0.950, C: 0.933, conv: 0.995, corr: 0.875 },
  { p: 1.000, C: 0.937, conv: 0.997, corr: 0.881 },
];

// Fit parameters from scipy curve_fit
const FITS = {
  tanh:     { gamma: 0.261, pCrit: 0.00213, r2: 0.868, aic: -128.6 },
  hill:     { k: 0.608, pHalf: 0.0151, r2: 0.880, aic: -132.6 },
  logistic: { k: 6.87, pHalf: -0.0117, r2: 0.823, aic: -115.2 },
};
// Hill with a free baseline and ceiling (2026-12-23, maintainer/scripts/compression_trust_has_no_threshold.py).
const FREE_HILL = { c0: 0.340, cMax: 0.967, k: 0.912, pHalf: 0.0487 };

function Chart({ showModel, metric }: { showModel: string; metric: 'C' | 'conv' | 'corr' | 'all' }) {
  const W = 600, H = 350, PAD = { top: 20, right: 20, bottom: 45, left: 55 };
  const plotW = W - PAD.left - PAD.right;
  const plotH = H - PAD.top - PAD.bottom;

  const xScale = (p: number) => PAD.left + p * plotW;
  const yScale = (v: number) => PAD.top + plotH - v * plotH;

  const dataPoints = (key: 'C' | 'conv' | 'corr') =>
    DATA.map(d => `${xScale(d.p).toFixed(1)},${yScale(d[key]).toFixed(1)}`).join(' ');

  // Generate model curves
  const modelCurve = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 200; i++) {
      const p = i / 200;
      let y = 0;
      if (showModel === 'tanh') {
        y = couplingCoherence(p, FITS.tanh.gamma, FITS.tanh.pCrit);
      } else if (showModel === 'hill') {
        y = hillSigmoid(p, FITS.hill.k, FITS.hill.pHalf);
      } else if (showModel === 'free') {
        y = FREE_HILL.c0 + (FREE_HILL.cMax - FREE_HILL.c0) * hillSigmoid(p, FREE_HILL.k, FREE_HILL.pHalf);
      }
      // Clamp to data range (models predict 0-1 but data starts at ~0.34)
      pts.push(`${xScale(p).toFixed(1)},${yScale(Math.max(0, Math.min(1, y))).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [showModel]);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: 600, background: 'var(--color-surface)' }}>
      {/* Grid */}
      {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(v => (
        <g key={v}>
          <line x1={PAD.left} y1={yScale(v)} x2={W - PAD.right} y2={yScale(v)}
                stroke="var(--color-border)" strokeWidth="0.5" />
          <text x={PAD.left - 8} y={yScale(v) + 4} textAnchor="end"
                fill="var(--color-text-secondary)" fontSize="11">{v.toFixed(1)}</text>
        </g>
      ))}
      {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map(v => (
        <g key={`x${v}`}>
          <line x1={xScale(v)} y1={PAD.top} x2={xScale(v)} y2={H - PAD.bottom}
                stroke="var(--color-border)" strokeWidth="0.5" />
          <text x={xScale(v)} y={H - PAD.bottom + 18} textAnchor="middle"
                fill="var(--color-text-secondary)" fontSize="11">{v.toFixed(1)}</text>
        </g>
      ))}

      {/* Axis labels */}
      <text x={W / 2} y={H - 5} textAnchor="middle" fill="var(--color-text)" fontSize="12">
        Compression Trust Frequency (p)
      </text>
      <text x={15} y={H / 2} textAnchor="middle" fill="var(--color-text)" fontSize="12"
            transform={`rotate(-90, 15, ${H / 2})`}>Score</text>

      {/* Data */}
      {(metric === 'all' || metric === 'C') && (
        <polyline points={dataPoints('C')} fill="none" stroke="#e74c3c" strokeWidth="2" />
      )}
      {(metric === 'all' || metric === 'conv') && (
        <polyline points={dataPoints('conv')} fill="none" stroke="#3498db" strokeWidth="1.5"
                  strokeDasharray={metric === 'all' ? '4,3' : 'none'} />
      )}
      {(metric === 'all' || metric === 'corr') && (
        <polyline points={dataPoints('corr')} fill="none" stroke="#2ecc71" strokeWidth="1.5"
                  strokeDasharray={metric === 'all' ? '4,3' : 'none'} />
      )}

      {/* Data points for C */}
      {(metric === 'C' || metric === 'all') && DATA.map((d, i) => (
        <circle key={i} cx={xScale(d.p)} cy={yScale(d.C)} r="2.5"
                fill="#e74c3c" opacity="0.7" />
      ))}

      {/* Model fit */}
      {showModel !== 'none' && (
        <polyline points={modelCurve} fill="none"
                  stroke={showModel === 'tanh' ? '#f39c12' : '#9b59b6'}
                  strokeWidth="2" strokeDasharray="6,3" />
      )}

      {/* Legend */}
      {metric === 'all' && (
        <g transform={`translate(${PAD.left + 10}, ${PAD.top + 10})`}>
          <line x1="0" y1="0" x2="20" y2="0" stroke="#e74c3c" strokeWidth="2" />
          <text x="25" y="4" fill="var(--color-text)" fontSize="10">C (coherence)</text>
          <line x1="0" y1="16" x2="20" y2="16" stroke="#3498db" strokeWidth="1.5" strokeDasharray="4,3" />
          <text x="25" y="20" fill="var(--color-text)" fontSize="10">C_conv (convergence)</text>
          <line x1="0" y1="32" x2="20" y2="32" stroke="#2ecc71" strokeWidth="1.5" strokeDasharray="4,3" />
          <text x="25" y="36" fill="var(--color-text)" fontSize="10">C_corr (correctness)</text>
        </g>
      )}
    </svg>
  );
}

export default function CouplingExperiment() {
  const [showModel, setShowModel] = useState<string>('free');
  const [metric, setMetric] = useState<'C' | 'conv' | 'corr' | 'all'>('all');

  return (
    <>
      <Breadcrumbs currentPath="/coupling-experiment" />
      <h1>Compression Trust Experiment</h1>
      <ValidationBadge status="failed" label="Executed: no threshold or phase transition seen; p_crit derivation failed (R² = −662); 1 of 4 criteria cleared" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div className="card" style={{ borderLeft: '3px solid #ef4444', marginBottom: '1.5rem' }}>
          <h2 style={{ marginTop: 0, fontSize: '1.1rem' }}>What it found</h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
            Five simulated agents each see part of a small world. When they share beliefs more often, they agree more and are right
            more often. The gain is fastest at the very first sharing events and then flattens out.{' '}
            <strong>There is no threshold and no phase transition.</strong>
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', marginBottom: 0 }}>
            Until 23 December 2026 this page said the opposite. The mistake is explained{' '}
            <a href="#no-threshold" style={{ color: 'var(--color-accent-blue)' }}>below</a>.
          </p>
        </div>
        <p>
          A worked example with ground-truth semantics, controllable coupling, and measured
          coherence &mdash; designed in response to{' '}
          <a href="https://github.com/dp-web4/synchronism-site/blob/main/forum/human/andrei-ai-questions-2.md">
            a challenge from Andrei&apos;s AI
          </a>{' '}
          asking: <em>&ldquo;show me one worked AI example with a measurement protocol.&rdquo;</em>
        </p>

        <h2>The Question</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          As agents accept each other&apos;s compressed representations of reality more often, does collective coherence
          switch on at some critical rate (a <strong>phase transition</strong>), or rise smoothly from the start?
        </p>

        <div className="card" style={{ borderLeft: '3px solid #3498db', marginBottom: '1.5rem' }}>
          <h3>Compression Trust</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Every observation is lossy &mdash; a compression of the world. When agent A shares its belief
            matrix with agent B, it is offering a <strong>compressed summary</strong> of everything it has
            observed. B must decide how much to trust that compression. The coupling parameter p is not
            &ldquo;density&rdquo; &mdash; it is the <strong>frequency of compression trust events</strong>:
            how often one agent accepts another&apos;s lossy summary as input to its own reasoning.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 0 }}>
            High trust = accept compressed summaries. Low trust = require raw data. Zero trust = no shared
            representation accepted. The self-weight (&alpha;=0.7) is the <strong>trust gradient</strong> &mdash;
            how much an agent trusts its own compression vs what it receives.
          </p>
        </div>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          <strong>Note on density:</strong> In the general coherence equation C(&#961;), the density &#961; is not
          raw population density but the density of <em>compatible</em> elements &mdash; those capable of
          productive compression trust within a shared{' '}
          <a href="/mrh">Markov Relevancy Horizon</a>.
          This experiment sets compatibility to 1.0 (all agents are identical), isolating coupling frequency
          as the sole variable. Real-world coherence depends on both frequency <em>and</em> compatibility.
        </p>

        <h2>Experimental Design</h2>

        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <h3>Micro-World (Oracle)</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Random directed knowledge graph: 12 nodes, 30 typed edges, 3 relationship types.
              396 possible edge positions. The graph <strong>is</strong> the ground truth &mdash;
              agents are correct insofar as their beliefs match it.
            </p>
          </div>
          <div className="card">
            <h3>5 Bayesian Agents</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Not LLMs &mdash; removes shared-prior confounds. Each maintains belief matrix B[i][j][t]
              &isin; [0,1]. Uninformative prior (0.5). Observe 8 random edges/round with 15% noise.
              Bayesian update via log-odds.
            </p>
          </div>
          <div className="card">
            <h3>Controllable Compression Trust</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Parameter <strong>p &isin; [0, 1]</strong>: frequency of compression trust events &mdash;
              probability that any two agents share compressed beliefs each round.
              p=0 = zero trust. p=1 = full trust. 45 levels tested.
            </p>
          </div>
          <div className="card">
            <h3>900 Simulation Runs</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              45 coupling levels &times; 20 random worlds each. Fine resolution near p=0 (step 0.005)
              where the rise is fastest. 80 rounds per run. Plus 12 variation experiments.
            </p>
          </div>
        </div>

        <h3>Why This Design Works</h3>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Individual observation budget (640 per agent) covers only ~1.6 observations per edge position &mdash;
          insufficient to learn the world alone. Collective budget with K=5 agents gives ~8 per position with full coupling.
          This creates the regime where coupling <em>matters</em>: individual agents fail, collective agents succeed.
        </p>

        <h2>Results</h2>

        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', lineHeight: '2' }}>Metric:</span>
            {(['all', 'C', 'conv', 'corr'] as const).map(m => (
              <button key={m} onClick={() => setMetric(m)}
                style={{
                  padding: '0.25rem 0.75rem', border: '1px solid var(--color-border)',
                  borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer',
                  background: metric === m ? 'var(--color-accent)' : 'transparent',
                  color: metric === m ? 'white' : 'var(--color-text)',
                }}>
                {m === 'all' ? 'All Three' : m === 'C' ? 'Coherence' : m === 'conv' ? 'Convergence' : 'Correctness'}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', lineHeight: '2' }}>Model fit:</span>
            {(['none', 'free', 'tanh', 'hill'] as const).map(m => (
              <button key={m} onClick={() => setShowModel(m)}
                style={{
                  padding: '0.25rem 0.75rem', border: '1px solid var(--color-border)',
                  borderRadius: '4px', fontSize: '0.85rem', cursor: 'pointer',
                  background: showModel === m ? 'var(--color-accent)' : 'transparent',
                  color: showModel === m ? 'white' : 'var(--color-text)',
                }}>
                {m === 'none' ? 'None' : m === 'free' ? 'Hill, free baseline' : m === 'tanh' ? 'tanh, forced through 0' : 'Hill, forced through 0'}
              </button>
            ))}
          </div>
        </div>

        <Chart showModel={showModel} metric={metric} />

        <div style={{ marginTop: '1rem' }}>
          <h3>Key Numbers</h3>
          <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
                <th style={{ textAlign: 'left', padding: '0.5rem' }}>Metric</th>
                <th style={{ textAlign: 'left', padding: '0.5rem' }}>Value</th>
                <th style={{ textAlign: 'left', padding: '0.5rem' }}>Interpretation</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '0.5rem' }}>C range</td>
                <td style={{ padding: '0.5rem' }}>0.339 &rarr; 0.937</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Fastest rise is the first step, p = 0 to 0.005</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '0.5rem' }}>Half the rise reached at</td>
                <td style={{ padding: '0.5rem' }}>p &asymp; 0.044</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>A little sharing helps a lot</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '0.5rem' }}>Best published fit</td>
                <td style={{ padding: '0.5rem' }}>Hill (R&sup2;=0.880, AIC=-132.6)</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Beats tanh by &Delta;AIC=4.0; both forced through C = 0 at p = 0</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '0.5rem' }}>tanh fit</td>
                <td style={{ padding: '0.5rem' }}>R&sup2;=0.868, AIC=-128.6</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Competitive but not preferred</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '0.5rem' }}>Hill, free baseline and ceiling</td>
                <td style={{ padding: '0.5rem' }}>k = 0.91 (95%: 0.87 to 0.95)</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>Below 1, so no threshold; beats tanh by &Delta;AIC=7.3</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: '0.5rem' }}>Max(C_conv - C_corr)</td>
                <td style={{ padding: '0.5rem' }}>0.128</td>
                <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>No &ldquo;shared wrongness&rdquo; problem</td>
              </tr>
            </tbody>
          </table>
          </div>
        </div>

        <h2 id="no-threshold" style={{ scrollMarginTop: '5rem' }}>Why There Is No Threshold</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          A threshold would show as a flat stretch before the rise. In a Hill curve that needs an exponent k above 1. The published fit has
          k = 0.61, which already rules it out.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The published fits have a second problem. All of them are forced to start at zero, while the agents score 0.34 with no sharing at all.
          That one point causes 91% of the Hill curve&apos;s squared error. With the start and end left free, k = 0.91, still below 1.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          We then ran new simulations close to zero sharing, with the predictions written down first. If sharing p raises C as
          p<sup>a</sup>, a flat start needs a well above 1:
        </p>
        <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', marginBottom: '1rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Agents</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Exponent a (95%)</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Half the rise reached at</th>
            </tr>
          </thead>
          <tbody>
            {[['5', '0.71 (0.58–0.88)', 'p = 0.030'], ['10', '0.95 (0.85–1.07)', 'p = 0.016'], ['20', '1.02 (0.97–1.07)', 'p = 0.008']].map(r => (
              <tr key={r[0]} style={{ borderBottom: '1px solid var(--color-border)' }}>
                {r.map(c => <td key={c} style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>{c}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The rise is linear or slower from zero in all three. The half-way point moves roughly as one over the number of partners, so what counts is
          about how many messages each agent receives. The exponent does grow with group size, and more than 20 agents was not tested. (Half-way
          points here are measured up to p = 0.2, so the 5-agent value is lower than the 0.044 above.)
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The framework&apos;s own curve, tanh(&gamma; ln(1 + x)), has no flat start either: at every &gamma; it is steepest at zero. It looks
          like an S only on a logarithmic axis. <strong>Open question:</strong> what would this system need to have a real threshold? Beliefs that
          fade, or agents that change their minds only after several others agree, are the known candidates.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          Two of our predictions for the refit failed: Hill&apos;s win over tanh survived the free baseline, and the old 10-agent runs gave k = 1.7. Those runs have
          no points between p = 0 and 0.05, which is why the finer runs were made. Scripts: <code>maintainer/scripts/compression_trust_has_no_threshold.py</code>,{' '}
          <code>compression_trust_fine_grid_by_agents.py</code>.
        </p>

        <h2>Model Comparison</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The four published models, 2 free parameters each. Each is compared as published, without a free baseline:
        </p>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card" style={{ borderLeft: '3px solid #9b59b6' }}>
            <h3>Hill Function (best of the four)</h3>
            <p style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
              C = p<sup>k</sup> / (p<sup>k</sup> + p<sub>half</sub><sup>k</sup>)
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              k = 0.608, p<sub>half</sub> = 0.015<br />
              R&sup2; = 0.880, AIC = -132.6
            </p>
          </div>
          <div className="card" style={{ borderLeft: '3px solid #f39c12' }}>
            <h3>tanh (Synchronism)</h3>
            <p style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
              C = tanh(&#947; &middot; ln(p/p<sub>crit</sub> + 1))
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              &#947; = 0.261, p<sub>crit</sub> = 0.00213<br />
              R&sup2; = 0.868, AIC = -128.6 (&Delta;AIC = +4.0)
            </p>
          </div>
          <div className="card">
            <h3>Logistic</h3>
            <p style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
              C = 1/(1 + exp(-k&middot;(p - p<sub>half</sub>)))
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              R&sup2; = 0.823, AIC = -115.2 (&Delta;AIC = +17.4)
            </p>
          </div>
          <div className="card">
            <h3>erf</h3>
            <p style={{ fontFamily: 'monospace', fontSize: '0.85rem' }}>
              C = erf(k &middot; (p - p<sub>half</sub>))
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
              R&sup2; = 0.825, AIC = -115.8 (&Delta;AIC = +16.8)
            </p>
          </div>
        </div>

        <h2>The p<sub>crit</sub> Question</h2>
        <p>
          In the galaxy work, &#961;<sub>crit</sub> is calibrated, not derived
          (0.028&middot;V<sub>flat</sub><sup>0.5</sup>). Can we derive p<sub>crit</sub>{' '}
          from world properties?
        </p>

        <div className="card" style={{ borderLeft: '3px solid #e74c3c', marginBottom: '1.5rem' }}>
          <h3>Candidate Derivation</h3>
          <p style={{ fontFamily: 'monospace', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
            p<sub>crit</sub> = &#951; &middot; H(world) / (K &middot; m &middot; (1 - 2&#951;))
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>Result: FAILS.</strong> Derived p<sub>crit</sub> &asymp; 0.82, fitted
            p<sub>crit</sub> &asymp; 0.002. Off by 400&times;. Across 12 variation experiments,
            derivation R&sup2; = -662 (catastrophic). The formula is wrong.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>There was no threshold to derive.</strong> The fitted p<sub>crit</sub> sets the scale of a curve that is
            steepest at zero. It is not a minimum trust rate: sharing at p = 0.001 already helps.
          </p>
        </div>

        <h2>Kill Criteria Assessment</h2>
        <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Criterion</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Result</th>
              <th style={{ textAlign: 'center', padding: '0.5rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>Logistic/erf beats tanh by &Delta;AIC &gt; 2</td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                Hill beats tanh (&Delta;AIC=4); logistic/erf do not
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#f39c12' }}>PARTIAL</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>p<sub>crit</sub> derivation R&sup2; &lt; 0.5</td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                R&sup2; = -662 (catastrophic failure)
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#e74c3c' }}>TRIGGERED</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>C<sub>conv</sub> &gt;&gt; C<sub>corr</sub></td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                Max gap = 0.128 &mdash; convergence tracks correctness
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#2ecc71' }}>CLEARED</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>No sigmoid transition</td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                No flat start: the rise is steepest at p = 0 (<a href="#no-threshold" style={{ color: 'var(--color-accent-blue)' }}>why</a>).
                Marked cleared until 2026-12-23
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#e74c3c' }}>TRIGGERED</td>
            </tr>
          </tbody>
        </table>
        </div>

        <h2>What This Means</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div className="card" style={{ borderLeft: '3px solid #2ecc71' }}>
            <h3>What the runs show</h3>
            <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <li>More sharing gives more agreement and more correct beliefs, with diminishing returns from the first event</li>
              <li>Convergence tracks correctness &mdash; no &ldquo;shared wrongness&rdquo;</li>
              <li>A little goes a long way: p &asymp; 0.01 (1% trust event rate) raises coherence by 35%</li>
              <li>The measurement protocol (Jaccard + F1 + geometric mean) works</li>
            </ul>
          </div>
          <div className="card" style={{ borderLeft: '3px solid #e74c3c' }}>
            <h3>Refuted</h3>
            <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <li>The phase transition, and the reading that trust &ldquo;compounds cooperatively&rdquo; (that needs k above 1)</li>
              <li>tanh is not uniquely preferred &mdash; Hill function fits better</li>
              <li>The derived p<sub>crit</sub> misses the fitted one by 400&times;</li>
              <li>The &ldquo;generalized density&rdquo; framing was wrong &mdash; p is compression trust
                  frequency, not density. Reframing is more honest and more useful</li>
            </ul>
          </div>
        </div>

        <h2>Source Code &amp; Data</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Full experiment code, analysis, and raw data:{' '}
          <a href="https://github.com/dp-web4/Synchronism/tree/main/simulations">
            Synchronism/simulations/
          </a>
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <li><code>coupling_coherence_experiment.py</code> &mdash; World, Agent, Experiment classes</li>
          <li><code>coupling_coherence_analysis.py</code> &mdash; 4-model fitting, change-point, p<sub>crit</sub> derivation</li>
          <li><code>results/coupling_coherence_results.json</code> &mdash; 900 runs raw data</li>
          <li><code>results/coupling_coherence_analysis.json</code> &mdash; Fit parameters, model comparison</li>
        </ul>

        <h2 style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--color-border)' }}>
          Phase 2: Compatibility &amp; Synthon Formation
        </h2>
        <ValidationBadge status="reparametrization" label="Executed March 2026: the p_crit ∝ 1/⟨compat⟩ law restates the model's own update rule (ledger B4)" />

        <p style={{ marginTop: '1rem' }}>
          Phase 1 fixed compatibility at 1.0 (identical agents). Phase 2 asks: what happens when agents
          are <em>different</em>? Four experiments, 1,070 runs, heterogeneous agents with a compatibility matrix.
        </p>

        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <h3>Exp A: Coupling &times; Compatibility</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              750 runs: 10 coupling levels &times; 5 compatibility values [0.2&ndash;1.0] &times; 15 reps.
              Specialist agents observe only a subset of edge types.
            </p>
          </div>
          <div className="card">
            <h3>Exp B: Structure Matters</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Three compatibility structures (uniform / block-diagonal / random) at mean compat = 0.5.
              Does topology change how fast coherence rises?
            </p>
          </div>
          <div className="card">
            <h3>Exp C: Specialists vs Generalists</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Specialist agents observe 2/4 edge types. Do they develop distinct expertise?
              Does the collective exceed any individual on cross-type inference?
            </p>
          </div>
          <div className="card">
            <h3>Exp D: Replacement Resilience</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Run to convergence, swap one agent with a fresh one. Does the collective survive?
              Does it <em>improve</em>?
            </p>
          </div>
        </div>

        <h3>Key Results</h3>

        <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          <thead>
            <tr style={{ borderBottom: '2px solid var(--color-border)' }}>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Finding</th>
              <th style={{ textAlign: 'left', padding: '0.5rem' }}>Evidence</th>
              <th style={{ textAlign: 'center', padding: '0.5rem' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>p<sub>crit</sub> &prop; 1/&lang;compatibility&rang;</td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                r = 0.994, p = 0.0006 shows a <em>monotone</em> dependence, not proportionality: the affine fit
                p<sub>crit</sub> &asymp; 0.0151 + 0.0034/C has an intercept that is 82% of p<sub>crit</sub> at C&nbsp;=&nbsp;1, and
                &prop;&nbsp;1/C misses C&nbsp;=&nbsp;0.2 by 2.9&times;. The heterogeneous run (explorer 2026-09-25, pre-registered)
                refuted the law as stated (support density fits better, 0.072 vs 0.111 dex). With a 0.5-prior threshold
                artefact removed, 1/&lang;C&rang; holds to 0.062 dex, but by construction: compatibility enters the update
                rule as a weight multiplier.
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#f59e0b' }}>REPARAMETRIZATION (was CONFIRMED until 2026-09-27)</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>Block structure amplifies cooperation</td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                Block-diagonal gives <em>lower</em> k and lower C<sub>max</sub>. Creates silos, not amplification.
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#e74c3c' }}>REFUTED</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>Specialists develop distinct expertise</td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                6&times; higher specialization index. But collective doesn&apos;t reliably exceed best individual (ratio = 0.98).
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#f39c12' }}>PARTIAL</td>
            </tr>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              <td style={{ padding: '0.5rem' }}>Replacement destroys the collective</td>
              <td style={{ padding: '0.5rem', color: 'var(--color-text-secondary)' }}>
                Recovery ratio = 1.106 &mdash; the collective is <em>more</em> coherent after replacement.
              </td>
              <td style={{ padding: '0.5rem', textAlign: 'center', color: '#2ecc71' }}>REFUTED (surprising)</td>
            </tr>
          </tbody>
        </table>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div className="card" style={{ borderLeft: '3px solid #f59e0b' }}>
            <h3>The Compatibility Formula (withdrawn as a law)</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 0 }}>
              This card presented a one-parameter inverse law, p<sub>crit</sub> &asymp; 0.0185 divided by the mean
              compatibility, as a structural handle: measure compatibility, predict the threshold. The data support
              less than that. In the homogeneous case the dependence is monotone and affine in 1/C, with a large
              intercept. In the heterogeneous case (explorer 2026-09-25) the inverse law fits only once a threshold
              artefact is removed, and then it holds because compatibility multiplies the coupling weight in the
              model&apos;s own update rule. So it restates the rule and predicts nothing new: research-ledger bet B4 is
              a reparametrization, not a Bucket-0 candidate. <strong>Open question:</strong> if compatibility acted as a{' '}
              <em>filter</em> (agent i accepts only the belief types that j&apos;s compatibility unlocks), p and C would stop
              entering as a product, and 1/&lang;C&rang; would become a falsifiable prediction. Nobody has run that version.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid #9b59b6' }}>
            <h3>Synthon Identity Is Structural</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 0 }}>
              The replacement result is the deepest finding. Fresh agents don&apos;t disrupt the collective &mdash;
              they <em>refresh</em> it. The synthon is not bound to specific agents; it&apos;s the coupling topology
              and shared compression norms. Component replacement is regenerative, not destructive.
              This is more biological than physical &mdash; ecosystems benefit from species turnover,
              neural networks benefit from dropout.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid #e74c3c' }}>
            <h3>Silos Kill Emergence</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 0 }}>
              Block-diagonal compatibility creates information silos. Communities converge internally
              but the between-community gap persists. Cross-community bridges are required for synthon formation.
            </p>
          </div>
        </div>

        <h3>Next: Causal Worlds</h3>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The specialist null result (emergence ratio &asymp; 1.0) likely reflects the random world design:
          type-A edges don&apos;t depend on type-B edges, so specialists never <em>need</em> each other&apos;s
          knowledge. Next experiment: worlds with causal cross-type dependency, where knowing type-A
          structure is required to predict type-B outcomes. Also: bridge agents in block structures,
          optimal replacement frequency, and adaptive compatibility (T3/V3-style trust evolution).
        </p>

        <h3>Phase 2 Source Code</h3>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <li><code>compatibility_synthon_experiment.py</code> &mdash; All four experiments</li>
          <li><code>compatibility_synthon_analysis.py</code> &mdash; Analysis and visualization</li>
          <li>Full writeup: <a href="https://github.com/dp-web4/Synchronism/blob/main/Research/Compatibility_Synthon_Experiment.md">
            Compatibility_Synthon_Experiment.md</a></li>
        </ul>
      </section>

      <RelatedConcepts currentPath="/coupling-experiment" />
    </>
  );
}
