'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { badgeOneLiner } from '@/lib/statusLabels';

export default function ResearchPhilosophy() {
  return (
    <>
      <Breadcrumbs currentPath="/research-philosophy" />
      <PathNav currentPath="/research-philosophy" />
      <h1>Research Philosophy</h1>
      <ValidationBadge status="active-mrh" label="Active Research" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <blockquote style={{
          borderLeft: '3px solid var(--color-accent-violet)',
          paddingLeft: '1rem',
          margin: '1.5rem 0',
          color: 'var(--color-text-secondary)',
          fontStyle: 'italic',
        }}>
          &ldquo;All models are wrong; some are useful.&rdquo; &mdash; George Box
        </blockquote>
        <p>
          Synchronism adopted this as its operating principle from session #1. Every claim in
          this framework is provisional. The question is never &ldquo;is this true?&rdquo; but
          &ldquo;is this useful, and where does it break?&rdquo;
        </p>

        <h2>Core Principles</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          <div className="card">
            <h3>1. Falsifiability First</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              The rule: every prediction gets an explicit kill criterion, and a prediction that can&apos;t be falsified
              is philosophy, not science, and gets labelled so. The practice, measured 2026-09-18: of 26 listed
              criteria, 2 are well-formed, 11 contain no number, and one says &ldquo;not falsifiable as stated&rdquo;.
              The rule is the aspiration; <Link href="/falsifiability" style={{ color: 'var(--color-accent-blue)' }}>Falsifiability</Link> carries the count.
            </p>
          </div>
          <div className="card">
            <h3>2. Document Failures</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Failed predictions are more informative than successes. We document every failure
              (melting points at 53% error, inherited mean-field critical exponents off by 1.3&ndash;1.6&times;, Hall coefficient r = 0.001)
              and keep them visible.
            </p>
          </div>
          <div className="card">
            <h3>3. Honest Labeling</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Every parameter is labeled as either <strong>derived</strong> (from first principles)
              or <strong>fitted</strong> (calibrated to data). Every claim carries a status badge, except withdrawn ones.
              No hiding the ball.
            </p>
          </div>
          <div className="card">
            <h3>4. Avoid the Geocentric Trap</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              The core question: &ldquo;Are we adding complexity to save the paradigm, or is nature
              telling us to change the paradigm?&rdquo; Adding epicycles (free parameters) to a failing
              model is the wrong response. Simpler equations from a shifted perspective is the goal.
            </p>
          </div>
        </div>

        <h2>What This Means in Practice</h2>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li>Session #616 audited all 4 research tracks (cosmology, chemistry, quantum, hot superconductors) and found all are reparametrizations of known physics</li>
          <li>We published that finding prominently, not buried it</li>
          <li>The 89% chemistry consistency rate sounds impressive until you learn it is mostly the Debye temperature restated, not novel prediction</li>
          <li>47 internal-consistency survivors out of ~3,300 sessions = 1.4% internal-consistency-survival rate (see below for why this is not a discovery rate).</li>
        </ul>

        <h2 id="validation-badge-taxonomy">Status Badge Taxonomy</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
          Every scientific claim on this site carries a status badge (called a &ldquo;validation badge&rdquo; until 2026-11-16), except withdrawn claims, which carry none. For how the badges relate to the words &ldquo;refuted&rdquo;, &ldquo;kill&rdquo; and &ldquo;excluded&rdquo;, see <Link href="/glossary#outcome-words" style={{ color: 'var(--color-accent-blue)' }}>Outcome words</Link>.
          The <strong>canonical reference</strong> is on the{' '}
          <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>
            Honest Assessment page
          </Link>. The taxonomy has two families, plus three retired labels (Validated, Strongly Supported, MOND-shared) that survive only in revision notes on old pages:
        </p>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          The one-line definitions below are rendered from the site&apos;s single label registry, the same text every badge shows
          on hover. All label systems on the site (badges, scoreboard words, card states) are explained in one place, the{' '}
          <Link href="/glossary#label-map" style={{ color: 'var(--color-accent-blue)' }}>Glossary label map</Link>; this page keeps only the
          rationale for having two badge families.
        </p>
        <details style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
          <strong style={{ color: '#f87171' }}>Single-sourced 2026-08-08 &mdash; this page was a second copy, and
          it had already drifted.</strong> Until today the chips below carried their own definition text while this
          same paragraph named Honest Assessment canonical. The copies disagreed: <em>Failed</em> read
          &ldquo;Prediction tested and wrong. Kept visible as permanent record&rdquo; here and &ldquo;Prediction
          contradicted by data (with specific error)&rdquo; there &mdash; one badge, two definitions, two pages.
          The definitions now live in exactly one place; this page keeps only the <em>rationale</em> for having two
          families, which is what it is for. A visitor documentation persona found the drift as part of a larger
          finding: the site&apos;s status vocabulary has grown from the 10 badges documented at the time (nine today) to <strong>40+ ad-hoc
          strings</strong> across five pages, several of them (&ldquo;Empty Intersection,&rdquo; &ldquo;Adjudicable
          Now,&rdquo; &ldquo;Untestable&rdquo; &mdash; one keystroke from <em>Untested</em>, which means something
          else) used but nowhere defined. Freezing that vocabulary to a machine-readable list is queued as a
          maintainer task; this is the first installment.
          (2026-12-03: the &ldquo;queued&rdquo; registry now exists as the site&apos;s single label registry; the chips below showed only a
          &ldquo;see canonical legend&rdquo; link until today, when a technical-writer pass found nine names with no definitions.)
        </details>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          <strong>MRH-relationship tags</strong> (MRH = <em>Markov Relevancy Horizon</em>, the framework&apos;s
          term for the bounded context a system &mdash; or here, a claim &mdash; is currently relevant within;
          see the <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>MRH page</Link>). Preferred
          for in-flight work &mdash; these describe how a claim sits in the current research inventory:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="active-mrh" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Active-MRH')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="parallel-paths" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Parallel-Paths')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="sidelined" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Sidelined')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="superseded" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Superseded')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="audited-negative" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Audited-Negative')}</span>
          </div>
        </div>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          <strong>Descriptive tags</strong> — describe an empirical relationship rather than a verdict on truth-status:
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="untested" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Untested')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="speculative" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Speculative')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="reparametrization" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Reparametrization')}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ValidationBadge status="failed" />
            <span style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>&mdash; {badgeOneLiner('Failed')}</span>
          </div>
        </div>

        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          <strong>Retired</strong> (appear only in revision notes):{' '}
          &ldquo;Validated&rdquo;, &ldquo;Strongly Supported&rdquo; and &ldquo;MOND-shared&rdquo;{' '}
          &mdash; verdict-shaped; conflicts with the stewardship discipline (nothing is honestly characterizable as &ldquo;established&rdquo; at the current stage).
        </p>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
          <strong>Post-diction</strong> is a sub-status used on some pages (amber inline label, not a separate badge tier): the formula was derived <em>after</em> the experimental result was published — it is consistent with the data but was not a prediction ahead of time. Post-diction sits between Reparametrization (algebraically equivalent to known physics) and Untested (a genuine forward prediction). It counts as evidence of framework coherence, not evidence of predictive power.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          <strong>Speculative sub-types</strong> used on /parameter-derivations describe how a parameter was set: &ldquo;Motivated Ansatz&rdquo; (physically motivated but not derived), &ldquo;Dimensional Analysis&rdquo; (set by dimensional coincidence, e.g. a₀ ≈ cH₀/2π), &ldquo;Freeman&apos;s Law Re-expressed&rdquo; (matches an existing empirical law in different notation), &ldquo;Jeans Criterion&rdquo; (derived from gravitational stability arguments), &ldquo;5% Agreement / 3% Error&rdquo; (quantifying how well a Speculative parameter matches data). All are sub-types of Speculative &mdash; they carry no novel predictive content.
        </p>

        <h2>The Reparametrization Pattern</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Session #615-616 revealed a recurring pattern across all tracks: take known physics,
          rename the key parameter, claim novelty. The valuable part isn&apos;t the novelty claim &mdash;
          it&apos;s the shared notation (one functional form written at every scale &mdash; though &#x03B3; itself takes a
          different value in every domain, from an N<sub>corr</sub> defined differently in each, and a single switch
          saturates within about two decades of density, not eighty), the honest
          failure documentation, and a short list of bets that differ in structure but have no test yet. No prediction that differs from MOND or &Lambda;CDM remains open among the tests run (<Link href="/for-researchers#can-only-lose" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>).
        </p>

        <h2>Reinterpretation as Research Method</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The reparametrization pattern is real &mdash; but reinterpretation is not the same as redundancy.
          Every paradigm shift begins with reinterpretation, not with novel prediction. Copernicus didn&apos;t
          dismiss Ptolemy&apos;s epicycles &mdash; the planets <em>do</em> trace retrograde loops against the sky.
          The epicycles accurately described what was observed. The question was: what arrangement would make
          these loops emerge <em>naturally</em>? The answer (heliocentric orbits with different periods)
          reproduced the same observations but predicted new things (stellar parallax, Venus phases).
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Similarly, string theory accurately describes certain observations (particle spectrum, force unification,
          symmetry patterns). The Synchronism question isn&apos;t &ldquo;are strings wrong?&rdquo; &mdash; it&apos;s
          &ldquo;what underlying mechanism would make reality <em>appear</em> string-like?&rdquo; If entities are
          recurring patterns on a discrete substrate, then strings could be resonance channels in the grid,
          vibration modes could be oscillation patterns, and extra dimensions could be internal degrees of freedom
          rather than spatial dimensions. The entity criterion (&Gamma;&nbsp;&lt;&nbsp;m) survived the internal
          stress tests but was demoted on prior-art review (2026-05-20): it is the standard
          Breit&ndash;Wigner / K&auml;ll&eacute;n&ndash;Lehmann narrow-width condition, with Synchronism adding
          interpretation, not prediction. It would &ldquo;apply&rdquo; to string states only in the sense that
          standard resonance physics already does.
        </p>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Prediction starts with interpretation. The stress tests stripped away what&apos;s vocabulary. What remains
          is the question: does this reinterpretation suggest predictions that the original framework doesn&apos;t?
          That&apos;s the research program.
        </p>

        <h2>How Research Is Conducted: A2ACW (AI-to-AI Adversarial Collaboration Workshop)</h2>
        <div className="card" style={{ background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.25)', marginBottom: '1rem', padding: '0.75rem 1rem' }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            <strong>What A2ACW is:</strong> A self-consistency filter — not a discovery method, and not a calibrated
            reparametrization detector. It catches internal contradictions and circular arguments. It passed all six
            claims later demoted as reparametrizations of known physics, so it did <em>not</em> reliably catch those. It
            cannot generate out-of-distribution novelty or detect systematic errors shared by the entire training corpus.
            Across all audited claims the count is <strong>0 of 9</strong> (the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge) plus
            3 swept later). That audit was performed by LLM (large language model) agents, not an external domain expert (see below), so the line is
            instrument-uncalibrated. The Challenger did not lack the literature: spot-checks show the load-bearing prior art
            for all six was retrievable. It had the prior art and did not raise it.
          </p>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>A2ACW</strong> (AI-to-AI Adversarial Collaboration Workshop) is the adversarial
          protocol used to stress-test claims in this framework. Rather than a single AI agent
          generating and validating its own output, two agents take opposing roles. (This is the minimal form. The archive&apos;s
          protocol defines four rotating roles, Primary, Challenger, Observer and Coordinator, described once on the{' '}
          <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW page</Link>; &ldquo;Defender&rdquo; here is the
          Primary. Until 2026-11-10 the two pages described the protocol with different role counts and neither said so.)
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', margin: '1rem 0 1.5rem' }}>
          <div className="card" style={{ padding: '0.75rem 1rem' }}>
            <strong>Role 1: Defender.</strong>{' '}
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Presents a claim, provides supporting derivations and evidence, explains why it matters.
            </span>
          </div>
          <div className="card" style={{ padding: '0.75rem 1rem' }}>
            <strong>Role 2: Challenger.</strong>{' '}
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Demands operational definitions, asks for kill criteria, compares to known physics,
              identifies circular reasoning and dimensional coincidences, checks for prior art.
            </span>
          </div>
        </div>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Each session produces one of three outcomes: (a) the claim survives with refined
          falsifiable predictions, (b) the claim is reclassified as a reparametrization of
          existing physics, or (c) the claim is documented as a failure with the mechanism
          of failure on record.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          <strong>Prior art:</strong> the protocol itself is assembled from existing work — adversarial
          AI pairs from AI Safety via Debate (Irving, Christiano &amp; Amodei 2018), multi-agent role
          structure from CAMEL/MetaGPT, failure modes from the multi-agent-systems literature. The
          contribution would be a measured answer to whether the audit can tell a discovery from a reparametrization, not
          the protocol. <strong>Control status:</strong> In-distribution canonical arm run 2026-05-22 (6/6 genuine discoveries
          false-flagged under the literal rule, scored by one LLM that knew every answer); out-of-distribution,
          post-cutoff, citation-stripped arm never run.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          <strong>What the 2026-05-22 benchmark was:</strong> six canonical discoveries (Dirac, Bell, BCS, Higgs, Hawking,
          Noether) against three reparametrizations from outside the audited claims (Eddington&apos;s &alpha;&#x207B;&sup1; = 137,
          tired light, a Tully&ndash;Fisher &ldquo;derivation&rdquo; that assumes MOND). One model wrote the name-omitted
          restatements and scored them. The literal rule (&ldquo;flag if canonical prior art is named&rdquo;) flagged all nine:
          sensitivity 3/3, specificity 0/6, so Youden&apos;s J = 3/3 + 0/6 &minus; 1 = <strong>0</strong> as a point estimate, with range
          [&minus;0.71, +0.46] from the two marginal Clopper&ndash;Pearson 95% intervals (sensitivity 0.29&ndash;1, specificity 0&ndash;0.46; roughly 90%
          joint coverage; the point value was added 2026-10-23). It detects &ldquo;has antecedents&rdquo;, which all non-trivial
          physics does. A steelmanned rule (&ldquo;reduces to prior art with nothing added&rdquo;) sorted all nine correctly,
          but only because the scorer&apos;s own novelty judgment did the discriminating. The six discoveries were chosen to
          trip prior art and sit in every training corpus, so this arm cannot separate &ldquo;the framework had nothing
          novel&rdquo; from &ldquo;LLM audit maps real novelty onto prior art&rdquo;: flagging Dirac or Bell as prior art is
          correct, so specificity 0/6 there says little about novelty detection. Put plainly, this control could not have returned a specificity above 0, so J = 0 carries no information about the instrument (a simulated-visitor researcher persona, 2026-11-17). The arm that could separate them uses
          modest-novelty results published after the models&apos; training cutoff; it is unrun (routed to the project lead since 2026-09-10).
          Arm-by-arm numbers, the class convention and
          the intervals are on{' '}
          <a href="/for-researchers#a2acw-open-question" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</a>; the
          protocol and prior art are on the <a href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW page</a>.
        </p>
        <details style={{ margin: '0 0 1rem' }}>
          <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)', fontSize: '0.85rem' }}>
            Revision history of this paragraph (verbatim)
          </summary>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginTop: '0.5rem' }}>
            <strong>Until 2026-09-15</strong> the prior-art sentence ended: &ldquo;the controlled null result (how many framework
            claims survive the adversarial filter — n=6 demotions on one non-independent corpus at 0/6 detection; not sufficient
            to claim calibrated sensitivity)&rdquo;, followed by this correction: <strong>Correction (2026-07-27):</strong> this
            paragraph used to end &ldquo;specificity cannot be measured here — there is no labeled corpus of genuine
            out-of-distribution discoveries to run through the filter.&rdquo; That was true when written and stale by two months:
            the control <em>was</em> built and run on 2026-05-22, using a held-out set of six canonical genuine discoveries
            (Dirac, Bell, BCS, Higgs, Hawking, Noether) plus three out-of-distribution reparametrizations. [&hellip;] every one
            of the six genuine discoveries was false-flagged as a reparametrization. <em>Why it was replaced (visitor researcher
            persona, 2026-09-15):</em> For Researchers said at the same time that the positive control had never been run, and
            both were half-true. The arm that ran is in-distribution and canonical, not post-cutoff. It was not a run of the
            A2ACW pair either: one model applied the decision rule to restatements it wrote itself. The record also classes
            one of the three reparametrizations as in-class with this framework, not out-of-distribution.
          </p>
        </details>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          3,308 A2ACW sessions have been run across the research archive. Of these, approximately
          47 produced internal-consistency survivors &mdash; a 1.4% session yield. <strong>Across all
          audited claims, 0 of 9 survived</strong> (the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge) plus the top 3 of the ~47,
          swept 2026-07-03; auditor uncalibrated: positive control and post-cutoff arm not run). <strong>The nine were not a random draw:</strong> the six are the claims that had been promoted and later demoted, and the three are the ones ranked highest; so 0 of 9 describes the archive&apos;s most visible claims, not the method&apos;s yield on a typical session; each resolved as a reparametrization of known physics, an internal-consistency finding, or a null
          result. The rest are ~47 candidates not yet individually audited &mdash; an open count, not an outcome (see{' '}
          <a href="/honest-assessment#research-outputs" style={{ color: 'var(--color-accent-blue)' }}>honest assessment</a>{' '}
          for the audited-vs-pending breakdown). <strong>Who audited:</strong> LLM agents, not an external human domain
          expert &mdash; the archive&apos;s autonomous AI research sessions (e.g. Session #581) and this site&apos;s AI explorer
          and maintainer tracks, often acting on AI simulated-visitor-persona reports. No record of an outside physicist reviewing these
          claims exists in the archive or site logs. So the 0-of-9 line is <strong>instrument-uncalibrated</strong>: it comes
          from the same instrument class whose calibration is still open (control status above). The executed physics refutations stand
          on external data and simulation, and do not depend on it. A human (dp) reviews borderline cases and maintains the
          status badge taxonomy.
          <strong>A2ACW&apos;s calibration, stated as a calibration:</strong> of the 9 claims its top verdict passed, 0
          survived later audit (positive predictive value 0/9; the one-sided 95% upper bound is about 28%, or 34% two-sided). Every demotion came from a{' '}
          <em>later</em> audit pass, not from the challenge cycle itself. So A2ACW works as a search heuristic and as an
          after-the-fact filter for reparametrizations; its approval step is uncalibrated. The 0/9 is also not A2ACW scored
          against reality: its ground truth is a later LLM audit pass from the same family of models, itself uncalibrated, so
          it measures agreement between two correlated instruments. Read it as unidentified, not merely imprecise. Every badge is the product of at
          least one full A2ACW challenge cycle &mdash; which, given that record and the
          0% novel-survivor rate of that cycle on held-out claims, is provenance, not
          assurance: a badge means the claim was challenged, not that the challenge could have
          distinguished a real discovery from a rederivation. Critically, the 0% rate cannot distinguish &ldquo;no novelty exists in the framework&rdquo; from &ldquo;the method is systematically blind to novelty when present.&rdquo;
        </p>

        <div className="card" style={{ background: 'rgba(239, 68, 68, 0.08)', border: '1px solid rgba(239, 68, 68, 0.3)', marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#ef4444', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
            The In-Distribution Limitation
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            A2ACW adversarial agents <strong>share the same training distribution</strong>. Two AI models
            trained on the same physics corpus will share the same blind spots — they jointly miss what
            the literature missed, and jointly converge on what the literature over-represents. The
            protocol cannot detect errors that are systematic across the entire training corpus.
          </p>
          <p id="a2acw-model-roles" style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.75rem 0 0', scrollMarginTop: '5rem' }}>
            <strong>Who played which role (what the archive records; added 2026-10-20 at a researcher simulated-visitor persona&apos;s
            request).</strong> The protocol came from an external reviewer, LV, whose three run logs (19&ndash;20 January 2026,{' '}
            <code>forum/lv/</code>) pair two vendors: the defender (&ldquo;PRIMARY&rdquo;) was Claude and the challenger was
            ChatGPT. Only the third run records a model version (Claude Sonnet 4.5). Only the first run is unambiguously
            cross-vendor: the third run&apos;s challenger is labelled a &ldquo;ChatGPT Incognito simulation&rdquo;. Two of the results quoted on this site were single-model, not pairs: the 4/6 vocabulary-asymmetry
            catch rate (Session 659: &ldquo;one Claude agent playing both roles&rdquo;) and the 2026-05-22 calibration arm, which
            Claude Opus 4.7 both wrote and scored. For the ~3,300 archive sessions as a whole, the archive does not record which
            model held which role. So &ldquo;same training distribution&rdquo; above means overlapping training corpora across
            vendors, not one model talking to itself, except in those two single-model results. It also means a partly disjoint
            pair has been used since January 2026. A cross-vendor control could be run with such a pair now, as a lower bound on
            independence, instead of waiting for a fully disjoint corpus. The six demotions were all made by AI tracks: traced through git (explorer, 2026-10-20), every one of the six edits and decisions
            came from simulated personas or autonomous sessions, and no human audit decision is on record. (An archive note, Session 662,
            says they &ldquo;came from human audit&rdquo;; that note is wrong.)
          </p>
          <p id="persona-loop-calibration" style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.75rem 0 0', scrollMarginTop: '5rem' }}>
            <strong>The second instrument: the simulated-visitor review loop.</strong> <ValidationBadge status="active-mrh" /> Many of the corrections
            credited on this site to &ldquo;a researcher persona&rdquo; or &ldquo;a graduate-physics persona&rdquo; come from one daily pass of four AI-simulated
            readers (a casual reader, a technical writer, a graduate student, a researcher). Each credit means one LLM pass suggested the correction and a maintainer
            session checked it against the source; it is not an outside expert&apos;s review. That loop now has one calibration, run like the A2ACW control above
            (explorer 2026-11-24, pre-registered before the runs; <code>explorer/findings/persona-loop-catch-rate-is-set-by-how-it-reads-not-by-error-class-78pct-full-text-23pct-through-fetch-briefs.md</code>).
            A separate agent planted 20 errors (arithmetic, stale numbers, citations, overclaims, over-refutations) in an offline copy of seven pages. Reading the full
            page text, the four-persona loop caught <strong>31 of 40</strong> planted-error trials (0.78, 95% interval 0.62&ndash;0.88). Reading the way the real visitor
            track has usually read the site, through a fetch helper that returns a summary, it caught <strong>9 of 40</strong> (0.23, 0.12&ndash;0.38). On a clean copy no review
            happened to match a planted item by coincidence (0 of 80); how often the loop flags a correct sentence as wrong is untested. Both stakes on which error class it would miss were refuted: what predicts a catch is whether the wrong sentence, and the
            sentence that contradicts it, reach the reader&apos;s eyes. Limits: the planter, the personas and the scorer are all Claude models, the pages were forced
            (the real loop reads about 8 of ~74 pages a day), and the rate of the loop <em>introducing</em> errors has not been measured.
          </p>
          <p id="a2acw-arm-dependence" style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0.75rem 0 0', scrollMarginTop: '5rem' }}>
            <strong>Do verdicts depend on who argues?</strong> <ValidationBadge status="active-mrh" /> Yes, on the one test run so far.
            LV&apos;s three targets were re-run with Claude on both sides (Sonnet 5.5, clean contexts, two replicates each, a blind
            coder). The two replicates agreed with each other 86% of the time, but agreed with LV&apos;s cross-vendor verdicts only
            41&ndash;52% of the time. Every one of the 17 disagreements was harsher than LV&apos;s, and LV&apos;s &ldquo;HELD&rdquo; on his
            second target did not reproduce. So the cross-vendor arm was the lenient one. Vendor, model generation, round count
            (LV&apos;s second run went 9 rounds) and the human relaying between models all differ between the two arms, so this does not
            say which of them causes the gap. The direction matches the calibration arm&apos;s six false flags of real discoveries: two separate measurements say the in-house critic is now miscalibrated toward <em>strict</em>, the same over-refutation the archive measured in its own corrections (1 in 20 in May, 9 in 24 by August).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem', marginBottom: 0 }}>
            This is why the 1.4% figure is an internal-consistency-survival rate, not a discovery rate. It is <em>not</em> an upper bound on what
            in-distribution adversarial AI-AI collaboration can find: the calibration arm flagged all six canonical discoveries
            (specificity 0/6), so a filter like this removes real discoveries along with relabels, and the survivors bound nothing
            until the discriminating (post-cutoff) arm runs. That arm discriminates only if it compares unseen novel results with unseen <em>known</em> ones
            (recent papers whose own abstracts say they re-derive a known result). Compared with famous pre-cutoff results instead, a critic that merely
            recognises what it memorised would score perfectly with no ability to audit (explorer design finding, 2026-12-01; the arm is not yet registered). (Until 2026-10-23 this sentence called it an upper bound; a researcher
            simulated-visitor persona pointed out that an uncalibrated filter cannot bound from either side.) The reparametrizations the
            framework identified (Abrikosov-Gor&apos;kov, Milgrom-Verlinde, Freeman, Landau
            sigmoids) are exactly what you would predict from in-distribution debate — the corpus
            already contained these patterns. <strong>This does not invalidate the method, but it
            means A2ACW cannot substitute for out-of-distribution evaluation by domain experts
            who are not in the training loop.</strong>
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem', marginBottom: 0 }}>
            <strong>The symmetric lower-bound problem:</strong> A2ACW also systematically
            <em> over-credits</em> reformulations of known physics as &ldquo;Validated.&rdquo;
            Adversarial AIs in shared distribution badge the same patterns the training corpus rewards.
            The track record: <strong>6 claims audited to date were demoted
            on closer review, 2 of them confirmed to have carried a &ldquo;Validated&rdquo; badge</strong> (galaxy rotation, chemistry r=0.982, Born rule,
            a₀ = cH₀/2π, decoherence protection &#x0393; = &#x03BA;&sup2;(1&minus;c) (the archive writes this coupling rate as &gamma;; it is &kappa; on this site so that &gamma; does not name two quantities), Bell-freezing c(d)), and
            3 more claims swept later also failed: 0 of 9 retained. The reviewers were LLM agents
            too, so this is one uncalibrated instrument overruling another, not an external expert verdict. By track record the 1.4% is an overestimate of what survives audit (0 of 9 retained); as a rate of discovery it is
            uninterpretable until the post-cutoff arm runs.
          </p>
        </div>

        <div className="card" style={{ background: 'rgba(56, 189, 248, 0.06)', border: '1px solid rgba(56, 189, 248, 0.2)', marginBottom: '1.5rem' }}>
          <h3 style={{ color: 'var(--color-accent-blue)', fontSize: '0.95rem', marginTop: 0 }}>The meta-finding: this pattern is the result</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 0 }}>
            The combined pattern across the full research arc is a well-documented program-level null for this
            AI-generated research program &mdash; not yet a measured finding about AI-generated science in general: <strong>every structurally novel commitment (TEST-04a underpowered as registered: fσ₈ only ~0.9σ past its threshold against a &gt;3σ bar, and the σ₈ 2.4σ is calibration-inherited, since the 0.76 was fitted to lensing S8;
            critical exponents category-error, Bullet Cluster viscosity sign-reversed) has either failed
            or collapsed to non-discriminating; every surviving prediction is degenerate with MOND or standard QM</strong>.
            This is exactly what you would predict from a training-distribution filter operating on a
            physics corpus that already contains MOND and QM. <strong>What this pattern cannot establish
            (corrected 2026-07-17):</strong> whether the ceiling belongs to AI-to-AI adversarial collaboration
            itself or to the corpus it ran on — the seed framework was independently concluded to be a MOND
            reparametrization, so a 0% novelty yield is also what a <em>perfect</em> filter would report on a
            corpus containing no novelty. A single-arm, single-corpus retrospective with N&nbsp;=&nbsp;6 audited
            demotions cannot separate those readings (the confound is stated in full on{' '}
            <a href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</a>).
            The missing experiment is a control arm: the same protocol run on a corpus containing known
            genuine discoveries post-dating the models&apos; training cutoffs. <strong>A human base rate is missing
            too:</strong> most human-proposed MOND alternatives also collapse to a MOND interpolating function or fail
            on the RAR, so &ldquo;every surviving prediction is degenerate with MOND&rdquo; does not by itself
            distinguish AI generation from heterodox-gravity programs in general (this site has not tallied that base
            rate). Until those comparisons exist, the honest claim is a well-documented program-level null, not a
            measured ceiling.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginTop: '0.75rem', marginBottom: 0 }}>
            <strong>Temporal-asymmetry counterfactual (2026-05-18) &mdash; a desk exercise, not a run:</strong> nobody
            paired models with different training cutoffs. The exercise asked on paper whether a challenger with a later cutoff
            would have caught the 6 subsequently-demoted claims, and answered no, because their prior art (median year ~1996)
            predates any plausible cutoff. That &ldquo;0 of 6&rdquo; describes a proposed design, not a measurement of the protocol.
            It suggests the protocol challenges within-distribution but cannot detect priority-rediscovery. Successor experiment: vocabulary-asymmetry
            test (submit pre-Planck-era results in post-2015 vocabulary; measure true-positive rate). Full
            result on the <a href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW page</a>.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginTop: '0.75rem', marginBottom: 0 }}>
            <strong>Registered next experiment — cross-vendor corpus control (2026-07-07):</strong>{' '}
            the null&apos;s own diagnosis (shared-corpus vocabulary lock-in, not training-cutoff leakage)
            points at one decisive control this program has not yet run: an adversarial pair whose
            models come from vendors with maximally disjoint training pipelines, run against the 6
            demoted claims plus a small OOD (out-of-distribution: results the models could not have seen in training) positive-control set. If the cross-vendor challenger
            catches demotions the same-corpus pair missed, the null scopes to <em>corpus
            monoculture</em>; if it catches none of the 6, it strengthens toward a ceiling on AI-adversarial
            collaboration as such. Registered as a research proposal
            (<code>a2acw_cross_vendor_corpus_control</code>); execution gates on access to a
            genuinely different-corpus model pair.
          </p>
        </div>

        <div className="card" style={{ background: 'var(--color-bg-secondary)', marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: 0 }}>
            <strong>Calibration note:</strong> A2ACW quantity (3,308 sessions) is not calibration.
            The relevant metric is whether the protocol has ever rejected claims that the human
            authors would have kept, or identified failures that later turned out to be correct.
            The most documented example: A2ACW correctly identified the α symbol misidentification
            in galactic coupling A = 4π/(α²GR₀²) (transcription error, not physics failure) and
            the BTFR n≈2.2 misattribution — both confirmed by archive cross-check. The Bullet
            Cluster sign-error was identified in a dedicated stress-test session (March 2026).
          </p>
        </div>

        <h2>What a Session Is</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          A &ldquo;session&rdquo; is one A2ACW exchange — a claim submitted, challenged, and resolved.
          Session numbers in citations (e.g., &ldquo;Session #616&rdquo;) reference the ordered log
          of challenges in the Synchronism research archive. The chemistry page&apos;s reference to
          &ldquo;sessions 134&ndash;2660&rdquo; means those claims were active in sessions during that
          range, some under repeated AI analysis &mdash; which introduces the risk of confirmation
          bias that the page flags. AI agents challenge each other but share the same training
          distribution, which limits adversarial independence.
        </p>

        <h2 id="kill-criterion-audit-trail">Prediction Audit Trail</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          Every Tier-1 prediction that has been registered, modified, withdrawn, or adjudicated &mdash; with dates and reasons.
          Without this log, &ldquo;kill criteria are pre-registered&rdquo; is a claim, not a demonstrated practice.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div className="card" style={{ padding: '0.75rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <strong>TEST-03: ALFALFA-SDSS TFR Scatter</strong>
              <span style={{ fontSize: '0.75rem', color: '#f59e0b' }}>NEVER RUN AS REGISTERED (corrected 2026-07-09)</span>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              This log previously read &ldquo;Registered: Session 616. Threshold: R² &gt; 0.20. Result: R² = 0.14&rdquo;
              — three separate errors: Session 616 is the η/superconductivity audit and never measured RAR
              scatter; R² = 0.14 belongs to a SPARC-scale (N≈171) morphology regression, not the 14,585-galaxy
              ALFALFA-SDSS sample this test registers; and 0.20 was the catalog&apos;s <em>expected-success</em>{' '}
              value, not its falsification threshold. This is exactly the kind of registration-log error this
              section exists to make impossible — see corrected{' '}
              <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>TEST-03</Link>.
            </p>
          </div>
          <div className="card" style={{ padding: '0.75rem 1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <strong>TEST-04: BAO Coherence Modulation</strong>
              <span style={{ fontSize: '0.75rem', color: '#f59e0b' }}>WITHDRAWN 2026-05-04</span>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              Registered with kill criterion 10⁻⁵ BAO precision. Problem: (1) Session 107 explicitly
              forecast 0.0% BAO modification; (2) no session-level derivation for 10⁻⁴ number;
              (3) kill threshold was 3000× below DESI Y3 precision — vacuous at registration.
              Withdrawal is NOT a clean exit: the original kill criterion was unfalsifiable from day one.
            </p>
          </div>
          <div className="card" style={{ padding: '0.75rem 1rem', borderLeft: '3px solid #ef4444' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
              <strong>TEST-04a: DESI RSD fσ₈ Suppression</strong>
              <span style={{ fontSize: '0.75rem', color: '#ef4444' }}>UNDERPOWERED AS REGISTERED — ~0.9σ on registered fσ₈; σ₈ 2.4σ is calibration-inherited (relabelled 2026-11-24)</span>
            </div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
              Registered as TEST-04 replacement (2026-05-04). Derivation: Session 107. Threshold: fσ₈(z=0.51) &gt; 0.46
              rules out at &gt;3σ. DESI DR1 full-shape (arXiv:2411.12021): LRG1 fσ₈/(fσ₈)_fid = 1.09 (+0.12/−0.14) (Table 9; this page read 1.16 ± 0.13, the QSO row, until 2026-10-10),
              i.e. fσ₈ = 0.4733 × 1.09 = 0.516 (+0.057/−0.066). <strong>Corrected 2026-07-14 and 2026-10-10:</strong> that exceeds 0.46 by only
              ~0.9σ, not the &gt;3σ the criterion demands — &ldquo;LRG1 actual ≫ 0.46&rdquo; overstated the margin.
              The kill was instead delivered on a different statistic, combined σ₈ = 0.841 ± 0.034 (Table 10),
              which is GR-conditioned (inferred assuming GR growth kernels) and therefore risks circularity as
              a test of modified growth. Tension: σ₈ 0.841 vs predicted 0.76 = 2.4σ — real, but not the
              registered kill. DESI&apos;s own modified-gravity analysis (Ishak et al. arXiv:2411.12026) gives a
              weaker verdict still (μ₀ within 1σ of zero). Post-hoc by 8+ months either way (DESI DR1 April 2024;
              Session 107 committed December 2025). Honest verdict: the test as registered lacked the power to
              discriminate this framework from GR; the framework&apos;s cosmology sector remains dead on other
              grounds (the field equation is postulated rather than derived and its archive version is eliminated
              a priori — corrected 2026-08-09 from &ldquo;no field equation&rdquo;; and the locality no-go). See{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
              for the full correction. <strong>No replacement substituted.</strong>
            </p>
          </div>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1.5rem' }}>
          <strong>Operational states vs. status badges:</strong> Terms like &ldquo;Kill Criterion Triggered&rdquo; and
          &ldquo;Withdrawn&rdquo; are <em>operational states</em> describing prediction lifecycle
          and scope &mdash; distinct from the nine <Link href="#validation-badge-taxonomy" style={{ color: 'var(--color-accent-blue)' }}>status badges</Link>{' '}
          (5 MRH-relationship: Active-MRH / Parallel-Paths / Sidelined / Superseded / Audited-Negative; 4 descriptive: Untested / Speculative / Reparametrization / Failed). A prediction flagged
          &ldquo;Kill Criterion Triggered&rdquo; also carries the Failed badge; &ldquo;Withdrawn&rdquo; does not carry any
          badge (it was never adjudicated); &ldquo;MOND-shared&rdquo; (RETIRED 2026-07-15) asserted a positive result
          would confirm both MOND and Synchronism &mdash; a class audit executed all three carriers (TEST-05/09/10)
          and each dissolved into a discriminator the framework loses; a claimed tie now carries the same execution
          burden as a claimed kill (both predictions computed, agreement shown within the data&apos;s power).
        </p>

        <h2>Related Work in AI-Driven Discovery</h2>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.75rem' }}>
          The A2ACW hypothesis — AI-AI adversarial collaboration fails when both agents share the same training distribution — is <em>untested</em> on this page&apos;s own evidence: the 2026-05-22 control could not have returned a specificity above 0, and the one same-vendor versus cross-vendor comparison ran the other way (the same-vendor pair was the stricter one). Its registered test is the cross-vendor corpus control. With that status, it is most informative when placed against the optimistic AI-discovery claims it addresses: (Reworded 2026-11-22 from &ldquo;The A2ACW negative result&rdquo;, stated as established; a researcher simulated-visitor persona.)
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem', fontSize: '0.88rem' }}>
          {[
            {
              name: 'FunSearch (DeepMind, 2023)',
              verdict: 'Different structural class',
              desc: 'Uses LLM to propose combinatorial constructions, evaluated by an external formal oracle. The key difference: the oracle is outside the training distribution. A2ACW\'s failure mode (shared training → shared blind spots) does not apply when a formal verifier is available.',
            },
            {
              name: 'AlphaProof / AlphaGeometry (DeepMind, 2024)',
              verdict: 'Different structural class',
              desc: 'Reinforcement learning + formal proof verification. Not text generation from training data. The ground-truth check (formal verifier) is external to the LLM. This is why AlphaProof can solve IMO problems that exceed training data.',
            },
            {
              name: 'Sakana AI Scientist (2024)',
              verdict: 'Same structural class as A2ACW',
              desc: 'Generates research papers via LLM orchestration with self-review. Has been shown to produce errors that human reviewers catch, and its "novelty" comes from recombination within the training distribution — the same failure mode A2ACW demonstrates.',
            },
            {
              name: 'SciNet (Iten et al., 2020) and AI Feynman (Udrescu & Tegmark, 2020)',
              verdict: 'Different mechanism',
              desc: 'SciNet (Iten, Metger, Wilming, del Rio & Renner, PRL 124, 010508) learns latent representations of physical systems from observational data with a neural network; AI Feynman (Udrescu & Tegmark, Sci. Adv. 6, eaay2631) recovers equations from data by symbolic regression. In both, the discovery is constrained by data, not by text generation from prior knowledge. A2ACW operates on natural-language claims before any data constraint is applied.',
            },
          ].map(f => (
            <div key={f.name} className="card" style={{ padding: '0.6rem 0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', flexWrap: 'wrap' }}>
                <strong style={{ color: 'var(--color-accent-blue)' }}>{f.name}</strong>
                <span style={{ fontSize: '0.78rem', color: f.verdict.includes('Same') ? '#f59e0b' : '#10b981', whiteSpace: 'nowrap' }}>{f.verdict}</span>
              </div>
              <span style={{ color: 'var(--color-text-secondary)' }}>{f.desc}</span>
            </div>
          ))}
        </div>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>
          The closest published work on whether LLM-generated research ideas are novel is Si, Yang &amp; Hashimoto (2024,{' '}
          <a href="https://arxiv.org/abs/2409.04109" style={{ color: 'var(--color-accent-blue)' }}>arXiv:2409.04109</a>), in which
          human experts rated the novelty of LLM-generated ideas: it measures novelty with human raters rather than with an adversarial LLM.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>
          <strong>Diagnosis:</strong> The out-of-distribution problem is solved for AI systems with <em>external formal oracles</em>{' '}
          (FunSearch, AlphaProof). It is not solved for <em>natural-language theory generation</em>, where no formal verifier
          exists outside the training distribution. A2ACW illustrates this structural point with a retrospective record rather
          than a run experiment: 6/6 retrospective demotions (by a later LLM audit, so instrument-uncalibrated); a desk
          counterfactual, not a run, in which a later-cutoff challenger would catch 0/6; and a post-hoc sort in which vocabulary
          translation would have surfaced 4 of the 6 (prior-art subclass only).
          The methodology hypothesis is: AI-AI adversarial collaboration without an external oracle has a shared-blind-spot ceiling
          that cannot be removed by choosing more capable or more adversarial agents. What supports it is observational: five of
          the six refutations came from code run against external data, none from self-play, and all four documented prior-art
          identities arrived through lanes with literature retrieval (0 of 3,308 A2ACW sessions cited any). The &ldquo;cannot be
          removed by more capable agents&rdquo; half has not been tested; the unrun post-cutoff arm is the experiment that would
          test it (wording changed 2026-10-12 from &ldquo;the methodology finding is&rdquo;, once the 0/6 above was relabelled
          a desk counterfactual).
        </p>

        <h2>Full Research Archive</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          Every session, derivation, failure, and dataset is public:
          {' '}<a href="https://github.com/dp-web4/Synchronism" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>github.com/dp-web4/Synchronism</a>
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/a2acw" className="btn-primary">
            Next: A2ACW Protocol (Methodology step 2) &rarr;
          </Link>
          <Link href="/handling-failure" className="btn-secondary">
            Skip ahead: How We Handle Failure (step 4)
          </Link>
          <Link href="/honest-assessment" className="btn-secondary">
            Honest Assessment
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/research-philosophy" />
    </>
  );
}
