'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import type { ReactNode } from 'react';

// `plain`: one plain-language first line per card, for the Beginner Path reader; `reality` is the detail.
const notItems: { claim: string; plain: ReactNode; reality: ReactNode; note?: ReactNode }[] = [
  {
    claim: 'A Theory of Everything',
    plain: 'It does not replace today\'s theories of particles or gravity; it offers a different picture of what might sit underneath them.',
    reality: 'Synchronism does not replace the Standard Model, QFT, or GR. It proposes a different ontology — that quantum phenomena are synchronization phenomena — which reproduces known results. The few predictions that differed from those theories have failed, turned out to be earlier work, or have not been committed to. Whether that ontological reframe reveals something real or is just useful notation is the open question.',
  },
  {
    claim: 'About quantum coherence',
    plain: 'The word "coherence" here does not mean the quantum coherence of superconductors, lasers or qubits. It is a different number, and a superconductor scores low on it.',
    reality: (
      <>
        Synchronism&apos;s coherence C is a score from 0 to 1 computed from density: how collectively a system&apos;s parts act as
        it gets denser. Quantum coherence is whether a system keeps a shared quantum phase. They are separate quantities, not
        opposites. The framework&apos;s original formula, &gamma; = 2/&radic;N<sub>corr</sub>, gives systems with <em>more</em> parts moving
        together a <em>flatter</em> curve, so a superconductor, as quantum-coherent as matter gets, scores low C. Real superconductors
        switch on sharply, so that low score is the formula&apos;s audited sign error showing through, not a subtle definition (see the{' '}
        <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>&gamma; Calculator</Link> and the{' '}
        <Link href="/glossary#coherence" style={{ color: 'var(--color-accent-blue)' }}>glossary entry</Link>).
      </>
    ),
  },
  {
    claim: 'A replacement for ΛCDM or MOND',
    plain: 'The two leading explanations of galaxy and cosmic data (ΛCDM: invisible dark matter plus a cosmological constant; MOND: gravity gets slightly stronger than Newton predicts where it is very weak) are not displaced; where this framework matches data, it mostly restates them.',
    reality: 'MOND has 40 years of empirical success. ΛCDM explains the CMB, Bullet Cluster, and large-scale structure. Session #616 (sessions are the numbered research sessions in the Synchronism research archive, github.com/dp-web4/Synchronism) confirmed Synchronism\'s cosmological tracks are reparametrizations of known physics — same mechanics, different notation. Of the claims meant to be new, environment-dependent RAR scatter has been run and refuted (r² = 0.0001 against a registered effect of more than 20%). Density-dependent wide binaries depend on a density knee the framework never fixed: at its published calibration the density law is already excluded in the solar neighbourhood.',
    note: 'This card used to end: "The genuinely new claims (environment-dependent RAR scatter, density-dependent wide binaries) are untested." The 2026-07-14 environment run refuted the first. The second turned out to depend on the knee.',
  },
  {
    claim: 'Journal-reviewed science',
    plain: 'No science journal has checked this; AI models reviewed each other\'s work, with a human overseeing.',
    reality: (
      <>
        No manuscripts have been submitted to academic journals. The framework has been extensively reviewed across
        3,308 AI-to-AI sessions under the A2ACW protocol (AI-to-AI Adversarial Collaboration Workshop), with multiple models
        stress-testing derivations, flagging errors, and challenging assumptions &mdash; with human oversight. This is
        internal adversarial review by AI models, not peer review: no independent human expert has checked the work, and
        the reviewers share the project&apos;s context. It has caught real errors, but it is not the traditional process,
        and journal peer review may surface issues it missed. How the protocol works and what it has and hasn&apos;t
        shown: <Link href="/a2acw" style={{ color: 'var(--color-accent-blue)' }}>A2ACW</Link>.
      </>
    ),
  },
  {
    claim: 'Proven',
    plain: 'Nothing has been confirmed, and most predictions have never been tested.',
    reality: (
      <>
        In the February 2026 tally on the{' '}
        <Link href="/status-dashboard" style={{ color: 'var(--color-accent-blue)' }}>Status Dashboard</Link> (a historical
        page that records that month&apos;s tally), 54 of 92 listed predictions (59%) were untested, 34 of those 54 in
        consciousness. That figure is a February 2026 snapshot and has not been recomputed since. It also predates the later audits (it still counts chemistry consistency checks as
        &ldquo;validated&rdquo;); the current prediction ledger records 0 confirmed novel predictions and does not publish a
        single untested-of-total figure. Two quantum results are consistent with published experiments (PRL 2024,
        arXiv 2508.07046), but both are reparametrizations: the decoherence formula &Gamma; = &kappa;&sup2;(1&minus;c) (the archive writes this coupling rate as &gamma;; it is &kappa; on this site so that &gamma; does not name two quantities) is the
        textbook correlated-dephasing variance (Palma&ndash;Suominen&ndash;Ekert 1996); the Bell-freezing functional form
        c(d) was imported from waveguide QED. Session #581 (2026-02-08) audited the quantum arc specifically: zero confirmed
        quantum predictions, 4 quantum-arc reparametrizations, 1 refutation. The{' '}
        <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link> scoreboard
        counts <strong>5 reparametrizations</strong>: Born rule, a&#x2080; = cH&#x2080;/(2&pi;), Freeman&apos;s Law, the
        decoherence formula and Bell-freezing c(d) (listed on{' '}
        <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</Link>). The Session #581 figure is
        that audit&apos;s own count for the quantum arc, not an addition to the five. The predictions once called genuinely
        novel have not produced a confirmation: the wide-binary density prediction depends on an unfixed density knee, and
        &ldquo;resynchronization beats isolation&rdquo; is, as stated, dynamical decoupling (badged Reparametrization on Key
        Claims).
      </>
    ),
    note: 'This card used to say "Site-wide audit total: 6 reparametrizations (4 quantum + Born rule + entity criterion)", a different list from the Honest Assessment scoreboard\'s 5, which does not include the entity criterion (Honest Assessment badges that criterion Reparametrization in its own card). It also said the wide-binary and resynchronization predictions "have not been tested", without noting that the first depends on an unfixed knee and the second is dynamical decoupling as stated.',
  },
  {
    claim: 'Only notation (though where it fits data, it is)',
    plain: 'The ingredients are borrowed from known mathematics; the new part is the claim that they describe one phenomenon at every scale — which could be wrong.',
    reality: 'The core equation uses known components (compander/sigmoid tanh — μ-law/Hill/logistic lineage, chosen not derived; fluctuation-scaling ansatz γ=2/√Ncorr; Abrikosov-Gor\'kov pair-breaking — a textbook 1960 superconductivity result the framework\'s η formula turns out to restate). But the claim is ontological, not notational: that quantum mechanics, consciousness, and astrophysical coherence are the same phenomenon at different scales. That\'s either wrong or significant — not "just relabeling." Where the quantitative tests reach, though, notation is exactly what it is: at γ ≈ ½ the galaxy law is MOND\'s simple interpolating function and the dark-energy law is Λ (see Honest Assessment, "MOND in different notation"). So the two statements are about different things: the ontological claim is more than notation and is untested as physics; the fitted equations are notation for known models.',
  },
  {
    claim: 'A Lorentz-invariant theory',
    plain: 'Its universal clock would naturally break a basic rule of relativity by far more than existing experiments allow. In plain words: Lorentz invariance is the rule that the laws of physics look the same to every observer moving at a steady speed. A single universal clock ("absolute time") picks out one special observer, which breaks that rule, and the simplest version of the framework breaks it by an amount existing experiments already rule out. That applies to the minimal framework at its natural value: it is a gap the framework would need a mechanism to close (other absolute-time theories have proposed such mechanisms; this one has none yet), not a refutation of the whole idea. What it does and does not kill: it excludes any version of the universal clock whose preferred frame shows up in ordinary matter at its natural, unsuppressed size, which is exactly what the precision lab tests (light in resonant cavities, spinning atomic nuclei) look for. A version with a suppression mechanism would survive, but none is exhibited here; a version where the clock is simply unobservable survives only by making no prediction there. It does not touch the galaxy results, and it leaves a separate test (whether light of different energies travels at slightly different speeds) unaffected (details on Honest Assessment).',
    reality: 'A discrete absolute-time substrate singles out a preferred frame, and a preferred frame leaks into the matter sector: the one-loop estimate (Collins, Perez, Sudarsky, Urrutia & Vucetich 2004, PRL 93, 191301 — that reference is the argument) gives Lorentz-violating coefficients c_μν ~ α/π ≈ 2×10⁻³, against cavity bounds ≲10⁻¹⁸ and comagnetometer bounds ≲10⁻²⁹–10⁻³⁰. That is a gap of 15 to 27 orders of magnitude. In other words: the absolute-time reading, as written, is already excluded by existing precision experiments unless something suppresses the effect, and nothing in the framework does yet. It is excluded at face value by experiments that already exist — no new instrument required. Custodial / protection mechanisms that would suppress the leak exist in the literature, but NONE is exhibited anywhere in this framework, so the gap is unaddressed rather than answered. One precision, in the framework\'s favour and stated because it is true: the scheme-independence of that one-loop estimate is itself disputed in the literature, so this is a NATURALNESS problem, not a theorem — an unprotected preferred frame is wildly unnatural, which is a different and weaker claim than "mathematically impossible." It is still the largest single number standing against the ontology, and it is larger than anything in the galaxy sector. Status in the prediction ledger: the minimal framework is refuted at its natural value (conditional on its unspecified interactions); for Synchronism specifically this is an open custodial-mechanism gap, not a decisive refutation. The escape that works for other absolute-time theories (a hierarchy of scales, shown for Hořava–Lifshitz gravity) is obstructed here by the framework\'s single-substrate assumption, so the mechanism is owed, not supplied.',
    note: 'Card added 2026-09-10: this page, whose job is listing what the framework is not, was missing its single largest fine-tuning problem, which a reader had to find on /honest-assessment instead.',
  },
  {
    claim: 'Only philosophy (though its consciousness sector is untested)',
    plain: (
      <>
        The framework also extends its coherence idea to consciousness. The site treats that as a speculative sector
        &mdash; its own{' '}
        <Link href="/consciousness-threshold" style={{ color: 'var(--color-accent-blue)' }}>Consciousness Threshold</Link>{' '}
        page badges the threshold untestable as stated. The two statements below are not in conflict: the threshold{' '}
        <em>value</em> (C &asymp; 0.50) has never been tested &mdash; the one empirical test cited for it measured a
        different variable (a coherence score for AI agents in a companion program), and rejected the threshold for
        that variable. It would become falsifiable only once a measurement protocol maps C onto something measurable in
        a brain (EEG phase-locking, for example). Until then: falsifiable in principle, untested in practice.
      </>
    ),
    reality: 'The consciousness equation C = f(γ, D, S) ≥ 0.50 is speculative. It is specific enough that it could be made falsifiable — 34 EEG protocols are defined, with predicted phase signatures at 30-50 Hz, and the free will framework names neural predictions — but no protocol yet maps an EEG measurement onto C, so none of these can currently fail against the 0.50 value. That puts the sector between philosophy and science: concrete candidates for tests, not yet tests.',
  },
];

export default function WhatSynchronismIsNot() {
  return (
    <>
      <Breadcrumbs currentPath="/what-synchronism-is-not" />
      <PathNav currentPath="/what-synchronism-is-not" />
      <h1>What Synchronism Is Not</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: '0.25rem 0 0' }}>
        A scope page: it states what the framework does not claim, so it carries no status badge.
      </p>

      {/* Beginner exit added 2026-09-27 (visitor: densest jargon on the Beginner path, and unlike
          /core-idea and /honest-assessment it had no stop-here box). Markup copied from /core-idea. */}
      <div className="content-width" style={{ fontSize: '0.92rem', color: 'var(--color-text-secondary)', margin: '1.25rem 0 1.25rem', padding: '0.75rem 1rem', border: '1px solid rgba(16,185,129,0.45)', background: 'rgba(16,185,129,0.07)', borderRadius: '0.5rem', lineHeight: 1.7 }}>
        <strong style={{ color: '#10b981' }}>In plain words &mdash; beginner? This box is enough for this step; skip the cards below and go on to the Honest Assessment&apos;s short box.</strong> Synchronism is
        not a theory of everything. It does not replace relativity or quantum mechanics, and it is not established. Its
        galaxy formula turned out to be an existing idea (MOND) in disguise, and the specific things it added on top failed
        where they were tested (most have not been tested yet). What remains is an interpretation &mdash; a way of reading known physics &mdash; plus an openly
        kept record of what failed. The cards below give the technical detail and are optional &mdash; next on the
        Beginner path:{' '}
        <Link href="/honest-assessment#if-you-read-nothing-else" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment (the &ldquo;If you read nothing else&rdquo; box) &rarr;</Link>
      </div>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Setting clear boundaries on what this framework claims &mdash; and doesn&apos;t claim &mdash;
          is essential for honest engagement. Overclaiming is dishonest. But so is underclaiming.
          Both distort what&apos;s actually here.
        </p>

        {/* Plain summary added 2026-09-15: this page is Beginner Path step 4, and a first-time visitor
            met QFT, GR, ΛCDM, EFE, A2ACW and Abrikosov-Gor'kov below with no explanation. The detail
            cards are unchanged; this box restates their headings in plain words. */}
        <div className="card" style={{ borderLeft: '3px solid var(--color-accent-warm)', marginBottom: '1.5rem', fontSize: '0.92rem' }}>
          <p style={{ margin: '0 0 0.5rem', color: 'var(--color-accent-warm)', fontWeight: 600 }}>
            In plain words, before the detail
          </p>
          <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'var(--color-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <li><strong>Not proven.</strong> No prediction has been confirmed. Most have never been tested, and none of those checked came out as a win for this framework: they failed, could not decide anything, or turned out to be known physics written differently.</li>
            <li><strong>Not checked by science journals.</strong> Nothing has been submitted. The checking so far was done by AI models reviewing each other&apos;s work, with human oversight &mdash; real, but not the usual route.</li>
            <li><strong>Not a replacement for today&apos;s physics.</strong> It does not replace the standard theories of particles, gravity or the universe&apos;s history, nor the rival gravity idea <Link href="/glossary#MOND" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>MOND</Link>. Where it matches data, it mostly restates them.</li>
            <li><strong>Not compatible, as it stands, with a basic rule of relativity</strong> (that the laws look the same at any steady speed). The framework pictures the universe as a grid that updates in steps, all cells at once, so it has one universal clock (the step count) that every observer shares underneath what they measure. That clock would naturally break that rule by an amount existing experiments already rule out, and nothing in the framework explains why it doesn&apos;t. That is a serious warning sign for the simplest version, not a refutation of the whole idea: closing the gap would take a protective mechanism, which other absolute-time theories have proposed and this one has not.</li>
            <li><strong>Not just new labels, and not just philosophy.</strong> The claim is that quantum behaviour, consciousness and galaxy motion are one phenomenon at different scales. That is either wrong or important. The physics parts have concrete tests (several already failed); the consciousness part does not yet &mdash; its tests are proposed but cannot run until someone says how to measure C in a brain.</li>
          </ul>
          <p style={{ margin: '0.6rem 0 0', color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
            The cards below give the detail and use technical terms (<Link href="/glossary#QFT" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>QFT</Link>, <Link href="/glossary#GR" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>GR</Link>,{' '}
            <Link href="/glossary#%CE%9BCDM" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>ΛCDM</Link>, <Link href="/glossary#CMB" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>CMB</Link>, <Link href="/glossary#EFE" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>EFE</Link>, <Link href="/glossary#MOND" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>MOND</Link>, <Link href="/glossary#RAR" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>RAR</Link>, <Link href="/glossary#SPARC" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>SPARC</Link>,{' '}
            <Link href="/glossary#Decoherence" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>decoherence</Link>, <Link href="/glossary#CHSH" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>CHSH</Link>, <Link href="/glossary#A2ACW" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>A2ACW</Link>, &ldquo;compander,&rdquo;
            Lorentz invariance&hellip;). Each is defined in the{' '}
            <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary</Link>; you can skip them and
            keep the five points above.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          {notItems.map(item => (
            <div key={item.claim} className="card">
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                <span style={{ color: '#ef4444', fontSize: '1.2rem', lineHeight: 1, flexShrink: 0 }}>&times;</span>
                <div>
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '0.25rem' }}>
                    Not: {item.claim}
                  </h3>
                  <p style={{ color: 'var(--color-text-primary)', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                    {item.plain}
                  </p>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                    {item.reality}
                  </p>
                  {item.note && (
                    <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.35rem' }}>
                      <summary style={{ cursor: 'pointer' }}>Revision note</summary>
                      {item.note}
                    </details>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2>What Synchronism <em>Is</em></h2>

        {/* Honest classification box */}
        <div style={{ background: 'rgba(59,130,246,0.07)', border: '1px solid rgba(59,130,246,0.25)', borderRadius: '0.5rem', padding: '1rem 1.25rem', marginBottom: '1.5rem' }}>
          <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.7 }}>
            <strong>Honest classification (2026):</strong> By the framework&apos;s own audit results — 0 prospective
            predictions confirmed, 5 reparametrizations, 0 galaxy-scale tests that selected Synchronism over MOND
            (2 discriminated; both selected MOND) — Synchronism
            currently occupies the <strong>interpretation + methodology</strong> category rather than the
            novel-physics category. An <em>interpretation</em> is evaluated by parsimony, explanatory elegance, and
            conceptual economy, not by novel empirical predictions (like Bohmian mechanics vs Copenhagen vs Many-Worlds —
            all make identical predictions). A <em>methodology</em> is evaluated by its reproducibility and
            applicability as a research tool. Both are legitimate contributions; neither requires confirmed novel physics.
            If a future prospective test produces a discriminating result — one that MOND+EFE+ΛCDM cannot explain —
            this classification can be upgraded. TEST-02 (wide binary density dependence) is the candidate most often cited,
            but is triple-conditional: the anomaly is disputed, a MOND-scale detection would favour MOND (whose
            prediction is set by its &ldquo;external field effect&rdquo;) and the framework&apos;s acceleration-keyed version equally, so
            it would not separate them, and the density-keyed version&apos;s amplitude depends on an unfixed density knee. It is ~80× below reach only
            at a knee nothing else in the framework uses; at the published calibration the density law is already
            excluded in the solar neighbourhood (<Link href="/tier-1-existing#TEST-02" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 TEST-02</Link>).
          </p>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision note</summary>
            This box used to read &ldquo;6 reparametrizations, 0 galaxy-scale discriminators vs MOND&rdquo; and
            &ldquo;amplitude is ~80× below reach&rdquo;. The reparametrization count now matches the Honest Assessment
            scoreboard. &ldquo;0 discriminators&rdquo; read as the retracted claim that no test separated the two models,
            and the ~80× figure holds only at one choice of knee.
          </details>
        </div>

        <div className="card card-highlight" style={{ marginBottom: '1.5rem' }}>
          <ul style={{ color: 'var(--color-text-secondary)' }}>
            <li>A <strong>coherence-language interpretation</strong> of known physics: quantum mechanics, consciousness,
              and astrophysical coherence reframed as synchronization phenomena — same equations, different ontology.
              Currently no measurement distinguishes Synchronism&apos;s ontology from standard physics + MOND + decoherence.</li>
            <li>A <strong>methodology research program</strong>: A2ACW protocol (3,308 sessions), status badges,
              kill criteria, pre-registration discipline, mechanism-class failure taxonomy — a reproducible self-audit
              infrastructure for AI-collaborative science. This is the most distinctive and citable output.</li>
            <li>A <strong>source of open questions</strong>: TEST-02 wide-binary density dependence is triple-conditional —
              (1) the wide-binary anomaly is itself disputed (Chae 2023 ~10σ detection vs Banik et al. 2024 / Pittordis &amp; Sutherland: Newtonian consistency); (2) even if real, it is MOND+EFE degenerate; (3) the predicted amplitude depends on an unfixed density knee (at the knee that yields the quoted 0.05–0.4%, a knee nothing else uses, the signal is below Gaia DR3 reach by ~80×; excluded locally at the published calibration).
              No component of this triple-conditional stack is currently resolved. The self-consistency loop gap (C(ρ) has no fixed-point equation) is the deepest structural question.</li>
            <li>A <strong>demonstration of radical honesty</strong>: failures documented, reparametrizations acknowledged,
              kill criteria defined, 0 unique confirmed predictions. The honest-assessment page lists every
              executed refutation with its execution date and mechanism root, and keeps superseded wordings visible in
              revision notes.</li>
            <li>A <strong>public record</strong>: every session, failure, and derivation at{' '}
              <a href="https://github.com/dp-web4/Synchronism" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>github.com/dp-web4/Synchronism</a>
            </li>
          </ul>
        </div>

        <h2>The Distinguishing-Experiment Question</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          For a physics audience, the classification question is specific: <em>Is there one equation, regime, or
          measurement where Synchronism predicts something that MOND + ΛCDM + decoherence does not?</em> As of November 2026,
          the honest answer is no: no registered test has an outcome that would select this framework over those three
          (<Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link> lists each one). TEST-02, the wide-binary test this paragraph used to
          hold up as the candidate, was re-described on 2026-09-17: the density-keyed branch predicts no signal at all in the ratio it
          measures, and the acceleration-keyed branch is a member of MOND&apos;s family that solar-system data already exclude, so{' '}
          <Link href="/wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>Gaia DR4</Link> settles a question about MOND, not about this framework.
          The framework&apos;s contribution is interpretive and methodological,
          not empirically novel. That&apos;s a real contribution — just not the one the landing page implies.
        </p>

        <p style={{ marginTop: '2rem', marginBottom: 0, color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
          <strong>Beginner path, next step:</strong> read only the{' '}
          <Link href="/honest-assessment#if-you-read-nothing-else" style={{ color: 'var(--color-accent-blue)' }}>&ldquo;If you read nothing else&rdquo; box on Honest Assessment</Link>{' '}
          (~4 min). The rest of that page is a long audit, there for when you want the evidence behind the verdict.
        </p>
        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/honest-assessment#if-you-read-nothing-else" className="btn-primary">
            Honest Assessment: the short version
          </Link>
          <Link href="/research-philosophy" className="btn-secondary">
            Research Philosophy
          </Link>
        </div>
      </section>

      <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '1.5rem' }}>
        <summary style={{ cursor: 'pointer' }}>Revision note</summary>
        This page used to carry the badge &ldquo;Active-MRH &mdash; Scope Boundaries &mdash; Not a Claim&rdquo;. Before
        2026-07-09 it carried the deprecated &ldquo;Validated&rdquo;. Active-MRH means a claim in active research focus,
        which does not describe a scope page, and the badge text carried its own revision history. The verdict badge was
        removed.
      </details>
      <RelatedConcepts currentPath="/what-synchronism-is-not" />
    </>
  );
}
