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
/** One status phrase, rendered wherever a page names the release (landing, Wide Binaries, Test Roadmap). */
export const DR4_STATUS = 'released 2 December 2026';
/** What a release-day reader needs: did it happen, and does anything change here. */
export const DR4_STATUS_PLAIN =
  'The catalogue came out on 2 December 2026. Two outside analyses of its widely separated star pairs are public, each by one author, neither known to be peer reviewed. Both find gravity close to Newton and exclude MOND\u2019s common forms. No status on this site moves on them.';

export const DR4_LOG: { date: string; entry: string }[] = [
  {
    date: '2026-12-23',
    entry:
      'Second public DR4 wide-binary analysis: Eckert 2026 (alphaXiv 2612.gaia-wide-binaries-newtonian-gravity, v1 dated 21 December; abstract page read, not the paper). As reported: 15,083 pairs, 2,129 of them beyond the MOND radius, with hidden companions fitted. Gravity in the weak regime is 0.99 \u00b1 0.055 times Newton\u2019s, against 1.37 to 1.42 for standard MOND, which is excluded at 7.6\u03c3 and 8.7\u03c3 with systematics treated as Gaussian. Three cautions, all the author\u2019s own: the 0.99 comes from a correction made after the data were opened and is not blind (the version fixed beforehand gave 0.93 \u00b1 0.045); a second analysis gives 1.02 to 1.11 depending on the cuts; and a boost of up to roughly 20% is not firmly excluded. The page shows no code link and no peer-review status. Read against the key as committed (dated before the data, not adopted): the 2\u03c3 upper end, 1.10, maps to \u03b3 \u2273 1.3, and the 20% figure to \u03b3 \u2273 0.8. The \u03b3 \u2248 \u00bd that galaxies select is disfavoured again. It agrees with Kupferberg 2026 on MOND; the two use the same catalogue, so they are not independent data. No status moves.',
  },
  {
    date: '2026-12-20',
    entry:
      'Correction to the last sentence of the 15 December entry; no status moves. \u201cEvery \u03b3 the key allows is already excluded by Cassini\u201d is too strong, because DR4 sets no upper limit on \u03b3 in that reading. Cassini excludes every \u03b3 the framework\u2019s own rule allows (2 or less), and \u03b3 = 3 at 5.5\u03c3. Only the \u03b3 \u2192 \u221e end is left, at 2.2\u03c3, and there \u03b3 has dropped out of the formula.',
  },
  {
    date: '2026-12-16',
    entry:
      'Three additions to the entry below; no status moves. (1) Relative to its own high-acceleration control bin (1.035 at 200 pc, 1.027 at 250 pc), the 1.103 boost is about 1.07 \u00b1 0.04, which is 1.7\u03c3 to 2.5\u03c3 from Newton, and the key\u2019s lower limit becomes \u03b3 \u2273 1.0. The division is ours; the repository does not make it, and our note does not record whether the control bin\u2019s own uncertainty went into the \u00b10.04. If it did not, 1.7\u03c3 to 2.5\u03c3 is an upper estimate. (2) The repository\u2019s own checks show how much rests on hidden companions: without the DR4 multiple-star vetoes the fitted amplitude doubles, from +0.138 to +0.275 (5.4\u03c3 from Newton), and subtracting DR4\u2019s tentative parallax bias takes it to +0.050 (+0.068/\u22120.053). (3) A new preprint (arXiv:2612.21015, abstract read) finds that wide pairs in which both stars are astrometric binaries are 1.37 (1.13 to 1.62) times commoner than chance in 18,172 pairs, though not under every check. The in-house companion estimate on this page draws the two stars\u2019 companions independently, so it would need redoing if that holds. Also new and not yet read beyond the abstract: a 346-page MOND white paper by 125 authors (arXiv:2612.15663).',
  },
  {
    date: '2026-12-15',
    entry:
      'First public DR4 wide-binary analysis found: Kupferberg 2026 (Zenodo 10.5281/zenodo.24962685, code at github.com/connerkup/gaia-dr4-wide-binaries, first DR4 results committed 7 December). One author, not peer reviewed, AI-assisted code; the headline version was revised after unblinding, and the version locked beforehand is kept beside it. As reported: boost in g of 1.103 (+0.030/\u22120.036) below 10\u207b\u00b9\u2070 m/s\u00b2, with the high-acceleration control bin already at 1.035; MOND\u2019s simple function excluded at 12.9\u03c3 and 14.8\u03c3 (10.8\u03c3 and 12.7\u03c3 in the locked version); Newton 2.3\u03c3 and 3.0\u03c3 away, which the author attributes to systematics; MOND\u2019s sharper \u201cstandard\u201d function about 2\u03c3 away. Read against the key as committed (dated before the data, not adopted): the 2\u03c3 range 1.03\u20131.16 maps to \u03b3 \u2273 0.9, with no upper limit at the weakest Galactic field. The \u03b3 \u2248 \u00bd that galaxies select predicts 1.38\u20131.53. The corner\u2019s ratio R is \u201cno result\u201d: the paper has one bin below 10\u207b\u00b9\u2070. Separately from that rule, the corner predicts at least 1.46 everywhere in that bin. The key asks whether an injection test ran at the real-data configuration: the paper reports mocks of 15,000 pairs that recover Newton and simple MOND; nothing was re-run here. No status moves: every \u03b3 the key allows is already excluded by Cassini, and one unreviewed analysis does not settle the MOND question.',
  },
  {
    date: '2026-12-02',
    entry:
      'Released, per ESA. Checked at 14:00 UTC through a text fetch: ESA\u2019s Gaia news page carries an item dated 2026-12-02, \u201cGaia Data Release 4 today!\u201d, and an earlier notice that the archive re-opens at 12:00 CET with DR4. The archive\u2019s own table list is script-rendered and was not confirmed from here. No wide-binary analysis of DR4 exists yet, so nothing was read against the key and no status on this site moved. The project lead has not ruled on the key, so the default on file applies from today: any DR4 analysis is read against the key as committed, labelled \u201cdated before the data, not adopted\u201d. Next entry: the first published DR4 wide-binary analysis, or 2 June 2027.',
  },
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
      <p style={{ ...row, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '0.375rem', padding: '0.45rem 0.7rem' }}>
        <strong>Status, 23 December 2026.</strong> {DR4_STATUS_PLAIN} The numbers are in the first entry of the log at the bottom of this box.
      </p>
      <p style={row}>
        <strong>What it cannot show.</strong> Nothing in DR4 can confirm a new prediction of this framework. Every
        outcome either agrees with standard gravity, or agrees with MOND (an existing rival theory, which would then
        get the credit), or lands on a version of this framework that a Solar-System measurement (Cassini) already
        excludes. What DR4 can do is help settle a dispute about MOND.
      </p>
      <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem', fontSize: '0.88rem' }}>
        {DR4_LOG.map((e) => (
          <li key={e.date}>
            <strong>{e.date}:</strong> {e.entry}
          </li>
        ))}
      </ul>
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
