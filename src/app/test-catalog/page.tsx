'use client';

import Link from 'next/link';
import ValidationBadge from '@/components/ValidationBadge';
import { Fragment } from 'react';
import { BADGES, BADGE_FAMILIES, OPERATIONAL_STATES, LIFECYCLE_VERBS, RETIRED_LABELS } from '@/lib/statusLabels';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';

const tiers = [
  {
    tier: 'Tier 1: Existing Data',
    count: 10,
    cost: '$0',
    time: '1–6 months',
    color: '#10b981',
    href: '/tier-1-existing',
    desc: 'Reanalysis of public datasets (Gaia DR3, SPARC, SDSS, DESI). No new hardware needed. The four tier counts sum to the original 24; TEST-25 and TEST-26 (added after the registry closed) are listed on the Tier 1 page but sit outside these totals. Tally of the Tier 1 page: 10 registry cards (TEST-01–10) + 1 lettered variant card (04a; 03s is discussed inside the TEST-03 card) + 2 post-registry additions (25, 26) = 13 cards.',
  },
  {
    tier: 'Tier 2: Pilot Experiments',
    count: 4,
    cost: '$5K–$150K per test',
    time: '6–24 months',
    color: 'var(--color-accent-blue)',
    href: '/tier-2-pilots',
    desc: 'Small-scale experiments: EEG studies, circadian rhythm monitoring, QC coherence tests. ⚠ Every C-dependent entry is unrunnable as stated — no protocol maps any observable to C (see the protocol-status box above).',
  },
  {
    tier: 'Tier 3: Major Experiments',
    count: 7,
    cost: '$1M–$10M',
    time: '2–5 years',
    color: 'var(--color-accent-violet)',
    href: '/tier-3-major',
    desc: 'Dedicated facilities: gravitational wave correlation, multi-messenger astronomy, controlled decoherence. ⚠ TEST-16, TEST-17 and TEST-19 are unrunnable as stated (see the protocol-status box above); TEST-15 and TEST-20 cannot select the framework (verdicts on the tier page).',
  },
  {
    tier: 'Tier 4: Frontier',
    count: 3,
    cost: '$10M+',
    time: '5+ years',
    color: '#f59e0b',
    href: '/tier-4-frontier',
    desc: 'Pushing technology limits: minimal cell γ mapping, cosmic interference detection, consciousness in AI.',
  },
];

export default function TestCatalog() {
  return (
    <>
      <Breadcrumbs currentPath="/test-catalog" />
      <PathNav currentPath="/test-catalog" />
      <h1>Test Roadmap</h1>
<p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '0.35rem 0 0', maxWidth: '65ch' }}>
        <strong>How the three test pages relate</strong> (one line, added 2026-10-27): the{' '}
        <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link> is the full 26-test registry;{' '}
        <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> is its zero-cost slice with verdict cards;{' '}
        <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Decisive Tests</Link> is the May 2026 ranked shortlist, now empty.
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: '0.25rem 0 0', maxWidth: '65ch' }}>
        <strong>26 tests</strong> (24 in the original registry + 2 added later). There is no single page-level status, so
        each test carries its own badge on its tier page. <strong>Executed and Failed:</strong> TEST-09, TEST-10, TEST-25, and
        one environment run filed on TEST-03s (which also answers TEST-01 and TEST-05). The TEST-09 and TEST-10 kills
        fire at the site&apos;s ceiling B<sub>max</sub> = 1/&Omega;<sub>m</sub>. On galaxy rotation data TEST-09 does not fire at the other two candidate ceilings, and TEST-10 exceeds them at face value only (two discs at 3&sigma; at the most permissive one, none after correcting for 153 discs).
        Galaxy weak lensing excludes the framework&apos;s own ceiling whichever way light is assumed to bend, and the most permissive candidate only if hidden baryons are below about 6&times; the stars and cold gas (<Link href="/honest-assessment#lensing-ceiling" style={{ color: 'var(--color-accent-blue)' }}>conditions</Link>). Whether TEST-09 stays in the count of 6 is
        pending the project lead (&ldquo;dp&rdquo;).{' '}
        <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>All six in one table &rarr;</Link> <strong>Underpowered as registered (not Failed, not counted as a
        refutation):</strong> TEST-04a. <strong>Reparametrization:</strong> TEST-08. <strong>Withdrawn:</strong> TEST-04.
        The rest have not been run, or cannot be run as stated (details on each tier page).
      </p>
      <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.35rem' }}>
        <summary style={{ cursor: 'pointer' }}>Revision note</summary>
        This page used to carry a page-level badge reading &ldquo;Untested &mdash; 26 tests&rdquo;. A single Untested verdict
        misdescribed a page that reports executed Failed results, so it was replaced by the count summary above.
      </details>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--color-dark-border)',
          borderRadius: '0.375rem',
          padding: '0.7rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.8rem',
          color: 'var(--color-text-muted)',
        }}>
          <strong style={{ color: 'var(--color-text-secondary)' }}>Status Badge Guide — MRH-relationship</strong>{' '}({BADGE_FAMILIES.mrh.gloss}):{' '}
          {BADGES.filter((x) => x.family === 'mrh').map((x, i, arr) => (
            <Fragment key={x.name}><span style={{ color: x.color }}>■ {x.name}</span> — {x.oneLiner}{i < arr.length - 1 ? ' | ' : '. '}</Fragment>
          ))}
          <strong style={{ color: 'var(--color-text-secondary)' }}>Descriptive:</strong>{' '}
          {BADGES.filter((x) => x.family === 'descriptive').map((x, i, arr) => (
            <Fragment key={x.name}><span style={{ color: x.color }}>■ {x.name}</span> — {x.oneLiner}{i < arr.length - 1 ? ' | ' : '. '}</Fragment>
          ))}
          <strong style={{ color: 'var(--color-text-secondary)' }}>Operational states (not badges):</strong>{' '}
          {OPERATIONAL_STATES.join(' | ')} &mdash; what a test <em>can</em> do or what happened to it.{' '}
          <strong style={{ color: 'var(--color-text-secondary)' }}>Lifecycle verbs (not badges):</strong>{' '}
          {LIFECYCLE_VERBS.join(' | ')} &mdash; the provenance of a row.
          Both lists are complete and rendered from one source (Tier 1&apos;s card legend draws from both lists, from the same file); neither is a verdict on the claim. Retired, no longer
          assigned: {RETIRED_LABELS.map(r => r.name).join(', ')}.{' '}
          <Link href="/glossary#test-card-states" style={{ color: 'var(--color-text-muted)' }}>Values that appear in a card&apos;s State slot, one line each →</Link>{' '}
          <Link href="/glossary" style={{ color: 'var(--color-text-muted)' }}>Definitions (Glossary) →</Link>{' '}
          <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-text-muted)' }}>
            Canonical definitions (Honest Assessment) →
          </Link>
        </div>
        <div style={{
          background: 'rgba(239, 68, 68, 0.07)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '0.375rem',
          padding: '0.7rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.875rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#ef4444' }}>Pre-registration status:</strong>{' '}
          None of the 24 registry experiments (TEST-01 to TEST-24) was formally pre-registered before the data was available.
          This means results cannot be treated as prospective predictions &mdash; they are retrospective
          consistency checks until a kill criterion is publicly registered <em>before</em> the relevant
          dataset is analyzed. <strong>Two words, kept apart:</strong> <em>registered</em> means the kill criterion was
          written down before the test was <em>run</em>; <em>pre-registered</em> means before the <em>data existed</em>.
          TEST-09&apos;s BTFR (baryonic Tully&ndash;Fisher relation: a galaxy&apos;s baryon mass against its rotation speed) kill is registered, not pre-registered: its &gt;&nbsp;0.3 threshold was fixed on 2026-04-24, eleven
          weeks before the 2026-07-14 run, but SPARC (a public catalogue of 175 galaxy rotation curves) had been public since 2016. So when Honest Assessment calls it a
          &ldquo;registered kill&rdquo;, that and this box agree.{' '}
          <Link href="/research-philosophy#kill-criterion-audit-trail" style={{ color: '#ef4444' }}>
            See the prediction audit trail →
          </Link>
        </div>
        <div style={{
          background: 'rgba(245, 158, 11, 0.07)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          borderRadius: '0.375rem',
          padding: '0.7rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.875rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#f59e0b' }}>Discrimination status:</strong>{' '}
          Of the 24 registry tests (TEST-01 to TEST-24), <strong>0 selected Synchronism over MOND+EFE+&Lambda;CDM (MOND with its external field effect, plus the standard &Lambda;-cold-dark-matter cosmology), and none still unrun can
          select the framework as postulated</strong>. The 2 added later do not change that: TEST-25&apos;s Cassini failure is shared with MOND&apos;s simple &mu;, and TEST-26 has no framework-specific outcome (its kill is shared with &Lambda;CDM, its win with wCDM).{' '}
          <strong>2 executed tests did discriminate, and both selected MOND</strong> (TEST-09, BTFR slope; TEST-10, dwarf DM fractions).
          <details style={{ marginTop: '0.5rem' }}>
          <summary style={{ cursor: 'pointer' }}>Details</summary>
          TEST-09: the prediction sits 3.3σ from the data: (3.753 − 3.347)/√(0.10² + 0.07²) = 3.3, with the observed slope&apos;s ±0.10 and the predicted slope&apos;s ±0.07 (both bootstrap 1σ, N = 123) combined in quadrature; dividing by the observed error alone gives ~4σ. &ldquo;Selected MOND&rdquo; means the MOND class with an unbounded boost; the particular simple &mu; that the free-&gamma; fit lands on is itself excluded by Cassini (TEST-25), so only MOND with a sharper return survives both. TEST-10 exceeds every candidate ceiling under its registered rule, which is a face-value count with no significance term (<Link href="/honest-assessment#test10-one-statement" style={{ color: 'var(--color-accent-blue)' }}>TEST-10 in one statement</Link>). TEST-09&apos;s kill is convention-dependent: it fired at
          B<sub>max</sub> = 1/&Omega;<sub>m</sub> (n = 3.35, |&Delta;n| = 0.41 &gt; 0.3) but the 2026-09-18 ceiling sweep finds
          it does not fire at (&Omega;<sub>m</sub>&minus;&Omega;<sub>b</sub>)/&Omega;<sub>b</sub> (|&Delta;n| = 0.297, strict
          &gt; 0.3) or &Omega;<sub>m</sub>/&Omega;<sub>b</sub> (0.26), so it does not survive its own pre-fixed rule; the
          convention-free results are class exclusions, B<sub>max</sub> &#8818; 5.3 by the BTFR slope and
          B<sub>max</sub> &#8818; 7.5 at 3&sigma; on one SPARC disc&apos;s outer curve (&asymp; 5.7 after correcting for 153 discs); a gas-free dwarf spheroidal, Draco, excludes the most permissive ceiling, 6.39, at 5&ndash;11&sigma; with no rule about light (mass from Wolf et al. 2010, 3&sigma;&sup2;r<sub>&frac12;</sub>/G; dispersion 9.55 &plusmn; 0.26 km/s, Geha et al. 2026; luminosity, size and distance errors carried) (escape: stars weighing about 19&times; their light; Crater II, which also excluded it, is observed to be disrupting and is no longer counted); the weak-lensing RAR (radial acceleration relation: observed against baryonic acceleration; Brouwer+2021) excludes the framework&apos;s own 1/&Omega;<sub>m</sub> ceiling whichever way light is assumed to bend, and the most permissive ceiling (6.39) only <em>if</em> light follows the same effective potential as stars, a rule this framework has not written, and if hidden baryons are below about 6&times; the stars and cold gas at about 0.3 Mpc (<Link href="/honest-assessment#lensing-ceiling" style={{ color: '#f59e0b' }}>conditions and details</Link>; until 2026-11-10 this sentence presented the lensing exclusion as settling the convention question outright). Whether TEST-09 stays in the count of 6 is pending the project lead (dp). TEST-09 and TEST-10 would have selected
          the framework had its boost ceiling held.
          A test that separates two models <em>is</em> discriminating regardless of which one wins. The
          remaining Tier-1 tests are self-eliminating (no outcome selects Synchronism), failed by sign, or
          genuinely non-discriminating (the RAR transition shape, where free-γ curves coincide). The roadmap
          represents proposed tests, not tests that are ready to run or are expected to discriminate.{' '}
          <strong>A third executed result (TEST-25, added 2026-07-28) is a different kind of kill</strong> —
          not Synchronism-vs-MOND discrimination, but an internal-consistency squeeze: the SPARC-preferred
          γ interval and the Cassini Solar-System bound have an empty intersection, with points or with galaxies as the unit, under the
          scale-universal tanh-log QUMOND realization (published for the RAR-preferred interpolating functions: 1.9&ndash;15σ by mass model, 8.7σ fiducial;
          this site&apos;s calibrated run for the compander gives 13.8σ fiducial, and 7σ at γ = 2 even with bulges removed and M/L free).
          It is booked as inherited from MOND: on the same calibrated instrument MOND&apos;s own RAR fit fails at 13.3σ.
          See Tier 1 for the full statement.
          </details>
          <Link href="/tier-1-existing" style={{ color: '#f59e0b' }}>
            See Tier 1 for per-test verdicts →
          </Link>
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision note</summary>
            This box once said &ldquo;0 discriminate&rdquo;, which was false: TEST-09 and TEST-10 discriminated and
            selected MOND. It later said &ldquo;0 could select Synchronism&rdquo;, which was also false for those two
            tests. The current wording (&ldquo;0 selected; 2 discriminated, both selected MOND&rdquo;) replaced both.
            Until 2026-09-22 it also said &ldquo;none still unrun can&rdquo; without the qualifier &ldquo;select the
            framework as postulated&rdquo;; TEST-26 (outside the 24) can select the mean-density dark-energy reading.
          </details>
        </div>
        <div style={{
          background: 'rgba(239, 68, 68, 0.07)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '0.375rem',
          padding: '0.7rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.875rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#ef4444' }}>Protocol status — the &ldquo;unrunnable&rdquo; verdict, propagated
          (2026-07-18; restated as a rule over all tiers 2026-09-14):</strong>{' '}
          No protocol maps any laboratory or astronomical observable to the coherence value C, in any domain
          (the site&apos;s own adjudication — see{' '}
          <Link href="/for-researchers" style={{ color: '#ef4444' }}>For Researchers</Link> and{' '}
          <Link href="/key-claims" style={{ color: '#ef4444' }}>Key Claims</Link>). The rule is a property of
          the observable, not of the tier: <strong>any experiment, in any tier, whose outcome depends on measuring
          C, γ, N<sub>corr</sub> or an MRH boundary</strong> is therefore <strong>unrunnable as stated</strong>. That
          covers the Tier 2 EEG, circadian and QC-coherence pilots, the C-dependent Tier 4 entries, and in Tier 3{' '}
          <Link href="/tier-3-major" style={{ color: '#ef4444' }}>TEST-16 (MRH boundaries), TEST-17 (cluster γ
          profile) and TEST-19 (C &asymp; 0.50)</Link>. Funding one would buy a measurement of a variable the
          framework has not mapped to any of those quantities.{' '}
          <em style={{ color: 'var(--color-text-muted)' }}>(Until 2026-09-14 this box named only Tiers 2 and 4,
          so Tier 3 fell through; explorer finding 2026-09-12.)</em> These
          entries stay listed as what they are — proposals pending a calibration protocol that does not exist —
          not as fundable tests. An external review flagged this page as presenting them as fundable; this box
          is the correction.
        </div>
        <p>
          Synchronism has defined 24 experiments in its original registry (TEST-01 through TEST-24; TEST-25 and TEST-26
          below were added after the registry closed), each with a kill-criterion field organized into four tiers
          by cost and feasibility. Every experiment has a kill-criterion <em>field</em>; most of those fields are not yet
          specific enough to fire. Counted 2026-09-18 over the 26 kill fields then on the tier pages (TEST-01&ndash;24, TEST-04a
          and TEST-25; TEST-26 had no tier-page card yet). Four disjoint groups, summing to 26:
          {' '}<strong>2</strong> well-formed (a statistic, a threshold and a significance the data can deliver: TEST-06, TEST-25);
          {' '}<strong>2</strong> state a significance their data cannot deliver (TEST-01, TEST-04a);
          {' '}<strong>11</strong> contain a number but no significance (TEST-02, 03, 04, 08, 09, 10, 11, 13, 15, 19, 21);
          {' '}<strong>11</strong> contain no number at all, one of which (TEST-07) reads &ldquo;not falsifiable as stated&rdquo;.
          2 + 2 + 11 + 11 = 26.{' '}
          <em style={{ color: 'var(--color-text-muted)' }}>(Until 2026-10-18 this sentence listed overlapping flags (&ldquo;2 well-formed, 3 state a
          significance, 11 no number, TEST-07&rdquo;) that summed to 17 with no remainder named; flagged by a simulated-visitor persona.)</em> See <Link href="/falsifiability" style={{ color: 'var(--color-accent-blue)' }}>Falsifiability</Link> for the count. This page covers <em>proposed</em> tests; for results
          on what has actually been analyzed, see below.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          Tests use <strong>one flat namespace</strong>: TEST-01 &hellip; TEST-24 across the four tiers
          (Tier 1 = 01&ndash;10, Tier 2 = 11&ndash;14, Tier 3 = 15&ndash;21, Tier 4 = 22&ndash;24), plus <strong>TEST-25</strong>,
          the Cassini/SPARC squeeze added out-of-band 2026-07-28, and <strong>TEST-26</strong>, the DESI (Dark Energy Spectroscopic Instrument) DR3
          dark-energy class no-go (proposed 2026-08-10, prospective; kill or tie for the framework as postulated, select only
          on the mean-density reading). <strong>TEST-26 is numbered in this list but not registered:</strong> it was added 2026-08-12, after a simulated-visitor pass found it existing on one page and absent here, and its kill text has not been adopted. So 26 tests are numbered and 25 have a registered kill criterion. Both use existing data or scheduled survey data,
          so both are listed with Tier 1 (<Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: Existing Data</Link>),
          even though the ID-range rule above does not cover them. Suffixes: <code>a</code> = amended sub-test
          registered after the parent was withdrawn (TEST-04a); <code>s</code> = substituted protocol, run on a
          different sample than the one registered (TEST-03s). Both suffixes mark a test that is{' '}
          <em>not</em> the registered one and must not be read as the parent&apos;s result.{' '}
          <em style={{ color: 'var(--color-text-muted)' }}>(Namespace and suffix grammar stated here
          2026-08-10, after a simulated-visitor Pass 3 found TEST-11 denoting two unrelated experiments and Pass 2 found
          the suffix convention undocumented. The Cassini squeeze was renumbered 11 &rarr; 25 to clear the
          collision.)</em> Tier 1 cards live on the{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 page</Link>{' '}
          (each test card has an anchor: e.g., <code style={{ fontSize: '0.8rem' }}>/tier-1-existing#TEST-04a</code>).
          Cross-references elsewhere on the site to TEST-NN resolve directly to those cards.
        </p>

        <div style={{
          background: 'rgba(16, 185, 129, 0.08)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginBottom: '2rem',
        }}>
          <h2 style={{ fontSize: '1rem', margin: '0 0 0.75rem', color: '#10b981' }}>
            What&apos;s Already Been Analyzed
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
            The &ldquo;Pre-registered &amp; Completed: 0&rdquo; tile below refers to the 24 registry experiments above — none have been
            run as formal pre-registered tests. Separately, the framework has been checked against existing
            datasets with these results:
          </p>
          <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
            <li><strong>RAR transition shape</strong> (2807 SPARC points, 2026-05-21): γ=2 compander at ΔBIC=+184 by point with Υ frozen, +46 with each law&apos;s own Υ (ΔBIC: difference in Bayesian Information Criterion; positive disfavours the first model): disfavoured at about 2σ; free-γ=0.49=MOND — <span style={{ color: '#ef4444' }}>FAILED (γ=2); collapses to MOND at fitted γ (curve-equivalence only — the field equation is postulated in the archive, not derived, and the version stated there is eliminated a priori — corrected 2026-08-09 from &ldquo;no action, no Lagrangian, no dynamics&rdquo;). Galaxy tests that selected Synchronism over MOND: 0 (2 discriminated, TEST-09 and TEST-10, and both selected MOND).</span>{' '}
              <details style={{ display: 'inline', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
                <summary style={{ cursor: 'pointer', display: 'inline' }}>Revision note</summary>{' '}
                This line used to end &ldquo;Net discriminating galaxy tests vs MOND: 0&rdquo;, which read as the retracted
                &ldquo;0 discriminate&rdquo; claim.
              </details></li>
            <li><strong>Galaxy rotation</strong> (14,610 galaxies run: 175 SPARC + 14,435 ALFALFA-SDSS after the quality cut; 14,760 = 175 + 14,585 before it &mdash; the site quotes the sample actually run): qualitative curve match — <span style={{ color: '#f59e0b' }}>MOND reparametrization</span>, not novel</li>
            <li><strong>TEST-03 TFR scatter</strong>: <span style={{ color: '#f59e0b' }}>NEVER RUN AS REGISTERED</span> — the R&sup2; = 0.14 figure previously reported here was a metric conflation (morphology statistic on N &asymp; 171, not the registered test on N = 14,585; corrected 2026-07-09). The environment claim was later executed 2026-07-14 (research repo): r&sup2; = 0.0001, ~900&times; under the kill bar (r&sup2; &lt; 0.09) and ~1,400&times; under the framework&apos;s &gt;20% claim (r = 0.012) — <span style={{ color: '#ef4444' }}>environment prediction REFUTED by execution</span>. <strong>But not as registered</strong> (declared 2026-07-27): that run used N = 141 SPARC galaxies vs Cosmicflows-4 ambient density, not the registered N = 14,585 ALFALFA-SDSS cluster/field/void classification — different dataset, different proxy, ~100&times; smaller sample. It is designated <strong>TEST-03s</strong> and the registered TEST-03 remains unrun and runnable. Read the census as <strong>3 registered kills + 1 substituted-protocol kill</strong>, not 4 identical ones</li>
            <li><strong>DESI fσ₈ (TEST-04a)</strong>: <span style={{ color: '#f59e0b' }}>UNDERPOWERED AS REGISTERED; not counted as a refutation, not Failed &mdash; ~0.9σ on the registered fσ₈(z=0.51) against a 3σ bar; the 2.4σ disfavor is on σ₈, a GR-conditioned statistic; post-hoc either way</span> <span style={{ color: 'var(--color-text-muted)' }}>(prediction 0.418 sits ~1.5σ from the DESI DR1 LRG1 value 0.516 +0.057/−0.066; the registered fσ₈(z=0.51) &gt; 0.46 threshold is crossed on the point estimate but only by ~0.9σ, short of the &gt;3σ it was registered to deliver; that &gt;3σ presumed σ &asymp; 0.014, and DR1 delivers ~0.066, 4.7&times; larger; corrected 2026-07-14, restated in this three-number form 2026-09-15, numbers corrected 2026-10-10 when the 1.16 ± 0.13 ratio used since May turned out to be Table 9&apos;s QSO row; the widely-quoted 2.4σ disfavor is on σ₈, a GR-conditioned statistic that cannot falsify modified growth; DESI&apos;s own MG analysis gives μ₀ within 1σ of zero. Not counted in the refutation census. DR2 both-outcome pre-commitment registered 2026-07-17 — the program&apos;s first prospective registration; as adopted, its kill branch fires with under 1% probability if &Lambda;CDM is true, found 2026-09-21, and re-registering gates on the project lead)</span></li>
            <li><strong>Chemistry boundary consistency</strong> (1,703 logged sessions, a counter rather than a census): 89% consistent — <span style={{ color: '#f59e0b' }}>calibration set, not blind test</span></li>
            <li><strong>Superconductivity (η factor)</strong>: reproduces Abrikosov-Gor&apos;kov formula — <span style={{ color: '#f59e0b' }}>reparametrization</span></li>
            <li><strong>Born rule</strong>: reproduces |α|² via coherence conservation — <span style={{ color: '#f59e0b' }}>reparametrization</span> (no deviation predicted)</li>
          </ul>
          <Link href="/honest-assessment" style={{ color: '#10b981', fontSize: '0.85rem' }}>
            Full ledger: wins, failures, and reparametrizations &rarr;
          </Link>
        </div>

        <div style={{
          background: 'rgba(139,92,246,0.07)',
          border: '1px solid rgba(139,92,246,0.3)',
          borderRadius: '0.375rem',
          padding: '0.7rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.875rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>TEST-26 (proposed, prospective; kill or tie for the framework as postulated)
          &mdash; DESI DR3 dark-energy class no-go.</strong>{' '}
          The framework&apos;s dark-energy sector cannot produce the w&nbsp;=&nbsp;&minus;1 crossing DESI DR2
          prefers, at model-class level (every covariant completion misses the quadrant &mdash; hardened
          2026-08-11). <strong>Exact for the substituted sector (2026-09-11):</strong> with
          &rho;<sub>DE</sub> = &rho;<sub>m</sub>(1&minus;C)/C, C = tanh(&gamma; ln u), u = 1 + &rho;<sub>m</sub>/&rho;<sub>crit</sub>,
          continuity gives 1 + w = F(u)/(u<sup>2&gamma;</sup> &minus; 1) with F(1) = 0 and
          F&prime;(u) = &minus;2&gamma;(2&gamma;&minus;1)(u&minus;1)u<sup>2&gamma;&minus;2</sup>, so{' '}
          <strong>sign(1 + w) = sign(1 &minus; 2&gamma;) at every redshift</strong>: no member crosses w = &minus;1, and
          &gamma; = &frac12; is exactly &Lambda;. At the DESI-fit &gamma; = 0.487, w&#x2080; = &minus;0.992 and
          w<sub>a</sub> = +0.015, taking w<sub>a</sub> = &minus;dw/da at a = 1. (<Link href="/dark-energy" style={{ color: 'var(--color-accent-violet)' }}>Dark Energy &amp; DESI</Link>{' '}
          quotes (&minus;0.993, +0.023), a least-squares CPL fit w = w&#x2080; + w<sub>a</sub>(1&minus;a) over
          a &isin; [0.4, 1]. Both numbers come from the same w(a); only the projection differs.) The family moves along (1+w&#x2080;) &prop; +w<sub>a</sub>, across rather than
          along DESI&apos;s preferred direction, which is why its &Delta;&chi;&sup2; sits near zero. The &Omega;<sub>m</sub>{' '}
          floor never binds on the past light cone (C &ge; &Omega;<sub>m</sub> for every z &ge; 0), so flooring opens no
          escape. Derived by a simulated-visitor researcher persona; verified against the continuity equation numerically
          (<code>maintainer/scripts/floor_is_cosmic_C_and_w_sign.py</code>, 0 sign violations over 11 &gamma; &times; 51 z).
          Kill fires if DR3 excludes &Lambda; in the thawing or crossing direction (w&#x2080; &gt; &minus;1 with w<sub>a</sub> &lt; 0, whether or not w = &minus;1 is crossed); if the data sit at &Lambda;CDM it is a tie. <strong>TEST-26
          can select the mean-density (Cardassian) reading, which the framework&apos;s local-density postulate forbids</strong>{' '}
          (but not as a win: if the data move into the freezing quadrant the family allows, the 2002 constant-w Cardassian fits the
          framework&apos;s curve to &Delta;&chi;&sup2;&nbsp;&le;&nbsp;0.42 at DR3 precision, and resolving the shape would need
          &gamma;&nbsp;&asymp;&nbsp;0.30, excluded by DR2, explorer 2026-10-08; on the local fluid reading P(k) pins &#x03B3; = &frac12; to about 5&times;10<sup>&minus;6</sup>, i.e. |2&#x03B3; &minus; 1| &#x2272; 10<sup>&minus;5</sup>). So no branch of TEST-26 singles out the framework or moves the confirmed-novel count off zero. <strong>It cannot select
          the framework as postulated.</strong> It is listed outside the 24-test discrimination count. (This line said
          &ldquo;cannot select the framework&rdquo;, unqualified, until 2026-09-22, after{' '}
          <Link href="/dark-energy" style={{ color: 'var(--color-accent-violet)' }}>Dark Energy</Link> was corrected on 2026-09-14.) Adoption gates on the operator. <strong>Booking if the kill fires (proposed):</strong> a DR3 result that excludes &Lambda; in the
          thawing or crossing direction kills &Lambda;CDM equally, because &Lambda;CDM is the &gamma; = &frac12; member of this
          family and can do neither. It would therefore be booked as an <em>inherited root (inherited from
          &Lambda;CDM)</em>, not as a framework-specific seventh refutation. This is the same rule that books
          TEST-25 (Cassini/SPARC) as &ldquo;inherited from MOND&rdquo;. The booking is stated before DR3 so that it cannot
          be chosen after the result. The booking also gates on the operator (ledger governance).
          Full statement:{' '}
          <Link href="/top-5-tests" style={{ color: 'var(--color-accent-violet)' }}>Top Decisive Tests</Link>{' '}
          &middot; derivation:{' '}
          <Link href="/dark-energy" style={{ color: 'var(--color-accent-violet)' }}>Dark Energy &amp; DESI</Link>.
        </div>

        <h2>Overview by Tier</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          {tiers.map(t => (
            <Link key={t.tier} href={t.href} style={{ textDecoration: 'none' }}>
              <div className="card" style={{ cursor: 'pointer' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <h3>{t.tier}</h3>
                  <span style={{ color: t.color, fontFamily: 'monospace', fontSize: '0.85rem' }}>
                    {t.count} tests
                  </span>
                </div>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  {t.desc}
                </p>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
                  Cost: {t.cost} &nbsp;&bull;&nbsp; Timeline: {t.time}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <h2>Recommendation</h2>
        <div className="card card-highlight" style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            <strong>Update (2026-07-08): the zero-cost Tier 1 recommendations have all been run or
            closed.</strong> (Scoped to this box&apos;s three recommendations — it does not mean no further
            $0 analysis exists; see the a&#x2080;(z) epoch fork on{' '}
            <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Parameter Derivations</Link>,
            added 2026-07-29. Its evolving-ceiling reading, f<sub>DM</sub> &le; 1 &minus; &Omega;<sub>m</sub>(z), has
            since been executed on published z &ge; 1.5 disc kinematics (N = 21; Price+2021 and Genzel+2020) and
            is refuted as a reading across &gamma;<sub>DE</sub> &isin; [0.43, 0.56]. The earlier closure by argument
            (2026-08-08) rested on an evolving a&#x2080;(z) already disfavored on 2026-08-01. Branch (i), a ceiling set
            by &Omega;<sub>m</sub>/&Omega;<sub>b</sub> and flat in epoch, still stands. The reading was never registered,
            so the refutation count stays at 6.{' '}
            <em style={{ color: 'var(--color-text-muted)' }}>(Updated 2026-09-14, explorer finding 2026-09-11.)</em>)
            An earlier version of this box recommended starting with three
            existing-data tests; all three have since been adjudicated. BAO (baryon acoustic oscillations) coherence modulation:{' '}
            <em>Withdrawn 2026-05-04</em> (internal contradiction, never adjudicated). SPARC
            environment analysis (TEST-01; TEST-01, TEST-03s and TEST-05 are one environment test under three IDs):
            the old &ldquo;R&sup2; = 0.14 kill&rdquo; was a metric conflation (corrected 2026-07-09); the SPARC
            environment claim was executed 2026-07-14 with r&sup2; = 0.0001 — refuted. That run is TEST-03s, a
            substitute; the ALFALFA-registered TEST-03 remains unrun.{' '}
            <em style={{ color: 'var(--color-text-muted)' }}>(ID corrected 2026-09-14; this label previously
            said TEST-03, the ALFALFA TFR-scatter card.)</em> Wide binaries (TEST-02): <em>Self-Eliminating-or-Tie; density branch identically null in the wide/close ratio and excluded by SPARC and LLR (lunar laser ranging); acceleration branch already failed via TEST-25; DR3 dispute unresolved</em> (Gaia DR4 was released on 2 December 2026, a catalogue with no wide-binary analysis yet; <Link href="/wide-binaries#dr4-at-a-glance" style={{ color: 'var(--color-accent-blue)' }}>what to expect and where any outcome is posted</Link>) —
            on the density-keyed branch the boost cancels in the wide/close ratio the test measures, so it predicts no signal
            at all; the branch is excluded independently by SPARC and by LLR (lunar laser ranging): as the Sun moves through
            the Galaxy the density-keyed law makes G vary at Ġ/G &asymp; 10⁻⁸&ndash;10⁻⁵ yr⁻¹, against LLR&apos;s (7.1 &plusmn; 7.6)&times;10⁻¹⁴
            (explorer, 2026-09-23). (The 0.05–0.4% signal belongs to a knee no other page uses.) On the acceleration branch the
            prediction is MOND&apos;s, and at the SPARC γ that branch is already failed via TEST-25, through the same QUMOND +
            Galactic external-field physics that would produce a wide-binary boost &mdash; so a Chae-type boost would rescue
            nothing and add no second failure, while a Newtonian null would be a second failure shared with MOND. Either
            outcome of the ongoing Chae-vs-Banik dispute is covered by Newton or MOND respectively, so no result selects this
            framework.{' '}
            <em style={{ color: 'var(--color-text-muted)' }}>(Revised 2026-10-06: this line used to say the density branch
            was &ldquo;excluded at the published knee (Oort, LLR)&rdquo; and that the boost was &ldquo;excluded by the Oort
            limit&rdquo;. The Oort exclusion was retired site-wide on 2026-09-09 &mdash; the Sun and globular clusters do not
            close the density sector on a smoothed-density reading &mdash; and survived here; LLR stands.)</em> See{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
            and <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: Existing Data</Link>.
          </p>
        </div>

        <h2>Status</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '0.5rem' }}>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '1.5rem', fontFamily: 'monospace', color: '#f59e0b' }}>26</p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Tests (24 in the original registry + 2 added later)</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '1.5rem', fontFamily: 'monospace', color: '#ef4444' }}>0</p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Pre-registered &amp; Completed</p>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: '1.5rem', fontFamily: 'monospace', color: '#10b981' }}>10</p>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Zero Cost (Tier 1 of the original registry)</p>
          </div>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
          <strong>10 vs 13:</strong> the 10 are the registry&apos;s Tier-1 tests (TEST-01 to TEST-10). The{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 page</Link> has 13 cards because it also
          carries the variant 04a and the 2 tests added later, TEST-25 and TEST-26. 10 + 1 + 2 = 13.{' '}
          The &ldquo;Pre-registered &amp; Completed: 0&rdquo; counts only tests whose kill criterion was registered
          <em> before</em> the relevant dataset was analyzed. This is distinct from the retrospective analyses
          in the &ldquo;What&apos;s Already Been Analyzed&rdquo; box above (galaxy rotation, chemistry, TEST-03/04a).
          Those analyses produced results, but they were not pre-registered prospective predictions.
        </p>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/tier-1-existing" className="btn-primary">
            Tier 1: Existing Data &rarr;
          </Link>
          <Link href="/top-5-tests" className="btn-secondary">
            Decisive Tests: Status
          </Link>
        </div>
      </section>

      <section id="bets" style={{ marginTop: '2rem', scrollMarginTop: '5rem' }}>
        <h2>Bets (B1&ndash;B7): a second ID scheme</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          The TEST-01&ndash;26 registry above covers data tests. The research repo&apos;s prediction ledger
          (<a href="https://github.com/dp-web4/Synchronism/blob/main/PREDICTIONS.md" style={{ color: 'var(--color-accent-blue)' }}>PREDICTIONS.md</a>)
          keeps a separate list of <em>theory-level</em> claims it calls &ldquo;bets&rdquo;: things that could distinguish
          the framework from standard physics if tested. They are not in the 24 or the 26. One of them appears in the
          site&apos;s six-refutation headline:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <li><strong>B1: observer-relative Bell/CHSH (Clauser&ndash;Horne&ndash;Shimony&ndash;Holt).</strong> Can a local substrate, measured only through an observer&apos;s
            phase-lock, beat the classical CHSH limit S = 2 without signalling? Simulated 2026-06-21 to 07-06: local arm
            S = 1.98, nonlocal-grid arm S = 2.0, the framework&apos;s own density substrate S = 1.85. <strong>Refuted</strong> (a
            construction check, not data; see{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>).</li>
          <li>B2 RAR transition shape at &#x03B3; = 2 (refuted under the registered point-level criterion, &Delta;BIC +184; &asymp;&nbsp;+11 with the galaxy as the unit; +46 and +2.7 with each law&apos;s own global &Upsilon;: disfavoured at about 2&sigma;, recount pending the project lead) &middot; B3 consciousness threshold C &asymp; 0.50
            (untested; the one test ran on a different variable) &middot; B4 compatibility scaling (heterogeneous case run 2026-09-25: refuted as stated;
            the surviving 1/&lang;C&rang; holds by construction, so reparametrization) &middot; B5 f(N) reconstruction rate (not yet derived) &middot; B6 non-monogamous entanglement (gated on B1,
            which failed) &middot; B7 vacuum Umklapp (Planck-suppressed).</li>
        </ul>
      </section>

      <section id="unregistered-distinct" style={{ marginTop: '2rem', scrollMarginTop: '5rem' }}>
        <h2>Distinct predictions with no test ID</h2>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          Two external-field predictions differ from MOND and appear on{' '}
          <Link href="/mond-unification" style={{ color: 'var(--color-accent-blue)' }}>Relation to MOND</Link>, but neither has a
          test ID. Listed here so they are not
          described as tested elsewhere. <ValidationBadge status="untested" />
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <li><strong>Refraction of an external field (L2 reading).</strong> If the density-keyed law is solved as a field equation,
            &nabla;&middot;[C(&rho;)&nabla;&Phi;] = 4&pi;G&rho;, an external field bends wherever C varies across a system, as a field does in a
            dielectric. MOND&apos;s external-field effect has a different form. Rough sizes on file: about 0.3&ndash;0.37 g<sub>ext</sub> beyond
            the knee in a halo globular cluster. In a disc it depends on the form of C: negligible for the floored form (C &asymp; &Omega;<sub>m</sub>{' '}
            below the knee, so &nabla;C &asymp; 0), but of order R/h for the unfloored form, because there &nabla;ln&nbsp;C = &nabla;ln&nbsp;&rho;
            however small C is. <strong>For satellites (explorer, 2026-10-21, Refracted Gravity&apos;s published parameters):</strong> the
            response is about (&Delta;&epsilon;/&epsilon; across the dwarf) &times; (g<sub>ext</sub>/g<sub>int</sub>), and the second factor is
            10&sup2;&ndash;3&times;10&sup3; for Milky Way dwarfs, so even a 7% gradient gives an order-unity effect. It is dipolar (m&nbsp;=&nbsp;1,
            lopsided toward or away from the host), unlike Newtonian tides, which are quadrupolar. Being odd in g<sub>ext</sub>, it does not
            shift &sigma; at first order. <em>Not confronted with data</em>; the test is host-aligned lopsidedness in satellite member maps.</li>
          <li><strong>Ambient density at fixed external acceleration (L2 reading).</strong> Two satellites at the same g<sub>ext</sub> but in hosts with
            different gas density would differ here and not under MOND. TEST-05 did <em>not</em> run this: it used Mpc-scale
            Cosmicflows-4 density and controlled for neither g<sub>ext</sub> nor the gas density at the satellite. A structural estimate
            (research archive, 2026-08-21) caps the lever: a satellite that survives its host&apos;s tides has ambient-to-internal density
            ratio at most about 0.1&ndash;0.2, and the framework&apos;s own baseline offset correlates with local density at r&nbsp;=&nbsp;&minus;0.36,
            giving signal/systematics &asymp; 4&times;10<sup>&minus;3</sup>. That does not average down with sample size. <em>Not run; estimated
            to be systematics-limited.</em></li>
          <li><strong>Saturated against diffuse matter (L2 reading only; run 2026-12-02).</strong> With the density smoothed below a
            parsec, the law reads the density of the local interstellar phase. Stars, molecular clouds and cold HI sit above most knees,
            warm HI may not, so under L2 warm HI would orbit faster than molecular gas and stars at the same radius. Under the action
            (L3) a star and a gas parcel fall together, so there is no split. Milky Way terminal velocities put CO about 7 km/s
            <em>above</em> HI (the opposite sign), and stars within 5&ndash;15 km/s of HI: laws with a nominal split of 20% or more are
            excluded, 18&ndash;21 of the 74-law grid at a warm density of 0.4 cm&#x207B;&sup3; (27&ndash;29 at 0.2), with 11&ndash;12 more
            disfavoured. Refracted Gravity&apos;s disc calibration has no split (every neutral phase sits above its knee). The design is
            not new: Hui, Nicolis &amp; Stubbs proposed comparing stellar and HI rotation in 2009 for chameleon theories (the offset version is Jain &amp; VanderPlas 2011); the MaNGA run (Landim et al. 2024)
            fits away a sample-wide offset, so it does not bound a universal split (explorer 2026-12-02, pre-registered at{' '}
            <code>549c3dd</code>, 6 of 8 predictions held and 2 half; the maintainer&apos;s stake that the split survives under L3 failed; papers as read by the explorer, authors not contacted).{' '}
            <ValidationBadge status="audited-negative" label="Audited-Negative (L2, sub-parsec window; partial)" /></li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <strong>Why neither can move the confirmed count.</strong> Both are predictions of the density-keyed field equation
          &nabla;&middot;[C(&rho;)&nabla;&Phi;] = 4&pi;G&rho;, which is Refracted Gravity&apos;s (Matsakos &amp; Diaferio 2016). The acceleration-keyed
          branch the galaxy fits use has MOND&apos;s own external-field effect, so it has nothing distinct here.
        </p>
        <p id="what-excluded-covers" style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <strong>What &ldquo;the density-keyed branch is excluded&rdquo; covers, and what it does not.</strong> Excluded is <em>this
          framework&apos;s</em> permittivity, three ways:
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', paddingLeft: '1.25rem', lineHeight: 1.6 }}>
          <li>the tanh-log C(&rho;) read <em>algebraically</em> (g = g<sub>bar</sub>/C, unfloored, &rho; = &Sigma;/2h), which loses to the
            acceleration-keyed law on SPARC by &Delta;BIC +2843, surviving galaxy-level scoring;</li>
          <li>the same family under the <em>solved</em> field equation, at the framework&apos;s floor and at RG&apos;s elliptical floor, on a grid of
            knees: &chi;&sup2;/N 69&ndash;2700 against MOND&apos;s 21.2 (2026-09-09);</li>
          <li>any pointwise density-keyed G smoothed over &ge; 1 pc, by lunar laser ranging: 68 of 74 laws, and all three of Refracted Gravity&apos;s
            published calibrations at smoothing lengths 1&ndash;10 pc, where its galaxy fits apply (on the non-covariant reading).</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          Not excluded by any of these: <strong>the RG class with its own fitted permittivity on discs</strong>, which nobody here has
          refit (Cesare et al. fit it to 30 DiskMass discs). <Link href="/glossary#RG" style={{ color: 'var(--color-accent-blue)' }}>RG</Link> (Refracted Gravity)&apos;s own record in this archive is mixed. Globular clusters pass. Its disc
          calibrations fail all 15 Milky Way dwarf spheroidals by &ge; 3&sigma;, because in spherical symmetry Gauss&apos;s law caps the boost at
          1/&epsilon;<sub>0</sub> exactly (Leo I, which RG keeps in equilibrium, is off by 9&ndash;15&sigma;). Its elliptical calibration is in
          2&ndash;4&sigma; tension on the dwarfs that are in equilibrium under RG (explorer, 2026-10-21). Its published covariant completion (Sanna, Matsakos &amp; Diaferio 2023)
          fails the Solar System outright on a site computation (explorer 2026-10-22; unpublished, unreviewed, and contrary to the
          authors&apos; own presentation of the theory as Solar-System viable; the weak-field reduction is in{' '}
          <a href="https://github.com/dp-web4/synchronism-site/blob/main/explorer/findings/covariant-refracted-gravity-is-omega-minus-one-brans-dicke-fails-cassini-llr-and-never-reproduces-rg.md" style={{ color: 'var(--color-accent-blue)' }}>the finding</a>): its scalar equation is linear, so it is unscreened &omega; = &minus;1 Brans&ndash;Dicke, with PPN &gamma; = 0 (the parametrized post-Newtonian &gamma;, not this site&apos;s &gamma;)
          (Cassini, ~4&times;10<sup>4</sup>&sigma;), Nordtvedt &eta; = 1 (lunar ranging, ~2&times;10<sup>3</sup>&sigma;) and |&#x120;/G| &ge; 0.99 H<sub>0</sub> from its own
          cosmology. Its weak field cannot vary the scalar by more than ~10<sup>&minus;4</sup> across a galaxy, so it does not contain RG&apos;s
          permittivity at all. RG therefore
          has a fitted galaxy-scale equation and no working covariant theory behind it. So the refraction effect above is RG&apos;s prediction, and prior art. If the framework adopted
          RG&apos;s permittivity it would inherit that test, and RG&apos;s dependence on flattening, but a result would score for RG, not for
          anything this framework adds. A positive result on the framework&apos;s own permittivity would contradict the exclusions above,
          and a null would add a further root to an existing refutation.
        </p>
      </section>

      <RelatedConcepts currentPath="/test-catalog" />
      <details id="corrections-log" style={{ margin: '2rem 0', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim). Dated corrections moved here from the running text on 2026-11-08, verbatim, in page order.</summary>
        <ul style={{ paddingLeft: '1.1rem' }}>
          <li>Until 2026-10-26 this said &ldquo;requires that crossing&rdquo;, narrower than the sign lock&apos;s forbidden region, which also excludes thawing; researcher simulated-visitor persona.</li>
          <li>explorer, 2026-10-22; until then this sentence said the covariant status was unchecked</li>
          <li>Until 2026-10-22 this paragraph said only &ldquo;already excluded twice&rdquo;, without saying which reading or which permittivity; researcher simulated-visitor persona.</li>
        </ul>
      </details>
    </>
  );
}
