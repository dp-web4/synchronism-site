'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PlainTerms from '@/components/PlainTerms';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';
import { TEST04A_BADGE, TEST04A_BADGE_LABEL, TEST04A_SIGMA_SENTENCE } from '@/lib/ledger';

export default function TestRecord() {
  return (
    <>
      <Breadcrumbs currentPath="/test-record" />
      <h1>Test Record</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.75rem', maxWidth: '65ch' }}>
        Every test that was run, and what failed, in full. This is the detail behind <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>, which has the short
        version and the count. It is written for readers who want to check the work.
      </p>
      <nav style={{ marginBottom: '2rem', maxWidth: '65ch', fontSize: '0.85rem' }} aria-label="Page contents">
        <strong style={{ color: 'var(--color-text-secondary)' }}>On this page:</strong>{' '}
        <a href="#what-was-tested" style={{ color: 'var(--color-accent-blue)' }}>What was tested</a> &middot;{' '}
        <a href="#what-failed" style={{ color: 'var(--color-accent-blue)' }}>What failed</a> &middot;{' '}
        <a href="#density-form-free-null" style={{ color: 'var(--color-accent-blue)' }}>Density adds nothing beyond g<sub>bar</sub></a> &middot;{' '}
        <a href="#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>Globular-cluster fork</a> &middot;{' '}
        <a href="#test04a" style={{ color: 'var(--color-accent-blue)' }}>TEST-04a (DESI growth)</a>
      </nav>

      {/* What Was Tested */}
      <section className="section">
        <h2 id="what-was-tested">What Was Tested</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          Analyses run with results. A kill-criterion-triggered result appears here, not under &ldquo;What Works&rdquo;
          &mdash; the heading reflects what was <em>attempted</em>, not what succeeded.
          The site-wide footer count (&ldquo;0 confirmed predictions &middot; 6 refutations&rdquo;, five of them on external data, recounted
          2026-07-30) covers executed refutations on two data types plus one simulation &mdash; astronomical: the RAR
          transition shape (&#x03B3;=2 pinned, &#x0394;BIC=+184 with Υ frozen and points as independent; with Υ free per law +46 by point and +2.7 by galaxy, about 2&sigma;), the BTFR slope (TEST-09, 2026-07-14: registered kill
          fired at B<sub>max</sub> = 1/&Omega;<sub>m</sub>, prediction 3.3&sigma; from the data; convention-dependent &mdash;
          the 2026-09-18 ceiling sweep finds it does not fire at the two baryon-budget ceilings, so its place in the
          count is pending the project lead; convention-free, B<sub>max</sub> &#8818; 5.3 is excluded), dwarf DM fractions (TEST-10 — class exclusion via SPARC&apos;s max
          observed DM fraction, 2026-07-15; the &ldquo;69% exceeds ceiling&rdquo; headline is convention-dependent,
          see the <Link href="/honest-assessment#verdict" style={{ color: 'var(--color-accent-blue)' }}>Verdict</Link>), and the registered environment run (r&sup2; = 0.0001 vs the
          registered &gt;20% claim, 2026-07-14); ephemeris: the Cassini/SPARC joint squeeze (TEST-25, 1.9&ndash;15&sigma; published for MOND&apos;s functions by mass model, 13.8&sigma; on the in-house instrument, calibrated footing,
          2026-07-23); and a simulation run, not laboratory data: the Bell/CHSH substrate test (Bet B1, refuted on both no-signaling arms).
          Through 2026-07-29 the count and its stated scope (&ldquo;external astronomical data&rdquo;) silently
          excluded the last two, both of which were already executed and badged Failed/Refuted elsewhere on the
          site &mdash; a scope word that happens to filter out only failures understates the audit rather than
          strengthening it, which is the opposite of this page&apos;s purpose. DESI TEST-04a is still
          deliberately <em>not</em> counted &mdash; the test as registered lacked the power to discriminate
         . Note what the count is not: none of these tests is <em>prospective</em> &mdash;
          every adjudication used data that existed before the criterion. The program&apos;s
          prospective-registration count remains 0.
        </p>

        <div className="card" style={{ borderLeft: '3px solid rgba(59,130,246,0.5)', marginBottom: '1rem' }} id="ledger-classification">
          <h3 style={{ marginTop: 0, fontSize: '1rem' }}>What the six actually refute</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>
            The defect: the count is quoted
            everywhere and auditable nowhere. Two separate problems. <strong>(a) The inclusion rule was never
            written down.</strong> It is: a row counts if it was <em>executed against a registered criterion on
            data the framework did not fit</em> (row #6, Bell/CHSH, is the exception: a registered construction check run in
            simulation, not on data, so the rule as worded does not cover it; whether it stays in the count is the project
            lead&apos;s decision, and the floor below names it as the non-data row), and carries the <em>Failed</em> badge together with
            one of three failure descriptors: the operational state <em>Kill Criterion Triggered</em>, or the structural
            descriptors <em>Ceiling Exceeded</em> or <em>Empty Intersection</em>. All are defined in the{' '}
            <a href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>badge legend</a>
            {' '}readers are pointed to, so the count can be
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
                <tr><td style={{ padding: '0.4rem' }}>RAR shape, &#x0394;BIC = +184 at &#x03B3;=2 (Υ frozen; +46 with Υ free per law)</td><td style={{ padding: '0.4rem' }}>The asserted &#x03B3;=2 pin <strong>in the acceleration-keyed realization</strong> (C as an implicit μ on g<sub>obs</sub>). Free-&#x03B3; &rarr; 0.489 recovers MOND, so this refutes a pin, not a mechanism. The density-keyed C(&#x03C1;) is refuted by a different route: head-to-head &#x0394;BIC +2843 with &#x03B3; free, and on SPARC by placement at every point of the published grid (the Oort limit does <em>not</em> close it on a smoothed-density reading, 2026-09-09; read pointwise, the planets do &mdash; see the smoothing-length note under the fork) &mdash; and its registered globular-cluster test forked (<a href="#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>below</a>)</td><td style={{ padding: '0.4rem', color: '#f87171' }}>Framework-specific</td></tr>
                <tr><td style={{ padding: '0.4rem' }}>Environment scatter, r&sup2; = 0.0001 (Session 177&apos;s registration, run as registered; filed on <Link href="/tier-1-existing#TEST-03" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> as TEST-03s, a substitute for the never-run ALFALFA TEST-03. The research ledger labels this run &ldquo;TEST-08&rdquo;, which on this site is the Freeman-law card &mdash; an ID collision, flagged 2026-09-11)</td><td style={{ padding: '0.4rem' }}>The <em>registered</em> amplitude (S177: environment explains &gt;20% of RAR scatter, kill bar r&sup2; &lt; 0.09 &mdash; the claim and the kill bar bracket an undecided band, 0.09 &le; r&sup2; &lt; 0.20, where neither verdict fires; the measured value sits below both) &mdash; a number never derived from C(&#x03C1;). The equation&apos;s own ambient-density lever at SPARC outer radii is &le; 2&times;10<sup>&minus;3</sup> dex against ~0.1 dex of scatter, i.e. r&sup2; &asymp; 2&ndash;5&times;10<sup>&minus;4</sup> at most; the measured 1&times;10<sup>&minus;4</sup> is <em>consistent with the equation</em>. Reclassified 2026-09-05. The null stands as a permanent elimination of S177&apos;s claim and as a transferable result: the RAR is a universal local law to r&sup2; &lt; 10<sup>&minus;4</sup> against ambient density</td><td style={{ padding: '0.4rem', color: '#fbbf24' }}>Registration-specific</td></tr>
                <tr><td style={{ padding: '0.4rem' }}>TEST-25 Cassini/SPARC, 1.9&ndash;15&sigma; (published for MOND&apos;s functions, by mass model; 13.8&sigma; in-house, calibrated footing)</td><td style={{ padding: '0.4rem' }}>The RAR-preferred interpolating-function family &mdash; <strong>which MOND also uses</strong>. Published as Desmond, Hees &amp; Famaey 2024 (MNRAS 530, 1781) at 8.7&sigma; &mdash; their figure marginalizes over a&#x2080;, M/L and RAR-fit uncertainty, against the 2014 Cassini value; against the DE440 value the same fit is at 15&sigma; (Park et al. 2026), and the in-house calibrated instrument gives 13.3&sigma; for it</td><td style={{ padding: '0.4rem', color: '#fbbf24' }}>Inherited from MOND <strong style={{ color: '#f87171' }}>&mdash; contested 2026-09-10, see below</strong></td></tr>
                <tr><td style={{ padding: '0.4rem' }}>Bell/CHSH substrate (Bet B1), S &le; 2.00</td><td style={{ padding: '0.4rem' }}>Local arm: Bell&apos;s theorem, illustrated. Nonlocal arms: two construction nulls &mdash; not a theorem about nonlocal no-signaling substrates, which Bell does not bound (Toner &amp; Bacon 2003 type untested; relabelled 2026-09-14) &mdash; this page calls it a &ldquo;pedagogical corollary&rdquo; elsewhere</td><td style={{ padding: '0.4rem', color: '#94a3b8' }}>Construction check</td></tr>
                <tr style={{ opacity: 0.8 }}><td style={{ padding: '0.4rem' }}><em>Not counted:</em> a&#x2080;(z) = cH(z)/2&#x03C0; vs the high-z RAR (Ciocan et al. 2026, arXiv:2604.22613)</td><td style={{ padding: '0.4rem' }}>The one prediction that structurally differs from MOND&apos;s constant a&#x2080;. Tested, and <strong>non-discriminating</strong>. On the anchor-free slope (a&#x2080; &prop; E(z)<sup>n</sup>; explorer 2026-10-10) Ciocan&apos;s bins give n = 0.71 &plusmn; 0.13 and the paper&apos;s own global line 1.15. The same bar convention applies to both sides: n = 1 is 2.2&sigma; from the bins if their bars are 1&sigma;, about 4.4&sigma; if they are 95% (both readings printed from 2026-11-18; until then only the rival&apos;s 95% reading was). So n = 1 (what the framework&apos;s cH(z)/2&#x03C0; implies; the form itself is prior art, cosmologically coupled MOND, Genzel et al. 2017 and Milgrom 2017) sits between the paper&apos;s two estimators, and &#x039B;CDM+baryons simulations sit at n &asymp; 0.99 too (Mayer et al. 2023, MNRAS 518, 257): estimator-dominated and degenerate with &#x039B;CDM. With the normalisation free, constant a&#x2080; (n = 0) is excluded by the bins at about 5&#x03C3; (bars pixel-read from Ciocan&apos;s Fig. 3, which prints no CI level, and read as 1&#x03C3;; about 10&#x03C3; if they are 95%). That is Ciocan&apos;s own headline, an <em>apparent</em> a&#x2080; rising with z. It is not an in-house test of MOND, and it shares the degeneracy with a redshift drift in stellar M/L, gas fraction or pressure-support correction. RC100 (n = 0.0 &plusmn; 0.5) is 1.4&#x03C3; from the bins; its error is too wide to test either. The level comparison depends on the anchor (four published a&#x2080;(0) values spread 69%; 0.5&#x03C3; on the McGaugh+2016 anchor). Ciocan&apos;s quoted errors are 95% CIs. Not counted by the rule that counts TEST-25: a refutation needs a failure condition stated before the comparison (TEST-25&apos;s was registered); a&#x2080;(z) had none, so neither its level misses nor its slope position enters the tally. Listed here 2026-09-05 because it appeared on no ledger &mdash; see <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link> row 4</td><td style={{ padding: '0.4rem', color: '#94a3b8' }}>Non-discriminating</td></tr>
                <tr style={{ opacity: 0.8 }}><td style={{ padding: '0.4rem' }}><em>Not counted:</em> Dark-energy sector (&rho;<sub>DE</sub> = &rho;<sub>m</sub>(1&minus;C)/C, Session 100) vs DESI DR2</td><td style={{ padding: '0.4rem' }}>Why is the sector&apos;s miss of DESI&apos;s w = &minus;1 crossing not a seventh refutation? Because on <strong>direct likelihood fit</strong> (DR2 BAO + Planck priors + Dovekie SN, executed 2026-08-12) it is not a miss: the substituted family nests &Lambda;CDM at &gamma; = &frac12; and the data put it there (&gamma; = 0.487, &Delta;&chi;&sup2; = &minus;0.3 vs &Lambda;CDM), so it pays &Lambda;CDM&apos;s own ~2.9&sigma; crossing cost and no more. The quoted 3.4&ndash;5.4&sigma; came from forcing w&#x2080; to DESI&apos;s central value, a point the likelihood never visits. The two <em>covariant</em> completions do fail the fit outright (A: exact Einstein&ndash;de Sitter, &chi;&sup2; &asymp; 9,900; B: &Delta;&chi;&sup2; &ge; +79 at every &omega;, hardening to w&#x2080; = &minus;3.18 at the Cassini-allowed &omega; &ge; 4&times;10&#x2074;) &mdash; but those are completions the archive never committed to; refuting them bounds a class, it does not kill a registered prediction. Archive ledger: Bucket 3 &mdash; &Lambda;CDM where it lives, excluded where it would differ. See <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy &amp; DESI</Link></td><td style={{ padding: '0.4rem', color: '#fbbf24' }}>Reparametrization (&Lambda;CDM)</td></tr>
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
              &#x03C3;<sub>int</sub> = 0.086 &plusmn; 0.003 dex is <strong>not a BTFR scatter: it is independent of V (shuffling V across galaxies gives 0.0870 vs 0.0864; explorer 2026-10-23), the residual of an in-sample photometric mass model</strong>, so the CDM question below has no object. The earlier reading: <strong>equal to the source session&apos;s own CDM figure</strong> (0.085; z&nbsp;=&nbsp;+0.5 in the definitive run), not below CDM. Whether it is consistent with <em>published</em> &Lambda;CDM predictions is unsettled: the first external benchmark checked (Desmond 2017, abundance matching, ~0.25 dex in baryonic mass for SPARC-like samples) is about 3&times; larger, so the CDM-consistency verdict was suspended on 2026-10-09 and withdrawn on 2026-10-24 (see <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>CDM Discrimination</Link>).
              <strong> Sample correction (2026-07-10):</strong> the 0.086 figure belongs to the source session&apos;s{' '}
              <em>optimal quality cut, N&nbsp;=&nbsp;677</em> (SNR&nbsp;&gt;&nbsp;15, e<sub>W50</sub>&nbsp;&lt;&nbsp;10, b/a&nbsp;&lt;&nbsp;0.65, V&nbsp;&gt;&nbsp;80&nbsp;km/s),
              not to the full ALFALFA&ndash;SDSS cross-match &mdash; the full sample (N&nbsp;=&nbsp;14,435 in the definitive session) gives
              &#x03C3;<sub>int</sub>&nbsp;=&nbsp;0.118&nbsp;&plusmn;&nbsp;0.001. This card previously paired the headline N with the optimal-cut statistic
              &mdash; the same numerator/denominator splice class as the TEST-03 correction below, caught by walking the number to Session 610&apos;s own table.
            </p>
            <div style={{ fontSize: '0.82rem', color: 'var(--color-text-secondary)', background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.3)', borderRadius: '0.375rem', padding: '0.5rem 0.75rem' }}>
              <strong style={{ color: '#38bdf8' }}>Sample-size key:</strong>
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
              stated 110 / 12% arithmetic error.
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
              undisclosed Hubble-constant switch (119.0 at H&#x2080; = 67.4, 123.6 at H&#x2080; = 70). Site standard is now H&#x2080; = 67.4 km/s/Mpc (Planck 2018),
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
              <h3>Critical Exponents — Category Error</h3>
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
              <h3>TEST-03: ALFALFA-SDSS TFR Scatter — never run, so not a failure</h3>
              <ValidationBadge status="untested" label="Never Run As Registered" />
            </div>
            <PlainTerms>
              this card previously said the framework failed its own registered environment test.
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
              r&sup2; &lt; 0.09, which R&sup2; = 0.138 passes, and the catalog postdates the measurement by 15 days).
              See the corrected{' '}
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
              <h3>RAR Transition Shape — SPARC ΔBIC=+184 (points as independent, Υ frozen; +46 by point and +2.7 by galaxy with Υ free per law), γ=2 Disfavoured, γ<sub>free</sub>=MOND (2026-05-21)</h3>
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
              Actual result: <strong>ΔBIC&nbsp;=&nbsp;+184</strong> (Υ frozen; +46 with Υ free per law) (with the galaxy as the unit: +2.7, about 2σ).
            </p>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem' }}>
              <strong style={{ color: '#f87171' }}>Which coherence function this kills (target corrected 2026-09-08).</strong>{' '}
              This run used the compander as an <em>implicit</em> interpolating function keyed on g<sub>obs</sub>{' '}
              (the script solves g<sub>bar</sub> = g<sub>obs</sub>·tanh(γ ln(1 + g<sub>obs</sub>/a₀′)); verified in
              <code style={{ fontSize: '0.78rem' }}> sparc_tanhlog_profile.py</code>). So +184 refutes <strong>γ = 2 in the
              acceleration-keyed realization</strong> &mdash; MOND&apos;s own variable with a pinned return exponent
              q = 2γ = 4 &mdash; and not the density-keyed C(ρ) the headline equation states. Until 2026-09-08 this page, <Link href="/dark-matter" style={{ color: '#f87171' }}>Dark Matter</Link>,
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
              which cancels). The strongest
              real-data constraint on it is not on SPARC at all: <strong>lunar laser ranging</strong>. A boost shared by a whole
              neighbourhood cancels in any same-instant ratio, but not in time. The Sun moves through the disc and past nearby
              stars, so G<sub>eff</sub> = G/C(ρ) drifts. At the 1&ndash;10 pc density smoothing the galaxy fits need, the knee grid
              predicts Ġ/G ≈ 10⁻⁸ to 10⁻⁵ per year, against LLR&apos;s (7.1 ± 7.6)×10⁻¹⁴ (Hofmann &amp; Müller 2018; Biskupek et al. 2021 is 9.2× tighter, so every margin here grows). That
              excludes 68 of 74 laws at 1 pc with a Gaussian kernel put in by hand, none with a Yukawa kernel (62 at 10 pc; the Sun&apos;s own mass is inside the smoothed density, and leaving it out excludes 70&ndash;72), and the survivors are Newtonian to 10⁻⁸ at the Sun. The count holds under L2 and L3 alike (explorer 2026-09-23, registered; L3 check 2026-10-19;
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
              refutation.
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
              it is an identity, and here it is.</strong> The free fit could not have landed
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
              <ValidationBadge status="parallel-paths" label="Fork — universal γ excluded; registered γ = 2 marginal under L2 (ranked beside MOND+EFE, not separated from it), excluded under the action at the measured knee; count unchanged (gates on the project lead)" />
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.25rem 0 0.5rem' }}>
              <strong>Reading default (2026-12-04):</strong> L2 does not conserve momentum (an isolated lopsided body pushes itself), so the site
              now treats the action-derived L3 as the candidate dynamics and L2 as a diagnostic. On that reading the registered point is excluded:
              with the cluster placed in the Galaxy&apos;s gravitational field (which earlier L3 runs left out) and the registered Wilson profile,
              every one of 28 clusters fits worse than Newton, the median cluster&apos;s &chi;&sup2; by about 1,400&times; (explorer 2026-12-05, registered).
              The cause is that the Galactic field&apos;s energy, multiplied by C&prime;, squeezes the cluster where its density crosses the knee.
              The registered bootstrap test returned z = 2.96 against a threshold of 3; that statistic shrinks as the effect grows, because one
              cluster carries a third of the sum. Under L2 the point is as good as Newton (+1 &plusmn; 19). The project lead has not ruled; see{' '}
              <a href="/for-researchers/dynamics#which-dynamics" style={{ color: 'var(--color-accent-blue)' }}>which dynamics</a>.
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
                  <tr><td style={{ padding: '0.35rem' }}><strong>Refracted Gravity with its own permittivity</strong> (ε₀ = 0.089, Q = 0.47, ρ<sub>c</sub> = 0.0083; Cesare+2022 E0 mean), three readings of the published Eq. 4.1</td><td style={{ padding: '0.35rem' }}>−0.070 (log/Q, the explorer&apos;s 09-07 form) · −0.083 (Q·ln) · −0.114 (Q·log₁₀)</td><td style={{ padding: '0.35rem' }}>1.2–2.0</td><td style={{ padding: '0.35rem', color: '#fbbf24' }}>ok, ok, marginal: never excluded; &ldquo;passes&rdquo; depends on the log base</td></tr>
                  <tr><td style={{ padding: '0.35rem' }}>Density-keyed, <em>unfloored</em> (the form in this site&apos;s <code style={{ fontSize: '0.75rem' }}>equations.ts</code>), γ = 0.489</td><td style={{ padding: '0.35rem' }}>−0.428</td><td style={{ padding: '0.35rem' }}>7.5</td><td style={{ padding: '0.35rem', color: '#f87171' }}>excluded (diverges as ρ → 0)</td></tr>
                </tbody>
              </table>
            </div>
            <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.35)', borderRadius: '0.375rem', padding: '0.6rem 0.85rem', margin: '0 0 0.75rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
              <strong style={{ color: '#f59e0b' }}>What kind of result this table is.</strong>{' '}
              Every density-keyed row above uses the <strong>L2</strong> reading: g = g<sub>N</sub>/C, or the field equation
              without striction, for an isolated cluster, with density read pointwise or smoothed over ≲&nbsp;10&nbsp;pc. The
              verdicts were set after the data, with no σ. <strong>The decision rule</strong> (as coded in the 2026-09-07 script): the reference is MOND+EFE&apos;s
              residual, |−0.093|. A row <em>passes</em> if |residual| ≤ 0.093, is <em>marginal</em> if it is below 2 × 0.093 = 0.186, and is
              <em> excluded</em> otherwise. The ±0.027 is shared across rows (same clusters, same mass models), so differences between rows
              are better determined than ±0.027 each would suggest, but no covariance was computed. The Newtonian row is not zero
              (−0.057). That offset is the catalogue tidal radius, not a floor in the data: Baumgardt&apos;s r<sub>t</sub> is computed
              (Webb+2013 eq. 8, a Newtonian formula), and swapping in Harris&apos;s photometric King r<sub>t</sub> moves Newton to
              +0.015 ± 0.031 on the 28 non-core-collapsed clusters (explorer 2026-10-30). The rule is relative to MOND+EFE for that reason.
              The &ldquo;× Newtonian&rdquo; column is a display, not the rule.
              <br />&bull; <strong>The fork is a ranking, scored on data-facing statistics.</strong>{' '}
              The pass bar is MOND+EFE&apos;s own residual, so MOND+EFE passes by
              construction. Scored instead with a per-law refit (tidal radius, anisotropy β and mass free, 0.25 dex prior on the
              photometric r<sub>t</sub>; 28 clusters; cluster bootstrap; explorer 2026-10-30, registered at site{' '}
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
              
              <br />&bull; <strong>Under the action (L3, striction included) the window does not survive in this form.</strong> In a
              cluster&apos;s knee shell the striction force is 1.7&ndash;13&times; gravity and the net force points outward for all five knees
              tested. Re-running the 42-cluster statistic under L3 changes 18 of the 27 verdicts on the γ&nbsp;=&nbsp;0.489 row. The
              excluded band moves to ρ<sub>c</sub> = 0.031&ndash;0.196&nbsp;M<sub>☉</sub>/pc³, and no knee passes. With Plummer tails, up to 39 of the
              42 clusters have outward net gravity, so the statistic stops describing a bound cluster. The external field does not
              cancel inside the cluster either: residuals are 19&ndash;390&times; the L2 refraction term, plus a quadratic, nonlinear
              EFE. An exploratory linearization gives striction a negative effective pressure in the knee shell, 2&ndash;38&times; σ²,
              so pointwise-density L3 may not admit a smooth cluster across the knee at all (explorer, 2026-09-16).
              <br />&bull; <strong>The registered row under the action (2026-10-08, registered at site <code style={{ fontSize: '0.75rem' }}>5ca3fac</code>{' '}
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
              scale per cluster under each law (registered, site <code>d9d7beb</code>; identity control passed) moves the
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
              external field to appeal to. <em>Scope:</em> under the field equation
              ∇·[C∇Φ] = 4πGρ, which is linear in Φ, the Milky Way&apos;s field superposes and is <strong>refracted</strong> by
              the cluster&apos;s own C profile, a linear external-field dependence rather than MOND&apos;s nonlinear EFE. That is the L2 statement. Under L3 the internal residuals are 1&ndash;30 g<sub>ext</sub>, plus a quadratic term. These
              rows do not contain it, so &ldquo;EFE = 0 exactly&rdquo; describes the algebraic reading only. (2) <strong>The exclusion is a window on the knee, transferable to any
              theory of the form g = g<sub>N</sub>/C(ρ):</strong> ρ<sub>c</sub> ∈ 0.1–300 M<sub>☉</sub>/pc³ is excluded at γ = 0.489,
              narrowing to 0.5–100 at γ = 2 &mdash; and the two knees on file (the archive&apos;s 0.028·V<sup>0.5</sup>, 0.42 at the Milky Way&apos;s 220 km/s, and the measured
              0.161) are inside it at γ = 0.489 and just below its lower edge at γ = 2, while Refracted Gravity&apos;s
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
              for the knee at every γ.</strong> <em>Scope condition:</em> that holds only if &ldquo;density&rdquo; means a <strong>smoothed</strong> density, and no
              archive document says over what length. Read pointwise, the Sun&apos;s own neighbourhood is the solar wind (&asymp;0.14
              M<sub>&#x2609;</sub>/pc³ at Earth, falling as 1/r²), which crosses every knee in this window between Earth and Saturn; the field
              equation then makes the Sun&apos;s mass inferred from Earth&apos;s orbit and from Saturn&apos;s disagree by order unity (all 240 points
              of a registered grid, including Refracted Gravity&apos;s own form, fail a deliberately loose 10<sup>&minus;6</sup> test). Refracted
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
              <strong>Why this is not counted as a seventh refutation (recommendation; gates on the project lead):</strong> a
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
              <h3>TEST-04a: DESI RSD fσ₈ — Post-hoc Retrodiction, Disfavored on σ₈ but Underpowered on the Registered Statistic</h3>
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
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.88rem' }}>{TEST04A_SIGMA_SENTENCE} (Badge until 2026-11-20: &ldquo;Failed &mdash; Disfavored 2.4σ on σ₈&rdquo;, while Tier 1 and the Test Roadmap said not Failed.)</p>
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
              <em>Corrected 2026-10-10:</em> until 2026-10-10 this read 0.474 × 1.16 ± 0.062 = 0.550 ± 0.062 and ~1.5σ; the 1.16 ± 0.13 was Table 9&apos;s QSO row (z = 1.49), not LRG1, on nine pages since 2026-05-26. With the table value quoted directly, the number moved away from a seventh refutation, not toward it.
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
              (0.76 vs. 0.841) remains a real, if GR-conditioned, 2.4σ miss.
            </p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
              <strong>Two aspects of the honest verdict:</strong> (1) <em>Post-hoc origin — doubly so</em> — Session 107 was committed
              2025-12-10 after DESI DR1 full-shape was posted (November 2024); σ₈ calibrated to the lensing S₈ tension (KiDS/DES era), then propagated to DESI.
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
              TEST-26). This site could be read as saying the registration was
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
              exceeds it&rdquo; headline doesn&apos;t survive the alternative baryon-budget convention (see the <Link href="/honest-assessment#verdict" style={{ color: 'var(--color-accent-blue)' }}>Verdict</Link> on Honest Assessment
              ); the class exclusion via SPARC&apos;s max observed fraction (TEST-10) does.
              Everything gravitational on this page that differs from MOND is downstream of this one bound.
              <em> (Notation note 2026-06-12: the source audit called this quantity &ldquo;&#x03B3;&rdquo;,
              colliding with the transition-sharpness parameter &#x03B3; = 2/&#x221A;N<sub>corr</sub> used
              everywhere else on this page — including the separate &ldquo;&#x03B3; = 2 refuted at
              &#x0394;BIC = +184&rdquo; result (points as independent, Υ frozen; with Υ free per law, +46 by point and +2.7 by galaxy). They are different quantities; we use B here to keep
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
              here. Stated accurately: local substrates <em>with freely chosen measurement settings</em> are capped at 2 by Bell&apos;s theorem and excluded by the experiments (these runs
              illustrate that, they do not add to it). Dropping the free-settings assumption (superdeterminism) escapes, and no such construction was built here. The two nonlocal constructions that were built failed; hidden-communication substrates
              are untested. It stays in the ledger as a construction check, not as an executed refutation of the class.{' '}<strong>The registered bet (research ledger B1, verbatim):</strong> &ldquo;a substrate measured only via an observer-pattern&apos;s phase-lock to a target (free CHSH setting choice) reproduces quantum correlations without superluminal signaling&rdquo;; &ldquo;refuted if observer-relative statistics obey CHSH S &le; 2 OR if violation only appears with signaling / superdeterminism.&rdquo; <strong>Run sizes:</strong> 400,000 trials per setting pair (local, nonlocal-grid and density-substrate scripts), 200,000 (global clock); the statistical error on S is about &plusmn;0.005 (binomial error on each correlator; the scripts do not report it, this is our estimate). The nonlocal-grid sweep reads 2.000&ndash;2.004 over ten couplings, i.e. 2 within error: a deterministic local strategy at the standard angles reaches exactly 2, which is what an angle relabelling leaves you with. The global-clock 2.67 is <em>not a Bell test</em>: once a model signals, any S up to 4 is available, so that arm shows only that this construction signals (setting-dependence of the far marginal 0.43).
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
              more than its own registered failure threshold at the cap this site uses; at two other candidate caps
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
              SPARC&apos;s max observed fraction, not the convention-dependent 69%/68.5% headline; see the <Link href="/honest-assessment#verdict" style={{ color: 'var(--color-accent-blue)' }}>Verdict</Link>;
              executed 2026-07-15). Full trace on{' '}
              <Link href="/tier-1-existing#TEST-09" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 — TEST-09</Link>.
            </p>
          </div>
        </div>
      </section>

      <RelatedConcepts currentPath="/test-record" />
    </>
  );
}
