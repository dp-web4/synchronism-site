import Link from 'next/link';
import type { CSSProperties } from 'react';

/**
 * Gaia DR4 at a glance (2026-12-01). One place for the dated event: what is released, what this site wrote down
 * beforehand and with which caveats, what the release cannot show, what "no result" will be recorded as, and where
 * the outcome is posted. Four simulated-visitor personas found the date on the landing page, "~late 2026" and
 * "pending" on Tier 1, a "Released" tile the day before, and no page saying where to look afterwards.
 *
 * DR4_LOG is the outcome record. Add entries newest first; do not edit earlier entries.
 */
export const DR4_RELEASE_DATE = '2 December 2026';

export const DR4_LOG: { date: string; entry: string }[] = [
  {
    date: '2026-12-01',
    entry:
      'Day before release. ESA lists DR4 as upcoming. Nothing to read yet. The reading key and the plan stand as committed (not adopted by the project lead).',
  },
];

const row: CSSProperties = { margin: '0.35rem 0' };

export default function Dr4Glance() {
  return (
    <div
      id="dr4-at-a-glance"
      style={{
        background: 'rgba(56,189,248,0.07)',
        border: '1px solid rgba(56,189,248,0.35)',
        borderRadius: '0.5rem',
        padding: '0.9rem 1.1rem',
        margin: '1rem 0 1.25rem',
        fontSize: '0.92rem',
        scrollMarginTop: '5rem',
      }}
    >
      <strong style={{ color: '#38bdf8' }}>Gaia DR4 at a glance</strong>{' '}
      <span style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>(written 1 December 2026, before the release)</span>
      <p style={row}>
        <strong>What is released.</strong> The European Space Agency&apos;s fourth Gaia star catalogue (66 months of
        measurements of star positions and motions), scheduled for {DR4_RELEASE_DATE} (
        <a href="https://www.cosmos.esa.int/web/gaia/release" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>
          ESA release page
        </a>
        ). It is a catalogue, not a gravity result. Outside groups then have to select clean pairs of widely separated
        stars and analyse them, which will likely take months.
      </p>
      <p style={row}>
        <strong>What this site wrote down beforehand.</strong> A reading key, committed on 2026-11-06: a table that
        turns each possible measured gravity boost into the version of this framework it would imply. Three caveats,
        stated before the data: the project lead has not adopted the key; its open-cluster threshold was drawn after
        earlier values had been seen; and the analysis plan, run on the existing catalogue (DR3), returns &ldquo;no
        result&rdquo;.
      </p>
      <p style={row}>
        <strong>What it cannot show.</strong> Nothing in DR4 can confirm a new prediction of this framework. Every
        outcome either agrees with standard gravity, or agrees with MOND (an existing rival theory, which would then
        get the credit), or lands on a version of this framework that a Solar-System measurement (Cassini) already
        excludes. What DR4 can do is help settle a dispute about MOND.
      </p>
      <p style={row}>
        <strong>What &ldquo;no result&rdquo; will be recorded as.</strong> The one statistic defined for the last
        unexcluded corner (R, below) needs pairs about 21,000 times the Earth&ndash;Sun distance apart, where clean
        samples are thin. If no published DR4 analysis reports that bin by 2 June 2027, this site will record
        &ldquo;not resolved by DR4&rdquo; and leave the corner where existing data put it: disfavoured at
        4.7&ndash;6.4&sigma; by the trend across Chae 2023&apos;s two binned points, not excluded. That date is a
        site default set today, not a registration.
      </p>
      <p style={row}>
        <strong>Where the outcome is posted.</strong> Here, in the log below, newest first, and on the{' '}
        <Link href="/tier-1-existing#TEST-02" style={{ color: 'var(--color-accent-blue)' }}>TEST-02 card</Link>.
      </p>
      <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem' }}>
        {DR4_LOG.map((e) => (
          <li key={e.date}>
            <strong>{e.date}:</strong> {e.entry}
          </li>
        ))}
      </ul>
    </div>
  );
}
