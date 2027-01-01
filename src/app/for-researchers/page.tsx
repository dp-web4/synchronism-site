import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import MovedAnchors from '@/components/MovedAnchors';
import RelatedConcepts from '@/components/RelatedConcepts';
import ScriptsNote from '@/components/ScriptsNote';

export const metadata: Metadata = {
  title: 'For Researchers: What You Can Reuse',
  description: 'Results an outside researcher can reuse, one line each, with a page per result: bounds on other people\'s theories, negative results about this framework, and measurements of AI-run science.',
};

const TD = { padding: '0.35rem 0.75rem 0.35rem 0', verticalAlign: 'top' } as const;

/* Split into one page per result on 2026-12-27 (it had reached 20,000 words). Keep this page under 900 words: a new result gets a
   row here and its own page under /for-researchers/. History goes to /changelog. */
export default function ForResearchers() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers" />
      <MovedAnchors />
      <h1>For Researchers: What You Can Reuse</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p id="answer-first" style={{ fontSize: '1.05rem', scrollMarginTop: '5rem' }}>
          <strong>Is any prediction that differs from MOND or &Lambda;CDM still alive? No</strong>, within the tests and versions run so far
          (<a href="#still-alive" style={{ color: 'var(--color-accent-blue)' }}>scope</a>). What you can reuse is below. None of it is peer reviewed, and no author whose work it
          bears on has been contacted.
        </p>
        <p id="start-here" style={{ color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
          <strong>If you read one thing,</strong> read <Link href="/lunar-ranging-bound" style={{ color: 'var(--color-accent-blue)' }}>the lunar-ranging bound</Link>. It doesn&rsquo;t
          depend on this framework and uses no galaxies. Two limits: the smoothing it tests is put in by hand, and as printed it rules out no published theory outright.
        </p>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ borderCollapse: 'collapse', fontSize: '0.9rem', width: '100%', color: 'var(--color-text-secondary)' }}>
            <thead><tr><th style={{ ...TD, textAlign: 'left' }}>Result</th><th style={{ ...TD, textAlign: 'left' }}>In one line</th></tr></thead>
            <tbody>
              <tr><td colSpan={2} style={{ padding: '0.8rem 0 0.2rem', fontWeight: 600 }}>Other people&rsquo;s theories</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/lunar-ranging-bound" style={{ color: 'var(--color-accent-blue)' }}>Lunar ranging against density-dependent G</Link></td><td style={TD}>If G follows the local density, it drifts as the Sun moves. With Gaussian smoothing put in by hand, 68 of 74 laws are excluded at 1 pc; with a simple field&rsquo;s own kernel, none. Bears on Refracted Gravity, the &kappa;-model and dark-matter-density gravity, each <Link href="/lunar-ranging-bound#whose-theory" style={{ color: 'var(--color-accent-blue)' }}>with conditions</Link></td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/other-theories#ot-wide-binaries" style={{ color: 'var(--color-accent-blue)' }}>Wide binaries</Link></td><td style={TD}>To fit Newton, Chae&rsquo;s 36 systems need 0.45&ndash;0.5 hidden companions per star. That is about the normal rate for Sun-like stars before any cleaning. The larger sample they came from shows 0.2&ndash;0.3 after similar cuts</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/other-theories#ot-open-clusters" style={{ color: 'var(--color-accent-blue)' }}>Open clusters</Link></td><td style={TD}>The Hyades sit 3.3&sigma; below Milgrom&rsquo;s 2011 frequency-by-frequency rule, if binaries are cleaned out. Other modified-inertia rules are not tested</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/other-theories#ot-draco" style={{ color: 'var(--color-accent-blue)' }}>Draco</Link></td><td style={TD}>Excludes any gravity boost capped below about 11&ndash;23</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/other-theories#ot-a0z" style={{ color: 'var(--color-accent-blue)' }}>Does a&#x2080; change with redshift?</Link></td><td style={TD}>Unsettled: the published datasets disagree</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/dynamics#which-dynamics" style={{ color: 'var(--color-accent-blue)' }}>Refracted Gravity: momentum</Link></td><td style={TD}>The published force law lets a lopsided disc push itself. The effect is tiny, and no observable was found</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/lunar-ranging-bound#covariant-rg" style={{ color: 'var(--color-accent-blue)' }}>Refracted Gravity: covariant version</Link></td><td style={TD}>The published version fails Cassini and lunar ranging</td></tr>
              <tr><td colSpan={2} style={{ padding: '0.8rem 0 0.2rem', fontWeight: 600 }}>This framework&rsquo;s own versions</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/other-theories#ot-cassini" style={{ color: 'var(--color-accent-blue)' }}>Cassini</Link></td><td style={TD}>The acceleration version fails at 5&ndash;7&sigma; or more for every &gamma; the framework allows</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/local-density" style={{ color: 'var(--color-accent-blue)' }}>Local density instead of acceleration</Link></td><td style={TD}>Loses to acceleration on the same SPARC points, by the shape of the curves. The archive&rsquo;s threshold also scales wrongly with galaxy speed</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/boost-ceiling" style={{ color: 'var(--color-accent-blue)' }}>The boost ceiling</Link></td><td style={TD}>Galaxies need more than the 3.17 the framework allows, and the same function fails on the planets</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/gc-window" style={{ color: 'var(--color-accent-blue)' }}>Globular clusters</Link></td><td style={TD}>Exclude a range of knees, under one of the two candidate force laws</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/wide-binaries#bbn-absolute-boost" style={{ color: 'var(--color-accent-blue)' }}>Big Bang nucleosynthesis</Link></td><td style={TD}>Compares G then and now. Excludes density-dependent G at every knee used here except Refracted Gravity&rsquo;s at &gamma; = 2</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/unidentifiability" style={{ color: 'var(--color-accent-blue)' }}>&gamma; and the knee</Link></td><td style={TD}>Can&rsquo;t be measured separately when every data point lies below the knee</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/lorentz-violation" style={{ color: 'var(--color-accent-blue)' }}>Lorentz violation on a grid</Link></td><td style={TD}>Expected 15&ndash;27 orders of magnitude above the limits unless something protects it</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/bell-check" style={{ color: 'var(--color-accent-blue)' }}>Bell test</Link></td><td style={TD}>No substrate built passes S = 2 without signalling; experiments do</td></tr>
              <tr><td colSpan={2} style={{ padding: '0.8rem 0 0.2rem', fontWeight: 600 }}>How AI-run science did</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/for-researchers/ai-review" style={{ color: 'var(--color-accent-blue)' }}>Can AI reviewers recognise a new result?</Link></td><td style={TD}>A pilot critic flagged 34 of 41 known results as known, and also 22 of 41 fresh ones (J = 0.29, 95% interval about 0.10 to 0.48)</td></tr>
              <tr style={{ borderTop: '1px solid var(--color-border)' }}><td style={TD}><Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Planted errors</Link></td><td style={TD}>Simulated visitors caught 31 of 40 when they read full pages, and 9 of 40 through summaries</td></tr>
            </tbody>
          </table>
        </div>

        <h2 id="still-alive" style={{ scrollMarginTop: '5rem' }}>What the &ldquo;No&rdquo; covers</h2>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          It covers the 26 numbered tests and the versions of the equation that were run. Each version that fits its own data is a known
          theory: MOND&rsquo;s simple function on galaxies, which then fails Cassini, and &Lambda;CDM or Cardassian in cosmology. Two things
          are not covered because nobody has built them: a substrate that could pass Bell tests, and slow drifts over time.
        </p>
        <p id="can-only-lose" style={{ color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
          <strong>No dataset on the horizon can confirm a novel prediction either.</strong> New data can only remove options or leave them
          standing (<Link href="/for-researchers/upcoming-data" style={{ color: 'var(--color-accent-blue)' }}>what each one can do</Link>). One possible exception is a dispersion term on the
          framework&rsquo;s grid. It has no number until an update rule is chosen, and it has to escape the{' '}
          <Link href="/for-researchers/lorentz-violation" style={{ color: 'var(--color-accent-blue)' }}>Lorentz-violation problem</Link> first.
        </p>

        <h2>Background</h2>
        <ul style={{ color: 'var(--color-text-secondary)' }}>
          <li><Link href="/for-researchers/front-page-question" style={{ color: 'var(--color-accent-blue)' }}>Coherence and emergence</Link>: prior art for the front-page question, and why no test can decide it yet.</li>
          <li><Link href="/for-researchers/what-differs" style={{ color: 'var(--color-accent-blue)' }}>Everything that differs from known physics</Link>, with status, prior art and cheapest test.</li>
          <li><Link href="/for-researchers/dynamics" style={{ color: 'var(--color-accent-blue)' }}>Which equation of motion each verdict used</Link>, and which of the four functions called C.</li>
          <li><Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>: the framework&rsquo;s own claims and how they fared.</li>
        </ul>
        <p style={{ color: 'var(--color-text-secondary)' }}>
          <strong>To cite a result,</strong> cite its finding file at a fixed commit (on GitHub, press <kbd>y</kbd> for a permalink). These pages change daily.
        </p>
        <details style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
          <summary style={{ cursor: 'pointer' }}>Acronyms</summary>
          <p>
            <strong>Acronyms:</strong> <strong>MOND</strong> Modified Newtonian Dynamics (Milgrom 1983) &middot;{' '}
            <strong>RAR</strong> Radial Acceleration Relation (observed vs baryonic gravity in galaxies) &middot;{' '}
            <strong>BTFR</strong> Baryonic Tully&ndash;Fisher Relation &middot; <strong>SPARC</strong> Spitzer Photometry and
            Accurate Rotation Curves (rotation-curve database) &middot; <strong>BIC</strong> Bayesian Information Criterion
            (a fit score penalised for parameter count; lower is preferred) &middot; <strong>EFE</strong> External Field Effect &middot;{' '}
            <strong>LIV</strong> Lorentz-invariance violation &middot; <strong>SME</strong> Standard-Model Extension (the
            parametrisation LIV bounds are reported in) &middot; <strong>CMB</strong> cosmic microwave background &middot;{' '}
            <strong>LSS</strong> large-scale structure &middot; <strong>GRB</strong> gamma-ray burst &middot;{' '}
            <strong>DESI</strong> Dark Energy Spectroscopic Instrument &middot; <strong>OOM</strong> orders of magnitude.
          </p>
        </details>
      </section>

      <ScriptsNote />
      <RelatedConcepts currentPath="/for-researchers" />
    </>
  );
}
