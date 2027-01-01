import type { Metadata } from 'next';
import Link from 'next/link';
import { DR4_ANALYSES } from '@/components/Dr4Glance';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';

export const metadata: Metadata = {
  title: 'What Upcoming Data Can Still Change',
  description: 'Gaia DR4, BIG-SPARC, DESI DR3 and Euclid can remove options, but none can confirm a novel prediction.',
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
            new result, or only flag what it has memorised?). At the rates the pilot found, about 150 items per arm would measure J to &plusmn;0.1. It is cheaper than any physics row below. It has been
            routed to the project lead since 2026-09-10. A small in-family pilot ran on 2026-12-20: flags on 34 of 41 known and 22 of 41 fresh results, J = 0.29. The multi-vendor arm has not been run.
          </span>
          <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '0.4rem', color: 'var(--color-text-secondary)' }}>
            <thead><tr><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Data</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Test</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Can confirm novelty?</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Can kill?</th><th style={{ textAlign: 'left', padding: '0.35rem 0.5rem' }}>Note</th></tr></thead>
            <tbody>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Gaia DR4 wide binaries (released 2 December 2026; {DR4_ANALYSES}; <a href="/wide-binaries#dr4-at-a-glance" style={{ color: 'var(--color-accent-blue)' }}>log</a>)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>TEST-02</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No. Eckert 2026 finds 0.99 &plusmn; 0.055 (not blind), Kupferberg 2026 finds 1.103 +0.030/&minus;0.036, Fung 2026 no excess. Two of them report excluding MOND&apos;s simple function, which is this framework&apos;s &gamma; = &frac12; galaxy fit, at 13&ndash;15&sigma; (<a href="/wide-binaries#dr4-simple-nu" style={{ color: 'var(--color-accent-blue)' }}>what that means</a>). Cassini had already failed it.<details style={{ marginTop: '0.3rem' }}><summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>Which boost maps to which &gamma;</summary>Not a counted refutation in either direction. The QUMOND branch is already failed via Cassini (TEST-25) at every γ the framework allows once a₀ is taken from SPARC (calibrated footing, 2026-11-28: at least 5–7σ at γ ≤ 2, by error model, even with bulges removed and M/L free). DR4 can only say which failed member it resembles: a Chae-type 1.4–1.5× maps to γ ≈ 0.4–0.64, a precise 1.1–1.2× to γ ≈ 0.8–2.7 (quasi-linear QUMOND boost ν_e(1 + L_e/3)), and a Newtonian null excludes the γ whose boost exceeds 1 + 2σ (γ = 3 still predicts 1.03–1.09), killing MOND&apos;s simple μ with them. <strong>The algebraic EFE-free corner, not counted failed:</strong> at γ ≈ 0.87–0.95, which Cassini&apos;s quadrupole does not reach, it is not a defined model: no document says which acceleration enters C. Read as each body&apos;s total acceleration it is excluded by Saturn&apos;s perihelion; read as a system&apos;s internal acceleration it needs a rule for which bodies form the system, and the one rule in print is Milgrom&apos;s 2011 modified-inertia toy, which would make it MOND with a γ. Under that rule DR4 tests it on the internal boost (1.48 rising to 2.69 as g<sub>N</sub> falls), and binary-cleaned open-cluster dispersions test the same rule (explorer 2026-11-11). Otherwise: a tie with MOND+EFE (Self-Eliminating-or-Tie on the Test Roadmap). None of this can move Bucket 0 (the confirmed-novel-predictions count, 0). Kupferberg&apos;s 2&sigma; upper edge maps to &gamma; &#8819; 0.9.</details></td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No Cassini-passing γ is left on the QUMOND branch (until 2026-11-06 this cell named γ ≈ 1.5–2; that pass held a₀ fixed). Density branch: identically null in this ratio. Map from boost to γ: maintainer/scripts/wb_qumond_monopole_boost_vs_gamma.py, written before DR4.</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>BIG-SPARC (~4,000 rotation curves; release pending)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>γ = 2 pin (ledger row #3)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: free γ is MOND</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Yes: on 166 galaxies, 1.6σ with Υ, D, i frozen (galaxy-level CV) and 1.9–2.3σ with them refitted per galaxy (Li+2018 priors) could sharpen to a refutation, or relax</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Would sharpen the γ = 2 pin; the γ ≳ 1.5–2 tail is no longer open on Cassini (it fails with SPARC&apos;s a₀, 2026-11-06)</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>DESI DR3</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Dark energy w(z) (TEST-26); growth fσ₈ (TEST-04a)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No: the family contains Λ at γ = ½</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Only jointly with ΛCDM; TEST-04a&apos;s kill fires &lt;1% even under ΛCDM</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Not a discriminator at current power</td></tr>
              <tr><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Euclid (first large release, DR1-Foundation, 12 November 2026)</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>None assigned</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>No</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Nothing yet. No analysis of it has been read here</td><td style={{ padding: '0.35rem 0.5rem', verticalAlign: 'top', borderTop: '1px solid rgba(148,163,184,0.2)' }}>Its later clustering and lensing results would bear on the same dark-energy and growth questions as DESI DR3. TEST-04 and a Tier 3 test name Euclid, but TEST-04 is withdrawn</td></tr>
            </tbody>
          </table>
          </div>
        </div>

        <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
          <strong>Already run, and undecided.</strong> The high-redshift rotation curves (RC100) could not tell a constant a&#x2080; from one that
          grows with H(z) (<Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>row 4</Link>). The DESI DR1 growth test was too weak to decide,
          and its mechanism has been withdrawn (<Link href="/tier-1-existing#TEST-04a" style={{ color: 'var(--color-accent-blue)' }}>TEST-04a</Link>). The full
          notes on both moved to the <Link href="/changelog#from-for-researchers-upcoming-data" style={{ color: 'var(--color-accent-blue)' }}>changelog</Link>.
        </p>

        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/upcoming-data" />
    </>
  );
}
