import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import { PENDING_DECISIONS } from '@/lib/ledger';
import { CHEM_COUNTER_GLOSS } from '@/lib/chemistryCounter';

export const metadata: Metadata = {
  title: 'Scoreboard',
  description: 'Where each piece of the framework stands against data: 0 confirmed predictions, 6 refutations, and the equation with its variants.',
};

/* Split off the landing page on 2027-01-01 (it ran about 20 phone screens below "for people checking the work").
   Old /#anchors redirect here (MovedAnchors). */
export default function Scoreboard() {
  return (
    <>
      <Breadcrumbs currentPath="/scoreboard" />
      <h1>Scoreboard</h1>
      <p style={{ fontSize: '1.05rem', maxWidth: '65ch' }}>
        <strong>No new prediction has been confirmed, and six tests have gone against the idea.</strong> Where a piece of it fits
        the data, it is physics people already had.
      </p>
      <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', maxWidth: '65ch' }}>
        This page is for checking the work. It has <a href="#sector-status" style={{ color: 'var(--color-accent-blue)' }}>each piece and how it did</a>,{' '}
        <a href="#outcomes" style={{ color: 'var(--color-accent-blue)' }}>the counts</a>,{' '}
        <a href="#equation" style={{ color: 'var(--color-accent-blue)' }}>the equation and its variants</a> and{' '}
        <a href="#activity" style={{ color: 'var(--color-accent-blue)' }}>how much work was done</a>. New to the site? Start with{' '}
        <Link href="/why-synchronism" style={{ color: '#10b981' }}>Why Synchronism?</Link> instead.
      </p>

          {/* Sector status (2026-11-13): a researcher persona found the count of 6 leaves out the decisive exclusions and counts
              convention-driven ones; the explorer's by-equation table (11-12) agrees. This states each piece's status; the count is unchanged. */}
          <section id="sector-status" style={{ marginBottom: '1.5rem', scrollMarginTop: '5rem' }}>
          <p id="family-not-one-theory" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0 0 0.75rem', scrollMarginTop: '5rem' }}>
            <strong>&ldquo;The framework&rdquo; is currently a family, not one theory.</strong> Four different functions share the symbol C (a fifth, on the consciousness pages, is never defined), two candidate dynamics are on offer, and {PENDING_DECISIONS.length} choices between versions are{' '}
            <Link href="/count-rules#pending-decisions" style={{ color: 'var(--color-accent-blue)' }}>waiting on the project lead</Link>, so data can rule out versions but not the family as a whole.
            <br /><strong>Which label answers which question:</strong> a <em>status badge</em> describes one page&apos;s claim; a <em>scoreboard word</em> (Excluded, Is MOND, Is &Lambda;, Survives&hellip;) describes how a whole piece of the framework fared against data; a <em>ledger class</em> (framework-specific, inherited from MOND, construction check&hellip;) says what kind of refutation a counted row is; <em>operational states</em> and <em>lifecycle verbs</em> track where a test is in its life. To ask &ldquo;did this part of the theory survive contact with data?&rdquo;, read the scoreboard word.
          </p>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
              Where each piece stands{' '}
              <a href="/glossary#outcome-words" style={{ color: 'var(--color-accent-blue)', textTransform: 'none', letterSpacing: 0, fontWeight: 400 }}>(what Excluded, Is MOND, Is &Lambda; and the other status words mean)</a>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', margin: '0 0 0.4rem', lineHeight: 1.5 }}>
              <strong>Abbreviations in this table:</strong> SPARC = 175 measured galaxy rotation curves; &Delta;BIC = a fit-comparison score (positive = fits worse); &sigma; = standard deviations; &Lambda; = the cosmological constant (dark energy); &Lambda;CDM = the standard cosmological model; &Omega;<sub>m</sub>, &Omega;<sub>b</sub> = the universe&apos;s matter and ordinary-matter fractions; Cassini = a spacecraft test of gravity in the Solar System; S = the Bell-test score (CHSH form; local models stay at or below 2).{' '}
              <a href="#terms-on-this-page" style={{ color: 'var(--color-accent-blue)' }}>Full key further down</a>.
            </p>
            <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem', color: 'var(--color-text-secondary)' }}>
              <thead><tr><th style={{ textAlign: 'left', padding: '0.2rem 0.6rem 0.2rem 0' }}>Piece</th><th style={{ textAlign: 'left', padding: '0.2rem 0.6rem 0.2rem 0' }}>Status</th><th style={{ textAlign: 'left', padding: '0.2rem 0.6rem 0.2rem 0' }}>Why</th></tr></thead>
              <tbody>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The density law C(ρ), the equation this site leads with (coherence set by local matter density)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#ef4444', fontWeight: 600 }}>Excluded</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>Galaxy rotation curves (SPARC): loses to the acceleration version at every calibration on file, worse in 105&ndash;115 of 122 galaxies. Pooled over points: &Delta;BIC +2,843 with its knee free (about +164 once the 2,438 points are discounted to the measured ~140 independent ones, roughly one per galaxy; galaxy bootstrap 7.7&sigma;) and +8,404 at the archive&apos;s own calibration. Lunar laser ranging: excludes 68 of 74 versions, without using galaxies, if density is averaged over parsecs with a bell curve put in by hand (<a href="/lunar-ranging-bound#kernel-condition" style={{ color: 'var(--color-accent-blue)' }}>none, if a simple field does the averaging</a>). Neither is in the count of 6 below, because no failure condition was written down before they ran.</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The acceleration version (the one that fits galaxies)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#f59e0b', fontWeight: 600 }}>Is MOND<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(same as MOND, an existing 1983 theory)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>At every &gamma; it is one of MOND&apos;s interpolating functions, and at &gamma; = &frac12; it is exactly MOND&apos;s simple one. It fails the Solar-System (Cassini) test like MOND&apos;s simple function, but MOND has sharper functions that pass. Here no finite &gamma; tested passes, and the &gamma; &rarr; &infin; limit, where &gamma; drops out of the formula, sits at 2.2&sigma;. At the framework&apos;s own &gamma; = 2 it is excluded at 5&ndash;7&sigma; on the most lenient arm, by error model (<Link href="/tier-1-existing#TEST-25" style={{ color: 'var(--color-accent-blue)' }}>TEST-25</Link>). On galaxies alone, &gamma; = 2 is disfavoured at about 2&sigma;.</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The capped-boost version (TEST-09, TEST-10)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#ef4444', fontWeight: 600 }}>Excluded at its own cap<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(ruled out at the boost limit it assumes)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>With the boost capped at 1/&Omega;<sub>m</sub> = 3.17 it fails dwarf galaxies and the Tully&ndash;Fisher slope (rows 1&ndash;2 of the count). No archive document derives that cap. At the most permissive cap considered (&Omega;<sub>m</sub>/&Omega;<sub>b</sub> = 6.39), rotation curves do not exclude it at corrected significance, but one gas-free dwarf galaxy (Draco) does, at 5&ndash;11&sigma; with no rule about light needed (Wolf et al. 2010 mass estimator, Draco&apos;s modern dispersion, every error source carried; Crater II, listed beside it until 2026-11-20, is observed to be disrupting, so it is not an equilibrium test); lensing does only if light follows the boosted potential (<Link href="/tier-1-existing#bounded-boost-joint" style={{ color: 'var(--color-accent-blue)' }}>both tests together</Link>).</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The cosmology (dark-energy sector)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#f59e0b', fontWeight: 600 }}>Is &Lambda;<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(same as the standard dark-energy constant)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>At &gamma; = &frac12; it is exactly a cosmological constant. The forms that differ are excluded or fit no better than &Lambda;CDM, and the form is prior art (Cardassian models, 2002).</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The quantum and measurement side</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: 'var(--color-text-muted)', fontWeight: 600 }}>No number to test</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>No rate parameter is written down, so it makes no quantitative prediction yet. The one rate that was tried (diffusion of the substrate) is excluded at its natural size by nuclear stability and by LIGO.</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>A local substrate on Bell&apos;s test</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#ef4444', fontWeight: 600 }}>Excluded by Bell experiments<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(if settings are freely chosen)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The versions built here score at most 2, the cap Bell&apos;s theorem sets for any local model in which the measurement settings are chosen freely. Experiments score higher (Giustina et al. and Shalm et al. 2015), so data exclude that whole class. Three ways out remain, and no working version of any exists here: an instantaneous global update, influence from future settings, or settings correlated with the hidden state (superdeterminism). The nearest published relative, &apos;t Hooft&apos;s cellular automaton, takes the last one (<Link href="/for-researchers/bell-check#chsh" style={{ color: 'var(--color-accent-blue)' }}>numbers and references</Link>).</td></tr>
                <tr id="bell-and-clock" style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The Bell escape and the absolute clock, read together</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#8b5cf6', fontWeight: 600 }}>One joint requirement (open)<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(two problems needing one fix; unsolved)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}><strong>Open:</strong> can a ticking substrate hide its preferred frame from the quantum corrections that set particle speeds, as Bohm&apos;s theory does? <strong>Proposed answer, to attack:</strong> not while matter is the pattern of the field that ticks.<details style={{ marginTop: '0.3rem' }}><summary style={{ cursor: 'pointer', color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>The argument</summary>The forward-ticking Bell escape (row above) is an instantaneous global update in a preferred frame, the Bohm class. The absolute-time sector is excluded by 15&ndash;27 orders of magnitude unless something hides that same frame from radiative corrections (Collins et al. 2004; see the paragraph under the scoreboard). These are one requirement, not two. Bohmian mechanics meets both because its field dynamics are Lorentz invariant and quantum equilibrium hides its foliation (out of equilibrium it would signal). A grid whose own update rule breaks boosts at every tick has neither. <strong>Open question:</strong> can a discrete, preferred-frame substrate keep its frame invisible to 10<sup>&minus;18</sup>&ndash;10<sup>&minus;30</sup>, as Bohm&apos;s is? <strong>Proposed answer, to attack:</strong> not while matter is the pattern of the field that ticks. Every known way to hide a frame keeps it out of the loops that set particle speeds: a symmetric regulator (a lattice whose time and space are on the same footing in the path integral, plus gauge invariance); or quantum equilibrium, where the frame-dependent part only moves the beables while a separately evolving, Lorentz-invariant quantum state fixes every statistic (Bell&apos;s 1986 lattice model, &ldquo;Quantum field theory without observers&rdquo;, Phys. Rep. 137, 49: the beables are matter itself, fermion number jumping on a spatial lattice in a preferred frame, and the frame stays hidden because their distribution tracks the state; D&uuml;rr et al. 2014 fix the foliation from the state in the same spirit). Bell&apos;s model is the sharpest check on the answer proposed below: it puts matter on a preferred-frame lattice and still hides the frame. What it has and this substrate lacks is the separate Lorentz-invariant state guiding the lattice. Random discreteness (causal sets) hides the frame by having none, so it cannot host the Bohm foliation by itself. A one-loop lattice check: two particle species with equal speeds at tree level acquire speeds that differ at order y&sup2;/16&pi;&sup2; whenever time is discretised differently from space, and not at all (to 10<sup>&minus;13</sup>) when it is not; a real-time tick has no such symmetric point. FUNDAMENTALS makes matter the recurring pattern of the ticking field, which puts the frame exactly where the loops see it. Meeting both tests would mean giving up that identity, or tuning every species&apos; speed to 1 part in 10<sup>18</sup>&ndash;10<sup>30</sup>. Supersymmetry (Groot Nibbelink &amp; Pospelov 2005, still from recall) only softens the problem.</details></td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>a&#x2080;(z) = cH(z)/2&pi; (the galaxy scale grows with the cosmic expansion rate)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', color: '#3b82f6', fontWeight: 600 }}>Does not discriminate</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The one equation the archive writes that survives and differs from constant-a&#x2080; MOND. It does not differ from &Lambda;CDM with ordinary matter physics, whose simulations predict the same growth of a&#x2080; with redshift (Mayer et al. 2023), so no outcome selects this framework. The site&apos;s own registered run (on the RC100 high-redshift rotation curves, 2026-10-06) did not decide it: the ratio between redshift bins came out 1.11, against 1.74 predicted and 1 for constant a&#x2080;, and a fit afterwards puts the prediction at about the 2&sigma; edge. Two published estimators straddle it; how far each sits from the prediction depends on an unsettled error-bar convention (2.2&sigma; or about 4.4&sigma;: <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>slope table</Link>).</td></tr>
              </tbody>
            </table>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.4rem 0 0', lineHeight: 1.55 }}>
              This is the site&apos;s reading of the{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>research ledger</Link>, by piece, not a count. Which variant is &ldquo;the framework&rdquo; is itself undecided: {PENDING_DECISIONS.length} forks are{' '}
              <Link href="/count-rules#pending-decisions" style={{ color: 'var(--color-accent-blue)' }}>queued on the project lead</Link>, the oldest since August, so a new dataset can refute a variant but not the framework as a whole. Read as the union of the variants actually written down, it can be refuted, and is close to it: <Link href="/count-rules#union" style={{ color: 'var(--color-accent-blue)' }}>two cells remain, both losing</Link>. The count of
              refutations below is ledger bookkeeping and is unchanged: it counts tests registered with a failure condition, so the two strongest
              exclusions of the density law sit outside it. Whether they become counted rows is a decision for the project lead. Sources: explorer
              2026-11-12 (<code>exclusion_table_by_equation.py</code>, 44 executed losses by equation), the ledger blocks of 2026-09-24, 10-18,
              11-09 and 11-12. Added 2026-11-13.{' '}
              <strong>What the equation&apos;s shape forbids:</strong> beyond what MOND forbids, three shapes; one is refuted (the cap) and galaxy data
              cannot resolve the other two (<Link href="/coherence-function#what-the-template-forbids" style={{ color: 'var(--color-accent-blue)' }}>details</Link>; explorer 2026-11-13).
            </p>
          </section>

          <section id="outcomes" style={{ marginBottom: '1.5rem', scrollMarginTop: '5rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
              Scientific Outcomes
            </div>
            <details id="terms-on-this-page" style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0 0 0.5rem', lineHeight: 1.55, scrollMarginTop: '5rem' }}>
              <summary style={{ cursor: 'pointer' }}><strong>Abbreviations</strong> used in Scientific Outcomes below and in &ldquo;Where each piece stands&rdquo; above (tap to open)</summary>
              <strong>MOND</strong> = Modified Newtonian Dynamics, a 1983 rival to dark matter that changes gravity at low accelerations;{' '}
              <strong>SPARC</strong> = a catalogue of 175 disc-galaxy rotation curves (Lelli+2016);{' '}
              <strong>&Upsilon;</strong> = stellar mass-to-light ratio (how much mass each unit of starlight stands for);{' '}
              <strong>BTFR</strong> = baryonic Tully&ndash;Fisher relation (galaxy mass vs rotation speed);{' '}
              <strong>RAR</strong> = radial acceleration relation (observed vs visible-matter acceleration);{' '}
              <strong>&Delta;BIC</strong> = a model-comparison score (positive = the framework fits worse; &gt;10 is conventionally very strong evidence when the data points are independent, which rotation-curve points within one galaxy are not);{' '}
              <strong>r&sup2;</strong> = fraction of variance explained;{' '}
              <strong>dex</strong> = a factor of 10 on a log scale (0.3 dex &asymp; a factor of 2);{' '}
              <strong>&sigma;</strong> = standard deviations of significance;{' '}
              <strong>CHSH</strong> = the measurable form of Bell&apos;s theorem;{' '}
              <strong>&Lambda;CDM</strong> = the standard cosmological model;{' '}
              <strong>CDM</strong> = cold dark matter, the unseen mass in that model; <strong>DM</strong> = dark matter;{' '}
              <strong>BIC</strong> = Bayesian information criterion, a fit score that penalises extra parameters (&Delta;BIC is the difference between two models);{' '}
              <strong>f&sigma;₈</strong> = growth rate of cosmic structure;{' '}
              <strong>LIGO</strong> = the gravitational-wave detectors;{' '}
              <strong>RC100</strong> = rotation curves of ~100 distant galaxies (Nestor Shachar et al. 2023);{' '}
              <strong>&#x0120;/G</strong> = how fast the gravitational constant G changes, measured per year;{' '}
              <strong>g<sub>bar</sub> / g<sub>obs</sub> / a<sub>0</sub></strong> = acceleration from visible matter / observed acceleration / MOND&apos;s acceleration scale;{' '}
              <strong>&Omega;<sub>m</sub> / &Omega;<sub>b</sub></strong> = the fraction of the universe&apos;s energy in matter (&asymp; 0.315) / in ordinary (baryonic) matter (&asymp; 0.049);{' '}
              <strong>LLM</strong> = large language model;{' '}
              <strong>BAO</strong> = baryon acoustic oscillations (a standard ruler in galaxy clustering);{' '}
              <strong>DESI</strong> = Dark Energy Spectroscopic Instrument (the survey behind the BAO and growth tests);{' '}
              <strong>KiDS-1000</strong> = a weak-lensing survey (Kilo-Degree Survey, 1000 deg&sup2;);{' '}
              <strong>Youden&apos;s J</strong> = a score from &minus;1 to 1 for how well a classifier separates two classes (0 = no better than chance, 1 = perfect);{' '}
              <strong>N<sub>corr</sub></strong> = the number of a system&apos;s parts that move together (the input to &gamma; = 2/&radic;N<sub>corr</sub>);{' '}
              <strong>CMB</strong> = cosmic microwave background;{' '}
              <strong>DR2</strong> = a survey&apos;s second data release;{' '}
              <strong>ALFALFA / SDSS</strong> = a radio survey of galaxy hydrogen gas / the Sloan Digital Sky Survey (optical);{' '}
              <strong>N<sub>eff</sub></strong> = effective number of independent data points, after correlated points are discounted;{' '}
              <strong>V<sub>flat</sub> / V<sub>max</sub></strong> = a galaxy&apos;s steady outer rotation speed / its peak rotation speed;{' '}
              <strong>f<sub>DM</sub></strong> = the fraction of a galaxy&apos;s inferred mass that is dark matter;{' '}
              <strong>&mu;-law</strong> = a logarithmic audio-compression curve used in telephone networks, one of the S-shaped &ldquo;compander&rdquo; family the equation&apos;s tanh was borrowed from (not MOND&apos;s interpolating function &mu;, which only shares the letter);{' '}
              <strong>CFD</strong> = computational fluid dynamics.{' '}
              More in the <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary</Link>.
            </details>
            <div style={{
              background: 'rgba(239,68,68,0.05)',
              border: '1px solid rgba(239,68,68,0.2)',
              borderRadius: '0.375rem',
              padding: '0.75rem 1rem',
              fontSize: '0.85rem',
              color: 'var(--color-text-secondary)',
              display: 'flex',
              gap: '1.5rem',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}>
              <span>Prospective predictions confirmed <em style={{ color: 'var(--color-text-muted)' }}>(predictions fixed before the data existed, then borne out)</em>: <strong style={{ color: 'var(--color-text-secondary)' }}>0</strong> <em style={{ color: 'var(--color-text-muted)' }}>&mdash; and 0 prospective tests completed at all. That does not contradict the 6 below: all six refutations ran on data that already existed, which can sink an idea but cannot confirm one. Some of those runs were registered (analysis fixed before running, on archival data, such as the RC100 a&#x2080;(z) run); that is not the same as a prediction fixed before the data existed (<Link href="/glossary#Prospective" style={{ color: 'var(--color-accent-blue)' }}>prospective</Link> vs <Link href="/glossary#Retrodiction" style={{ color: 'var(--color-accent-blue)' }}>retrodiction</Link>). No test now scheduled can raise it either: every branch of Gaia DR4 and DESI DR2/DR3 is shared with MOND or &Lambda;CDM, or already excluded (<Link href="/for-researchers/upcoming-data#forward-data" style={{ color: 'var(--color-accent-blue)' }}>table</Link>).</em></span>
              <div style={{ flexBasis: '100%' }}>
                Refutations executed <em style={{ color: 'var(--color-text-muted)' }}>(tests that could have killed the idea &mdash; and the idea failed them)</em>: <strong style={{ color: '#ef4444' }}>6</strong>{' '}
                <strong>In plain words: five tests on outside data could have shown it wrong. Two sank claims only this framework makes; one went against it at about 2σ on galaxies alone; one also sinks MOND&apos;s similar formulas; one tested an effect size its equation never predicted. None went for it. A sixth check showed its underlying grid is the kind Bell experiments exclude.</strong>{' '}
                                <em style={{ color: 'var(--color-text-muted)' }}>(4&ndash;8 under other counting rules; <Link href="/count-rules#count-rule" style={{ color: 'var(--color-accent-blue)' }}>why</Link>)</em>{' '}
                                                <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>Which six? &rarr;</Link>{' '}
                <Link href="/honest-assessment#evidence-table" style={{ color: 'var(--color-accent-blue)' }}>What is excluded, by strength &rarr;</Link>{' '}
                                                                                <details style={{ marginTop: '0.4rem' }}>
                  <summary style={{ cursor: 'pointer' }}>Which object each refutation tested (they did not all test the same equation)</summary>
                  <p style={{ margin: '0.4rem 0' }}>
                  <strong>The six did not all test the same equation.</strong> Only the environment test touches the headline density law C(&rho;), and it refuted a registered amplitude the law itself never predicted; the law as written
                loses separately (head-to-head on <a href="/glossary#SPARC" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>SPARC</a> at <a href="/glossary#%CE%94BIC" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>&Delta;BIC</a> +2843 with &gamma; free, and by placement at every point of the published grid),
                and its one registered per-object test, globular clusters at &gamma; = 2, came back a{' '}
                <Link href="/test-record#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>fork</Link>, not a kill. That fork is open
                only under the algebraic reading (L2, no action). Under the framework&apos;s action (L3), the registered γ = 2 point at the measured
                knee is excluded too: placed in our galaxy&apos;s gravitational field, every one of 28 clusters fits worse than Newton (2026-12-05, registered). Which reading is the theory has not been decided.
                  </p>
                  <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', tableLayout: 'fixed', overflowWrap: 'anywhere', borderCollapse: 'collapse', fontSize: '0.8rem', marginTop: '0.4rem' }}>
                    <thead><tr><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Test</th><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Realization tested</th><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Result (both numbers where they differ)</th><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Root</th></tr></thead>
                    <tbody>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}><a href="/glossary#BTFR" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>BTFR</a> slope (TEST-09)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>floored C = Ω<sub>m</sub> + (1−Ω<sub>m</sub>)·x/(1+x), x = (g<sub>bar</sub>/a<sub>0</sub>)<sup>1/φ</sup> (φ = 1.618, the golden ratio; an exponent of 0.618 that was fitted and then named); g<sub>obs</sub> = g<sub>bar</sub>/C; boost capped at 3.17×</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>predicted slope 3.35 ± 0.07 vs data 3.75 ± 0.10 (3.3σ apart in quadrature; 3.6σ on a paired galaxy bootstrap) <strong>at the ceiling B<sub>max</sub> = 1/Ω<sub>m</sub>, which no archive document derives</strong>; registered |Δn| &gt; 0.3 met on the point estimate, ~1σ margin under V<sub>flat</sub> alone, robust under V<sub>max</sub>. Convention-dependent: it does not fire at (Ω<sub>m</sub>−Ω<sub>b</sub>)/Ω<sub>b</sub> or Ω<sub>m</sub>/Ω<sub>b</sub> (2026-09-18 sweep)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>boost ceiling</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Dwarf dark-matter fractions (TEST-10)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>same as TEST-09</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>106 of 153 discs exceed the framework&apos;s own cap 1/Ω<sub>m</sub> = 3.17. At the most permissive cap, Ω<sub>m</sub>/Ω<sub>b</sub> ≈ 6.4, 28 exceed at face value (the registered rule) but none after correcting for 153 discs; as a bound, caps up to about 5.7 are excluded (<Link href="/tier-1-existing#bounded-boost-joint" style={{ color: 'var(--color-accent-blue)' }}>both tests together</Link>; the 13.7 once quoted here is one disc&apos;s maximum, corrected 2026-11-14)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>boost ceiling (same root)</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}><a href="/glossary#RAR" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>RAR</a> shape, γ = 2 pin (no TEST ID; closed 2026-05-21)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>tanh-log compander in μ-form, keyed on g<sub>obs</sub>/a<sub>0</sub>′, no floor</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>ΔBIC +184 vs MOND counting each of 2,807 points as independent; that holds Υ = 0.5. With each law&apos;s own global Υ it is +46 by point and <strong>+2.7 with the galaxy as the unit</strong>, about 2σ from a γ = 2 world. Disfavoured, not decisive, and a choice among MOND&apos;s functions (every γ is a MOND μ). Free γ lands at 0.489 &asymp; MOND (identical at γ = ½; the fit is consistent with ½: 0.489 ± 0.11 at Υ = 0.5, and 0.43–0.95 once the nuisances are refit)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>γ = 2 pin</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Environment amplitude (TEST-03s)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>registered &gt;20% effect of ambient density (S177)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>r²: claimed more than 20%; would fail below 0.09; measured 0.0001; the equation itself never predicted &gt;10<sup>−3</sup> dex</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>unmeetable registration</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Cassini / SPARC squeeze (TEST-25)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>tanh-log compander in μ-form (as the Galaxy Rotation RAR-shape test), Solar System quadrupole</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>SPARC-allowed γ fails Cassini. Published for MOND&apos;s functions: 1.9&ndash;15σ by mass model (Desmond, Hees &amp; Famaey 2024: 8.7σ fiducial, 1.9σ with M/L freedom and no bulges; Park et al. 2026: 3&ndash;15σ). This site&apos;s run for the compander, calibrated against both papers: 13.8σ fiducial; 5–7σ at γ = 2 and 4–5.5σ at γ = 3 (galaxy-level vs point-level errors) even with bulges removed and M/L free; no disc M/L up to six times the stellar-population value buys a pass at γ = 1&ndash;3 (the +17.95σ and &ldquo;twice the stellar M/L&rdquo; printed here until 2026-12-01 came from a likelihood since superseded)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>inherited from MOND; MOND has an escape the compander lacks</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Bell/CHSH (bet B1)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>local substrate constructions (phase and saturation-density), not the gravity law</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>S ≤ 2 on every no-signaling arm; the one arm above 2 (up to 2.67) signals</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>construction check</td></tr>
                    </tbody>
                  </table>
                  </div>
                  <p style={{ margin: '0.4rem 0 0' }}>
                    Three different coherence functions sit behind these rows: C keyed on g<sub>bar</sub> with a floor (TEST-09/10), C keyed on
                    g<sub>obs</sub> with no floor (RAR shape, TEST-25), and the density law C(&rho;) (only the environment row, through its registration). Whether TEST-25 is really
                    &ldquo;inherited&rdquo; is an open classification question on <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>; if it is
                    resolved against the framework, three roots are framework-specific, not two. The exact independent count has not been fixed (the
                    archive&apos;s own audit says &le;5).
                  </p>
                </details>

              </div>
              <span>Post-hoc retrodictions attempted <em style={{ color: 'var(--color-text-muted)' }}>(checking the idea against data that already existed)</em>: <strong style={{ color: '#f59e0b' }}>1 — underpowered</strong> (DESI (Dark Energy Spectroscopic Instrument) fσ₈ — on a mechanism withdrawn 2026-08-11, so no live growth reading differs from ΛCDM; as registered, disfavored 2.4σ on σ₈, but the fσ₈ criterion fell short of its own &gt;3σ bar and is not counted as a refutation; see <Link href="/test-record#test04a" style={{ color: 'var(--color-accent-blue)' }}>TEST-04a</Link>)</span>
              <span>Withdrawn: <strong style={{ color: '#f59e0b' }}>1</strong> (BAO (Baryon Acoustic Oscillation) modulation)</span>
              <span>LLM-audit verdicts (an uncalibrated instrument, not data): <strong style={{ color: 'var(--color-text-secondary)' }}>0 of 9</strong> audited claims survive — the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge; 5 now reparametrizations; the BTFR slope moved to the refutation column 2026-07-14) plus 3 swept later (<Link href="/open-tensions#research-outputs" style={{ color: 'var(--color-accent-blue)' }}>Research Outputs</Link>). <strong>Who audited:</strong> LLM agents (the archive&apos;s AI research sessions and this site&apos;s AI tracks), not an outside domain expert &mdash; so this line is <em>instrument-uncalibrated</em>. The one calibration attempt (2026-05-22) was an in-distribution arm self-scored by one model that knew every answer, and it false-flagged 6/6 genuine discoveries under the literal rule; the out-of-distribution, post-cutoff, citation-stripped arm has run only as a small in-house pilot (<Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>details</Link>). Kept in a separate cell because the data-driven refutations above do not depend on it.{' '}
                <strong>So this count is not evidence against the claims.</strong> On the same scored items the audit gives
                J = 0 under the literal rule (it flags everything) and J = 1 under the steelmanned one, where the scorer&apos;s own
                novelty judgment, the step being calibrated, does all the discriminating. Under the first rule the audit has no
                power; under the second its power is assumed, not shown. The six executed refutations carry the
                verdict; this line does not add to it.
                </span>
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)', marginLeft: 'auto', whiteSpace: 'nowrap' }}>Full ledger &rarr;</Link>
            </div>
            <p id="why-keep-reading" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.6rem 0 0', scrollMarginTop: '5rem' }}>
              <strong id="alive-or-dead-detail" style={{ scrollMarginTop: '5rem' }}>The longer answer, for checkers.</strong> No prediction that differs
              from MOND or &Lambda;CDM survived the tests run so far, and no test on the books could confirm one. The grid picture underneath is partly tested: its simplest
              version fails Bell&apos;s test, and its single absolute clock runs into a known problem (<a href="#bell-and-clock" style={{ color: 'var(--color-accent-blue)' }}>details</a>).
              What remains useful is the record: which claims collapsed into known physics, which died against data, and what that rules out for any theory of the same shape.
            </p>
            {/* 2026-12-06: folded; the hero sends beginners to #alive-or-dead and this sat in their second screen (casual simulated visitor). */}
            <details style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '0.5rem 0 0' }}>
            <summary style={{ cursor: 'pointer' }}>One count the scoreboard doesn&apos;t capture: the absolute clock</summary>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '0.5rem 0 0' }}>
              <strong>One count the scoreboard doesn&apos;t capture:</strong> the &ldquo;6 refutations&rdquo; counts
              only tests <em>executed</em> against registered criteria. Separately, the framework&apos;s
              preferred-frame (absolute-time) sector is excluded at face value by <em>existing</em> precision
              measurements — by 15 to 27 orders of magnitude — unless a protection mechanism nobody has
              exhibited exists. The computation behind it is on <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link> — one-loop c<sub>μν</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&minus;3</sup> (15&ndash;27 orders above) against
              cavity bounds ≲10<sup>&minus;18</sup> and comagnetometer bounds ≲10<sup>&minus;29</sup>&ndash;10<sup>&minus;30</sup>. See{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
            </p>

            </details>
          </section>

          <section style={{ marginBottom: '2rem' }}>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '1rem', maxWidth: '65ch' }}>
              The one distinctive move underneath all of it: Synchronism is a{' '}
              <strong>single-observer, CFD-like model</strong> (CFD = computational fluid dynamics; not the &ldquo;counterfactual definiteness&rdquo; of quantum foundations) &mdash; reality as a discrete computational-fluid
              substrate, observers as patterns inside it rather than a privileged frame outside. The physics
              ledger reads <em>zero confirmed novel predictions</em>, for two reasons that are both true:{' '}
              <strong>the discriminating tests that borrowed data could run were run, and lost</strong> (the
              refutations below), and <strong>confirming anything new first needs a prediction that differs from known physics, and no surviving
              version makes one</strong> (<Link href="/for-researchers#answer-first" style={{ color: 'var(--color-accent-blue)' }}>scope</Link>). So the
              quantitative probes are refuted where they were testable. The ontology underneath is partly tested: as a
              local grid it is excluded by loophole-free Bell experiments, so it survives only in a non-local (Bohm-class),
              retrocausal or superdeterministic form, and none of those has been built or tested here
              (<a href="#bell-and-clock" style={{ color: 'var(--color-accent-blue)' }}>details</a>). That untested remainder is the invitation. And on a
              different axis the framework is already load-bearing:{' '}
              <Link href="/where-its-useful" style={{ color: 'var(--color-accent-blue)' }}>where it&apos;s already useful &rarr;</Link>
            </p>
          </section>

      <section id="equation" className="card card-highlight" style={{ marginBottom: '3rem', scrollMarginTop: '5rem' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0 0 0.6rem', textAlign: 'center' }}>
          Abbreviations:{' '}
          <a href="#terms-on-this-page" style={{ color: 'var(--color-accent-blue)' }}>short key</a>, or the{' '}
          <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>glossary</Link>.
        </p>
        <div className="equation" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
          C(&#x03C1;) = tanh(&#x03B3; &middot; ln(&#x03C1;/&#x03C1;<sub>crit</sub> + 1))
        </div>
        <p style={{ textAlign: 'center', color: 'var(--color-accent-blue)', fontSize: '1rem', marginBottom: '0.6rem', fontWeight: 600 }}>
          Read it as: <em>a crowding score. It was proposed as a measure of parts acting together, and it does not measure that.</em>
        </p>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.6rem' }}>
          &ldquo;One equation&rdquo; means one curve shape with separately fitted dials in each area of physics, not one universal
          γ (<Link href="/open-tensions#is-gamma-universal" style={{ color: 'var(--color-accent-blue)' }}>why</Link>). Physicists:
          the galaxy tests used close cousins of this formula; see &ldquo;Which C the galaxy numbers used&rdquo; below.
        </p>
        <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
          <strong>Never seen these symbols? Read it out loud like this:</strong> &ldquo;coherence, at a given
          density, equals a squashing function of a compressing function of how dense things are.&rdquo;{' '}
          <em>tanh</em> squashes any number into &minus;1&hellip;+1; here its input is never negative, so C lands in 0&hellip;1 (<a href="/glossary#tanh" style={{ color: 'var(--color-accent-blue)' }}>glossary</a>). <em>ln</em> compresses huge ranges into
          small ones. <em>&#x03C1;</em> is &ldquo;rho&rdquo; = density; <em>&#x03B3;</em> is &ldquo;gamma&rdquo; =
          how wide the switch is as density rises: small &#x03B3; spreads it over many powers of ten, and no setting makes it sudden. <strong>You do not need the equation to read this site</strong> &mdash; the
          line above it is the whole idea, and{' '}
          <Link href="/first-encounter" style={{ color: 'var(--color-accent-blue)' }}>First Encounter</Link>{' '}
          shows the equation, always explained in plain words; you never have to compute with it.
        </p>
        <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 0.5rem' }}>
            <li><strong style={{ color: 'var(--color-accent-violet)' }}>C</strong> = the crowding score, 0 sparse to 1 packed; proposed as a measure of coherence</li>
            <li><strong style={{ color: 'var(--color-accent-violet)' }}>&#x03C1;</strong> = density: how much is packed into a place</li>
            <li><strong style={{ color: 'var(--color-accent-violet)' }}>&#x03C1;<sub>crit</sub></strong> = a reference density, where the switch is partway on</li>
            <li><strong style={{ color: 'var(--color-accent-violet)' }}>&#x03B3;</strong> = how gradual the switch is; fitted to data</li>
            <li><strong style={{ color: 'var(--color-accent-violet)' }}>tanh</strong> = an S-shaped curve that levels off at 1</li>
            <li><strong style={{ color: 'var(--color-accent-violet)' }}>ln</strong> = a logarithm: it squeezes huge ranges</li>
          </ul>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            Exceptions and exact values: <Link href="/coherence-explorer" style={{ color: 'var(--color-accent-violet)' }}>Coherence Explorer</Link>,{' '}
            <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-violet)' }}>&#x03B3; Calculator</Link>.
          </p>
          <details style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', marginBottom: '0.25rem', textAlign: 'left' }}>
            <summary style={{ cursor: 'pointer', textAlign: 'center' }}><strong>For physicists: which C the galaxy numbers used</strong> (four functions; uses terms defined in the <a href="#terms-on-this-page" style={{ color: 'var(--color-accent-blue)' }}>key</a> further down)</summary>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', margin: '0.4rem 0 0.25rem' }}>
            The equation above is keyed on <em>density</em>. Most galaxy statistics on this site used other functions, so
            &ldquo;the equation failed&rdquo; means four different functions were tested, and the two tests that refuted the framework on
            its own terms (TEST-09, TEST-10) did not test the equation at the top of this page. Each refutation names its function in the{' '}
            <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>&ldquo;Which C&rdquo; column</Link>.
          </p>
          <div style={{ overflowX: 'auto' }}>
          <table style={{ fontSize: '0.78rem', borderCollapse: 'collapse', width: '100%', color: 'var(--color-text-secondary)', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <th style={{ padding: '0.25rem 0.4rem' }}>Function</th>
                <th style={{ padding: '0.25rem 0.4rem' }}>Keyed on</th>
                <th style={{ padding: '0.25rem 0.4rem' }}>Floor</th>
                <th style={{ padding: '0.25rem 0.4rem' }}>Used by</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.25rem 0.4rem' }}><strong>C<sub>&rho;</sub></strong> = tanh(&gamma; ln(1 + &rho;/&rho;<sub>crit</sub>)) (the equation above)</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>density</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>none (&rarr; 0 at low density)</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>the density-law fits (&Delta;BIC +2,843 with one global knee, +8,404 at the archive&apos;s 0.028&middot;V<sup>0.5</sup> knee); dark-energy sector</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.25rem 0.4rem' }}><strong>C<sub>f</sub></strong> = &Omega;<sub>m</sub> + (1 &minus; &Omega;<sub>m</sub>)&middot;C<sub>&rho;</sub></td>
                <td style={{ padding: '0.25rem 0.4rem' }}>density</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>&Omega;<sub>m</sub> (boost &le; 1/&Omega;<sub>m</sub> &asymp; 3.17)</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>the Galaxy Plotter&apos;s violet curve; the lunar-laser-ranging Ġ/G item; the boost-ceiling sentences on Key Claims</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--color-dark-border)' }}>
                <td style={{ padding: '0.25rem 0.4rem' }}><strong>C<sub>g</sub></strong> = tanh(&gamma; ln(1 + g<sub>obs</sub>/a<sub>0</sub>&prime;))</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>observed acceleration</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>none</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>RAR fits (&gamma; &asymp; 0.49 at Υ = 0.5; the &gamma; = 2 pin, about 2&sigma;: &Delta;BIC +46 by point, +2.7 by galaxy with each law&apos;s own Υ, <Link href="/galaxy-rotation#gamma2-verdict-table" style={{ color: 'var(--color-accent-blue)' }}>all figures</Link>); Cassini (TEST-25). At &gamma; = &frac12; it <em>is</em> MOND&apos;s simple interpolating function.</td>
              </tr>
              <tr>
                <td style={{ padding: '0.25rem 0.4rem' }}><strong>C<sub>a</sub></strong> = &Omega;<sub>m</sub> + (1 &minus; &Omega;<sub>m</sub>)&middot;x/(1+x), x = (g<sub>bar</sub>/a<sub>0</sub>)<sup>0.618</sup></td>
                <td style={{ padding: '0.25rem 0.4rem' }}>baryonic acceleration</td>
                <td style={{ padding: '0.25rem 0.4rem' }}>&Omega;<sub>m</sub></td>
                <td style={{ padding: '0.25rem 0.4rem' }}>TEST-09 (BTFR slope), TEST-10 (dwarf dark-matter fractions). A log-logistic (Hill) curve, not tanh(&gamma; ln(1+&middot;)) at any &gamma;: it rises as g<sup>0.618</sup> where the tanh-log form is linear, and the tails match only at &gamma; = 0.309. Its exponent was fitted, then named after the golden ratio.</td>
              </tr>
            </tbody>
          </table>
          </div>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', margin: '0.4rem 0 0.25rem' }}>
            See <Link href="/galaxy-rotation" style={{ color: 'var(--color-accent-blue)' }}>Galaxy Rotation</Link> for which field equation each test used.
          </p>
          </details>

          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            The tanh shape is <em>motivated</em> by the sigmoid/compander family (&mu;-law, Hill, logistic) &mdash; a phenomenological choice, not derived. See /parameter-derivations for why &ldquo;mean-field theory&rdquo; is the wrong category: there is no self-consistency loop, no free energy, no critical exponents. The log argument ln(1 + &rho;/&rho;<sub>crit</sub>) is chosen too, with no derivation (the +1 makes C zero at zero density; without it C would go to &minus;1). Three parameters are fitted to data.{' '}
            <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>See derivations &rarr;</Link>
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            &#x03C1; is mass/energy density; that is the input every <em>density-keyed</em> test has used.
            The ontology reads &#x03C1; more broadly, as <em>presence</em>: the compatible structural elements available within a system&apos;s
            relevancy boundary, of which physical density is one form alongside temperature, energy levels, catalytic surfaces and
            other factors that support emergence. That broader reading has never been operationalized.
            In the <em>quantitative</em> tests the framework has run, the input has been one of three different things, each fitted separately:
            ordinary local mass density (galaxies; refuted on SPARC, a catalogue of 175 measured rotation curves), acceleration (galaxies;
            this is MOND&apos;s interpolating function), or a property-specific proxy (chemistry: T/&theta;<sub>D</sub> or 13.6&nbsp;eV/ionization energy).
            No single definition yet reduces to all three.{' '}
            The relevancy boundary is the <strong>MRH (Markov Relevancy Horizon)</strong> &mdash; the neighbourhood that matters to a thing: past its edge, the rest of the world can be ignored.{' '}
            <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>See MRH &rarr;</Link>
          </p>
        </div>
      </section>

          <section id="activity" style={{ marginBottom: '3rem', scrollMarginTop: '5rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
              Research Activity <span style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 400 }}>&mdash; process volume, not evidence</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0 0 0.75rem' }}>
              The work that carries weight here is the tests coded against outside data with an outside answer key: SPARC
              rotation curves, KiDS-1000 weak lensing, DESI DR2 + CMB + supernovae, the Cassini Solar-System bound, and lunar laser
              ranging. Most verdicts in the scoreboard above come from those. The counts below measure how much work was done;
              the AI-to-AI method that produced most of it only partly tells new from known (in a small pilot its critic called 34 of 41 known results known, and 22 of 41 fresh ones;{' '}
              <Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link>).
            </p>
            <div className="grid-3">
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-accent-violet)' }}>3,308</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>AI-vs-AI review sessions (A2ACW)</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.2rem' }}>A session is one AI-to-AI adversarial-collaboration research run (AI agents challenging each other&apos;s claims). More sessions means more work done, not more evidence.</div>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-accent-violet)' }}>1,703</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }} title={CHEM_COUNTER_GLOSS}>The chemistry track&apos;s &ldquo;phenomenon type&rdquo; counter: one per session, so a session count, not a count of distinct phenomena</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.2rem' }}>Read at session #1,840; the chemistry corpus is 2,671 sessions. 23 curated on-site; a 2-parameter null model matches or beats every correlation. The per-material γ table behind the 1,703 is unpublished, so the count is not reproducible.</div>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-accent-violet)' }}>14,610</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>Galaxies analyzed</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.2rem' }}>
                  175 SPARC + 14,435 ALFALFA&ndash;SDSS (the sample actually <em>run</em>)
                </div>

              </div>
            </div>
          </section>

      <RelatedConcepts currentPath="/scoreboard" />
    </>
  );
}
