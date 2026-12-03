'use client';

import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

const activeTests: {
  rank: number;
  name: string;
  id: string;
  tier: string;
  cost: string;
  why: string;
  kill: string;
  color: string;
  note: string | null;
}[] = [];

const pendingTests = [
  {
    rank: 3,
    name: 'Gravitational Wave Speed–Dark Matter Column Correlation',
    id: 'TEST-15',
    tier: 'Tier 3',
    cost: '$1M–$5M',
    why: 'GW170817 already requires any completion of Synchronism to satisfy −3×10⁻¹⁵ < Δc/c < +7×10⁻¹⁶ (none with a tensor sector exists yet to check) (bound: Abbott et al. 2017, ApJL 848, L13 (LIGO/Virgo/Fermi/INTEGRAL); dark-energy implications: Baker et al. 2017; the bound is asymmetric). Synchronism is consistent with GR\'s exact-zero prediction — meaning this constraint was passed vacuously. This test discriminates only if Synchronism predicts a positive signal above zero, which it does not currently. Listed to track if a positive-signal prediction is added.',
    kill: 'No correlation at 10⁻¹⁶ level after 20+ events (assumes ~20 neutron-star mergers with electromagnetic counterparts; only one, GW170817 itself, has been seen to date, so this criterion has no realistic rate to be tested at)',
    color: 'var(--color-accent-violet)',
  },
  {
    rank: 4,
    name: 'Cosmic Interference Patterns',
    id: 'TEST-07',
    tier: 'Tier 1*',
    cost: '$0',
    speculative: true,
    why: 'Speculative — the scale is underived, and an underived scale is not a prediction. The ~500 Mpc scale has not been derived from the framework\'s parameters; the earlier λ ~ 500 Mpc derivation was refuted (a dimensional error; PREDICTIONS Bucket 2, Session 632). The /cosmic-interference page explicitly states "this is not a prediction in the scientific sense." Any such feature would also have to be separated from the BAO scale (~150 Mpc), which standard cosmology already puts in the galaxy distribution. Listed here to track progress; if the scale is derived from first principles, it would be unique to Synchronism. Until then, not a decisive test.',
    kill: 'No oscillations above 3σ out to 2000 Mpc',
    color: '#f59e0b',
  },
];

const proposedTests = [
  {
    id: 'TEST-26 (proposed)',
    name: 'DESI DR3 Dark-Energy Class No-Go (Self-Eliminating-or-Tie)',
    status: 'DRAFTED 2026-08-10 — HARDENED TO MODEL CLASS 2026-08-11 — ADOPTION GATES ON OPERATOR',
    verdict: 'KILL IS SHARED WITH ΛCDM (2026-09-27); WIN SIDE SHARED WITH CONSTANT-w CARDASSIAN (2026-10-08: wCDM fits any DR2-allowed point on the framework\'s curve to Δχ² ≤ 0.42 on DR3-like data; resolving the shape needs γ ≈ 0.30, excluded by DR2 at Δχ² = 137): the family contains ΛCDM at γ = ½, so its kill fires only when DR3 excludes Λ in the thawing or crossing direction, and that refutes ΛCDM equally. It cannot single out the framework. Its only non-Λ outcome (freezing away from Λ) is a win branch for Cardassian-class prior art. | The framework\'s cosmic sector (Session 100: G_eff = G/C in the Friedmann equation, C₀ = Ω_m forced, γ the only parameter) cannot produce the w = −1 crossing DESI DR2 prefers (w₀ > −1 with wₐ < 0, all four data combinations) — and as of 2026-08-11 that statement holds for the model CLASS, not just the model as specified. The originally drafted criterion targeted the substituted model\'s literal sign lock, sign(w₀ + 1) = sign(wₐ); the covariant completions were then derived, and in them the literal lock does not hold (the Brans-Dicke completion populates mixed-sign pairs, and the Appendix-D equation as written has no dark-energy sector at all). The lock itself still holds for the substituted, mean-density model that /dark-energy fits (w runs monotonically from −2γ to −1), so both pages are right about different objects: the lock is live on the substituted background and absent in the covariant completions, which both fail on data (wording clarified 2026-11-16; until then it said only that the literal lock had died) while the no-go HARDENED: every consistent completion misses the DESI quadrant — 0/192 γ values at four Brans-Dicke ω; forced wₐ comes out +0.23…+0.60, wrong sign every time (this is the Brans-Dicke covariant completion with w₀ forced to DESI\'s value; the non-covariant substituted family\'s best fit is a different object, (w₀, wₐ) = (−0.993, +0.023), i.e. ΛCDM; see /dark-energy). The class statement to register: dark energy slaved to matter density reaches the DESI quadrant iff ρ_DE(x) has an interior maximum, and no completion of C = tanh(γ·ln(1+x)) produces one. Kill fires if DR3 (full published covariance, Ω_m and r_d·H₀ marginalised, one SNe compilation fixed in advance) excludes Λ in the thawing or crossing direction (w₀ > −1 with wₐ < 0, whether or not w = −1 is crossed; worded "requires the crossing" until 2026-10-26, which a thawing-only result would not have fired) — with a pre-committed projection-robustness check, since the CPL (w₀, wₐ) crossing preference is itself debated as a parameterization artifact (Shlivko & Steinhardt 2024; Cortês & Liddle 2024 — a debate that cuts in the framework\'s favor and is cited both ways). NOT discriminating in the confirming direction — though the tie is now conditional: the γ = 1/2 = ΛCDM identity is a property of the substitution (completion B has no ΛCDM member), so "kill-or-tie" is substitution-conditional. Timeline: DESI DR3 ~2027–2028. Full derivation and honest bounds: /dark-energy and /honest-assessment#dark-energy.',
  },
];

const closedTests = [
  {
    id: 'TEST-02',
    name: 'Wide Binary Density Dependence',
    status: 'CLOSED — SELF-ELIMINATING-OR-TIE (demoted off this page 2026-08-10)',
    verdict: 'This page advertised TEST-02 as the #1 active discriminating test — "requires zero-cost Gaia DR3 analysis" — for weeks after /tier-1-existing had closed it. It has no outcome that favours the framework. If Gaia confirms a MOND-scale ~18% anomaly (Chae 2023–2025), C(ρ) is refuted, because C(ρ) predicts a Newtonian null (γ_g ≡ 1 exactly in the wide-binary ratio, not a small signal below reach; current status on Tier 1, 2026-10-18). If Gaia confirms the null (Banik et al. 2024; Pittordis & Sutherland 2023), the framework merely reproduces Newton and is not selected over it. Both branches lose or tie. And at the knees where the ratio is null, the density law already fails lunar laser ranging (68/74 laws) and SPARC (ΔBIC +2843), so neither Gaia outcome reaches a live density-keyed model. The algebraic EFE-free corner on Tier 1\'s TEST-25 card is a separate reading that Gaia DR4 can kill; that cannot select the framework either. (Until 2026-10-23 this card said the density branch predicted 0.05–0.4%, ~80× below the Gaia DR3 systematics floor; that figure needs a knee no other page uses, and a researcher simulated-visitor persona found it contradicting Tier 1.) Separately, Desmond, Hees & Famaey (2024) — the same paper TEST-25 inherits — pre-empts this test. Demoted here 2026-08-10 after a simulated-visitor Pass 3 found this page still selling it; the closure was on the Tier-1 ledger since 2026-06-07 and never propagated to the page a researcher opens to find live tests.',
  },
  {
    id: 'TEST-11',
    name: 'EEG Anesthesia Phase Transition',
    status: 'NOT RANKABLE — OBSERVABLES OPERATIONALLY UNDEFINED (demoted 2026-08-10)',
    verdict: 'Ranked #2 among decisive tests at $150K while this same page conceded that D and S — the two parameters in the consciousness equation the experiment would measure — are "not yet operationally defined." A test whose observables have no definition cannot be ranked among the most discriminating; there is no calibration procedure mapping any EEG quantity onto the C axis, so no outcome could be scored against a prediction. The gap is upstream of the experiment and no amount of funding closes it. It stays in the catalog as Tier 2 (TEST-11 — the ID retained; the Cassini squeeze that had been colliding with it was renumbered TEST-25 on 2026-08-10) and returns to a ranking only if D and S acquire measurement protocols. Demoted after a simulated-visitor Pass 3 flagged the contradiction between the ranking and the page\'s own caveat.',
  },
  {
    id: 'TEST-04a',
    name: 'DESI RSD fσ₈ Suppression',
    status: 'UNDERPOWERED AS REGISTERED; not counted (same state as Tier 1). The predicted 0.418 has no live mechanism (Session 107\'s G_local/G_global, withdrawn 2026-08-11). Prediction ~1.5σ below the data; registered fσ₈ threshold exceeded by ~0.9σ (bar: 3σ). The 2.4σ is a GR-conditioned σ₈ statistic, not the registered one',
    verdict: 'Session 107 predicted fσ₈(z=0.51) ≈ 0.418 (suppression), kill criterion fσ₈ > 0.46 for >3σ. DESI DR1 full-shape (arXiv:2411.12021): LRG1 fσ₈/(fσ₈)_fid = 1.09 (+0.12/−0.14), Table 9 → fσ₈ = 0.516 (+0.057/−0.066) — exceeds 0.46 by only ~0.9σ, short of the registered >3σ (corrected 2026-10-10: the 1.16 ± 0.13 quoted here since May was the QSO row). Combined σ₈ = 0.841 ± 0.034 gives a 2.4σ tension, but σ₈ is a different, GR-conditioned statistic — using it to falsify a modified-growth model risks circularity. DESI\'s own modified-gravity analysis (Ishak et al. arXiv:2411.12026) gives a weaker verdict (μ₀ within 1σ of zero). Honest verdict: post-hoc either way; the test as registered lacked the power to discriminate this framework from GR. See /tier-1-existing and /honest-assessment for the full correction.',
  },
  {
    id: 'TEST-04',
    name: 'BAO Coherence Modulation',
    status: 'WITHDRAWN — Internal Contradiction',
    verdict: 'Framework\'s own Session 107 forecasts BAO matches ΛCDM at 0.0% — the sound horizon is set at z~1100 when C ≈ 1 everywhere. The 10⁻⁴ modulation number had no session-level derivation.',
  },
];

export default function Top5Tests() {
  return (
    <>
      <Breadcrumbs currentPath="/top-5-tests" />
      <PathNav currentPath="/top-5-tests" />
      <h1>Decisive Tests: Status</h1>
<p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '0.35rem 0 0', maxWidth: '65ch' }}>
        <strong>How the three test pages relate</strong> (one line, added 2026-10-27): the{' '}
        <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>Test Roadmap</Link> is the full 26-test registry;{' '}
        <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> is its zero-cost slice with verdict cards;{' '}
        <Link href="/top-5-tests" style={{ color: 'var(--color-accent-blue)' }}>Decisive Tests</Link> is the May 2026 ranked shortlist, now empty.
      </p>
      <ValidationBadge status="audited-negative" label="0 active discriminating tests (reviewed 2026-09-14)" />
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
        (This page was ranked &ldquo;Top 5&rdquo; in May 2026 &mdash; hence the URL. Every ranked test has since closed or
        been shown unable to select the framework; the heading and badge were aligned with the navigation label 2026-09-14.)
      </p>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p>
          Of the defined experiments, these were ranked by <strong>distinguishing power</strong> &mdash;
          capacity to discriminate between Synchronism and existing frameworks.
        </p>
        <div style={{
          background: 'rgba(239,68,68,0.08)',
          border: '1px solid rgba(239,68,68,0.35)',
          borderRadius: '0.375rem',
          padding: '0.8rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.87rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#ef4444' }}>This page is now empty at the top, and that is the
          result (2026-08-10).</strong>{' '}
          <strong>There are zero active tests that could <em>select</em> the framework.</strong>{' '}
          (Precision added 2026-09-08: a test that discriminates <em>between the framework&apos;s own branches</em> now
          exists and has been run &mdash; Galactic globular clusters separate a density-keyed law from an
          acceleration-keyed one, and the discriminating variable is MOND&apos;s external field effect; it excludes a
          universal γ and leaves the registered per-cluster γ = 2 marginal. It still cannot select the framework over
          MOND or ΛCDM, which is what &ldquo;discriminating&rdquo; means on this page. See the{' '}
          <Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>fork</Link>.) The two that stood here until today
          were demoted, both for reasons that had been documented elsewhere on this site and had never
          reached this page: TEST-02 is <em>self-eliminating-or-tie</em> — no Gaia outcome selects the
          framework (the density branch predicts an identically null ratio, γ<sub>g</sub> ≡ 1, and already fails lunar ranging at the
          knees where it is null; the acceleration branch predicts MOND&apos;s boost, which is TEST-25&apos;s physics) — and the EEG test
          ranks an experiment whose two observables have no operational definition. Neither was refuted
          today; both were closed weeks ago on{' '}
          <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link>{' '}
          while this page — the one a researcher opens to find what could still work — kept advertising
          them. That propagation lag is the defect a simulated-visitor Pass 3 caught, not the emptiness.{' '}
          <strong>One candidate has appeared since (2026-08-11):</strong> a proposed Self-Eliminating-or-Tie
          pre-registration against DESI DR3 (TEST-26, below) &mdash; falsifiable only jointly with &Lambda;CDM (its kill
          refutes &Lambda;CDM too, because the family contains &Lambda;), and expected only to kill or tie: it would <em>select</em> the framework over &Lambda;CDM only if DR3 landed in the
          quadrant it allows at a &gamma; measurably away from &frac12; (unlikely on current data, not impossible &mdash;
          &ldquo;structurally unable&rdquo; until 2026-09-14; see <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>), so it does not
          repopulate this list either.{' '}
          <strong>The emptiness is corroborated independently:</strong>{' '}
          <Link href="/test-catalog" style={{ color: 'var(--color-accent-blue)' }}>the Test Roadmap (26 tests)</Link>{' '}
          finds <strong>0 of 24 designed experiments selected Synchronism over MOND+EFE+ΛCDM, and none still unrun can</strong> —
          structural for the unrun ones; the two that could have selected it (TEST-09, TEST-10) needed data, ran, and lost (&ldquo;could select&rdquo; until 2026-09-14 &mdash; false for TEST-09/10, which would have selected the framework had its boost ceiling held; they ran and selected MOND). The closed predictions listed
          below include two worth naming here: one disfavored 2.4σ on σ₈ while its registered fσ₈ criterion fell short of its own &gt;3σ
          bar (post-hoc either way; corrected 2026-07-14), one withdrawn on internal contradiction.
        </div>

        <div style={{
          background: 'rgba(245,158,11,0.07)',
          border: '1px solid rgba(245,158,11,0.25)',
          borderRadius: '0.375rem',
          padding: '0.75rem 1rem',
          marginBottom: '1.25rem',
          fontSize: '0.85rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#f59e0b' }}>Referee note:</strong>{' '}
          For a test to decisively discriminate, it needs both (a) a derived quantitative prediction
          from the framework&apos;s parameters and (b) a prediction that differs numerically from MOND+EFE.
          Of every test ever listed on this page, <strong>none has satisfied both conditions</strong>:
          TEST-02 never had a computed ξ(ρ) functional form, so MOND+EFE degeneracy was never resolved
          (now closed as self-eliminating);
          TEST-11 (consciousness) has undefined D and S parameters (now demoted as not rankable);
          TEST-07 has no derived amplitude;
          TEST-15 is monitoring-only.
          Applied consistently, this criterion empties the page &mdash; which is the honest reading, and is
          why the ranked list above is now empty rather than reordered. These were aspirations with the
          highest discrimination potential, never confirmed discriminators.
        </div>

        <div style={{
          background: 'rgba(239,68,68,0.07)',
          border: '1px solid rgba(239,68,68,0.25)',
          borderRadius: '0.375rem',
          padding: '0.75rem 1rem',
          marginBottom: '1.5rem',
          fontSize: '0.85rem',
          color: 'var(--color-text-secondary)',
        }}>
          <strong style={{ color: '#ef4444' }}>Scorecard (updated 2026-08-10; previously stamped 2026-05-13
          and stale by three months):</strong>{' '}
          Confirmed: <strong>0</strong> &nbsp;|&nbsp;
          <strong style={{ color: '#ef4444' }}>Active discriminating: 0</strong> &nbsp;|&nbsp;
          Underpowered as registered: <strong>1</strong> (TEST-04a; the 2.4σ on the σ₈ amplitude is GR-conditioned and post-hoc, and the predicted value&apos;s mechanism was withdrawn) &nbsp;|&nbsp;
          Withdrawn: <strong>1</strong> (TEST-04 internal contradiction) &nbsp;|&nbsp;
          Closed self-eliminating: <strong>1</strong> (TEST-02) &nbsp;|&nbsp;
          Not rankable, observables undefined: <strong>1</strong> (TEST-11 consciousness) &nbsp;|&nbsp;
          Monitoring: <strong>1</strong> (TEST-07 no derivation) &nbsp;|&nbsp;
          Proposed prospective, Self-Eliminating-or-Tie: <strong>1</strong> (TEST-26 DESI DR3 sign-lock — adoption gates on operator)
        </div>

        <h3 style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>
          Active discriminating tests
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
          {activeTests.map(t => (
            <div key={t.id} className="card">
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{
                  fontSize: '2rem',
                  fontFamily: 'monospace',
                  color: 'var(--color-accent-violet)',
                  lineHeight: 1,
                  minWidth: '2rem',
                  textAlign: 'center',
                }}>
                  {t.rank}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1rem' }}>{t.name}</h3>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span style={{ color: t.color, fontFamily: 'monospace', fontSize: '0.8rem' }}>{t.tier}</span>
                      <span style={{ color: 'var(--color-text-muted)', fontFamily: 'monospace', fontSize: '0.8rem' }}>{t.cost}</span>
                    </div>
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    {t.why}
                  </p>
                  <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>
                    <strong>Kill:</strong> {t.kill}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
          Tracked — derivation or signal pending
        </h3>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          On the radar but not yet decisive: either no amplitude has been derived from the framework&apos;s parameters, or the test has already been superseded.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
          {pendingTests.map(t => (
            <div key={t.id} className="card" style={{ opacity: 0.75, borderLeft: '3px solid #f59e0b' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <span style={{
                  fontSize: '2rem',
                  fontFamily: 'monospace',
                  color: '#f59e0b',
                  lineHeight: 1,
                  minWidth: '2rem',
                  textAlign: 'center',
                }}>
                  {t.rank}
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1rem' }}>{t.name}</h3>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      {'speculative' in t && t.speculative
                        ? <ValidationBadge status="speculative" label="Speculative — scale underived" />
                        : <span style={{ color: '#f59e0b', fontFamily: 'monospace', fontSize: '0.8rem' }}>Candidate</span>}
                      <span style={{ color: 'var(--color-text-muted)', fontFamily: 'monospace', fontSize: '0.8rem' }}>{t.tier}</span>
                    </div>
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                    {t.why}
                  </p>
                  <p style={{ color: '#ef4444', fontSize: '0.85rem' }}>
                    <strong>Kill:</strong> {t.kill}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: '0.95rem', color: 'var(--color-accent-violet)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
          Proposed — prospective registration pending adoption
        </h3>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
          Drafted with a fixed refutation criterion <em>before</em> the deciding data exists. Listed
          separately from the (empty) discriminating list because its confirming branch is a tie with
          &Lambda;CDM, not a win.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
          {proposedTests.map(t => (
            <div key={t.id} className="card" style={{ borderLeft: '3px solid var(--color-accent-violet)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                <h3 style={{ fontSize: '0.95rem' }}>{t.id}: {t.name}</h3>
                <span style={{ color: 'var(--color-accent-violet)', fontFamily: 'monospace', fontSize: '0.75rem', whiteSpace: 'nowrap', marginLeft: '0.5rem' }}>{t.status}</span>
              </div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>{t.verdict}</p>
            </div>
          ))}
        </div>

        <h3 style={{ fontSize: '0.95rem', color: '#ef4444', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
          Closed predictions
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
          {closedTests.map(t => (
            <div key={t.id} className="card" style={{ borderLeft: '3px solid #ef4444', opacity: 0.8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem' }}>
                <h3 style={{ fontSize: '0.95rem' }}>{t.id}: {t.name}</h3>
                <span style={{ color: '#ef4444', fontFamily: 'monospace', fontSize: '0.75rem', whiteSpace: 'nowrap', marginLeft: '0.5rem' }}>{t.status}</span>
              </div>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem' }}>{t.verdict}</p>
            </div>
          ))}
        </div>

        <h2>The Strategy</h2>
        <div className="card card-highlight" style={{ marginBottom: '1.5rem' }}>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            With zero active discriminating tests, the strategy is no longer &ldquo;run the next test&rdquo; —
            it is to hold the two falsifiable positions the framework still occupies, both prospective and
            both Self-Eliminating-or-Tie: the adopted DESI DR2 f&sigma;&#x2088; pre-commitment (adjudicates ~Spring 2027)
            and the proposed TEST-26 DESI DR3 sign-lock registration (above; adoption gates on the operator).
            Neither can select the framework over &Lambda;CDM; each can kill it or retire cleanly. That is what
            remains when the discriminating list is honestly empty.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
            The one identified route back to a discriminating test &mdash; derive the cosmic 00-component
            covariantly and check whether the &#x10A;-terms move the locus &mdash; <strong>was executed on
            2026-08-11 and closed</strong>: the &#x10A;-terms do break the literal sign lock, but they push the
            locus <em>away</em> from DESI (0/192 &gamma; reach the preferred quadrant, at every Brans-Dicke
            &omega; tested). <strong>That completion is not a live second prediction, and it is not a tie:</strong> its forced
            w&#x2090; = +0.23&hellip;+0.60 has already been fitted to DESI DR2 + CMB + supernovae, and it loses to
            &Lambda;CDM by &Delta;&chi;&sup2; &ge; +79 at every &omega;; the as-written covariant equation (completion A, exact
            Einstein&ndash;de Sitter) loses by &chi;&sup2; &asymp; 9,900 (<Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>,
            completions A and B). Both are executed data exclusions of framework constructions. Neither is among the 6 refutations, because no
            failure condition was written down before they were solved; the counting rule counts registrations. Whether
            executed exclusions of the archive&apos;s own written equation should count gates on the project lead
            (stated 2026-11-04 after a simulated-visitor researcher persona read the two completions as incompatible predictions
            and asked for the DR2 run, which already existed). What evidence <em>would</em> move this: a completion whose &rho;<sub>DE</sub>(x) has
            an <strong>interior maximum</strong> &mdash; the exact condition for the DESI crossing &mdash; which
            requires either a new functional commitment for C (nothing in the archive proposes one) or an
            independent scalar not slaved to the matter density, at which point the model is generic quintessence
            and the framework contributes nothing. See{' '}
            <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy &amp; DESI</Link>.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
            (This card said until 2026-08-11 that &ldquo;the immediate discriminating work shifts to
            TEST-02&rdquo; — a test closed as self-eliminating higher on this same page. * TEST-15 remains
            monitoring-only; TEST-07 has no derivation — speculative, not a prediction.
            <Link href="/cosmic-interference" style={{ color: 'var(--color-accent-blue)', marginLeft: '0.25rem' }}>See derivation status &rarr;</Link>)
          </p>
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/publication-roadmap" className="btn-primary">
            Publication Roadmap &rarr;
          </Link>
          <Link href="/test-catalog" className="btn-secondary">
            Full Catalog
          </Link>
        </div>
      </section>

      <RelatedConcepts currentPath="/top-5-tests" />
    </>
  );
}
