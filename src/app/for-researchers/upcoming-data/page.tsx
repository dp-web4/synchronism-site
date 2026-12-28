import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'What Upcoming Data Can Still Change',
  description: 'Gaia DR4, BIG-SPARC and DESI DR3 can remove options, but none can confirm a novel prediction.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function UpcomingData() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/upcoming-data" />
      <h1>What Upcoming Data Can Still Change</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>None of the data due soon can confirm a new prediction of this framework.</strong> Each dataset can only rule a version out or leave it standing.
        </p>

        <div id="forward-data" style={{ marginBottom: '1.25rem', fontSize: '0.85rem' }}>
          <strong>What upcoming data can still move</strong>. None of these can confirm a novel prediction. Each can only
          refute a reading or leave it standing.
          <span style={{ display: 'block', margin: '0.35rem 0 0' }}>
            <strong>The one experiment here whose outcome is unknown either way needs no outside data:</strong> the{' '}
            <a href="/for-researchers/ai-review#a2acw-open-question" style={{ color: 'var(--color-accent-blue)' }}>full A2ACW post-cutoff arm</a> (can adversarial AI review recognise a genuinely
            new result, or only flag what it has memorised?). About 41 items per arm reach J &ge; 0.3 at 80%/80%; it is cheaper than any physics row below. It has been
            routed to the project lead since 2026-09-10. A small in-family pilot ran on 2026-12-20: flags on 34 of 41 known and 22 of 41 fresh results, J = 0.29. The multi-vendor arm has not been run.
          </span>
          <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.4rem', color: 'var(--color-text-secondary)' }}>
            <thead><tr><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Data</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Test</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Can confirm novelty?</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Can kill?</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Note</th></tr></thead>
            <tbody>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Gaia DR4 wide binaries (released 2 December 2026; two unreviewed analyses so far, <a href="/wide-binaries#dr4-at-a-glance" style={{ color: 'var(--color-accent-blue)' }}>log</a>)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>TEST-02</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No. Eckert 2026 finds 0.99 &plusmn; 0.055 (not blind), Kupferberg 2026 finds 1.103 +0.030/&minus;0.036. DR4 can only say which already-failed version it resembles.<details style={{ marginTop: '0.3rem' }}><summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Which boost maps to which &gamma;</summary>Not a counted refutation in either direction. The QUMOND branch is already failed via Cassini (TEST-25) at every γ the framework allows once a₀ is taken from SPARC (calibrated footing, 2026-11-28: at least 5–7σ at γ ≤ 2, by error model, even with bulges removed and M/L free). DR4 can only say which failed member it resembles: a Chae-type 1.4–1.5× maps to γ ≈ 0.4–0.64, a precise 1.1–1.2× to γ ≈ 0.8–2.7 (quasi-linear QUMOND boost ν_e(1 + L_e/3)), and a Newtonian null excludes the γ whose boost exceeds 1 + 2σ (γ = 3 still predicts 1.03–1.09), killing MOND&apos;s simple μ with them. <strong>The algebraic EFE-free corner, not counted failed:</strong> at γ ≈ 0.87–0.95, which Cassini&apos;s quadrupole does not reach, it is not a defined model: no document says which acceleration enters C. Read as each body&apos;s total acceleration it is excluded by Saturn&apos;s perihelion; read as a system&apos;s internal acceleration it needs a rule for which bodies form the system, and the one rule in print is Milgrom&apos;s 2011 modified-inertia toy, which would make it MOND with a γ. Under that rule DR4 tests it on the internal boost (1.48 rising to 2.69 as g<sub>N</sub> falls), and binary-cleaned open-cluster dispersions test the same rule (explorer 2026-11-11). Otherwise: a tie with MOND+EFE (Self-Eliminating-or-Tie on the Test Roadmap). None of this can move Bucket 0 (the confirmed-novel-predictions count, 0). Kupferberg&apos;s 2&sigma; upper edge maps to &gamma; &#8819; 0.9.</details></td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No Cassini-passing γ is left on the QUMOND branch (until 2026-11-06 this cell named γ ≈ 1.5–2; that pass held a₀ fixed). Density branch: identically null in this ratio. Map from boost to γ: maintainer/scripts/wb_qumond_monopole_boost_vs_gamma.py, written before DR4.</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>BIG-SPARC (~4,000 rotation curves; release pending)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>γ = 2 pin (ledger row #3)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: free γ is MOND</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Yes: on 166 galaxies, 1.6σ with Υ, D, i frozen (galaxy-level CV) and 1.9–2.3σ with them refitted per galaxy (Li+2018 priors) could sharpen to a refutation, or relax</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Would sharpen the γ = 2 pin; the γ ≳ 1.5–2 tail is no longer open on Cassini (it fails with SPARC&apos;s a₀, 2026-11-06)</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>RC100 high-redshift rotation curves (published; executed 2026-10-06)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>a₀(z) = cH(z)/2π trend</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: a₀ ∝ H is prior art</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Not the framework: the ratio between redshift bins is 1 for constant-a₀ MOND and 1.74 for a₀ ∝ H(z), which is cosmologically coupled MOND generally (tested on KMOS3D/SINS since Genzel+2017 and Milgrom 2017&apos;s reply), not a Synchronism-specific prediction</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Executed 2026-10-06 (registered): non-discriminating. Measured ratio 1.11 against 1.74 for a₀ ∝ H(z) and 1 for constant a₀ (all three are plain ratios; the galaxy-bootstrap error is ±0.36 on ln of the ratio, i.e. 1.11 within a factor of ~1.4). Post-hoc only: a₀ ∝ Eⁿ fits n = 0.0 (galaxy-bootstrap 95% ±1.0), with this branch at the ~2σ edge. (Two estimators, so two numbers: the two-bin ratio alone gives n = ln 1.11 / ln 1.74 ≈ 0.19, ±0.65 at 1σ; the 0.0 is the fit of a₀ ∝ Eⁿ across the individual galaxies&apos; E(z), which /mond-unification quotes as n = 0.0 ± 0.5. They agree within errors; neither tests n = 1.) Deciding it needs N ≳ 170 and a measured method floor. Prior use of the same table: Del Popolo &amp; Chan 2024. The framework&apos;s a₀ = cH(z)/2π does imply n = 1; it is the framework&apos;s commitment and prior art at once. Ciocan et al. 2026&apos;s bins give n = 0.71 ± 0.13 with the normalisation free (bars pixel-read, read as 1σ); constant a₀ is out at about 5σ there, but that is Ciocan&apos;s own apparent-a₀ result, degenerate with a redshift drift in M/L, gas or pressure support. Ciocan&apos;s printed equation errors are 95% CIs. One statement of the whole row: <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>Where the Parameters Come From</Link>, row 4</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>DESI DR3</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Dark energy w(z) (TEST-26); growth fσ₈ (TEST-04a)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: the family contains Λ at γ = ½</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Only jointly with ΛCDM; TEST-04a&apos;s kill fires &lt;1% even under ΛCDM</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Not a discriminator at current power</td></tr>
            </tbody>
          </table>
          </div>
        </div>

        <div className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #ef4444' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Not citable: the DESI growth-suppression negative (mechanism withdrawn 2026-08-11; kept as a power calculation)</h2>
            <ValidationBadge status="failed" label="Disfavored 2.4σ on σ₈ (a GR-conditioned statistic); ~1.5σ on the registered fσ₈(z=0.51); underpowered as registered; post-hoc, not counted as a refutation" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            <strong>Not citable (2026-10-27):</strong> the mechanism behind the 0.418 (Session 107&apos;s G<sub>local</sub>/G<sub>global</sub>)
            was withdrawn in the archive on 2026-08-11, and the executed uniform G/C reading moves growth the other way (+21%, 2026-10-12);
            a null for a mechanism nobody holds is not a citable negative. What remains is a power calculation: the DR2 kill branch fires
            under 1% of the time if &Lambda;CDM is true. Same badge and descriptor as on{' '}
            <Link href="/tier-1-existing#TEST-04a" style={{ color: 'var(--color-accent-blue)' }}>Tier 1</Link> and{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>. The
            DR2 registration as adopted is no fix: its kill branch fires with under 1% probability if &Lambda;CDM is true
            (2026-09-21), so the likely DR2 outcome is &ldquo;underpowered&rdquo; again unless it is re-registered before the
            data. It is the Session 107 mechanism, not the current dark-energy sector (see below).
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.75rem' }}>
            TEST-04a predicted &#x03C3;&#x2088;&nbsp;&#x2248;&nbsp;0.76 (calibrated to the then-live S8 lensing tension);
            DESI DR1 full-shape combined &#x03C3;&#x2088;&nbsp;=&nbsp;0.841&plusmn;0.034 (Table 10) &mdash; a
            <strong> 2.4&#x03C3;</strong> amplitude tension on &#x03C3;&#x2088;. The 0.76 was calibrated to the weak-lensing S8 value, so this 2.4σ restates the known lensing-vs-clustering S8 difference; a calibrated number cannot test the framework (note added 2026-10-04). <strong>Correction (2026-07-14):
            the criterion was registered on a different statistic, fσ₈(z=0.51) &gt; 0.46 for &gt;3&#x03C3;.</strong>{' '}
            On that statistic directly &mdash; LRG1 fσ₈&nbsp;=&nbsp;0.4733&nbsp;&times;&nbsp;(1.09&nbsp;+0.12/&minus;0.14)&nbsp;=
            0.516&nbsp;(+0.057/&minus;0.066), DESI DR1 Table 9 (ShapeFit+BAO) and Table 11, read verbatim 2026-10-10 &mdash; the threshold is exceeded by only <strong>~0.9&#x03C3;</strong>, short
            of the registered &gt;3&#x03C3; bar, and the prediction sits ~1.5&#x03C3; from the data. <em>Corrected 2026-10-10:</em> this sentence read &ldquo;0.474 &times; 1.16&plusmn;0.062 = 0.550&plusmn;0.062, ~1.5&#x03C3;&rdquo; from 2026-07-14; the 1.16 was Table 9&apos;s QSO row (z = 1.49), carried on nine pages since 2026-05-26. &#x03C3;&#x2088; is inferred assuming GR growth kernels, so using
            it to falsify a modified-growth model risks circularity. DESI&apos;s own purpose-built
            modified-gravity analysis, Ishak et al. arXiv:2411.12026 (JCAP 09 (2025) 053, previously uncited
            here), gives &#x3bc;&#x2080;&nbsp;=&nbsp;0.11 (+0.45/&minus;0.54) from DESI alone &mdash; a 12%
            fσ₈ suppression maps to a &#x3bc;&#x2080; inside that 1&#x03C3; band. Honest reading: <strong>the test
            as registered lacked the power to discriminate this framework from GR</strong> &mdash; the
            &#x03C3;&#x2088; comparison is real but is not the registered kill. A single bin
            (LRG1, z=0.51) also sits above fiducial, and the
            DESI DR1 full-shape RSD <em>ensemble</em> growth index &#x03B3;<sub>growth</sub>&nbsp;&#x2248;&nbsp;0.58,
            above GR&apos;s 0.545, leans mildly toward suppression &mdash; the predicted direction. Caveats:
            the prediction was <strong>post-hoc</strong> (&#x03C3;&#x2088; calibrated to the S8 lensing tension,
            which has since receded), the &#x3bc;&#x2080; projection above has not been formally run (seeded as
            an explorer topic), and the verdict is frozen at DR1. <strong>Provenance:</strong> the 0.418 came from Session
            107&apos;s G<sub>local</sub>/G<sub>global</sub> mechanism, not from the framework&apos;s current dark-energy sector.
            That sector is background-only, and its one derived perturbation channel shifts f&sigma;&#x2088; by about
            &minus;0.22% (see <Link href="/dark-energy" style={{ color: 'var(--color-accent-blue)' }}>Dark Energy</Link>). So
            this negative applies to that mechanism class, not to the current sector. What transfers: any framework whose
            mechanism damps late-time structure growth to match a receded S8 tension sits in the same
            disfavored-on-&#x03C3;&#x2088; box, though this specific DESI test does not discriminate it from GR.
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem', marginBottom: '0.25rem' }}>
            Currency: verdict anchored to DESI DR1 (arXiv:2411.12021) as of 2026-07-02.
            DESI DR2 full-shape parameter <em>papers</em> are not yet published (expected ~Spring 2027) &mdash;
            note this is now a narrower claim than &ldquo;no DR2 full-shape results exist&rdquo;: preliminary
            DR2 full-shape results were presented publicly in April 2026 (&ldquo;Cosmology with DESI DR2: From
            BAO to Full-Shape Clustering,&rdquo; PIRSA:26040071) and DR2 Ly&#x03B1; full-shape validation posted
            late July 2026 (arXiv:2607.27411). <strong>Integrity note (2026-08-01):</strong> this repository&apos;s
            git history shows the fσ₈(z≈0.5) ≤ 0.46 threshold was committed <strong>2026-07-01, after</strong>{' '}
            the April PIRSA talk &mdash; so this criterion cannot be verified as pre-registered relative to that
            preliminary presentation, only relative to the still-unpublished formal DR2 full-shape paper. If DR2
            full-shape reports fσ₈(z≈0.5) ≤ 0.46, the verdict unfreezes for re-adjudication; any DR2 value above
            DR1&apos;s would deepen the disfavor, not relieve it. Whoever re-adjudicates this should check first
            whether a threshold-relevant fσ₈(z≈0.5) figure was already circulating by 2026-07-01 &mdash; if so,
            this criterion has the same post-hoc exposure already documented above for the σ₈ comparison.
          </p>
          <Link href="/tier-1-existing" style={{ fontSize: '0.85rem' }}>TEST-04a full accounting &rarr;</Link>
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/upcoming-data" />
    </>
  );
}
