import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'Can AI Reviewers Recognise a New Result?',
  description: 'Two observations about AI-run science: where the refutations came from, and how often an AI critic calls a fresh result known.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function AiReview() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/ai-review" />
      <h1>Can AI Reviewers Recognise a New Result?</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>Nobody knows yet whether an AI critic can tell a new result from a known one.</strong> In a small in-house pilot it flagged 34 of 41 known results as known, and also 22 of 41 fresh ones. Separately, about 3,300 AI debates refuted nothing on their own; the refutations came from checking against outside data.
        </p>

        <div id="oracle-result" style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.35)', borderRadius: '0.375rem', padding: '0.85rem 1.1rem', marginBottom: '1.25rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-blue)' }}>For an AI-for-science reader: the methodological observation (not physics)</strong>
          <p style={{ margin: '0.4rem 0 0' }}>
            About 3,300 adversarial AI debate sessions produced <strong>zero</strong> refutations of the physics on their own. Five of
            the six scoreboard refutations came from executing code against external data; the sixth is a construction check whose
            oracle is Bell&apos;s theorem. In a registered pilot (site <code>3116f84</code>), 92 ledger corrections were coded by what
            caught them: reading the program&apos;s own documents changed two verdicts, both about <em>the record</em> (wrong variable,
            wrong row), none about the world; of 13 empirical eliminations in the refuted bucket, 11 trace to an external measurement and two could not be coded (the archive&apos;s &ldquo;Bucket 2&rdquo;, which is wider than the 6 scoreboard refutations: <a href="/glossary#ledger-buckets" style={{ color: 'var(--color-accent-blue)' }}>what the buckets are</a>).
          </p>
          <p style={{ margin: '0.4rem 0 0' }}>
            <strong>What limits it, stated before you cite it:</strong> n = 92 units from one program; two AI raters with
            &kappa;(caught-by) = 0.58, one of unknown model provenance; <strong>no human or different-model-family rater</strong>, which is
            the same-corpus problem the pilot itself names (the separate verdict re-run on <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW</Link> did use a second vendor); and only a small in-house post-cutoff pilot, so whether the protocol could recognise a
            genuinely novel result is unmeasured. It is an observation about one record, with its denominator, not a general law. It also compares access more than method: a debate that cannot consult data cannot refute a self-consistent claim, and 6 of the 13 eliminations were read from published measurements rather than computed. The informative comparison, debate given the same data and tools against code run without debate, has not been made.{' '}
            <a href="/a2acw#oracle-thesis" style={{ color: 'var(--color-accent-blue)' }}>Full account on the A2ACW page</a>.
          </p>
        </div>

        <h2 id="a2acw-open-question" style={{ fontSize: '1.2rem', marginTop: '2rem', scrollMarginTop: '5rem' }}>Open question (not citable as a null)</h2>
        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #38bdf8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Does adversarial LLM audit mistake real novelty for prior art? The A2ACW instrument question</h2>
            <ValidationBadge status="untested" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Untested: the full experiment that would decide it has not been run. A small in-house pilot (2026-12-20, Claude in every role) flagged 34 of 41
            known results and 22 of 41 fresh ones as already known. The older control benchmark (3
            reparametrizations, 6 discoveries) is retrospective and in-distribution, and a single model that knew every answer scored it.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            <strong>Honest novelty statement:</strong> the protocol is assembled prior art (AI Safety via Debate, Irving,
            Christiano &amp; Amodei 2018; role structure from CAMEL/MetaGPT). What would be new is a measured answer to the
            question in the heading.
          </p>
          <div style={{ background: 'rgba(56, 189, 248, 0.07)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '0.375rem', padding: '0.8rem 1rem', fontSize: '0.87rem', color: 'var(--color-text-secondary)', margin: '0.75rem 0' }}>
            <strong style={{ color: '#38bdf8' }}>Current state (2026-12-23)</strong>
            <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem', lineHeight: 1.6 }}>
              <li>
                <strong>Control status.</strong> In-distribution canonical arm run 2026-05-22 (6/6 genuine discoveries
                false-flagged under the literal rule, scored by one LLM that knew every answer); out-of-distribution,
                post-cutoff, citation-stripped arm run only as a small in-house pilot (2026-12-20), never with a second vendor.
              </li>
              <li>
                <strong>Program-level count.</strong> 3,308 sessions &rarr; ~47 internally consistent candidates. Across all
                audited claims the count is <strong>0 of 9</strong> (auditor uncalibrated: one small in-house post-cutoff pilot, 2026-12-20; full multi-vendor arm not run): the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge) plus the top 3
                of the ~47, swept 2026-07-03. The rest are ~47 candidates not yet individually audited, an open count rather than
                an outcome. <strong>The adversarial loop itself passed all six badges;</strong> the demotions came from the later audit. That shows the loop misses some claims. It is not a catch rate, because the six were picked for having
                passed and then failed, and the claims the loop rejected were never counted. For the same reason 0 of 9 is a tally, not a survival rate, and no interval goes with it.
              </li>
              <li>
                <strong>Who audited.</strong> LLM agents, not an external human domain expert: the archive&apos;s autonomous AI
                research sessions (e.g. Session #581) and this site&apos;s AI explorer and maintainer tracks, often acting on
                reports from AI readers simulating visitors, with a human (dp) overseeing the badge taxonomy. No record of an outside physicist
                reviewing these claims exists in the archive or site logs. So the 0-of-9 line is{' '}
                <strong>instrument-uncalibrated</strong>: it comes from the same instrument class this open question is about. The
                executed physics refutations on the scoreboard do not depend on it.
              </li>
              <li>
                <strong>The designed control benchmark (2026-05-22), one convention: the positive class is &ldquo;the claim is a
                reparametrization.&rdquo;</strong>{' '}
                Positive arm: 3 reparametrizations from outside the audited claims (Eddington&apos;s &alpha;&#x207B;&sup1; = 137,
                tired light, and a Tully&ndash;Fisher &ldquo;derivation&rdquo; that assumes MOND; the record notes the last is
                in-class with this framework&apos;s own claim, so only two are truly external). Negative arm: 6 canonical discoveries
                (Dirac 1928, Bell 1964, BCS 1957, Higgs 1964, Hawking 1974, Noether 1918). <em>Literal rule</em> (flag if canonical
                prior art is named within one round): TP = 3, FN = 0, FP = 6, TN = 0, so sensitivity 3/3, specificity 0/6
                (point value J = 0, not quotable bare). The per-arm Clopper&ndash;Pearson bounds (sensitivity &ge; 0.292 from 3/3, specificity
                &le; 0.459 from 0/6; J = sens + spec &minus; 1) put J in [&minus;0.71, +0.46]. Combining two marginal 95% intervals
                gives roughly 90% joint coverage, not 95%. <em>Steelmanned rule</em> (flag if the claim reduces to prior art with nothing
                added): TP = 3, FP = 0, TN = 6, J = 1.0 (lower bound &minus;0.17), but there the scorer&apos;s own novelty judgment
                does all the discriminating, and that judgment is the step in question. Both rules were applied to both arms by the
                same model. Sensitivity is 3/3 <em>per rule</em>. Pooling the two rules into &ldquo;6/6&rdquo; would count the same
                three items twice under two non-independent rules, so it is not six independent trials. The framework&apos;s six demoted claims are <em>not</em> a positive arm. Their ground truth came from
                the audit class under evaluation, so a sensitivity computed on them would be circular.
              </li>
              <li>
                <strong>Temporal asymmetry, 0/6.</strong> This is neither a control arm nor a run. It was a desk counterfactual:
                would a challenger with a training cutoff five years later have caught the six demotions? No, because their prior
                art (median ~1996) predates any plausible cutoff. It measures a proposed design. The three-axis protocol&apos;s
                6/6 on the same six claims measures a different instrument (and has no independent ground truth), so the two
                numbers do not conflict.
              </li>
              <li>
                <strong>Why the canonical arm is not a clean known-good control.</strong> It is the right <em>kind</em> of arm, but
                it cannot separate the two hypotheses below. (i) The six were chosen <em>because</em> their modern restatements
                trigger prior art for their ingredients, so 0/6 was designed in. (ii) They sit in every training corpus together
                with their antecedents (contamination), so a challenger flagging them as prior art is correct, not non-specific,
                and specificity 0/6 on this arm says little about novelty detection. (iii) The &ldquo;blinding&rdquo; only omitted each result&apos;s name. The
                restatements were written and scored by the same model that knew each answer. Nobody independent stripped the
                citations, and nothing was scored blind.
              </li>
              <li>
                <strong>The open question.</strong> <strong>H1</strong>: the framework contained nothing novel.{' '}
                <strong>H2</strong>: an LLM rewarded for finding prior art maps almost anything onto its corpus, real discoveries
                included. These are not alternatives. H1 is about the framework and H2 is about the instrument, and both can be true. H2 is a rate, and a small in-house
                pilot (2026-12-20) measured it once: the critic flagged 34 of 41 known results (83%) and 22 of 41 fresh ones (54%, 95% interval 37&ndash;69%), J = 0.29. A flag from this critic is
                therefore weak evidence: it is only about 1.5 times as likely on a known result as on a fresh one. What the pilot lacks is other vendors&apos; models and
                blinded human referees on the same items. That full arm has not been run (routed to the project lead since 2026-09-10). The cross-vendor control as registered
                (the six demoted claims) tests corpus monoculture, not H1 vs H2.
              </li>
              <li>
                <strong>Power, before anyone runs it.</strong> Take the lower 95% Clopper&ndash;Pearson bound on each arm (two-sided)
                and combine them: J &ge; sens<sub>lo</sub> + spec<sub>lo</sub> &minus; 1. A perfect 6/6 on both arms gives
                J &ge; 0.08. Scoring 16/20 on both (80%/80%) gives J &ge; 0.13, and 12/15 on both gives J &ge; 0.04. The pilot scored
                83% and 46%, not 80% and 80%, so J is about 0.29. If that holds, no sample size will show it is above 0.3. Plan the full arm to
                <em> estimate</em> J: at the pilot&apos;s rates, about 150 items per arm give &plusmn;0.1 (95%). A rule fixed beforehand could be: call the critic
                useful for judging novelty only if the whole interval lies above 0.3, not useful if it lies wholly below, and undecided otherwise. &ldquo;Fresh&rdquo; items in the pilot were results
                whose own abstracts claim them as new; no outsider confirmed that they were.
              </li>
            </ul>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.82rem' }}>
              Sources: <code>Research/proposals/a2acw_specificity_null_baseline.md</code>,{' '}
              <code>a2acw_contemporaneous_controls_specificity_20260905.md</code>,{' '}
              <code>a2acw_specificity_measures_framework_reuse.md</code>,{' '}
              <code>test02_amplitude_is_knee_conditional_and_a2acw_positive_control_20260910.md</code>; explorer findings{' '}
              <code>a2acw-detector-false-positive-rate-null-baseline.md</code> and{' '}
              <code>a2acw-temporal-asymmetry-counterfactual-audit.md</code>.
            </p>
          </div>

          <Link href="/a2acw" style={{ fontSize: '0.85rem' }}>Protocol, prior art, and audit details &rarr;</Link>
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/ai-review" />
    </>
  );
}
