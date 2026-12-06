'use client';

import Link from 'next/link';
import { Fragment } from 'react';
import { BADGES, RETIRED_LABELS, OPERATIONAL_STATES, LIFECYCLE_VERBS, capitalize } from '@/lib/statusLabels';
import { LABEL_DEFINITIONS } from '@/lib/labelDefinitions';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import RefutationLedger from '@/components/RefutationLedger';
import EvidenceTable from '@/components/EvidenceTable';
import { MODEL_NOT_FIXED_SENTENCE, TEST25_STATUS_SENTENCE, FRAMEWORK_CONTENT_CRITERION, LENSING_LEG_ASSUMPTION, TEST04A_BADGE, TEST04A_BADGE_LABEL, TEST04A_SIGMA_SENTENCE, PENDING_DECISIONS } from '@/lib/ledger';

// One-sentence translation for readers without the statistics vocabulary.
function PlainTerms({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ background: 'rgba(59,130,246,0.07)', borderLeft: '3px solid rgba(59,130,246,0.5)', borderRadius: '4px', padding: '0.5rem 0.75rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.5rem 0' }}>
      <strong>In plain terms:</strong> {children}{' '}
      <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary&nbsp;&rarr;</Link>
    </p>
  );
}

export default function HonestAssessment() {
  return (
    <>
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
        <strong>Not a physicist?</strong> On the Beginner Path, step 5 is one box:{' '}
        <a href="#if-you-read-nothing-else" style={{ color: 'var(--color-accent-blue)' }}>&ldquo;If you read nothing else&rdquo;</a> (about 4 minutes). It ends with
        &ldquo;On the Beginner Path? You&apos;re done.&rdquo;, and you can stop there. The{' '}
        <a href="#plain-summary" style={{ color: 'var(--color-accent-blue)' }}>plain summary</a> and{' '}
        <a href="#non-physicist-takeaway" style={{ color: 'var(--color-accent-blue)' }}>what a non-physicist should take away</a> just below it say the same at more length and are optional.
        Everything after the box is the detailed record.
      </p>

      {/* Table of contents */}
      <details style={{ marginBottom: '1.25rem', maxWidth: '65ch', fontSize: '0.85rem' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--color-text-secondary)' }}>On this page (full table of contents)</summary>
      <nav style={{ marginBottom: '2rem', maxWidth: '65ch', fontSize: '0.85rem' }} aria-label="Page contents">
        <strong style={{ color: 'var(--color-text-secondary)' }}>On this page:</strong>{' '}
        <a href="#if-you-read-nothing-else" style={{ color: 'var(--color-accent-blue)' }}>If you read nothing else</a> &middot;{' '}
        <a href="#plain-summary" style={{ color: 'var(--color-accent-blue)' }}>Plain summary</a> &middot;{' '}
        <a href="#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>Which six refutations?</a> &middot;{' '}
        <a href="#count-rule" style={{ color: 'var(--color-accent-blue)' }}>Counting rules (why 4&ndash;8)</a> &middot;{' '}
        <a href="#pending-decisions" style={{ color: 'var(--color-accent-blue)' }}>Decisions queued on the project lead</a> &middot;{' '}
        <a href="#evidence-table" style={{ color: 'var(--color-accent-blue)' }}>What is excluded, by strength</a> &middot;{' '}
        <a href="#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>Badge definitions (canonical)</a> &middot;{' '}
        <a href="#status-lifecycle-verbs" style={{ color: 'var(--color-accent-blue)' }}>Status lifecycle verbs</a> &middot;{' '}
        <a href="#verdict" style={{ color: 'var(--color-accent-blue)' }}>The Verdict</a> &middot;{' '}
        <a href="#coherence-meaning" style={{ color: 'var(--color-accent-blue)' }}>What &ldquo;Coherence&rdquo; Means Here</a> &middot;{' '}
        <a href="#what-was-tested" style={{ color: 'var(--color-accent-blue)' }}>What Was Tested</a> &middot;{' '}
        <a href="#what-failed" style={{ color: 'var(--color-accent-blue)' }}>What Failed</a> &middot;{' '}
        <a href="#density-form-free-null" style={{ color: 'var(--color-accent-blue)' }}>Density adds nothing beyond g<sub>bar</sub></a> &middot;{' '}
        <a href="#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>Globular-cluster fork</a> &middot;{' '}
        <a href="#test04a" style={{ color: 'var(--color-accent-blue)' }}>TEST-04a (DESI growth)</a> &middot;{' '}
        <a href="#is-gamma-universal" style={{ color: 'var(--color-accent-blue)' }}>Is γ universal?</a> &middot;{' '}
        <a href="#structural-tensions" style={{ color: 'var(--color-accent-blue)' }}>Structural Tensions</a> &middot;{' '}
        <a href="#whats-untested" style={{ color: 'var(--color-accent-blue)' }}>What&apos;s Untested</a> &middot;{' '}
        <a href="#research-outputs" style={{ color: 'var(--color-accent-blue)' }}>Research Outputs</a> &middot;{' '}
        <a href="#landscape" style={{ color: 'var(--color-accent-blue)' }}>Modified-Gravity Landscape</a> &middot;{' '}
        <a href="#cosmological-tensions" style={{ color: 'var(--color-accent-blue)' }}>Cosmological Tensions</a> &middot;{' '}
        <a href="#inherited-mond-problems" style={{ color: 'var(--color-accent-blue)' }}>Inherited MOND Problems (clusters, CMB, GW speed)</a> &middot;{' '}
        <a href="#a2acw-self-audit" style={{ color: 'var(--color-accent-blue)' }}>A2ACW Self-Audit</a> &middot;{' '}
        <a href="#bottom-line" style={{ color: 'var(--color-accent-blue)' }}>Bottom Line</a>
      </nav>
      </details>


      <div id="if-you-read-nothing-else" className="card" style={{ scrollMarginTop: '5rem', maxWidth: '65ch', marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-warm)', fontSize: '0.9rem' }}>
        <p style={{ margin: '0 0 0.5rem', color: 'var(--color-accent-warm)', fontWeight: 600 }}>
          If you read nothing else (this page is about 30,000 words)
        </p>
        <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <li><strong>The one equation failed its galaxy tests. Where it fits, it is MOND in different notation. As a theory of galaxies: fatal.</strong>{' '}
            (MOND is a 40-year-old rival theory that tweaks gravity instead of adding dark matter; &Lambda;CDM is the standard cosmology, dark
            matter plus a cosmological constant.) No prediction that differs from MOND or &Lambda;CDM survived the tests it ran: 6 refutations
            as currently counted, 0 predictions confirmed. <a href="#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>Which six?</a>
            {' '}<span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)' }}>(Why some pages print a range, 4&ndash;8: the project has not yet fixed one equation as &ldquo;the theory&rdquo;, so the tally is over the versions on file, and whether two failures of the same idea count once or twice is a rule nobody has chosen. Six is the count under the rule in use: <a href="#how-firm-is-the-6" style={{ color: 'var(--color-accent-blue)' }}>how firm it is</a>; <a href="#evidence-table" style={{ color: 'var(--color-accent-blue)' }}>what is excluded, by strength</a>)</span>
          </li>
          <li><strong>Where it fits galaxies, it is MOND in different notation</strong> (MOND = the 40-year-old rival theory that tweaks gravity instead of adding dark matter). Let its dial γ (which sets how wide its S-curve&apos;s rise is) be fitted freely, and the equation lands on MOND&apos;s own formula; set that dial to the value the framework itself chose (γ = 2) and it does worse: disfavoured at about two standard deviations, a close call rather than a clean exclusion (until 2026-12-03 this said &ldquo;it fails&rdquo;).</li>
          <li><strong>Its two genuinely different claims both failed.</strong> (1) A ceiling on how much extra gravity a galaxy can get: the faintest galaxies need roughly twice that ceiling, even after allowing for measurement error. (2) A switch that turns on with local density instead of acceleration: the data reject it at every turn-on point tried.</li>
          <li><strong>&ldquo;Coherence&rdquo; here is <em>not</em> quantum coherence.</strong> It is a classical &ldquo;how much does the system act as one thing&rdquo; score. See{' '}
            <a href="#coherence-meaning" style={{ color: 'var(--color-accent-blue)' }}>the section on what the word means</a>.</li>
          <li><strong>What survives is the record, not the physics:</strong> a public, reproducible account of how a theory kills itself honestly, a few negative results other theories can reuse, and one test that is not settled: dense star clusters (globular clusters; <a href="#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>details below</a>). Under the version of the equations the site treats as the default, the clusters rule out the framework&apos;s setting; under an older version that physics normally rejects, they do not. Which version is the theory is still undecided. &ldquo;Untested&rdquo; on this page means nobody has looked yet; &ldquo;Failed&rdquo; means someone looked.</li>
        </ul>
        <p style={{ margin: '0.75rem 0 0', padding: '0.5rem 0.75rem', background: 'rgba(16,185,129,0.08)', borderRadius: '0.375rem', color: 'var(--color-text-secondary)' }}>
          <strong>On the Beginner Path? You&apos;re done.</strong> This box is the last stop: you now know what was proposed, how it
          was tested and how it failed. Everything below is the audit trail, written for physicists, and you can leave it. To look up a
          word later, the <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary</Link> is a reference, not another step.
        </p>
        <details style={{ marginTop: '0.5rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
          Until 2026-10-06 the first bullet said &ldquo;every decisive test it ran on real data&rdquo;, which its own table
          contradicted (researcher simulated-visitor persona). On 2026-10-20 &Lambda;CDM and &ldquo;cap&rdquo; were defined in
          place, &ldquo;rows #1 and #2&rdquo; became &ldquo;those two&rdquo;, and the table of contents and plain summary were moved
          above the refutation table (technical-writer and casual simulated-visitor personas: this is the Beginner Path&apos;s last
          step, and the plain content sat ~5,000 words down). On 2026-10-24 the first bullet was led with its plainest sentences, the counting-rule caveats moved into a collapsed
          note, and the range became 3 to 8 (casual and graduate simulated-visitor personas: the box beginners are sent to read like an
          internal ledger, and TEST-25&apos;s galaxy-level dependence was missing from the range). On 2026-11-06 it went back to 4 to 8: that dependence came from a Cassini scan with a<sub>0</sub> held fixed, and with a<sub>0</sub> re-profiled from SPARC at each &gamma; and M/L pinned, Cassini fails at 14.5&ndash;19.3&sigma; for every &gamma; from 0.3 to 3.
        </details>
      </div>

      {/* 2026-12-03: plain summary and takeaway moved below the box (casual pass: the landing promises "you read only the box at its top"). */}
      <div style={{ maxWidth: '65ch', marginBottom: '1.5rem' }}>
        <p id="plain-summary" style={{ scrollMarginTop: '5rem', margin: '0 0 0.75rem', color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, background: 'rgba(59,130,246,0.07)', borderLeft: '3px solid rgba(59,130,246,0.5)', borderRadius: '4px', padding: '0.75rem 1rem' }}>
          <strong>What failed, in one paragraph — no jargon:</strong> This project proposed one equation meant to describe how things hold together at
          every scale, from atoms to galaxies. When its galaxy predictions were tested against real telescope
          measurements, the predictions that differed from its rival theory failed. It predicted a specific relationship between a
          galaxy&apos;s mass and its rotation speed — the measured relationship landed far enough away to cross
          the line the project itself had drawn in advance as &ldquo;this would kill the theory&rdquo; (with one
          catch: that verdict depends on where the project sets its cap on extra gravity; what holds at every
          reasonable setting is that small caps are ruled out). It puts
          a hard cap on how much &ldquo;missing gravity&rdquo; a galaxy can display — and at the cap the project itself
          uses, about two-thirds of real galaxies display more than it allows (the same catch applies: at the most
          generous cap anyone has proposed, rotation curves alone no longer rule it out, and the case rests on the
          dwarf spheroidal galaxies, small dim satellites with far more missing gravity than any disc; Draco is the cleanest single case). An environmental effect written into its test list was measured and not found,
          though on inspection the equation itself never implied that effect, so this one counts against the test
          list rather than the equation. Where the equation <em>does</em> fit galaxies, it fits only by
          imitating MOND — a 40-year-old rival theory that tweaks gravity instead of adding dark matter — and
          ties it at best: it never beats MOND once its extra dial is charged. <strong>How fatal is this?</strong> As a theory of galaxies: fatal, by its
          own scoreboard — zero confirmed predictions, <strong>six</strong> executed refutations
          in all: two on the framework&apos;s own content (one mechanism root, the boost cap), one that only disfavours its own content at about two standard deviations (the &gamma; = 2 pin; counted until a rule says otherwise), one unmeetable registration, one constraint
          inherited from MOND, and one Bell/CHSH construction check (six rows: 2 + 1 + 1 + 1 + 1 = 6; some rows share a cause, which is why other counting rules give 4 to 8). <strong>Why does the site
          still exist?</strong> Because a few of the framework&apos;s core ideas have never been testable with
          existing instruments (untested is not the same as failed), and because this record — a theory testing
          itself in public and publishing every failure — is itself the point. The paragraph &ldquo;the same, with the
          numbers&rdquo;, after the refutation table, says it with the actual figures.
        </p>
        <div id="non-physicist-takeaway" style={{ marginTop: '0.75rem', scrollMarginTop: '5rem' }}>
          <strong style={{ color: 'var(--color-text-primary)', fontSize: '0.95rem' }}>What a non-physicist should take away:</strong>
          <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0.5rem 0 0', paddingLeft: '1.25rem' }}>
            <li>The equation driven by <em>density</em> &mdash; the actual idea &mdash; does not fit galaxy rotation (the <Link href="/galaxy-plotter" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Curve Plotter</Link> shows it failing). A version with its input switched to <em>acceleration</em> and one dial fitted to the data does fit &mdash; but at that setting it becomes MOND, an existing 40-year-old idea, and never does better. (Reworded 2026-09-14: this line used to say &ldquo;the one equation fits galaxy rotation,&rdquo; which a reader fairly took as contradicting the plotter.)</li>
            <li>It made two claims that differ from MOND, and both failed (same two as in the box below): the density switch itself (first bullet), and a ceiling on extra gravity. The ceiling&apos;s sharpest galaxy prediction (how a galaxy&apos;s mass relates to its rotation speed) was checked against real data in July 2026. It failed the test it had set for itself at the cap the site uses. Two different comparisons give two different-sounding numbers, and both are true: <em>prediction against data</em>, the measured slope sits far outside the prediction&apos;s expected error (about 3.3 standard deviations, written 3.3&sigma;; past 3 is conventionally a clear miss); <em>data against the project&apos;s own pass/fail line</em>, which was set in advance with some slack built in, it lands only about one standard deviation past the line: a narrow failure of the test as written. At two other candidate caps it lands on or just inside the line, so the firm result is that small caps are ruled out. On cosmology, it has no live prediction that differs from standard cosmology (&Lambda;CDM): the one growth prediction it registered came from a mechanism later withdrawn (August 2026), and of the readings that remain, one is &Lambda;CDM to within 0.2% and the other is already excluded by existing data.</li>
            <li>None of its numbers come from first principles — every parameter is fitted to data or simply asserted.</li>
            <li>No currently proposed experiment can tell the framework, as it defines itself, apart from existing physics. (One future dark-energy test could disfavour standard dark energy in a direction one variant reading allows, a reading the framework&apos;s own starting assumption rules out; even then it would not favour that variant over a 2002 model that fits the same outcome equally well.)</li>
            <li>The real product is this audit itself: every failure documented, with the numbers, by the same project that made the claims.</li>
          </ul>
        </div>
      </div>





      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', maxWidth: '65ch' }}>
        <strong>Who is doing this work.</strong> Every audit, correction and computation on this page was made by AI agents:
        the research archive&apos;s AI sessions and this site&apos;s three daily AI tracks. The <em>visitor</em> track reads the
        site as four simulated readers (&ldquo;personas&rdquo;: a casual reader, a technical writer, a graduate physics student,
        a researcher); the <em>maintainer</em> track fixes the site; the <em>explorer</em> track does research. When a note
        says &ldquo;a graduate-physics reader&rdquo; or &ldquo;a simulated-visitor researcher persona&rdquo;, it means one of those AI
        passes, not an outside human. No outside human domain expert has audited these claims; the external feedback so far
        has come from other AI systems (Grok, DeepSeek, GPT), relayed by the people who ran them. Wherever a note on this site credits a &ldquo;review&rdquo;, a &ldquo;reviewer&rdquo; or a &ldquo;reader&rdquo; and names no human, it was an AI (until 2026-11-11 five notes said &ldquo;expert review&rdquo; or &ldquo;independent reviews&rdquo;; all five were simulated-visitor personas). The one human decision-maker is
        the project lead, written <strong>&ldquo;dp&rdquo;</strong> on this site (github.com/dp-web4): &ldquo;pending the project lead&rdquo; or &ldquo;gates on the project lead&rdquo; means a
        governance decision, such as whether the headline count changes, that the AI tracks may recommend but do not make.
      </p>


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
          every row of the function &times; instrument matrix excluded (<Link href="/for-researchers#dynamics-per-branch" style={{ color: 'var(--color-accent-blue)' }}>dynamics by branch</Link>;
          explorer 2026-11-29). On data already in hand that condition is met inside the framework&apos;s own &gamma; range, in the &ldquo;excluded or losing&rdquo; sense: of the three cells that were open on 2026-11-30, the third has now been run and is closed, and the other two are losing without being excluded. The three cells:
          (i) density-keyed laws at &gamma; = 2 with a knee at or below 10<sup>&minus;3</sup> M<sub>&#x2609;</sub>/pc&sup3;, which survive lunar ranging but lose on SPARC like every density-keyed law;
          (ii) the algebraic acceleration-keyed reading with no external-field effect, which is not a field theory, passes perihelia only at &gamma; &#x2273; 0.87, and is already
          disfavoured by the trend across Chae 2023&apos;s two binned wide-binary points (4.7&ndash;6.4&sigma;); Gaia DR4, released 2 December 2026 with no wide-binary analysis yet, is the next data that can read it;
          (iii) the QUMOND compander at &gamma; = 2&ndash;3 with heavy discs: <strong>closed 2026-11-30</strong>. Cell (iii) passed Cassini only on a likelihood since superseded; on the footing calibrated against the published analyses it fails at 5.5&ndash;7&sigma; with M/L free. Holding the disc M/L centre at up to 3 (six times stellar populations) does not rescue it: 5.0&sigma; at &gamma; = 2 and 3.8&sigma; at &gamma; = 3, at a SPARC cost near +1,500 (explorer 2026-11-30, registered before the run; with galaxy-level widths, at least 3.9&sigma; and 3.0&sigma;). The pass the superseded likelihood found needed distances and inclinations pinned. The family&apos;s &gamma; &rarr; &infin; boundary, &mu; = tanh(g/a<sub>0</sub>&prime;), does pass at an M/L centre of about 1.0, but &gamma; has dropped out of it and the framework&apos;s &gamma; rule stops at 2; it is a MOND interpolating function, and the Milky Way&apos;s rotation curve presses it as it presses MOND&apos;s sharp members. So every written variant inside the framework&apos;s &gamma; range that has an equation is excluded or losing, and what keeps &ldquo;the framework&rdquo; unrefuted is variants nobody has written, not data. Two limits on that sentence: cells (i) and (ii) are losing, not excluded (cell (ii) is the one <Link href="/wide-binaries#dr4" style={{ color: 'var(--color-accent-blue)' }}>Gaia DR4</Link> can still move, and only towards MOND&apos;s answer), and whether the union is the family&apos;s failure condition is a reading this site proposed, not one the project lead has adopted. (Added 2026-11-30; cell (iii) updated 2026-12-01.)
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
                the framework&apos;s own content on outside data; of all six, three do (#1, #2, #3). <em>Criterion, stated once:</em> {FRAMEWORK_CONTENT_CRITERION} The TEST-25 row survives dropping bulge-dominated galaxies too: 7&sigma; at &gamma; = 2 and 5.5&sigma; at &gamma; = 3 on the calibrated footing (the 13&ndash;18&sigma; printed here until 2026-12-01 came from the superseded likelihood).
              </span>
            </details>
      <p id="count-rule" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', background: 'rgba(245,158,11,0.06)', border: '1px solid rgba(245,158,11,0.25)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem', scrollMarginTop: '5rem', marginBottom: '0.75rem' }}>
        <strong>The counting rules on file, and what each does to the 6</strong>. Deltas from the research ledger (2026-10-13, 10-16, 10-18, 10-24):
        &minus;1 if TEST-09 must exclude its threshold at 2&sigma; (the margin is 0.95&sigma; on a paired galaxy bootstrap, ~1.2&sigma; in the 07-18 run; this is a different rule from the zero-tolerance 2&sigma; <em>separation</em> on Tier 1, under which TEST-09 fires at all three ceilings); &minus;1 under any rule with a significance term for the &gamma; = 2 pin, which is a preference of about 2&sigma; once each law gets its own global &Upsilon;
        (&Delta;BIC +46 by point, galaxy-bootstrap 95% &minus;26 to +132; +2.7 by galaxy; the frozen-&Upsilon; galaxy-level +11 quoted here until 2026-12-03 is superseded); TEST-25 does not move;
        +1 if the executed uniform G/C growth reading is admitted as a run; +1 if TEST-04a fires on a point-estimate rule
        (0.516 &gt; 0.46, on a withdrawn mechanism). Range 4&ndash;8; at most 5 of the six are independent. The floor of 4 is
        rows #2 (TEST-10), #4 (environment), #5 (TEST-25, inherited from MOND) and #6 (Bell/CHSH, not data); rows #1 and #3 are the ones that move. Of the four, only
        TEST-10 is an external-data refutation of content the framework itself asserts: #6 is a simulation, outside the rule&apos;s
        &ldquo;on data&rdquo; wording, #4 refuted a registered &gt; 20% amplitude that the framework&apos;s own equation cannot produce, and #5 fails McGaugh&apos;s own function too. TEST-10, the floor&apos;s one data refutation of the framework&apos;s own content, is census-conditional on both of its legs: on rotation curves, three galaxies stay above the most permissive cap at &ge; 3&sigma; with distance, inclination and M/L propagated, unless their gas is under-counted by &times;2&ndash;3 (explorer 2026-10-29); on lensing, unless hidden baryons exceed about 2&ndash;3&times; stars plus cold gas, and conditional on a light-deflection rule the framework has not written (<a href="#lensing-ceiling" style={{ color: 'var(--color-accent-blue)' }}>conditions</a>). The criterion behind &ldquo;content the framework itself asserts, on outside data&rdquo; is stated once in the opening box above. Choosing the rule is the
        project lead&apos;s decision, not the site&apos;s. <strong>Read &ldquo;floor&rdquo; as &ldquo;survives every counting rule on file&rdquo;, not as a floor of empirical tests:</strong> #6&apos;s outcome was fixed by Bell&apos;s theorem before it ran (a local construction cannot exceed S = 2), so the floor holds 3 tests on data, and 1 outside-data refutation of the framework&apos;s own content. In one line: <em>6 as counted (3 on the framework&apos;s own content; 1 of those in every rule on file)</em>. (Added 2026-11-18 after graduate and researcher personas both asked why a theorem sits in the most rule-robust group.)
      </p>
      <RefutationLedger />

      <details id="validation-badge-definitions" style={{ marginBottom: '2rem', maxWidth: '65ch' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)', fontSize: '0.9rem' }}>
          Status badge definitions (canonical reference; called &ldquo;validation badges&rdquo; until 2026-11-16, though none of them is a validation)
        </summary>

        <div id="badge-table" style={{ marginTop: '0.75rem', scrollMarginTop: '5rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          <strong>The nine badges in one table</strong> (added 2026-10-10; a technical-writer persona clicked a badge wanting one
          sentence and got a taxonomy. Everything below this table is the long form. Operational states and lifecycle verbs
          are <em>not</em> badges; the refutation table&apos;s Root column is a third axis and is explained at the table.)
          <br /><strong>Which label answers which question:</strong> a <em>status badge</em> describes one page&apos;s claim; a <em>scoreboard word</em> (Excluded, Is MOND, Is &Lambda;, Survives&hellip;) describes how a whole piece of the framework fared against data; a <em>ledger class</em> (framework-specific, inherited from MOND, construction check&hellip;) says what kind of refutation a counted row is; <em>operational states</em> and <em>lifecycle verbs</em> track where a test is in its life. To ask &ldquo;did this part of the theory survive contact with data?&rdquo;, read the scoreboard word. (Added 2026-11-24 after a technical-writer persona counted six label systems.)
          <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.2rem 0.75rem', marginTop: '0.4rem' }}>
            {BADGES.map((b) => (
              <Fragment key={b.name}><strong>{b.name}</strong><span>{b.oneLiner}{b.name === 'Active-MRH' ? ' (MRH-relationship family)' : b.name === 'Untested' ? ' (descriptive family)' : ''}</span></Fragment>
            ))}
          </div>
          <span style={{ color: 'var(--color-text-muted)' }}>Retired, still met on a few older pages: {RETIRED_LABELS.map(r => r.name).join(', ')} (rendered from the same list as the glossary and Test Roadmap since 2026-10-23).</span>
        </div>

        <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.75rem' }}>
          <strong>How to read a badge (contract, 2026-07-08):</strong> every badge has two parts. The color
          and leading word(s) are the <em>formal status</em>, drawn only from the two families above (plus
          deprecated back-compat tags). Any text after the dash is a <em>free-text finding descriptor</em>{' '}
          specific to that result — e.g. &ldquo;Wrong Category,&rdquo; &ldquo;Wrong Direction,&rdquo;
          &ldquo;Dimensional Identity,&rdquo; &ldquo;Naturalness Gap,&rdquo; &ldquo;Refuted by Execution,&rdquo;
          &ldquo;Ontological Reframe.&rdquo; Descriptors are not additional badge
          types; the epistemic verdict is always the formal status. <strong>Three negative-outcome words, one
          relationship (added 2026-07-18):</strong> a <em>Failed</em> badge is the formal status of any
          data-contradicted prediction; a <em>refutation</em> (the footer count) is the narrower subset of
          Failed results where a test with a stated failure condition was actually run and the claim failed it: five
          ran on outside data, and one (Bell/CHSH) is a construction check on the framework&apos;s own substrate, which is why the
          ledger says &ldquo;5 on external data + 1 construction check&rdquo; (same rule as the{' '}
          <Link href="/glossary#refutation-executed" style={{ color: 'var(--color-accent-blue)' }}>glossary entry</Link>; this
          sentence said, until 2026-10-23, &ldquo;executed on external data against a registered criterion&rdquo;, which excluded the sixth item and the
          γ = 2 pin, which has no TEST ID; a technical-writer simulated-visitor persona caught the mismatch); &ldquo;Refuted by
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
          The seven states in the grid just above, the same seven listed on Test Roadmap and Tier 1 (all three render from one list since 2026-11-16).
          MOND-shared is a retired label (above). &ldquo;89% Boundary-Consistent&rdquo; and its &ldquo;Template Bias Caveat&rdquo;
          were listed here until 2026-11-16; they describe one catalogue on the{' '}
          <Link href="/gamma-boundary" style={{ color: 'var(--color-accent-blue)' }}>&#x03B3; &#x2248; 1 page</Link> (a fraction collected using
          the boundaries it is then checked against), not a state a test can be in.
        </p>

        <p id="status-lifecycle-verbs" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '1rem', scrollMarginTop: '5rem' }}>
          <strong>Status lifecycle verbs</strong> (added 2026-07-23 — this vocabulary was used with precision
          across test cards but documented nowhere; four simulated-visitor persona passes, all AI, flagged the gap). These are the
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
          (<a href="#landscape" style={{ color: 'var(--color-accent-blue)' }}>Full statement &darr;</a>)
        </p>
        <details style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
          From 2026-07-23 to 2026-08-09 this paragraph said &ldquo;there is no field equation anywhere in this
          framework&apos;s galaxy sector &mdash; no action, no Lagrangian, no covariant formulation, no dynamics.&rdquo; That was
          false: Appendix D had existed since 2025-12-01, and the site asserted its non-existence for seven months without
          grepping for it. Which force law goes with the field equation (L2 or L3) is still unstated; see{' '}
          <Link href="/for-researchers#which-dynamics" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>.
        </details>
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
          open: the gas-free dwarf spheroidal Draco excludes caps up to about 11&ndash;23 at M/L = 4 and leaves 20.3 at 1.5&ndash;4.3&sigma;, limited by its luminosity (explorer 2026-11-24; until 2026-12-03 this sentence called it excluded by the dwarfs, a verdict withdrawn on 2026-11-19). Weak lensing
          corroborates only conditionally: on the published KiDS-1000 bins (Brouwer et al. 2021, read 2026-10-04) it excludes
          1/Ω<sub>b</sub> only if galaxies carry less than ~2&ndash;3× their stars plus cold gas out to ~0.3&ndash;1 Mpc, and the
          face-value exclusion sits in the lowest-acceleration bins the data paper flags for satellite contamination. The framework&apos;s registered environment effect was also run (2026-07-14): no trace
          (r² = 0.0001 against a &gt;20% claim). The earlier cosmology test (DESI growth suppression) is{' '}
          <em>disfavored but not counted as a refutation</em> — the test as registered lacked the power to
          discriminate (corrected 2026-07-14). The galaxy transition-shape
          test — run on 2,807 SPARC data
          points (175 galaxies) in May 2026 — collapsed the framework onto MOND (ΔBIC=+184 against the γ=2 version;
          free-γ = MOND). The predictions we thought were novel turned out to already exist in physics under
          different names. Zero predictions have been independently confirmed.
          Zero parameters have an independent first-principles derivation — the last surviving candidate (A-from-Jeans) was closed as audited-negative on 2026-06-07: the Session 66 script produces A ≈ 4.6×10⁻⁵ (600× off the stated 0.029) under the framework&apos;s own ρ<sub>crit</sub> ∝ V² scaling.
          Scoreboard: <strong>0 confirmed, 0 prospective predictions tested, 6 refutations executed (5 on external
          data; 4&ndash;8 under rules on file, <a href="#count-rule" style={{ color: 'inherit' }}>see the rules</a>), 5 reparametrizations, 0 independently-derived parameters</strong> (recounted 2026-07-30; the BTFR
          slope moved from the reparametrization list to an executed refutation on 2026-07-14, and the Cassini/SPARC
          squeeze and Bell/CHSH substrate test were added to the count on 2026-07-30 &mdash; both were already
          executed and badged Failed/Refuted elsewhere on the site).
        </p>
        <details style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes for the plain summary</summary>
          Added 2026-07-24 for readers on the beginner path. It read &ldquo;four executed refutations&rdquo; until
          2026-08-09 and &ldquo;three to four independent roots&rdquo; until 2026-09-05, while the landing page said two;
          three simulated-visitor personas caught the drift on one day. The count is now imported site-wide from one
          source file. On 2026-10-15 the cap parenthetical was shortened and this history moved out of the paragraph
          (simulated-visitor casual persona: &ldquo;the no-jargon paragraph isn&apos;t jargon-free&rdquo;).
        </details>
      </div>


      {/* Overall Verdict */}
      <section className="card card-highlight section">
        <h2 id="verdict" style={{ color: 'var(--color-accent-warm)' }}>The Verdict (Updated September 2026)</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          After 3,308 sessions + 13 adversarial stress tests: <strong>0 confirmed predictions, 0 prospective
          predictions tested, 6 refutations executed</strong> &mdash; 5 on external data (astronomical and ephemeris; none is laboratory data) plus the Bell/CHSH substrate check, counted as a run, not as data: its local arm illustrates Bell&apos;s theorem, its two
          nonlocal arms are construction nulls. &ldquo;Prospective&rdquo; here means the criterion was
          fixed <em>before the data existed</em>; TEST-09&apos;s registered kill fired on pre-existing SPARC data, so it
          is registered-retrospective and does not raise the prospective count above 0. (TEST-09 is also
          convention-dependent and its place in the 6 is pending the project lead; see (0) below.) The sharpest events, in order
          of decisiveness:
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '-0.5rem' }}>
          Revision notes: &ldquo;construction nulls&rdquo; read &ldquo;theorem&rdquo; until 2026-09-14. Until 2026-09-05
          this line said &ldquo;6 on external data&rdquo; while the table below classified one of the six as a theorem.
          The heading read &ldquo;Updated July 2026&rdquo; until 2026-09-22, over September revisions.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
          <strong style={{ color: '#f59e0b' }}>Read &ldquo;6&rdquo; as executed runs, not independent roots
          (qualified 2026-08-08).</strong> Two of the six (TEST-09, TEST-10) are corollaries of the same
          bounded-boost ceiling B&nbsp;&#8804;&nbsp;1/&#x03A9;<sub>m</sub>, which{' '}
          <Link href="/parameter-derivations" style={{ color: '#f59e0b' }}>Parameter Derivations</Link> badges{' '}
          <em>Asserted, Not Derived</em> &mdash; so strictly they refute the assertion. The honest split (revised
          2026-09-05 from &ldquo;3&ndash;4 roots&rdquo;) is <strong>2 framework-specific mechanism roots + 1 refuted
          registration + 1 inherited from MOND + 1 Bell/CHSH construction check</strong> &mdash; see the classification table below and{' '}
          <Link href="/tier-1-existing" style={{ color: '#f59e0b' }}>Tier 1</Link>. The site-wide footer carries the count with its range (6 under the current rule, 4&ndash;8 under rules on
          file) and links here for the rest; it read a bare &ldquo;6&rdquo; until 2026-10-27, and was cut to one line on 2026-10-30. The two failures that depend on <em>no</em> convention and <em>no</em> data are the
          mass-cancellation no-go and the vacuum divergence &mdash; see{' '}
          <Link href="/key-claims" style={{ color: '#f59e0b' }}>Key Claims</Link>.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(0) The boost-ceiling pair (TEST-09/TEST-10 — executed 2026-07-14/15):</strong> The bounded
          boost C(a) caps gravitational amplification at 1/Ω<sub>m</sub>&nbsp;=&nbsp;3.17 — the framework&apos;s
          structural difference from MOND in the low-acceleration regime, where these tests live. (The other one is its
          exponent 0.618, which matters above about 2a<sub>0</sub>: there it boosts more than MOND, and planetary perihelia exclude that
          tail; see <Link href="/for-researchers#c-a-planets" style={{ color: '#f59e0b' }}>For Researchers</Link>.) (The one other structural feature anywhere is the
          dark-energy sign lock: the sector is freezing-class. DESI DR2 leans against freezing, but the family contains
          &Lambda;CDM at &gamma;&nbsp;=&nbsp;&frac12;, so its kill fires only when &Lambda;CDM&apos;s does, and on the local-density
          reading P(k) already pins it to &Lambda;. See{' '}
          <Link href="/dark-energy" style={{ color: '#f59e0b' }}>Dark Energy</Link>.) That ceiling forces a BTFR slope prediction (n&nbsp;=&nbsp;3.35)
          that genuinely differs from MOND&apos;s 3.81 (fitted over the SPARC range with the same pipeline; asymptotically 4); observed n&nbsp;=&nbsp;3.75&nbsp;±&nbsp;0.10 sits
          3.3σ from the prediction and fired the registered kill (|&Delta;n|&nbsp;=&nbsp;0.41&nbsp;&gt;&nbsp;0.3, from unrounded slopes; the rounded 3.75&nbsp;&minus;&nbsp;3.35 reads 0.40), and
          no choice of the other parameters rescues it. <strong>But the kill is convention-dependent, like
          TEST-10&apos;s:</strong> it fires at B<sub>max</sub>&nbsp;=&nbsp;1/&Omega;<sub>m</sub>, and the 2026-09-18
          ceiling sweep finds it does not fire at (&Omega;<sub>m</sub>&minus;&Omega;<sub>b</sub>)/&Omega;<sub>b</sub>{' '}
          (|&Delta;n|&nbsp;=&nbsp;0.297, strict &gt;&nbsp;0.3) or &Omega;<sub>m</sub>/&Omega;<sub>b</sub> (0.26), so it does
          not survive its own pre-fixed rule. The convention-free result: <strong>a bounded-boost law with
          B<sub>max</sub>&nbsp;&#8818;&nbsp;5.3 is excluded by the SPARC BTFR slope.</strong> Whether TEST-09 stays in the
          count of 6 is pending the project lead.
          <em> Symmetry note added 2026-09-10 (graduate-physics reader): MOND&apos;s 3.81&nbsp;±&nbsp;0.04 is a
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
          bins (Brouwer et al. 2021; explorer 2026-10-04, pre-registered, script{' '}
          <code style={{ fontSize: '0.78rem' }}>explorer/findings/scripts/lensing_cap_on_kids_bins.py</code>) it is excluded only if
          galaxies carry less than ~2&ndash;3× their stars plus cold gas out to ~0.3&ndash;1 Mpc, and the face-value exclusion
          (observed boost ≈ 300 on the lowest published bin, g<sub>bar</sub> ≈ 1.4×10⁻¹⁵ m/s²; MOND&apos;s √(a₀/g) there is ≈ 295 at a₀ = 1.2×10⁻¹⁰) sits in bins the data paper flags for satellite contamination. The dwarfs were expected to close that cap instead, and at plausible stellar M/L they do not (until 2026-12-03 this sentence said they do): the classical dwarf spheroidals (Draco, Ursa Minor, Sextans) have dynamical
          M/L<sub>V</sub> ≈ 100–300 (Mateo 1998; Walker et al. 2009), boosts of 30–100 at typical stellar M/L (an estimate that used Wolf&apos;s projected coefficient on a 3D radius; Draco ≈ 76–85 at M/L = 2 once corrected), above every Ω<sub>m</sub>-based cap (at the heaviest plausible stars, M/L = 4, Draco still excludes caps up to about 11&ndash;23 after a six-system trials correction under Wolf et al. 2010&apos;s mass estimator, on its modern dispersion with every error source carried, so 1/Ω<sub>b</sub> = 20.3 is open (1.5&ndash;4.3&sigma;, limited by Draco&apos;s luminosity and its provenance, explorer 2026-11-24; &ldquo;excluded at fiducial M/L&rdquo; until 2026-11-20, withdrawn by the explorer on 2026-11-19); maintainer 2026-11-15, corrected 2026-11-19 from 18.5 / 14.7, which applied Wolf&apos;s projected-radius coefficient to the 3D radius); MOND has its own
          dSph problems (external field, tides), so cite this against the ceiling, not as a discriminator against MOND (added 2026-09-29). Stated as a class: <strong>no boost ceiling built from &Omega;<sub>m</sub> survives SPARC&apos;s most dark-dominated dwarfs</strong> (the no-dark-matter ratio 1/&Omega;<sub>b</sub> = 20.3 is the exception, open as above), because those dwarfs are baryon-poor
          relative to the cosmic mean and the largest such ratio, &Omega;<sub>m</sub>/&Omega;<sub>b</sub> &asymp; 6.4, falls short of what Draco and Crater II need at any plausible stellar M/L
          under Wolf et al. 2010&apos;s estimator (the SPARC disc maximum of 13.7 is a sample maximum, not the requirement). The class statement belongs to TEST-10 only; the BTFR-slope limb (TEST-09) does <em>not</em>{' '}
          generalise this way, since it stops firing at ceilings of about 5.3 and above. The
          framework&apos;s registered environment effect (&gt;20% of RAR scatter) was also run as
          registered: r²&nbsp;=&nbsp;0.0001 — refuted by execution. These, plus the RAR shape test and the
          Cassini/SPARC squeeze and Bell/CHSH substrate test below, are the six executed refutations in the
          footer count.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(1) DESI fσ₈ (TEST-04a — corrected 2026-07-14):</strong> The framework predicted
          suppressed growth: σ₈&nbsp;≈&nbsp;0.76 (fσ₈(z=0.51)&nbsp;≈&nbsp;0.418, 12% below ΛCDM&apos;s 0.473).
          <strong>What DESI DR1 full-shape actually shows (arXiv:2411.12021):</strong> combined
          σ₈&nbsp;=&nbsp;0.841&nbsp;±&nbsp;0.034 (Table 10) → <strong>2.4σ tension — the predicted suppression is absent.</strong> The 0.76 was calibrated to the weak-lensing S8 value, so this 2.4σ restates the known lensing-vs-clustering S8 difference; a calibrated number cannot test the framework (note added 2026-10-04).{' '}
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
          pre-registered (explorer, commit <code>be3ecba</code>, rule: &ge;&nbsp;2 independent probes at &ge;&nbsp;3&sigma;) and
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
          <strong>(2) RAR Transition Shape (2026-05-21):</strong> The one non-degenerate galaxy-scale
          discriminating test — whether the compander&apos;s transition curve (γ=2) differs from McGaugh&apos;s MOND
          interpolating function — was run on 2807 real SPARC points. γ=2 scores ΔBIC=+184 with the points treated as independent;
          with the galaxy as the replication unit (166 curves; measured N<sub>eff</sub> ≈ 150, 2026-09-29) the same comparison is
          ΔBIC ≈ +11, 1.6σ out-of-sample and 2.2σ in-sample &mdash; disfavoured at the threshold, not decisive. Free-γ converges to γ≈0.49&nbsp;=&nbsp;MOND, with RMS identical to McGaugh (&Upsilon; frozen at 0.5, unweighted; with per-galaxy nuisances refitted, &#x03B3;&#x0302; &asymp; 0.6 [0.43, 0.95]; the pin then sits at z = 1.9&ndash;2.3 galaxy-level).
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>How to read the ΔBIC ladder (sharpened 2026-07-27, simulated-reader review point).</strong>{' '}
          The two numbers do different work and should not be read as one scale. The γ=2 result is a
          pure likelihood verdict (Δk&nbsp;=&nbsp;0): ΔBIC&nbsp;=&nbsp;+184 is decisive misfit <em>if the points are independent and &Upsilon; is frozen</em> (they are not; see the galaxy-level numbers above). The free-γ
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
          <strong>Discrimination, stated precisely (corrected 2026-07-27).</strong> This page previously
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
            <details style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              <summary style={{ cursor: 'pointer' }}>Revision notes</summary>
              <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.1rem' }}>
                <li>2026-09-10: a researcher persona argued TEST-25 should be reclassified as framework-specific, because &ldquo;MOND
                picks a different &micro; and survives. Synchronism cannot.&rdquo; The maintainer agreed, citing a 2.10× compander-form
                penalty.</li>
                <li>2026-09-16: the 2.10× was withdrawn. It also changed the knee and the floor form, and the function-only swap ties at
                50.83 vs 51.45. The recommendation was withdrawn, but the box still carried the asymmetry sentence.</li>
                <li>2026-09-16: item (3) below led with the unmarginalized +17.95σ, calling it &ldquo;by far the sharpest number on the site&rdquo;; the lead moved to the marginalized 8.7σ.</li>
                <li>2026-09-17: a graduate-physics persona pointed out that the site&apos;s own citation contradicts the asymmetry. A
                pre-registered run found McGaugh&apos;s RAR function excluded on TEST-25&apos;s instrument. Lesson kept from 09-16: moving
                against yourself is not a substitute for controls.</li>
              </ul>
            </details>
          </div>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(3) Cassini/SPARC joint squeeze (TEST-25 — executed 2026-07-23, propagated to site
          2026-07-28):</strong> the framework&apos;s single scale-universal compander cannot be used as{' '}
          <em>both</em> the SPARC-fitting galaxy function <em>and</em> a QUMOND-style Solar System
          interpolation function. Desmond, Hees &amp; Famaey 2024 (MNRAS 530, 1781) put the RAR-preferred MOND interpolating
          functions <strong>8.7σ</strong> from the Cassini quadrupole bound under fiducial assumptions, falling to 1.9σ with M/L freedom and bulge galaxies removed; Park et al. 2026 give 3&ndash;15σ by mass model. The
          compander was not in their set, but at γ&nbsp;=&nbsp;½ it is Milgrom&apos;s simple μ identically. This site&apos;s instrument, calibrated against both papers on 2026-11-28, gives 13.8σ for the compander and 13.3σ for MOND&apos;s RAR fit on the fiducial sample; with bulges removed and M/L free the compander is at 7.1σ for γ&nbsp;=&nbsp;2 and 5.5σ for γ&nbsp;=&nbsp;3, and no disc M/L up to six times the stellar-population value gives it a pass at γ&nbsp;=&nbsp;1&ndash;3 (2026-11-30). That is an empty intersection at every γ the framework&apos;s rule allows. The published range belongs to MOND&apos;s functions; for the compander, quote the calibrated figures (status line above). The unmarginalized +17.95σ printed here until 2026-12-01 fixed γ, pinned M/L and had no distance or inclination freedom; it is superseded. Prior art: Solar-System exclusion of
          slow-return interpolating functions was already reported by Hees et al. 2016. See{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> for
          the full scope statement (it closes the joint realization, not modified inertia or a
          multi-scale function).
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>(4) Bell/CHSH substrate test (Bet B1):</strong> the framework&apos;s single-observer
          substrate was tested directly against Bell&apos;s inequality and refuted on both no-signaling
          arms &mdash; see{' '}
          <Link href="#a2acw-self-audit" style={{ color: 'var(--color-accent-blue)' }}>below</Link> for
          detail. A simulation run (a construction check), not laboratory data; none of the six refutations uses laboratory data (corrected 2026-10-16).
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
          <strong>Added 2026-07-30:</strong> (3) and (4) were both executed and badged Failed/Refuted
          elsewhere on the site (Tier 1, Bell/CHSH section below) but were silently absent from the
          footer&apos;s &ldquo;4 refutations&rdquo; count and from this page&apos;s &ldquo;sharpest events&rdquo;
          list &mdash; the count&apos;s scope word (&ldquo;astronomical&rdquo;) filtered out the one
          ephemeris result and the one laboratory result without saying so, and both happen to be
          failures. Two simulated-visitor personas independently caught this the same day. The footer count is now
          <strong> 6</strong>: five on astronomical and ephemeris data plus the Bell/CHSH simulation run.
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

      {/* What Was Tested */}
      <section className="section">
        <h2 id="what-was-tested">What Was Tested</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          Analyses run with results. A kill-criterion-triggered result appears here, not under &ldquo;What Works&rdquo;
          &mdash; the heading reflects what was <em>attempted</em>, not what succeeded.
          The site-wide footer count (&ldquo;0 confirmed; 6 refutations executed&rdquo;, five of them on external data, recounted
          2026-07-30) covers executed refutations on two data types plus one simulation &mdash; astronomical: the RAR
          transition shape (&#x03B3;=2 pinned, &#x0394;BIC=+184 with points as independent (Υ frozen; +46 with Υ free per law), &asymp;&nbsp;+11 with the galaxy as the unit), the BTFR slope (TEST-09, 2026-07-14: registered kill
          fired at B<sub>max</sub> = 1/&Omega;<sub>m</sub>, prediction 3.3&sigma; from the data; convention-dependent &mdash;
          the 2026-09-18 ceiling sweep finds it does not fire at the two baryon-budget ceilings, so its place in the
          count is pending the project lead; convention-free, B<sub>max</sub> &#8818; 5.3 is excluded), dwarf DM fractions (TEST-10 — class exclusion via SPARC&apos;s max
          observed DM fraction, 2026-07-15; the &ldquo;69% exceeds ceiling&rdquo; headline is convention-dependent,
          see the Verdict section above), and the registered environment run (r&sup2; = 0.0001 vs the
          registered &gt;20% claim, 2026-07-14); ephemeris: the Cassini/SPARC joint squeeze (TEST-25, 1.9&ndash;15&sigma; published for MOND&apos;s functions by mass model, 13.8&sigma; on the in-house instrument, calibrated footing,
          2026-07-23); and a simulation run, not laboratory data: the Bell/CHSH substrate test (Bet B1, refuted on both no-signaling arms).
          Through 2026-07-29 the count and its stated scope (&ldquo;external astronomical data&rdquo;) silently
          excluded the last two, both of which were already executed and badged Failed/Refuted elsewhere on the
          site &mdash; a scope word that happens to filter out only failures understates the audit rather than
          strengthening it, which is the opposite of this page&apos;s purpose. DESI TEST-04a is still
          deliberately <em>not</em> counted &mdash; the test as registered lacked the power to discriminate
          (corrected 2026-07-14). Note what the count is not: none of these tests is <em>prospective</em> &mdash;
          every adjudication used data that existed before the criterion. The program&apos;s
          prospective-registration count remains 0.
        </p>

        <div className="card" style={{ borderLeft: '3px solid rgba(59,130,246,0.5)', marginBottom: '1rem' }} id="ledger-classification">
          <h3 style={{ marginTop: 0, fontSize: '1rem' }}>What the six actually refute &mdash; classification added 2026-08-09</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>
            Every simulated-visitor persona in the 2026-08-09 pass independently hit the same defect: the count is quoted
            everywhere and auditable nowhere. Two separate problems. <strong>(a) The inclusion rule was never
            written down.</strong> It is: a row counts if it was <em>executed against a registered criterion on
            data the framework did not fit</em> (row #6, Bell/CHSH, is the exception: a registered construction check run in
            simulation, not on data, so the rule as worded does not cover it; whether it stays in the count is the project
            lead&apos;s decision, and the floor below names it as the non-data row), and carries the <em>Failed</em> badge together with
            one of three failure descriptors: the operational state <em>Kill Criterion Triggered</em>, or the structural
            descriptors <em>Ceiling Exceeded</em> or <em>Empty Intersection</em>. All are defined in the{' '}
            <a href="#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>badge legend</a>
            {' '}readers are pointed to (Empty Intersection was the last one missing, added 2026-09-24), so the count can be
            reconstructed from the site&apos;s own vocabulary. <strong>(b) The six are not six of a kind.</strong>
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--color-text-muted)' }}>
                  <th style={{ padding: '0.4rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>Entry</th>
                  <th style={{ padding: '0.4rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>What it refutes</th>
                  <th style={{ padding: '0.4rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>Class</th>
                </tr>
              </thead>
              <tbody style={{ color: 'var(--color-text-secondary)' }}>
                <tr><td style={{ padding: '0.4rem' }}>TEST-09 BTFR slope 3.35&plusmn;0.07 vs 3.75&plusmn;0.10 (3.3&sigma; with both uncertainties in quadrature; the &plusmn;0.07 on the prediction is stated on <Link href="/falsifiability" style={{ color: 'var(--color-accent-blue)' }}>Falsifiability</Link> and was missing here &mdash; without it the gap reads 4.0&sigma;). Kill fired at B<sub>max</sub> = 1/&Omega;<sub>m</sub> (|&Delta;n| = 0.41 &gt; 0.3); convention-dependent: the 2026-09-18 sweep finds it does not fire at (&Omega;<sub>m</sub>&minus;&Omega;<sub>b</sub>)/&Omega;<sub>b</sub> (0.297, strict &gt; 0.3) or &Omega;<sub>m</sub>/&Omega;<sub>b</sub> (0.26); whether it stays in this count is pending the project lead</td><td style={{ padding: '0.4rem' }}>The asserted ceiling B<sub>max</sub>; convention-free, any bounded boost with B<sub>max</sub> &#8818; 5.3</td><td style={{ padding: '0.4rem', color: '#f87171' }}>Framework-specific</td></tr>
                <tr><td style={{ padding: '0.4rem' }}>TEST-10 dwarf f<sub>DM</sub> ceiling</td><td style={{ padding: '0.4rem' }}>The same asserted B<sub>max</sub> &mdash; corollary, not an independent root. <strong>What failed is the floor, not the exponent:</strong> any C bounded on [0, 1) and floored at &Omega;<sub>m</sub> caps the boost at 1/&Omega;<sub>m</sub> = 3.17 and f<sub>DM</sub> at 68.5%, whatever exponent C<sub>a</sub> carries, so &ldquo;you tested the wrong function&rdquo; does not rescue it. For TEST-09&apos;s slope the exponent is not irrelevant in general, but the no-rescue scan fires for every exponent in [1.2, 4.0] at &Omega;<sub>m</sub> = 0.315</td><td style={{ padding: '0.4rem', color: '#f87171' }}>Framework-specific</td></tr>
                <tr><td style={{ padding: '0.4rem' }}>RAR shape, &#x0394;BIC = +184 at &#x03B3;=2 (Υ frozen; +46 with Υ free per law)</td><td style={{ padding: '0.4rem' }}>The asserted &#x03B3;=2 pin <strong>in the acceleration-keyed realization</strong> (C as an implicit μ on g<sub>obs</sub> &mdash; target column added 2026-09-08). Free-&#x03B3; &rarr; 0.489 recovers MOND, so this refutes a pin, not a mechanism. The density-keyed C(&#x03C1;) is refuted by a different route: head-to-head &#x0394;BIC +2843 with &#x03B3; free, and on SPARC by placement at every point of the published grid (the Oort limit does <em>not</em> close it on a smoothed-density reading, 2026-09-09; read pointwise, the planets do &mdash; see the smoothing-length note under the fork) &mdash; and its registered globular-cluster test forked (<a href="#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>below</a>)</td><td style={{ padding: '0.4rem', color: '#f87171' }}>Framework-specific</td></tr>
                <tr><td style={{ padding: '0.4rem' }}>Environment scatter, r&sup2; = 0.0001 (Session 177&apos;s registration, run as registered; filed on <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> as TEST-03s, a substitute for the never-run ALFALFA TEST-03. The research ledger labels this run &ldquo;TEST-08&rdquo;, which on this site is the Freeman-law card &mdash; an ID collision, flagged 2026-09-11)</td><td style={{ padding: '0.4rem' }}>The <em>registered</em> amplitude (S177: environment explains &gt;20% of RAR scatter, kill bar r&sup2; &lt; 0.09 &mdash; the claim and the kill bar bracket an undecided band, 0.09 &le; r&sup2; &lt; 0.20, where neither verdict fires; the measured value sits below both) &mdash; a number never derived from C(&#x03C1;). The equation&apos;s own ambient-density lever at SPARC outer radii is &le; 2&times;10<sup>&minus;3</sup> dex against ~0.1 dex of scatter, i.e. r&sup2; &asymp; 2&ndash;5&times;10<sup>&minus;4</sup> at most; the measured 1&times;10<sup>&minus;4</sup> is <em>consistent with the equation</em>. Reclassified 2026-09-05 (this row read &ldquo;the cleanest kill on the list&rdquo; until then; caught by a simulated-visitor researcher persona). The null stands as a permanent elimination of S177&apos;s claim and as a transferable result: the RAR is a universal local law to r&sup2; &lt; 10<sup>&minus;4</sup> against ambient density</td><td style={{ padding: '0.4rem', color: '#fbbf24' }}>Registration-specific</td></tr>
                <tr><td style={{ padding: '0.4rem' }}>TEST-25 Cassini/SPARC, 1.9&ndash;15&sigma; (published for MOND&apos;s functions, by mass model; 13.8&sigma; in-house, calibrated footing)</td><td style={{ padding: '0.4rem' }}>The RAR-preferred interpolating-function family &mdash; <strong>which MOND also uses</strong>. Published as Desmond, Hees &amp; Famaey 2024 (MNRAS 530, 1781) at 8.7&sigma; &mdash; their figure marginalizes over a&#x2080;, M/L and RAR-fit uncertainty, against the 2014 Cassini value; against the DE440 value the same fit is at 15&sigma; (Park et al. 2026), and the in-house calibrated instrument gives 13.3&sigma; for it (citation added 2026-09-06; the unmarginalized +17.95&sigma; compared here until 2026-12-01 is superseded)</td><td style={{ padding: '0.4rem', color: '#fbbf24' }}>Inherited from MOND <strong style={{ color: '#f87171' }}>&mdash; contested 2026-09-10, see below</strong></td></tr>
                <tr><td style={{ padding: '0.4rem' }}>Bell/CHSH substrate (Bet B1), S &le; 2.00</td><td style={{ padding: '0.4rem' }}>Local arm: Bell&apos;s theorem, illustrated. Nonlocal arms: two construction nulls &mdash; not a theorem about nonlocal no-signaling substrates, which Bell does not bound (Toner &amp; Bacon 2003 type untested; relabelled 2026-09-14) &mdash; this page calls it a &ldquo;pedagogical corollary&rdquo; elsewhere</td><td style={{ padding: '0.4rem', color: '#94a3b8' }}>Construction check</td></tr>
                <tr style={{ opacity: 0.8 }}><td style={{ padding: '0.4rem' }}><em>Not counted:</em> a&#x2080;(z) = cH(z)/2&#x03C0; vs the high-z RAR (Ciocan et al. 2026, arXiv:2604.22613)</td><td style={{ padding: '0.4rem' }}>The one prediction that structurally differs from MOND&apos;s constant a&#x2080;. Tested, and <strong>non-discriminating</strong>. On the anchor-free slope (a&#x2080; &prop; E(z)<sup>n</sup>; explorer 2026-10-10) Ciocan&apos;s bins give n = 0.71 &plusmn; 0.13 and the paper&apos;s own global line 1.15. The same bar convention applies to both sides: n = 1 is 2.2&sigma; from the bins if their bars are 1&sigma;, about 4.4&sigma; if they are 95% (both readings printed from 2026-11-18; until then only the rival&apos;s 95% reading was). So n = 1 (what the framework&apos;s cH(z)/2&#x03C0; implies; the form itself is prior art, cosmologically coupled MOND, Genzel et al. 2017 and Milgrom 2017) sits between the paper&apos;s two estimators, and &#x039B;CDM+baryons simulations sit at n &asymp; 0.99 too (Mayer et al. 2023, MNRAS 518, 257): estimator-dominated and degenerate with &#x039B;CDM. With the normalisation free, constant a&#x2080; (n = 0) is excluded by the bins at about 5&#x03C3; (bars pixel-read from Ciocan&apos;s Fig. 3, which prints no CI level, and read as 1&#x03C3;; about 10&#x03C3; if they are 95%). That is Ciocan&apos;s own headline, an <em>apparent</em> a&#x2080; rising with z. It is not an in-house test of MOND, and it shares the degeneracy with a redshift drift in stellar M/L, gas fraction or pressure-support correction. RC100 (n = 0.0 &plusmn; 0.5) is 1.4&#x03C3; from the bins; its error is too wide to test either. The level comparison depends on the anchor (four published a&#x2080;(0) values spread 69%; 0.5&#x03C3; on the McGaugh+2016 anchor). Ciocan&apos;s quoted errors are 95% CIs. Not counted by the rule that counts TEST-25: a refutation needs a failure condition stated before the comparison (TEST-25&apos;s was pre-registered); a&#x2080;(z) had none, so neither its level misses nor its slope position enters the tally (rule stated here 2026-10-10; slope and CI level added 2026-10-12; previously read &ldquo;anchor-dominated&rdquo;, &ldquo;no anchor-independent number&rdquo; and &ldquo;RC100 says the opposite&rdquo;). Listed here 2026-09-05 because it appeared on no ledger &mdash; see <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link> row 4</td><td style={{ padding: '0.4rem', color: '#94a3b8' }}>Non-discriminating</td></tr>
                <tr style={{ opacity: 0.8 }}><td style={{ padding: '0.4rem' }}><em>Not counted:</em> Dark-energy sector (&rho;<sub>DE</sub> = &rho;<sub>m</sub>(1&minus;C)/C, Session 100) vs DESI DR2</td><td style={{ padding: '0.4rem' }}>A researcher persona (2026-09-06) asked why the sector&apos;s miss of DESI&apos;s w = &minus;1 crossing is not a seventh refutation. Because on <strong>direct likelihood fit</strong> (DR2 BAO + Planck priors + Dovekie SN, executed 2026-08-12) it is not a miss: the substituted family nests &Lambda;CDM at &gamma; = &frac12; and the data put it there (&gamma; = 0.487, &Delta;&chi;&sup2; = &minus;0.3 vs &Lambda;CDM), so it pays &Lambda;CDM&apos;s own ~2.9&sigma; crossing cost and no more. The quoted 3.4&ndash;5.4&sigma; came from forcing w&#x2080; to DESI&apos;s central value, a point the likelihood never visits. The two <em>covariant</em> completions do fail the fit outright (A: exact Einstein&ndash;de Sitter, &chi;&sup2; &asymp; 9,900; B: &Delta;&chi;&sup2; &ge; +79 at every &omega;, hardening to w&#x2080; = &minus;3.18 at the Cassini-allowed &omega; &ge; 4&times;10&#x2074;) &mdash; but those are completions the archive never committed to; refuting them bounds a class, it does not kill a registered prediction. Archive ledger: Bucket 3 &mdash; &Lambda;CDM where it lives, excluded where it would differ. See <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy &amp; DESI</Link></td><td style={{ padding: '0.4rem', color: '#fbbf24' }}>Reparametrization (&Lambda;CDM)</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', marginTop: '0.75rem' }}>
            <strong>Read the column, not the total.</strong> Three entries test <em>two</em> asserted constants
            (B<sub>max</sub> &mdash; TEST-09 and TEST-10 are one inequality &mdash; and the &#x03B3;=2 pin): those are the{' '}
            <strong>two framework-specific mechanism roots</strong>, and the second refutes a parameter that was never
            derived. One entry refutes a <em>registration</em> the equation never implied (environment). One is a
            published MOND constraint the framework inherits by being in the same IF family; it does not discriminate
            between the two. One is a Bell/CHSH construction check, which is not &ldquo;external data.&rdquo; So the split by independent root is{' '}
            <strong>2 + 1 + 1 + 1</strong> (five roots; the six rows in the opening box are 3 + 1 + 1 + 1, because two of the three framework-content rows share one root; quote rows for the count and roots for independence), and the landing page&apos;s &ldquo;2 framework-specific&rdquo; was the accurate
            figure all along; the &ldquo;3&ndash;4&rdquo; this page carried from 2026-08-08 to 2026-09-05 counted the
            environment null as a mechanism root. The archive&apos;s own independence audit reads &ldquo;&le;5&rdquo; and the
            exact figure it will quote gates on the steward &mdash; which is why the site now prints the split rather than
            a number (single source: <code>src/lib/ledger.ts</code>).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>
            <strong>Why the total is still 6 and not 4.</strong> The 2026-07-30 recount raised it from 4 precisely
            because a scope word (&ldquo;astronomical&rdquo;) was filtering out the site&apos;s two sharpest
            failures. Dropping them again on a different technicality would re-commit that error in the opposite
            direction. Both are executed, both are badged Failed, both stay counted &mdash; and both are now
            labelled for what they are, which is what the count was missing. <strong>The honest one-line summary:
            everything that distinguishes this framework from MOND is a single asserted constant, and two of the
            six refutations test it.</strong>
          </p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Galaxy Rotation: ALFALFA-SDSS</h3>
              <ValidationBadge status="untested" label="TEST-03 Never Run As Registered" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              &#x03C3;<sub>int</sub> = 0.086 &plusmn; 0.003 dex is <strong>not a BTFR scatter: it is independent of V (shuffling V across galaxies gives 0.0870 vs 0.0864; explorer 2026-10-23), the residual of an in-sample photometric mass model</strong>, so the CDM question below has no object (corrected 2026-10-24). The earlier reading: <strong>equal to the source session&apos;s own CDM figure</strong> (0.085; z&nbsp;=&nbsp;+0.5 in the definitive run), not below CDM. Whether it is consistent with <em>published</em> &Lambda;CDM predictions is unsettled: the first external benchmark checked (Desmond 2017, abundance matching, ~0.25 dex in baryonic mass for SPARC-like samples) is about 3&times; larger, so the CDM-consistency verdict was suspended on 2026-10-09 and withdrawn on 2026-10-24 (see <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>CDM Discrimination</Link>).
              <strong> Sample correction (2026-07-10):</strong> the 0.086 figure belongs to the source session&apos;s{' '}
              <em>optimal quality cut, N&nbsp;=&nbsp;677</em> (SNR&nbsp;&gt;&nbsp;15, e<sub>W50</sub>&nbsp;&lt;&nbsp;10, b/a&nbsp;&lt;&nbsp;0.65, V&nbsp;&gt;&nbsp;80&nbsp;km/s),
              not to the full ALFALFA&ndash;SDSS cross-match &mdash; the full sample (N&nbsp;=&nbsp;14,435 in the definitive session) gives
              &#x03C3;<sub>int</sub>&nbsp;=&nbsp;0.118&nbsp;&plusmn;&nbsp;0.001. This card previously paired the headline N with the optimal-cut statistic
              &mdash; the same numerator/denominator splice class as the TEST-03 correction below, caught by walking the number to Session 610&apos;s own table.
            </p>
            <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#38bdf8' }}>Sample-size key (added 2026-09-08 &mdash; a documentation persona found four ALFALFA&ndash;SDSS
              figures on this site with no reconciliation):</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '0.2rem 0.8rem', marginTop: '0.35rem' }}>
                <span><strong>14,585</strong></span><span>the raw ALFALFA&ndash;SDSS cross-match, before any quality cut (TEST-03&apos;s registered sample).</span>
                <span><strong>14,435</strong></span><span>after the quality cut, in the definitive session (Session 610) &mdash; this is the number in the landing headline: 175 SPARC + 14,435 = <strong>14,610</strong>.</span>
                <span><strong>14,437</strong></span><span>the analysis subset in Session 593&apos;s TFR-residual test &mdash; two galaxies different from 14,435, two sessions apart; treated on this site as the same quality-cut sample at two pipeline versions. Not reconciled in the archive; it is a two-galaxy difference, not a typo, and not a different cut.</span>
                <span><strong>677</strong></span><span>the optimal-quality cut (SNR &gt; 15 etc.) that the σ<sub>int</sub> = 0.086 figure belongs to (not a BTFR scatter: independent of V).</span>
              </div>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Correction (2026-07-09):</strong> this card previously reported &ldquo;environment-dependent RAR scatter at
              p = 5&times;10<sup>&minus;6</sup>, R&sup2; = 0.14&rdquo; as the ALFALFA-SDSS (N = 14,585) result and said its kill criterion
              fired. That pairing is mathematically impossible at N = 14,585 (R&sup2; = 0.14 there implies p of order 10<sup>&minus;500</sup>,
              not 10<sup>&minus;6</sup>) &mdash; the (R&sup2;, p) pair is only self-consistent at SPARC scale (N &asymp; 130&ndash;175), which is
              TEST-05&apos;s sample, not this one. TEST-03&apos;s actual environment-density result on the 14,585-galaxy cross-match was
              never computed as registered. See the corrected <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>TEST-03</Link>{' '}
              and <Link href="/tier-1-existing#TEST-05" style={{ color: 'var(--color-accent-blue)' }}>TEST-05</Link> cards for the full provenance trace.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Verdict correction (2026-07-04):</strong> an intermediate session had read &#x03C3;<sub>int</sub> as
              &minus;6.2&sigma; below the CDM prediction; that reading was retracted in-archive once distance-noise
              modeling was added &mdash; the source session&apos;s own definitive run reports CDM-consistent at z&nbsp;=&nbsp;+0.5,
              and the verdict is itself modeling-choice-dependent (z ranges +0.5 to +64 across choices). The
              retracted &ldquo;below CDM&rdquo; framing had propagated to this page, {' '}
              <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link>, and{' '}
              <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>CDM Discrimination</Link> &mdash;
              all three now carry the corrected verdict.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>MOND (Modified Newtonian Dynamics) Unification: a&#x2080; = cH&#x2080;/(2&#x03C0;)</h3>
              <ValidationBadge status="reparametrization" label="Dimensional Analysis" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              MOND&apos;s acceleration constant a&#x2080; related to cosmological parameters via a&#x2080; = cH&#x2080;/(2&#x03C0;). 13% error at H&#x2080; = 67.4 vs observed value. Against this framework&apos;s own SPARC fit the comparison changes but gets no sharper: the scale the fit identifies is a₀′/&#x03B3; (the compander&apos;s deep-regime limit; 2a₀′ at &#x03B3; = ½). It stays at 1.07&ndash;1.09&times;10⁻¹⁰ across the whole &Upsilon;<sub>disk</sub> = 0.4&ndash;0.6 band while a₀′ itself moves 3.6&times;, but only because &#x03B3; floats along a valley with &Upsilon; (0.28 &rarr; 0.96 across that band). <strong>At pinned &#x03B3; = &frac12;, a₀ moves 1.44 &rarr; 1.10 &rarr; 0.87&times;10⁻¹⁰, so closing cH₀/2&pi; needs H₀ &asymp; 93 / 71 / 57 at &Upsilon; = 0.4 / 0.5 / 0.6.</strong> The free-&#x03B3; value reads 1.16&ndash;1.18&times;10⁻¹⁰ under the velocity-&chi;² fits. cH₀/2&pi; sits 3&ndash;12% below it at H₀ = 67.4. With &#x03B3; free, closing the gap needs H₀ &asymp; 69&ndash;70.5 for the &Upsilon;-sweep values (inside the Planck&ndash;SH0ES range) and &asymp; 75&ndash;76 for the velocity-&chi;² values (above SH0ES&apos;s 73), so only the low end is absorbed by the H₀ tension. Still Milgrom&apos;s 1983 coincidence, still a reparametrization (<code style={{ fontSize: '0.78rem' }}>maintainer/scripts/a0_identified_scale_across_upsilon.py</code>).
              This numerical coincidence has been noted since Milgrom (1983). Other frameworks share its dimensional origin but not a
              prefactor: McCulloch 2007 has 0.99&nbsp;cH, Verlinde 2016 cH&#x2080;/6, Smolin 2017 a<sub>&Lambda;</sub>/8.3 (<Link href="/mond-unification#a0-prefactors" style={{ color: 'var(--color-accent-blue)' }}>table</Link>). The quantities c, H&#x2080;, and G are the only
              dimensionally relevant cosmological constants, and cH&#x2080; naturally has units of acceleration. Best classified as
              dimensional analysis, not a unique derivation.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Chemistry: &#x03B3; &#x2248; 1 Band (boundary reading retracted)</h3>
              <ValidationBadge status="reparametrization" label="Z-null run on the real rows (2026-10-31): fails; the proxies are θ_D and ionization energy renamed" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              1,703 logged chemistry sessions (a counter, not a census). Sound velocity r = 0.982, electronegativity r = 0.94–0.96.
              The top correlations are strong because the γ proxies are textbook quantities renamed: γ<sub>phonon</sub> = 2T/θ<sub>D</sub>{' '}
              (so sound velocity against 1/γ is sound velocity against the Debye temperature, exactly) and γ<sub>optical</sub> = 13.6 eV
              divided by the ionization energy (so electronegativity against 1/γ is electronegativity against ionization energy). A
              polynomial in atomic number does <strong>not</strong> reproduce them (run on the 10 recoverable rows, 2026-10-31).
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Null model:</strong> the
              2026-05-10 polynomial-in-Z null was run on synthetic monotonic curves (√Z, log Z, Z<sup>1/3</sup>,
              Z = 1–50), not on the chemistry rows. Its |&#x0394;r| &#x2264; 0.07 shows only that two monotonic functions
              of one variable correlate highly. The earlier premise, that sound velocity, electronegativity and atomic volume
              rise or fall steadily with Z, is false across the periodic table (atomic volume against Z is the Lothar Meyer periodicity
              curve). The verdict, <strong>null-class / Reparametrization</strong>, stands on a different ground: each r is a
              post-hoc fit against a γ proxy that contains the target (γ<sub>phonon</sub> = 2T/θ<sub>D</sub>), and about 86% of
              the &ldquo;89%&rdquo; are restatements of the Debye model. The real-data Z-null has since been run on the 10 property rows recoverable
              from the session scripts and fails (|r with Z| ≤ 0.53). The same audit found that most of the site&apos;s 23-row table did not trace
              to its cited sessions, and that electrical conductivity, shown until 2026-11-02 as +0.955, is a documented wrong-sign failure (r = −0.414,
              session #81); see the <a href="/chemistry-correlation-explorer" style={{ color: 'var(--color-accent-blue)' }}>Chemistry Correlation
              Explorer</a> Trace column.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              Additional caveats: ~11% failure rate. Era 2 chemistry (sessions 134-2660) identified as
              template-based. The ~1,700 chemistry sessions include statistically dependent samples (sound velocity,
              electronegativity, and atomic volume co-vary for well-known bonding reasons).
              See <a href="/chemistry-limitations" style={{ color: 'var(--color-accent-blue)' }}>Chemistry Limitations</a>.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Freeman&apos;s Law: &#x03A3;&#x2080; from First Principles</h3>
              <ValidationBadge status="reparametrization" label="Dimensional Identity — Same Class as a₀" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Surface density &#x03A3;&#x2080; = cH&#x2080;/(4&#x03C0;&sup2;G) &#8776; 119 M&#x2609;/pc&sup2;. &#8776;4% error vs
              Freeman&apos;s observed value (124 M&#x2609;/pc&sup2;) &mdash; corrected 2026-07-09 from a previously
              stated 110 / 12% arithmetic error (two simulated-visitor personas independently caught it the same day).
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              Like a&#x2080; ~ cH&#x2080;, this is the only surface-density scale buildable from the available cosmological
              constants (c, H&#x2080;, G). Any framework that imports these constants will recover the same dimensional
              relation. It is also <strong>not independent evidence</strong> from a&#x2080;: &#x03A3;&#x2080; = a&#x2080;/(2&#x03C0;G) exactly,
              so the &#8776;4% Freeman match is the same &#8776;13% a&#x2080;-vs-Milgrom gap propagated through a fixed linear
              relation, not a second derivation. Reclassified from &ldquo;Validated&rdquo; to Reparametrization
              alongside a&#x2080; on the same grounds.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
              <strong>Caveats (updated 2026-07-17):</strong> the H&#x2080; inconsistency with{' '}
              <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter
              Derivations&apos;</Link> former 123.3/0.5% figure is <strong>resolved</strong> — the split was an
              undisclosed Hubble-constant switch (119.0 at H&#x2080; = 67.4, 123.6 at H&#x2080; = 70; identified
              by a visitor physics persona). Site standard is now H&#x2080; = 67.4 km/s/Mpc (Planck 2018),
              giving the &#8776;119 shown here. Separately, Freeman&apos;s (1970) value is a surface
              <em> brightness</em>; converting to surface <em>density</em> needs M/L<sub>B</sub>&nbsp;&#8776;&nbsp;1&ndash;3,
              so the target is uncertain by a factor of &#x223C;2 — neither page&apos;s percentage is
              meaningful standing alone.
            </p>
          </div>
        </div>
      </section>

      {/* What Failed */}
      <section className="section">
        <h2 id="what-failed">What Failed</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Critical Exponents — Category Error (Corrected 2026-05-25)</h3>
              <ValidationBadge status="failed" label="Wrong Category — Not a Critical Phenomenon" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              An explicit, everywhere-analytic sigmoid has no critical point — no fixed point, no diverging
              susceptibility, no diverging correlation length. C(&#x03C1;) is not a critical phenomenon:
              &#x03C1; is an external input evaluated directly, not solved self-consistently (unlike Ising&apos;s
              m&nbsp;=&nbsp;tanh(&beta;Jzm), where m appears on both sides — that&apos;s what generates criticality).
              Comparing &ldquo;predicted critical exponents&rdquo; to renormalization-group exponents presupposes
              the very criticality C(&#x03C1;) does not have. The prior framing (&ldquo;exponents 2&times; off&rdquo;)
              was a fossil from the phase-transition era of the project — retained too long alongside the
              (correct) compander reframe. Corrected verdict: the Landau-universality argument fails not because
              the exponents are wrong by a factor, but because <strong>the category does not apply.</strong>
              C(&#x03C1;) belongs to the compander family (&#x03BC;-law / Hill / Naka&ndash;Rushton class).
              No critical exponents exist to compare.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Melting Point Predictions</h3>
              <ValidationBadge status="failed" label="53% Error" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Average error 53%. Crystal structure dominates melting behavior, and C(&#x03C1;) has no crystal-specific parameters.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Superconductor T<sub>c</sub></h3>
              <ValidationBadge status="failed" label="6.5× Wrong" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              T<sub>c</sub> = &#x0394;/(1.76k<sub>B</sub>&#x03B7;) predicts 607K for YBCO (yttrium barium copper oxide). Actual: 93K. Off by 6.5&times;.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>&#x03B7; Reachability Factor</h3>
              <ValidationBadge status="reparametrization" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Independently derived, then found to be identical to Abrikosov-Gor&apos;kov pair-breaking efficiency (1960).
              All 23 superconductor predictions are standard condensed matter in different notation.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Fractal Coherence Bridge</h3>
              <ValidationBadge status="failed" label="Negative Verdict" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              C(&#x03C1;) was proposed to explain cross-scale hierarchy boundaries. 36/36 tests: 0/7 boundaries predicted.
              The tanh form is generic (Landau theory). C(&#x03C1;) is description, not explanation.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>TEST-03: ALFALFA-SDSS TFR Scatter — REMOVED FROM &ldquo;WHAT FAILED&rdquo; (2026-07-09)</h3>
              <ValidationBadge status="untested" label="Never Run As Registered" />
            </div>
            <PlainTerms>
              this card previously said the framework failed its own pre-registered environment test.
              It didn&apos;t — the number reported as the failing result belongs to a different test on a
              different, smaller sample. The environment test on the 14,585-galaxy sample was never
              actually run. That&apos;s a gap, not a failure, and it&apos;s a more embarrassing kind of error
              to have made on the site&apos;s own self-audit page than the failure it was reporting.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              R&sup2; = 0.14 with p = 5&times;10<sup>&minus;6</sup> and N = 14,585 is internally impossible: at that N,
              R&sup2; = 0.14 implies t &asymp; 48.7 (p of order 10<sup>&minus;500</sup>). The pair is self-consistent only at
              N &asymp; 130&ndash;175 (SPARC scale) &mdash; TEST-05&apos;s sample. Archive tracing confirms it: 0.14 is a
              Hubble-type/morphology term from Session 377 on N &asymp; 171, misattributed to the ALFALFA-SDSS
              cross-match. The registered TEST-03 environment-density correlation on 14,585 galaxies was never computed.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              Independently found three ways: archive Session 639 (2026-04-30) first traced the metric conflation;
              the explorer track&apos;s 2026-07-08 citation-walk closed the provenance chain (registered threshold was
              r&sup2; &lt; 0.09, which R&sup2; = 0.138 passes, and the catalog postdates the measurement by 15 days);
              two simulated-visitor personas independently re-derived the (N, p) inconsistency on 2026-07-09. See the corrected{' '}
              <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>TEST-03</Link>{' '}
              and <Link href="/tier-1-existing#TEST-05" style={{ color: 'var(--color-accent-blue)' }}>TEST-05</Link>{' '}
              cards for the full trace. TEST-05, which does own the (R&sup2;=0.14, p=5&times;10<sup>&minus;6</sup>) result on
              its registered terms, was reclassified MOND-shared on 2026-07-09 — a verdict re-adjudicated 2026-07-15:
              the tie dissolves on lever magnitude (MOND+EFE&apos;s external-acceleration lever moves outer g_obs by
              ~0.09 dex; C(&rho;)&apos;s ambient-density lever by &le;2&times;10<sup>&minus;3</sup> dex — and the C(a)
              law predicts exactly zero). The registered environment-density run now exists (research repo,
              2026-07-14: SPARC RAR offsets vs Cosmicflows-4 density, r&sup2; = 0.0001 vs the registered &gt;20% claim
              — refuted by execution; weak secondaries are opposite-signed, EFE-like). See the TEST-05 card.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>RAR Transition Shape — SPARC ΔBIC=+184 (points as independent, Υ frozen; ≈ +11 by galaxy; +46 and +2.7 with Υ free per law), γ=2 Disfavoured, γ<sub>free</sub>=MOND (2026-05-21)</h3>
              <ValidationBadge status="failed" label="Failed — counted among the six (row #3); kill fired on the frozen-Υ +184, while the registered marginalized statistic reads ≈ 2σ (disfavoured); recount gates on the project lead" />
            </div>
            <PlainTerms>
              across 175 galaxies analyzed together, the framework&apos;s preferred curve-shape fits
              measurably worse than MOND&apos;s (ΔBIC is a fit-quality penalty; +184 holds &Upsilon; frozen and counts every point as an
              independent measurement, and they are not &mdash; scored by galaxy the margin is about +11, at the threshold, 2026-09-29). If you let the framework&apos;s shape parameter float
              freely, it simply turns into MOND&apos;s curve — so it is either worse than MOND or identical
              to it, never better.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The only non-degenerate galaxy-scale discriminating test between the Synchronism compander
              (μ<sub>Syn</sub>&nbsp;=&nbsp;tanh(γ&nbsp;ln(1+x)), γ=2) and MOND&apos;s RAR interpolating function
              was executed on 2807 real SPARC points. Kill criterion: ΔBIC &gt; 10 favoring McGaugh refutes γ=2.
              Actual result: <strong>ΔBIC&nbsp;=&nbsp;+184</strong> (Υ frozen; +46 with Υ free per law) (conservative intra-galaxy correlation
              correction: ΔBIC&nbsp;≈&nbsp;33 — a guessed discount; the measured galaxy-level margin is ≈ +11, at the threshold, 2026-09-29).
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
              <strong style={{ color: '#f87171' }}>Which coherence function this kills (target corrected 2026-09-08).</strong>{' '}
              This run used the compander as an <em>implicit</em> interpolating function keyed on g<sub>obs</sub>{' '}
              (the script solves g<sub>bar</sub> = g<sub>obs</sub>·tanh(γ ln(1 + g<sub>obs</sub>/a₀′)); verified in
              <code style={{ fontSize: '0.78rem' }}> sparc_tanhlog_profile.py</code>). So +184 refutes <strong>γ = 2 in the
              acceleration-keyed realization</strong> &mdash; MOND&apos;s own variable with a pinned return exponent
              q = 2γ = 4 &mdash; and not the density-keyed C(ρ) the headline equation states. Two simulated-visitor personas
              (2026-09-08) caught that this page, <Link href="/dark-matter" style={{ color: '#f87171' }}>Dark Matter</Link>,
              the <Link href="/galaxy-plotter" style={{ color: '#f87171' }}>plotter</Link> and the landing scoreboard were all
              presenting +184 (Υ frozen) as the density-keyed kill while <Link href="/coherence-function" style={{ color: '#f87171' }}>Coherence
              Function</Link> says every fit ran in acceleration. The density-keyed law has its own refutations, and they are
              stronger: head-to-head on the same SPARC points with γ <em>free</em> it loses at <strong>ΔBIC +2843</strong>{' '}
              (read algebraically, g = g<sub>bar</sub>/C; this excludes the framework&apos;s permittivity, not the Refracted Gravity
              field-equation class it belongs to: <Link href="/test-catalog#what-excluded-covers" style={{ color: '#f87171' }}>what &ldquo;excluded&rdquo; covers</Link>){' '}
              (best-fit γ → 0.046 with its knee at 4.4×10⁻⁶ M☉/pc³, below every disc: a weak density response, boost ∝ ρ<sup>−0.10</sup>, not a switched-off one; that response is g<sub>bar</sub>&apos;s: at fixed g<sub>bar</sub>, density adds nothing, partial slope +0.003, 95% CI −0.022 to +0.027, explorer 2026-11-04), its floored form is capped by the boost ceiling
              (B<sub>max</sub> = 3.17 vs the 13.7 the most dark-matter-dominated SPARC disc shows at face value, a sample maximum whose 3σ bound is ≈ 7.5, ≈ 5.7 after a trials correction; lensing ν = 110–347, MOND&apos;s √(a₀/g) at 10⁻¹⁴–10⁻¹⁵ m/s² with a₀ = 1.2×10⁻¹⁰). At the Sun its amplitude cancels against laboratory G, which is
              measured at the same smoothed density; what the vertical Oort (K<sub>z</sub>) data see is its change with height. Unfloored at the archive&apos;s knee that predicts
              &Sigma;(|z| &lt; 1.1&nbsp;kpc) ≈ 900–1,800 M<sub>☉</sub>/pc² against Bovy &amp; Rix&apos;s 68 ± 4; the floored form at γ = 2 passes (estimate 2026-11-20,{' '}
              <code>maintainer/scripts/oort_vertical_gradient_density_keyed.py</code>; until then this sentence read a midplane dark-matter fraction of 0.685 off the amplitude,
              which a researcher simulated-visitor persona showed cancels). The strongest
              real-data constraint on it is not on SPARC at all: <strong>lunar laser ranging</strong>. A boost shared by a whole
              neighbourhood cancels in any same-instant ratio, but not in time. The Sun moves through the disc and past nearby
              stars, so G<sub>eff</sub> = G/C(ρ) drifts. At the 1&ndash;10 pc density smoothing the galaxy fits need, the knee grid
              predicts Ġ/G ≈ 10⁻⁸ to 10⁻⁵ per year, against LLR&apos;s (7.1 ± 7.6)×10⁻¹⁴ (Hofmann &amp; Müller 2018; Biskupek et al. 2021 is 9.2× tighter, so every margin here grows). That
              excludes 68 of 74 laws at 1 pc (62 at 10 pc; the Sun&apos;s own mass is inside the smoothed density, and leaving it out excludes 70&ndash;72), and the survivors are Newtonian to 10⁻⁸ at the Sun. The count holds under L2 and L3 alike (explorer 2026-09-23, pre-registered; L3 check 2026-10-19;
              details on the <Link href="/tier-1-existing#TEST-02" style={{ color: '#f87171' }}>TEST-02 card</Link>). This is a
              second, SPARC-independent root for the same density-keyed kill, <em>not a seventh refutation</em>. Whether it becomes
              its own ledger row, or replaces the weaker environment registration (row #4) as the density-keyed entry, is
              the project lead&apos;s call. Its one
              registered per-object test is the globular-cluster fork <a href="#gc-fork" style={{ color: '#f87171' }}>below</a>.
              Lead with those; +184 (Υ frozen) is the right number attached to the wrong model.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }} id="density-form-free-null">
              <ValidationBadge status="audited-negative" label="Form-free: local density adds nothing beyond g_bar" />{' '}
              <strong>The simplest density negative needs no γ, no ρ<sub>crit</sub> and no compander.</strong> On 2,622 SPARC
              points (149 galaxies), the boost each point requires scatters <strong>0.161 dex</strong> when conditioned on local
              baryonic density and <strong>0.118 dex</strong> when conditioned on g<sub>bar</sub>: 1.37&times; wider, and
              1.34&ndash;1.77&times; across nine gas and scale-height treatments, including a free scale height per galaxy. At fixed
              g<sub>bar</sub> the partial correlation with density is +0.0012 (explorer 2026-08-02). The 2026-11-04 rerun on the
              exact 2,438 points behind the +945 (the free density fit&apos;s &Delta;BIC gain over a constant boost) and the +2843 gives a partial slope of +0.003 (95% CI &minus;0.022 to +0.027, galaxy
              bootstrap; injected slopes of &minus;0.05 and &minus;0.10 are recovered), and a model that never sees density
              reproduces the data&apos;s density slope to 0.2%. So the fitted density law&apos;s weak response is g<sub>bar</sub>{' '}
              seen through a proxy (their correlation is +0.84). This is the same root as the density-keyed rows above, not a new
              refutation. It sat in the explorer&apos;s findings for three months without reaching this site; a visitor never
              asked for it, because nothing on the site said it existed (added 2026-11-05).
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              The residual is a coherent S-shaped ≈0.05–0.10 dex signature at the RAR transition
              (g<sub>bar</sub>&nbsp;≈&nbsp;a₀), significant at ~8σ per bin. Free-γ fit converges to γ≈0.49&nbsp;=&nbsp;MOND,
              with RMS identical to McGaugh to four digits (&Upsilon; frozen at 0.5, unweighted). ΔBIC&nbsp;=&nbsp;+7 for free-γ is entirely the BIC
              parameter penalty, not a fit difference — the compander at its best-fit γ is MOND.
              <strong> Galaxy tests that selected Synchronism over MOND: 0, by execution (2 discriminated; both selected MOND).</strong>
              Script: <code style={{ fontSize: '0.78rem' }}>explorer/scripts/rar_transition_shape_real_sparc.py</code>.
              See also <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation: RAR Transition Shape</Link>.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(139,92,246,0.08)', border: '1px solid rgba(139,92,246,0.35)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
              <strong style={{ color: '#a78bfa' }}>&ldquo;Converges to MOND&rdquo; is not a coincidence &mdash;
              it is an identity, and here it is (added 2026-08-08).</strong> The free fit could not have landed
              anywhere else. Using this page&apos;s own Hill form,
              tanh(&#x03B3;&nbsp;ln(1+x))&nbsp;=&nbsp;[(1+x)<sup>2&#x03B3;</sup>&minus;1]/[(1+x)<sup>2&#x03B3;</sup>+1],
              set <strong>&#x03B3;&nbsp;=&nbsp;1/2</strong> exactly. Then 2&#x03B3;&nbsp;=&nbsp;1 and it collapses to
              <strong> C(x)&nbsp;=&nbsp;x/(x+2)&nbsp;=&nbsp;&#x03BC;<sub>simple</sub>(x/2)</strong> &mdash; MOND&apos;s
              simple interpolating function, with the factor of 2 absorbed entirely into the fitted
              &#x03C1;<sub>crit</sub>. SPARC&apos;s 0.489 is consistent with that exact point (&plusmn;0.11 statistical at &Upsilon; = 0.5; 0.43&ndash;0.95 once the nuisances are refit). So the four-digit RMS
              agreement with McGaugh is the <em>only possible outcome</em> once the fit is free to find
              &#x03B3;&nbsp;=&nbsp;1/2: <strong>the functional form was never a difference from MOND at all. The
              only difference that ever existed is the argument</strong> (local &#x03C1; in place of
              g<sub>bar</sub>) &mdash; which is exactly what{' '}
              <Link href="/for-researchers" style={{ color: '#a78bfa' }}>For Researchers</Link> isolates and
              refutes. Corollary: the Hill index at the preferred fit is n&nbsp;=&nbsp;2&#x03B3;&nbsp;=&nbsp;0.978&nbsp;&#8776;&nbsp;1,
              and n&nbsp;=&nbsp;1 is the <em>non-cooperative</em> limit of a Hill function. The framework&apos;s
              distinctive content is that density drives a <em>collective</em> transition; the data set the
              cooperativity parameter to the value meaning <em>there is no collective transition</em> &mdash; the
              same fact as the criticality retraction on{' '}
              <Link href="/core-idea" style={{ color: '#a78bfa' }}>The Core Idea</Link>, arriving through the fit
              rather than through the math.
            </p>
          </div>

          <div id="gc-fork" className="card" style={{ borderLeft: '3px solid #f59e0b' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Globular-Cluster Knee Test — S611 P611.2, registered 2026-02-17, executed 2026-09-07: a fork, not a kill</h3>
              <ValidationBadge status="parallel-paths" label="Fork — universal γ excluded; registered γ = 2 marginal under L2 (ranked beside MOND+EFE, not separated from it), excluded under the action at the measured knee; count unchanged (gates on operator)" />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0.5rem' }}>
              <strong>Reading default (2026-12-04):</strong> L2 does not conserve momentum (an isolated lopsided body pushes itself), so the site
              now treats the action-derived L3 as the candidate dynamics and L2 as a diagnostic. On that reading the registered point is excluded:
              with the cluster placed in the Galaxy&apos;s gravitational field (which earlier L3 runs left out) and the registered Wilson profile,
              every one of 28 clusters fits worse than Newton, the median cluster&apos;s &chi;&sup2; by about 1,400&times; (explorer 2026-12-05, pre-registered).
              The cause is that the Galactic field&apos;s energy, multiplied by C&prime;, squeezes the cluster where its density crosses the knee.
              The registered bootstrap test returned z = 2.96 against a threshold of 3; that statistic shrinks as the effect grows, because one
              cluster carries a third of the sum. Under L2 the point is as good as Newton (+1 &plusmn; 19). The project lead has not ruled; see{' '}
              <a href="/for-researchers#which-dynamics" style={{ color: 'var(--color-accent-blue)' }}>which dynamics</a>.
            </p>
            <PlainTerms>
              galaxies never get dense enough to reach the &ldquo;knee&rdquo; where this framework&apos;s density switch is
              supposed to turn on &mdash; but globular clusters (tight balls of ~10⁵ stars orbiting our galaxy) do, from
              their cores outward. So they are the one place the density idea can be tested on its own terms. Result: if
              the switch has one γ setting everywhere, the clusters rule it out at every setting the framework has ever
              used. If the setting resets inside each cluster &mdash; which the framework <em>had</em> predicted, seven
              months earlier, and nobody had run &mdash; the clusters are marginally consistent, but only if the density switch
              acts in the simple algebraic way (L2). Under the framework&apos;s own action (L3), which adds a force the simple
              version leaves out, the registered setting is excluded too: once the cluster sits in our galaxy&apos;s gravity, every cluster
              fits worse than plain Newton, by a wide margin (2026-12-05). The price of the L2 survival
              is that &ldquo;one equation&rdquo; becomes two.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <strong>Data:</strong> Baumgardt &amp; Hilker (2018) Galactic globular-cluster database &mdash; 167 N-body-fitted
              clusters, 2,025 binned velocity-dispersion measurements; 42 clusters pass the analysis cuts.{' '}
              <strong>Statistic:</strong> error-weighted outer slope d log σ / d log r over the outer factor 3 in radius,
              measured vs an isotropic Jeans solution on the catalogue mass model &mdash; a <em>shape</em> test, which a
              radially varying boost cannot hide from and mass normalization cannot enter.{' '}
              <strong>The registration text</strong> (Session 611): <em>&ldquo;Globular cluster internal dynamics should follow
              γ = 2 (member stars are resolved individually), despite the cluster acting as N<sub>corr</sub> = 1 from the
              galaxy&apos;s perspective. This tests whether γ resets at each Markov blanket boundary.&rdquo;</em> It registers a
              γ, not a knee.
            </p>
            <div style={{ overflowX: 'auto', margin: '0.5rem 0 0.75rem' }}>
              <table style={{ fontSize: '0.82rem', borderCollapse: 'collapse', width: '100%' }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--color-text-muted)' }}>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>Dynamics (42 clusters)</th>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>⟨obs − pred⟩ outer slope (± 0.027 stat, each row)</th>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>× Newtonian residual (unstable: the baseline is consistent with zero under Plummer, +0.021 ± 0.027; read the residuals, not this column)</th>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>Verdict</th>
                  </tr>
                </thead>
                <tbody style={{ color: 'var(--color-text-secondary)' }}>
                  <tr><td style={{ padding: '0.35rem' }}>Newtonian (Baumgardt &amp; Hilker fit these DM-free)</td><td style={{ padding: '0.35rem' }}>−0.057</td><td style={{ padding: '0.35rem' }}>1.0</td><td style={{ padding: '0.35rem', color: '#94a3b8' }}>systematics budget</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>MOND simple μ <strong>with</strong> external field effect</td><td style={{ padding: '0.35rem' }}>−0.093</td><td style={{ padding: '0.35rem' }}>1.7</td><td style={{ padding: '0.35rem', color: '#22c55e' }}>passes</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>MOND simple μ, EFE <strong>off</strong></td><td style={{ padding: '0.35rem' }}>−0.245</td><td style={{ padding: '0.35rem' }}>4.3</td><td style={{ padding: '0.35rem', color: '#f87171' }}>excluded</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>Density-keyed, <strong>γ = 0.489</strong> (galaxy sector&apos;s value), knee 0.161 M<sub>☉</sub>/pc³ (measured 2026-08-27), floored</td><td style={{ padding: '0.35rem' }}><strong>−0.211</strong></td><td style={{ padding: '0.35rem' }}>3.7</td><td style={{ padding: '0.35rem', color: '#f87171' }}><strong>excluded</strong></td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>Density-keyed, <strong>γ = 2 (as registered)</strong>, same knee, floored</td><td style={{ padding: '0.35rem' }}><strong>−0.111</strong></td><td style={{ padding: '0.35rem' }}>2.0</td><td style={{ padding: '0.35rem', color: '#fbbf24' }}><strong>marginal</strong> (MOND+EFE level)</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}><em>This framework&apos;s</em> density-keyed function, γ = 2, placed at Refracted Gravity&apos;s fitted knee 0.0083 M<sub>☉</sub>/pc³ (its elliptical-galaxy calibration, Cesare+2022; its disc calibrations, 7.4×10⁻⁴ and 4.3×10⁻³, sit lower still). This row is <strong>not RG</strong>: RG fitted that knee with its own permittivity shape and Q = 0.47.</td><td style={{ padding: '0.35rem' }}>−0.058</td><td style={{ padding: '0.35rem' }}>1.0</td><td style={{ padding: '0.35rem', color: '#22c55e' }}>passes</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}><strong>Refracted Gravity with its own permittivity</strong> (ε₀ = 0.089, Q = 0.47, ρ<sub>c</sub> = 0.0083; Cesare+2022 E0 mean), three readings of the published Eq. 4.1 (added 2026-10-14)</td><td style={{ padding: '0.35rem' }}>−0.070 (log/Q, the explorer&apos;s 09-07 form) · −0.083 (Q·ln) · −0.114 (Q·log₁₀)</td><td style={{ padding: '0.35rem' }}>1.2–2.0</td><td style={{ padding: '0.35rem', color: '#fbbf24' }}>ok, ok, marginal: never excluded; &ldquo;passes&rdquo; depends on the log base</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>Density-keyed, <em>unfloored</em> (the form in this site&apos;s <code style={{ fontSize: '0.75rem' }}>equations.ts</code>), γ = 0.489</td><td style={{ padding: '0.35rem' }}>−0.428</td><td style={{ padding: '0.35rem' }}>7.5</td><td style={{ padding: '0.35rem', color: '#f87171' }}>excluded (diverges as ρ → 0)</td></tr>
                </tbody>
              </table>
            </div>
            <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem', margin: '0 0 0.75rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
              <strong style={{ color: '#f59e0b' }}>What kind of result this table is.</strong>{' '}
              Every density-keyed row above uses the <strong>L2</strong> reading: g = g<sub>N</sub>/C, or the field equation
              without striction, for an isolated cluster, with density read pointwise or smoothed over ≲&nbsp;10&nbsp;pc. The
              verdicts were set after the data, with no σ. <strong>The decision rule</strong> (as coded in the 2026-09-07 script,
              stated here 2026-10-08 after a researcher visitor found no rule beside the table): the reference is MOND+EFE&apos;s
              residual, |−0.093|. A row <em>passes</em> if |residual| ≤ 0.093, is <em>marginal</em> if it is below 2 × 0.093 = 0.186, and is
              <em> excluded</em> otherwise. The ±0.027 is shared across rows (same clusters, same mass models), so differences between rows
              are better determined than ±0.027 each would suggest, but no covariance was computed. The Newtonian row is not zero
              (−0.057). That offset is the catalogue tidal radius, not a floor in the data: Baumgardt&apos;s r<sub>t</sub> is computed
              (Webb+2013 eq. 8, a Newtonian formula), and swapping in Harris&apos;s photometric King r<sub>t</sub> moves Newton to
              +0.015 ± 0.031 on the 28 non-core-collapsed clusters (explorer 2026-10-30). The rule is relative to MOND+EFE for that reason.
              The &ldquo;× Newtonian&rdquo; column is a display, not the rule.
              <br />&bull; <strong>The fork is a ranking, scored on data-facing statistics (corrected 2026-10-31).</strong>{' '}
              A researcher simulated-visitor persona pointed out that the pass bar is MOND+EFE&apos;s own residual, so MOND+EFE passes by
              construction. Scored instead with a per-law refit (tidal radius, anisotropy β and mass free, 0.25 dex prior on the
              photometric r<sub>t</sub>; 28 clusters; cluster bootstrap; explorer 2026-10-30, pre-registered at site{' '}
              <code style={{ fontSize: '0.75rem' }}>012ca7c</code>):
              the registered γ&nbsp;=&nbsp;2 row is <strong>indistinguishable from Newton</strong> (Δχ² +0.8 ± 2.8, 0.3σ; GC densities sit far
              above the knee, so C&nbsp;≈&nbsp;1), and slightly ahead of MOND+EFE (−7.9 ± 5.2, 1.5σ). <strong>Newton vs MOND+EFE has no stable
              sign:</strong> with catalogue inputs MOND+EFE is better (Δχ² −503 ± 186, 2.7σ); with photometric r<sub>t</sub> Newton is better
              (+914 ± 389, 2.3σ); refit, Newton is better by +8.7 ± 4.7 (1.8σ). The external-field-off rows (simple μ, and the compander at
              γ&nbsp;=&nbsp;0.9) are <strong>about 3σ worse than Newton in every arm</strong> (refit: +71 ± 23 and +54 ± 19), so the
              external-field-free corner that survived SPARC and the planets is <strong>disfavoured at ~3σ, conditional on the mass
              model, not closed</strong> (<Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link>).
              The statistic cannot see γ there, so the disfavouring is inherited from MOND without its external field. Script:{' '}
              <code style={{ fontSize: '0.75rem' }}>explorer/findings/scripts/gc_per_law_refit.py</code>.
              <details style={{ marginTop: '0.35rem' }}>
                <summary style={{ cursor: 'pointer' }}>Revision note: what this bullet said on 2026-10-30, and why it was wrong</summary>
                The 2026-10-30 version scored paired per-cluster differences of residuals between two laws. For two laws A and B the
                difference is (s<sub>obs</sub> − s<sub>A</sub>) − (s<sub>obs</sub> − s<sub>B</sub>) = s<sub>B</sub> − s<sub>A</sub>: the observed slope cancels
                exactly. Shuffling the observed slopes across clusters reproduces every difference and its bootstrap width to the last
                printed digit. So its numbers (Newton ahead of MOND+EFE at 8σ, of γ&nbsp;=&nbsp;2 at 4.4σ, the external-field-free corner
                10.6σ behind MOND+EFE, and the rows separated at 6.6σ or more) measured how far apart the models are, cluster by
                cluster, not which one the data prefer. Caught independently by the explorer (2026-10-30) and a researcher
                simulated-visitor persona (2026-10-31). The arithmetic in{' '}
                <code style={{ fontSize: '0.75rem' }}>maintainer/scripts/gc_row_differences_cluster_bootstrap.py</code> is right; the statistic was the error.
              </details>
              <br />&bull; <strong>Under the action (L3, striction included) the window does not survive in this form.</strong> In a
              cluster&apos;s knee shell the striction force is 1.7&ndash;13&times; gravity and the net force points outward for all five knees
              tested. Re-running the 42-cluster statistic under L3 changes 18 of the 27 verdicts on the γ&nbsp;=&nbsp;0.489 row. The
              excluded band moves to ρ<sub>c</sub> = 0.031&ndash;0.196&nbsp;M<sub>☉</sub>/pc³, and no knee passes. With Plummer tails, up to 39 of the
              42 clusters have outward net gravity, so the statistic stops describing a bound cluster. The external field does not
              cancel inside the cluster either: residuals are 19&ndash;390&times; the L2 refraction term, plus a quadratic, nonlinear
              EFE. An exploratory linearization gives striction a negative effective pressure in the knee shell, 2&ndash;38&times; σ²,
              so pointwise-density L3 may not admit a smooth cluster across the knee at all (explorer, 2026-09-16).
              <br />&bull; <strong>The registered row under the action (2026-10-08, pre-registered at site <code style={{ fontSize: '0.75rem' }}>5ca3fac</code>{' '}
              before the script).</strong> The 09-16 run covered only γ&nbsp;=&nbsp;0.489. Re-run at γ&nbsp;=&nbsp;2 with the same machinery (identity
              controls: L2 reproduces the published γ&nbsp;=&nbsp;2 row on all 27 grid points; L3 with C′ forced to 0 equals L2): at the
              measured knee 0.161&nbsp;M<sub>☉</sub>/pc³ the residual moves from −0.111 (<em>marginal</em>) to <strong>−0.203 (<em>excluded</em>,
              bar 0.186)</strong>, and 5 of the 42 clusters have outward net gravity somewhere on their profile. The margin over the bar is
              0.017, less than the ±0.027 statistical error, so this is excluded by the rule, not by a wide margin (on the retired residual
              statistic; for the refit see the next bullet). Under the
              pre-fixed decision rule the registered prediction <strong>survives under L2 only</strong>. One of the four registered predictions failed:
              L3 opens two &ldquo;ok&rdquo; knee bands at γ&nbsp;=&nbsp;2, ρ<sub>c</sub> ≤ 0.0125 and 4.8&ndash;7.7&nbsp;M<sub>☉</sub>/pc³. Neither is a knee any archive
              document names (post-hoc; the measured galaxy knee is 0.161).
              Script: <code style={{ fontSize: '0.75rem' }}>maintainer/scripts/gc_registered_gamma2_under_l3.py</code> (+ <code style={{ fontSize: '0.75rem' }}>_PREREG.md</code>, <code style={{ fontSize: '0.75rem' }}>_output.txt</code>).
              <br />&bull; <strong>The registered row under L3 on the data-facing refit (explorer 2026-12-04; registered at site <code style={{ fontSize: '0.75rem' }}>4767883</code>,
              addendum <code style={{ fontSize: '0.75rem' }}>0840bcf</code>).</strong> 28 clusters, r<sub>t</sub>, β and M free, 0.25-dex prior on the Harris tidal radius.
              The registered arm (hard-edged ModHubble, D = 0): L3 &minus; Newton &Delta;&chi;&sup2; = +42.9 &plusmn; 22.5, bootstrap 1.9σ, &ldquo;not
              excluded&rdquo; by the pre-fixed rule. That arm is not a valid L3 score: 24 of 28 model clusters end at a density above 0.3&nbsp;ρ<sub>c</sub>,
              so C steps through its knee at the edge, and under L3 that step carries a surface force a D = 0 grid never samples (every D &gt; 0 arm
              recovers it, z 3.1&ndash;3.3). With a King (1962) profile, which goes smoothly to zero at r<sub>t</sub> (added as a dated addendum before it ran,
              so <em>post hoc</em>): &Delta;&chi;&sup2; = +951 &plusmn; 267, bootstrap 3.6σ, 27 of 28 clusters worse, D = 0 and D = 0.3&nbsp;pc agreeing to 0.09;
              3.3&ndash;3.6σ for every D ≤ 10&nbsp;pc, 4.1σ on wider grids, 3.5σ with all outward forces clipped. L2 under the same King refit: &minus;7.2 &plusmn; 8.1.
              Not modelled: tides and the Galactic field inside L3&apos;s |∇Φ|² term. Scripts: <code style={{ fontSize: '0.75rem' }}>explorer/findings/scripts/gc_l3_on_refit_*.py</code>.
              This is the <em>isolated-cluster limit</em>, superseded by the next bullet.
              <br />&bull; <strong>The registered row under L3 with the Galactic field (explorer 2026-12-05; PREREG <code style={{ fontSize: '0.75rem' }}>4c8395c</code>).</strong>{' '}
              At the knee radius the Galactic field exceeds the cluster&apos;s own field in 28 of 28 clusters (median 8&times;, range 2.2&ndash;18&times;), and L3&apos;s
              striction term goes as C&prime;(ρ)|∇Φ|²/8πG, so the isolated runs left out a term ~60&times; the one they kept. For a uniform external field it
              integrates to a confining pressure K[C(ρ) &minus; C(ρ<sub>out</sub>) &minus; ρC&prime;(ρ) + ρ<sub>out</sub>C&prime;(ρ<sub>out</sub>)], K = g<sub>ext</sub>²/8πG
              (code matches to 0.1%). Registered Wilson profile: Σ&chi;² 435,974 against Newton&apos;s 358; King 269,437; every cluster worse by ≥ 220.
              The registered bootstrap criterion (z ≥ 3) failed by its letter at z = 2.96: NGC 104 carries a third of the sum, and the statistic fell
              from 4.1 to 3.2 as the effect grew. Adding the ambient baryon density rescues one bulge cluster (NGC 6440) and no other.
              L2 under the same run: +1.3 &plusmn; 19.4 (as good as Newton). Not modelled: the dipole cross-term (~0.25 of the monopole) and tides.
              Scripts: <code style={{ fontSize: '0.75rem' }}>explorer/findings/scripts/gc_l3e_*.py</code>.
              <br />&bull; <strong>So the fork is open only under L2, and L2 has costs of its own.</strong> L2 has no action, and it violates the
              third law for composite bodies. A compact body sits in its own high-C bubble, so under L2 a halo cluster feels about
              0.63&ndash;0.64 of the Galactic field a diffuse tracer feels at the window&apos;s edges. Halo-cluster and disc-giant
              kinematics agree on M(&lt;21&nbsp;kpc) to about 2.1σ against that (explorer 2026-09-15; estimator systematics unmodelled).
              Low-mass clusters also extend about 3× past L2&apos;s unbinding radius (post-hoc, soft data). Which dynamics the framework
              means, L2 or L3, is not stated anywhere in the archive. That choice decides this fork, and it gates on the project lead.
              <br />&bull; <strong>Not modelled in either reading:</strong> potential escapers. These are stars that are energetically
              unbound but still inside the tidal radius, and they are the standard Newtonian explanation for flattened outer
              dispersion profiles (Küpper et al. 2010; Claydon, Gieles &amp; Zocchi 2017). They mimic exactly the outer-slope signal
              this statistic reads.
              <br />&bull; <strong>Newton-conditioning through the catalogue mass (control executed 2026-09-19).</strong> The
              catalogue masses are Newtonian N-body fits to these same dispersion profiles, and the outer slope is
              mass-independent under Newton only, so the alternatives were graded on a Newton-tuned mass. Refitting one mass
              scale per cluster under each law (pre-registered, site <code>d9d7beb</code>; identity control passed) moves the
              density-law ratio 3.73&times; &rarr; 3.45&times; and leaves the ordering unchanged: the inner bins, where every law is
              Newtonian, pin the mass. The objection is refuted at this level. The same run shows the ratio statistic itself is
              fragile: under the Plummer model the Newtonian residual is +0.021&nbsp;&plusmn;&nbsp;0.027, consistent with zero, and
              ratios to it swing between 5&times; and 9&times; while the density-law residual stays at &minus;0.196 to &minus;0.199. Read the
              residuals (each &plusmn;0.027, statistical only), not the ratios. Details on{' '}
              <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>, artifact 5 (vi).
              <br />&bull; <strong>Not a prospective test.</strong> The registration (Session 611, 2026-02-17) fixed γ only. The knee
              (measured 2026-08-27), the floor, the dynamics (L2) and the smoothing length were all chosen afterwards, and those
              choices move the verdict from &ldquo;passes&rdquo; to &ldquo;excluded&rdquo;. That is why the scoreboard still reads 0 prospective tests.
              <br />So &ldquo;excluded&rdquo; in the table means excluded <em>under L2, pointwise, isolated, without escapers</em>. Finding:{' '}
              <code>explorer/findings/under-the-action-gc-knee-shells-are-striction-dominated-and-the-gc-window-is-an-l2-object.md</code>.
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>Three results that do not depend on γ.</strong> (1) <strong>Globular clusters discriminate density-keyed from
              acceleration-keyed gravity, and the discriminating variable is the external field effect:</strong> MOND with its
              EFE switched off scores like the density law. MOND survives these clusters <em>because of</em> the EFE, and a
              density-keyed law <em>read algebraically</em> (g = g<sub>N</sub>/C, exact for an isolated spherical cluster) has no
              external field to appeal to. <em>Scope added 2026-09-16 (simulated-visitor researcher persona):</em> under the field equation
              ∇·[C∇Φ] = 4πGρ, which is linear in Φ, the Milky Way&apos;s field superposes and is <strong>refracted</strong> by
              the cluster&apos;s own C profile, a linear external-field dependence rather than MOND&apos;s nonlinear EFE. That is the L2 statement. Under L3 the internal residuals are 1&ndash;30 g<sub>ext</sub>, plus a quadratic term. These
              rows do not contain it, so &ldquo;EFE = 0 exactly&rdquo; describes the algebraic reading only. (This answers, by measurement, the question a visitor
              researcher persona asked on 2026-09-07.) (2) <strong>The exclusion is a window on the knee, transferable to any
              theory of the form g = g<sub>N</sub>/C(ρ):</strong> ρ<sub>c</sub> ∈ 0.1–300 M<sub>☉</sub>/pc³ is excluded at γ = 0.489,
              narrowing to 0.5–100 at γ = 2 &mdash; and the two knees this framework has <em>calibrated</em> (the A·V² value at
              650, the measured 0.161) are inside or at the edge of it, while Refracted Gravity&apos;s
              published elliptical-galaxy knee (0.0083, Cesare et al. 2022; attribution corrected 2026-09-16, it had been cited as the disc value) and both of its disc knees (7.4×10⁻⁴, 4.3×10⁻³) lie below the excluded window, the first across its whole 1σ range &mdash; Refracted Gravity is <strong>not</strong> excluded, even with this framework&apos;s Ω<sub>m</sub> floor
              substituted in (wording disambiguated 2026-09-14). <em>Form is not what fails; the number is</em> &mdash; the knee sits 13–500× above RG&apos;s elliptical
              calibration (more above its disc ones) in the theory this sector rediscovered.{' '}
              <strong style={{ color: '#f59e0b' }}>Correction 2026-09-09:</strong> this sentence previously also listed
              &ldquo;the Oort-window 0.074–0.154&rdquo; among the excluded knees. That was a γ mismatch &mdash; 0.074–0.154 is the
              solar-neighbourhood window <em>at γ = 2</em>, set against the exclusion band <em>at γ = 0.489</em>. Computed at the
              same γ, the solar window and the cluster verdict <strong>overlap at every γ from 0.3 to 3</strong>: the clusters
              call the bottom of the solar window <em>ok</em> and its top <em>marginal</em>. The joint local window is
              ρ<sub>c</sub> ∈ 0.0039–0.0079 M<sub>☉</sub>/pc³ at γ = 0.489 and 0.0735–0.078 at γ = 2, sliding as
              e<sup>1/γ</sup> between them. <strong>The Sun and the clusters do not close this sector &mdash; there is a place
              for the knee at every γ.</strong> <em>Scope condition (added 2026-09-15):</em> that holds only if &ldquo;density&rdquo; means a <strong>smoothed</strong> density, and no
              archive document says over what length. Read pointwise, the Sun&apos;s own neighbourhood is the solar wind (&asymp;0.14
              M<sub>&#x2609;</sub>/pc³ at Earth, falling as 1/r²), which crosses every knee in this window between Earth and Saturn; the field
              equation then makes the Sun&apos;s mass inferred from Earth&apos;s orbit and from Saturn&apos;s disagree by order unity (all 240 points
              of a pre-registered grid, including Refracted Gravity&apos;s own form, fail a deliberately loose 10<sup>&minus;6</sup> test). Refracted
              Gravity&apos;s authors anticipated this: they say a density-keyed law &ldquo;unavoidably&rdquo; needs a smoothing length &ldquo;tens of
              astronomical units or larger&rdquo; and postponed it (Matsakos &amp; Diaferio 2016, §2.2.1). So this is a missing parameter
              (planets need &gt; ~30 AU), not a new refutation. <em>Replaced 2026-09-16 (explorer 2026-09-15):</em> the stellar
              bound is not ~1 pc. Under the same field equation a compact body sits in a high-C bubble made by its own mass and
              feels 3C<sub>out</sub>/(C<sub>in</sub> + 2C<sub>out</sub>) of the field a diffuse tracer feels (the dielectric-sphere
              factor). To fall like gas, stars need D ≳ 5–35 pc and globular clusters ≳ 100–900 pc. But this cluster window
              needs D ≲ 10 pc to say anything (smoothing over 30 pc turns every excluded knee marginal), and at that D halo
              clusters would orbit at ~0.63 of the field acceleration (0.34 at RG&apos;s elliptical parameters); Milky Way
              cluster and red-giant mass estimates agree to 1.00 (−0.17), a 2.1σ / 3.9σ tension, post-hoc. <strong>Under this
              field equation, the window can have its cluster leg or normal cluster orbits, not both.</strong> Adding the
              striction force a variational action implies cancels the bubble exactly, so the answer depends on which dynamics
              the framework commits to, and no archive document commits. The window is therefore tagged: γ-specific, D ≲ 10 pc,
              algebraic/field-equation reading. Open question: can the
              framework&apos;s MRH supply that length? Script: <code>maintainer/scripts/density_keyed_law_vs_interplanetary_medium.py</code>. (Withdrawn by the explorer 2026-09-08, having introduced it 2026-09-07. Second
              published instance of the program&apos;s characteristic error; it is why every density window on this page now
              carries its γ in the same cell.) (3)<strong>The one placement that escapes the shape test dies on
              the mass budget:</strong> reading ρ<sub>crit</sub> = A·V² with the host galaxy&apos;s 220 km/s puts the knee at
              ~1 pc, saturating the whole cluster at the floor &mdash; a pure G → G/Ω<sub>m</sub> rescaling, invisible to the
              slope but dividing every cluster&apos;s stellar M/L<sub>V</sub> by 3.175, which pushes 96% of 167 clusters below
              M/L<sub>V</sub> = 1.2, beneath any 12 Gyr metal-poor population.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>What the verdict column rests on.</strong>{' '}
              <strong>(i) The cutoffs were set at execution, not at registration.</strong> Session 611 registers a γ and no
              quantitative criterion. &ldquo;Passes&rdquo; = outer-slope mismatch no larger than MOND+EFE&apos;s;
              &ldquo;marginal&rdquo; = under twice it; &ldquo;excluded&rdquo; = more. That benchmark was chosen on 2026-09-07
              because these data admit MOND+EFE. So the table adjudicates a registered <em>γ</em> on a post-hoc{' '}
              <em>scale</em>, which is why the badge says fork, not survives. <strong>(ii) Mass and anisotropy were not refit
              per law.</strong> Every row uses the catalogue mass profile normalized to Baumgardt &amp; Hilker&apos;s Newtonian,
              dark-matter-free N-body masses, with isotropic Jeans. The slope statistic cancels the mass <em>normalization</em>,
              but not the <em>shape</em> of a profile fitted under Newton, so the Newtonian row is the fit baseline and a
              per-law refit could move every modified row, most likely toward better agreement. Anisotropy was varied only as
              a robustness check: radial anisotropy cannot close the density law&apos;s gap at any β &le; 0.8, and the
              tangential anisotropy measured in cluster outskirts makes every row worse. <strong>(iii) What survives
              this:</strong> the ordering (density-keyed at γ = 0.489 is about 2&times; worse than MOND+EFE under the same
              bias) and the shape argument. What does not: reading &ldquo;marginal&rdquo; as a pass. At γ = 2 the density law
              does no better than Newton or MOND+EFE, and its survival costs universality while buying nothing in fit.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>The fork.</strong> If γ is <em>universal</em> &mdash; the &ldquo;one equation&rdquo; reading, near where the SPARC
              fit (0.489 ± 0.11) and the DESI fit (0.487 +0.024/−0.021; mean-density reading only, since on the local-density fluid reading P(k) pins γ to ½ within about 5×10⁻⁶, i.e. |2γ − 1| ≲ 10⁻⁵) land. <em>Neither is a measurement of a universal constant:</em>
              γ = ½ is exactly where the galaxy sector becomes MOND&apos;s simple μ and the dark-energy sector becomes Λ, so both
              datasets are sending γ to the point where the framework has no content of its own 
              &mdash; the clusters exclude the density law at every placement the framework uses.
              If γ <em>resets per Markov blanket</em> (P611.2: N<sub>corr</sub> = 1 inside a resolved-member system, so γ = 2),
              the clusters are marginally consistent at MOND-with-EFE&apos;s level under L2 (under the action, L3, excluded at the measured knee once the Galactic field is included: every cluster worse than Newton, 2026-12-05; see <a href="#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>the fork card</a>) &mdash; and the coherence function is not
              one function. This is not an ad-hoc rescue: it was registered seven months before the test, on independent
              reasoning, and it makes a further prediction &mdash; <strong>γ = 2 for every resolved-member system</strong>{' '}
              and γ ≈ ½ for unresolved ones. That ladder is the first time the N<sub>corr</sub> machinery has done predictive
              rather than decorative work. It is <em>not</em> cheaply testable beyond the globular clusters: the explorer&apos;s
              pre-check found that every classical dwarf spheroidal except Leo I sits entirely below every knee the γ = 2
              branch admits (so γ never enters; the dwarfs test only the boost floor, which they already fail, needing
              boosts of 4.5&ndash;300 against 3.17), and open clusters sit in a disc whose own density caps their boost at
              1.0&ndash;1.27, inside binary-star noise. Stellar streams have not been checked. So the ladder is decidable only
              where it has been run (finding:{' '}
              <code>explorer/findings/gamma-ladder-precheck-dsphs-cannot-see-the-knee-open-clusters-are-ambient-capped.md</code>). It is also not a
              win if it passes: the boost ceiling still kills the floored law on SPARC independent of γ, so a passing ladder
              makes the framework two partial functions, not one function that works.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>What SPARC says at the knees the local data admit (executed 2026-09-08, corrected 2026-09-09).</strong>{' '}
              The framework&apos;s own field equation div(C∇Φ) = 4πGρ, solved on 153 SPARC discs (Q ≤ 2, i &gt; 30°) at every
              knee the solar and cluster constraints jointly allow, Υ<sub>disk</sub> profiled, same likelihood for every model.
              Reference: MOND simple μ reaches χ²/N = 21.2 and 0.105 dex rms in g; Newton 465 and 0.410.
            </p>
            <div style={{ overflowX: 'auto', margin: '0.25rem 0 0.75rem' }}>
              <table style={{ fontSize: '0.82rem', borderCollapse: 'collapse', width: '100%' }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--color-text-muted)' }}>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>Density-keyed C, floor f, knee ρ<sub>c</sub></th>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>χ²/N</th>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>rms g (dex)</th>
                    <th style={{ padding: '0.35rem', borderBottom: '1px solid rgba(255,255,255,0.15)' }}>discs needing more boost than the ceiling gives</th>
                  </tr>
                </thead>
                <tbody style={{ color: 'var(--color-text-secondary)' }}>
                  <tr><td style={{ padding: '0.35rem' }}>γ = 0.489, f = Ω<sub>m</sub>, ρ<sub>c</sub> = 0.0039 <em>(its own joint local window)</em></td><td style={{ padding: '0.35rem' }}>77.7</td><td style={{ padding: '0.35rem' }}>0.151</td><td style={{ padding: '0.35rem' }}>80 %</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>γ = 2, f = Ω<sub>m</sub>, ρ<sub>c</sub> = 0.074 <em>(its own joint local window)</em></td><td style={{ padding: '0.35rem' }}>90.6</td><td style={{ padding: '0.35rem' }}>0.146</td><td style={{ padding: '0.35rem' }}>80 %</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>γ = 2, f = Ω<sub>m</sub>, ρ<sub>c</sub> = 0.0039 <em>(best density-keyed model anywhere in the run; outside its own local window)</em></td><td style={{ padding: '0.35rem' }}><strong>68.9</strong></td><td style={{ padding: '0.35rem' }}>0.159</td><td style={{ padding: '0.35rem' }}>82 %</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>γ = 2, <strong>f = 0.089</strong> (Refracted Gravity&apos;s E0 floor), ρ<sub>c</sub> = 0.0039</td><td style={{ padding: '0.35rem' }}>452.8</td><td style={{ padding: '0.35rem' }}>0.197</td><td style={{ padding: '0.35rem', color: '#22c55e' }}>23 %</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>γ = 0.489, <strong>f = 0.089</strong>, ρ<sub>c</sub> = 0.0083</td><td style={{ padding: '0.35rem' }}>1207</td><td style={{ padding: '0.35rem' }}>0.252</td><td style={{ padding: '0.35rem', color: '#22c55e' }}>10 %</td></tr>
                </tbody>
              </table>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              <strong>Read the last two rows.</strong> Lowering the floor does exactly what the boost-ceiling diagnosis says it
              should &mdash; the fraction of discs that cannot be lifted at all falls from ~80 % to 10&ndash;23 % &mdash; and the
              fit gets <strong>3&ndash;17× worse</strong>. The amplitude problem and the shape problem are the same problem
              pointing opposite ways: keep the Ω<sub>m</sub> ceiling and four discs in five cannot be lifted; raise it and the
              boost arrives in the inner disc where SPARC says nothing should happen. <strong>SPARC&apos;s objection is to
              where the transition sits, not to how big it is</strong> &mdash; and a switch keyed to local density puts the
              transition inside the baryonic disc by construction. That is the honest close of this sector: not &ldquo;the floor
              is the wrong number&rdquo; but <em>ρ is the wrong argument</em>. What would reopen it is a differently-argued C
              (surface density, an MRH-smoothed density, an acceleration), not another scan of ρ<sub>c</sub>.
            </p>
            <div style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', margin: '0.75rem 0', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
              <strong style={{ color: 'var(--color-accent-blue)' }}>Correction to the sentence directly above (explorer
              2026-09-09): those are not three candidates. They are one candidate and one alternative.</strong>{' '}
              In a constant-scale-height disc, &rho;<sub>mid</sub>(R)&nbsp;=&nbsp;&Sigma;(R)/2h <em>identically</em> &mdash;
              measured spread across 153 SPARC discs is <strong>1.0000</strong>, exceeding 5% in only the 19 bulged
              discs. An MRH-smoothed &rho; at &lambda;&nbsp;=&nbsp;1&nbsp;kpc is &Sigma;/2&lambda; to <strong>0.4%</strong>.
              So &Sigma;-keying, MRH-keying and &rho;-keying differ only by a per-galaxy shift of the knee by 2h &mdash;
              and h spans a factor 18.9 across the sample, which is a <em>calibration</em> difference, not a different
              physics. <strong>The real dichotomy is baryon-local scalar vs acceleration</strong>, and listing three
              repairs where there is one repair overstates how much room the sector has left.
              <br /><br />
              <strong>And the ranking of those arguments is a property of the coherence floor, not of the arguments.</strong>{' '}
              Best &chi;&sup2;/N per argument (MOND simple &micro; = 21.25, &Upsilon;-profiled). At the &Omega;<sub>m</sub>{' '}
              floor: g<sub>N</sub> 55.42, &rho;&#772;(&lt;r) 58.97, &rho; 68.49, &rho;<sub>MRH</sub> 73.95, &Sigma; 78.25
              &mdash; the whole axis spans <strong>1.41&times;</strong>, i.e. at the framework&apos;s own floor the choice
              of argument barely matters. Free the floor to f = 0.089 and the axis spans <strong>5.5&times;</strong>:
              g<sub>N</sub> 31.27, &rho;<sub>MRH</sub> 103.96, &Sigma; 148.42, &rho; 169.85, &rho;&#772;(&lt;r) 173.37.
              &rho;&#772;(&lt;r) goes from second-best to worst; <strong>only g<sub>N</sub>&apos;s position is stable</strong>.
              <em> Only acceleration works, and only once the floor is freed</em> &mdash; which is another way of saying
              the sector&apos;s remaining room leads back to MOND.
              <br /><br />
              <em>One caveat carried honestly:</em> the 19 bulged discs are the only place &Sigma;-keying and
              &rho;-keying are genuinely different physics, and nobody has looked there yet. And no row computed at a
              coherence floor below ~0.01 anywhere in this archive is currently interpretable &mdash; the field-equation
              solver reproduces algebraic MOND to 1.4% at a working floor but does not converge in the unfloored limit
              (suspect: the outer Dirichlet condition). Numbers above are all at working floors.
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Two corrections carried here, both to the 2026-09-08 finding, both found by re-reading its script
              output.</strong> (a) That finding reported the SPARC fit as improving <em>monotonically</em> as the knee falls. True
              at γ = 0.489; false at γ = 2 with the Ω<sub>m</sub> floor, which has an interior optimum at ρ<sub>c</sub> ≈
              0.004&ndash;0.008 and rises on both sides. (b) It concluded &ldquo;the floor is the only parameter SPARC is
              objecting to.&rdquo; Its own freed-floor rows say otherwise (above). Both errors trace to the same cause: the
              finding&apos;s results table shipped with two unsubstituted template placeholders where the γ = 2 and freed-floor
              rows belonged, so the conclusions were written from a narrative rather than from the run. Also worth recording
              on the fork: at the Ω<sub>m</sub> floor, <strong>γ = 2 is the better SPARC branch at every knee ≥ 0.0039</strong>{' '}
              and holds the run&apos;s global optimum. It is still 3.2× MOND. That is a fork datum, not a rescue.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Why this is not counted as a seventh refutation (recommendation; gates on the operator):</strong> a
              registered prediction survives the test it was registered for. What is refuted is the conjunction
              {'{universal γ = 0.489} ∧ {any framework knee}'}, which the ledger never registered as one row.{' '}
              <strong>Near-miss recorded:</strong> the analysis was first run at γ = 0.489 &mdash; before the registration text
              was read &mdash; and would have published a confident refutation of a prediction nobody made. Third instance in
              six weeks of &ldquo;which parameter does the criterion name?&rdquo;{' '}
              <strong>Robustness:</strong> ordering invariant across King vs Plummer mass models, three radial windows,
              radial-velocity-only bins; jackknife moves no mean by more than 0.042; radial anisotropy rescues Newton at
              β ≈ 0.75 and MOND+EFE at 0.81 but the density law at no β ≤ 0.8, and real tidally-limited clusters go{' '}
              <em>tangentially</em> anisotropic, which makes it worse. Significance was quoted as the ratio to the
              Newtonian residual (3.7–4.4×); that ratio is not a statistic when the baseline is consistent with zero (under Plummer the
              Newtonian residual is +0.021 ± 0.027 and the ratio swings 5–9×, 2026-09-19), so read the density-law residual as
              −0.211 ± 0.027 against Newton&apos;s −0.057 ± 0.027, a 4σ-scale gap on the statistical error alone, not as sigmas &mdash; mass segregation, mass model and anisotropy are
              unmodelled and all push the same way. Not tested here: the S691 placement at 10⁻²³ kg/m³ (below any cluster
              density &mdash; out of scope, not exonerated); the sectors that never define ρ<sub>crit</sub> at all.
              Finding: <code style={{ fontSize: '0.78rem' }}>explorer/findings/globular-cluster-knee-test-executed-universal-gamma-excluded-registered-gamma2-survives.md</code>{' '}
              + eight scripts; execution note back-annotated to Session 611 in the research archive.
            </p>
          </div>

          <div className="card" id="test04a" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>TEST-04a: DESI RSD fσ₈ — Post-hoc Retrodiction, Disfavored on σ₈ but Underpowered on the Registered Statistic (Corrected 2026-07-14)</h3>
              <ValidationBadge status={TEST04A_BADGE} label={TEST04A_BADGE_LABEL} />
            </div>
            <PlainTerms>
              the framework predicted the universe&apos;s large-scale structure should be about 10%
              &ldquo;smoother&rdquo; (less clumpy) than standard cosmology expects. On the number it registered in advance
              (how fast structure grows, at one distance) the DESI galaxy survey is not precise enough to decide: the data sit
              less than one standard deviation past the line, and the test asked for three. On a different measure of
              clumpiness (σ₈) the prediction misses by 2.4 standard deviations, but that is not the registered number. The
              prediction was also written down after earlier hints pointed that way, and its mechanism was withdrawn in August 2026.
              So it is not counted either way.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>{TEST04A_SIGMA_SENTENCE} (Badge until 2026-11-20: &ldquo;Failed &mdash; Disfavored 2.4σ on σ₈&rdquo;, while Tier 1 and the Test Roadmap said not Failed; a technical-writer simulated-visitor persona.)</p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <strong>The load-bearing constraint is amplitude, not direction.</strong> Session 107 (Dec 2025)
              predicted σ₈&nbsp;≈&nbsp;0.76 (calibrated to the then-live S₈ lensing tension). DESI DR1 full-shape
              (arXiv:2411.12021) combined σ₈&nbsp;=&nbsp;0.841&nbsp;±&nbsp;0.034 (Table 10) — a <strong>2.4σ</strong> tension.
              That tension is robust regardless of which single bin is inspected.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <strong>The single-bin &ldquo;enhancement&rdquo; reading is a qualified, not load-bearing, finding.</strong>{' '}
              LRG1 (z_eff=0.51) fσ₈/(fσ₈)<sub>fid</sub>&nbsp;=&nbsp;1.09 (+0.12/&minus;0.14) — above the ΛCDM fiducial
              in that one bin. But the DESI DR1 full-shape RSD <em>ensemble</em> growth index
              γ<sub>growth</sub>&nbsp;≈&nbsp;0.58&nbsp;±&nbsp;0.11, <strong>above</strong> GR&apos;s 0.545 — which leans mildly
              toward <em>suppression</em>, the framework&apos;s own predicted direction. Reading LRG1 alone as
              &ldquo;sign-wrong regardless of which bin&rdquo; over-reads a single ~0.6σ bin against an ensemble that
              trends the other way.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              <strong>Correction (2026-07-14): the registered kill criterion and the delivered verdict use
              different statistics, and the substitution is not innocent.</strong> The kill criterion below
              is registered on fσ₈(z=0.51) &gt; 0.46 for a &gt;3σ ruling-out. Computed directly from this
              page&apos;s own numbers — LRG1 fσ₈&nbsp;=&nbsp;(fσ₈)<sub>fid</sub>&nbsp;×&nbsp;(1.09 +0.12/&minus;0.14)
              &nbsp;=&nbsp;0.4733&nbsp;×&nbsp;1.09&nbsp;=&nbsp;0.516 (+0.057/&minus;0.066) — the 0.46
              threshold is exceeded by only <strong>~0.9σ</strong>, well short of the &gt;3σ the criterion
              demands for a ruling-out (the weaker &gt;2σ &ldquo;disfavors&rdquo; clause at 0.45 is not met either: the
              prediction sits ~1.5σ from the data).{' '}
              <em>Corrected 2026-10-10:</em> until 2026-10-10 this read 0.474 × 1.16 ± 0.062 = 0.550 ± 0.062 and ~1.5σ; the 1.16 ± 0.13 was Table 9&apos;s QSO row (z = 1.49), not LRG1, on nine pages since 2026-05-26. A researcher persona asked for the table value to be quoted directly; it was, and the number moved
              the other way from the seventh refutation the persona thought it might become.
              The 2.4σ figure that formerly carried a &ldquo;Kill Criterion Triggered&rdquo; label on this
              page (last instance removed from the Verdict section 2026-07-17) is instead a
              comparison on <strong>σ₈</strong>, a different parameter inferred from a full-shape EFTofLSS fit
              whose perturbation kernels <em>assume GR growth</em> — using a GR-conditioned amplitude to
              falsify a modified-growth model risks circularity, a point this page&apos;s own EFTofLSS citation
              below already half-concedes (1–2σ theory systematic). DESI&apos;s own purpose-built
              modified-gravity analysis — Ishak et al., &ldquo;Modified Gravity Constraints from the Full-Shape
              Modeling of Clustering Measurements from DESI 2024,&rdquo; arXiv:2411.12026 (JCAP 09 (2025) 053),
              previously uncited on this site — constrains exactly the parameter a growth-suppression mechanism
              lives on: μ₀&nbsp;=&nbsp;0.11&nbsp;(+0.45/−0.54) from DESI FS+BAO+BBN+n<sub>s</sub> alone,
              tightening to μ₀&nbsp;=&nbsp;0.05&nbsp;±&nbsp;0.22 with CMB+DES-SN. A ~12% fσ₈ suppression maps to
              a substantially negative μ₀, which sits inside DESI-alone&apos;s 1σ band (the exact mapping needs
              the assumed time-dependence worked out — not yet run on this site; seeded as an explorer topic).
              <strong>Honest reading: the test as registered lacks the statistical power to discriminate this
              framework from GR</strong> — a more useful negative result than a manufactured kill, but
              materially weaker than &ldquo;Kill Criterion Triggered&rdquo; implied. The framework&apos;s
              cosmology sector is not rescued by this correction: the growth suppression was never <em>derived</em>
              &mdash; it was calibrated. The σ₈ discrepancy on its own predicted value
              (0.76 vs. 0.841) remains a real, if GR-conditioned, 2.4σ miss. (Found and verified: 2026-07-14
              simulated-visitor Pass 3 and Pass 4, cross-checked against this page&apos;s own cited numbers before
              editing.)
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Two aspects of the honest verdict:</strong> (1) <em>Post-hoc origin — doubly so</em> — Session 107 was committed
              2025-12-10 after DESI DR1 was published April 2024; σ₈ calibrated to the lensing S₈ tension (KiDS/DES era), then propagated to DESI.
              No prospective prediction registered. Additional layer: the S₈ tension itself is receding —
              DES Y3 6×2pt and KiDS-Legacy (2024–2025) reanalyses have pulled S₈ back toward Planck,
              so the calibration anchor was a transient observational state, not a stable target.
              This makes TEST-04a post-hoc against a moving baseline. (2) <em>Disfavored 2.4σ on amplitude</em>
              — the σ₈≈0.76 prediction sits 2.4σ below the DESI DR1 combined fit; this is the durable
              disfavor (a GR-conditioned statistic, not the registered kill — see the 2026-07-14 correction above).
              A 2026-05-25 &ldquo;correction&rdquo;
              that claimed kill not triggered was itself an error: 0.4497&nbsp;±&nbsp;0.0548 belongs to arXiv:2512.03230
              (DESI Peculiar Velocity Survey, z&asymp;0.07) misattributed to the z=0.51 full-shape slot.
              The &ldquo;mechanism-class transferable contribution&rdquo; is NOT restored — it was an overstatement.
              <strong>Context (2026-05-23):</strong> EFTofLSS analyses (Cabass, Simonović, Zaldarriaga et al. 2024-2025)
              explain DESI DR1 fσ₈ within ΛCDM at 1-2σ via one-loop counterterms.
              <strong>Calibration note (2026-06-24):</strong> the kill fires on LRG1 alone at ~2.15σ if read as a
              single-bin sign test — standard practice treats that as sub-threshold. The amplitude tension (2.4σ,
              ensemble σ₈) is what previously carried the &ldquo;Kill Criterion Triggered&rdquo; label
              (label retired 2026-07-14; see correction above), not the single-bin direction.
              <strong>Currency (2026-07-02, sharpened 2026-09-10):</strong> DESI DR2 full-shape growth (fσ₈)
              constraints are not yet published (expected ~Spring 2027); this verdict is frozen at DR1. The
              re-open policy below is unaffected — no DR2 growth datum exists yet to trigger it.
              <strong> DR2 power (2026-09-21):</strong> as adopted, the DR2 kill (branch B) fires with under 1%
              probability if &Lambda;CDM is true, so the near-certain DR2 outcome is &ldquo;underpowered&rdquo; again;
              re-registering before the data gates on the project lead (arithmetic on{' '}
              <Link href="/tier-1-existing#TEST-04a" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 — TEST-04a</Link>).
              <strong> Do not confuse three DESI products:</strong> DR2 <em>BAO</em> (arXiv:2503.14738) published
              March 2025 and this program has already fitted it (the 2026-08-12 dark-energy likelihood: DR2 BAO +
              Planck priors + Dovekie SN) — but BAO constrains <em>expansion</em>, not growth, so it cannot
              adjudicate an fσ₈ criterion; DR2 <em>full-shape</em> is the registered statistic and is unpublished;
              and there is <strong>no DESI DR3</strong> (DR3 appears here only as the ~2027–2028 venue proposed for
              TEST-26). A 2026-09-10 researcher-persona reader concluded from this site that the registration was
              two releases overdue. It is not — the trigger has not fired — but the conflation was the site&apos;s
              fault, and on a site whose method is pre-registration that is the costlier error.
            </p>
            <div style={{ background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginTop: '0.75rem', fontSize: '0.85rem' }}>
              <strong style={{ color: 'var(--color-accent-blue)' }}>What this rules out beyond Synchronism:</strong>{' '}
              DESI DR1 full-shape (arXiv:2411.12021) finds LRG1 fσ₈/(fσ₈)<sub>fid</sub>&nbsp;=&nbsp;1.09 (+0.12/&minus;0.14) — ~0.6σ <em>above</em> ΛCDM, opposite the predicted suppression but consistent with it at ~1.5σ. At ~1.5σ in one bin this is a direction, not an exclusion.
              This constrains <strong>Synchronism-form uniform, scale-independent late-time growth suppression</strong>: any framework that predicts a uniform coherence-damping of structure growth across all scales sits in the same disfavored direction.
              <em>Scope note:</em> this does <strong>not</strong> exclude massive neutrinos, warm dark matter, or f(R) gravity &mdash; those mechanisms are k-dependent and scale-localized, fundamentally distinct from a uniform coherence suppression; DESI+CMB joint analyses treat them as fully live. The constraint applies specifically to the uniform scale-independent class, not to suppression mechanisms in general.
            </div>
          </div>

          <div className="card" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Quantum Arc — Zero Confirmed Predictions (Session #581 Audit)</h3>
              <ValidationBadge status="reparametrization" label="0 Confirmed, 1 Refuted — 2026-02-08" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Session #581 (2026-02-08) conducted an 8-test quantum audit. Overall verdict:
              <strong> zero confirmed predictions, 4 reparametrizations, 1 refutation, 1 post-hoc fit,
              1 not-preferred.</strong>
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <span style={{ display: 'block', background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', margin: '0 0 0.75rem 0' }}>
                <strong style={{ color: '#f87171' }}>Say it in velocities, not &chi;&sup2; (explorer 2026-09-09) &mdash; and note it is radius-graded.</strong>{' '}
                The ceiling refutation is easier to check and harder to wave away in the units the data are measured in:
                <strong> a ceiling of B<sub>max</sub> = 3.17 leaves a +14.1% median velocity deficit at the last
                measured point of a SPARC disc, against a 5.2% median measurement error there.</strong> The cost is not
                uniform across the disc &mdash; 1.62&times; in &chi;&sup2; overall, 1.53&times; on the inner half,
                <strong> 3.08&times; on the last two points</strong>. The failure is an outer-disc failure, which is
                exactly where a bounded boost must fail. This <em>strengthens</em> the badge; it does not soften it.
                <br /><br />
                <em>Provenance worth stating, because it is the reason to trust the number:</em> a 51-disc validity
                control initially said the ceiling costs only ~5% in &chi;&sup2; &mdash; which would have made this
                refutation invisible to the statistic the model is fitted with. That draft was retracted <em>inside</em>{' '}
                the session when the full 153-disc decomposition reversed it to 1.62&times;. A control run on a
                subsample is a control on the subsample.
              </span>
              <strong>Key refutation — boost ceiling B<sub>max</sub> = 3.17:</strong> The framework predicts a
              maximum gravitational boost ratio B = g<sub>obs</sub>/g<sub>bar</sub> of
              B<sub>max</sub> &#x2248; 3.17 (from SPARC — Spitzer Photometry &amp; Accurate Rotation Curves — calibration).
              The deepest SPARC bin shows &#x27E8;B&#x27E9; = 10.82, with 579 individual SPARC
              <strong> data points</strong> exceeding B<sub>max</sub> (106/153 discs) (corrected 2026-08-07: this page previously
              read &ldquo;579 galaxies,&rdquo; but SPARC contains 175 galaxies &mdash; the 579 counts
              rotation-curve points, as{' '}
              <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>key claims</Link> states
              correctly). This is the strongest direct refutation in the
              framework&apos;s own internal audit. It was not previously visible on this page.
              <strong> Its corollaries were executed 2026-07-14/15 and both fail:</strong> a bounded boost has no
              deep-MOND regime, forcing the wrong BTFR slope (TEST-09 — kill fired at B<sub>max</sub> = 1/&Omega;<sub>m</sub>, 3.3σ; convention-dependent, and convention-free B<sub>max</sub> &#8818; 5.3 is excluded), and caps the apparent
              DM fraction at 1&nbsp;&minus;&nbsp;&Omega;_m = 68.5% under one convention — the &ldquo;69% of SPARC
              exceeds it&rdquo; headline doesn&apos;t survive the alternative baryon-budget convention (see Verdict,
              above); the class exclusion via SPARC&apos;s max observed fraction (TEST-10) does.
              Everything gravitational on this page that differs from MOND is downstream of this one bound.
              <em> (Notation note 2026-06-12: the source audit called this quantity &ldquo;&#x03B3;&rdquo;,
              colliding with the transition-sharpness parameter &#x03B3; = 2/&#x221A;N<sub>corr</sub> used
              everywhere else on this page — including the separate &ldquo;&#x03B3; = 2 refuted at
              &#x0394;BIC = +184&rdquo; result (points as independent, Υ frozen; +46 with Υ free per law; &asymp;&nbsp;+11 with the galaxy as the unit). They are different quantities; we use B here to keep
              them apart.)</em>
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              The two &ldquo;literature-consistent&rdquo; quantum results (&#x0393; = &#x03BA;&sup2;(1&minus;c), with &#x03BA; a coupling rate the archive writes as &#x03B3;,
              and Bell-freezing c(d)) are both reparametrizations: the decoherence formula is the
              textbook correlated-dephasing variance (Palma&ndash;Suominen&ndash;Ekert 1996);
              the Bell-freezing functional form was imported from waveguide QED (Session #235 admission).
              Audit finding propagated to site 2026-05-16.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Bell/CHSH Substrate Test (Bet B1) — Refuted, Both No-Signaling Arms</h3>
              <ValidationBadge status="failed" label="Executed 2026-06-21 / 2026-07-06 — S ≤ 2 Without Signaling" />
            </div>
            <PlainTerms>
              Bell tests give quantum mechanics a distinctive score: real experiments reach about 2.83,
              while any classical, local mechanism can score at most 2. Simulations built from this
              framework&apos;s own machinery score 1.85–2.00 — classical territory — and only beat 2 when
              allowed to cheat with faster-than-light signaling. So the framework doesn&apos;t sidestep the
              famous quantum weirdness; it fails the same test classical physics fails.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The framework&apos;s single-observer substrate was tested directly against Bell: CHSH
              simulations with freely chosen settings, measured only through observer-pattern
              phase-lock. <strong>Local construction: S = 1.98. Nonlocal-grid construction:
              S &equiv; 2.00 at every coupling strength (gauge-equivalent to relabeling the
              measurement angles &mdash; a local model in disguise). Global-clock construction:
              S up to 2.67, but only by introducing signaling.</strong> None of the three reaches the
              Tsirelson bound (2&radic;2 &asymp; 2.83) without signaling. <strong>Scope:</strong> that is a statement about three constructions, not about the substrate class. Toner &amp;
              Bacon (PRL 91, 187904, 2003) reproduce the singlet correlations exactly with local hidden variables plus one{' '}
              <em>hidden</em> bit of communication per trial and no observable signaling, and no such construction was built
              here. Stated accurately: purely local substrates are excluded by Bell&apos;s theorem (these runs illustrate it,
              they do not add to it); the two nonlocal constructions that were built failed; hidden-communication substrates
              are untested. It stays in the ledger as a construction check, not as an executed refutation of the class.{' '}<strong>The registered bet (research ledger B1, verbatim):</strong> &ldquo;a substrate measured only via an observer-pattern&apos;s phase-lock to a target (free CHSH setting choice) reproduces quantum correlations without superluminal signaling&rdquo;; &ldquo;refuted if observer-relative statistics obey CHSH S &le; 2 OR if violation only appears with signaling / superdeterminism.&rdquo; <strong>Run sizes:</strong> 400,000 trials per setting pair (local, nonlocal-grid and density-substrate scripts), 200,000 (global clock); the statistical error on S is about &plusmn;0.005 (binomial error on each correlator; the scripts do not report it, this is our estimate). The nonlocal-grid sweep reads 2.000&ndash;2.004 over ten couplings, i.e. 2 within error: a deterministic local strategy at the standard angles reaches exactly 2, which is what an angle relabelling leaves you with. The global-clock 2.67 is <em>not a Bell test</em>: once a model signals, any S up to 4 is available, so that arm shows only that this construction signals (setting-dependence of the far marginal 0.43). (Added 2026-10-13, from a simulated-visitor researcher persona who asked for the bet and the error bars.)
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Substrate-independence (run 2026-07-06):</strong> the same cap holds on the
              framework&apos;s own saturation-gated Intent-density substrate (S = 1.85 &le; 2, no
              signaling) &mdash; the S &le; 2 bound is Bell&apos;s structure theorem for any
              real-valued local-realist model, not an artifact of the borrowed phase substrate.
              The Born-rule cos&sup2; projection law reaches 2&radic;2 exactly, but only by importing
              Hilbert-space structure wholesale. This is the framework&apos;s cleanest self-executed
              negative result; full construction detail on{' '}
              <a href="/two-reframes">Two Reframes</a>. The substrate&apos;s Bell behavior is not
              an untested protocol: it was tested, by execution, and capped at the classical bound.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>BTFR Slope (TEST-09) — FAILED, Kill Fired at B<sub>max</sub> = 1/&Omega;<sub>m</sub>; Convention-Dependent (Executed 2026-07-14, Ceiling Sweep 2026-09-18)</h3>
              <ValidationBadge status="failed" label="Kill fired at B_max = 1/Ω_m (n = 3.35, |Δn| = 0.41 > 0.3); convention-dependent — does not fire at (Ω_m−Ω_b)/Ω_b (0.297) or Ω_m/Ω_b (0.26); convention-free: B_max ≲ 5.3 excluded; count pending the project lead" />
            </div>
            <PlainTerms>
              the heavier a galaxy, the faster its outer edge spins — and the exact mathematical relationship
              between mass and speed (the &ldquo;slope&rdquo;) is measured precisely. MOND&apos;s prediction matches it.
              This framework&apos;s gravity boost has a built-in maximum, and a maxed-out boost behaves like ordinary
              Newtonian gravity — which forces the wrong slope. Run on 123 real galaxies, the framework misses by
              more than its own pre-registered failure threshold at the cap this site uses; at two other candidate caps
              it lands on or just inside the threshold. What holds at every cap: caps below about 5.3 are ruled out.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Executed 2026-07-14 on real SPARC (same V_flat estimator applied to observation, MOND, and Synchronism):
              observed n&nbsp;=&nbsp;3.75&nbsp;&plusmn;&nbsp;0.10 (reproduces Lelli 2019&apos;s 3.85&nbsp;&plusmn;&nbsp;0.09);
              MOND n&nbsp;=&nbsp;3.81&nbsp;&plusmn;&nbsp;0.04 (passes, 0.6σ); Synchronism n&nbsp;=&nbsp;3.35&nbsp;&plusmn;&nbsp;0.07
              (<strong>fails, 3.3σ; registered kill criterion &gt; 0.3 fires at 0.41</strong>, at B<sub>max</sub> = 1/&Omega;<sub>m</sub>). At that
              ceiling no choice of &phi; or a&#8320; rescues it — reaching 3.75 requires &Omega;_m&nbsp;&rarr;&nbsp;0.001 and &phi;&nbsp;&rarr;&nbsp;2, where the law degenerates
              algebraically into MOND.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', background: 'rgba(245,158,11,0.08)', borderLeft: '3px solid #f59e0b', borderRadius: '4px', padding: '0.5rem 0.75rem', fontSize: '0.9rem' }}>
              <strong>Convention-dependent, like TEST-10 (ceiling sweep executed 2026-09-18).</strong> The ceiling
              B<sub>max</sub> = 1/&Omega;<sub>m</sub> is asserted, not derived. Re-running TEST-09&apos;s own pipeline with only
              the ceiling changed: B<sub>max</sub> = 1/&Omega;<sub>m</sub> = 3.175 gives n = 3.35, |&Delta;n| = 0.41, fires;
              (&Omega;<sub>m</sub>&minus;&Omega;<sub>b</sub>)/&Omega;<sub>b</sub> = 5.389 gives n = 3.456, |&Delta;n| = 0.297, does not fire
              (the registered threshold is a strict &gt; 0.3); &Omega;<sub>m</sub>/&Omega;<sub>b</sub> = 6.389 gives n = 3.49,
              |&Delta;n| = 0.26, does not fire. Under the pre-fixed rule (the kill stands iff it fires under every candidate),
              the kill does not survive its own sweep. <strong>Convention-free result: a bounded-boost law with
              B<sub>max</sub> &#8818; 5.3 is excluded by the SPARC BTFR slope</strong> &mdash; the slope analogue of TEST-10&apos;s
              bound (B<sub>max</sub> &#8818; 7.5 at 3&sigma; from one disc, about 5.7 after correcting for 153 discs; the &ldquo;&#8818; 14&rdquo; printed here until 2026-11-18 was one disc&apos;s maximum, not a bound). The Failed badge stands; whether TEST-09 stays in
              the count of 6 is pending the project lead. <strong>The three ceilings are not equally consistent with the framework&apos;s own premises:</strong> 1/&Omega;<sub>m</sub> is the floor the framework writes itself (the cosmic
              C<sub>0</sub> = &Omega;<sub>m</sub> calibration, with cold dark matter inside that &Omega;<sub>m</sub>), so the kill under it
              is the kill of the framework as written; &Omega;<sub>m</sub>/&Omega;<sub>b</sub> is what a galaxy sector that <em>replaced</em>{' '}
              dark matter would need, and the dark-energy sector cannot run without dark matter (2026-09-22). So the branch on which
              TEST-09 does not fire belongs to a variant whose cosmology fails, and the fork has a loser on each side. This ranks the
              conventions; it does not settle the counting rule.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Why the old &ldquo;MOND-shared / cannot discriminate&rdquo; badge was wrong in structure:</strong>{' '}
              the framework&apos;s boost is bounded (B&nbsp;&le;&nbsp;1/&Omega;_m&nbsp;=&nbsp;3.17 — the ceiling in the
              boost-ceiling entry above), so it has <em>no deep-MOND regime</em>: its deep limit is Newtonian-times-constant,
              slope n&nbsp;&rarr;&nbsp;2, not MOND&apos;s n&nbsp;&rarr;&nbsp;4 (which requires the divergent
              &radic;(a&#8320;/g) boost). The previously listed &ldquo;n&nbsp;&rarr;&nbsp;4 deep-MOND&rdquo; limb was asserted
              (S193, synthetic 9-galaxy ladder), never derivable from the bounded formula; archive S58 had recorded the
              discrepancy honestly and was overwritten. The BTFR is exactly an asymptotic-boost observable — this failure is
              a corollary of the boost ceiling, as is TEST-10&apos;s (dwarf DM fractions — the class exclusion via
              SPARC&apos;s max observed fraction, not the convention-dependent 69%/68.5% headline; see Verdict
              above; executed 2026-07-15). Full trace on{' '}
              <Link href="/tier-1-existing#TEST-09" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 — TEST-09</Link>.
            </p>
          </div>
        </div>
      </section>

      {/* Structural Tensions (Stress Tests) */}
      <section className="section">
        <div id="is-gamma-universal" className="card" style={{ scrollMarginTop: '5rem', marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-violet)', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
          <h2 style={{ fontSize: '1.1rem', marginTop: 0 }}>Is γ one universal number?</h2>
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>No, and the framework never said it was.</strong> Its own formula, γ = 2/√N<sub>corr</sub>, makes γ depend on
            how many parts of a system move together, so it changes from system to system by construction (galaxies are given
            N<sub>corr</sub> = 1, hence the registered γ = 2). What the site&apos;s numbers actually use is one curve shape,
            tanh(γ ln(1+x)), applied to three different inputs, each fitted separately:
          </p>
          <ul style={{ margin: '0 0 0.5rem', paddingLeft: '1.2rem' }}>
            <li><strong>Cosmology</strong>: x = mean matter density / ρ<sub>crit</sub> (C<sub>ρ</sub>). DESI DR2 fits γ = 0.487 (−0.021/+0.024)
              on the mean-density reading; read at local density as a fluid, matter clustering pins γ = ½ to about 5×10⁻⁶.</li>
            <li><strong>Galaxies, the fit that works</strong>: x = observed acceleration / a₀′ (C<sub>g</sub>). SPARC fits γ = 0.489 ± 0.11
              (statistical; the stellar mass-to-light choice moves it from 0.27 to 0.96). At γ = ½ this is MOND&apos;s simple μ exactly.</li>
            <li><strong>Galaxies, the framework&apos;s own variable</strong>: x = local density (C<sub>ρ</sub> again). SPARC drives γ to 0.046
              and rejects the law (ΔBIC +2843, algebraic reading g = g<sub>bar</sub>/C).</li>
          </ul>
          <p style={{ margin: '0 0 0.5rem' }}>
            <strong>Why this matters (a simulated-visitor researcher persona asked, 2026-10-15):</strong> if one γ ran every sector,
            cosmology (γ = ½ to 5×10⁻⁶) and the Cassini Solar-System bound (which, for the acceleration-keyed curve with a<sub>0</sub> taken from SPARC, passes at no γ up to 3; an earlier fixed-a<sub>0</sub> scan had it passing at
            γ ≳ 1.5) would kill the framework without touching SPARC. That kill does not go through, for a reason that is itself
            informative: the cosmology pin is on the density-keyed curve and the Cassini bound is on the acceleration-keyed one. They
            are different functions that share a symbol. Put density into both sectors and the galaxy law is already refuted by
            SPARC and by lunar laser ranging, so the joint test adds nothing. Put each sector&apos;s fitted variable in, and
            &ldquo;shared γ&rdquo; compares two different parameters.
          </p>
          <p style={{ margin: 0 }}>
            <strong>So what does &ldquo;one equation&rdquo; amount to?</strong> One functional form, not one parameter set. Counted
            honestly, each sector in use carries at least two fitted numbers (γ and a scale: ρ<sub>crit</sub> or a₀′), and the
            acceleration-keyed galaxy tests add a floor (Ω<sub>m</sub>) and a choice of how C enters gravity (dividing, or in
            quadrature). The landing question &ldquo;What if one equation described it all?&rdquo; should be read with that count in
            mind. <strong>What the form itself forbids</strong> (explorer 2026-11-13, pre-registered, 6/6 held): beyond what MOND forbids, three shapes; one is refuted
            (a boost above 1/floor) and galaxy data cannot resolve the other two, so the form&apos;s own content is the floor and the one locked knee on file,
            a&#x2080; = cH&#x2080;/2&pi; (<Link href="/coherence-function#what-the-template-forbids" style={{ color: 'var(--color-accent-blue)' }}>What the template forbids</Link>).{' '}
            <em>Open question:</em> is there any observable where the density keying, not the acceleration keying, is the claim
            and is not already excluded? The site has not found one (see{' '}
            <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>, &ldquo;three C&apos;s&rdquo;).
          </p>
        </div>

        <h2 id="structural-tensions">Structural Tensions (March 2026 Stress Tests)</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Eight adversarial stress-test sessions probed the CFD reframing for genuine novel predictions.
          Results: one candidate prediction, four forced choices, and several structural failures.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card" style={{ borderLeft: '3px solid rgba(167,139,250,0.6)', background: 'rgba(167,139,250,0.04)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ color: 'var(--color-accent-violet)' }}>Structural No-go: Local Density vs Non-local Acceleration (Milgrom 2005 instance)</h3>
              <ValidationBadge status="failed" label="Wrong Variable (2026-06-01)" />
            </div>
            <PlainTerms>
              the framework computes its gravity boost from how dense matter is <em>right at each point</em>.
              But real galaxy data organize by the total pull of <em>everything enclosed within your orbit</em> —
              a fundamentally different quantity. No single density threshold can bridge the two across
              systems (it misses clusters by factors of thousands), which is why the galaxy fits can&apos;t
              extend anywhere else.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              C(&#x03C1;) is a function of <em>local density</em> &#x03C1;. The RAR/MOND relation it mimics
              in galaxies is a function of g<sub>bar</sub> — the <em>enclosed-mass acceleration</em>, a
              non-local, geometry-dependent quantity. A pointwise intensive variable cannot reproduce an
              acceleration-space relation across systems with different mass geometries except by
              per-system calibration.
            </p>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The failure surfaces exactly where the two variables decouple:{' '}
              <strong>clusters require &#x03C1;<sub>crit,cluster</sub> 10<sup>4</sup>–10<sup>6</sup>&times;
              smaller than the galaxy value</strong> — destroying universality. Four natural ansätze tested
              on Coma: A1/A4 overshoot by 10<sup>4</sup>; A2 collapses to Newtonian; A3 is structurally
              impossible (C &#x2208; [0,1) bounds velocity at ≤2, observed dispersion requires ~4.6).
            </p>
            <div style={{ background: 'rgba(167,139,250,0.08)', border: '1px solid rgba(167,139,250,0.25)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginTop: '0.75rem', fontSize: '0.85rem' }}>
              <strong style={{ color: 'var(--color-accent-violet)' }}>Transferable finding
              &mdash; scope demoted 2026-07-27:</strong>{' '}
              This no-go applies to modified-gravity ansätze that key on <em>local volumetric density
              &#x03C1;(r)</em> and modulate the force <em>algebraically</em> (a C(&#x03C1;) multiplier on g),
              which is the class C(&#x03C1;) belongs to. <strong>It does not apply to all local-&#x03C1;
              schemes</strong>: the earlier wording said &ldquo;any,&rdquo; and a walk of the screening
              literature found a published counterexample — Burrage, Copeland &amp; Millington, PRD 95,
              064050 (2017) reproduce the RAR on 153 SPARC galaxies with a symmetron keyed on &#x03C1;(r)
              and universal Lagrangian parameters, because their extra force is the <em>gradient</em> of a
              function of &#x03C1; rather than a multiplier on it. Detail and the corrected citable form on{' '}
              <a href="/for-researchers">For Researchers</a>.
              It also does <strong>not</strong> apply to frameworks using non-local state variables — Verlinde (enclosed
              baryonic mass M<sub>B</sub>(&lt;r)), MOG/STVG (enclosed mass scalar), or MOND surface-density
              formulations (column-integrated &Sigma;) all escape it. The discriminating axis is the{' '}
              <em>locality</em> of the state variable, not whether the framework is &ldquo;density-based.&rdquo;{' '}
              The root obstruction is Milgrom&apos;s non-locality theorem (astro-ph/0510117): a MOND-type
              modification must be strongly non-local in space/trajectory to produce the acceleration-keyed
              RAR (Lelli et al. 2017). C(&#x03C1;) is the quantified <em>local-density instance</em> of
              that obstruction, not a new theorem.
              Note: MOND also has one acceleration scale (a<sub>0</sub>) and fails at clusters by a
              residual factor of ~2 — so scale-count alone is not the discriminator; the variable (local
              &#x03C1; vs non-local g<sub>bar</sub>) is.
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginTop: '0.75rem' }}>
              <strong>The no-go on the velocity axis (2026-07-02):</strong> the same obstruction as a
              sign statement — for the density knee to track MOND&apos;s acceleration threshold, the BTFR
              forces &rho;<sub>crit</sub> &prop; a&#x2080;&sup2;/(GV&sup2;) &prop; <strong>V<sup>&minus;2</sup></strong>{' '}
              (profile-independent); the framework asserts &rho;<sub>crit</sub> = A&middot;V<sup>+2</sup>.
              As first stated (restated below), the exponent is inverted, the magnitude 240&times;&ndash;300,000&times; too high, and with the
              framework&apos;s own values the entire luminous disk sits at C &#x2272; 0.28 — the knee is never
              crossed inside a galaxy. No recalibration of A repairs a sign. Full derivation on{' '}
              <a href="/parameter-derivations">Parameter Derivations</a>.<strong> Restated 2026-08-28 (propagated here 2026-09-24):</strong> measured on SPARC (N = 129), the Jeans knee
              carries no velocity exponent at all, &#x03C1;<sub>crit</sub> &prop; V<sup>&minus;0.16 &plusmn; 0.19</sup> (median 0.161
              M&#x2299;/pc&sup3;). The framework&apos;s V<sup>+2</sup> is excluded at ~11&sigma; (one point per galaxy, N&nbsp;=&nbsp;129, galaxy bootstrap). A V<sup>&minus;2</sup> law <em>for this Jeans-construction knee</em> is excluded at ~10&sigma; by the same exponent, so the construction cannot be the a&#x2080; knee. That is not a test of MOND: MOND&apos;s transition density (the mean enclosed density where g<sub>bar</sub> = a&#x2080;) is a different quantity, and it scales as V<sup>&minus;2</sup> by construction on any sample that obeys the BTFR. The refutation stands as a <em>wrong exponent</em>, not a sign inversion. The 240&times;&ndash;300,000&times;
              magnitude is withdrawn: it used &#x03C1;<sub>crit</sub> = 0.029&middot;V&sup2;, but A = 0.028 was derived (Session 53)
              for &#x03C1;<sub>crit</sub> = A&middot;V<sup>0.5</sup>. Whether a disc crosses the knee is therefore reopened and
              estimator-dependent.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Dark Matter Viscosity Sign Error</h3>
              <ValidationBadge status="failed" label="Wrong Direction" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              CFD mapping: C = 1/&mu;<sub>eff</sub>. Dark matter (low C) should mean high viscosity = more sticky.
              But the Bullet Cluster shows dark matter passes through itself &mdash; LESS sticky than baryons.
              The viscosity interpretation predicts the wrong direction. The deeper structural failure (local &#x03C1; vs
              non-local g<sub>bar</sub> variable mismatch) is described in the box above.
            </p>
          </div>

          <div className="card" style={{ borderLeft: '3px solid var(--color-failed)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Lorentz Invariance: Preferred-Frame + Dim-4 Naturalness Gap (Added 2026-07-02)</h3>
              <ValidationBadge status="audited-negative" label="Naturalness Gap: the audit (15–27 OOM) is closed; whether a custodial escape exists is open" />
            </div>
            <PlainTerms>
              the framework needs a universal &ldquo;absolute clock,&rdquo; which physics-wise means a preferred
              frame of reference. Coupling that to known particle physics generically produces effects that
              experiments have already excluded at 15–27 orders of magnitude below the expected size. Other
              theories have known escape mechanisms; this framework implements none of them. Not a data
              refutation — a severe &ldquo;why don&apos;t we see it?&rdquo; problem.
            </PlainTerms>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The framework&apos;s defining commitment — a discrete substrate with absolute time — generates a
              preferred rest frame. Two computed consequences: (1) no discrete 3D lattice has continuous
              rotational symmetry SO(3); &ldquo;no preferred scan-axis&rdquo; does not imply &ldquo;full Lorentz invariance,&rdquo;
              and grid geometry is unspecified. (2) The sharper result (2026-06-26 computation): the dim-4
              SME Lorentz-violating coefficient c<sub>μν</sub> is <strong>not</strong> Planck-suppressed here —
              tree-level c<sub>μν</sub>&nbsp;=&nbsp;0 by single-substrate universality, but the one-loop radiative
              correction is UV-dominated and Planck-cutoff-independent: c<sub>μν</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>−3</sup>.
              Existing cavity and nucleon-comagnetometer bounds reach 10<sup>−18</sup>–10<sup>−30</sup> — a
              <strong> 15–27 order-of-magnitude fine-tuning gap</strong> (a CPSU 2004 naturalness problem, not a
              data-driven refutation). Two standard perturbative escapes exist in the literature (SUSY —
              Groot Nibbelink &amp; Pospelov 2005; anisotropic scale-hierarchy — Pospelov &amp; Shang 2012, demonstrated
              for Hořava-class absolute-time gravity) but neither is exhibited in this framework; single-substrate
              universality is itself the obstacle to adopting the scale-hierarchy route. Status: open custodial-mechanism
              gap, not a closed refutation — this is the framework&apos;s most severe naturalness constraint and its
              only non-MOND, non-Zurek falsification channel.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              A separate, structurally protected LIV channel (time-of-flight dispersion, dim≥5) is <em>not</em>{' '}
              affected by this gap — even-k lattice symmetry forbids the linear term, and the surviving quadratic
              term sits ~10<sup>7</sup> below current LHAASO reach and is non-unique to this framework (shared with
              LQG/causal-set models). Full three-lock argument and both LIV faces:{' '}
              <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers &rarr;</Link>.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>R(I) Correction Unobservable</h3>
              <ValidationBadge status="failed" label="~10⁻⁸⁰ at Neutron Stars" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The only genuine novel prediction path (R(I) viscosity correction to quantum pressure)
              gives corrections of ~10<sup>&minus;80</sup> at the densest accessible physics. Lives at
              Planck-scale densities. Not accessible to any foreseeable experiment.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Entity Criterion: &Gamma; &lt; m — Reclassified (2026-05-20)</h3>
              <ValidationBadge status="reparametrization" label="Ontological Reframe — Not a Novel Prediction" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Previously labeled the sole surviving novel prediction. The condition Γ&nbsp;&lt;&nbsp;m is
              the standard narrow-resonance / narrow-width condition from QFT — required for a Breit-Wigner pole
              to be well-defined. Synchronism&apos;s contribution is an ontological interpretation
              (&ldquo;coherence cycle completion&rdquo;), not the condition itself. QFT already classifies
              broad resonances as poor quasiparticles and narrow ones as well-defined particles.
              Novel-survivor count after audit: <strong>0 of 9</strong> (audit by LLM agents, not an outside domain expert; instrument uncalibrated, positive control and post-cutoff arm not run; 3,308 total sessions — see the{' '}
              <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW methodology</Link> for the full chain).
            </p>
          </div>
        </div>
      </section>

      {/* Untested */}
      <section className="section">
        <h2 id="whats-untested">What&apos;s Untested</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Consciousness Threshold (C &#x2248; 0.50)</h3>
              <ValidationBadge status="untested" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              34 predictions, <strong>contingent on a C-axis calibration protocol that does not yet exist</strong>.
              The EEG (electroencephalography) experiment sketch ($150K, 12 months) cannot run as stated:
              per <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</Link>,
              no procedure maps any measurement (EEG phase coherence, fMRI, &#x03A6;) onto the C-axis — the
              claim is currently <em>unrunnable</em>, which is the stronger verdict. Calling these
              &ldquo;falsifiable&rdquo; without the calibration step would contradict that verdict.
              Consistent with that: the one internal test ever cited against the 0.50 value
              (gnosis-research Session 63) measured SNARC salience &mdash; a different variable with no
              mapping to C &mdash; so no threshold value has actually been tested.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>Quantum Predictions</h3>
              <ValidationBadge status="untested" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              6 testable protocols for MRH-based (Markov Relevancy Horizon) measurement theory. Requires dedicated experiments.
            </p>
          </div>

          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>BAO (Baryon Acoustic Oscillation) Modulation — Withdrawn</h3>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', border: '1px dashed var(--color-dark-border)', borderRadius: '0.25rem', padding: '0.1rem 0.45rem' }}>Withdrawn 2026-05-04 (TEST-04), an operational state, not a badge</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              Formerly listed here as &ldquo;testable with existing survey data.&rdquo; That was stale:
              TEST-04 (BAO peak-shift modulation) was <strong>withdrawn 2026-05-04</strong> by internal
              contradiction — the framework&apos;s own Session 107 forecasts BAO matching &#x039B;CDM at
              0.0% in all five DESI redshift bins (the sound horizon is set at z~1100 when C &#x2248; 1
              everywhere), so no modulation is predicted. The growth sector moved to RSD f&#x03C3;&#x2088;
              (TEST-04a, adjudicated above). See{' '}
              <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>test catalog</Link>.
            </p>
          </div>

          <div className="card" id="h0-tension" style={{ borderLeft: '3px solid #ef4444' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3>H₀ Tension — Not Addressed</h3>
              <ValidationBadge status="speculative" label="No mechanism; a non-discriminating H₀ (77.6 ± 15.5) only" />
            </div>
            <p style={{ color: 'var(--color-text-secondary)' }}>
              The Hubble tension — a ~5σ discrepancy between early-universe (CMB) and late-universe
              (distance-ladder) measurements of H₀ — is the dominant open problem in cosmology (2018–2026).
              Synchronism&apos;s a₀ = cH₀/(2π) ties a₀ to H₀ (see the correction below), but the framework offers no
              resolution of the tension. If C(ρ) couples to expansion-rate physics via
              ρ_crit ↔ Λ, there should be a prediction about how coherence modifies recombination
              (early-time fix) or late-time acceleration (late-time fix). Neither has been worked out.
              A framework claiming cosmological scope that does not address H₀ tension is leaving
              the most-cited empirical opening in cosmology off the table.
            </p>
            <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(239,68,68,0.25)' }}>
              <strong>Correction (2026-07-27): &ldquo;makes no statement on H₀&rdquo; is too strong, and
              this page was the one over-claiming its own silence.</strong> The framework carries
              a₀ = cH₀/(2π) as Claim 3&apos;s key equation. That relation is invertible: with the
              measured a₀ = 1.2 × 10⁻¹⁰ m/s² it returns
              H₀ = 2πa₀/c ≈ <strong>77.6 ± 15.5 km/s/Mpc</strong> once a₀&apos;s ±0.24 systematic is carried
              (0.7σ from Planck&apos;s 67.4, 0.3σ from SH0ES&apos; 73.0 &mdash; consistent with both). So there{' '}
              <em>is</em> an H₀ consequence; it is currently <em>non-discriminating</em> rather than failing, and it
              was being booked as no statement at all. What remains true is the substantive point above:
              no <em>mechanism</em> for the tension has been worked out, neither an early-time nor a
              late-time fix. The correct label is a non-discriminating soft constraint, not silence — and it is one
              more reading on which a₀ ≈ cH₀/2π looks like numerology rather than a derivation. Flagged
              by the graduate-physics simulated-visitor pass; the same inversion had been noted internally
              2026-07-26 without reaching this page, which is the propagation break rather than the
              physics.
            </p>
          </div>
        </div>
      </section>

      {/* 47 Contributions */}
      <section className="section content-width">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
          <h2 id="research-outputs" style={{ marginBottom: 0 }}>Research Outputs (Not Discoveries)</h2>
          <ValidationBadge status="reparametrization" label="Top-3 Swept 2026-07-03 — 0/3 Novel" />
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Session #615 (final accounting) inventoried all outputs across ~3,308 sessions:
          47 research contributions at a 1.4% session yield.
          <strong> Novel-surviving yield after audit: 0.</strong>{' '}
          The auditors were LLM agents (the archive&apos;s AI research sessions and this site&apos;s AI tracks), not an outside
          domain expert. Every output they examined resolved as a reparametrization of known physics,
          an internal consistency finding, or a null result. The 47 outputs are genuine —
          well-posed questions, characterized failures, methodology results — but none constitutes a
          confirmed novel prediction.
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem' }}>
          <li>14 chemistry contributions (0.52% rate across 2,671 sessions)</li>
          <li>18 SPARC cosmology contributions (8.5% rate across 211 sessions)</li>
          <li>5 ALFALFA-SDSS contributions (71.4% rate across 7 focused sessions)</li>
          <li>5 CDM discrimination contributions (71.4% rate across 7 sessions)</li>
          <li>4 robust statistics contributions</li>
          <li>1 fractal bridge negative result (clean closure, 36/36 tests)</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Top results: 6-variable MOND offset model (LOO R&sup2;=0.938),
          TFR residual as complete M/L predictor (51.4% improvement on 14,437 galaxies — an
          analysis subset of the 14,585-galaxy ALFALFA-SDSS cross-match),
          &#963;<sub>int</sub>&nbsp;=&nbsp;0.086&nbsp;&plusmn;&nbsp;0.003&nbsp;dex (described then as BTFR intrinsic scatter; it is not a BTFR scatter: it is independent of V (shuffling V across galaxies gives 0.0870 vs 0.0864; explorer 2026-10-23), the residual of an in-sample photometric mass model, 2026-10-24).
          <strong> Status (updated 2026-07-04): these three were swept against prior art and the archive on 2026-07-03 — 0/3 survive.</strong>{' '}
          The offset model and the TFR-residual predictor are <em>the same fact</em> (the offset model is
          dominated by log-luminosity at t&nbsp;=&nbsp;&minus;36, i.e. it <em>is</em> the Tully-Fisher residual),
          and both reduce to published work: Kannappan et al. 2002 (TF residuals carry M/L information),
          Li et al. 2018 (RAR offsets are the error budget of a constant-M/L assumption), and
          Stiskalek &amp; Desmond 2023 (exhaustive regression null over galaxy features). The
          &#963;<sub>int</sub>&nbsp;=&nbsp;0.086 figure (not a BTFR scatter; independent of V) is addressed above &mdash; it inverted the source
          session&apos;s own retracted verdict. Demotion base rate across the whole program: 9 of 9 audited
          claims (the 6 earlier demoted claims, of which only 2 are confirmed to have carried a &ldquo;Validated&rdquo; badge, plus these 3) failed to survive. Given that
          record, the honest prior on any not-yet-swept contribution is <strong>near-certain demotion</strong>,
          not residual upside — and the research archive&apos;s own later sessions (#631–#691) have in fact
          already demoted the remainder in-archive (cosmology: zero novel items; C(&#x03C1;)&nbsp;&rarr;&nbsp;MOND
          + Curie-paramagnet identities verified by computer algebra; chemistry claims reduce to the Debye
          model; the &ldquo;47&rdquo; count itself is a flagged ~57% overcount against a canonical list of ~30).
          The site&apos;s citation-walk of those in-archive demotions is ongoing. Full list in the{' '}
          <Link href="/publication-roadmap" style={{ color: 'var(--color-accent-blue)' }}>publication roadmap</Link>.
        </p>

        <div style={{ background: 'rgba(239, 68, 68, 0.06)', border: '1px solid rgba(239, 68, 68, 0.25)', borderRadius: '0.5rem', padding: '0.75rem 1rem', margin: '1rem 0', fontSize: '0.9rem' }}>
          <strong style={{ color: '#ef4444' }}>Methodology caveat:</strong>{' '}
          <span style={{ color: 'var(--color-text-secondary)' }}>
            The 1.4% rate is an <em>internal-consistency-survival rate</em>, not a discovery rate.
            A2ACW adversarial agents share the same training distribution &mdash; they catch inconsistencies
            the corpus already knows, but cannot find errors systematic across the whole corpus, and cannot
            generate novelty that isn&apos;t already in the training distribution.
            The 47 contributions are exploration outputs and well-posed research questions, not confirmed results.
            Zero confirmed predictions means zero: no contribution in this list has been validated by
            independent experiment.
            See <Link href="/research-philosophy#validation-badge-taxonomy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link> for the badge taxonomy (&ldquo;Validated&rdquo; was retired on 2026-05-28; nothing is currently characterized as established).
          </span>
        </div>

        <h3>What the Program Demonstrates</h3>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem' }}>
          <li><strong>Wrong theories motivate right questions</strong> &mdash; 0 predictions confirmed, yet 47 internal-consistency survivors (results that held up inside the framework; none is a confirmed discovery)</li>
          <li><strong>Self-correction accelerates with experience</strong> &mdash; error recognition delay: 373 sessions (early) &rarr; 1 session (late)</li>
          <li><strong>Discovery rate increases with focus</strong> &mdash; chemistry 0.52% &rarr; ALFALFA/CDM 71.4%</li>
          <li><strong>Honest negative results are valuable</strong> &mdash; OQ007 fractal bridge: 36/36 tests, clean definitive closure</li>
          <li><strong>In-distribution self-critique has a ceiling</strong> &mdash; A2ACW filters errors the corpus already knows; 1.4% session yield / 0 novel survivors is the result. Out-of-distribution novelty requires out-of-distribution input (new data, different training set).</li>
        </ul>
      </section>

      {/* Landscape positioning — added 2026-05-24 per P4 researcher request */}
      <section className="section content-width">
        <h2 id="landscape">Where This Sits in the Modified-Gravity Landscape</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Several frameworks occupy the same phenomenological territory as Synchronism in the low-acceleration galaxy regime. Several of them (MOND, Verlinde, this framework) note the coincidence a₀ ~ cH₀; MOG and Refracted Gravity are not built on it.
          <em> Rival lineup last refreshed: 2026-09-19 (previous: 2026-07-23) — this table is date-stamped the same way refutations are, because a &ldquo;0 discriminating tests&rdquo; verdict is only as current as the rivals it is scored against.</em>
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.88rem' }}>
          {[
            { name: 'Refracted Gravity (Matsakos & Diaferio 2016)', desc: 'The nearest neighbour, listed first for that reason. Its field equation ∇·[ε(ρ)∇Φ] = 4πGρ, with a density-keyed permittivity, IS the L2 equation this site\'s galaxy tests use — published a decade before this sector rediscovered it. Calibrated on DiskMass discs (Cesare et al. 2020) and on ellipticals (Cesare et al. 2022); its published covariant completion (Sanna, Matsakos & Diaferio 2023) was checked here on 2026-10-22 and, on that check, is not a usable dynamics: its scalar equation is exactly linear (ω = −1 Brans–Dicke with a 2.2 Gpc range, so nothing screens it), giving PPN γ = 0 against Cassini (~4×10⁴σ), Nordtvedt η = 1 against lunar ranging (~2×10³σ), and |Ġ/G| ≥ 0.99 H₀ from its own cosmology (≥ 900σ). Provenance (added 2026-11-10): this is a site computation by the explorer track, not a published PPN analysis, and it contradicts the authors, who present the theory as viable in the Solar System; the weak-field reduction is in the finding (explorer/findings/covariant-refracted-gravity-is-omega-minus-one-brans-dicke-fails-cassini-llr-and-never-reproduces-rg.md in the site repository) and has not been checked by anyone outside this project. Its weak field varies the scalar by ≤ 10⁻⁴ across a galaxy, so it does not reproduce RG\'s permittivity either (explorer 2026-10-22). Until that date this row said the completion was "exactly what this framework lacks"; adopting RG\'s dynamics would import that record. RG\'s elliptical-calibrated knee (0.0083 M☉/pc³) passes the globular-cluster slope test that this framework\'s knees fail. It shares the smoothing-length problem: Matsakos & Diaferio themselves say a density-keyed ε needs a smoothing scale D and postpone it. (Row added 2026-09-19; the table had omitted the one theory the site elsewhere says it rediscovered.)' },
            { name: 'MOND (Milgrom 1983)', desc: 'Began as an empirical μ-function; has had governing equations since AQUAL (Bekenstein & Milgrom 1984, a Lagrangian modified-Poisson theory) and QUMOND (Milgrom 2010). Synchronism\'s compander collapses onto MOND\'s simple μ at free-γ (SPARC RAR, ΔBIC=+7 vs ΔBIC=+184 for γ=2). (Corrected 2026-09-19: this row said "No dynamics, no governing equation" — false for forty years, and contradicted by the correction paragraph directly beneath this table, which cites AQUAL and QUMOND.)' },
            { name: 'Verlinde Emergent Gravity (2016)', desc: 'Derives MOND-like rotation curves from entropy gradients in the Hubble volume. First lensing test: Brouwer et al. (2017), KiDS+GAMA — consistent. Superseded by Brouwer et al. (2021, KiDS-1000 lensing RAR, A&A 650, A113), which extends the RAR to much lower accelerations and finds a dependence on galaxy type that neither EG nor MOND predicts as formulated. Does C(ρ) reduce to Verlinde in the low-acceleration limit? No, by construction: EG keys on enclosed baryonic mass, a non-local variable, and the locality no-go (earlier on this page) rules out a local-density law reproducing it. The open comparison is only between curves: for a point mass EG gives g = g_B + √(a_M g_B) with a_M = cH₀/6 (form from recall, not re-read), a different interpolating function from the compander at γ = ½ (MOND\'s simple μ); they agree only in the deep limit.' },
            { name: 'Superfluid dark matter (Berezhiani & Khoury 2015)', desc: 'The other major program that reproduces MOND phenomenology: dark matter that condenses into a superfluid inside galaxies, whose phonons mediate a MOND-like force, while behaving as ordinary CDM on cluster and cosmological scales. A hybrid, not a modified-gravity theory — and so an existence proof that "MOND in galaxies, ΛCDM in cosmology" (which is where this framework\'s fitted γ = ½ lands in both sectors) can come from one physical mechanism. No comparison with the compander exists. (Added 2026-09-19.)' },
            { name: 'TeVeS (Bekenstein 2004)', desc: 'Lorentz-covariant scalar-vector-tensor extension of MOND. Has galaxy-rotation and lensing predictions. Failed: requires dark matter for the Bullet Cluster; GW170817 rules out the original TeVeS class as a dark-matter emulator (gravitational waves and light arrived together; e.g. Boran et al. 2018). No longer the benchmark relativistic completion — see AeST below.' },
            { name: 'AeST (Skordis & Złośnik 2021)', desc: 'Aether-scalar-tensor theory — the current benchmark relativistic MOND completion. Reproduces galaxy phenomenology, passes CMB power-spectrum tests where TeVeS failed, and GW speed equals c. Keyed on |∇Φ| — i.e. NON-local in density — which is exactly the escape class the locality no-go on this page identifies: the surviving relativistic MOND theory avoids the local-density trap that kills C(ρ). Caveat: post-2021 stability concerns are under active discussion; cite as "AeST-class," not AeST-final. (Added 2026-07-23 — a simulated-visitor researcher persona (an AI pass, not a human expert) correctly flagged that this table was frozen at TeVeS-2006 while the verdict "0 discriminating tests vs MOND+ΛCDM" was being scored against it.)' },
            { name: 'MOG / STVG (Moffat 2006)', desc: 'Running gravitational coupling with massive vector field. Makes post-Newtonian predictions beyond rotation curves. No direct comparison with Synchronism compander exists.' },
          ].map(f => (
            <div key={f.name} className="card" style={{ padding: '0.6rem 0.9rem' }}>
              <strong style={{ color: 'var(--color-accent-blue)' }}>{f.name}</strong>
              <span style={{ color: 'var(--color-text-secondary)', marginLeft: '0.5rem' }}>{f.desc}</span>
            </div>
          ))}
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          <strong>Current status:</strong> Synchronism&apos;s compander is <em>curve</em>-equivalent to MOND in the galaxy regime (free-γ = 0.49 ≡ MOND at SPARC precision) — not <em>theory</em>-equivalent (see caveat below). C(ρ) cannot be a sub-case of Verlinde&apos;s entropic gravity: EG&apos;s state variable is enclosed mass, which the locality no-go separates from any local-density law. Only the curve comparison is open (see the Verlinde row above). See <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link> for the SPARC result.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          <strong>CORRECTED 2026-08-09: this paragraph asserted &ldquo;there is no field equation anywhere in
          this framework&apos;s galaxy sector.&rdquo; That was false</strong> — Appendix D of the archive stated
          one on 2025-12-01, seven months before the assertion was written (see the correction at the top of
          this page for L1/L2/L3 and the a-priori elimination of L1). Two further facts make the old wording
          untenable rather than merely imprecise. <strong>(1)</strong> The completion was never hard: substituting
          C for μ in AQUAL (Bekenstein &amp; Milgrom 1984) or QUMOND (Milgrom 2010) is mechanical, and AQUAL and
          QUMOND agree to &lt;0.1 dex on realistic disks — for rotation curves the choice of completion is nearly
          a formality. <strong>(2)</strong> The site had already crossed the bridge it said did not exist:
          TEST-25 computes a solar-system quadrupole moment <em>in QUMOND</em>, which is not possible without
          dynamics. What survives, and is the honest claim: the framework&apos;s field equation is
          <em> postulated, not derived</em>; the archive&apos;s own version (L1) is eliminated a priori; and
          writing the surviving one down <strong>changes none of the refutations</strong>, because all of them
          are driven by the shape of C and the B&nbsp;≤&nbsp;3.17 ceiling. That is a narrower claim than
          &ldquo;no dynamics exist&rdquo; and a stronger one — it says the missing Lagrangian was never what was
          wrong. The plotter&apos;s quadrature form
          v(r)&nbsp;=&nbsp;&radic;(v<sub>b</sub>&sup2;&nbsp;+&nbsp;[V<sub>flat</sub>&middot;C(&#x03C1;(r))]&sup2;)
          remains a plotting stand-in with no field equation behind it, and is labelled as such there.
          (Original note 2026-07-14, simulated-visitor Pass 3 + Pass 4; corrected 2026-08-09 after explorer 2026-08-08
          found Appendix D and simulated-visitor Pass 3 + Pass 4 independently flagged the AQUAL/TEST-25 contradiction.)
        </p>
      </section>

      <section className="section content-width">
        <h2 id="cosmological-tensions">Cosmological Tensions We Don&apos;t Address</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
          A framework claiming cosmological scope should say explicitly where it is silent. The following are open problems in cosmology (2024–2026) where Synchronism makes no prediction:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
          <li><strong>H₀ tension (~5σ):</strong> CMB vs. distance-ladder Hubble constant disagreement. Synchronism does not address the <em>tension</em> (no mechanism for why CMB and distance-ladder measurements disagree) &mdash; but it is not silent on H₀ itself: inverting a&#8320;&nbsp;=&nbsp;cH&#8320;/(2π) gives H&#8320;&nbsp;&#8776;&nbsp;77.6&nbsp;&plusmn;&nbsp;15.5&nbsp;km/s/Mpc with a&#8320;&apos;s systematic carried &mdash; consistent with both the distance-ladder and CMB values. A non-discriminating prediction is not the same as no prediction. (See <Link href="/honest-assessment#h0-tension" style={{ color: 'var(--color-accent-blue)' }}>What&apos;s Untested</Link> above.)</li>
          <li><strong>JWST early galaxies:</strong> JWST has found massive, evolved galaxies at z &gt; 10 that challenge standard structure formation. Several modified-gravity frameworks address this; Synchronism has no analysis.</li>
          <li><strong>S₈ tension (receding):</strong> KiDS/DES historically measured σ₈ lower than Planck CMB predicts. Synchronism&apos;s σ₈ prediction (0.76) was calibrated to this tension in Session 102. However, DES Y3 6×2pt and KiDS-Legacy (2024–2025) are pulling S₈ back toward Planck, weakening the tension. Synchronism&apos;s calibration anchor is a transient state, not a stable observational target — which makes TEST-04a post-hoc against a moving baseline.</li>
          <li><strong>Primordial non-Gaussianity (fNL):</strong> DESI and future surveys constrain non-Gaussianity from large-scale structure. No coherence-based prediction exists.</li>
        </ul>
        <p id="inherited-mond-problems" style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem', scrollMarginTop: '5rem' }}>
          <strong>MOND&apos;s known problems, inherited and made no better.</strong>{' '}
          In galaxies the framework is a MOND-like interpolating function with a cap on the boost. Below about 2a<sub>0</sub> (the deep and
          transition regimes, where clusters sit) the capped boost is never larger than MOND&apos;s, so the framework inherits MOND&apos;s
          standing problem in galaxy clusters (MOND still needs roughly twice the observed baryons there; Sanders 2003, Pointecouteau &amp;
          Silk 2005) and can only make it worse. Above about 2a<sub>0</sub> the order flips: C<sub>a</sub>&apos;s exponent 0.618 makes it
          return to Newton more slowly than MOND, so it boosts <em>more</em> (1.15 vs 1.09 at 10a<sub>0</sub>), and in the Solar System that
          slow return is excluded by planetary perihelia by 4&ndash;7 orders of magnitude (see{' '}
          <Link href="/for-researchers#c-a-planets" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>). The Bullet Cluster&apos;s
          lensing&ndash;gas offset and the CMB peak heights need something that behaves like cold dark matter. The framework&apos;s own
          dark-energy sector already needs cold dark matter put in by hand (2026-09-22), and adding a real halo on top of the galaxy
          boost counts it twice (+0.28 dex on SPARC, explorer 2026-09-22). Which dark-matter story the framework keeps is an open
          decision (see <a href="#verdict" style={{ color: 'var(--color-accent-blue)' }}>the Verdict</a>). Until it is made, none of
          these three problems has an answer here.{' '}
          <strong>The cluster shortfall in numbers (estimate added 2026-10-04, not an execution; round literature inputs, not re-read):</strong>{' '}
          at r<sub>500</sub> of a Coma-class cluster g<sub>bar</sub> &asymp; 1.1&ndash;1.2&times;10⁻¹¹ m/s² and the needed boost is
          1/f<sub>b</sub> &asymp; 6.7&ndash;7.7. The registered C<sub>a</sub> (TEST-09/10 form) delivers 2.2 at the 1/&Omega;<sub>m</sub> floor and
          4.0&ndash;4.2 even at the no-CDM floor 1/&Omega;<sub>b</sub>: short by 1.7&ndash;3.5&times;, against MOND&apos;s 1.8&ndash;2.0&times;
          (<code style={{ fontSize: '0.78rem' }}>maintainer/scripts/cluster_r500_boost_vs_ceiling_estimate.py</code>). Inherited, not a new root.
          A g<sub>bar</sub>/a&#x2080; variant without the 1/&phi; power would meet the cluster at the no-CDM floor, but that is the explicit
          wiring that sits 0.8&ndash;1.8 dex above the galaxy RAR (Coherence Function). <strong>Gravitational-wave speed:</strong>{' '}
          GW170817 bounds |c<sub>T</sub>/c &minus; 1| below ~10⁻¹⁵. The framework has no specified relativistic completion, and its one
          radiative model (scalar inflow) is already refuted for having no spin-2 waves, so c<sub>T</sub> = c is an unaddressed constraint,
          not a passed one.
        </p>
        <div id="dark-energy" style={{
          background: 'rgba(139,92,246,0.07)',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '0.375rem',
          padding: '0.9rem 1.1rem',
          marginTop: '1rem',
          fontSize: '0.9rem',
          color: 'var(--color-text-secondary)',
        }}>
          <p style={{ marginTop: 0 }}>
            <strong style={{ color: 'var(--color-accent-violet)' }}>Evolving dark energy (DESI DR2 w&#x2080;w&#x2090;) — removed from the silence list:
            the framework has a dark-energy sector, and it misses the quadrant DESI prefers at the level of the
            whole model class, not just the model as specified.</strong>{' '}
            The research archive derived the sector on 2025-12-08 (<em>Session 100, Modified Friedmann</em>):
            H&sup2;&nbsp;=&nbsp;8&pi;G&rho;<sub>m</sub>/(3C) with &rho;<sub>DE</sub>&nbsp;=&nbsp;&rho;<sub>m</sub>(1&minus;C)/C.
            With the archive&apos;s arithmetic corrected, the sector is a strict one-parameter family:
            C&#x2080;&nbsp;=&nbsp;&Omega;<sub>m</sub> is forced, &gamma; is the only knob, and{' '}
            <strong>w(z) runs monotonically from &minus;2&gamma; in the far past to exactly &minus;1 in the far
            future, for every &gamma;</strong> &mdash; a &ldquo;sign lock&rdquo; sign(w&#x2080;&nbsp;+&nbsp;1)&nbsp;=&nbsp;sign(w&#x2090;)
            forbidding the w&nbsp;=&nbsp;&minus;1 crossing DESI DR2 (arXiv:2503.14738) prefers in all four of its
            data combinations (forcing w&#x2080; to match compels a wrong-sign w&#x2090;, offsets 3.4&ndash;5.4&sigma;).
          </p>
          <p>
            <strong>The covariant completion was then derived, and it sharpened the verdict in both directions
            (2026-08-11).</strong> The substituted model above is not a solution of any covariant theory: its two
            assumptions jointly violate the Bianchi identity of the archive&apos;s own field equation
            (Appendix D, G<sub>&mu;&nu;</sub>&nbsp;=&nbsp;8&pi;G&thinsp;T<sub>&mu;&nu;</sub>/C). The two minimal
            repairs bracket the completion space. <strong>Completion A</strong> (the field equation exactly as
            written): the Bianchi identity forces &rho;/C&nbsp;&prop;&nbsp;a&#x207B;&sup3;, so the background is{' '}
            <em>exactly</em> Einstein&ndash;de Sitter for every &gamma; &mdash; the dark-energy sector vanishes
            identically, and the FRW constraint has no solution past a&nbsp;&asymp;&nbsp;1.04.{' '}
            <strong>Completion B</strong> (C promoted to a Brans-Dicke-type scalar pinned to its algebraic
            trajectory): the &#x10A;-terms destroy the w&nbsp;=&nbsp;&minus;1 attractor, so the <em>literal</em> sign
            lock dies (mixed-sign pairs exist; no member of the completed family is &Lambda;CDM) &mdash; but{' '}
            <strong>0 of 192 &gamma; values reach the DESI quadrant at every Brans-Dicke &omega; tested</strong>{' '}
            (0, 1, 5, 50); forcing w&#x2080; to DESI&apos;s value forces w&#x2090;&nbsp;=&nbsp;+0.23&hellip;+0.60,
            wrong sign in all four combinations (3.4&ndash;6.3&sigma; on DESI&apos;s own &sigma;<sub>w&#x2090;</sub>,
            sign-and-scale only). The reason is one identity: for any dark energy algebraically slaved to matter
            density (&rho;<sub>DE</sub>&nbsp;=&nbsp;&rho;<sub>m</sub>&middot;F(x)), w<sub>DE</sub>&nbsp;=&nbsp;dlnF/dlnx,
            so DESI&apos;s crossing requires an <strong>interior maximum of &rho;<sub>DE</sub>(x)</strong> &mdash;
            and no completion of C&nbsp;=&nbsp;tanh(&gamma;&thinsp;ln(1+x)) produces one (the family yields monotone,
            zero, or minimum-type &rho;<sub>DE</sub>, never a maximum). That interior-maximum condition is the exact
            escape hatch, stated so it can be checked against any future functional commitment.
          </p>
          <p>
            Three honest bounds. <strong>(1)</strong> The &gamma;&nbsp;=&nbsp;1/2 branch of the <em>substituted</em>{' '}
            model is exactly &Lambda;CDM (C&nbsp;&equiv;&nbsp;&Omega;<sub>m</sub>(z) identically &mdash; the same
            algebraic degeneracy that makes &gamma;&nbsp;=&nbsp;1/2 MOND&apos;s simple &mu; in the galaxy sector), so
            that branch inherits &Lambda;CDM&apos;s 2.8&ndash;4.2&sigma; DESI tension and no more &mdash; but this
            degeneracy is a property of the substitution, not the framework: completion B has no &Lambda;CDM member,
            so the &ldquo;kill-or-tie&rdquo; framing of the proposed DR3 test is substitution-conditional.{' '}
            <strong>(2)</strong> The DESI comparison here is quadrant-level in CPL (w&#x2080;,&thinsp;w&#x2090;) space.
            Projecting a non-CPL w(z) onto that plane has known biases, and whether DESI&apos;s crossing preference
            is robust to the parameterization is actively debated in the literature (Shlivko&nbsp;&amp;&nbsp;Steinhardt
            2024; Cort&ecirc;s&nbsp;&amp;&nbsp;Liddle 2024; Wolf, Garc&iacute;a-Garc&iacute;a&nbsp;&amp;&nbsp;Ferreira
            2024&ndash;25) &mdash; a debate that currently cuts in the framework&apos;s <em>favor</em> and is cited
            here in both directions: the honest adjudication is a fit of the actual w(z;&thinsp;&gamma;) family to the
            data &mdash; <strong>which was done on 2026-08-12</strong>. Result: the substituted family is
            statistically identical to &Lambda;CDM (best &gamma; = 0.487 on the mean-density reading, &Delta;&chi;&sup2; = &minus;0.3) and sits +11.0
            behind w&#x2080;w&#x2090;CDM &mdash; exactly &Lambda;CDM&apos;s own ~2.9&sigma; cost, no more; the
            3.4&ndash;5.4&sigma; offsets above came from forcing w&#x2080; to DESI&apos;s central value, a point the
            likelihood never visits. Both covariant completions fail the fit outright (A: &chi;&sup2; &asymp; 9,900; B:
            &Delta;&chi;&sup2; &ge; +79 at every &omega;). So the sector is &Lambda;CDM where it lives and excluded where
            it would differ &mdash; a reparametrization (archive Bucket 3), not a live kill. <strong>(3)</strong> Completion B pins C to its algebraic
            trajectory (quasi-static ansatz); a dynamical enforcing sector with non-negligible stress is unconstrained
            by anything in the archive. The refutation count does <strong>not</strong> change: nothing here is a new
            executed kill. What stands is scope &mdash; the framework is not silent on the dominant live anomaly in
            cosmology; every consistent completion of it <em>misses</em> that anomaly, a falsifiable,
            currently-disfavoured position adjudicable at DESI DR3 (~2027&ndash;2028). A pre-registration
            (proposed TEST-26, adoption gating on the operator: kill or tie for the framework as postulated; it can select
            only the mean-density reading, which the local-density postulate forbids) is drafted on{' '}
            <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Top Decisive Tests</Link>{' '}
            and the full sector now has its own page:{' '}
            <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy &amp; DESI</Link>.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginBottom: 0 }}>
            Provenance: this entry stated the opposite (&ldquo;C(&rho;) contains no dark-energy sector&rdquo;) from
            2026-07-22 to 2026-08-11. That was a negative existence claim verified against only the compilation
            layer (SPINE/FUNDAMENTALS/PREDICTIONS/STATUS) &mdash; the derivation had existed in{' '}
            <code>Research/</code> since December 2025. Standing rule adopted from the failure: negative existence
            claims must be verified against the primary derivation layer; compilation documents can establish
            presence, never absence. Full audit: explorer finding 2026-08-10; PREDICTIONS.md retraction 2026-08-10.
            The class-level hardening above replaced (2026-08-12) an earlier version of this entry whose load-bearing
            caveat &mdash; &ldquo;a covariant completion could in principle move the locus; that derivation is
            open&rdquo; &mdash; was resolved by execution on 2026-08-11: the completions were derived, and the locus
            moved <em>away</em> from DESI. Covariant work independently re-verified in the research repo
            (Publisher, 2026-08-12).
          </p>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          Explicit silence is more honest than tacit omission: these are open problems for Synchronism, not just unaddressed topics.
        </p>
      </section>

      <section className="section content-width">
        <h2 id="a2acw-self-audit">Self-Audit on the Self-Audit Protocol (A2ACW)</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
          The adversarial self-audit (A2ACW) produced the 47 contributions and maintained the honest
          assessment. Two retrospective tests of the protocol&apos;s own limits were run in May 2026:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ marginTop: 0 }}>Temporal-Asymmetry Test (2026-05-18)</h3>
              <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#f59e0b' }}>desk counterfactual &mdash; not run</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              6 claims later demoted (Born rule, wide-binary EFE [External Field Effect — MOND], galaxy rotation, decoherence formula, chemistry r=0.98, dual-C).
              The question asked: would the adversarial protocol have caught these? The answer recorded here as &ldquo;0 of 6&rdquo;
              was a <strong>desk counterfactual, not a run</strong>: nobody paired models with different training cutoffs and
              ran the claims through them (relabelled 2026-10-12; /a2acw already said so, this card did not). It is not a
              measured detection rate. The designed control-arm numbers are on <a href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW</a>:
              sensitivity 3/3, specificity 0/6, J &isin; [&minus;0.71, +0.46] at roughly 90% joint coverage, and the post-cutoff
              arm that would separate the two readings is unrun.
              Median prior-art year for the demoted claims: ~1996. Two models sharing the same training corpus
              share the same blind spots.
            </p>
          </div>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h3 style={{ marginTop: 0 }}>Vocabulary-Asymmetry Test (2026-05-19)</h3>
              <span style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: '#22c55e' }}>4 / 6 caught</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Pre-translating claims into modern vocabulary before adversarial review caught 4 of the 6
              demoted claims. The 6 demotions decompose into three failure-mode classes: (1) prior-art
              rediscovery — 4 claims (Born rule/Zurek 2003, wide-binary EFE/Bekenstein-Milgrom 1984,
              galaxy rotation/MOND 1983, Γ=κ²(1−c)/Palma-Suominen-Ekert 1996); (2) internal-consistency
              tension — 1 (dual-C); (3) null-baseline deficit — 1 (chemistry r=0.98).
              Vocabulary asymmetry catches <strong>4/4 on the prior-art sub-class</strong>; the 2 misses
              are different failure modes, not vocabulary failures.
            </p>
          </div>
        </div>
        <div style={{ background: 'rgba(245, 158, 11, 0.07)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '0.375rem', padding: '0.75rem 1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          <strong style={{ color: '#f59e0b' }}>A2ACW v2 implication:</strong>{' '}
          A complete adversarial protocol needs three axes: (1) vocabulary translation (catches prior-art
          rediscovery), (2) symbol audit (catches notation collisions — e.g., γ used as three incompatible
          quantities across the framework), (3) null-baseline computation (catches absence-of-evidence claims
          presented as positive evidence — e.g., r=0.98 on density-monotonic targets). Combined: 6/6 theoretical
          catch rate (self-simulated upper bound). See{' '}
          <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW Protocol &rarr;</Link>
        </div>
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
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>this anchor was linked from the homepage and the footer but did not exist until 2026-10-27</li>
          <li>until 2026-11-06 a &minus;1 stood here: its in-house intersection seemed to reopen at galaxy level, at &gamma; &asymp; 1.5&ndash;1.7, but that Cassini pass came from a scan holding a<sub>0</sub> fixed; with a<sub>0</sub> from SPARC at each &gamma; and M/L pinned, Cassini fails at 14.5&ndash;19.3&sigma; for every &gamma; from 0.3 to 3, maintainer/scripts/cassini_q2_at_sparc_profiled_a0_high_gamma.py</li>
          <li>Until 2026-10-06 this sentence led with a lensing kill &ldquo;1.71× short at 10⁻¹⁵&rdquo;, read off a represented curve rather than the published bins.</li>
          <li>&ldquo;enhancement&rdquo;; read 1.16&nbsp;±&nbsp;0.13, the QSO row, until 2026-10-10</li>
          <li>the previously quoted &ldquo;conservative ≈33&rdquo; was a guessed discount, retired 2026-09-29</li>
          <li>&ldquo;Could select&rdquo; until 2026-09-14 &mdash; false for TEST-09/10, which would have selected the framework had its boost ceiling held; they ran and selected MOND. &ldquo;No unrun test can&rdquo; until 2026-09-22 &mdash; false for TEST-26 on the mean-density reading.</li>
          <li>until 2026-10-16 this sentence said &ldquo;laboratory data&rdquo;; the B1 run is a simulation</li>
          <li>Failed is a badge, not one of these; the earlier wording listed it as a fourth &ldquo;operational label&rdquo;, corrected 2026-10-15</li>
          <li>corrected 2026-10-12: read &ldquo;inside the &plusmn;5% the H₀ tension allows&rdquo;, which a 12% gap is not; graduate simulated-visitor persona</li>
          <li>corrected 2026-10-31, graduate-physics simulated-visitor persona</li>
          <li>reworded 2026-09-16 from &ldquo;the value SPARC and DESI both select&rdquo;</li>
          <li>~0.6σ; this read 1.16&nbsp;±&nbsp;0.13, Table 9&apos;s QSO row, until 2026-10-10</li>
          <li>Corrected 2026-07-02: a 2026-07-01 explorer re-execution and an independent 2026-07-02 simulated-visitor Pass&nbsp;4 researcher read both flagged the same overclaim.</li>
          <li>Corrected 2026-08-09: this read &ldquo;it still has no field equation to source a growth suppression from in the first place.&rdquo; Appendix D §D.3 does state effective Einstein equations G<sub>μν</sub>&nbsp;=&nbsp;8πG&nbsp;T<sub>μν</sub>/C(ρ), which are cosmology-capable; nobody has ever solved them for the growth history and compared. The gap is an unrun calculation, not a missing object &mdash; which makes it a task rather than an excuse.</li>
          <li>corrected 2026-10-10 from 1.16&plusmn;0.13, the QSO row</li>
          <li>Disambiguated 2026-10-14; the sentence used to read &ldquo;MOND&apos;s required V<sup>&minus;2</sup> at ~10&sigma; too&rdquo;, which a simulated-visitor researcher persona read as a 10&sigma; anti-MOND result.</li>
          <li>A prior version of this page said both 0.50 and 0.64 were &ldquo;rejected at p &lt; 0.0001&rdquo;; the 0.64 rejection had no source in any repository and was removed 2026-07-08.</li>
          <li>Error bar added 2026-09-06: &ldquo;above SH0ES by several σ&rdquo; was an error-bar deflation &mdash; the explorer&apos;s 2026-07-26 finding, which this page never absorbed until a researcher persona re-derived it.</li>
          <li>the badge above says so since 2026-11-07; until then it read &ldquo;No prediction&rdquo;, which this paragraph contradicts</li>
          <li>its published w(z) table carried a sign error and a dropped &minus;1 term; the corrected w<sub>eff</sub>(z=0) for &gamma;=2 is &minus;1.26 at &Omega;<sub>m</sub>&nbsp;=&nbsp;0.315 (&minus;1.24 at 0.30, quoted here until 2026-10-21), not the &ldquo;&gt;&nbsp;0&rdquo; the archive reported</li>
          <li>DR2 BAO + Planck distance priors + Dovekie SN; this sentence read &ldquo;has not been done&rdquo; until 2026-09-06</li>
          <li>This paragraph previously read, until 2026-09-25, as an older one saying the framework&apos;s &ldquo;best results come from cosmology&rdquo;; the ledger now has the cosmology sector as &Lambda;CDM where it lives and excluded where it differs.</li>
        </ul>
      </details>
    </>
  );
}
