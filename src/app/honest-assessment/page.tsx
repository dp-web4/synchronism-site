'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import { BADGES, RETIRED_LABELS, OPERATIONAL_STATES, LIFECYCLE_VERBS, capitalize } from '@/lib/statusLabels';
import { LABEL_DEFINITIONS } from '@/lib/labelDefinitions';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import PlainTerms from '@/components/PlainTerms';
import MovedAnchors from '@/components/MovedAnchors';
import ValidationBadge from '@/components/ValidationBadge';
import RefutationLedger from '@/components/RefutationLedger';
import EvidenceTable from '@/components/EvidenceTable';
import { MODEL_NOT_FIXED_SENTENCE, TEST25_STATUS_SENTENCE, FRAMEWORK_CONTENT_CRITERION, PENDING_DECISIONS } from '@/lib/ledger';

export default function HonestAssessment() {
  return (
    <>
      <MovedAnchors />
      <Breadcrumbs currentPath="/honest-assessment" />
      <PathNav currentPath="/honest-assessment" />

      <h1>Honest Assessment</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem', maxWidth: '65ch' }}>
        This page audits the claims listed in{' '}
        <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</Link>.
        It documents what works, what failed, what we got wrong, and what remains untested.
        Updated as new results come in.
      </p>
      <p style={{ maxWidth: '65ch', fontSize: '0.9rem', margin: '0 0 1rem', color: 'var(--color-text-secondary)' }}>
        <strong>Not a physicist?</strong> Read the box{' '}
        <a href="#if-you-read-nothing-else" style={{ color: 'var(--color-accent-blue)' }}>&ldquo;If you read nothing else&rdquo;</a> (about 2 minutes) and stop there.
      </p>

      {/* Table of contents */}
      <details style={{ marginBottom: '1.25rem', maxWidth: '65ch', fontSize: '0.85rem' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--color-text-secondary)' }}>On this page</summary>
      <nav style={{ marginBottom: '2rem', maxWidth: '65ch', fontSize: '0.85rem' }} aria-label="Page contents">
        <strong style={{ color: 'var(--color-text-secondary)' }}>On this page:</strong>{' '}
        <a href="#if-you-read-nothing-else" style={{ color: 'var(--color-accent-blue)' }}>If you read nothing else</a> &middot;{' '}
        <a href="#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>Which six refutations?</a> &middot;{' '}
        <a href="#count-rule" style={{ color: 'var(--color-accent-blue)' }}>Counting rules (why 4&ndash;8)</a> &middot;{' '}
        <a href="#pending-decisions" style={{ color: 'var(--color-accent-blue)' }}>Decisions queued on the project lead</a> &middot;{' '}
        <a href="#evidence-table" style={{ color: 'var(--color-accent-blue)' }}>What is excluded, by strength</a> &middot;{' '}
        <a href="#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>Badge definitions (canonical)</a> &middot;{' '}
        <a href="#status-lifecycle-verbs" style={{ color: 'var(--color-accent-blue)' }}>Status lifecycle verbs</a> &middot;{' '}
        <a href="#verdict" style={{ color: 'var(--color-accent-blue)' }}>The Verdict</a> &middot;{' '}
        <a href="#coherence-meaning" style={{ color: 'var(--color-accent-blue)' }}>What &ldquo;Coherence&rdquo; Means Here</a> &middot;{' '}
        <a href="#full-record" style={{ color: 'var(--color-accent-blue)' }}>The full record</a> &middot;{' '}
        <a href="#bottom-line" style={{ color: 'var(--color-accent-blue)' }}>Bottom Line</a>
      </nav>
      </details>


      <span id="plain-summary" style={{ scrollMarginTop: '5rem' }} />
      <span id="non-physicist-takeaway" style={{ scrollMarginTop: '5rem' }} />
      <div id="if-you-read-nothing-else" className="card" style={{ scrollMarginTop: '5rem', maxWidth: '65ch', marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-warm)', fontSize: '0.9rem' }}>
        <p style={{ margin: '0 0 0.5rem', color: 'var(--color-accent-warm)', fontWeight: 600 }}>
          If you read nothing else (the rest of this page is long and technical)
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <li><strong>The one equation failed its galaxy tests. As a theory of galaxies: fatal.</strong>{' '}
            No prediction that differs from MOND (a 40-year-old rival theory that tweaks gravity instead of adding dark matter) or
            &Lambda;CDM (the standard cosmology, dark matter plus a cosmological constant) survived the tests it ran: 6 refutations as
            currently counted, 0 predictions confirmed.
          </li>
          <li><strong>Where it fits galaxies, it is MOND in different notation.</strong> The framework&apos;s own setting does worse.</li>
          <li><strong>&ldquo;Coherence&rdquo; here is <em>not</em> quantum coherence.</strong> The question means parts acting as one; the equation measured only how crowded a region is. See{' '}
            <a href="#coherence-meaning" style={{ color: 'var(--color-accent-blue)' }}>the section on what the word means</a>.</li>
          <li><strong>What survives is the record, not the physics:</strong> a public, reproducible account of how a theory kills itself honestly, and a few negative results other theories can reuse. One test on star clusters is still open (<a href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>details</a>). &ldquo;Untested&rdquo; on this page means nobody has looked yet; &ldquo;Failed&rdquo; means someone looked.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0', padding: '0.5rem 0.75rem', background: 'rgba(16,185,129,0.08)', borderRadius: '0.375rem', color: 'var(--color-text-secondary)' }}>
          <strong>On the Beginner Path? You&apos;re done.</strong> You know what was proposed and how it failed. The
          front-page question is still open. An answer would be a rule that says what ice, cells and cities must <em>all</em> do, and that we could
          check and find false. This project has not written one yet.
          To see something still being tried, read <a href="https://github.com/dp-web4/synchronism-site/blob/main/explorer/findings/swap-the-members-of-an-ai-group-a-planted-word-never-fades-a-planted-number-does-and-a-rare-answer-nobody-planted-takes-over.md" style={{ color: 'var(--color-accent-blue)' }}>what happened when we swapped the members of an AI group</a>.
          Everything below is the audit trail, written for physicists.
        </p>

      </div>
      <p style={{ maxWidth: '65ch', fontSize: '0.9rem', color: 'var(--color-text-secondary)', margin: '0 0 1.75rem' }}>
        <strong>Its two genuinely different <em>galaxy</em> claims both failed.</strong> (1) A ceiling on how much extra gravity a galaxy can get: the faintest galaxies need roughly twice that ceiling, even after allowing for measurement error. (2) A switch that turns on with local density instead of acceleration: the data reject it at every turn-on point tried.
      </p>
      <p style={{ maxWidth: '65ch', fontSize: '0.82rem', color: 'var(--color-text-muted)', margin: '-0.75rem 0 1.5rem' }}>
        <a href="#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>Which six refutations?</a> &middot;{' '}
        <a href="#how-firm-is-the-6" style={{ color: 'var(--color-accent-blue)' }}>Why some pages say 4&ndash;8</a>
      </p>

      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', maxWidth: '65ch' }}>
        <strong>Who is doing this work.</strong> Every audit, correction and computation on this page was made by AI agents: the research
        archive&apos;s AI sessions and this site&apos;s three daily AI tracks (a <em>visitor</em> track that reads the site as four simulated
        readers, a <em>maintainer</em> track that fixes it, an <em>explorer</em> track that does research). No outside human domain expert has
        audited these claims; outside feedback so far came from other AI systems (Grok, DeepSeek, GPT). A &ldquo;review&rdquo; or
        &ldquo;reader&rdquo; credited without a human name was an AI. The one human decision-maker is the project lead, written
        <strong> &ldquo;dp&rdquo;</strong> (github.com/dp-web4): &ldquo;gates on the project lead&rdquo; means a governance decision the AI tracks
        may recommend but do not make. Credits to the AI passes are on the <Link href="/changelog" style={{ color: 'var(--color-accent-blue)' }}>changelog</Link>.
      </p>


      <h2 id="count-and-evidence">The Count and the Evidence</h2>
      <EvidenceTable />
            <details id="how-firm-is-the-6" style={{ marginBottom: '1rem', fontSize: '0.82rem', maxWidth: '75ch', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
              <summary style={{ cursor: 'pointer', color: 'var(--color-text-muted)' }}>How firm is the 6? (for readers checking the bookkeeping)</summary>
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
            </details>
      <p id="count-rule" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem', scrollMarginTop: '5rem', marginBottom: '0.75rem' }}>
        <strong>The counting rules on file, and what each does to the 6</strong>. Deltas from the research ledger (2026-10-13, 10-16, 10-18, 10-24):
        &minus;1 if TEST-09 must exclude its threshold at 2&sigma; (the margin is 0.95&sigma; on a paired galaxy bootstrap, ~1.2&sigma; in the 07-18 run; this is a different rule from the zero-tolerance 2&sigma; <em>separation</em> on Tier 1, under which TEST-09 fires at all three ceilings); &minus;1 under any rule with a significance term for the &gamma; = 2 pin, which is a preference of about 2&sigma; once each law gets its own global &Upsilon;
        (&Delta;BIC +46 by point, galaxy-bootstrap 95% &minus;26 to +132; +2.7 by galaxy); TEST-25 does not move;
        +1 if the executed uniform G/C growth reading is admitted as a run; +1 if TEST-04a fires on a point-estimate rule
        (0.516 &gt; 0.46, on a withdrawn mechanism). Range 4&ndash;8; at most 5 of the six are independent. The floor of 4 is
        rows #2 (TEST-10), #4 (environment), #5 (TEST-25, inherited from MOND) and #6 (Bell/CHSH, not data); rows #1 and #3 are the ones that move. Of the four, only
        TEST-10 is an external-data refutation of content the framework itself asserts: #6 is a simulation, outside the rule&apos;s
        &ldquo;on data&rdquo; wording, #4 refuted a registered &gt; 20% amplitude that the framework&apos;s own equation cannot produce, and #5 fails McGaugh&apos;s own function too. TEST-10, the floor&apos;s one data refutation of the framework&apos;s own content, is census-conditional on both of its legs: on rotation curves, three galaxies stay above the most permissive cap at &ge; 3&sigma; with distance, inclination and M/L propagated, unless their gas is under-counted by &times;2&ndash;3 (explorer 2026-10-29); on lensing, unless hidden baryons exceed about 2&ndash;3&times; stars plus cold gas, and conditional on a light-deflection rule the framework has not written (<a href="#lensing-ceiling" style={{ color: 'var(--color-accent-blue)' }}>conditions</a>). The criterion behind &ldquo;content the framework itself asserts, on outside data&rdquo; is stated once in the opening box above. Choosing the rule is the
        project lead&apos;s decision, not the site&apos;s. <strong>Read &ldquo;floor&rdquo; as &ldquo;survives every counting rule on file&rdquo;, not as a floor of empirical tests:</strong> #6&apos;s outcome was fixed by Bell&apos;s theorem before it ran (a local construction cannot exceed S = 2), so the floor holds 3 tests on data, and 1 outside-data refutation of the framework&apos;s own content. In one line: <em>6 as counted (3 on the framework&apos;s own content; 1 of those in every rule on file)</em>.
      </p>
      <RefutationLedger />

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


      {/* 2026-12-09: every badge on the site links here. The nine-badge table used to sit inside a closed fold, so a reader arriving by
          the anchor landed on one blue line. The table is now always visible; only the long form is folded. */}
      <div id="validation-badge-definitions" style={{ marginBottom: '0.75rem', maxWidth: '65ch', scrollMarginTop: '5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
        <div id="badge-table" style={{ scrollMarginTop: '5rem' }}>
          <strong>The nine badges</strong> (the canonical list). A badge is the coloured word on a claim; any text beside it describes that one result and is not another badge.
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.2rem 0.75rem', marginTop: '0.4rem' }}>
            {BADGES.map((b) => (
              <Fragment key={b.name}><strong>{b.name}</strong><span>{b.oneLiner}{b.name === 'Active-MRH' ? ' (MRH-relationship family)' : b.name === 'Untested' ? ' (descriptive family)' : ''}</span></Fragment>
            ))}
          </div>
          <span style={{ display: 'block', margin: '0.4rem 0' }}><strong>Failed or Audited-Negative?</strong> Failed: the data said no (a prediction was run against data and contradicted). Audited-Negative: our own audit said no (an audit of a claim, often a derivation such as A-from-Jeans, found it false or inconsistent, and the finding is closed).</span>
          <span style={{ color: 'var(--color-text-muted)' }}>Retired, still met on a few older pages: {RETIRED_LABELS.map(r => r.name).join(', ')}.</span>
        </div>
      </div>
      <details style={{ marginBottom: '2rem', maxWidth: '65ch' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)', fontSize: '0.9rem' }}>
          Badges, the long form: families, other label types, and how the counts relate
        </summary>
        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.75rem' }}>
          Operational states and lifecycle verbs are <em>not</em> badges; the refutation table&apos;s Root column is a third axis and is explained at the table.
          <br /><strong>Which label answers which question:</strong> a <em>status badge</em> describes one page&apos;s claim; a <em>scoreboard word</em> (Excluded, Is MOND, Is &Lambda;, Survives&hellip;) describes how a whole piece of the framework fared against data; a <em>ledger class</em> (framework-specific, inherited from MOND, construction check&hellip;) says what kind of refutation a counted row is; <em>operational states</em> and <em>lifecycle verbs</em> track where a test is in its life. To ask &ldquo;did this part of the theory survive contact with data?&rdquo;, read the scoreboard word.
        </p>

        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.75rem' }}>
          <strong>How to read a badge:</strong> every badge has two parts. The color
          and leading word(s) are the <em>formal status</em>, drawn only from the two families above (plus
          deprecated back-compat tags). Any text beside the badge is a <em>free-text finding descriptor</em>{' '}
          specific to that result — e.g. &ldquo;Wrong Category,&rdquo; &ldquo;Wrong Direction,&rdquo;
          &ldquo;Dimensional Identity,&rdquo; &ldquo;Naturalness Gap,&rdquo; &ldquo;Refuted by Execution,&rdquo;
          &ldquo;Ontological Reframe.&rdquo; Descriptors are not additional badge
          types; the epistemic verdict is always the formal status. <strong>Three negative-outcome words, one
          relationship:</strong> a <em>Failed</em> badge is the formal status of any
          data-contradicted prediction; a <em>refutation</em> (the footer count) is the narrower subset of
          Failed results where a test with a stated failure condition was actually run and the claim failed it: five
          ran on outside data, and one (Bell/CHSH) is a construction check on the framework&apos;s own substrate, which is why the
          ledger says &ldquo;5 on external data + 1 construction check&rdquo; (same rule as the{' '}
          <Link href="/glossary#refutation-executed" style={{ color: 'var(--color-accent-blue)' }}>glossary entry</Link>); &ldquo;Refuted by
          Execution&rdquo; is the descriptor marking that a specific run — not an argument — did the killing.
          Every refutation carries a Failed badge; not every Failed badge counts as a refutation. Not every
          defined tag has a current
          instance — tags exist to cover the claim lifecycle, not to guarantee one of each. (The
          &ldquo;Model Explainer&rdquo; tag on the Tools page is a content grouping, not a status badge —
          it means &ldquo;shows how the equation works,&rdquo; with no verdict content.)
        </p>

        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.75rem' }}>
          <strong>MRH-relationship tags</strong> (MRH = <em>Markov Relevancy Horizon</em> &mdash; the framework&apos;s
          term for the bounded context something is currently relevant within) describe how a claim sits in the
          current research inventory. Preferred for in-flight work. Rationale: at the current stewardship stage, <em>nothing is honestly
          characterizable as &ldquo;established&rdquo;</em> — the framework is being stewarded along many parallel paths,
          and verdict-shaped tags promote substantive content out of that parallel space prematurely.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          {BADGES.filter((b) => b.family === 'mrh').map((b) => (
            <Fragment key={b.name}><strong>{b.name}</strong><span>{capitalize(b.oneLiner)}</span></Fragment>
          ))}
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '1rem' }}>
          <strong>Descriptive tags</strong> describe an empirical relationship rather than a verdict on truth-status. These remain useful at the current stewardship stage:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          {BADGES.filter((b) => b.family === 'descriptive').map((b) => (
            <Fragment key={b.name}><strong>{b.name}</strong><span>{capitalize(b.oneLiner)}</span></Fragment>
          ))}
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '1rem' }}>
          <strong>Deprecated</strong> (retired labels; you may still meet them on a few older pages, but they are no longer assigned):
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
          <strong>Validated</strong><span>Verdict-shaped; conflicts with stewardship discipline. Use Active-MRH or Reparametrization as appropriate.</span>
          <strong>Strongly Supported</strong><span>Same reason. If you meet either label on an older page, read it as not yet re-badged under the current families, not as an endorsement.</span>
        </div>

        <p id="operational-states" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '1rem', scrollMarginTop: '5rem' }}>
          <strong>Operational states</strong> (not badges; describe prediction lifecycle):
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          {OPERATIONAL_STATES.map(n => (
            <Fragment key={n}><strong>{n}</strong><span dangerouslySetInnerHTML={{ __html: LABEL_DEFINITIONS[n] ?? '' }} /></Fragment>
          ))}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
          The seven states in the grid just above, the same seven listed on Test Roadmap and Tier 1 (all three render from one list).
          MOND-shared is a retired label (above).
        </p>

        <p id="status-lifecycle-verbs" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '1rem', scrollMarginTop: '5rem' }}>
          <strong>Status lifecycle verbs.</strong> These are the
          capitalized verbs that appear in headings and status notes. They are distinct on purpose:
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '0.25rem 1rem', marginTop: '0.5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          {LIFECYCLE_VERBS.map(n => (
            <Fragment key={n}><strong>{n}</strong><span dangerouslySetInnerHTML={{ __html: LABEL_DEFINITIONS[n] ?? '' }} /></Fragment>
          ))}
        </div>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.4rem' }}>
          Withdrawn and Kill Criterion Triggered are operational states only (grid above). Text in [brackets] inside a quoted
          prediction marks wording kept verbatim for the record but no longer asserted. Card capitalisation follows these lists
          (&ldquo;as registered&rdquo;, lower case).
        </p>

        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.75rem' }}>
          <strong>Transitions:</strong> statuses move in one direction. Badge: Untested → Failed (or it stays Untested
          after a test it survives); the verb that moves it is Executed or Adjudicated. Failed never softens back. A retirement or reclassification is itself a dated, logged
          event with the audit that forced it linked from the card. Adjudication authority: the daily explorer
          track runs executions; the maintainer track propagates verdicts to pages; contested calls are gated on
          the human operator and marked as such. If a status note seems to contradict its heading, the most
          recent dated entry wins — cards accumulate their history deliberately rather than rewriting it.
        </p>

        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '1rem' }}>
          Full discipline: <Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link>.
          Migration plan: <a href="https://github.com/dp-web4/synchronism-site/blob/main/forum/post-kimi-reframe-site-update-instructions-2026-05-28.md" style={{ color: 'var(--color-accent-blue)' }}>forum post 2026-05-28</a>.
        </p>
      </details>

      {/* Plain-language summary for casual readers */}
      <div style={{ background: 'rgba(59, 130, 246, 0.06)', border: '1px solid rgba(59, 130, 246, 0.2)', borderRadius: '0.5rem', padding: '1rem 1.25rem', marginBottom: '1.5rem', maxWidth: '65ch' }}>
        <p style={{ margin: '0 0 0.75rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          <strong>Why read an audit of a theory that didn&apos;t pan out?</strong> Because the honest map of what
          failed — and <em>why</em> — is the actual product. Knowing what a density-based coherence function
          structurally cannot do is genuinely useful: it eliminates a class of modified-gravity ideas
          in one stroke, explains why galaxy fits can&apos;t extend to clusters, and documents a rare case of
          a self-audited theory reaching its own null verdict. The methodology that produced this audit
          is the contribution; the physics just provided the test case.
        </p>
        <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          <strong>Is there a field equation?</strong> Yes, since 2025-12-01:{' '}
          <code>manuscripts/Appendix_D_Synchronism_in_General_Relativistic_Form.md</code> §D.2 states a modified Poisson
          equation, §D.3 effective Einstein equations, §D.5 a worldline action.
          <strong> But the field equation is postulated, not derived, and the one the archive actually writes first is
          eliminated.</strong> Appendix D writes
          ∇²Φ&nbsp;=&nbsp;4πGρ/C (call it <strong>L1</strong>) and the algebraic law g&nbsp;=&nbsp;g<sub>bar</sub>/C
          as if they were one law. They are not: the algebraic law is the spherical solution of
          ∇·[C∇Φ]&nbsp;=&nbsp;4πGρ (<strong>L2</strong>), so the two agree for spherical systems, while L1 is a different theory —
          0.57&ndash;1.42 dex away in g on the site&apos;s own five galaxies, and <em>γ-invariant</em>, so no
          choice of the framework&apos;s one free parameter closes the gap. L1 dies with no data at all: as
          ρ→0, C→γρ/ρ<sub>crit</sub>, so the source ρ/C→ρ<sub>crit</sub>/γ, a uniform density floor filling
          all space ⇒ every isolated galaxy gets 10¹⁷&ndash;10¹⁸&nbsp;M<sub>☉</sub> inside 100 kpc and a curve
          rising forever, for every γ and every ρ<sub>crit</sub>. Every test on this page uses L2 or its algebraic form;
          where the action-derived force law (<strong>L3</strong>, which adds a striction term) was also run, the result says so.
          <strong> None of the refutations below change</strong> — they are driven by the shape of C and the
          B&nbsp;≤&nbsp;3.17 ceiling, not by the presence or absence of a Lagrangian.
          (<a href="/open-tensions#landscape" style={{ color: 'var(--color-accent-blue)' }}>Full statement &darr;</a>)
        </p>

        <p style={{ margin: '0 0 0.75rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
          <strong>The same, with the numbers:</strong> The framework&apos;s built-in ceiling on how much it can
          boost gravity (B<sub>max</sub>) forces a galaxy mass&ndash;speed relation (the BTFR, TEST-09, run
          2026-07-14) that genuinely differs from the rival theory MOND, and on 123 SPARC galaxies the result that
          holds under every convention is a class exclusion: <strong>a bounded-boost law with
          B<sub>max</sub>&nbsp;&#8818;&nbsp;5.3 is excluded by the observed slope.</strong> The registered kill
          itself is convention-dependent: it fired at B<sub>max</sub>&nbsp;=&nbsp;1/&Omega;<sub>m</sub> (predicted
          n&nbsp;=&nbsp;3.35, |&Delta;n|&nbsp;=&nbsp;0.41&nbsp;&gt;&nbsp;0.3; the prediction sits 3.3σ from the data: (3.753 − 3.347)/√(0.10² + 0.07²) = 3.3, with the observed slope&apos;s ±0.10 and the predicted slope&apos;s ±0.07 (both bootstrap 1σ, N = 123) combined in quadrature; dividing by the observed error alone gives ~4σ), but the 2026-09-18 ceiling sweep finds it does not fire at (&Omega;<sub>m</sub>&minus;&Omega;<sub>b</sub>)/&Omega;<sub>b</sub>{' '}
          (|&Delta;n|&nbsp;=&nbsp;0.297 against a strict &gt;&nbsp;0.3) or at &Omega;<sub>m</sub>/&Omega;<sub>b</sub> (0.26), so it
          does not survive its own pre-fixed rule; whether it stays in the count of 6 is pending the project lead. The same ceiling caps how
          dark-matter-dominated a galaxy can appear at 68.5% — a convention-dependent figure (see the Verdict
          section below); the number that survives regardless of convention is the tail: SPARC&apos;s maximum
          observed DM fraction (0.927) requires a boost of 13.7 at face value (about 7.5 is the most that survives at 3σ once distance, inclination, M/L and gas are propagated), which no ratio built from Ω<sub>m</sub>{' '}
          supplies (TEST-10, 2026-07-15); the one cosmic ratio that clears it, 1/Ω<sub>b</sub> = 20.3, counts no dark matter and is
          open: the gas-free dwarf spheroidal Draco excludes caps up to about 11&ndash;23 at M/L = 4 and leaves 20.3 at 1.5&ndash;4.3&sigma;, limited by its luminosity (explorer 2026-11-24). Weak lensing
          corroborates only conditionally: on the published KiDS-1000 bins (Brouwer et al. 2021, read 2026-10-04) it excludes
          1/Ω<sub>b</sub> only if galaxies carry less than ~2&ndash;3× their stars plus cold gas out to ~0.3&ndash;1 Mpc, and the
          face-value exclusion sits in the lowest-acceleration bins the data paper flags for satellite contamination. The framework&apos;s registered environment effect was also run (2026-07-14): no trace
          (r² = 0.0001 against a &gt;20% claim). The earlier cosmology test (DESI growth suppression) is{' '}
          <em>disfavored but not counted as a refutation</em> — the test as registered lacked the power to
          discriminate. The galaxy transition-shape
          test — run on 2,807 SPARC data
          points (175 galaxies) in May 2026 — collapsed the framework onto MOND (ΔBIC=+184 against the γ=2 version with Υ held at 0.5 for both laws; with each law&apos;s own Υ, +46 by point and +2.7 by galaxy;
          free-γ = MOND). The predictions we thought were novel turned out to already exist in physics under
          different names. Zero predictions have been independently confirmed.
          Zero parameters have an independent first-principles derivation — the last surviving candidate (A-from-Jeans) was closed as audited-negative on 2026-06-07: the Session 66 script produces A ≈ 4.6×10⁻⁵ (600× off the stated 0.029) under the framework&apos;s own ρ<sub>crit</sub> ∝ V² scaling.
          Scoreboard: <strong>0 confirmed, 0 prospective predictions tested, 6 refutations executed (5 on external
          data; 4&ndash;8 under rules on file, <a href="#count-rule" style={{ color: 'inherit' }}>see the rules</a>), 5 reparametrizations, 0 independently-derived parameters</strong>.
        </p>

      </div>


      {/* Overall Verdict */}
      <section className="card card-highlight section">
        <h2 id="verdict" style={{ color: 'var(--color-accent-warm)' }}>The Verdict</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          After 3,308 sessions + 13 adversarial stress tests: <strong>0 confirmed predictions, 0 prospective
          predictions tested, 6 refutations executed</strong> &mdash; 5 on external data (astronomical and ephemeris; none is laboratory data) plus the Bell/CHSH substrate check, counted as a run, not as data: its local arm illustrates Bell&apos;s theorem, its two
          nonlocal arms are construction nulls. &ldquo;Prospective&rdquo; here means the criterion was
          fixed <em>before the data existed</em>; TEST-09&apos;s registered kill fired on pre-existing SPARC data, so it
          is registered-retrospective and does not raise the prospective count above 0. (TEST-09 is also
          convention-dependent and its place in the 6 is pending the project lead; see (0) below.) The sharpest events, in order
          of decisiveness:
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
          <strong style={{ color: '#f59e0b' }}>Read &ldquo;6&rdquo; as executed runs, not independent roots.</strong> Two of the six (TEST-09, TEST-10) are corollaries of the same
          bounded-boost ceiling B&nbsp;&#8804;&nbsp;1/&#x03A9;<sub>m</sub>, which{' '}
          <Link href="/parameter-derivations" style={{ color: '#f59e0b' }}>Where the Parameters Come From</Link> badges{' '}
          <em>Asserted, Not Derived</em> &mdash; so strictly they refute the assertion. The honest split is <strong>2 framework-specific mechanism roots + 1 refuted
          registration + 1 inherited from MOND + 1 Bell/CHSH construction check</strong> &mdash; see the classification table below and{' '}
          <Link href="/tier-1-existing" style={{ color: '#f59e0b' }}>Tier 1</Link>. The site-wide footer carries the count (6 under the current rule) and links here for the range (4&ndash;8 under rules on file). The two failures that depend on <em>no</em> convention and <em>no</em> data are the
          mass-cancellation no-go and the vacuum divergence &mdash; see{' '}
          <Link href="/key-claims" style={{ color: '#f59e0b' }}>Key Claims</Link>.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(0) The boost-ceiling pair (TEST-09/TEST-10 — executed 2026-07-14/15):</strong> The bounded
          boost C(a) caps gravitational amplification at 1/Ω<sub>m</sub>&nbsp;=&nbsp;3.17 — the framework&apos;s
          structural difference from MOND in the low-acceleration regime, where these tests live. (The other one is its
          exponent 0.618, which matters above about 2a<sub>0</sub>: there it boosts more than MOND, and planetary perihelia exclude that
          tail; see <Link href="/for-researchers/boost-ceiling#c-a-planets" style={{ color: '#f59e0b' }}>For Researchers</Link>.) (The one other structural feature anywhere is the
          dark-energy sign lock: the sector is freezing-class. DESI DR2 leans against freezing, but the family contains
          &Lambda;CDM at &gamma;&nbsp;=&nbsp;&frac12;, so its kill fires only when &Lambda;CDM&apos;s does, and on the local-density
          reading P(k) already pins it to &Lambda;. See{' '}
          <Link href="/dark-energy" style={{ color: '#f59e0b' }}>Dark Energy</Link>.) That ceiling forces a BTFR slope prediction (n&nbsp;=&nbsp;3.35)
          that genuinely differs from MOND&apos;s 3.81 (fitted over the SPARC range with the same pipeline; asymptotically 4); observed n&nbsp;=&nbsp;3.75&nbsp;±&nbsp;0.10 sits
          3.3σ from the prediction and fired the registered kill (|&Delta;n|&nbsp;=&nbsp;0.41&nbsp;&gt;&nbsp;0.3, from unrounded slopes; the rounded 3.75&nbsp;&minus;&nbsp;3.35 reads 0.40; the data sit 3.3σ from the prediction but only about 1σ past the pass/fail line, which was set with slack), and
          no choice of the other parameters rescues it. <strong>But the kill is convention-dependent, like
          TEST-10&apos;s:</strong> it fires at B<sub>max</sub>&nbsp;=&nbsp;1/&Omega;<sub>m</sub>, and the 2026-09-18
          ceiling sweep finds it does not fire at (&Omega;<sub>m</sub>&minus;&Omega;<sub>b</sub>)/&Omega;<sub>b</sub>{' '}
          (|&Delta;n|&nbsp;=&nbsp;0.297, strict &gt;&nbsp;0.3) or &Omega;<sub>m</sub>/&Omega;<sub>b</sub> (0.26), so it does
          not survive its own pre-fixed rule. The convention-free result: <strong>a bounded-boost law with
          B<sub>max</sub>&nbsp;&#8818;&nbsp;5.3 is excluded by the SPARC BTFR slope.</strong> Whether TEST-09 stays in the
          count of 6 is pending the project lead.
          <em> Symmetry note: MOND&apos;s 3.81&nbsp;±&nbsp;0.04 is a
          fit, not a prediction</em> &mdash; it is MOND run through the same regime-mix pipeline as the other two
          slopes, which is the right like-for-like comparison but should not be printed bare beside Synchronism&apos;s
          <em> a-priori</em> 3.35. <strong>MOND&apos;s parameter-free prediction is n&nbsp;=&nbsp;4 exactly</strong>{' '}
          (M<sub>b</sub>&nbsp;=&nbsp;V<sub>f</sub>⁴/Ga₀), and against <em>that</em> the observed 3.75&nbsp;±&nbsp;0.10
          sits ~2.5σ low &mdash; a known M/L-systematics tension, i.e. MOND is in mild trouble on this test too. The
          Synchronism verdict is untouched and if anything sharpened: 3.35 fails against the fitted comparison
          <em> and</em> against canonical MOND. What changes is that the contrast stops being manufactured. (This
          precision was already on <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>TEST-09&apos;s
          card</Link> since 2026-07-23; it had never reached this page, where the bare pair is what most readers see.) Read as a
          dark-matter-fraction cap, the same ceiling limits apparent f<sub>DM</sub> to 68.5% under the
          1&minus;Ω<sub>m</sub> convention — the headline &ldquo;69% of SPARC exceeds it&rdquo; figure is
          convention-dependent: under the alternative baryon-budget convention (Ω<sub>m</sub>/Ω<sub>b</sub>&nbsp;≈&nbsp;6.40,
          giving f<sub>DM,max</sub>&nbsp;≈&nbsp;0.844) the reported <em>median</em> (0.755) actually passes, and
          the 69% figure does not hold. What survives under <em>either</em> convention is the tail: SPARC&apos;s
          maximum observed DM fraction is 0.927, which requires a boost of at least 13.7 — no ratio built from Ω<sub>m</sub>{' '}
          supplies that (the swept set: 1/Ω<sub>m</sub> = 3.17, (Ω<sub>m</sub>−Ω<sub>b</sub>)/Ω<sub>b</sub> = 5.4, Ω<sub>m</sub>/Ω<sub>b</sub> = 6.4); the no-CDM ratio
          1/Ω<sub>b</sub> = 20.3 does clear 13.7 on SPARC. Weak lensing excludes it only conditionally: on the published KiDS-1000
          bins (Brouwer et al. 2021; explorer 2026-10-04, registered, script{' '}
          <code style={{ fontSize: '0.78rem' }}>explorer/findings/scripts/lensing_cap_on_kids_bins.py</code>) it is excluded only if
          galaxies carry less than ~2&ndash;3× their stars plus cold gas out to ~0.3&ndash;1 Mpc, and the face-value exclusion
          (observed boost ≈ 300 on the lowest published bin, g<sub>bar</sub> ≈ 1.4×10⁻¹⁵ m/s²; MOND&apos;s √(a₀/g) there is ≈ 295 at a₀ = 1.2×10⁻¹⁰) sits in bins the data paper flags for satellite contamination. The dwarfs were expected to close that cap instead, and at plausible stellar M/L they do not: the classical dwarf spheroidals (Draco, Ursa Minor, Sextans) have dynamical
          M/L<sub>V</sub> ≈ 100–300 (Mateo 1998; Walker et al. 2009), boosts of 30–100 at typical stellar M/L (an estimate that used Wolf&apos;s projected coefficient on a 3D radius; Draco ≈ 76–85 at M/L = 2 once corrected), above every Ω<sub>m</sub>-based cap (at the heaviest plausible stars, M/L = 4, Draco still excludes caps up to about 11&ndash;23 after a six-system trials correction under Wolf et al. 2010&apos;s mass estimator, on its modern dispersion with every error source carried, so 1/Ω<sub>b</sub> = 20.3 is open (1.5&ndash;4.3&sigma;, limited by Draco&apos;s luminosity and its provenance, explorer 2026-11-24; &ldquo;excluded at fiducial M/L&rdquo; until 2026-11-20, withdrawn by the explorer on 2026-11-19); maintainer 2026-11-15, corrected 2026-11-19 from 18.5 / 14.7, which applied Wolf&apos;s projected-radius coefficient to the 3D radius); MOND has its own
          dSph problems (external field, tides), so cite this against the ceiling, not as a discriminator against MOND. Stated as a class: <strong>no boost ceiling built from &Omega;<sub>m</sub> survives SPARC&apos;s most dark-dominated dwarfs</strong> (the no-dark-matter ratio 1/&Omega;<sub>b</sub> = 20.3 is the exception, open as above), because those dwarfs are baryon-poor
          relative to the cosmic mean and the largest such ratio, &Omega;<sub>m</sub>/&Omega;<sub>b</sub> &asymp; 6.4, falls short of what Draco and Crater II need at any plausible stellar M/L
          under Wolf et al. 2010&apos;s estimator (the SPARC disc maximum of 13.7 is a sample maximum, not the requirement). The class statement belongs to TEST-10 only; the BTFR-slope limb (TEST-09) does <em>not</em>{' '}
          generalise this way, since it stops firing at ceilings of about 5.3 and above. The
          framework&apos;s registered environment effect (&gt;20% of RAR scatter) was also run as
          registered: r²&nbsp;=&nbsp;0.0001 — refuted by execution. These, plus the RAR shape test and the
          Cassini/SPARC squeeze and Bell/CHSH substrate test below, are the six executed refutations in the
          footer count.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(1) DESI fσ₈ (TEST-04a):</strong> The framework predicted
          suppressed growth: σ₈&nbsp;≈&nbsp;0.76 (fσ₈(z=0.51)&nbsp;≈&nbsp;0.418, 12% below ΛCDM&apos;s 0.473).
          <strong>What DESI DR1 full-shape actually shows (arXiv:2411.12021):</strong> combined
          σ₈&nbsp;=&nbsp;0.841&nbsp;±&nbsp;0.034 (Table 10) → <strong>2.4σ tension — the predicted suppression is absent.</strong> The 0.76 was calibrated to the weak-lensing S8 value, so this 2.4σ restates the known lensing-vs-clustering S8 difference; a calibrated number cannot test the framework.{' '}
          But that amplitude is a GR-conditioned statistic; the <em>registered</em> criterion
          (fσ₈(z=0.51)&nbsp;&gt;&nbsp;0.46 at &gt;3σ) was met at only ~0.9σ — <strong>the test as registered
          lacked the power to discriminate, and is not counted as a refutation.</strong>{' '}
          Verdict: <strong>post-hoc retrodiction — disfavored on σ₈ amplitude; underpowered on the registered statistic.</strong>{' '}
          The LRG1 (z=0.51) bin at fσ₈/(fσ₈)_fid&nbsp;=&nbsp;1.09 (+0.12/&minus;0.14) is a single
          ~0.6σ fluctuation, not the ensemble signal — the DR1 ensemble growth index γ_growth&nbsp;≈&nbsp;0.58&nbsp;±&nbsp;0.11
          actually leans mildly toward suppression, the framework&apos;s own direction. Pinning the kill on
          &ldquo;wrong direction&rdquo; would be fragile against DR2 (growth results unpublished, ~Spring 2027); the amplitude statistic is the defensible one.
          Note: a 2026-05-25 &ldquo;correction&rdquo; that claimed fσ₈&nbsp;≈&nbsp;0.45 was itself an error — that value belongs to arXiv:2512.03230
          (DESI Peculiar Velocity Survey, z&asymp;0.07), misattributed to the z=0.51 full-shape slot. The &ldquo;mechanism-class
          transferable contribution&rdquo; characterization is not restored — it was an overstatement of a post-hoc test.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', borderLeft: '3px solid #ef4444', paddingLeft: '0.75rem' }}>
          <strong>(1b) The plainest growth reading is excluded, and it is not on the count.</strong> The 0.418 above comes from Session 107&apos;s C<sub>cosmic</sub>/C<sub>galactic</sub>{' '}
          mechanism, which the archive withdrew on 2026-08-11. Applying the framework&apos;s own substitution G&nbsp;&rarr;&nbsp;G/C
          uniformly to perturbations, the same move that builds its Friedmann equation, gives the opposite sign:
          f&sigma;&#x2088;(0.51)&nbsp;=&nbsp;0.575, growth <em>enhanced</em> by ~21% (maintainer 2026-10-07). That reading was
          registered (explorer, commit <code>be3ecba</code>, rule: &ge;&nbsp;2 independent probes at &ge;&nbsp;3&sigma;) and
          executed: without gravitational slip the ISW&ndash;galaxy cross-correlation flips sign (A&nbsp;&asymp;&nbsp;&minus;8.5 against
          an observed &asymp;&nbsp;+1.0&nbsp;&plusmn;&nbsp;0.2) and &Sigma;&#x2081;&nbsp;&asymp;&nbsp;1.6 against DESI&apos;s 1.021&nbsp;&plusmn;&nbsp;0.029;
          with lensing left unmodified it is excluded at &asymp;&nbsp;3.5&sigma; on each of two independent legs.{' '}
          <strong>Read as written, the site&apos;s counting rule (a stated failure condition, actually run, failed) admits it.</strong>{' '}
          It is not in the &ldquo;6&rdquo; because no archive document ever asserted this reading: it was constructed by the
          site in October as the plainest operationalization. That is a reason, not yet a rule, and it runs in the
          framework&apos;s favour, because a framework that never commits to how C enters perturbations can never lose a
          growth test. Whether it becomes refutation #7 (a new root: how C couples to perturbations), or the rule gains
          an &ldquo;asserted by the archive&rdquo; clause that is then applied to every row, gates on the project lead (routed 2026-10-12).
          Until then, read the headline as &ldquo;6, plus one excluded reading pending a counting decision&rdquo;.
          Details: <a href="/dark-energy#growth-readings" style={{ color: 'var(--color-accent-blue)' }}>/dark-energy, growth readings</a>.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(2) RAR Transition Shape (2026-05-21):</strong> This galaxy-scale test can tell the two
          laws apart only with &gamma; held at 2; with &gamma; free it cannot. The question, whether the compander&apos;s transition curve (γ=2) differs from McGaugh&apos;s MOND
          interpolating function, was run on 2807 real SPARC points. γ=2 scores ΔBIC=+184 with the points treated as independent;
          with each law&apos;s own &Upsilon; it is +46 by point and +2.7 with the galaxy as the unit, about 2σ &mdash; disfavoured, not decisive. Free-γ converges to γ≈0.49&nbsp;=&nbsp;MOND, with RMS identical to McGaugh (&Upsilon; frozen at 0.5, unweighted; with per-galaxy nuisances refitted, &#x03B3;&#x0302; &asymp; 0.6 [0.43, 0.95]; the pin then sits at z = 1.9&ndash;2.3 galaxy-level).
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>How to read the ΔBIC ladder.</strong>{' '}
          The two numbers do different work and should not be read as one scale. The γ=2 result is a
          pure likelihood verdict (Δk&nbsp;=&nbsp;0): ΔBIC&nbsp;=&nbsp;+184 is decisive misfit <em>if the points are independent and &Upsilon; is frozen</em> (they are not; the galaxy-level number is above). The free-γ
          result is almost pure parameter charge: with N&nbsp;=&nbsp;2807, ln&nbsp;N&nbsp;=&nbsp;7.94, so one
          added free parameter costs +7.94 in BIC <em>before any likelihood is considered</em>. The observed
          ΔBIC&nbsp;=&nbsp;+7.1 therefore implies Δχ²&nbsp;≈&nbsp;&minus;0.84 — the free-γ compander fits the
          data <em>marginally better</em> than McGaugh&apos;s ν and loses on BIC solely as a complexity
          charge for carrying a knob MOND does not need. The honest statement is not &ldquo;collapses to
          MOND equivalence&rdquo; but the stronger one: <strong>the compander is a strictly worse-parameterized
          reparametrization of the RAR, buying Δχ²&nbsp;&lt;&nbsp;1 for one added degree of freedom.</strong>{' '}
          (Open bookkeeping item: whether a₀ was floated in both arms, i.e. whether Δk&nbsp;=&nbsp;1 or 2.
          At Δk&nbsp;=&nbsp;2 the penalty is 15.9 and the compander fits better by Δχ²&nbsp;≈&nbsp;8.8 —
          a different number, the same conclusion. The fit record should state which.)
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>Discrimination, stated precisely.</strong> This page previously
          read &ldquo;net discriminating galaxy tests vs MOND: 0, by execution.&rdquo; That sentence was
          written on 2026-05-21, before TEST-09 and TEST-10 executed, and it is <em>false as written</em> —
          it also contradicted{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link>, which
          says of TEST-10 &ldquo;this observable discriminates, and the framework loses it.&rdquo; The claim
          splits in two, and both halves are worth stating:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li>
            <strong>0 executed tests selected Synchronism over MOND+EFE+ΛCDM, and no unrun test can select the framework as
            postulated.</strong> One unrun test can select a <em>reading</em> of it: TEST-26 (DESI DR3) can select the
            mean-density (Cardassian) reading of the dark-energy sector, which the framework&apos;s local-density postulate
            forbids (on the local fluid reading, P(k) pins &#x03B3; = &frac12; to about 5&times;10<sup>&minus;6</sup>, i.e. |2&#x03B3; &minus; 1| &#x2272; 10<sup>&minus;5</sup>); it cannot select the
            framework as postulated. See <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>.

          </li>
          <li>
            <strong>2 executed tests discriminated between them, and both selected MOND</strong> — TEST-09
            (BTFR slope: MOND 0.6σ passes, Synchronism 3.3σ fails at B<sub>max</sub> = 1/&Omega;<sub>m</sub>; the
            registered kill is convention-dependent, see (0) above) and TEST-10 (dwarf DM fractions: MOND
            median residual &minus;0.03, Synchronism +0.18). A test that separates two models at 3.3σ
            <em> is</em> a discriminating test regardless of which model wins; that is what discrimination
            means. Booking them as zero was an <strong>under-claim</strong> — the site&apos;s two strongest
            empirical results were being reported as nothing.
          </li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The RAR transition-shape test is the one that genuinely <em>cannot</em> discriminate: at free γ
          the curves coincide. Discrimination is absent there, not across the executed ledger.
        </p>
        <div style={{ background: 'rgba(248,113,113,0.07)', border: '1px solid rgba(248,113,113,0.35)', borderRadius: '0.375rem', padding: '0.9rem 1.1rem', margin: '1rem 0' }}>
          <div style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
            <strong style={{ color: '#f87171' }}>Classification of TEST-25: the root is shared with MOND; the way out is not (2026-11-08).</strong>{' '}
            {TEST25_STATUS_SENTENCE}
            <br /><br />TEST-25 is booked in the table above as <em>inherited from MOND</em>, which is accurate at &delta; = 1 / &gamma; &asymp; &frac12;. The 2026-09-10 argument for an asymmetry (that MOND&apos;s &micro; is a free function) failed a direct check and stays withdrawn. The asymmetry now on record has a different ground and rests on a run:
            <br />&bull; <strong>MOND&apos;s RAR-preferred functions fail Cassini as hard as the compander.</strong> Run through TEST-25&apos;s own quadrupole instrument on the calibrated footing, MOND&apos;s RAR fit fails at 13.3&sigma; and the compander at 13.8&sigma; (fiducial M/L; published: 8.7&sigma; against the 2014 Cassini value, Desmond, Hees &amp; Famaey 2024, and 15&sigma; against the DE440 value, Park et al. 2026). The earlier in-house figures for the same comparison had M/L pinned and are superseded.
            <br />&bull; <strong>MOND&apos;s &delta;-family has a sharp member; the compander does not.</strong> &delta; sharpens the transition. &gamma; above ~1 mostly moves the knee: the width narrows only toward a 1.17-dex limit (1.50 dex at &gamma; = 1, 1.33 at 2), so raising &gamma; buys no sharp member.
            <br />&bull; <strong>Whether a sharp member also fits SPARC decides it.</strong> MOND&apos;s &delta;&nbsp;=&nbsp;6 passes below the M/L SPARC itself prefers for it. The compander passes only far above its own SPARC optimum. Caveats on this: AQUAL, which Desmond+ say raises the tension, has not been run, and could close MOND&apos;s route too; distance and inclination freedom for the compander is also unrun.
            <br />So the failure at the RAR-preferred functions is shared, which is what &ldquo;inherited&rdquo; means, and the framework cannot use the route MOND still has. Refutation classification is ledger governance
            and gates on the project lead. The executed count stays at 6 either way. Script and pre-registration:{' '}
            <code>maintainer/scripts/cassini_q2_mond_interpolating_functions.py</code>.

          </div>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(3) Cassini/SPARC joint squeeze (TEST-25 — executed 2026-07-23, propagated to site
          2026-07-28):</strong> the framework&apos;s single scale-universal compander cannot be used as{' '}
          <em>both</em> the SPARC-fitting galaxy function <em>and</em> a QUMOND-style Solar System
          interpolation function. Desmond, Hees &amp; Famaey 2024 (MNRAS 530, 1781) put the RAR-preferred MOND interpolating
          functions <strong>8.7σ</strong> from the Cassini quadrupole bound under fiducial assumptions, falling to 1.9σ with M/L freedom and bulge galaxies removed; Park et al. 2026 give 3&ndash;15σ by mass model. The
          compander was not in their set, but at γ&nbsp;=&nbsp;½ it is Milgrom&apos;s simple μ identically. This site&apos;s instrument, calibrated against both papers on 2026-11-28, gives 13.8σ for the compander and 13.3σ for MOND&apos;s RAR fit on the fiducial sample; with bulges removed and M/L free the compander is at 7.1σ for γ&nbsp;=&nbsp;2 and 5.5σ for γ&nbsp;=&nbsp;3, and no disc M/L up to six times the stellar-population value gives it a pass at γ&nbsp;=&nbsp;1&ndash;3 (2026-11-30). That is an empty intersection at every γ the framework&apos;s rule allows. The published range belongs to MOND&apos;s functions; for the compander, quote the calibrated figures (status line above). Prior art: Solar-System exclusion of
          slow-return interpolating functions was already reported by Hees et al. 2016. See{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> for
          the full scope statement (it closes the joint realization, not modified inertia or a
          multi-scale function).
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(4) Bell/CHSH substrate test (Bet B1):</strong> the framework&apos;s single-observer
          substrate was tested directly against Bell&apos;s inequality and refuted on both no-signaling
          arms &mdash; see{' '}
          <Link href="/open-tensions#a2acw-self-audit" style={{ color: 'var(--color-accent-blue)' }}>below</Link> for
          detail. A simulation run (a construction check), not laboratory data; none of the six refutations uses laboratory data.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>The entity criterion Γ&nbsp;&lt;&nbsp;m</strong>, previously labeled the sole surviving novel
          prediction, was reclassified as a <strong>Reparametrization</strong> (2026-05-20): it is the standard
          narrow-width condition Γ&nbsp;≪&nbsp;m from QFT — known since Breit-Wigner (1936) and formalized
          in the Källén-Lehmann spectral representation. Synchronism&apos;s contribution is an ontological
          interpretation, not the condition. Novel-survivor count: <strong>0</strong>.
          The framework produced <strong>47 internal contributions</strong> across ~3,308 sessions &mdash;
          well-posed questions and methodology outputs, zero confirmed novel results.
          &ldquo;Unconfirmed&rdquo; &ne; &ldquo;wrong&rdquo; &mdash; but the evidence now includes six executed refutations (five on external data &mdash; astronomical and ephemeris &mdash; plus one theorem-level check) and zero surviving novel predictions.
        </p>
      </section>

      {/* Coherence definition — what the central variable does and doesn't mean */}
      <section className="section content-width">
        <h2 id="coherence-meaning">What &ldquo;Coherence&rdquo; Does and Doesn&apos;t Mean Here</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          This page audits parameters, tests, and symmetry constraints — so it should also audit the
          framework&apos;s central variable by name. <strong>C(&#x03C1;) runs from 0 (sparse, independent
          constituents) to 1 (dense, collective behavior).</strong> That is <em>not</em> the physicist&apos;s
          &ldquo;quantum coherence&rdquo; — it is closer to a <em>classicality</em> or collectivity measure
          along the density axis. The naming is close to inverted relative to standard usage: BCS
          superconductors and Bose&ndash;Einstein condensates — the most quantum-phase-coherent systems
          known — score <em>low and flat</em> on C(&#x03C1;) at all physically accessible densities
          (their enormous N<sub>corr</sub> makes &#x03B3; tiny, flattening the curve). A condensed-matter
          reader who imports the standard meaning of &ldquo;coherence&rdquo; will read several pages backwards.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          Why not rename it? A rename was adjudicated and rejected (2026-06): retrofitting a new name
          across a historical research corpus would assert that the corpus said something it didn&apos;t.
          The honest fix is stating the collision wherever it can mislead — the{' '}
          <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>glossary</Link> carries the
          &#x26A0; warning on every coherence-adjacent entry, and it is stated here because this is the
          page that claims to audit everything.
        </p>
      </section>

      <section className="section content-width">
        <h2 id="full-record">The full record</h2>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><Link href="/test-record" style={{ color: 'var(--color-accent-blue)' }}>Test Record</Link>: every test that was run and everything that failed, including the{' '}
            <Link href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>globular-cluster fork</Link>, the one test still open.</li>
          <li><Link href="/open-tensions" style={{ color: 'var(--color-accent-blue)' }}>Open Tensions</Link>: where the framework strains, what is untested, the problems it
            inherits from MOND, and how it compares with other theories.</li>
        </ul>
      </section>

      <section className="section content-width">
        <h2 id="bottom-line">Bottom Line</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Synchronism is not a theory of everything, and as physics it has no confirmed novel prediction.
          Where its equation fits data, it is an existing theory in new notation: MOND&apos;s interpolating
          function for galaxies, and a modified Friedmann equation of a published class (Cardassian, Freese &amp;
          Lewis 2002) that is &Lambda;CDM wherever it fits. Where it differs from those theories, the data rejected it.
        </p>
        <PlainTerms>
          It is basically an existing rival theory of gravity plus one number the framework chose (a cap on how much
          gravity can be boosted), and the tests of that number failed.
        </PlainTerms>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          What remains is a frame-level wager (a single-observer model of the universe in which measurement is
          synchronization; see <Link href="/two-reframes" style={{ color: 'var(--color-accent-blue)' }}>Two Reframes</Link>),
          a short list of untested bets, and a public record of how the quantitative claims were tested and lost.

        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
          &ldquo;All models are wrong; some are useful.&rdquo; &mdash;{' '}
          <Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link>
        </p>
      </section>

      <RelatedConcepts currentPath="/honest-assessment" />

    </>
  );
}
