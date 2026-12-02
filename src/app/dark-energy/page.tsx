'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import ScriptsNote from '@/components/ScriptsNote';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export default function DarkEnergy() {
  return (
    <>
      <Breadcrumbs currentPath="/dark-energy" />
      <h1>Dark Energy &amp; DESI</h1>
      <ValidationBadge status="reparametrization" label="ΛCDM where it fits (direct DESI DR2 fit 2026-08-12: γ = 0.487, Δχ² = −0.3, mean-density reading only; read at local density as a fluid, P(k) pins γ = ½ to 5e-6, |2γ−1| < 1e-5); covariant completions fail the fit — proposed TEST-26 is a consistency check at DESI DR3, not a discriminator" />
      <div id="gamma-half-nesting" style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)', borderLeft: '3px solid #f59e0b', paddingLeft: '0.75rem', margin: '0.75rem 0 1rem', scrollMarginTop: '5rem' }}>
        <strong>&#x03B3; &asymp; &frac12; twice is not a cross-sector agreement.</strong> At &#x03B3; = &frac12; the function satisfies
        1/C &minus; 1 = 2/x exactly. Keyed on acceleration (the galaxy fit&apos;s variable) that is MOND&apos;s simple interpolating function;
        keyed on the mean matter density (the cosmology&apos;s) it adds a constant to the Friedmann equation, which is &Lambda;. So the galaxy
        fit (&#x03B3; = 0.489) and the DESI fit (&#x03B3; = 0.487 on the mean-density background; read at local density, P(k) pins |2&gamma;&minus;1|&nbsp;&#x2272;&nbsp;10&#x207B;&#x2075;) are each dataset choosing its own standard model, in different variables,
        at the one point where this family contains both. The match has no power to fail and is not evidence for the framework.
        Details: <Link href="/galaxy-rotation#gamma-half-nesting" style={{ color: 'var(--color-accent-blue)' }}>the galaxy side</Link>.
      </div>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          <strong>The question:</strong> the DESI survey (2024&ndash;25) reported hints that dark energy
          may be <em>weakening</em> over cosmic time &mdash; the dominant live anomaly in cosmology. Does
          the coherence framework say anything about it?
        </p>
        <p>
          <strong>The answer, in one sentence:</strong> the framework has a dark-energy sector &mdash;
          derived in December 2025, arithmetically corrected in August 2026 &mdash; and{' '}
          <strong>every consistent version of it misses the specific behaviour DESI prefers</strong>,
          but the family contains &Lambda;CDM at &gamma;&nbsp;=&nbsp;&frac12;, so it can only be killed by data that kill
          &Lambda;CDM too. <strong>Status: Reparametrization.</strong> It nests &Lambda;CDM, so no data can refute it without
          refuting &Lambda;CDM, and it has no win branch <em>for this framework</em>: its one non-&Lambda; branch (freezing) is already won by Cardassian-class prior art, Freese &amp; Lewis 2002 (below). It is not a discriminating position. <strong>Only the dark-energy-fluid reading survives:</strong> read as modified gravity, G<sub>eff</sub> =
          G/C(&rho;&#772;) drifts as the cosmic density falls, and lunar laser ranging excludes that by 635&times; its 2018 2&sigma; limit, and by about 10<sup>4</sup>&times; the 2021 limit
          (<a href="#modified-g-llr" style={{ color: 'var(--color-accent-blue)' }}>box below</a>). Read at the local density (the framework&apos;s own postulate), existing galaxy clustering data already pin
          &gamma; to &frac12; (box below), so there is nothing left for DR3 to decide. On the mean-density reading: at DESI DR3 it is killed if DR3 excludes &Lambda; in the thawing or crossing direction (w&#x2080; &gt; &minus;1 with w<sub>a</sub> &lt; 0, whether or not w = &minus;1 is crossed) and tied if the data sit at &Lambda;CDM (&gamma;&nbsp;=&nbsp;&frac12;). <strong>It has no
          win branch at DR3 either</strong> (executed 2026-10-08, pre-registered <code>f3e045e</code>): if the data move into the
          freezing quadrant it allows, the 2002 constant-w Cardassian (wCDM, same parameter count) fits the framework&apos;s
          curve to &Delta;&chi;&sup2;&nbsp;&le;&nbsp;0.42 at every DR2-allowed &gamma;. Telling the two apart at 2&sigma; would need
          a 9.3&sigma; departure from &Lambda;, i.e. &gamma;&nbsp;&asymp;&nbsp;0.30, which DR2 already excludes at
          &Delta;&chi;&sup2;&nbsp;=&nbsp;137. A freezing detection would select &ldquo;freezing dark energy&rdquo;, not this
          family. This page shows the construction, what it predicts, how
          the covariant check sharpened the verdict, and exactly what evidence would change it.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          (This URL returned 404 until 2026-08-12, while the sector lived in prose inside the{' '}
          <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
          &mdash; two expert simulated-visitor passes independently hit the gap. The fragmentation was the friction;
          this page is the fix.)
        </p>
      </section>

      <section className="section content-width">
        <h2>The construction (Session 100, 2025-12-08)</h2>
        <p>
          Substitute G<sub>eff</sub>&nbsp;=&nbsp;G/C(&rho;&#772;) into the Friedmann equation:
        </p>
        <div className="equation-block" style={{ fontFamily: 'monospace', fontSize: '1.05rem', padding: '0.75rem 1rem', background: 'rgba(139,92,246,0.07)', borderRadius: '0.375rem', margin: '0.75rem 0' }}>
          H&sup2; = 8&pi;G&rho;<sub>m</sub> / (3C) &nbsp;&nbsp;&rArr;&nbsp;&nbsp; &rho;<sub>DE</sub> &equiv; &rho;<sub>m</sub>(1&minus;C)/C
        </div>
        <p>
          Everything the coherence function C fails to &ldquo;pass through&rdquo; is read as an effective
          dark-energy density. The calibration C&#x2080;&nbsp;=&nbsp;&Omega;<sub>m</sub> is <em>forced</em>{' '}
          (it is the definition of &Omega;<sub>m</sub>, not a fit &mdash; which is also why the archive&apos;s
          &ldquo;derived &Omega;<sub>&Lambda;</sub>&nbsp;=&nbsp;1&minus;&Omega;<sub>m</sub>&rdquo; is an identity,
          not a prediction), leaving <strong>&gamma; as the single parameter</strong>. Note the honest caveat
          carried from the galaxy sector: &rho;<sub>crit</sub> is calibrated per sector (A&middot;V<sub>flat</sub><sup>0.5</sup>{' '} galactically; C&#x2080;&nbsp;=&nbsp;&Omega;<sub>m</sub> cosmologically), and the two calibrations are
          unanchored against each other by about seven orders of magnitude (cosmological knee &rho;<sub>&Lambda;</sub>/2 &asymp; 4&times;10<sup>&minus;8</sup> M<sub>&#x2609;</sub>/pc&sup3; against the archive&apos;s galactic 0.028&middot;V<sup>0.5</sup> &asymp; 0.4 at 200 km/s; the ~10&sup1;&#x2070; printed here until 2026-12-01 used 0.029&middot;V&sup2;, a units slip no archive fit uses) &mdash; the &ldquo;one equation&rdquo; carries
          sector-dependent constants, stated here where the sector is introduced.
        </p>
        <p>
          <strong>Two things the construction is, stated plainly (added 2026-09-14).</strong> First, inverting the
          definition gives C&nbsp;=&nbsp;&rho;<sub>m</sub>/(&rho;<sub>m</sub>&nbsp;+&nbsp;&rho;<sub>DE</sub>):{' '}
          <strong>cosmological &ldquo;coherence&rdquo; is the model&apos;s matter fraction &Omega;<sub>m</sub>(a)</strong>,
          identically, at every epoch and every &gamma;. That is why C&#x2080;&nbsp;=&nbsp;&Omega;<sub>m</sub> is forced
          &mdash; and the identity holds for <em>any</em> dark-energy model written this way, so it carries no content of
          its own; the content is only the functional form C(&rho;<sub>m</sub>). Carrying that same &Omega;<sub>m</sub>{' '}
          over to the galaxy sector&apos;s boost cap 1/&Omega;<sub>m</sub> is an <em>added identification</em>, not a
          consequence of this one. Second,
          H&sup2;&nbsp;&prop;&nbsp;&rho;<sub>m</sub>/C(&rho;<sub>m</sub>) is a modified Friedmann equation with no new
          degree of freedom &mdash; the <strong>Cardassian</strong> class (Freese &amp; Lewis 2002, Phys. Lett. B 540, 1;
          modified-polytropic form, Gondolo &amp; Freese 2002–03). Exactly: at &gamma;&nbsp;=&nbsp;&frac12; it is
          1/C&nbsp;=&nbsp;1&nbsp;+&nbsp;2&rho;<sub>crit</sub>/&rho;<sub>m</sub>, i.e. &Lambda;CDM <em>(notation warning, added 2026-10-08 for cosmologists: on this page &rho;<sub>crit</sub> is the framework&apos;s coherence <strong>knee</strong>, a free parameter, not the critical density 3H&sup2;/8&pi;G. Calibrated so that C<sub>0</sub> = &Omega;<sub>m</sub>, it equals &rho;<sub>&Lambda;</sub>/2, so &ldquo;&rho;<sub>DE</sub> = 2&rho;<sub>crit</sub>&rdquo; means &rho;<sub>DE</sub> = &rho;<sub>&Lambda;</sub>, not &Omega;<sub>DE</sub> = 2)</em>; at high density it
          tends to the modified-polytropic Cardassian with q&nbsp;=&nbsp;1 and n&nbsp;=&nbsp;1&minus;2&gamma; at low
          density it tends to a constant &rho;<sub>DE</sub>&nbsp;=&nbsp;&rho;<sub>crit</sub>/&gamma; (a &Lambda;-like
          future, which the Cardassian family does not have unless n&nbsp;=&nbsp;0). At DR3 precision it is
          observationally indistinguishable from the original constant-w Cardassian (&Delta;&chi;&sup2;&nbsp;&le;&nbsp;0.42,
          explorer 2026-10-08), which makes the prior-art claim stronger than &ldquo;same class&rdquo;. <strong>The &#x03B3; &gt; &frac12; branch is also emergent dark energy</strong> (density falling into the past, phantom throughout). At &#x03B3; = 1 the form is exact: C = tanh(ln(1+x)) gives &rho;<sub>DE</sub> &prop; 1/(x+2), the tanh-of-log form of Li &amp; Shafieloo&apos;s GEDE (2020) with &Delta; = (3/2) ln 10 and the transition at x = 2. The match is in the function, not the model: GEDE fixes its transition by &rho;<sub>DE</sub> = &rho;<sub>m</sub> (z &asymp; 0.24 in this family), and the form matches at z &asymp; 0.73. That literature&apos;s motive is the H₀ tension, and this page&apos;s fit (&#x03B3; = 0.487 &minus;0.021/+0.024) is about 20&sigma; from &#x03B3; = 1 at face value, so a phantom H₀ route is closed for this family (algebra rechecked 2026-11-09; the paper&apos;s equation was read by a simulated-visitor persona, not re-read here). Neither the archive nor this site
          cited that literature before a simulated-reader review pass (researcher persona) pointed it out on 2026-09-14; it matters because
          Cardassian models given fluctuations were already found to over-produce the late integrated Sachs&ndash;Wolfe
          effect everywhere except a small neighbourhood of &Lambda;CDM (Koivisto, Kurki-Suonio &amp; Ravndal 2005,
          PRD 71, 064027). Checks:{' '}
          <code>maintainer/scripts/de_sector_is_cardassian.py</code>.
        </p>
        <div style={{ borderLeft: '3px solid #f59e0b', background: 'rgba(245,158,11,0.06)', padding: '0.75rem 1rem', borderRadius: '0.375rem', margin: '0.75rem 0', fontSize: '0.92rem' }}>
          <p style={{ margin: 0 }}>
            <strong>Does &rho;<sub>m</sub> include dark matter? Yes, and the sector can&apos;t work without it.</strong>{' '}
            The &Omega;<sub>m</sub>&nbsp;=&nbsp;0.315 in C&#x2080;&nbsp;=&nbsp;&Omega;<sub>m</sub> is Planck&apos;s, and about
            0.27 of it is cold dark matter. The DESI fit&apos;s CMB distance priors carry it too. Yet the archive also says
            &ldquo;no dark matter particles; coherence explains both dark sectors&rdquo; (Sessions 241 and 277). So we
            asked whether the construction could be the dark matter <em>and</em> the dark energy, with &rho;<sub>m</sub>{' '}
            = baryons only (C&#x2080;&nbsp;=&nbsp;&Omega;<sub>b</sub>&nbsp;=&nbsp;0.049). It can&apos;t. Recombination needs
            about 5.4 times as much dark matter as baryons, and today needs accelerating expansion. The best any
            &gamma; manages while still accelerating today is 1.5 (0.8 if C is keyed on the total density). The
            &gamma; values that do give 5.4 at recombination decelerate today (q&#x2080;&nbsp;&asymp;&nbsp;+0.33). The
            log-argument tanh changes too slowly to do both jobs. This result uses only the expansion history; no
            perturbations, CMB peaks or fluid reading are needed. The check was pre-registered before the script
            existed: <code>maintainer/scripts/de_sector_without_cdm.py</code>.{' '}
            <strong>So this is a dark-energy sector that needs cold dark matter put in by hand.</strong> That fits the
            SPINE reading of dark matter as real patterns that interact only gravitationally, and it doesn&apos;t fit
            the reading where a coherence boost replaces dark matter. <em>Open question:</em> which dark-matter story does
            the framework keep? If both, galaxies get a real halo <em>and</em> a boost on top of it, which double counts.
            (This is an internal inconsistency on standard numbers, not a new refutation; the count stays at 6.)
          </p>
        </div>
        <div style={{ borderLeft: '3px solid #ef4444', background: 'rgba(239,68,68,0.06)', padding: '0.75rem 1rem', borderRadius: '0.375rem', margin: '0.75rem 0', fontSize: '0.92rem' }}>
          <p style={{ margin: 0 }}>
            <strong>Which density is C read at? The answer decides whether &gamma; is free.</strong>{' '}
            The DESI fit below uses the <em>mean</em> matter density &rho;&#772;<sub>m</sub>(a) &mdash; a background-only
            reading. The framework&apos;s own postulate is that C is read at the <em>local</em> density. Read locally, the
            sector is a single fluid whose sound speed is c<sub>s</sub>&sup2;&nbsp;&asymp;&nbsp;0.22&thinsp;(2&gamma;&minus;1)
            today (Gondolo &amp; Freese&apos;s fluid Cardassian): negative below &gamma;&nbsp;=&nbsp;&frac12; (clumps blow
            up), positive above it (clumps are smoothed out). That pressure term enters growth multiplied by
            (k/aH)&sup2;, which is 10&#x2074;&ndash;10&#x2075; on the scales where the matter power spectrum P(k) is
            measured. <strong>Executed (explorer 2026-09-14, rule pre-registered before computing):</strong> existing P(k)
            requires <strong>|2&gamma;&minus;1|&nbsp;&#x2272;&nbsp;10&#x207B;&#x2075;</strong>, i.e. &gamma;&nbsp;=&nbsp;&frac12;
            to within ~5&times;10&#x207B;&#x2076; &mdash; about 5,000&times; narrower than the DESI fit&apos;s 1&sigma;. <strong>The two sides of that bound are different in kind:</strong> below &gamma;&nbsp;=&nbsp;&frac12;, c<sub>s</sub>&sup2; &lt; 0 is a <em>gradient instability</em>: in linear theory every scale smaller than about (aH)/&radic;|c<sub>s</sub>&sup2;| grows exponentially, so on the adiabatic reading the &gamma; &lt; &frac12; side has no stable member at any distance from &frac12;, and 10&#x207B;&#x2075; only marks where the blow-up reaches the scales P(k) measures. Above &frac12; the pressure smooths clumps out (Jeans suppression), and 10&#x207B;&#x2075; is an amplitude bound. The DESI mean-density fit, &gamma;&nbsp;=&nbsp;0.487, sits on the unstable side. (The galaxy fit&apos;s &gamma; &asymp; 0.49 is a different function, keyed on acceleration, so it is not on this axis.) The escape is the same on both sides: a non-adiabatic sound speed (c<sub>s</sub>&sup2; = 0, or an entropy-carrying second field), which the archive does not write down. The order of magnitude in one line: the gradient term enters growth as c<sub>s</sub>&sup2;(k/aH)&sup2;, and (k/aH)&sup2; &asymp; 9&times;10&#x2074; at k = 0.1 h/Mpc today, so a mode changes by order unity over the matter era once |2&gamma;&minus;1| ~ 10&#x207B;&#x2075;; the executed run gives a power ratio of 1.2 at k = 0.2 h/Mpc for |2&gamma;&minus;1| = 2&times;10&#x207B;&#x2075; and 2.7&times;10&sup2;&sup2; at k = 0.1 for the DESI-fit 0.026. At the
            DESI best fit &gamma;&nbsp;=&nbsp;0.487 the matter power is already ~10&times; &Lambda;CDM&apos;s at
            k&nbsp;=&nbsp;0.01&nbsp;h/Mpc. This is the known result for the class: fluid Cardassian models are inconsistent
            with galaxy P(k) (Amarzguioui, Elgar&oslash;y &amp; Multam&auml;ki 2005, JCAP 01, 008), as is generalized
            Chaplygin gas away from &Lambda;CDM (Sandvik, Tegmark, Zaldarriaga &amp; Waga 2004, PRD 69, 123524).{' '}
            <strong>Two-sided, and why the (1+w) suppression does not apply:</strong>{' '}
            for a separate dark-energy fluid the pressure perturbation is sourced in proportion to (1+w), so a small c<sub>s</sub>&sup2;
            near w&nbsp;=&nbsp;&minus;1 is nearly invisible. Here &rho;<sub>DE</sub> = f(&rho;<sub>m</sub>) moves with the matter, so matter and
            dark energy are one fluid and the pressure acts on the matter perturbation itself. The explorer&apos;s run shows both sides: at
            &gamma; = 0.4999 the matter power at k = 0.1 h/Mpc is 6&times; &Lambda;CDM&apos;s (blow-up), and at &gamma; = 0.5005 it is
            0.007&times; (Jeans suppression). That is the Sandvik et&nbsp;al. pair, one failure on each side.{' '}<strong>Which reading this bound belongs to:</strong> the fluid one. Under the modified-G reading of the same substitution there is no pressure term at all; its growth number (+21&nbsp;% in f&sigma;&#x2088;(0.51)) is at <a href="#growth-readings" style={{ color: 'var(--color-accent-blue)' }}>growth readings</a> and is excluded by the ISW sign and lensing (explorer 2026-10-07). Labelled 2026-10-10.{' '}
            <strong>Which sound speed (added 2026-09-23):</strong> the pin uses the <em>adiabatic</em> c<sub>s</sub>&sup2; =
            dP/d&rho; that a barotropic &rho;<sub>DE</sub> = f(&rho;<sub>m</sub>) forces. It does not hold under the other two
            conventions an EFT-of-dark-energy reader will ask about. With c<sub>s</sub>&sup2; = 0 there is no pressure term and
            the pin disappears (the 2026-08-18 no-Jeans analysis is that case). With a rest-frame c<sub>s</sub>&sup2; = 1 the
            dark energy stops clustering below the horizon and the pin also disappears; for the Chaplygin class this is the
            known &ldquo;silent quartessence&rdquo; escape via entropy perturbations (Reis, Waga, Calv&atilde;o &amp;
            Jor&aacute;s 2003, PRD 68, 061302). Both escapes need something the postulate does not supply: dropping the
            pressure, or a second degree of freedom that carries entropy. So the pin binds the local reading <em>as
            stated</em>, not every completion of it.
          </p>
          <p style={{ margin: '0.5rem 0 0 0' }}>
            So the sector has three readings, and none keeps everything: <strong>local + fluid</strong> &rArr; &gamma; is
            &frac12; (&Lambda;CDM) to 10&#x207B;&#x2075;; <strong>local + modified gravity</strong> &rArr; no covariant theory
            exists, and Koivisto+2005&apos;s modified-gravity branch also over-produces ISW (imported, not executed here);{' '}
            <strong>mean density only</strong> &rArr; &gamma; is free and the DESI fit stands, but coherence is no longer
            evaluated locally. Open question: which reading does the framework actually hold? Script:{' '}
            <code>explorer/findings/scripts/de_horn_l_as_a_fluid_jeans_term.py</code>. No registered prediction is refuted;
            the refutation count stays 6.
          </p>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          Arithmetic provenance: the archive&apos;s published w(z) table was wrong twice &mdash; a sign error in
          the continuity relation and a dropped &minus;1 term (its formula returns w&nbsp;=&nbsp;&minus;2 for
          ordinary matter, where the correct answer is 0). Corrected 2026-08-10; dated errata are in the research
          repo (Sessions 100/101). The corrected w(0) at &gamma;&nbsp;=&nbsp;2 is &minus;1.26 at the site-standard &Omega;<sub>m</sub>&nbsp;=&nbsp;0.315, not the
          &ldquo;&gt;&nbsp;0&rdquo; the archive reported &mdash; eight months of downstream reasoning had followed
          the uncorrected branch.
        </p>
      </section>

      <section className="section content-width">
        <h2>What the substituted model predicts: a sign lock</h2>
        <p>
          The corrected equation of state runs <strong>monotonically from w&nbsp;=&nbsp;&minus;2&gamma; in the far
          past to exactly w&nbsp;=&nbsp;&minus;1 in the far future</strong>, for every &gamma;. It approaches the
          cosmological-constant value from one side and can never cross it. In the (w&#x2080;,&thinsp;w&#x2090;)
          language cosmologists use, that forces{' '}
          <strong>sign(w&#x2080;&nbsp;+&nbsp;1)&nbsp;=&nbsp;sign(w&#x2090;)</strong>. DESI DR2 (arXiv:2503.14738)
          prefers precisely the forbidden combination &mdash; w&#x2080;&nbsp;&gt;&nbsp;&minus;1 <em>with</em>{' '}
          w&#x2090;&nbsp;&lt;&nbsp;0 &mdash; in all four of its data combinations (DESI&apos;s own reported preference for
          w&#x2080;w&#x2090;CDM over &Lambda;CDM: 3.1&sigma; for DESI BAO + CMB, and 2.8&sigma;, 3.8&sigma; and 4.2&sigma; adding
          Pantheon+, Union3 and DESY5 supernovae respectively; DES&apos;s own recalibration, DES-Dovekie, lowers the 4.2&sigma; to 3.2&sigma;, with w&#x2080; = &minus;0.803 &plusmn; 0.054 and w&#x2090; = &minus;0.72 &plusmn; 0.21, Popovic et al., arXiv:2511.07517, which calls this &ldquo;only a weak preference&rdquo;; the fit further down this page uses Dovekie). That quadrant is wider than
          &ldquo;crossing&rdquo;: in CPL the early-time value is w&#x2080;&nbsp;+&nbsp;w&#x2090;, so a crossing of
          w&nbsp;=&nbsp;&minus;1 needs w&#x2080;&nbsp;+&nbsp;w&#x2090;&nbsp;&lt;&nbsp;&minus;1 (DESI&apos;s central values do
          cross). The rest of the quadrant is ordinary <strong>thawing</strong> dark energy (w starts near &minus;1 and rises),
          which never crosses. In Caldwell &amp; Linder&apos;s (2005) classification the lock allows only evolution <em>toward</em> &minus;1:{' '}
          <strong>freezing</strong> from above for &gamma;&nbsp;&lt;&nbsp;&frac12; (w&#x2080;&nbsp;&gt;&nbsp;&minus;1,
          w&#x2090;&nbsp;&gt;&nbsp;0), or its phantom mirror from below for &gamma;&nbsp;&gt;&nbsp;&frac12;
          (w&#x2080;&nbsp;&lt;&nbsp;&minus;1, w&#x2090;&nbsp;&lt;&nbsp;0). It excludes thawing <em>and</em> crossing in either
          direction. That is a wider forbidden region than &ldquo;forbids crossing&rdquo;. <strong>It is not a
          discriminating kill, because the family contains &Lambda;.</strong> At &gamma;&nbsp;=&nbsp;&frac12; the model{' '}
          <em>is</em> &Lambda;CDM, so data that prefer thawing over freezing only push the fit to &gamma;&nbsp;=&nbsp;&frac12;.
          The family dies only when &Lambda; itself is excluded in the thawing or crossing direction, and then &Lambda;CDM dies
          with it. The framework&apos;s dark-energy sector is a <em>superset</em> of &Lambda;CDM, so it cannot lose a test
          that &Lambda;CDM passes. Its only branch that differs from &Lambda;CDM is a win branch (freezing away from
          &Lambda; at significance), and that branch is Cardassian-class prior art (Freese &amp; Lewis 2002).
          (Restated 2026-09-23 from &ldquo;a crossing of w = &minus;1&rdquo;, after a simulated-visitor researcher persona pointed out
          the thawing sub-quadrant. <strong style={{ color: '#f59e0b' }}>Corrected 2026-09-27:</strong> the 09-23 wording
          called this &ldquo;a cleaner kill: it fails as soon as the data prefer thawing over freezing&rdquo;. That was wrong
          for the reason above, and a later simulated-visitor researcher persona caught it. The 2026-08-12 direct fit had already
          said TEST-26 is &Lambda;CDM-degenerate on every surviving branch. The TEST-26 registration gates on the project lead.) Scanning &gamma;: zero values reach that quadrant; forcing w&#x2080; to match compels a
          wrong-sign w&#x2090; (offsets 3.4&ndash;5.4&sigma; across the combinations, sign-and-scale statement
          only &mdash; no covariance is claimed).{' '}
          <strong style={{ color: '#f59e0b' }}>Those &sigma; figures did not survive a direct fit</strong> &mdash; see
          &ldquo;The direct fit&rdquo; below: forcing w&#x2080; to DESI&apos;s central value prices a point the
          likelihood never visits. The sign lock is real; its cost is &Lambda;CDM&apos;s cost.
        </p>
        <div style={{
          background: 'rgba(139,92,246,0.07)',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '0.375rem',
          padding: '0.9rem 1.1rem',
          margin: '0.75rem 0',
          fontSize: '0.9rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>The single most informative structural fact:</strong>{' '}
          at &gamma;&nbsp;=&nbsp;1/2 the substituted background is <em>algebraically identical to &Lambda;CDM</em>{' '}
          (C&nbsp;&equiv;&nbsp;&Omega;<sub>m</sub>(z)). The same function at &gamma;&nbsp;=&nbsp;1/2 (the M&ouml;bius member of the
          tanh-log family, C&nbsp;=&nbsp;x/(x+2)) is MOND&apos;s simple-&mu; interpolating function, but only when x is an{' '}
          <em>acceleration</em>, g<sub>obs</sub>/a&#x2080;&prime;, which is the variable the galaxy fit that returns
          &gamma;&nbsp;=&nbsp;0.489 used. Here x is the mean matter <em>density</em>. So the two sectors do not pin one
          parameter twice. Each sector&apos;s incumbent fits its own data (&Lambda; fits DESI, simple-&mu; MOND fits SPARC), and
          both sit at the same special point of one function family, in two different variables. The galaxy law that does share
          cosmology&apos;s variable, density-keyed C(&rho;), fits SPARC best at &gamma;&nbsp;&rarr;&nbsp;0.046 and is refuted
          there (&Delta;BIC&nbsp;+2843). Read with density in both sectors, the framework&apos;s cosmology is &Lambda; and its galaxy
          law fails. Read with each sector&apos;s fitted variable, it is &Lambda; plus MOND. Either way, where it fits it is the
          incumbent it was meant to replace.
        </div>
      </section>

      <section className="section content-width">
        <h2>The covariant check (2026-08-11): the lock dies, the no-go hardens</h2>
        <p>
          The substitution above is not a solution of any covariant theory &mdash; its two assumptions
          (H&sup2;&nbsp;=&nbsp;8&pi;G&rho;<sub>m</sub>/(3C) <em>and</em> &rho;<sub>m</sub>&nbsp;&prop;&nbsp;a&#x207B;&sup3;)
          jointly violate the Bianchi identity of the framework&apos;s own field equation (Appendix D:
          G<sub>&mu;&nu;</sub>&nbsp;=&nbsp;8&pi;G&thinsp;T<sub>&mu;&nu;</sub>/C). One assumption has to give, and
          the two minimal repairs bracket the completion space:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem', margin: '0.75rem 0' }}>
          <div className="card">
            <h3 style={{ marginTop: 0, fontSize: '0.95rem' }}>Completion A &mdash; keep the field equation as written</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
              The Bianchi identity forces &rho;/C&nbsp;&prop;&nbsp;a&#x207B;&sup3;, so the background is{' '}
              <strong>exactly Einstein&ndash;de Sitter for every &gamma; and every calibration</strong> (verified
              numerically to 10&#x207B;&sup1;&sup3;). The dark-energy sector vanishes identically &mdash;
              Session 100&apos;s &ldquo;dark energy emerges naturally&rdquo; was its conservation assumption read
              back. Bonus pathology: the vacuum floor closes the FRW constraint at finite scale factor &mdash;
              under Session 100&apos;s own calibration the equation has <strong>no FRW solution beyond
              a&nbsp;&asymp;&nbsp;1.04</strong>, about 4% more expansion from today.
            </p>
          </div>
          <div className="card">
            <h3 style={{ marginTop: 0, fontSize: '0.95rem' }}>Completion B &mdash; promote C to a Brans-Dicke-type scalar</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
              The &#x10A;-terms destroy the w&nbsp;=&nbsp;&minus;1 attractor: every &gamma; now ends in a
              finite-scale-factor singularity, the &gamma;&nbsp;=&nbsp;1/2&nbsp;=&nbsp;&Lambda;CDM degeneracy is
              broken (no member of the completed family is &Lambda;CDM), and the <em>literal</em> sign lock dies
              &mdash; mixed-sign (w&#x2080;,&thinsp;w&#x2090;) pairs exist. But{' '}
              <strong>0 of 192 &gamma; values reach the DESI quadrant, at every Brans-Dicke &omega; tested</strong>{' '}
              (0, 1, 5, 50): the completed family crosses the phantom divide in the <em>anti</em>-DESI direction.
              Forcing w&#x2080; to DESI&apos;s value forces w&#x2090;&nbsp;=&nbsp;+0.23&hellip;+0.60 &mdash; wrong
              sign in all four combinations (3.4&ndash;6.3&sigma;, sign-and-scale only). Re-priced by the direct fit
              below: B does not merely miss the quadrant, it <strong>fails the fit</strong> (&Delta;&chi;&sup2; &ge; +79
              vs &Lambda;CDM at every &omega;), and at the Cassini-allowed &omega; &ge; 4&times;10&#x2074; the no-go
              hardens (w&#x2080; = &minus;3.18).
            </p>
          </div>
        </div>
        <p>
          <strong>Why every road ends the same way &mdash; one identity.</strong> For <em>any</em> model whose
          dark energy is algebraically slaved to the matter density (&rho;<sub>DE</sub>&nbsp;=&nbsp;&rho;<sub>m</sub>&middot;F(x),
          x&nbsp;=&nbsp;&rho;&#772;/&rho;<sub>crit</sub>, any F), the continuity equation collapses to
          w<sub>DE</sub>(z)&nbsp;=&nbsp;dlnF/dlnx. The whole expansion history is one static curve read from
          high density to low. DESI&apos;s preferred crossing then requires{' '}
          <strong>&rho;<sub>DE</sub>(x) to have an interior maximum</strong> &mdash; and no completion of
          C&nbsp;=&nbsp;tanh(&gamma;&thinsp;ln(1+x)) produces one: the family yields monotone
          &rho;<sub>DE</sub> (the sign lock), identically zero (completion A), or minimum-type (completion B&apos;s
          anti-DESI crossing). Never a maximum.
        </p>
        <div style={{
          background: 'rgba(245,158,11,0.07)',
          border: '1px solid rgba(245,158,11,0.25)',
          borderRadius: '0.375rem',
          padding: '0.75rem 1rem',
          margin: '0.75rem 0',
          fontSize: '0.88rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#f59e0b' }}>The escape condition, stated exactly:</strong> an interior maximum
          of &rho;<sub>DE</sub>(x). Producing one requires either a new functional commitment for C &mdash; nothing
          in the archive proposes one &mdash; or an independent scalar degree of freedom not slaved to the matter
          density, at which point the model is generic quintessence and the framework contributes nothing. This is
          what any future rescue must exhibit, recorded before DR3 so it cannot be retrofitted after.
        </div>
      </section>

      <section className="section content-width">
        <h2>Which force law generates this sector?</h2>
        <p>
          The framework&apos;s galaxy sector runs on the <em>algebraic</em> law g&nbsp;=&nbsp;g<sub>bar</sub>/C
          (with a post-hoc field-equation patch &nabla;&middot;[C&nabla;&Phi;]&nbsp;=&nbsp;4&pi;G&rho; for momentum
          conservation); its only <em>covariant</em> equation is Appendix D&apos;s. The answer to &ldquo;which one
          generates the cosmology&rdquo; is: <strong>neither, exactly</strong>. Appendix D&apos;s equation on FRW
          gives Einstein&ndash;de Sitter (no dark energy, completion A above); the substitution
          G<sub>eff</sub>&nbsp;=&nbsp;G/C is a third, independent construction that solves no covariant theory and
          is only trustworthy as the far-past limit of completion B. The fork-amplitude diagnostic the site applies
          to the galaxy sector applies here with the same verdict: the sectors are connected by notation, not by a
          single derivation. (See{' '}
          <Link href="/mond-unification" style={{ color: 'var(--color-accent-blue)' }}>Relation to MOND</Link>{' '}
          for the galaxy-sector fork.)
        </p>
      </section>

      <section className="section content-width">
        <h2>The direct fit (2026-08-12): the quadrant rhetoric dissolves, the covariant no-go hardens</h2>
        <p>
          Every DESI statement above was made in CPL (w&#x2080;,&thinsp;w&#x2090;) space, a parameterization the
          family does not live in. The family was then fit <em>directly</em> to DESI DR2 BAO (13 points, per-tracer
          correlations) + Planck 2018 distance priors + the Dovekie SN recalibration (1,820 SNe, full covariance),
          with the pipeline first reproducing DESI&apos;s published w&#x2080;w&#x2090;CDM posture. Three results:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>
            <strong>The substituted family is not &ldquo;3.4&ndash;6.3&sigma; excluded&rdquo; &mdash; it is &Lambda;CDM.</strong>{' '}
            Best &gamma; = 0.487 (&minus;0.021/+0.024; on the mean-density background; read at local density, P(k) pins |2&gamma;&minus;1|&nbsp;&#x2272;&nbsp;10&#x207B;&#x2075;; <span id="de-fit-free-parameters">free in the fit, and refit at every &gamma;: &Omega;<sub>m</sub>, h and &omega;<sub>b</sub>, plus the supernova offset, so &Omega;<sub>m</sub> is not pinned at 0.315 (best 0.304, h = 0.682); the sound horizon is computed from them, not floated separately; the CMB enters as three compressed distance priors, which on this pipeline recover about two-thirds of the evolving-dark-energy preference a full likelihood gives (&Delta;&chi;&sup2; &minus;8.3 against about &minus;12.5 for BAO + CMB). Stated 2026-12-02 after a researcher reader pass assumed &Omega;<sub>m</sub> was fixed, which the page had left open</span>), &Delta;&chi;&sup2; = &minus;0.3 vs &Lambda;CDM with one extra
            parameter; its best member projects to (w&#x2080;, w&#x2090;) = (&minus;0.993, +0.023). (Not the same object as the +0.23&hellip;+0.60 above: that is completion B with w&#x2080; forced to DESI&apos;s value; this is the free best fit of the non-covariant substituted family.) It cannot reach the
            crossing, and the data-level price of that is exactly &Lambda;CDM&apos;s own: +11.0 behind w&#x2080;w&#x2090;CDM
            (~2.9&sigma; for two parameters), no more. <em>(Data combination: DESI DR2 BAO + compressed CMB + one SN sample, DES
            Dovekie. On BAO + compressed CMB alone the in-house gap is 8.3, against DESI&apos;s ~12.5 from the full CMB likelihood:
            compression recovers about two-thirds of it. Named 2026-10-18 after a simulated-visitor researcher persona
            could not reconcile 11.0 with DESI+CMB&apos;s 3.1&sigma;.)</em> The forced-w&#x2080; &sigma; figures were the fifth instance of an
            exclusion-flavoured number that did not survive execution.
          </li>
          <li>
            <strong>Both covariant completions fail the fit outright.</strong> Completion A is exact Einstein&ndash;de
            Sitter: &chi;&sup2; &asymp; 9,900. Completion B is &Delta;&chi;&sup2; = +79 to +187 worse than &Lambda;CDM for
            every &omega; tested &mdash; and (2026-08-19) the published &omega; grid topped out 800&times; inside the region
            Cassini excludes for an unscreened scalar (&omega; &ge; 4&times;10&#x2074;); at the allowed &omega; the no-go
            hardens to w&#x2080; = &minus;3.18. The sector survives current data only in its non-covariant form, and only
            by being &Lambda;CDM.
          </li>
          <li>
            <strong>The first executed cross-sector &gamma; test &mdash; and it has no power to fail.</strong>{' '}
            &gamma;<sub>cosmo</sub> = 0.487 vs &gamma;<sub>galaxy</sub> = 0.489 &ldquo;agree&rdquo; (the archive said 0.1&sigma;; with &sigma;<sub>galaxy</sub> = 0.11 it is 0.02&sigma;) &mdash;
            but &gamma; = &frac12; is exactly &Lambda; <em>and</em> exactly MOND&apos;s simple &mu;, so the two sectors&apos;{' '}
            <em>standard</em> models sit at the same point by construction. Agreement between the two fits is the agreement of
            &Lambda; with the simple &mu;, inherited, with no power to fail. Both reductions are one line of algebra (at &gamma; = &frac12;, &rho;<sub>m</sub>/C = &rho;<sub>m</sub> + 2&rho;<sub>crit</sub>; and <em>any</em> C = &rho;/(&rho;+K) gives
            &rho;<sub>m</sub>/C = &rho;<sub>m</sub> + K, exact &Lambda;, so landing on &Lambda; is a property of the simplest saturating rational function, which
            tanh-log becomes at &gamma; = &frac12;, not of tanh-log), and the scale is fitted separately in each sector, in different variables (mean density here, g<sub>obs</sub> in galaxies), so both datasets landing on the &gamma; where tanh(&gamma; ln(1+x)) becomes a known function carries no evidential weight. The 0.011 is SPARC&apos;s fitted offset from &frac12;
            (a slightly McGaugh-like RAR shape), consistent with zero at &sigma;<sub>&gamma;</sub> = 0.11 (galaxy-limited,
            2026-08-14). Telling that offset from zero would need &sigma;<sub>&gamma;</sub> &asymp; 0.004, and it would answer a
            different question (does SPARC prefer the simple &mu; exactly?), not a cross-sector one.{' '}<strong>And one side of the comparison is excluded by this page&apos;s own perturbation box</strong> under the local-fluid reading: P(k) pins
            |2&gamma;&minus;1| to about 5&times;10<sup>&minus;6</sup>, and 0.487 is |2&gamma;&minus;1| = 0.026, thousands of times outside it. The 0.487 survives only on
            the mean-density (background-only) reading, where there is no pressure perturbation to pin. (Clause added 2026-11-14; a leading-edge simulated-visitor
            persona put the two numbers side by side.){' '}
            <span style={{ color: 'var(--color-text-muted)' }}>(Until 2026-09-23 this item said &ldquo;&gamma; = 0.489 is exactly
            MOND&apos;s simple &mu; &hellip; 0.011 apart by construction&rdquo;. That was wrong: the simple-&mu; point is
            &gamma; = &frac12;, as the box above says. A simulated-visitor researcher persona caught it; the archive ledger carried the
            same sentence and is corrected too.)</span>
          </li>
        </ul>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          Status after this: <strong>Reparametrization</strong>{' '}
          (<Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>badge definitions</Link>;
          the research archive&apos;s ledger files it in its &ldquo;reparametrizations&rdquo; bucket) &mdash; &Lambda;CDM where it
          lives, excluded where it would differ; no novel dark-energy prediction; refutation count unchanged. A
          researcher persona (2026-09-06) asked for a seventh refutation row on the strength of the &sigma; figures
          above; the honest answer is the opposite &mdash; the sector is <em>less</em> refuted than this page said,
          because it is not distinct. Script and inputs:{' '}
          <code style={{ fontSize: '0.8rem' }}>explorer/findings/scripts/fit_gamma_family_to_desi_dr2.py</code>;
          finding <code style={{ fontSize: '0.8rem' }}>gamma-family-direct-fit-desi-dr2-substituted-is-lcdm-covariant-excluded.md</code>.
          (This section was missing from 2026-08-12 to 2026-09-06 while the archive ledger already carried the result;
          the page under-reported its own deflation.)
        </p>
      </section>

      <section className="section content-width">
        <h2>Honest bounds on the DESI comparison</h2>
        <ul style={{ color: 'var(--color-text-secondary)', paddingLeft: '1.25rem', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <li>
            <strong>The comparison is quadrant-level in CPL space, not a fit.</strong> Projecting a monotone
            non-CPL w(z) onto (w&#x2080;,&thinsp;w&#x2090;) has known biases, and whether DESI&apos;s crossing
            preference survives the parameterization is actively debated (Shlivko&nbsp;&amp;&nbsp;Steinhardt 2024;
            Cort&ecirc;s&nbsp;&amp;&nbsp;Liddle 2024; Wolf, Garc&iacute;a-Garc&iacute;a&nbsp;&amp;&nbsp;Ferreira
            2024&ndash;25). That literature is the framework&apos;s <em>best available defense</em> and is cited
            here in both directions: it could rescue the framework from a premature kill, and it could equally let
            a real crossing be dismissed as artifact. The honest adjudication &mdash; fitting the actual
            one-parameter w(z;&thinsp;&gamma;) family to the data &mdash; <strong>was done on 2026-08-12</strong> (section
            above); this bullet read &ldquo;has not been done&rdquo; until 2026-09-06. The CPL-projection debate is now
            moot for the substituted family: it sits at &Lambda;CDM&apos;s corner regardless of parameterization.
          </li>
          <li>
            <strong>The sector has one perturbation theory, and it pins &gamma;.</strong> The locality fork (research
            repo 2026-08-18: &delta;<sub>DE</sub>/&delta;<sub>m</sub>&nbsp;=&nbsp;1&nbsp;+&nbsp;w<sub>DE</sub>) forecast an
            fσ₈ shift of about &minus;0.22% &mdash; &Lambda;CDM-like, 0.10&sigma; &mdash; but that is the{' '}
            <em>pressure-free</em> local reading. Its growth equation omitted the fluid&apos;s pressure (Jeans) term, which
            dominates by (k/aH)&sup2;; with it, P(k) forces |2&gamma;&minus;1|&nbsp;&#x2272;&nbsp;10&#x207B;&#x2075; (box
            above). The &minus;0.22% / 0.10&sigma; figure and &ldquo;power, not data, is the blocker&rdquo; hold only for the
            mean-density (background-only) reading. The &minus;0.22% channel is also <em>not</em> the
            source of TEST-04a&apos;s fσ₈&nbsp;&asymp;&nbsp;0.418, which came from Session 107&apos;s separate
            G<sub>local</sub>/G<sub>global</sub> mechanism (see{' '}
            <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link>). Beyond that channel,
            the CMB-anchored contours the &sigma; figures borrow assume a perturbation model the framework does not have. The
            quadrant statement needs only the signs, which are DESI&apos;s headline result; the &sigma; numbers
            are sign-and-scale contexts, not likelihood statements.
          </li>
          <li>
            <strong>Completion B&apos;s pinning is an ansatz.</strong> C is held to its algebraic trajectory
            C(&rho;&#772;(a)); a true scalar obeys its own equation of motion, and an enforcing sector with
            non-negligible stress is unconstrained by anything in the archive. What is closed is the completion
            the archive&apos;s own structure implies, not every conceivable dynamical extension.
          </li>
          <li>
            <strong>DESI DR2 (w&#x2080;,&thinsp;w&#x2090;), read from the paper&apos;s Table 5</strong> (DESI DR2 Results II,
            arXiv:2503.14738 v3, w&#x2080;w&#x2090;CDM rows; read 2026-10-13): DESI+CMB w&#x2080;&nbsp;=&nbsp;&minus;0.42&nbsp;&plusmn;&nbsp;0.21,
            w&#x2090;&nbsp;=&nbsp;&minus;1.75&nbsp;&plusmn;&nbsp;0.58; +Pantheon+ &minus;0.838&nbsp;&plusmn;&nbsp;0.055, &minus;0.62<sup>+0.22</sup><sub>&minus;0.19</sub>;
            +Union3 &minus;0.667&nbsp;&plusmn;&nbsp;0.088, &minus;1.09<sup>+0.31</sup><sub>&minus;0.27</sub>; +DESY5
            &minus;0.752&nbsp;&plusmn;&nbsp;0.057, &minus;0.86<sup>+0.23</sup><sub>&minus;0.20</sub>. Every combination has
            w&#x2080;&nbsp;&gt;&nbsp;&minus;1 and w&#x2090;&nbsp;&lt;&nbsp;0, the quadrant the sign lock forbids. The preference over
            &Lambda;CDM is 3.1&sigma; (DESI+CMB) and 2.8&ndash;4.2&sigma; with supernovae (abstract).
          </li>
          <li>
            <strong>Nothing on this page is a new counted refutation.</strong> The refutation count stays at its
            audited value; this sector&apos;s status is Reparametrization (it nests &Lambda;CDM and has no win branch), and the readings excluded on this page are excluded readings, not counted kills.
            Completion A&apos;s Einstein&ndash;de Sitter exclusion rests on the 1998 dark-energy discovery, not on
            new statistics.
          </li>
        </ul>

        <div id="growth-readings" className="card" style={{ marginTop: '1.25rem', scrollMarginTop: '5rem', borderLeft: '3px solid #f59e0b' }}>
          <h3 style={{ marginTop: 0 }}>One observable, three readings: growth fσ₈ at z = 0.51</h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--color-text-primary, inherit)' }}>
            <strong>The root cause first: the background is defined, the perturbations are not.</strong> The substitution
            G &rarr; G/C fixes the expansion history, but without an action there is no unique rule for how C enters the
            growth of structure, so there is no unique growth prediction. The three numbers below are three choices of that
            rule, not three measurements of one prediction.
          </p>
          <p style={{ fontSize: '0.88rem', color: 'var(--color-text-secondary)' }}>
            A researcher visitor (2026-10-07) found two incompatible growth numbers on this site, &minus;0.22% here and
            0.418 (12% suppression) on TEST-04a, and asked the obvious question: if gravity is G/C with C &le; 1, why
            would growth ever be <em>suppressed</em>? The answer is that the archive contains three different ways of
            putting C into the growth equation, and they disagree on the sign.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
              <thead>
                <tr><th style={{ padding: '0.35rem 0.5rem', textAlign: 'left', verticalAlign: 'bottom' }}>Reading</th><th style={{ padding: '0.35rem 0.5rem', textAlign: 'left', verticalAlign: 'bottom' }}>How C enters the growth source</th><th style={{ padding: '0.35rem 0.5rem', textAlign: 'left', verticalAlign: 'bottom' }}>fσ₈(0.51)</th><th style={{ padding: '0.35rem 0.5rem', textAlign: 'left', verticalAlign: 'bottom' }}>Status</th></tr>
              </thead>
              <tbody>
                <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Session 107 ratio</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>G<sub>local</sub>/G<sub>global</sub> = C<sub>cosmic</sub>/C<sub>galactic</sub> &lt; 1</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>0.418 (&minus;12%)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>The number TEST-04a carries. Rests on a C<sub>cosmic</sub> &ne; C<sub>galactic</sub> distinction withdrawn in the archive 2026-08-11; the current framework does not contain it.</td></tr>
                <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Dark-energy fluid (background-only)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>&delta;<sub>DE</sub>/&delta;<sub>m</sub> = 1 + w<sub>DE</sub>; gravity unmodified</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>&asymp; 0.473 (&minus;0.22%)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>&Lambda;CDM-like. With the fluid&apos;s pressure term, P(k) pins &gamma; = &frac12; to ~10<sup>&minus;5</sup> (box above).</td></tr>
                <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Uniform G/C</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>The same G &rarr; G/C that builds H&sup2; = 8&pi;G&rho;<sub>m</sub>/(3C) also sources perturbations. Since C &equiv; &Omega;<sub>m</sub>(a) on this background, the boost is 1/&Omega;<sub>m</sub>(a): 1.6 at z = 0.51, 3.2 today, for any &gamma;</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>0.575 (+21%); &sigma;₈(0) = 0.916</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Computed 2026-10-07 (estimate; ΛCDM background, CMB-era amplitude held fixed). Enhances growth. Sits +1.0&sigma; from DESI DR1&apos;s LRG1 bin (0.516 +0.057/&minus;0.066; corrected 2026-10-10, it read +0.4&sigma; against a value derived from the QSO row), but that bin was already published, so this is a retrodiction. Its &sigma;₈ is 2.2&sigma; above DESI&apos;s 0.841 &plusmn; 0.034 (a GR-conditioned number). No covariant theory exists for it, and Cardassian modified-gravity branches over-produce the ISW effect (Koivisto et al. 2005). <strong>Excluded by existing data (explorer 2026-10-07):</strong> ISW sign flip and &Sigma;<sub>1</sub> &asymp; 1.6 without slip; S<sub>8</sub> +4.7&sigma; with lensing unmodified (see below). Not a prediction.</td></tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.6rem' }}>
            <strong>So the sign is a modelling choice, not a prediction.</strong> The framework&apos;s own G/C, applied
            uniformly, <em>enhances</em> growth; the suppression came from a ratio of two C&apos;s that the framework no longer
            has. Any DESI DR2/DR3 growth registration has to say which row it tests before the data arrive. As adopted,
            TEST-04a tests the first row. <strong>The uniform reading has since been checked against existing data, and it is
            excluded</strong> (explorer 2026-10-07, pre-registered at site <code>be3ecba</code>). How C enters light deflection is not
            specified anywhere in the archive, so both options were run. If lensing feels the same G/C (no slip, the plain reading),
            the lensing potential grows 2.7&times; from z = 3 to today. The ISW&ndash;galaxy cross-correlation then flips sign (proxy
            A &asymp; &minus;8.5 against the observed &asymp; +1.0 &plusmn; 0.2), which is the same categorical test that ruled out the cubic Galileon.
            &Sigma;<sub>1</sub> &asymp; 1.6 sits about 20&sigma; from DESI DR1&apos;s 1.021 &plusmn; 0.029. If lensing is left unmodified, which needs a slip
            mechanism the framework does not supply, S<sub>8</sub> = 0.890 is +4.7&sigma; from KiDS-Legacy, and the lensing-free DESI+CMB
            &mu;<sub>0</sub> sits about 3.5&sigma; off. The ISW proxy is a Limber kernel ratio, not a Boltzmann-code C<sub>&#x2113;</sub>; the
            sign is robust, the size indicative. With row 1 withdrawn, row 3 excluded and row 2 equal to &Lambda;CDM to 0.2%, <strong>no live
            growth reading differs from &Lambda;CDM at DESI DR2 precision</strong>. The explorer recommends retiring TEST-04a as a discriminating
            test; that decision gates on the project lead. Finding: <code>explorer/findings/uniform-g-over-c-growth-is-excluded-isw-sign-flips-...md</code>.
            The researcher visitor who expected the +21% reading to be in trouble with ISW and S<sub>8</sub> (2026-10-08) was right.
            Script: <code>maintainer/scripts/growth_under_uniform_G_over_C.py</code> (+ <code>_output.txt</code>; two of its
            three written predictions failed: the enhancement is late-time-limited, so smaller than expected).
          </p>
          <p id="modified-g-llr" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginTop: '0.6rem', background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '0.375rem', padding: '0.6rem 0.8rem' }}>
            <strong>The modified-G reading also fails locally, with no growth model needed (added 2026-11-05).</strong> If
            G<sub>eff</sub> = G/C(&rho;&#772;<sub>m</sub>) is the G that binds the Earth and the Moon, it drifts as the mean density
            falls: &#x0120;/G = 3H<sub>0</sub> &middot; d ln C/d ln &rho;. With C<sub>0</sub> = &Omega;<sub>m</sub>, at &gamma; = &frac12; this is
            exactly 3(1 &minus; &Omega;<sub>m</sub>)H<sub>0</sub> = <strong>1.4&times;10<sup>&minus;10</sup> per year</strong>. Lunar laser ranging
            measures (7.1 &plusmn; 7.6)&times;10<sup>&minus;14</sup> per year (Hofmann &amp; M&uuml;ller 2018). The prediction is positive (G rises as the density falls), so the limit that applies is the upper 2&sigma; edge,
            2.2&times;10<sup>&minus;13</sup>: the reading is out by 635&times; at &gamma; = &frac12;. The current edition, Biskupek et al. 2021, measures (&minus;5.0 &plusmn; 9.6)&times;10<sup>&minus;15</sup>; its upper
            2&sigma; edge is 1.4&times;10<sup>&minus;14</sup>, 16&times; tighter on the predicted side, which puts the reading out by about 10<sup>4</sup>&times;. (The &ldquo;9.2&times; tighter&rdquo; quoted on other pages
            compares the largest |&#x0120;/G| either edition allows, 2.2&times;10<sup>&minus;13</sup> against 2.4&times;10<sup>&minus;14</sup>; that is the right ratio where the sign is not predicted, as for the Sun&apos;s motion through local density, and
            the wrong one here. This line also printed &ldquo;about 2,000&times;&rdquo; until 2026-12-02, which divided by the 2018 central value, a measurement 0.9&sigma; from zero and not a limit; two reader passes asked for it to go.)
            On the 2018 edge the factor is at least 527&times; (the smallest value, at &gamma; = 0.3, where d ln C/d ln &rho; is lowest) for every &gamma; from 0.3 to 3 (<code>maintainer/scripts/de_modified_g_reading_vs_llr.py</code>). The same
            G<sub>eff</sub> is what the uniform growth row applies, so that row is now excluded twice, once by ISW and once by the Moon. The
            dark-energy-fluid reading, with gravity unmodified, has &#x0120; = 0 and is untouched; it is ordinary Cardassian-class dark
            energy. The local-density version of G/C is the separate LLR exclusion on{' '}
            <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link> (item 6). A researcher
            simulated-visitor persona raised this on 2026-11-05; script{' '}
            <code>maintainer/scripts/de_modified_g_reading_vs_llr.py</code> (predictions in its header before it ran; 3/3 held; the
            identity d ln C/d ln &rho; = 1 &minus; &Omega;<sub>m</sub> at &gamma; = &frac12; reproduces to 10<sup>&minus;10</sup>). Not a counted refutation:
            no archive document asserted that the cosmic G/C governs local dynamics.
          </p>
        </div>
      </section>

      <section className="section content-width">
        <h2>The test: TEST-26 (proposed; State: Self-Eliminating-or-Tie)</h2>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          &ldquo;Self-Eliminating-or-Tie&rdquo; is an{' '}
          <Link href="/glossary#test-card-states" style={{ color: 'var(--color-accent-blue)' }}>operational state</Link>, not a badge:
          no outcome selects the framework. Here the kill is shared with &Lambda;CDM and the win with constant-w Cardassian.
        </p>
        <p style={{ padding: '0.75rem 1rem', borderLeft: '3px solid #f59e0b', background: 'rgba(245,158,11,0.06)' }}>
          <strong>Read this first (2026-09-27):</strong> TEST-26 cannot single out the framework. Its kill fires only
          when DR3 excludes &Lambda; in the thawing or crossing direction, and that outcome refutes &Lambda;CDM equally. On
          the local-fluid reading, existing P(k) already pins |2&gamma;&minus;1|&nbsp;&#x2272;&nbsp;10<sup>&minus;5</sup> (and every &gamma; &lt; &frac12; is gradient-unstable), so the
          sector <em>is</em> &Lambda; there. On the mean-density reading &gamma; is free, and the only non-&Lambda; outcome is
          freezing, which is a win branch for a known model class. <strong>The win side is shared too (explorer
          2026-10-08, pre-registered <code>f3e045e</code>):</strong> on DR3-like Asimov data the 2002 constant-w Cardassian
          fits any DR2-allowed point on the framework&apos;s curve to &Delta;&chi;&sup2;&nbsp;&le;&nbsp;0.42, in all 11 precision
          arms. Resolving the curve&apos;s shape at 2&sigma; needs a &ge;&nbsp;9.3&sigma; departure from &Lambda;, which needs
          &gamma;&nbsp;&asymp;&nbsp;0.30, and DR2 excludes that at &Delta;&chi;&sup2;&nbsp;=&nbsp;137. No TEST-26 outcome singles
          out the framework: it is a test of &Lambda;CDM with the framework attached. It is kept on record so that a tie cannot later be read as a success. It is not a decisive test of
          Synchronism.
        </p>
        <p>
          A prospective registration against DESI DR3 (~2027&ndash;28) is drafted on{' '}
          <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Top Decisive Tests</Link>:
          the kill fires if DR3 excludes &Lambda; in the thawing or crossing direction (w&#x2080; &gt; &minus;1 with w<sub>a</sub> &lt; 0, whether or not w = &minus;1 is crossed), the region the sign lock forbids, with a
          pre-committed projection-robustness check; the &ldquo;confirming&rdquo; branch is a tie (the
          substituted &gamma;&nbsp;=&nbsp;1/2 branch <em>is</em> &Lambda;CDM &mdash; though that identity is
          itself substitution-conditional, since completion B has no &Lambda;CDM member). Recorded now so a
          later tie cannot be read as a success. Adoption gates on the operator.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
          Provenance chain: sector derived 2025-12-08 (Session 100) &middot; this site falsely declared
          &ldquo;no dark-energy sector exists&rdquo; 2026-07-22&ndash;08-10 (negative existence claim verified
          against compilation docs only &mdash; the standing rule adopted from that failure is that compilation
          documents can prove presence, never absence) &middot; w(z) arithmetic corrected and sign lock derived
          2026-08-10 &middot; covariant completions derived, lock killed, no-go hardened to model class
          2026-08-11 &middot; independently re-verified in the research repo 2026-08-12. Full audit trail:{' '}
          <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
        </p>
      </section>

      <ScriptsNote />
      <RelatedConcepts currentPath="/dark-energy" />
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>corrected 2026-09-27 from &ldquo;the framework&apos;s one live falsifiable position&rdquo;; until 2026-11-05 this page also called it &ldquo;a live position&rdquo; here and &ldquo;a currently-disfavoured falsifiable position&rdquo; further down, three statuses for one sector</li>
          <li>Corrected 2026-10-09; this sentence previously read &ldquo;wins only if the data move into the quadrant it allows&hellip; not impossible by construction&rdquo;, 2026-09-14. That sentence was right that a tie-on-fit can win on selection in principle, and wrong that the shape could be resolved: it is a level difference, not a shape difference, at DR3 precision.</li>
          <li>&minus;1.24 at &Omega;<sub>m</sub>&nbsp;=&nbsp;0.30, the value this sentence quoted until 2026-10-21 without naming its &Omega;<sub>m</sub></li>
          <li>Corrected 2026-09-24: this box used to say &ldquo;one algebraic fact with two faces&rdquo; and &ldquo;both sectors independently pin the framework&rdquo; (retired wording). That contradicted the notation-not-derivation paragraph further down this page.</li>
          <li>Until 2026-10-13 this item said the centrals were carried from the abstract and &ldquo;should be re-verified&rdquo;; a simulated-visitor researcher persona noted it was one lookup.</li>
          <li>worded &ldquo;requires the crossing&rdquo; until 2026-10-26; a thawing-only result would have killed the family without firing that text</li>
        </ul>
      </details>
    </>
  );
}
