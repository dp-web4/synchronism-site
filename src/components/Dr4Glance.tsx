import Link from 'next/link';
import type { CSSProperties } from 'react';

/**
 * Gaia DR4 at a glance (2026-12-01). One place for the dated event: what is released, what this site wrote down
 * beforehand and with which caveats, what the release cannot show, what "no result" will be recorded as, and where
 * the outcome is posted. Four simulated-visitor personas found the date on the landing page, "~late 2026" and
 * "pending" on Tier 1, a "Released" tile the day before, and no page saying where to look afterwards.
 *
 * The dated log moved to /changelog#from-wide-binaries on 2026-12-24 (maintainer/changelog_blocks.json). A new analysis gets a table
 * row here and a dated changelog entry.
 */
export const DR4_RELEASE_DATE = '2 December 2026';
/** One status phrase, rendered wherever a page names the release (landing, Wide Binaries, Test Roadmap). */
export const DR4_STATUS = 'released 2 December 2026';
/** What a release-day reader needs: did it happen, and does anything change here. */
/** The only copy of the count. Change it with the table below. */
export const DR4_ANALYSES = 'three unreviewed analyses listed here, as of 1 January 2027';
export const DR4_STATUS_PLAIN =
  'The catalogue came out on 2 December 2026. Three outside analyses of its widely separated star pairs are listed here, each by one author, none known to be peer reviewed. Two agree with Newton. The third finds gravity about 10% stronger, 2 to 3\u03c3 from Newton, which its author puts down to systematic error. All three exclude the stronger MOND versions they tested. No status on this site moves on them.';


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
      <p style={{ ...row, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '0.375rem', padding: '0.45rem 0.7rem' }}>
        <strong>Status, 1 January 2027.</strong> {DR4_STATUS_PLAIN}
      </p>
      <p style={row}>
        <strong>What it cannot show.</strong> Nothing in DR4 can confirm a new prediction of this framework. Every
        outcome either agrees with standard gravity, or agrees with MOND (an existing rival theory, which would then
        get the credit), or lands on a version of this framework that a Solar-System measurement (Cassini) already
        excludes. What DR4 can do is help settle a dispute about MOND.
      </p>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem', margin: '0.5rem 0' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid rgba(148,163,184,0.3)' }}>
              <th style={{ padding: '0.3rem 0.5rem 0.3rem 0' }}>Analysis</th>
              <th style={{ padding: '0.3rem 0.5rem' }}>Gravity, as a multiple of Newton</th>
              <th style={{ padding: '0.3rem 0 0.3rem 0.5rem' }}>Main caution</th>
            </tr>
          </thead>
          <tbody>
            <tr style={{ verticalAlign: 'top' }}>
              <td style={{ padding: '0.3rem 0.5rem 0.3rem 0' }}><a href="https://doi.org/10.5281/zenodo.24962685" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>Kupferberg 2026</a></td>
              <td style={{ padding: '0.3rem 0.5rem' }}>1.103 (+0.030/&minus;0.036)</td>
              <td style={{ padding: '0.3rem 0 0.3rem 0.5rem' }}>Headline version revised after unblinding; depends on how hidden companions are removed; the high-acceleration control pairs, which should read 1, already read 1.035, and that offset is still inside the 1.103 (the author says it accounts for about a third of the excess, and puts the rest down to the orbits of close equal-mass pairs, missed companions of bright stars, and Gaia&apos;s distance offset). In our own check on the earlier DR3 catalogue (one AI session, unreviewed), leaving out equal-mass pairs lowers a simple estimate toward Newton, but those pairs may also be the cleanest ones, so that cut is not a clear correction</td>
            </tr>
            <tr style={{ verticalAlign: 'top' }}>
              <td style={{ padding: '0.3rem 0.5rem 0.3rem 0' }}><a href="https://www.alphaxiv.org/abs/2612.gaia-wide-binaries-newtonian-gravity" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>Eckert 2026</a></td>
              <td style={{ padding: '0.3rem 0.5rem' }}>0.99 &plusmn; 0.055</td>
              <td style={{ padding: '0.3rem 0 0.3rem 0.5rem' }}>Only its abstract page was read here, not the paper. Not blind: corrected after the data were opened (0.93 &plusmn; 0.045 before)</td>
            </tr>
            <tr style={{ verticalAlign: 'top' }}>
              <td style={{ padding: '0.3rem 0.5rem 0.3rem 0' }}><a href="https://zenodo.org/records/25464274" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>Fung 2026</a></td>
              <td style={{ padding: '0.3rem 0.5rem' }}>No excess: &minus;0.003 &plusmn; 0.075 of the boost MOND predicts</td>
              <td style={{ padding: '0.3rem 0 0.3rem 0.5rem' }}>Paper skimmed here, not checked. Its injected test signals were blind; it mentions no plan registered in advance. It removes every pair with a companion flagged in DR4&apos;s own tables</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p id="dr4-simple-nu" style={{ ...row, scrollMarginTop: '5rem' }}>
        <strong>What it means for this framework&apos;s galaxy fit.</strong> That fit (&gamma; &asymp; &frac12;) is the same curve as MOND&apos;s
        &ldquo;simple&rdquo; function. With the Milky Way&apos;s pull included, that function predicts gravity about 1.4 times Newton&apos;s in the widest pairs (QUMOND form), which makes them move about 19% faster. Kupferberg
        reports excluding it at 12.9&sigma; and 14.8&sigma; (pairs within 200 and 250 pc; revised after unblinding, 10.8 and 12.7 in the frozen version), and Fung at 13.2&sigma;. If that holds up,
        it is a second route to a result Cassini already gave, and it doesn&apos;t use the Solar System. It applies to the acceleration version only; the
        density version predicts no difference between wide and close pairs.
      </p>
      <p style={{ ...row, fontSize: '0.85rem' }}>
        All three use the same catalogue, so they are not independent. Dated notes on each:{' '}
        <Link href="/changelog#from-wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>changelog</Link>.
      </p>
      <details style={{ margin: '0.5rem 0 0', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
        <summary style={{ cursor: 'pointer' }}>What this site wrote on 1 December 2026, the day before the release</summary>
      <p style={{ ...row, color: 'var(--color-text-muted)' }}>
        Wording unchanged, except that one paragraph (&ldquo;What it cannot show&rdquo;) now stands above. The{' '}
        <a href="https://github.com/dp-web4/synchronism-site/blob/becbee4/src/components/Dr4Glance.tsx" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>
          version of 1 December
        </a>{' '}
        has the whole box as it was.
      </p>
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
      </details>
    </div>
  );
}
