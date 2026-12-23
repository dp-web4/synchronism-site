import Link from 'next/link';
import { EXCLUSION_ROWS, REFUTATIONS_EXECUTED } from '@/lib/ledger';

/**
 * What is excluded, by what data, how strongly (2026-11-29). Ordered by strength, not by the count.
 * Data lives in src/lib/ledger.ts (EXCLUSION_ROWS); change it there.
 */
export default function EvidenceTable() {
  const th: React.CSSProperties = { textAlign: 'left', padding: '0.4rem 0.5rem', borderBottom: '1px solid var(--color-dark-border)', color: 'var(--color-text-secondary)', fontWeight: 600, verticalAlign: 'bottom' };
  const td: React.CSSProperties = { padding: '0.45rem 0.5rem', borderBottom: '1px solid var(--color-dark-border)', color: 'var(--color-text-secondary)', verticalAlign: 'top' };
  return (
    <div id="evidence-table" className="card" style={{ scrollMarginTop: '5rem', marginBottom: '1.5rem', borderLeft: '3px solid #ef4444' }}>
      <h2 style={{ marginTop: 0, fontSize: '1.15rem' }}>What is excluded, by what data, and how strongly</h2>
      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', maxWidth: '75ch' }}>
        The landing page&apos;s equation comes first, then the rest, strongest first. The count of {REFUTATIONS_EXECUTED} below is bookkeeping: it counts tests registered with a failure
        condition, so some of the strongest exclusions sit outside it and one weak result (about 2&sigma;) sits inside. Read this
        table for weight and the count for what was registered.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
          <thead>
            <tr>
              <th style={th}>What is excluded</th>
              <th style={th}>By what data</th>
              <th style={th}>How strongly</th>
              <th style={th}>In the count of {REFUTATIONS_EXECUTED}?</th>
            </tr>
          </thead>
          <tbody>
            {EXCLUSION_ROWS.map(r => (
              <tr key={r.what}>
                <td style={td}><Link href={r.where} style={{ color: 'var(--color-accent-blue)' }}>{r.what}</Link></td>
                <td style={td}>{r.data}</td>
                <td style={td}>{r.strength}</td>
                <td style={td}>{r.counted}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
