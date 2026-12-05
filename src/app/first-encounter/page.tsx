'use client';

import { useState } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';

const steps = [
  {
    title: 'Start with Density',
    content: `A single electron floating in a vacuum — almost nothing around it to interact with. Now: the core of a neutron star, where matter is packed 10¹⁴× denser than lead and everything is interacting with everything. That difference is density (ρ): how much stuff is packed into a given space. Every number on this site that feeds the equation is a density. (The framework's philosophy uses a broader word, "presence", for the same symbol; that broader reading has never been turned into a measurement, so this page sticks to density.) But which stuff counts? Only the neighbors close enough to actually influence the system — everything beyond some horizon might as well not exist. Synchronism calls that horizon the MRH (Markov Relevancy Horizon — the name borrows from a "Markov blanket", a statistician's term for the set of neighbours that, once you know them, make everything further away irrelevant): the bubble of nearest neighbors that matter. Everything outside the bubble can be ignored. (The formal version, if you want it: the minimal set of degrees of freedom whose transitions materially influence coherence — same idea, stated precisely.) A single atom doesn’t “feel” the Andromeda galaxy — it only responds to what’s immediately around it; Andromeda is outside its MRH. See the Glossary for the full definition. Synchronism starts here: density, measured within that bubble, is the universal input.`,
    highlight: '\u03C1 (density)',
  },
  {
    title: 'The Coherence Function',
    content: `Feed that density into: C(ρ) = tanh(γ · ln(ρ/ρ_crit + 1)).
    The symbol γ (gamma) is a dial for how wide the switch is; the next section is about it, and you can read this one without it. ρ_crit is the reference density where the switch is partway on.
    What tanh does, in plain words: it is an S-shaped curve, like a dimmer switch — flat at first, then rising,
    then levelling off near 1. Feed it a small number and it outputs nearly 0; feed it a large number and it outputs nearly 1, with no abrupt jump.
    What ln does, in plain words: it squashes huge ranges, so 10×, 100× and 1000× the reference density become evenly spaced steps (about 2.4, 4.6 and 6.9: ln of 11, 101 and 1001, because of the +1). That lets one dimmer switch cover densities that differ by many factors of ten.
    Out comes a number between 0 and 1. Zero means sparse and independent — few neighbors, each element acting on its own.
    One means dense and collective — everything interacting, behavior dominated by the crowd.
    Why a superconductor, everything marching in step, does not score high: C here depends only on how densely matter is packed, and a metal is no denser once it becomes superconducting. The quantum order that makes it special is something this formula cannot see. That mismatch with the marching-band picture is part of what went wrong.`,
    highlight: 'C = 0 (sparse) → C = 1 (collective)',
  },
  {
    title: 'The γ Parameter — the original idea, and what happened to it',
    content: `C is the dial. γ is a setting on it: how wide the dial's turn is. Small γ: the change from 0 to 1 is slow, spread over many powers of ten in density. Large γ: it comes sooner and narrower, but never as a sudden switch (it never gets narrower than about a factor of 15 in density). It was meant to make the turn sharp, and no γ does. The original idea was γ = 2/√N_corr, where N_corr is how many
    particles move together as a unit: one electron alone gives γ = 2, a crystal of 10²⁴ atoms gives γ ≈ 10⁻¹².
    That formula did not survive testing. Where it made a checkable prediction, the sign came out backwards.
    In plain words: the formula said galaxies with fewer stars moving
    together should sit further above the standard galaxy rotation relation, and the real galaxies did the reverse. N_corr also had to be defined differently in every field to make
    it work. When γ is simply fitted to galaxy data it comes out near 0.5 — the value at which the equation turns
    into MOND's (MOND: a 40-year-old rival idea that says gravity itself gets stronger than Newton predicts in very weak
    fields, instead of adding dark matter, a proposed invisible substance that has never been directly detected and is inferred only from its gravitational pull; section E says more). So read γ = 2/√N_corr as the starting hypothesis, not as how things work.
    γ in three lines, since the page meets it three times: (1) proposed γ = 2/√N_corr: failed. (2) Galaxies, with stars
    as uncorrelated units, γ = 2 (the framework's own original choice): loses to MOND on real rotation curves (only just, once whole galaxies rather than
    individual data points are counted). (3) γ fitted freely ≈ 0.5: this is exactly MOND's own formula, so it matches MOND
    by construction. That is neither a win nor a loss; it means nothing new survives.
    In everyday terms: "predicted" means the number was fixed before looking at the data; "fitted" means a knob was
    turned until the curve matched. A fitted match is not evidence, and here the tuned knob simply lands on an older,
    already-known theory (MOND). Matching MOND tells you the idea can reproduce MOND, not that it adds anything. MOND wrote this
    shape down in 1983, so matching it after tuning adds nothing new.`,
    numbers: `Predicted correlation +0.55, measured −0.55: the same size, opposite sign. The 0.55 is the correlation between the formula's γ and how far each galaxy sits from the standard galaxy rotation relation.`,
    highlight: 'In short: the formula for γ failed. The γ the framework chose loses to MOND, an older rival theory. When we tuned γ until it matched galaxies, the equation turned into MOND, so it added nothing new there.',
  },
  {
    title: 'Where γ ≈ 1',
    content: `Roughly the quantum-classical boundary: a crossover zone where the dial turns
    gradually, not a phase transition (tanh is smooth, so nothing snaps here). When γ was fitted
    material by material in ~1,700 chemistry sessions (a session counter, not a count of distinct phenomena), most fitted values landed near this band.
    Those γ values were fitted, not predicted — the formula above failed — so the clustering is an
    observation about where fits landed, with a template-bias caveat and no mechanism. Neither this
    placement nor the old consciousness-threshold placement follows from the equation.`,
    highlight: 'γ ≈ 1: a crossover band where fitted values cluster (Reparametrization)',
  },
  {
    title: 'Scale Up: Galaxies',
    content: `Apply the same equation to galaxies. Stars in a galaxy are individual uncorrelated
    classical particles (N_corr = 1, γ = 2: the framework's original guess, which loses to MOND, not the fitted γ ≈ 0.5; see the γ status above). The switch-over density is tied to how fast the galaxy spins, with a fitted constant. This is the default on the Galaxy Curve Plotter, the next step. MOND — Modified Newtonian Dynamics, the long-standing rival proposal that gravity itself changes below a threshold acceleration, rather than invoking dark matter — has an acceleration constant a₀. Its value happens to match a combination
    of the speed of light and the universe's expansion rate. That may be luck; nobody has derived it.`,
    numbers: `The archive writes the switch-over density as ρ_crit = 0.028 × V_flat^0.5 (V_flat is the steady top speed of stars far from a galaxy's centre; 0.028 is a calibrated constant: it comes out of a rough estimate whose length scale was fitted, so it is not derived from first principles).`,
    // Visitor 2026-09-27: the dimensional-analysis detail was pitched above the rest of the page;
    // it now sits behind a "For the curious" fold rendered below the section text.
    curious: `Verdict first: probably a coincidence, and not evidence for this framework. Why: c and H₀ (the Hubble
    constant) can only be combined into an acceleration one way, cH₀, so any formula of the form cH₀ × (a number) will
    land near MOND's a₀ for some number. Here the number is 1/(2π), which nothing derives; with it the match is off by
    ~13%. Is 13% close? For a number built this way, not impressively: some simple multiple of cH₀ will always land
    about this near, so the closeness by itself carries little weight. Milgrom noticed that a₀ is close to cH₀ in 1983, so the closeness was known before this framework. See Honest Assessment.`,
    highlight: 'a₀ ≈ cH₀/2π: a coincidence?',
  },
  {
    title: 'Scale Down: Quantum Measurement',
    content: `What if "wave function collapse" isn't a special event? What if it's just a system
    crossing the MRH — the Markov Relevancy Horizon — where correlations decay below the noise floor?
    No observer needed. No consciousness required. Just a boundary crossing.
    ("Noise floor", in everyday terms: a whisper in a loud room is still there, but nobody can pick it out
    from the background. The proposal is that a quantum correlation fades the same way — it is not destroyed,
    it just drops below what the surroundings can tell apart from noise.)
    (See "Two Reframes" for the old tube-TV (CRT) analogy that makes this intuitive.)
    Status, in one line: an interpretation, not a failed or a winning prediction. Read as "looking doesn't disturb
    anything", it is contradicted by experiment (the quantum Zeno effect: watching a system very frequently can freeze it in
    place, a real measured effect, Itano et al. 1990); read as "measuring resets the system", it
    gives exactly standard quantum mechanics. Read as a literal one-mode-at-a-time scan, it cannot produce the interference
    fringes single photons show, so the version that survives is standard quantum mechanics described differently.
    Is this the same "coherence" as quantum coherence? No. This section borrows the word. The C in the S-curve
    above is a number computed from density alone, and it is not the quantum coherence (fixed phase relations in a
    wavefunction) you may have heard of. The BEC (Bose–Einstein condensate, atoms cooled until they share one quantum state) and superconductor presets in the tools are there because they are
    famous collective systems, not because C measures their quantum state; C has no temperature in it, so it cannot see a
    superconductor switch on.`,
    highlight: 'Measurement = MRH crossing (an interpretation; same predictions as standard QM)',
  },
  {
    title: 'Where It Fails',
    content: `Melting points: 53% error. Critical exponents (the numbers that describe how sharply a property changes
    near a phase transition): listed as 2× off, though the function as written has none, so that entry records a failed
    framing rather than a measured number. Superconductor Tc (the temperature below which a material superconducts):
    6.5× wrong (607 K predicted for YBCO, a copper-oxide high-temperature superconductor; 93 K actual).
    The takeaway: even where an S-curve like C(ρ) can be fitted to data, it does not replace domain-specific physics
    (crystal structure and the details of how atoms are arranged and interact: spin-orbit coupling, many-body effects), and in galaxies, where it was tested hardest, the
    density version loses (see the Galaxy Curve Plotter, next).`,
    highlight: 'Honest about limits',
  },
];

export default function FirstEncounter() {
  const [step, setStep] = useState(0);

  return (
    <>
      <Breadcrumbs currentPath="/first-encounter" />
      <PathNav currentPath="/first-encounter" />

      <h1>First Encounter</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '0.5rem' }}>
        Beginner Path &nbsp;(&larr;{' '}
        <Link href="/why-synchronism" style={{ color: 'var(--color-accent-blue)' }}>Prev: Why Synchronism?</Link>)
      </p>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
        A guided walk through the core ideas. No prerequisites for the plain sections; the formulas in them are optional. Stuck on a word?{' '}
        <Link href="/glossary#start-with-ten" style={{ color: 'var(--color-accent-blue)' }}>Ten words to learn first</Link>.
      </p>

      {/* Coherence definition — always visible */}
      <div className="card" style={{
        background: 'rgba(56, 189, 248, 0.05)',
        border: '1px solid rgba(56, 189, 248, 0.2)',
        marginBottom: '1.25rem',
        padding: '1rem 1.25rem',
      }}>
        <p style={{ margin: 0, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--color-accent-blue)' }}>Coherence</strong> is how collectively a group of things behaves.
          A marching band moving in lockstep: high coherence. A crowd wandering in a plaza: low coherence.
          Dense matter in a crystal lattice — every atom locked in step: high coherence.
          Sparse gas drifting between stars: low coherence.
          Synchronism asks whether <em>one equation</em> can quantify this transition across all of physics.
        </p>
      </div>

      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '0.75rem' }}>
        7 short sections on this one page, lettered A&ndash;G &mdash; about 10 minutes in all. (The step counter
        above is this page&apos;s place in the Beginner path; the letters are only for the sections inside this page.
        The sections appear one at a time: use the <strong>Continue</strong> button below each section, or the progress bar, to move between them.)
      </p>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginBottom: '2rem' }}>
        <strong>New here?</strong> This ~10-minute intro is the fastest path to understanding the framework.
        Want a more structured journey? <a href="/learning-paths" style={{ color: 'var(--color-accent-blue)' }}>Learning Paths</a> offers
        Beginner / Intermediate / Advanced routes with 5–9 steps each.
      </p>

      {/* All parts are in the server HTML (crawlers and no-JS readers get A–G); the stepper only
          toggles which one is displayed. Without JS, the noscript rule shows every part and hides the
          stepper controls, which would do nothing. */}
      <noscript>
        <style>{'.fe-part{display:block !important}.fe-stepper-nav{display:none !important}'}</style>
      </noscript>

      {/* Progress */}
      <div className="fe-stepper-nav" style={{
        display: 'flex',
        gap: '0.25rem',
        marginBottom: '2rem',
      }}>
        {steps.map((part, i) => (
          <button
            key={i}
            aria-label={`Section ${String.fromCharCode(65 + i)}: ${part.title}`}
            title={`Section ${String.fromCharCode(65 + i)}: ${part.title}`}
            onClick={() => setStep(i)}
            style={{
              flex: 1,
              height: '4px',
              borderRadius: '2px',
              border: 'none',
              cursor: 'pointer',
              background: i <= step ? 'var(--color-accent-violet)' : 'var(--color-dark-border)',
              transition: 'background 0.2s ease',
            }}
          />
        ))}
      </div>

      {/* Parts */}
      {steps.map((part, i) => (
      <section
        key={part.title}
        id={`part-${String.fromCharCode(97 + i)}`}
        aria-label={`Section ${String.fromCharCode(65 + i)}: ${part.title}`}
        className="card card-highlight fe-part"
        style={{ marginBottom: '2rem', minHeight: '200px', display: i === step ? undefined : 'none' }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '1rem',
        }}>
          <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            Section {String.fromCharCode(65 + i)}
          </span>
          <span style={{
            padding: '0.25rem 0.75rem',
            background: 'rgba(139, 92, 246, 0.15)',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            color: 'var(--color-accent-violet)',
            fontFamily: "'Times New Roman', serif",
            fontStyle: 'italic',
          }}>
            {part.highlight}
          </span>
        </div>

        <h2>{part.title}</h2>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>
          {part.content}
        </p>
        {'numbers' in part && part.numbers && (
          <details style={{ marginTop: '0.75rem' }}>
            <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>For physicists: the numbers</summary>
            <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {part.numbers}
            </span>
          </details>
        )}
        {'curious' in part && part.curious && (
          <details style={{ marginTop: '0.75rem' }}>
            <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>For the curious: where a₀ &asymp; cH₀/(2&pi;) comes from</summary>
            <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {part.curious}
            </span>
          </details>
        )}
        {i === 1 && (
          <>
            <div style={{ marginTop: '1rem', padding: '0.6rem 1rem', background: 'rgba(56,189,248,0.07)', borderRadius: '0.375rem', fontSize: '0.85rem' }}>
              <strong>Try it: </strong>
              <Link href="/coherence-explorer" style={{ color: 'var(--color-accent-blue)' }}>Coherence Explorer</Link>
              {' '}— drag two sliders and watch C(ρ) change in real time. Best hands-on intro on the site.
            </div>
            <details style={{ marginTop: '0.75rem' }}>
              <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>Expert note (physicist terminology)</summary>
              <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.8em', color: 'rgba(239,68,68,0.8)' }}>
                BEC/superconductors land at <em>low</em> γ (≈6×10⁻⁴ for an ordinary &ldquo;BCS&rdquo; superconductor, the textbook kind) because large N<sub>corr</sub> sits in the denominator: γ = 2/√N<sub>corr</sub>. A very small γ means a nearly flat S-curve — so C stays close to 0 at any physically accessible density, despite these systems being quantum-coherent. This is a documented inversion in the framework (see γ Calculator caveats): the formula assigns the flattest curves to the most-correlated systems, opposite to what real phase transitions do.
              </span>
            </details>
          </>
        )}
        {i === 2 && (
          <div style={{ marginTop: '1rem', padding: '0.6rem 1rem', background: 'rgba(56,189,248,0.07)', borderRadius: '0.375rem', fontSize: '0.85rem' }}>
            <strong>Try it: </strong>
            <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>γ Calculator</Link>
            {' '}— click any preset (Ideal Gas, Water, BEC) to see γ and its regime.
          </div>
        )}
      </section>
      ))}

      {/* Navigation */}
      <div className="fe-stepper-nav" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        {step > 0 ? (
          <button
            className="btn-secondary"
            onClick={() => setStep(s => s - 1)}
          >
            &larr; Previous: Section {String.fromCharCode(64 + step)}
          </button>
        ) : (
          <div />
        )}
        {step < steps.length - 1 ? (
          <button
            className="btn-primary"
            onClick={() => setStep(s => s + 1)}
          >
            Continue &darr; Section {String.fromCharCode(66 + step)}
          </button>
        ) : (
          <span style={{ display: 'inline-flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link href="/galaxy-plotter" className="btn-primary">
              Beginner path, step 3: see it fail on a real galaxy &rarr;
            </Link>
            <Link href="/core-idea" className="btn-secondary">
              Go deeper (Intermediate): The Core Idea &rarr;
            </Link>
          </span>
        )}
      </div>
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <Link href="/two-reframes" style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
          Prefer analogies? Try Two Reframes (side trip: analogies, with a heavy physics section in the middle marked as safe to skip) &rarr;
        </Link>
      </div>

      <RelatedConcepts currentPath="/first-encounter" />
    </>
  );
}
