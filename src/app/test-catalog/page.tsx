'use client';

import Link from 'next/link';
import ValidationBadge from '@/components/ValidationBadge';
import { BADGES } from '@/lib/statusLabels';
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
    desc: 'Small-scale experiments: EEG studies, circadian rhythm monitoring, QC coherence tests. ⚠ Every C-dependent entry is unrunnable as stated — no protocol maps any observable to C (see “Which tests cannot be run” below).',
  },
  {
    tier: 'Tier 3: Major Experiments',
    count: 7,
    cost: '$1M–$10M',
    time: '2–5 years',
    color: 'var(--color-accent-violet)',
    href: '/tier-3-major',
    desc: 'Dedicated facilities: gravitational wave correlation, multi-messenger astronomy, controlled decoherence. ⚠ TEST-16, TEST-17 and TEST-19 are unrunnable as stated (see “Which tests cannot be run” below); TEST-15 and TEST-20 cannot select the framework (verdicts on the tier page).',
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
        <strong>How the three test pages relate</strong> (one line): the{' '}
        <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link> is the full 26-test registry;{' '}
        <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> is its zero-cost slice with verdict cards;{' '}
        <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Decisive Tests</Link> is the May 2026 ranked shortlist, now empty.
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', margin: '0.5rem 0 0', maxWidth: '65ch' }}>
        <strong>26 numbered tests, and no outcome of any of them can single out this framework.</strong> Four runs failed: TEST-09, TEST-10,
        TEST-25, and one environment run that answers three test IDs. The site&apos;s{' '}
        <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>six refutations</Link> are these four runs plus two checks
        that have no test number (the &gamma; = 2 curve fit and a Bell check). TEST-04a was run but was too weak to decide. TEST-08 turned out to be existing physics in new notation, and TEST-04 was
        withdrawn. The rest have not been run, or cannot be run as stated.{' '}
        <a href="#how-the-registry-works" style={{ color: 'var(--color-accent-blue)' }}>How the registry works</a>.
      </p>
      <table style={{ borderCollapse: 'collapse', fontSize: '0.9rem', margin: '0.75rem 0 0', color: 'var(--color-text-secondary)' }}>
        <thead><tr style={{ textAlign: 'left' }}><th style={{ padding: '0.3rem 0.75rem 0.3rem 0' }}>Outcome</th><th style={{ padding: '0.3rem 0.75rem' }}>Test IDs</th><th style={{ padding: '0.3rem 0' }}>Which</th></tr></thead>
        <tbody>
          {[
            ['Failed (4 runs)', '5', 'TEST-09, 10 and 25, one run each; 01 and 05, one environment run between them'],
            ['Answered by a substitute', '1', 'TEST-03. It was never run as registered; the same environment run (TEST-03s) stood in for it, and failed'],
            ['Withdrawn', '1', 'TEST-04'],
            ['Known physics in new notation', '1', 'TEST-08'],
            ['Not run', '18', 'TEST-02, 06, 07, 11–24, 26'],
            ['Total', '26', '24 in the tiers, plus TEST-25 and TEST-26'],
          ].map(r => (
            <tr key={r[0]} style={{ borderTop: '1px solid var(--color-dark-border)', verticalAlign: 'top' }}>
              <td style={{ padding: '0.3rem 0.75rem 0.3rem 0' }}>{r[0]}</td>
              <td style={{ padding: '0.3rem 0.75rem', fontFamily: 'monospace' }}>{r[1]}</td>
              <td style={{ padding: '0.3rem 0' }}>{r[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div id="status-words" style={{ scrollMarginTop: '5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', maxWidth: '65ch', margin: '0.9rem 0 0' }}>
        <strong>Four words that are easy to mix up</strong>
        <ul style={{ margin: '0.3rem 0 0', paddingLeft: '1.2rem' }}>
          <li><strong>Not run:</strong> nobody has done it. Most of the 18 can&apos;t be run as written.</li>
          <li><strong>Prospective:</strong> written down before the data exist. Only TEST-26 is.</li>
          <li><strong>Undecided:</strong> run, but the answer depends on a choice nobody has settled. The{' '}
            <Link href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>star-cluster test</Link> is the case.</li>
          <li><strong>Alive:</strong> a prediction that differs from known physics and hasn&apos;t been ruled out. There is none.</li>
        </ul>
      </div>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', margin: '0.4rem 0 0' }}>TEST-04a is a later variant of TEST-04 and is not one of the 26. It ran and was too weak to decide.</p>
      

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <h2>The tests, by tier</h2>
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

        <div style={{
          background: 'rgba(16, 185, 129, 0.08)',
          border: '1px solid rgba(16, 185, 129, 0.3)',
          borderRadius: '0.5rem',
          padding: '1rem 1.25rem',
          marginBottom: '2rem',
        }}>
          <h2 style={{ fontSize: '1.1rem', margin: '0 0 0.75rem', color: '#10b981' }}>
            What&apos;s Already Been Analyzed
          </h2>
          <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', margin: '0 0 0.5rem', paddingLeft: '1.25rem' }}>
            <li><strong>Shape of the galaxy relation</strong> (2,807 SPARC points): <span style={{ color: '#ef4444' }}>failed at the framework&apos;s own &gamma; = 2</span>, at about 2&sigma;. Fitted freely, &gamma; = 0.49, which is MOND&apos;s curve.</li>
            <li><strong>Galaxy rotation</strong> (14,610 galaxies): matches in outline, as a <span style={{ color: '#f59e0b' }}>reparametrization of MOND</span>. Not novel.</li>
            <li><strong>Does a galaxy&apos;s surroundings change its rotation?</strong> (TEST-03s, 141 galaxies): <span style={{ color: '#ef4444' }}>refuted</span>, r&sup2; claimed more than 20%; would fail below 0.09; measured 0.0001. The larger registered test, TEST-03, has never been run.</li>
            <li><strong>Growth of cosmic structure</strong> (TEST-04a, DESI): <span style={{ color: '#f59e0b' }}>too weak to decide</span>, about 0.9&sigma; where 3&sigma; was asked. Not counted as a refutation.</li>
            <li><strong>Chemistry boundary</strong>: 89% of 1,703 logged sessions were marked consistent, on a <span style={{ color: '#f59e0b' }}>calibration set, not a blind test</span>.</li>
            <li><strong>Superconductivity (&eta; factor)</strong>: reproduces the Abrikosov-Gor&apos;kov formula. <span style={{ color: '#f59e0b' }}>Reparametrization</span>.</li>
            <li><strong>Born rule</strong>: reproduces |&alpha;|&sup2;. <span style={{ color: '#f59e0b' }}>Reparametrization</span>, with no deviation predicted.</li>
          </ul>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0 0 0.5rem' }}>
            None of the 24 registry tests was pre-registered before its data existed. Dated corrections are in the{' '}
            <Link href="/changelog#from-test-catalog" style={{ color: 'var(--color-accent-blue)' }}>changelog</Link>.
          </p>
          <Link href="/honest-assessment" style={{ color: '#10b981', fontSize: '0.85rem' }}>
            Full ledger: wins, failures, and reparametrizations &rarr;
          </Link>
        </div>

        <h2>What the tests can and cannot show</h2>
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
          this site&apos;s calibrated run for the compander gives 13.8σ fiducial, and 5–7σ at γ = 2 (galaxy-level vs point-level errors) even with bulges removed and M/L free).
          It is booked as inherited from MOND: on the same calibrated instrument MOND&apos;s own RAR fit fails at 13.3σ.
          See Tier 1 for the full statement.
          </details>
          <Link href="/tier-1-existing" style={{ color: '#f59e0b' }}>
            See Tier 1 for per-test verdicts →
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
          <strong style={{ color: '#ef4444' }}>Which tests cannot be run as stated:</strong>{' '}
          No protocol maps any laboratory or astronomical observable to the coherence value C, in any domain
          (the site&apos;s own adjudication — see{' '}
          <Link href="/for-researchers" style={{ color: '#ef4444' }}>For Researchers</Link> and{' '}
          <Link href="/key-claims" style={{ color: '#ef4444' }}>Key Claims</Link>). The rule is a property of
          the observable, not of the tier: <strong>any experiment, in any tier, whose outcome depends on measuring
          C, γ, N<sub>corr</sub> or an MRH boundary</strong> is therefore <strong>unrunnable as stated</strong>. That
          covers the Tier 2 EEG, circadian and QC-coherence pilots, the C-dependent Tier 4 entries, and in Tier 3{' '}
          <Link href="/tier-3-major" style={{ color: '#ef4444' }}>TEST-16 (MRH boundaries), TEST-17 (cluster γ
          profile) and TEST-19 (C &asymp; 0.50)</Link>. Funding one would buy a measurement of a variable the
          framework has not mapped to any of those quantities. These
          entries stay listed as what they are — proposals pending a calibration protocol that does not exist —
          not as fundable tests.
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
        <h2>TEST-26: the one prospective test</h2>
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
          The framework&apos;s dark energy can never cross w&nbsp;=&nbsp;&minus;1, and DESI&apos;s second data release prefers a crossing. If the third release
          excludes a plain cosmological constant in that direction, this sector fails, and so does &Lambda;CDM, so the failure would be booked as shared. If the data
          sit at &Lambda;CDM, it is a tie. No outcome singles out the framework.
          <p style={{ margin: '0.5rem 0 0' }}>
            <strong>Kill rule (proposed):</strong> DR3 excludes &Lambda; with w&#x2080; &gt; &minus;1 and w<sub>a</sub> &lt; 0, whether or not w = &minus;1 is crossed.
            The project lead has adopted neither the test nor the booking rule.
          </p>
          <p style={{ margin: '0.5rem 0 0' }}>
            Why it can&apos;t cross:{' '}
            <Link href="/dark-energy" style={{ color: 'var(--color-accent-violet)' }}>Dark Energy &amp; DESI</Link>. Full statement:{' '}
            <Link href="/top-5-tests" style={{ color: 'var(--color-accent-violet)' }}>Decisive Tests</Link>.
          </p>
        </div>

        <h2 id="how-the-registry-works" style={{ scrollMarginTop: '5rem' }}>How this registry works</h2>
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--color-dark-border)',
          borderRadius: '0.375rem',
          padding: '0.7rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.8rem',
          color: 'var(--color-text-muted)',
        }}>
          {/* 2026-12-08: was one ~400-word paragraph listing badges, operational states, lifecycle verbs and retired labels
              (technical-writer visitor). Readers need the nine badges; the rest is one link away. */}
          <strong style={{ color: 'var(--color-text-secondary)' }}>The nine status badges</strong>
          <ul style={{ margin: '0.35rem 0 0.35rem', paddingLeft: '1.1rem' }}>
            {BADGES.filter((x) => x.family === 'mrh' || x.family === 'descriptive').map((x) => (
              <li key={x.name}><span style={{ color: x.color }}>■ {x.name}</span> — {x.oneLiner}</li>
            ))}
          </ul>
          Cards also show a <em>state</em> (what the test can still do), which is not a verdict.{' '}
          <Link href="/glossary#test-card-states" style={{ color: 'var(--color-accent-blue)' }}>States, one line each →</Link>{' '}
          <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>Full badge definitions →</Link>
        </div>
        <p>
          Synchronism has defined 24 experiments in its original registry (TEST-01 through TEST-24; TEST-25 and TEST-26
          were added after the registry closed), each with a kill-criterion field organized into four tiers
          by cost and feasibility. Every experiment has a kill-criterion <em>field</em>; most of those fields are not yet
          specific enough to fire. Counted 2026-09-18 over the 26 kill fields then on the tier pages (TEST-01&ndash;24, TEST-04a
          and TEST-25; TEST-26 had no tier-page card yet). Four disjoint groups, summing to 26:
          {' '}<strong>2</strong> well-formed (a statistic, a threshold and a significance the data can deliver: TEST-06, TEST-25);
          {' '}<strong>2</strong> state a significance their data cannot deliver (TEST-01, TEST-04a);
          {' '}<strong>11</strong> contain a number but no significance (TEST-02, 03, 04, 08, 09, 10, 11, 13, 15, 19, 21);
          {' '}<strong>11</strong> contain no number at all, one of which (TEST-07) reads &ldquo;not falsifiable as stated&rdquo;.
          2 + 2 + 11 + 11 = 26. See <Link href="/falsifiability" style={{ color: 'var(--color-accent-blue)' }}>Falsifiability</Link> for the count. This page covers <em>proposed</em> tests; for results
          of what has actually been run, see the <Link href="/test-record" style={{ color: 'var(--color-accent-blue)' }}>Test Record</Link>.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>
          Tests use <strong>one flat namespace</strong>: TEST-01 &hellip; TEST-24 across the four tiers
          (Tier 1 = 01&ndash;10, Tier 2 = 11&ndash;14, Tier 3 = 15&ndash;21, Tier 4 = 22&ndash;24), plus <strong>TEST-25</strong>,
          the Cassini/SPARC squeeze added out-of-band 2026-07-28, and <strong>TEST-26</strong>, the DESI (Dark Energy Spectroscopic Instrument) DR3
          dark-energy class no-go (proposed 2026-08-10, prospective; kill or tie for the framework as postulated, select only
          on the mean-density reading). <strong>TEST-26 is numbered in this list but not registered:</strong> its kill text has not been adopted. So 26 tests are numbered and 25 have a registered kill criterion. Both use existing data or scheduled survey data,
          so both are listed with Tier 1 (<Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1: Existing Data</Link>),
          even though the ID-range rule above does not cover them. Suffixes: <code>a</code> = amended sub-test
          registered after the parent was withdrawn (TEST-04a); <code>s</code> = substituted protocol, run on a
          different sample than the one registered (TEST-03s). Both suffixes mark a test that is{' '}
          <em>not</em> the registered one and must not be read as the parent&apos;s result. Tier 1 cards live on the{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 page</Link>{' '}
          (each test card has an anchor: e.g., <code style={{ fontSize: '0.8rem' }}>/tier-1-existing#TEST-04a</code>).
          Cross-references elsewhere on the site to TEST-NN resolve directly to those cards.
        </p>

        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '1.5rem' }}>
          <strong>10 vs 13:</strong> the 10 are the registry&apos;s Tier-1 tests (TEST-01 to TEST-10). The{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 page</Link> has 13 cards because it also
          carries the variant 04a and the 2 tests added later, TEST-25 and TEST-26. 10 + 1 + 2 = 13.{' '}
          No test here was both pre-registered and completed. That counts only tests whose kill criterion was registered
          <em> before</em> the relevant dataset was analyzed. This is distinct from the retrospective analyses
          in &ldquo;What&apos;s Already Been Analyzed&rdquo; above (galaxy rotation, chemistry, TEST-03/04a).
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
          <li>B2 RAR transition shape at &#x03B3; = 2 (refuted under the registered point-level criterion, &Delta;BIC +184 with points as independent and &Upsilon; frozen; +46 and +2.7 with each law&apos;s own global &Upsilon;: disfavoured at about 2&sigma;, recount pending the project lead) &middot; B3 consciousness threshold C &asymp; 0.50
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
            fits away a sample-wide offset, so it does not bound a universal split (explorer 2026-12-02, registered at{' '}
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
          <li>any pointwise density-keyed G smoothed over &ge; 1 pc by a Gaussian kernel put in by hand, by lunar laser ranging (a Yukawa kernel escapes): 68 of 74 laws, and all three of Refracted Gravity&apos;s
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

    </>
  );
}
