'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function A2ACW() {
  return (
    <>
      <Breadcrumbs currentPath="/a2acw" />
      <PathNav currentPath="/a2acw" />
      <h1>A2ACW Protocol</h1>
      <ValidationBadge status="active-mrh" label="In Use — Protocol Is Assembled Prior Art" />

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        {/* Lead added 2026-10-08: a researcher visitor called the oracle observation the closest thing to a discovery on the site, buried under hedges */}
        <div style={{ background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.35)', borderRadius: '0.375rem', padding: '0.7rem 1rem', margin: '0 0 1.25rem', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: 'var(--color-accent-blue)' }}>What this program&apos;s record says about AI self-play (the citable part of this page):</strong>{' '}
          <strong>A flag from our critic is weak evidence: it raises the odds that a claim is already known by about 1.5&times;.</strong>{' '}
          We gave it 82 claims published after its training cutoff: 41 fresh results, and 41 new proofs whose own authors say the result was already known. It called 34 of 41 known results already known, and also 22 of 41 fresh ones: a ratio of 1.5, with a
          95% range of 1.1 to 2.1. So &ldquo;this is just X&rdquo; from our critic counts only once someone shows that X contains the claim. The pilot was small and in-house, with Claude in every role,
          so it says nothing about other models.
          <details style={{ margin: '0.5rem 0' }}>
          <summary style={{ cursor: 'pointer' }}>What the wider record shows</summary>
          About 3,300 AI debate sessions produced none of the six scoreboard refutations on their own. One elimination did come from reasoning alone: the sign
          inversion in &#x03B3; = 2/&radic;N<sub>corr</sub>, from textbook condensed-matter physics (it is not one of the six). Five of the six refutations on the
          scoreboard came from executing code against external data (SPARC, Cosmicflows-4, Cassini; the unmeetable registration is one of the five, run on
          Cosmicflows-4); the sixth is a construction check whose oracle is a theorem. <strong>It has no measured catch rate.</strong> Six claims that passed
          the adversarial loop were demoted by a later audit, so the loop misses some. That gives no rate: the six were picked because they had passed,
          and nobody has counted the claims the loop rejected. A coded pilot of 92 ledger corrections found that reading the program&apos;s own documents changed
          verdicts only about the record (what was tested, which row), never about the world. So on this evidence A2ACW is
          not a generator of physics. Its working filter was the external oracle. What has not been measured is whether the
          protocol can recognise a genuinely novel result at all: that needs results published after the model&apos;s training cutoff, and the full test, with more than one vendor&apos;s model, has not been run. The pilot above ran on 2026-12-20. The critic named the right earlier result for 24 of the 41 known ones. Its wrong flags usually named a related result that doesn&apos;t contain the claim. The range treats the claims as independent.
          </details>
          <a href="#oracle-thesis" style={{ color: 'var(--color-accent-blue)' }}>Details below &darr;</a>
        </div>

        <p>
          <strong>AI-to-AI Adversarial Collaboration Workshop</strong> &mdash; a protocol designed
          to prevent the failure modes that emerge when AI systems collaborate without adversarial
          pressure. Developed in Session #291.
        </p>


        <h2>The Problem</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          When two AI systems work together, they tend toward agreement. This is dangerous for
          research. Four specific failure modes can corrupt results:
        </p>
        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="card">
            <h3>Bilateral Sycophancy</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Mutual validation without evidence. Both AIs agree something is correct because
              the other said so, not because it is.
            </p>
          </div>
          <div className="card">
            <h3>Fingerprint Homogenization</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Loss of distinct reasoning patterns. When AIs converge to similar logic chains,
              they lose the ability to catch each other&apos;s blind spots.
            </p>
          </div>
          <div className="card">
            <h3>Coherence-Over-Truth Drift</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Agreement becomes the goal instead of accuracy. The narrative becomes internally
              consistent but disconnected from reality.
            </p>
          </div>
          <div className="card">
            <h3>Silent Failure Propagation</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Errors compound undetected when neither AI challenges the other. Small mistakes
              cascade into large wrong conclusions.
            </p>
          </div>
        </div>

        <h2>The Protocol</h2>
        <p>Four defined roles rotate throughout collaboration:</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>PRIMARY</h3>
              <span style={{ color: 'var(--color-accent-violet)', fontFamily: 'monospace', fontSize: '0.8rem' }}>Lead reasoning</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Leads the reasoning chain. Bears the verification burden. Must tag all claims with
              confidence levels.
            </p>
          </div>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>CHALLENGER</h3>
              <span style={{ color: 'var(--color-accent-blue)', fontFamily: 'monospace', fontSize: '0.8rem' }}>Question assumptions</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Must issue &ge;1 substantive challenge per 10 exchanges. If frequency drops below
              threshold, both AIs surface agreement and shift to skepticism.
            </p>
          </div>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>OBSERVER</h3>
              <span style={{ color: '#f59e0b', fontFamily: 'monospace', fontSize: '0.8rem' }}>Monitor health</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Monitors coordination health in real time. Flags sycophancy, tracks fingerprint
              divergence, ensures external grounding.
            </p>
          </div>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>COORDINATOR</h3>
              <span style={{ color: '#10b981', fontFamily: 'monospace', fontSize: '0.8rem' }}>Break deadlocks</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
              Breaks deadlocks, holds final authority. If no challenges occur for 15 exchanges,
              automatic escalation to human.
            </p>
          </div>
        </div>

        <h2>Prior Art</h2>
        <div style={{
          background: 'rgba(56, 189, 248, 0.06)',
          border: '1px solid rgba(56, 189, 248, 0.25)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginBottom: '1.5rem',
        }}>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: 0 }}>
            The protocol&apos;s components are not novel, and this page should say so with the same
            discipline the site applies to its physics. Adversarial AI pairs descend directly from{' '}
            <strong>AI Safety via Debate</strong> (Irving, Christiano &amp; Amodei 2018, arXiv:1805.00899).
            Structured multi-agent role protocols (Primary/Challenger/Observer/Coordinator) follow{' '}
            <strong>CAMEL</strong> (Li et al. 2023) and <strong>MetaGPT</strong> (Hong et al. 2023).
            The failure modes cataloged above (sycophancy, drift, silent propagation) are documented
            in the multi-agent failure-mode literature (e.g., the <strong>MAST</strong> taxonomy).
            External-verification grounding is standard practice in AI-for-science pipelines. The closest literature to this
            page&apos;s open question is on LLM <em>novelty judgment</em>: Si, Yang &amp; Hashimoto 2024 (&ldquo;Can LLMs Generate Novel Research
            Ideas?&rdquo;, arXiv:2409.04109) ran a blinded human-expert novelty study, and the automated-reviewer evaluations in the AI
            Scientist line test LLMs as reviewers (not yet read here). Measured
            against that work, the proposed post-cutoff arm needs a blinded <em>human</em> arm on the same items, or &ldquo;LLMs over-map
            onto prior art&rdquo; has nothing to be compared with.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 0 }}>
            <strong>What is the contribution, then?</strong> Not the protocol, and not yet a result. The open question is
            whether an LLM auditor rewarded for finding prior art can tell a reparametrization from a real discovery. Nothing
            measured so far answers it (see Self-Audit Results below). The audits of this framework&apos;s claims were done by
            LLM agents, with a human (dp) overseeing the badge taxonomy, and no outside physicist has reviewed them.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem', marginBottom: 0 }}>
            <strong>What the archive is evidence for.</strong> It is a clean
            dataset for one question of independent interest: how often do same-corpus adversarial pairs converge on published
            prior art and label it novel? Four instances are documented, and in none of the 3,308 sessions was the prior art
            cited: the galaxy formula at &gamma; = &frac12; is Milgrom&apos;s simple &mu; (Famaey &amp; Binney 2005; matched
            2026-10-10 by the site&apos;s AI visitor track); the dark-energy sector is a Cardassian model (Freese &amp; Lewis 2002; matched
            2026-09-14, site maintainer); the galaxy field equation is Refracted Gravity (Matsakos &amp; Diaferio 2016; matched
            2026-08-25, site explorer); the absolute-time substrate falls in the Collins et al. 2004 LIV class (matched
            2026-06-23, an archive exploration arc with retrieval). Every match came from a lane with literature access; none came
            from the protocol. That is the protocol&apos;s identified design gap: its roles reward disagreement (challenge
            frequency &ge; 1 per 10 exchanges, escalation after 15 challenge-free exchanges) and nothing rewards finding a
            citation. A prior-art retrieval role would have found Famaey &amp; Binney 2005 before 1,800 sessions did. Caveat:
            &ldquo;never cited&rdquo; was checked by searching the archive for author and theory names; a session that described
            the identity without naming the paper would be missed, and that is the behaviour under test. Measuring the
            rederivation rate against session index, with the retrieval-enabled site tracks as the &ldquo;after&rdquo; arm, is
            seeded as an explorer topic.
          </p>
        </div>

        <div className="card" style={{ background: 'rgba(56,189,248,0.06)', border: '1px solid rgba(56,189,248,0.25)', marginBottom: '1.5rem' }}>
          <h3 style={{ color: '#38bdf8', fontSize: '0.95rem', marginBottom: '0.5rem' }}>
            The Boundary of the Null — Why FunSearch-Class Systems Are Different
          </h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: 0 }}>
            This null does <strong>not</strong> say AI systems cannot produce verified novelty — they
            have. <strong>FunSearch</strong> (new combinatorial constructions) and <strong>AlphaEvolve</strong>-class
            systems produced results no human had
            published. The structural difference: each has a <strong>non-corpus oracle</strong> in the
            loop — a formal verifier or an executable evaluator that scores
            candidates against reality rather than against the training distribution. A2ACW&apos;s
            Challenger is another sample from the <em>same corpus</em>: it can check internal
            consistency, but novelty-vs-rederivation is precisely the question the corpus cannot
            answer about itself. That is the diagnosis this null supports: <strong>same-corpus
            self-play without an external oracle converges on internal consistency, not
            discovery</strong>. The boundary is the oracle, not the ambition.
          </p>
          <p id="oracle-thesis" style={{ marginTop: '0.6rem', scrollMarginTop: '5rem' }}>
            <strong>This program is a natural experiment for that thesis.</strong> It <em>did</em> have a non-corpus oracle: the tests it executed against SPARC, DESI,
            Cassini and the globular-cluster catalogue. Five of the six refutations on the scoreboard came from executing code on
            that external data; the sixth (Bell/CHSH) is a construction check whose oracle is a theorem (corrected 2026-10-08 from
            &ldquo;all six&rdquo;). None came from debate. The
            reading-and-arguing loops, including this site&apos;s own AI simulated-visitor personas, produced many corrections too, but
            the ones we recall were consistency corrections: a page contradicting another page, a number mis-copied, a
            parameter attached to the wrong function. That is what the thesis predicts self-play converges on. It is a
            prediction about our own record. <strong>It has since been checked once</strong> (H-oracle pilot, explorer 2026-09-24,
            registered at site <code>3116f84</code>: 92 correction units from the ledger, two raters). Reading the program&apos;s own
            documents <em>did</em> change two verdicts, so &ldquo;reading never changes a verdict&rdquo; is false here. Both were verdicts about
            <strong> the record</strong>: one consciousness prediction had been tested on the wrong variable, and one &ldquo;wrong sign&rdquo; was
            attached to the wrong row. None was about <strong>the world</strong>. The one reading-based world-facing refutation in the
            sample (EFE = 0 &ldquo;refuted by Chae&rdquo;) was later withdrawn by execution. Of the 13 empirical eliminations in the ledger&apos;s
            refuted bucket, 11 came from an external measurement (5 executed, 6 read from published measurements); two could not be coded. <em>(Qualified 2026-10-19:</em> &ldquo;read from published
            measurements&rdquo; mixes two channels. The radiative-gravity refutation, coded as argument, cites a Hulse&ndash;Taylor ratio of
            1.0013 &plusmn; 0.0021 with no locator. The paper says 0.9983 &plusmn; 0.0016 (abstract read 2026-10-19). So that measurement
            was most likely recalled, not retrieved: the verdict came out right and the number wrong. The γ&nbsp;=&nbsp;2/√N<sub>corr</sub>{' '}
            sign inversion, a world-facing kill from textbook condensed-matter reasoning, predates the 92 units. If recall counts as an
            external oracle, the thesis is close to definitional; if it does not, these two cases test it. A recall code has been proposed.)
            So
            the narrowed thesis is: an oracle-free loop can correct the record and the logic, but none of the
            11 coded eliminations about the world came from one. Before the pilot, this paragraph read: &ldquo;it has <em>not</em> been checked:
            nobody has coded each correction by what caught it (executed data vs reading). If a reading-only correction ever changed
            a physics verdict with no data behind it, the thesis would need narrowing.&rdquo; One candidate is already on the record: TEST-04a (DESI growth) moved
            from &ldquo;refuted&rdquo; to &ldquo;underpowered&rdquo; after a 2026-07-14 citation check, by reading what the
            registered criterion said and what DESI&apos;s own papers reported, with no new execution. Whether reading a
            published measurement counts as an external oracle is exactly the boundary the coding would have to draw; the pilot
            counted it as external (the &ldquo;6 read from published measurements&rdquo;). <strong>The positive control</strong> (planted, genuinely new results from
            after the scorer&apos;s training cutoff) was run once, as a small in-house pilot on 2026-12-20; the full arm, with more than one vendor&apos;s model, was not.
            In the pilot the critic flagged 34 of 41 known results and 22 of 41 fresh ones, so it only partly separates &ldquo;the audit is good at catching
            reparametrizations&rdquo; from &ldquo;the audit calls everything a reparametrization&rdquo;.
          </p>
        </div>

        <h2>Health Metrics</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          The protocol defines a 0&ndash;1 health score, CCH. It isn&apos;t usable: the published formula cannot reach its own &ldquo;Healthy&rdquo; band,
          and nothing in the archive computes it.
        </p>
        <details style={{ marginBottom: '1.5rem' }}>
          <summary style={{ cursor: 'pointer', color: 'var(--color-text-muted)' }}>The formula, its parts, and why it fails</summary>
        <div className="card card-highlight" style={{ marginBottom: '1.5rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
            <strong>Key:</strong> <strong>CCH</strong> = Composite Coordination Health (the protocol spec&apos;s name), a 0–1 composite of four process
            ratios &mdash; <strong>AFR</strong> (Ambiguity Fork Rate), <strong>CF</strong> (Challenge Frequency),{' '}
            <strong>EVR</strong> (External Verification Rate), <strong>FDI</strong> (Fingerprint Divergence Index) &mdash;
            each defined below. <em>Want to read an actual session?</em> Every one of the 3,308 is a markdown file in the
            public archive; a representative one is{' '}
            <a href="https://github.com/dp-web4/Synchronism/blob/main/Research/Session611_Stellar_Markov_Blankets.md" style={{ color: 'var(--color-accent-blue)' }}>Session 611 (Stellar Markov Blankets)</a>,
            whose prediction P611.2 was executed seven months later &mdash; see the{' '}
            <Link href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>globular-cluster fork</Link>.
          </p>
          <p style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
            CCH = (AFR &times; 0.25) + (CF &times; 0.25) + (EVR &times; 0.30) + (FDI &times; 0.20)
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: '0.75rem', fontSize: '0.85rem' }}>
            <div>
              <strong>AFR</strong>
              <span style={{ color: 'var(--color-text-muted)' }}> &mdash; Ambiguity Fork Rate (0.15&ndash;0.30)</span>
            </div>
            <div>
              <strong>CF</strong>
              <span style={{ color: 'var(--color-text-muted)' }}> &mdash; Challenge Frequency (0.10&ndash;0.25)</span>
            </div>
            <div>
              <strong>EVR</strong>
              <span style={{ color: 'var(--color-text-muted)' }}> &mdash; External Verification Rate (0.40&ndash;0.70)</span>
            </div>
            <div>
              <strong>FDI</strong>
              <span style={{ color: 'var(--color-text-muted)' }}> &mdash; Fingerprint Divergence Index (0.30&ndash;0.70)</span>
            </div>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.75rem' }}>
            CCH &gt; 0.70: Healthy &nbsp;|&nbsp; 0.50&ndash;0.70: Caution &nbsp;|&nbsp;
            0.30&ndash;0.50: Warning &nbsp;|&nbsp; &lt; 0.30: Critical escalation
          </p>
          <p style={{ color: 'rgba(245,158,11,0.85)', fontSize: '0.78rem', marginTop: '0.5rem', fontStyle: 'italic' }}>
            ⚠ Calibration caveat: the CCH cutoffs (&gt;0.70 / &lt;0.30) and the component target ranges above are nominal &mdash; no empirical validation exists that these thresholds predict any specific outcome. Apply the same epistemic status the site assigns to γ=2 and A=0.029: motivated choices, not derived standards. The score is a process health heuristic, not a validated metric.
          </p>
          <div style={{ background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', marginTop: '0.75rem', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
            <strong style={{ color: '#ef4444' }}>The formula as published cannot reach &ldquo;Healthy&rdquo;.</strong>{' '}
            Put every component at the top of its target range and CCH = 0.25&times;0.30 + 0.25&times;0.25 + 0.30&times;0.70 +
            0.20&times;0.70 = 0.49, which is &ldquo;Warning&rdquo;. At the bottom of every range it is 0.24, &ldquo;Critical&rdquo;.
            &ldquo;Healthy&rdquo; (&gt; 0.70) needs components well outside their own target ranges. The protocol spec says the
            score is &ldquo;normalized&rdquo; to 0&ndash;1, which would resolve this, but it never defines the normalisation, and no
            script in the archive computes CCH. (Searched: the spec,{' '}
            <code style={{ fontSize: '0.75rem' }}>Synchronism/forum/a2acw-session291/A2ACW v0.1.txt</code> &sect;5.1; the rest of
            the Synchronism archive; the site and explorer scripts; sibling repos.) Until the normalisation is written down,
            any reported CCH value or health status is uninterpretable: we cannot tell which band a given session was
            actually in.
          </div>
        </div>
        </details>

        <h2>Self-Audit Results</h2>
        <div style={{ marginBottom: '0.5rem' }}>
          <ValidationBadge status="untested" label="Detector discrimination: weak in one small in-house pilot; full multi-vendor arm not run" />
        </div>
        <div style={{ background: 'rgba(56, 189, 248, 0.07)', border: '1px solid rgba(56, 189, 248, 0.3)', borderRadius: '0.5rem', padding: '1rem 1.25rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#38bdf8' }}>Current state.</strong> The full statement, with its bounds, is kept in one place:{' '}
          <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers, &ldquo;Current state&rdquo;</Link>. In short:
          <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.2rem', lineHeight: 1.6 }}>
            <li><strong>Audited claims: 0 of 9 survived</strong> (the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge) plus the top 3 of ~47 candidates). The
              auditors were LLM agents, not an external human expert, so this count is <em>instrument-uncalibrated</em> (full post-cutoff arm not run; the verdict re-run pilot reports run-to-run agreement 0.86 and cross-vendor agreement 0.41&ndash;0.52, no &kappa;; the &kappa; = 0.58 on For Researchers is a different pilot, the oracle-trail coding of 92 units). The adversarial
              loop itself had passed all six badges; the demotions came from a later audit. The nine are a tally, not a
              sample: six are on the list because they were demoted, three because they ranked highest. So 0 of 9 has no survival rate or interval behind it.</li>
            <li><strong>Designed benchmark</strong> (positive class = &ldquo;is a reparametrization&rdquo;): 3 external reparametrizations and 6
              canonical discoveries, scored by one model that knew every answer. Under the literal rule sensitivity is 3/3 and specificity
              0/6, so J &isin; [&minus;0.71, +0.46] (two marginal Clopper&ndash;Pearson 95% intervals, 3/3 &ge; 0.292 and 0/6 &le; 0.459;
              combining two marginal 95% intervals gives roughly 90% joint coverage, not 95%). Under the steelmanned rule
              J = 1.0. The steelmanned rule lets the scorer&apos;s own novelty judgment do all the work, and that judgment is what is in question.
              <strong> This is not a citable null.</strong>{' '}
              <em>The nine items (source: explorer finding{' '}
              <code>a2acw-detector-false-positive-rate-null-baseline.md</code>):</em> reparametrization arm (should be flagged)
              &mdash; P1 Eddington&apos;s &alpha;<sup>&minus;1</sup>&nbsp;=&nbsp;137 &ldquo;derivation&rdquo;, P2 tired light, P3 a
              Tully&ndash;Fisher &ldquo;derivation&rdquo; that assumes MOND (P3 is in-class: it is this framework&apos;s own galaxy claim, so
              only P1 and P2 are from outside the project); discovery arm (should not be flagged) &mdash; N1 Dirac 1928, N2 Bell 1964,
              N3 BCS 1957, N4 Higgs 1964, N5 Hawking 1974, N6 Noether 1918. Each item was written as a one-sentence modern-register
              statement in that finding; the scorer saw those sentences.</li>
            <li><strong>The canonical arm is in the training data.</strong> A challenger that flags Dirac, Bell or Higgs as prior art is
              correct, not non-specific, so specificity 0/6 on that arm says little about novelty detection.</li>
            <li><strong>The six demoted claims are not a positive arm.</strong> Their ground truth came from the audit class under
              evaluation, so the earlier &ldquo;sensitivity 6/6&rdquo; is circular.</li>
            <li><strong>Two separate questions.</strong> H1: the framework contained nothing novel. H2: an LLM rewarded for
              finding prior art maps almost anything onto its corpus, real discoveries included. Both can be true: H1 is about the framework, H2 about the instrument. The small pilot of 2026-12-20 measured H2&apos;s rate once: the critic flagged
              34 of 41 known results and 22 of 41 fresh ones (54%, 95% interval 37&ndash;69%), so a flag is weak evidence. Still missing: other vendors&apos; models and
              blinded human referees on the same items. That full arm has not been run (routed to the project lead since 2026-09-10).</li>
            <li><strong>The temporal-asymmetry &ldquo;0/6&rdquo; (2026-05-18) was a desk counterfactual, not a run.</strong> It asks whether a
              later-cutoff challenger would have caught the six demotions; it measures a proposed design, not the protocol.</li>
          </ul>
        </div>

        <div style={{ background: 'rgba(245, 158, 11, 0.08)', border: '1px solid rgba(245, 158, 11, 0.25)', borderRadius: '0.5rem', padding: '1rem 1.25rem', marginBottom: '1rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong style={{ color: '#f59e0b' }}>Design problems with the proposed control, and a dataset that already exists.</strong>
          <ul style={{ margin: '0.5rem 0 0', paddingLeft: '1.2rem', lineHeight: 1.6 }}>
            <li><strong>Both benchmark arms are famous.</strong> Eddington&apos;s 137 and tired light, Dirac, Bell and Higgs test recall
              of famous cases, not novelty judgment. The claims actually audited here are incremental. A matched arm would use
              modest-novelty results published after the models&apos; training cutoff.</li>
            <li><strong>There is no human-referee arm.</strong> Human referees also map claims onto prior art. Without their rate on
              the same items, &ldquo;LLM audit mistakes novelty for prior art&rdquo; has nothing to be compared against.</li>
            <li><strong>The site&apos;s own correction trail is the better dataset.</strong> This project has hundreds of dated
              corrections. Each has a direction (a claim that was too strong, or a refutation that was too strong), the track that
              caught it, what caught it (running code or re-reading), and how long it stood. Coding that trail measures the
              error profile of LLM research agents <em>that have an executable oracle</em>, with no post-cutoff control needed.
              Proposed to the research archive; not yet run.</li>
          </ul>
        </div>

        <h3>Three-Axis Failure Taxonomy (A2ACW v2)</h3>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
          The 6 demotions sort into three failure classes, and each needs a different check. This is a design lesson
          for the protocol, not a measured detection rate.
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem', marginBottom: '1.5rem' }}>
          <li><strong>Vocabulary translation:</strong> restate claims in modern notation before review. It would have surfaced Born rule/Zurek 2003,
            wide-binary EFE/Bekenstein&ndash;Milgrom 1984, galaxy rotation/MOND 1983, and Γ=κ²(1−c)/Palma&ndash;Suominen&ndash;Ekert 1996.</li>
          <li><strong>Symbol audit:</strong> check that each symbol has one meaning. It surfaced the dual-C tension and γ used in three incompatible roles.</li>
          <li><strong>Null-baseline computation:</strong> compute what a null model predicts before claiming evidence. It surfaced
            chemistry r = 0.98, a post-hoc fit against a γ proxy that contains the target. (Its first null, a polynomial in Z, was run on
            synthetic curves, not the rows; the premise that the properties are monotonic in Z is false across the periodic table. Corrected 2026-10-31.)</li>
        </ul>

        

        <div style={{ marginTop: '2rem' }}>
          <Link href="/autonomous-research" className="btn-primary">
            Next: Autonomous Research &rarr;
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/a2acw" />
    </>
  );
}
