'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';

// 2026-09-22: 'validated' / 'supported' retired from this board (deprecated badges, dp 2026-05-28); rows re-badged per PREDICTIONS.md.
type Status = 'all' | 'untested' | 'failed' | 'reparametrization' | 'speculative' | 'audited-negative' | 'withdrawn' | 'cannot decide';

const predictions = [
  { domain: 'Cosmology', name: 'SPARC rotation curves (175 galaxies) — fit only with γ free and keyed on acceleration, where C(ρ) becomes MOND\'s interpolating function (ledger Bucket 3)', status: 'reparametrization' as const, href: '/mond-unification' },
  { domain: 'Cosmology', name: 'RAR transition shape with γ pinned at 2 (the framework\'s registered value) — lost to MOND on SPARC, ΔBIC = +2.7 by galaxy and +46 by point with each law\'s own Υ (+184 with Υ frozen): disfavoured at about 2σ; recount pending the project lead (ledger Bucket 2)', status: 'failed' as const, href: '/galaxy-rotation' },
  { domain: 'Cosmology', name: 'ALFALFA-SDSS TFR scatter (14,585 galaxies) — registered test (TEST-03) never run; the substitute SPARC environment run (TEST-03s) failed', status: 'untested' as const, href: '/tier-1-existing#TEST-03' },
  { domain: 'Cosmology', name: 'CDM σ_int = 0.086 dex: not a BTFR scatter, it is independent of V (shuffled-V 0.0870 vs 0.0864), so no CDM verdict; like-for-like 0.073 dex in log V vs abundance matching 0.064 (corrected 2026-10-24; read "suspended" from 2026-10-09)', status: 'reparametrization' as const, href: '/cdm-discrimination' },
  { domain: 'Cosmology', name: 'a₀ = cH₀/(2π) — restates Milgrom\'s 1983 a₀ ~ cH₀ coincidence; the named calculation gives cH₀/2 (ledger Bucket 3)', status: 'reparametrization' as const, href: '/parameter-derivations' },
  { domain: 'Cosmology', name: 'Freeman\'s Law from ρ_crit — Σ₀ = a₀/(2πG) is Milgrom\'s MOND surface density re-derived', status: 'reparametrization' as const, href: '/freemans-law' },
  { domain: 'Cosmology', name: 'Dwarf galaxy DM dominance (TEST-10 — executed 2026-07-15: 69% of SPARC exceeds the framework\'s 68.5% DM-fraction ceiling)', status: 'failed' as const, href: '/tier-1-existing#TEST-10' },
  { domain: 'Cosmology', name: 'BTFR slope (TEST-09 — executed 2026-07-14: kill criterion fired, 3.3σ; bounded boost has no deep-MOND regime)', status: 'failed' as const, href: '/tier-1-existing#TEST-09' },
  { domain: 'Cosmology', name: 'Environment-dependent RAR scatter (registered run executed 2026-07-14: r²=0.0001 vs registered >20% — refuted; MOND+EFE tie dissolved 2026-07-15)', status: 'failed' as const, href: '/tier-1-existing#TEST-05' },
  { domain: 'Cosmology', name: 'BAO coherence modulation (~10⁻⁴) — TEST-04, withdrawn 2026-05-04: the archive\'s own Session 107 forecasts no difference from ΛCDM', status: 'withdrawn' as const, href: '/tier-1-existing#TEST-04' },
  { domain: 'Cosmology', name: 'Wide binary density dependence — cannot select this framework: every outcome agrees with Newton, with MOND, or with a version Cassini already excludes', status: 'cannot decide' as const, href: '/wide-binaries' },
  { domain: 'Cosmology', name: 'GW speed–DM column correlation — cannot fail as registered: its bar (10⁻¹⁶) is below the best existing bound (10⁻¹⁵)', status: 'cannot decide' as const, href: '/tier-3-major' },
  { domain: 'Cosmology', name: 'Cosmic interference patterns (λ ~ 500 Mpc) — the derivation of the scale has a units error (ledger Bucket 2); no survey search has been run', status: 'speculative' as const, href: '/cosmic-interference' },
  { domain: 'Cosmology', name: 'Void galaxies show higher DM fraction — the same 2026-07-14 environment run answers it: no trend seen (r² = 0.0001)', status: 'failed' as const, href: '/tier-1-existing#TEST-05' },
  { domain: 'Cosmology', name: 'Fractal coherence bridge', status: 'failed' as const, href: '/test-record#what-failed' },
  { domain: 'Chemistry', name: 'Sound velocity vs γ (r = 0.982) — a post-hoc fit against a γ proxy that contains the Debye temperature (the polynomial-in-Z null was run on synthetic curves, not the rows; corrected 2026-10-31)', status: 'reparametrization' as const, href: '/sound-velocity' },
  { domain: 'Chemistry', name: 'Electronegativity vs γ (r = 0.94–0.96) — γ_optical is 13.6 eV / ionization energy, so this is χ vs IE; the Z-null fails on the real rows', status: 'reparametrization' as const, href: '/electronegativity' },
  { domain: 'Chemistry', name: 'Bulk modulus vs γ (r = 0.712, or 0.37 without diamond) — the proxy is the Debye temperature, tied to stiffness by elasticity, so not an independent test', status: 'reparametrization' as const, href: '/chemistry-correlation-explorer' },
  { domain: 'Chemistry', name: 'Thermal conductivity vs γ (r = 0.804) — a post-hoc fit against a proxy that contains the Debye temperature', status: 'reparametrization' as const, href: '/chemistry-correlation-explorer' },
  { domain: 'Chemistry', name: 'η ≡ Abrikosov-Gor\'kov pair-breaking (1960) — a useful reframe, not a new prediction (ledger Bucket 3)', status: 'reparametrization' as const, href: '/superconductivity' },
  { domain: 'Chemistry', name: 'Regime classification (89%) — about 86% of it restates the Debye model θ_D (ledger Bucket 3)', status: 'reparametrization' as const, href: '/gamma-boundary' },
  { domain: 'Chemistry', name: 'Channel independence (γ_phonon ⊥ γ_spin) — a post-hoc observation, demoted in the research-outputs audit; it is also why one γ per material cannot capture multi-channel behaviour', status: 'audited-negative' as const, href: '/chemistry-limitations' },
  { domain: 'Chemistry', name: 'Melting point prediction', status: 'failed' as const, href: '/chemistry-limitations' },
  { domain: 'Chemistry', name: 'Critical exponents — C(ρ) predicts none; the values once compared with data were ordinary mean-field ones, off by 1.3–1.6×', status: 'failed' as const, href: '/chemistry-phase-transitions' },
  { domain: 'Chemistry', name: 'Hall coefficient vs γ', status: 'failed' as const, href: '/chemistry-correlation-explorer' },
  { domain: 'Chemistry', name: 'Magnetic susceptibility vs γ', status: 'failed' as const, href: '/chemistry-correlation-explorer' },
  { domain: 'Consciousness', name: 'C ≈ 0.50 threshold — untestable as stated (no measurement maps to C; the one cited test, gnosis-research S63, measured SNARC salience — a different variable); neural predictions inherit the verdict', status: 'speculative' as const, href: '/consciousness-threshold' },
  { domain: 'Consciousness', name: 'EEG anesthesia phase transition', status: 'untested' as const, href: '/tier-2-pilots' },
  { domain: 'Consciousness', name: 'Meditation coherence modulation', status: 'untested' as const, href: '/tier-2-pilots' },
  { domain: 'Consciousness', name: 'Circadian γ variation', status: 'untested' as const, href: '/tier-2-pilots' },
  { domain: 'Consciousness', name: 'Sleep-wake coherence discontinuity', status: 'untested' as const, href: '/consciousness-predictions' },
  { domain: 'Quantum', name: 'MRH crossing replaces collapse — an interpretation with the same predictions as standard quantum mechanics', status: 'reparametrization' as const, href: '/measurement-without-observers' },
  { domain: 'Quantum', name: 'Born rule from coherence conservation — an equivalent formulation, not a derivation', status: 'reparametrization' as const, href: '/born-rule' },
  { domain: 'Quantum', name: 'QC coherence time scaling with γ_env', status: 'untested' as const, href: '/quantum-computing' },
];

const statusColors: Record<string, string> = {
  untested: '#f59e0b',
  failed: '#ef4444',
  reparametrization: '#a78bfa',
  speculative: '#9ca3af',
  'audited-negative': '#fb7185',
  withdrawn: '#6b7280',
  'cannot decide': '#38bdf8',
};

export default function PredictionTracker() {
  const [filter, setFilter] = useState<Status>('all');

  const filtered = filter === 'all' ? predictions : predictions.filter(p => p.status === filter);

  const counts = {
    untested: predictions.filter(p => p.status === 'untested').length,
    failed: predictions.filter(p => p.status === 'failed').length,
    reparametrization: predictions.filter(p => p.status === 'reparametrization').length,
    speculative: predictions.filter(p => p.status === 'speculative').length,
    'audited-negative': predictions.filter(p => p.status === 'audited-negative').length,
    withdrawn: predictions.filter(p => p.status === 'withdrawn').length,
    'cannot decide': predictions.filter(p => p.status === 'cannot decide').length,
  };

  return (
    <>
      <Breadcrumbs currentPath="/prediction-tracker" />
      <h1>Prediction Tracker</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Every tracked prediction, its status, and a link to the evidence. None is confirmed. &ldquo;Untested&rdquo; means nobody has run the
          test. &ldquo;Cannot decide&rdquo; means the test as written could not single out this framework, or could not fail, whatever the data say.
        </p>

        {/* Summary cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(7rem, 1fr))', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {(['untested', 'cannot decide', 'failed', 'reparametrization', 'speculative', 'audited-negative', 'withdrawn'] as const).map(s => (
            <button
              key={s}
              onClick={() => setFilter(filter === s ? 'all' : s)}
              className="card"
              style={{
                textAlign: 'center',
                cursor: 'pointer',
                border: filter === s ? `2px solid ${statusColors[s]}` : undefined,
                background: filter === s ? 'rgba(255,255,255,0.03)' : undefined,
              }}
            >
              <p style={{ fontSize: '1.5rem', fontFamily: 'monospace', color: statusColors[s] }}>{counts[s]}</p>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', textTransform: 'capitalize' }}>{s}</p>
            </button>
          ))}
        </div>

        {/* Prediction list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {filtered.map((p, i) => (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.5rem 0.75rem',
              background: 'var(--color-dark-surface)',
              borderRadius: '6px',
              borderLeft: `3px solid ${statusColors[p.status]}`,
            }}>
              <span style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: statusColors[p.status],
                flexShrink: 0,
              }} />
              <span style={{ flex: 1, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                {p.name}{' '}
                <Link href={p.href} style={{ color: 'var(--color-accent-blue)', whiteSpace: 'nowrap' }}>Evidence &rarr;</Link>
              </span>
              <span style={{ fontSize: '0.75rem', textAlign: 'right', color: 'var(--color-text-muted)' }}>
                <strong style={{ color: statusColors[p.status], textTransform: 'capitalize' }}>{p.status}</strong>
                <br />
                {p.domain}
              </span>
            </div>
          ))}
        </div>

        {filter !== 'all' && (
          <button
            onClick={() => setFilter('all')}
            style={{
              marginTop: '1rem',
              background: 'transparent',
              color: 'var(--color-accent-violet)',
              border: '1px solid var(--color-accent-violet)',
              borderRadius: '4px',
              padding: '0.3rem 0.75rem',
              cursor: 'pointer',
              fontSize: '0.85rem',
            }}
          >
            Show all ({predictions.length})
          </button>
        )}
      </section>

      <RelatedConcepts currentPath="/prediction-tracker" />
    </>
  );
}
