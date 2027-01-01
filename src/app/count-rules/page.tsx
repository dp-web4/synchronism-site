import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import { DR4_ANALYSES } from '@/components/Dr4Glance';
import { MODEL_NOT_FIXED_SENTENCE, FRAMEWORK_CONTENT_CRITERION, PENDING_DECISIONS } from '@/lib/ledger';

export const metadata: Metadata = {
  title: 'How the 6 Is Counted, and What Is Undecided',
  description: 'The counting rules behind the 6 refutations, why other rules give 4 to 8, and the decisions still waiting on the project lead.',
};

/** One row per refutation (2026-12-31): prose and rules box disagreed on how many rows refute the framework's own content. */
const SIX_ROWS: string[][] = [
  ['#1 Galaxy mass\u2013speed slope (TEST-09)', 'Yes', 'Yes', 'No. Fails only at the 3.17 cap'],
  ['#2 Dwarf galaxies against the cap (TEST-10)', 'Yes', 'Yes', 'Yes'],
  ['#3 The \u03b3 = 2 curve shape', 'Yes', 'Yes, but only at about 2\u03c3', 'No'],
  ['#4 The environment run', 'No. The equation never implied the amount tested', 'Yes', 'Yes'],
  ['#5 Galaxies and Cassini together (TEST-25)', 'No. Shared with MOND\u2019s simple function', 'Yes', 'Yes'],
  ['#6 Bell check', 'No. It checks a construction', 'No, a simulation', 'Yes'],
];

/* Split out of Honest Assessment on 2026-12-28. Old /honest-assessment#anchors redirect here (MovedAnchors). */
export default function CountRules() {
  return (
    <>
      <Breadcrumbs currentPath="/count-rules" />
      <h1>How the 6 Is Counted, and What Is Undecided</h1>
      <p style={{ fontSize: '1.05rem', maxWidth: '65ch' }}>
        <strong>This site counts 6 refutations. Other rules on file give 4 to 8.</strong> No rule on file gives fewer than 4, and none gives a confirmed
        prediction. This page is bookkeeping for readers who check the count; the six themselves are in the{' '}
        <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>ledger on Honest Assessment</Link>.
      </p>

      <h2>How firm is the 6?</h2>
      <div id="how-firm-is-the-6" style={{ marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
        <p style={{ maxWidth: '65ch' }}>
          Four rows stay under every rule. Two move. One row, #2, does all three things a reader might want: it refutes something this framework itself
          asserts, on outside data, whichever rule is used. #1 and #2 test the same cap, so at most five of the six are independent.
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.88rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-dark-border)' }}>
                {['Row', 'Its own claim?', 'Outside data?', 'Always counted?'].map(h => <th key={h} style={{ padding: '0.35rem 0.5rem 0.35rem 0' }}>{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {SIX_ROWS.map(r => (
                <tr key={r[0]} style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                  {r.map((c, i) => <td key={i} style={{ padding: '0.35rem 0.5rem 0.35rem 0' }}>{c}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p style={{ maxWidth: '65ch' }}>
          <strong>What the middle columns mean.</strong> {FRAMEWORK_CONTENT_CRITERION} The evidence behind each row is in the{' '}
          <Link href="/test-record" style={{ color: 'var(--color-accent-blue)' }}>Test Record</Link>.
        </p>
      </div>

      <h2>The rules</h2>
      <div id="count-rule" style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', maxWidth: '65ch', scrollMarginTop: '5rem', marginBottom: '0.75rem' }}>
        <p>The site counts a run when a failure condition was written down, the test was run, and the condition was met. Other rules on file change the 6:</p>
        <ul>
          <li><strong>&minus;1</strong> if TEST-09 must miss its pass line by 2&sigma;. It misses by about 1&sigma; (0.95 on a paired galaxy bootstrap).</li>
          <li><strong>&minus;1</strong> if a refutation needs any significance level. The &gamma; = 2 row is a preference of about 2&sigma;
            (&Delta;BIC +46 by point, with a 95% range of &minus;26 to +132; +2.7 by galaxy).</li>
          <li><strong>+1</strong> if the run in which gravity is stronger everywhere by the same rule (uniform G/C growth) is let in. No archive document claimed it.</li>
          <li><strong>+1</strong> if TEST-04a may count on its central value alone (0.516 against a line at 0.46). Its mechanism has been withdrawn.</li>
        </ul>
        <p>That gives 4 to 8. Choosing the rule is the project lead&apos;s decision. &ldquo;Always counted&rdquo; is about bookkeeping, not strength: row #6
          stays, and Bell&apos;s theorem had fixed its result before it ran.</p>
        <p>Row #2 has two conditions of its own. The rotation curves count only if the gas in those galaxies is not underestimated by 2 to 3 times. The lensing evidence
          needs a rule for how light bends, which the framework has not written (<a href="/honest-assessment#lensing-ceiling" style={{ color: 'var(--color-accent-blue)' }}>conditions</a>).</p>
      </div>

      <h2 id="decisions-pending">Decisions Pending on the Project Lead</h2>
      <div id="pending-decisions" className="card" style={{ scrollMarginTop: '5rem', marginBottom: '1rem', fontSize: '0.85rem', borderLeft: '3px solid #8b5cf6' }}>
        <p style={{ margin: '0 0 0.4rem', color: 'var(--color-text-primary)' }}>
          <strong>Decisions queued on the project lead ({PENDING_DECISIONS.length}), oldest first.</strong>{' '}
          <span style={{ color: 'var(--color-text-secondary)' }}>
            Each is a fork the AI tracks have analysed and cannot settle. Until they are decided the framework is a family of variants
            with no single committed member, so a new dataset can refute a variant but not &ldquo;the framework&rdquo;. The default column
            says what this site does meanwhile.{' '}
            <strong>{PENDING_DECISIONS.filter(d => d.definesModel).length} of the {PENDING_DECISIONS.length} are not housekeeping: they are choices of what the theory is</strong>{' '}
            (its dark-energy reading, its dark-matter story, its force law, how light moves, its headline equation, its substrate&apos;s update rule), marked
            &ldquo;defines the model&rdquo; below; the oldest has waited since 2026-08-12. {MODEL_NOT_FIXED_SENTENCE}
          </span>
        </p>
        <p id="union" style={{ margin: '0 0 0.5rem', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
          <strong style={{ color: 'var(--color-text-primary)' }}>What would refute the whole family?</strong>{' '}
          Read as the <em>union</em> of the variants actually written down, the family has a failure condition that does not wait on any decision:
          every row of the function &times; instrument matrix excluded (<Link href="/for-researchers/dynamics#dynamics-per-branch" style={{ color: 'var(--color-accent-blue)' }}>dynamics by branch</Link>;
          explorer 2026-11-29). On data already in hand that condition is met inside the framework&apos;s own &gamma; range, in the &ldquo;excluded or losing&rdquo; sense: of the three cells that were open on 2026-11-30, the third has now been run and is closed, and the other two are losing without being excluded. The three cells:
          (i) density-keyed laws at &gamma; = 2 with a knee at or below 10<sup>&minus;3</sup> M<sub>&#x2609;</sub>/pc&sup3;, which survive lunar ranging but lose on SPARC like every density-keyed law;
          (ii) the algebraic acceleration-keyed reading with no external-field effect, which is not a field theory, passes perihelia only at &gamma; &#x2273; 0.87, and is already
          disfavoured by the trend across Chae 2023&apos;s two binned wide-binary points (4.7&ndash;6.4&sigma;); Gaia DR4, released 2 December 2026 ({DR4_ANALYSES}), is the next data that can read it;
          (iii) the QUMOND compander at &gamma; = 2&ndash;3 with heavy discs: <strong>closed 2026-11-30</strong>. Cell (iii) passed Cassini only on a likelihood since superseded; on the footing calibrated against the published analyses it fails at 5.5&ndash;7&sigma; with M/L free. Holding the disc M/L centre at up to 3 (six times stellar populations) does not rescue it: 5.0&sigma; at &gamma; = 2 and 3.8&sigma; at &gamma; = 3, at a SPARC cost near +1,500 (explorer 2026-11-30, registered before the run; with galaxy-level widths, at least 3.9&sigma; and 3.0&sigma;). The pass the superseded likelihood found needed distances and inclinations pinned. The family&apos;s &gamma; &rarr; &infin; boundary, &mu; = tanh(g/a<sub>0</sub>&prime;), does pass at an M/L centre of about 1.0, but &gamma; has dropped out of it and the framework&apos;s &gamma; rule stops at 2; it is a MOND interpolating function, and the Milky Way&apos;s rotation curve presses it as it presses MOND&apos;s sharp members. So every written variant inside the framework&apos;s &gamma; range that has an equation is excluded or losing, and what keeps &ldquo;the framework&rdquo; unrefuted is variants nobody has written, not data. Two limits on that sentence: cells (i) and (ii) are losing, not excluded (cell (ii) is the one <Link href="/wide-binaries#dr4" style={{ color: 'var(--color-accent-blue)' }}>Gaia DR4</Link> can still move, and only towards MOND&apos;s answer), and whether the union is the family&apos;s failure condition is a reading this site proposed, not one the project lead has adopted.
        </p>
        <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--color-dark-border)' }}>
              <th style={{ padding: '0.25rem 0.4rem' }}>Routed</th>
              <th style={{ padding: '0.25rem 0.4rem' }}>Decision</th>
              <th style={{ padding: '0.25rem 0.4rem' }}>Default meanwhile</th>
            </tr>
          </thead>
          <tbody>
            {PENDING_DECISIONS.map(d => (
              <tr key={d.item} style={{ borderBottom: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
                <td style={{ padding: '0.25rem 0.4rem', whiteSpace: 'nowrap', fontFamily: 'monospace' }}>{d.routed}</td>
                <td style={{ padding: '0.25rem 0.4rem' }}><Link href={d.page} style={{ color: 'var(--color-accent-blue)' }}>{d.item}</Link>{d.definesModel && <span style={{ marginLeft: '0.4rem', fontSize: '0.72rem', color: '#f59e0b', border: '1px solid rgba(245,158,11,0.4)', borderRadius: '0.25rem', padding: '0 0.3rem', whiteSpace: 'nowrap' }}>defines the model</span>}</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>{d.defaultIfNone}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>

      <RelatedConcepts currentPath="/count-rules" />
    </>
  );
}
