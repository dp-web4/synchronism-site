import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import { MODEL_NOT_FIXED_SENTENCE, FRAMEWORK_CONTENT_CRITERION, PENDING_DECISIONS } from '@/lib/ledger';

export const metadata: Metadata = {
  title: 'How the 6 Is Counted, and What Is Undecided',
  description: 'The counting rules behind the 6 refutations, why other rules give 4 to 8, and the decisions still waiting on the project lead.',
};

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
            <div id="how-firm-is-the-6" style={{ marginBottom: '1rem', fontSize: '0.9rem', maxWidth: '75ch', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
              <span style={{ display: 'block', marginTop: '0.3rem' }}>
                The number depends on counting rules the project lead has not chosen: 4 to 8 under rules already on file
                (<a href="#count-rule" style={{ color: 'var(--color-accent-blue)' }}>the rules</a>), and at most 5 of the six are independent.
                Not all six are decisive tests on outside data. The &gamma;&nbsp;=&nbsp;2 pin (row #3) sits at
                the threshold once each galaxy counts once instead of each data point, and row #6 is a construction check, not data.
                Two of them (TEST-09, TEST-10) test one cap (a ceiling on how much extra gravity the formula can add). On
                rotation curves TEST-09 fires only under the site&apos;s choice of cap; TEST-10 fires under every candidate cap,
                though at the most permissive one (6.39) its M/L-independent part rests on two gas-dominated galaxies; there the cap is
                excluded instead by one dwarf spheroidal, Draco (5&ndash;11&sigma; at the heaviest plausible stars under Wolf et al. 2010&apos;s mass estimator with every error source carried, no gas and no rule about light needed; about 12&sigma; on the dispersion error alone under Walker et al. 2009&apos;s smaller estimator). Crater II, which gave 4.2&sigma;, is observed to be disrupting (Limberg et al. 2025: a &asymp;7&sigma; velocity gradient along its tidal debris track), so it is not an equilibrium test (explorer 2026-11-19). Galaxy
                weak-lensing data exclude the framework&apos;s own cap whichever way light is assumed to bend, and the most permissive cap only if hidden baryons are below about 6&times; the stars and cold gas. Those two share one cause, so no more than
                five are independent. Under every counting rule on file four of the six stay: row #2 (TEST-10), row #4 (the
                environment run), row #5 (TEST-25, the Cassini row inherited from MOND) and row #6 (the Bell/CHSH construction
                check). The other two (row #1 TEST-09, row #3 the &gamma;&nbsp;=&nbsp;2 pin) depend on the rule. Of those four, only row #2 refutes
                the framework&apos;s own content on outside data; of all six, three do (#1, #2, #3). <em>Criterion, stated once:</em> {FRAMEWORK_CONTENT_CRITERION} The TEST-25 row survives dropping bulge-dominated galaxies too: 5&ndash;7&sigma; at &gamma; = 2 and 4&ndash;5.5&sigma; at &gamma; = 3 on the calibrated footing (galaxy-level vs point-level errors).
              </span>
            </div>

      <h2>The rules</h2>
      <p id="count-rule" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem', scrollMarginTop: '5rem', marginBottom: '0.75rem' }}>
        <strong>The counting rules on file, and what each does to the 6</strong>. Deltas from the research ledger (2026-10-13, 10-16, 10-18, 10-24):
        &minus;1 if TEST-09 must exclude its threshold at 2&sigma; (the margin is 0.95&sigma; on a paired galaxy bootstrap, ~1.2&sigma; in the 07-18 run; this is a different rule from the zero-tolerance 2&sigma; <em>separation</em> on Tier 1, under which TEST-09 fires at all three ceilings); &minus;1 under any rule with a significance term for the &gamma; = 2 pin, which is a preference of about 2&sigma; once each law gets its own global &Upsilon;
        (&Delta;BIC +46 by point, galaxy-bootstrap 95% &minus;26 to +132; +2.7 by galaxy); TEST-25 does not move;
        +1 if the executed uniform G/C growth reading is admitted as a run; +1 if TEST-04a fires on a point-estimate rule
        (0.516 &gt; 0.46, on a withdrawn mechanism). Range 4&ndash;8; at most 5 of the six are independent. The floor of 4 is
        rows #2 (TEST-10), #4 (environment), #5 (TEST-25, inherited from MOND) and #6 (Bell/CHSH, not data); rows #1 and #3 are the ones that move. Of the four, only
        TEST-10 is an external-data refutation of content the framework itself asserts: #6 is a simulation, outside the rule&apos;s
        &ldquo;on data&rdquo; wording, #4 refuted a registered &gt; 20% amplitude that the framework&apos;s own equation cannot produce, and #5 fails McGaugh&apos;s own function too. TEST-10, the floor&apos;s one data refutation of the framework&apos;s own content, is census-conditional on both of its legs: on rotation curves, three galaxies stay above the most permissive cap at &ge; 3&sigma; with distance, inclination and M/L propagated, unless their gas is under-counted by &times;2&ndash;3 (explorer 2026-10-29); on lensing, unless hidden baryons exceed about 2&ndash;3&times; stars plus cold gas, and conditional on a light-deflection rule the framework has not written (<a href="/honest-assessment#lensing-ceiling" style={{ color: 'var(--color-accent-blue)' }}>conditions</a>). The criterion behind &ldquo;content the framework itself asserts, on outside data&rdquo; is stated once in the paragraph above. Choosing the rule is the
        project lead&apos;s decision, not the site&apos;s. <strong>Read &ldquo;floor&rdquo; as &ldquo;survives every counting rule on file&rdquo;, not as a floor of empirical tests:</strong> #6&apos;s outcome was fixed by Bell&apos;s theorem before it ran (a local construction cannot exceed S = 2), so the floor holds 3 tests on data, and 1 outside-data refutation of the framework&apos;s own content. In one line: <em>6 as counted (3 on the framework&apos;s own content; 1 of those in every rule on file)</em>.
      </p>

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
          disfavoured by the trend across Chae 2023&apos;s two binned wide-binary points (4.7&ndash;6.4&sigma;); Gaia DR4, released 2 December 2026 with two unreviewed wide-binary analyses so far, is the next data that can read it;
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
