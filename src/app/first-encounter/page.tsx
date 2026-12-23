'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';

// The step strings render with white-space: pre-line so blank lines and column-0 newlines break as written. A newline
// followed by indentation is only a source-line continuation inside the template literal; prose() joins it, so the text
// wraps normally (phone visitor 2026-12-11: mid-sentence breaks such as "uncorrelated / classical particles").
const prose = (t: string) => t.replace(/\n[ \t]+/g, ' ');

const steps = [
  {
    // 2026-12-20: ice opens the walk (casual readers, several days running: the front page's question vanished behind the formula).
    title: 'Start with Ice',
    content: `Water freezing is the front page's first example. Here is the idea, step by step.

Below 0 °C, each molecule slightly prefers joining ice to leaving it. Neighbours line up. If an ordered patch grows big enough, it survives as a crystal: something new has emerged. The crystal then guides where the next molecules settle, so the whole acts back on its parts.

Every step is real, and physics already explains each one. So for ice, the idea is a way of describing what happens. It predicts nothing new.

Synchronism went further and tried to write the idea as one equation. The next two sections build it.`,
    highlight: 'Parts make a whole; the whole guides its parts',
  },
  {
    title: 'Add Density',
    content: `A single electron floating in a vacuum: almost nothing around it to interact with. The core of a neutron star: matter packed 10¹⁴× denser than lead, everything interacting with everything. That difference is density (ρ): how much stuff is packed into a given space.

But which stuff counts? Only the neighbours close enough to matter. A single atom doesn’t “feel” the Andromeda galaxy; it responds to what is immediately around it.

Synchronism calls that bubble of neighbours the MRH. Density, measured inside that bubble, is the equation’s one input.`,
    highlight: '\u03C1 (density)',
  },
  {
    title: 'The Coherence Function',
    content: `Put that density into the equation and out comes a number between 0 and 1: a crowding score. Near 0 means sparse, near 1 means packed.

It was meant to measure parts acting together, but it only sees crowding, not marching.

So it gets ice backwards. Ice is less crowded than water, which is why it floats, and the equation scores it as less coherent than water. What makes ice is how the molecules are arranged, not how tightly they are packed.

What would see marching? Watch whether far-apart parts move together. Then push one and see if the others follow.`,
    equation: `C(ρ) = tanh(γ · ln(ρ/ρ_crit + 1))

ρ_crit is the reference density where the switch is partway on. γ (gamma) is a dial for how gradual the switch is; there is an optional note on it at the bottom of this page.

What tanh does: it is an S-shaped curve, like a dimmer switch. A small number in gives nearly 0; a large number gives nearly 1, with no abrupt jump.

What ln does: it squashes huge ranges, so 10×, 100× and 1000× the reference density become evenly spaced steps. That lets one switch cover densities that differ by many factors of ten.`,
    highlight: 'It sees crowding, so it gets ice backwards',
  },
  {
    title: 'Scale Up: Galaxies',
    content: `Galaxies have a puzzle. Stars far from the centre orbit too fast: the matter we can see does not pull hard enough to hold them. Most astronomers add unseen dark matter. MOND, an idea from 1983, makes gravity slightly stronger where it is very weak.

Synchronism tried a third answer: where matter is thin, gravity gets a boost, and the equation says how big. You can see how that did on real galaxies in the Galaxy Curve Plotter, the next step on this path.`,
    numbers: `Stars are treated as individual, uncorrelated particles (N_corr = 1, so γ = 2). The archive writes the switch-over density as ρ_crit = 0.028 × V_flat^0.5 (V_flat is the steady top speed of stars far from a galaxy's centre; 0.028 is a calibrated constant: it comes out of a rough estimate whose length scale was fitted, so it is not derived from first principles).`,
    // Visitor 2026-09-27: the dimensional-analysis detail was pitched above the rest of the page;
    // it now sits behind a "For the curious" fold rendered below the section text.
    curious: `Verdict first: probably a coincidence, and not evidence for this framework. Why: c and H₀ (the Hubble
    constant) can only be combined into an acceleration one way, cH₀, so any formula of the form cH₀ × (a number) will
    land near MOND's a₀ for some number. Here the number is 1/(2π), which nothing derives; with it the match is off by
    ~13%. Is 13% close? For a number built this way, not impressively: some simple multiple of cH₀ will always land
    about this near, so the closeness by itself carries little weight. Milgrom noticed that a₀ is close to cH₀ in 1983, so the closeness was known before this framework. See Honest Assessment.`,
    highlight: 'Outer stars orbit too fast',
  },
  {
    title: 'Where It Fails',
    content: `Melting points of solids, predicted from the coherence formula: off by 53% on average. Superconductor Tc (the temperature below which a material superconducts):
    6.5× wrong (607 K predicted for YBCO, a copper-oxide high-temperature superconductor; 93 K actual).
In galaxies, where it was tested hardest, the density version loses too. You can see that yourself in the next step.

The question is still open: is there a rule that says what ice, cells and cities must all do, one that could turn out to be false?`,
    highlight: 'Honest about limits',
  },
];

// Taken off the stepper 2026-12-20: a beginner never uses γ again on the path, and the section was a list of three failures.
const gammaTrip = {
    title: 'The γ dial, and what happened to it',
    content: `γ sets how early and how gradually C turns on. Small γ: the change from 0 to 1 is spread over many powers of ten in density. Large γ: it turns on earlier, but never as a sudden switch.`,
    more: `γ in three lines:
(1) The proposed formula, γ = 2/√N_corr (N_corr: how many particles move together as a unit): failed. Where it made a checkable prediction, the sign came out backwards (below).
(2) γ = 2, the framework's own choice for galaxies: slightly worse than MOND on real rotation curves (a close call), and ruled out by Solar System tracking: the small extra pull it predicts across the Solar System would have shown up in radio tracking of the Cassini spacecraft at Saturn, and it did not.
(3) γ fitted freely ≈ 0.5: exactly MOND's own formula, so nothing new survives.

"Predicted" means the number was fixed before looking at the data; "fitted" means a knob was turned until the curve matched. A fitted match is not evidence, and here the tuned knob lands on an older, already-known theory.

The backwards sign, in plain words: the formula said galaxies with fewer stars moving together should sit further above the standard galaxy rotation relation, and the real galaxies did the reverse. N_corr also had to be defined differently in every field to make it work.

Two details: the turn never gets narrower than about a factor of 15 in density, at any γ, and the close call for γ = 2 is what you get when whole galaxies, not individual data points, are counted.

When γ was fitted material by material in chemistry, most values landed near 1. They were fitted, not predicted, and nothing in the curve singles out γ ≈ 1.`,
    numbers: `Predicted correlation +0.55, measured −0.55: the same size, opposite sign. The 0.55 is the correlation between the formula's γ and how far each galaxy sits from the standard galaxy rotation relation.`,
  };

// Taken off the beginner stepper 2026-12-19 (visitor log: a second big idea, the grid and MRH, in the middle of a story
// about one equation). It stays on the page as a side trip after the sections.
const sideTrip = {
    title: 'Scale Down: Quantum Measurement',
    content: `Underneath, Synchronism pictures the universe as one grid of cells that all update together, tick by tick, on one clock. A particle, or an observer, is a pattern that keeps repeating on that grid.
What if "wave function collapse" isn't a special event? What if it's just a system
    crossing the MRH — the Markov Relevancy Horizon — where correlations decay below the noise floor?
    No observer needed. No consciousness required. Just a boundary crossing.
    (A whisper in a loud room is still there, but nobody can pick it out.)
Status, in one line: an interpretation; it predicts the same as standard quantum mechanics.`,
    more: `Why "the same as standard quantum mechanics": read as "looking doesn't disturb anything", the idea is contradicted by experiment (the quantum Zeno effect: watching a system very frequently can freeze it in place, Itano et al. 1990). Read as "measuring resets the system", it gives exactly standard quantum mechanics. Read as a literal one-mode-at-a-time scan, it cannot produce the interference fringes single photons show. So the version that survives is standard quantum mechanics described differently.

Is this the same "coherence" as quantum coherence? No. This section borrows the word. The C in the S-curve is a number computed from density alone. It has no temperature in it, so it cannot see a superconductor switch on. The BEC (Bose–Einstein condensate) and superconductor presets in the tools are there because they are famous collective systems, not because C measures their quantum state.`,
    highlight: 'Measurement = MRH crossing (an interpretation; same predictions as standard QM)',
  };

export default function FirstEncounter() {
  const [step, setStep] = useState(0);
  // Scroll only after a user-triggered change, never on first load. Without this the reader stays
  // where the Continue button was, i.e. at the bottom of the newly shown section (phone visitor
  // 2026-12-10: Section B's top was 971 px above the screen), and a second tap skips a section.
  const scrollPending = useRef(false);
  const goTo = (n: number) => {
    scrollPending.current = true;
    setStep(n);
  };
  useEffect(() => {
    if (!scrollPending.current) return;
    scrollPending.current = false;
    const el = document.getElementById(`part-${String.fromCharCode(97 + step)}`);
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' });
  }, [step]);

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
          Synchronism tried to capture this in <em>one equation</em>. The equation measures only crowding; Section C shows why that matters.
        </p>
      </div>

      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginBottom: '2rem' }}>
        5 short sections, about 6 minutes in all.
      </p>

      {/* All parts are in the server HTML (crawlers and no-JS readers get all of them); the stepper only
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
            onClick={() => goTo(i)}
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
        style={{ marginBottom: '2rem', minHeight: '200px', scrollMarginTop: '5rem', display: i === step ? undefined : 'none' }}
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
          {prose(part.content)}
        </p>
        {'equation' in part && part.equation && (
          <details style={{ marginTop: '0.75rem' }}>
            <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>Show the equation (optional)</summary>
            <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {prose(part.equation)}
            </span>
          </details>
        )}
        {'numbers' in part && part.numbers && (
          <details style={{ marginTop: '0.75rem' }}>
            <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>For physicists: the numbers</summary>
            <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {prose(part.numbers)}
            </span>
          </details>
        )}
        {'curious' in part && part.curious && (
          <details style={{ marginTop: '0.75rem' }}>
            <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>For the curious: where a₀ &asymp; cH₀/(2&pi;) comes from</summary>
            <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
              {prose(part.curious)}
            </span>
          </details>
        )}
        {i === 2 && (
          <>
            <div style={{ marginTop: '1rem', padding: '0.6rem 1rem', background: 'rgba(56,189,248,0.07)', borderRadius: '0.375rem', fontSize: '0.85rem' }}>
              <strong>Try it: </strong>
              <Link href="/coherence-explorer" style={{ color: 'var(--color-accent-blue)' }}>Coherence Explorer</Link>
              {' '}— drag two sliders and watch C(ρ) change in real time (optional; the path&apos;s tool is the Galaxy Plotter, after Section E).
            </div>
            <details style={{ marginTop: '0.75rem' }}>
              <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>Expert note (physicist terminology)</summary>
              <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.8em', color: 'rgba(239,68,68,0.8)' }}>
                BEC/superconductors land at <em>low</em> γ (≈6×10⁻⁴ for an ordinary &ldquo;BCS&rdquo; superconductor, the textbook kind) because large N<sub>corr</sub> sits in the denominator: γ = 2/√N<sub>corr</sub>. A very small γ means a nearly flat S-curve — so C stays close to 0 at any physically accessible density, despite these systems being quantum-coherent. This is a documented inversion in the framework (see γ Calculator caveats): the formula assigns the flattest curves to the most-correlated systems, opposite to what real phase transitions do.
              </span>
            </details>
          </>
        )}
      </section>
      ))}

      {/* Navigation */}
      <div className="fe-stepper-nav" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
        {step > 0 ? (
          <button
            className="btn-secondary"
            onClick={() => goTo(step - 1)}
          >
            &larr; Previous: Section {String.fromCharCode(64 + step)}
          </button>
        ) : (
          <div />
        )}
        {step < steps.length - 1 ? (
          <button
            className="btn-primary"
            onClick={() => goTo(step + 1)}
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
      {step === steps.length - 1 && (
      <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
        <Link href="/two-reframes" style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
          Prefer analogies? Two Reframes (a side trip) &rarr;
        </Link>
      </div>
      )}

      <details id="gamma-dial" className="card" style={{ marginBottom: '1rem', scrollMarginTop: '5rem' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>
          Side trip, not part of the path: {gammaTrip.title}
        </summary>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-line', marginTop: '0.5rem' }}>{prose(gammaTrip.content)}</p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.7, whiteSpace: 'pre-line' }}>{prose(gammaTrip.more)}</p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>For physicists: {prose(gammaTrip.numbers)}</p>
        <p style={{ fontSize: '0.85rem' }}>
          Try it: <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>γ Calculator</Link>
        </p>
      </details>

      <details id="side-trip-quantum" className="card" style={{ marginBottom: '2rem', scrollMarginTop: '5rem' }}>
        <summary style={{ cursor: 'pointer', color: 'var(--color-accent-blue)' }}>
          Side trip, not part of the path: {sideTrip.title}
        </summary>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
          A separate idea from the equation above: the picture of the universe the framework starts from, and what it says about measurement.
        </p>
        <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, whiteSpace: 'pre-line' }}>{prose(sideTrip.content)}</p>
        <details style={{ marginTop: '0.75rem' }}>
          <summary style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', cursor: 'pointer' }}>More detail (optional)</summary>
          <span style={{ display: 'block', marginTop: '0.35rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-line' }}>
            {prose(sideTrip.more)}
          </span>
        </details>
      </details>

      <RelatedConcepts currentPath="/first-encounter" />
    </>
  );
}
