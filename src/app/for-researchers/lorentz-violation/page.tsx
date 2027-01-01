import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedConcepts from '@/components/RelatedConcepts';
import ValidationBadge from '@/components/ValidationBadge';

export const metadata: Metadata = {
  title: 'Lorentz Violation on an Absolute-Time Grid',
  description: 'A grid with a universal clock should show Lorentz violation 15 to 27 orders of magnitude above the limits, unless something protects it.',
};

/* Split out of For Researchers on 2026-12-27. Old /for-researchers#anchors redirect here (MovedAnchors). */
export default function LorentzViolation() {
  return (
    <>
      <Breadcrumbs currentPath="/for-researchers/lorentz-violation" />
      <h1>Lorentz Violation on an Absolute-Time Grid</h1>

      <section className="section content-width" style={{ marginTop: '1.5rem' }}>
        <p style={{ fontSize: '1.05rem' }}>
          <strong>A discrete grid with one universal clock has a preferred frame, and quantum corrections should make that frame visible.</strong> The natural size of the effect is 15&ndash;27 orders of magnitude above experimental limits, unless some mechanism suppresses it. Three kinds are <a href="#escapes" style={{ color: 'var(--color-accent-blue)' }}>known in the literature</a>; none has been shown for this grid. This is a worked instance of Collins et al. 2004.
        </p>

        <p id="escapes" style={{ color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
          <strong>Ways out that others have proposed.</strong> Supersymmetry can forbid the dangerous terms. A custodial symmetry can protect against them.
          Or Lorentz symmetry can <em>emerge</em>: in some theories the violations shrink as energy falls (Chadha &amp; Nielsen 1983), and with strong
          coupling they can shrink as a power of the energy ratio (Bednik, Pujol&agrave;s &amp; Sibiryakov,{' '}
          <a href="https://arxiv.org/abs/1305.0011" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>2013</a>; abstracts only read here). The framework
          would have to show that its own rule does one of these.
        </p>

        <div id="dim4-liv" className="card" style={{ marginBottom: '1.5rem', borderLeft: '3px solid #f59e0b', scrollMarginTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem' }}>Dim-4 radiative LIV exclusion of absolute-time discrete substrates — a worked instance of a known no-go (Collins et al. 2004; Polchinski 2011)</h2>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
              <ValidationBadge status="untested" />
              <ValidationBadge status="audited-negative" />
            </div>
          </div>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.35rem 0 0' }}>
            Untested: the time-of-flight face (dim &ge; 5, energy-dependent dispersion; this is <em>not</em> the dim-4 face, which time-of-flight cannot see), which is structurally unreachable. Audited-Negative: the
            preferred-frame / dim-4 face, a naturalness gap of 15&ndash;27 OOM with custodial escapes unexhibited.
          </p>

          {/* Citable result framing — what transfers beyond Synchronism */}
          <div style={{
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.3)',
            borderRadius: '0.375rem',
            padding: '0.75rem 1rem',
            marginTop: '0.75rem',
            marginBottom: '0.75rem',
            fontSize: '0.85rem',
            color: 'var(--color-text-secondary)',
          }}>
            <strong style={{ color: '#f59e0b' }}>Transferable result (independent of Synchronism being correct):</strong>{' '}
            Any discrete absolute-time substrate without an added custodial boost-symmetry generates
            dimension-4 Lorentz-violating SME coefficients c<sub>μν</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>{' '}
            at one loop (Collins, Perez, Sudarsky, Urrutia &amp; Vucetich, <em>PRL</em> 93, 191301, 2004 &mdash;
            author list corrected 2026-07-09; see revision notes).
            Existing bounds reach 10<sup>&#x2212;18</sup>–10<sup>&#x2212;30</sup> — a 15–27 OOM fine-tuning gap.
            The exclusion applies to any model whose defining commitment is an absolute preferred frame,
            regardless of the other details. A LIV/quantum-foundations referee can cite it as: excluded at its
            natural value, surviving only by fine-tuning or a custodial mechanism nobody has exhibited. That is a
            naturalness problem, not a data falsification of the framework. The distinction matters for the site&apos;s own
            epistemic discipline: &ldquo;refuted&rdquo; is reserved for data contradictions; this is a severe
            fine-tuning gap (matching the electroweak hierarchy problem in kind, if not in degree).
          </div>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            Every other prediction in this framework either (a) reproduces MOND/ΛCDM/Zurek
            without discriminating content, or (b) faces a decisive constraint. The <strong>one channel that isn&apos;t
            MOND-or-Zurek</strong> is the substrate-discreteness Lorentz-violation signature
            (LIV). Its status has two faces — one that is genuinely unreachable, one that carries
            a severe naturalness gap under existing experiments:
          </p>

          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            Face 1 — Time-of-flight (dim≥5): three locks, genuinely unreachable
          </p>
          <ol style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', paddingLeft: '1.25rem', lineHeight: 1.7, marginTop: 0 }}>
            <li>
              <strong>Symmetry forbids the refutable channel</strong> <em>(under assumed reflection-symmetric substrate)</em>.{' '}
              The substrate dispersion relation is even in k (lattice reflection symmetry), so the leading
              LIV correction is <em>quadratic</em> (n=2) — no linear (n=1) term. Current GRB time-of-flight
              bounds put n=1 LIV <em>above</em> the Planck scale (LHAASO GRB 221009A 2024:
              E<sub>QG,1</sub> &gt; 10 E<sub>Pl</sub> at 95% confidence, arXiv:2402.06009 abstract, read 2026-11-11; this page said 5.9 until then, a figure with no source on file; Fermi-LAT: &gt; 7.6 E<sub>Pl</sub>, not re-read).
              <em>Note: Lock 1 holds only if the substrate has reflection symmetry. A parity-breaking
              discretization restores the n=1 term — which is already refuted. The choice of
              even-k symmetry is an assumption, not a derivation.</em>
            </li>
            <li>
              <strong>The same symmetry pins the prediction below reach.</strong> n=2 sits at
              E<sub>QG,2</sub> &#x2248; E<sub>Pl</sub>, while the current bound is
              E<sub>QG,2</sub> &gt; 6&times;10<sup>&#x2212;8</sup> E<sub>Pl</sub> (LHAASO 2024)
              — a gap of ~10<sup>7</sup> in energy scale, or about 14 orders of magnitude in the size of the effect, which goes as the inverse square. Foreseeable GRB instruments gain factors of a few per
              event; closing that is not a foreseeable-instrument prospect.
            </li>
            <li>
              <strong>Non-uniqueness makes it non-confirming even if reached.</strong> Modified dispersion has precedents
              in loop quantum gravity (contested), so a detection would read as &ldquo;quantum gravity,&rdquo; not as Synchronism
              specifically. It would not be generic to discreteness: causal sets are discrete <em>without</em> violating Lorentz
              invariance (Bombelli, Henson &amp; Sorkin 2009).
            </li>
          </ol>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '0.5rem', fontWeight: 600, marginBottom: '0.25rem' }}>
            Face 2 — Preferred frame + dim-4: <strong>CPSU 2004 naturalness gap</strong> (c<sub>&#x03BC;&#x03BD;</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup> at one loop, 15–27 OOM above bounds; custodial escapes unexhibited)
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            A discrete substrate with absolute time picks out a preferred (CMB-rest) frame. Preferred-frame
            physics shows up at <strong>dimension four</strong> — the renormalizable, <em>non-Planck-suppressed</em>{' '}
            level — via two channels:
          </p>
          <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', paddingLeft: '1.25rem', lineHeight: 1.7 }}>
            <li>
              <strong>Species-dependent limiting speed (SME c<sub>μν</sub>).</strong> A dim-4
              operator ω²=m²+(1+c<sub>LIV</sub>)k² is <em>even in k</em> — the even-k symmetry
              does <em>not</em> forbid it. Existing bounds: |c<sub>LIV</sub>| ≲ 10<sup>&#x2212;18</sup>{' '}
              (cavity Michelson–Morley rotating resonators) to ~10<sup>&#x2212;22</sup>–10<sup>&#x2212;29</sup>{' '}
              (Hughes–Drever clock-comparison experiments). These are tabulated annually in the{' '}
              <em>SME Data Tables</em> (Kostelecký &amp; Russell, <em>Rev. Mod. Phys.</em> 83, 11 (2011), updated 2024).
              The framework&apos;s absolute-time / universal-clock commitment gives up boost invariance —
              the minimal custodial protector against radiative generation of this coefficient
              (Collins, Perez, Sudarsky, Urrutia &amp; Vucetich, <em>PRL</em> 93, 191301 (2004)).
              <strong> Verdict: severe naturalness/fine-tuning gap (CPSU 2004).</strong>{' '}
              Computation (2026-06-26 explorer): tree-level c<sub>&#x03BC;&#x03BD;</sub>=0 by single-substrate universality (no species-dependent k² coefficient at tree level). One-loop correction is UV-dominated and Planck-cutoff-independent: c<sub>&#x03BC;&#x03BD;</sub>&nbsp;~&nbsp;&#x03B1;/&#x03C0;&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>. Existing bounds: ≲10<sup>&#x2212;18</sup> (cavity MM), ≲10<sup>&#x2212;29</sup>–10<sup>&#x2212;30</sup> (nucleon comagnetometer). Fine-tuning gap: <strong>15–27 orders of magnitude</strong>. Two standard perturbative custodial escapes exist in the literature but are unexhibited in this framework: (1) <strong>SUSY</strong> (Groot Nibbelink &amp; Pospelov, <em>PRL</em> 94, 081601, 2005): forbids dim-3/4 Lorentz-violating (LV) operators entirely (LV here is Lorentz violation, not the external reviewer called LV on Research Philosophy); (2) <strong>Anisotropic scale-hierarchy</strong> (Pospelov &amp; Shang, <em>PRD</em> 85, 105001, 2012): demonstrated for Hořava–Lifshitz gravity (the canonical absolute-time class) — separates the LV-generating scale from the electroweak scale via Λ_HL ≪ M_pl, suppressing SM-sector LV perturbatively without restoring boost invariance. The framework adopts neither: single-substrate universality is itself the obstacle to a Λ_HL ≪ M_pl scale separation. <strong>Computed on a lattice (explorer 2026-11-21):</strong> a one-loop Yukawa calculation with two species given equal speeds at tree level gives a speed difference of zero (to 10<sup>&minus;13</sup>) when time and space share one lattice spacing, and a finite one that does not vanish as the spacing goes to zero when they differ (&minus;0.27 and +2.46 in units of y&sup2;/16&pi;&sup2; for time steps twice and half the spatial spacing). That symmetric point exists only for a Euclidean (path-integral) lattice, not for a real-time tick. Whether the Collins et al. argument can be evaded at all has a published exchange that this section did not cite until 2026-12-01: Gambini, Rastgoo &amp; Pullin (arXiv:1106.1417) argue that non-perturbative treatments may produce Lorentz violations of a kind that need not show up at low energy, and Polchinski&apos;s comment (arXiv:1106.6346) replies that their models do not capture the relevant physics and that almost all Lorentz-violating theories are ruled out by low-energy tests, &ldquo;the only known exceptions&rdquo; being based on supersymmetry. Both full texts were read on 2026-12-01 (explorer). Their model is the same construction: a Euclidean lattice with spacing a in space and b&middot;a in time, where &ldquo;if one takes the same spacing in space and in time, the integral vanishes by symmetry reasons&rdquo;. Polchinski&apos;s objection is that a Lorentzian lattice with equal steps &ldquo;has no such enhanced symmetry&rdquo;, and his footnote credits Collins et al. with raising it first. So the zero at equal spacings and the &ldquo;Euclidean only&rdquo; caveat above restate that exchange. What the in-house run adds is narrow: explicit values at fixed unequal ratios. Gambini et al. let the ratio tend to 1, so their effect vanishes in the continuum limit, and Polchinski asserts the large effect at unequal steps without computing it. Their reply belongs here too: any regulator that &ldquo;preserves the invariance at the dominant order in the ultraviolet regime will behave like the calculation we carried out&rdquo;; Polchinski&apos;s answer is that this puts the smallness in by hand. The in-house result sits on Polchinski&apos;s side. The same effect appears at strong coupling in real lattice QCD: Edwards, Jo&oacute; &amp; Lin (PRD 78, 054501, 2008) need bare anisotropies 4.3 for the gauge field and 3.4 for the quarks to make both come out at 3.5, about 25% apart. A substrate would need the same per-species tuning, to 10<sup>&minus;18</sup> or better.{' '}
              Status: <em>open custodial-mechanism gap, not a closed refutation.</em> <strong>Why not &ldquo;refuted&rdquo;, argued:</strong> in the LV literature an effective theory that predicts c<sub>&#x03BC;&#x03BD;</sub> ~ &#x03B1;/&#x03C0; with no protecting mechanism counts as excluded, and on that reading the <em>minimal</em> completion (single substrate, absolute time, Standard-Model couplings) is excluded at its natural value; the research ledger records it that way. The framework as a whole is not counted refuted only because it specifies no interacting completion, so there is no EFT whose coefficient can be computed beyond that minimal one. That is a debt, not a defence: until a custodial mechanism is exhibited, &ldquo;not refuted&rdquo; here means &ldquo;not yet specified enough to refute&rdquo;.
            </li>
            <li>
              <strong>Velocity-anisotropic phase-transition threshold (Phase-16, 2026-06-24).</strong>{' '}
              If identity thresholds are fixed in the substrate/CMB frame, Earth&apos;s motion (v ≈ 370 km/s,
              β ≈ 1.2×10<sup>&#x2212;3</sup>) produces a fractional-frequency anisotropy: dipole ∼β ≈ 1.2×10<sup>&#x2212;3</sup>,
              quadrupole ∼β² ≈ 1.5×10<sup>&#x2212;6</sup>. Cavity-MM and clock-comparison experiments bound
              this at 10<sup>&#x2212;18</sup>–10<sup>&#x2212;22</sup>. The prediction is <strong>12–19 orders of
              magnitude above existing limits</strong>. Escape: co-moving thresholds — survivable but non-novel
              (recovers standard SR with zero new content).
            </li>
          </ul>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', fontStyle: 'italic', marginBottom: '0.25rem' }}>
            These are two distinct LIV operators: Face 1 (dim≥5 dispersion, time-of-flight) and Face 2 (dim-4 SME c<sub>&#x03BC;&#x03BD;</sub>, preferred-frame). Reading the badges together &mdash; &ldquo;structurally unreachable&rdquo; and &ldquo;naturalness gap&rdquo; &mdash; is not a contradiction. The protected channel cannot discriminate (non-unique, ~10<sup>7</sup> below reach); the preferred-frame channel carries a severe fine-tuning requirement. The framework&apos;s absolute-time commitment is the source of both.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            <strong>Net:</strong> the time-of-flight face is symmetry-protected and unreachable (three locks stand). The threshold-kinematics face of the same quadratic term is <em>at</em> reach (explorer 2026-11-22; see <Link style={{ color: 'var(--color-accent-blue)' }} href="/for-researchers/what-differs#grid-anisotropy">the register</Link>).
            The preferred-frame / dim-4 face carries a <strong>severe naturalness gap</strong> (c<sub>&#x03BC;&#x03BD;</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>, 15–27 OOM above existing bounds; CPSU 2004) — and it is the framework&apos;s defining commitment (absolute time) that generates it. This is the framework&apos;s only non-MOND, non-Zurek channel. Standard perturbative escapes (SUSY, anisotropic scale-hierarchy) exist in the literature but are unexhibited in the framework; without one, the naturalness gap is unresolved.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
            Research lineage: PREDICTIONS.md B7 / Phase-12 / Phase-13 / Phase-16 in the{' '}
            <a href="https://github.com/dp-web4/Synchronism" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--color-accent-blue)' }}>
              Synchronism research archive
            </a>.{' '}
            Dim-4 c<sub>μν</sub> coefficient computed (2026-06-26): radiative value ~α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&#x2212;3</sup>, 15–27 OOM above existing bounds (CPSU 2004 naturalness problem, not a data-driven refutation). For the framework to survive this channel, an unexhibited custodial mechanism must be specified — known candidates are SUSY (Groot Nibbelink &amp; Pospelov 2005) and anisotropic scale-hierarchy (Pospelov &amp; Shang 2012, demonstrated for Hořava–Lifshitz). This is the framework&apos;s most severe naturalness constraint (framing corrected per 2026-06-30 explorer audit; see revision notes).
          </p>

        </div>
        <p style={{ marginTop: '1.5rem' }}><Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>&larr; All results for researchers</Link></p>
      </section>

      <RelatedConcepts currentPath="/for-researchers/lorentz-violation" />
    </>
  );
}
