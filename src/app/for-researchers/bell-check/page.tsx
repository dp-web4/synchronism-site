import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'The Bell Test on This Framework’s Substrate',
  description: 'Every substrate built here stays at or below the classical limit, S ≤ 2; experiments exceed it.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function BellCheck() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/bell-check" />
      <h1>The Bell Test on This Framework&rsquo;s Substrate</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>Every substrate built here gives S &le; 2, the classical limit. Real experiments exceed it.</strong> For the local version that is Bell&rsquo;s theorem, shown rather than discovered.
        </p>

        <div id="chsh" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid var(--color-accent-violet)', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>CHSH substrate check — Bell&apos;s theorem illustrated, plus two nonlocal construction nulls (Bet B1, executed)</h2>
            <ValidationBadge status="failed" />
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Failed: S &le; 2 in every construction built (executed 2026-06-21 / 2026-07-06). The local arm stays at 2 because it is local (factorisable): that is Bell&apos;s theorem. No-signalling alone allows up to 4 (a PR box); quantum mechanics stops at 2&radic;2. The two nonlocal arms stay at 2 for a construction reason: their grid mixing turned out to be equivalent to relabelling the measurement angles. It is counted among
            the 6 as a theorem-level check, not as an executed refutation of the substrate class.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            The framework&apos;s substrate ontology was tested against Bell by direct CHSH simulation
            (kuramoto-lattice-suite, research-ledger bet B1), with freely chosen settings and
            measurement only through observer-pattern phase-lock. Results:{' '}
            <strong>no construction exceeded the local bound S = 2 without signaling</strong> (quantum mechanics
            reaches 2&radic;2 &asymp; 2.83): local construction S = 1.98; nonlocal-grid construction stuck at the
            bound, S &equiv; 2.00, at every coupling strength with zero signaling (a uniform shared phase is gauge-equivalent
            to relabeling the measurement angles — smooth single-grid mediation stays local-realist);
            a global-clock construction reaches S = 2.67 only by also signaling. The 2026-07-06 run
            extends the cap to the framework&apos;s <em>own</em> saturation-gated Intent-density
            substrate (S = 1.85 &le; 2, no signaling). On the local constructions the cap is Bell&apos;s theorem for any
            real-valued local-realist model, not an artifact of the phase substrate.{' '}<strong>The registered bet (research ledger B1, verbatim):</strong> &ldquo;a substrate measured only via an observer-pattern&apos;s phase-lock to a target (free CHSH setting choice) reproduces quantum correlations without superluminal signaling&rdquo;; &ldquo;refuted if observer-relative statistics obey CHSH S &le; 2 OR if violation only appears with signaling / superdeterminism.&rdquo; <strong>Run sizes:</strong> 400,000 trials per setting pair (local, nonlocal-grid and density-substrate scripts), 200,000 (global clock); the statistical error on S is about &plusmn;0.005 (binomial error on each correlator; the scripts do not report it, this is our estimate). The nonlocal-grid sweep reads 2.000&ndash;2.004 over ten couplings, i.e. 2 within error: a deterministic local strategy at the standard angles reaches exactly 2, which is what an angle relabelling leaves you with. The global-clock 2.67 is <em>not a Bell test</em>: once a model signals, any S up to 4 is available, so that arm shows only that this construction signals (setting-dependence of the far marginal 0.43).{' '}
            <strong>Scope, matching{' '}
            <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
            (2026-09-11):</strong> the local arm <em>illustrates</em> Bell&apos;s theorem and adds nothing to it. The two
            nonlocal constructions built (the grid, whose setting dependence is a relabeling, and the clock, which exceeds 2
            only by signaling) are <em>construction nulls</em>, facts about those constructions and not about the
            substrate class. Hidden-communication substrates were not built. The local constructions are excluded by data, not only by theorem: loophole-free experiments exceed the local bound (Giustina et al. 2015, PRL 115, 250401, p &le; 3.7&times;10<sup>&minus;31</sup>; Shalm et al. 2015, PRL 115, 250402, p = 2.3&times;10<sup>&minus;7</sup>; Hensen et al. 2015, Nature 526, 682, S = 2.42 &plusmn; 0.20). That excludes local models <em>with freely chosen settings</em>. The realist escapes are a global update in a preferred frame, retrocausal models, and superdeterminism (Wharton &amp; Argaman 2020, Rev. Mod. Phys. 92, 021002); the last works even with a nearest-neighbour rule and is not excluded by experiment (Hossenfelder &amp; Palmer 2020). And the hidden-communication class is constrained without being built: Bancal et al. 2012 (Nature Physics 8, 867) show that influences at any finite speed above c permit signalling, and Salart et al. 2008 bound the speed above 10<sup>4</sup>&nbsp;c in preferred frames where Earth moves slower than 10<sup>&minus;3</sup>&nbsp;c. The framework&apos;s nearest-neighbour update moves influence at most one cell per tick, so with freely chosen settings only a global, instantaneous update survives, which is Bohm-class (abstracts read). Toner &amp; Bacon (PRL 91,
            187904, 2003) reproduce singlet correlations from local variables plus one hidden bit per trial, with no
            observable signaling. Nothing here is a theorem about nonlocal substrates. The triptych A (real-local) = 2 &lt; B (Born-rule cos&sup2;
            projection) = 2&radic;2 &lt; C (PR-box) = 4 localizes the Tsirelson value as the fixed
            point of the projection law. The constructions here reach it only by assuming the Born rule. There are other routes: information causality, a principle about communication, rules
            out any value above 2&radic;2 without assuming Hilbert space (Pawłowski et al. 2009, Nature 461, 1101). Nobody has derived such a principle from this substrate.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            <strong>Honest classification: the number is a
            corollary, the lesson is what transfers.</strong> S &le; 2 was the <em>guaranteed</em> outcome for
            any no-signaling local-realist construction — Bell&apos;s theorem functioning as designed — so the
            simulations are pedagogy plus a registered bet honestly lost, not a new result. What transfers is
            the worked lesson: &ldquo;our substrate is nonlocal by construction, so Bell doesn&apos;t
            apply&rdquo; is a recurring move in emergent-QM proposals, and this is a minimal executed
            counterexample — declaring the substrate nonlocal does not evade Bell, it chooses the nonlocal
            horn, and the construction must then produce a non-relabelable, <em>conditional</em>{' '}
            setting-dependence (as Toner&ndash;Bacon&apos;s hidden bit does) or stay at S &le; 2. Cite it for that lesson, not for the number. Full
            construction detail and the open Born-rule problem on{' '}
            <Link href="/two-reframes" style={{ color: 'var(--color-accent-blue)' }}>Two Reframes</Link>.
          </p>
        </div>

        <div style={{ background: 'rgba(139,92,246,0.07)', border: '1px solid rgba(139,92,246,0.3)', borderRadius: '0.375rem', padding: '0.75rem 1rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
          <strong style={{ color: 'var(--color-accent-violet)' }}>Referee-relevant structural gap — C has no
          measurement protocol:</strong>{' '}
          no protocol maps any laboratory or astronomical observable to the coherence value C, in any
          domain (the consciousness kill criterion named EEG phase coherence — a quantity the framework
          says C is <em>not</em>; BCS condensates sit at C &#x2248; 0). Combined with N<sub>corr</sub> being
          asserted rather than counted on all 17 scales, C is <strong>doubly unanchored</strong>: inputs
          asserted, output unmeasurable. This is why several claims are labeled{' '}
          <em>unrunnable as stated</em> rather than untested — a third category beyond
          refuted/untested. Its main data contact is galaxy rotation, where C&apos;s parameters are fit
          to the prediction target.
        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/bell-check" />
    </>
  );
}
