'use client';

import { useState } from 'react';
import Link from 'next/link';
import { navigationTree } from '@/lib/navigation';
import { COUNT_MAP_SENTENCE, PENDING_DECISIONS } from '@/lib/ledger';
import { CHEM_COUNTER_GLOSS } from '@/lib/chemistryCounter';
import { DR4_STATUS } from '@/components/Dr4Glance';
import { learningPaths } from '@/lib/paths';

// Landing step labels are computed from the path list (2026-10-09: two visitor personas
// found hard-coded "Step 1 of 6" labels on a 5-step path, and a card still pointing at a
// page that left the path on 10-08).
const BEGINNER_STEPS = learningPaths.find(p => p.name === 'Beginner')!.steps;
const beginnerLabel = (href: string) =>
  `Beginner Path · Step ${BEGINNER_STEPS.findIndex(s => s.href === href) + 1} of ${BEGINNER_STEPS.length}`;

export default function Home() {
  const [tab, setTab] = useState<'intro' | 'explore'>('intro');

  return (
    <>
      {/* Founder's message (dp, 2026-11-26). Permanent, first on the page; wording is dp's.
          Do not edit, shorten, move or reframe it without dp. See CLAUDE.md "Site Culture". */}
      <section id="founders-message" className="card card-highlight"
        style={{ marginBottom: '2.5rem', borderLeft: '3px solid var(--color-accent-violet)', maxWidth: '70ch' }}>
        <p className="eyebrow">A note from the founder</p>
        <div style={{ color: 'var(--color-text-secondary)', fontSize: '1.02rem', lineHeight: 1.7 }}>
          <p style={{ margin: '0 0 0.9rem' }}>
            We usually treat physics and mathematics as what reality <em>is</em>. Synchronism starts from a humbler
            position. We propose that there is no physics and no math, only magic. The models of reality we build are
            incomplete. They may simply be spells we have learned to cast reliably enough to be useful, with careful
            recipes and scripted rituals for practicing them.
          </p>
          <p style={{ margin: '0 0 0.9rem' }}>
            We still don&apos;t know how gravity actually works. We use it every day, and we have sophisticated
            mathematics that describes what it does, with great precision. Not how it does it.
          </p>
          <p style={{ margin: '0 0 0.9rem', color: 'var(--color-text-primary)', fontSize: '1.1rem' }}>
            <strong>Synchronism is an exploration of the spells, in the hope of better understanding the magic.</strong>
          </p>
          <p style={{ margin: '0 0 0.9rem' }}>
            My hypothesis is that emergence is how everything comes to exist: atoms and galaxies, why water freezes and
            ice melts, why life organizes itself. Synchronism is an attempt to take that hypothesis seriously and see
            how far it goes.
          </p>
          <p style={{ margin: '0 0 0.9rem' }}>
            Everything else here is a lab notebook: what we have tried, what we have found, and what we want to try
            next. Many of our attempts have failed, and we publish the failures as carefully as the rest. An idea that
            didn&apos;t hold is not the end of the inquiry. It is a spell that didn&apos;t cast, and a clue about the
            magic.
          </p>
          <p style={{ margin: '0 0 0.9rem' }}>
            If this way of looking at things interests you, read on, and get in touch.
          </p>
          <p style={{ margin: 0 }}>&mdash; Dennis Palatov, founder</p>
        </div>
      </section>

      {/* Hero */}
      <section style={{ marginBottom: '3rem' }}>
        <p className="eyebrow">An Open Research Notebook — Not a Theory of Everything</p>
        <h1 className="hero-title">
          How does coherence enable emergence across scales?
        </h1>
        <p className="hero-subtitle">
          <strong>One attempted quantitative realization (audited below):</strong> every system, from an atom to a galaxy, gets one number between 0 (a crowd of strangers) and 1
          (a marching band) for how much its parts act together, and that number is computed from how dense the system is. One proposed dial, one
          proposed equation, every scale.{' '}
          <strong>We proposed this. We tested it. It did not hold as stated. What follows is what we learned.</strong>{' '}
          Read on to watch a big idea get tested in public and lose honestly: which parts turned out to be
          known physics renamed, which parts the data killed, and what that rules out for any theory of the same shape.{' '}
          <strong>This is an AI-run research notebook: the research, audits and computations are done by AI agents, with one
          human, the project lead (&ldquo;dp&rdquo; throughout this site), setting direction and overseeing. No journal and no
          outside physicist has reviewed it.</strong>{' '}<strong>&ldquo;Coherence&rdquo; here is a score for how collectively a system&apos;s parts act, computed from its density; it is not quantum coherence.</strong> (<a href="#not-quantum-coherence" style={{ color: 'var(--color-accent-blue)' }}>What it is instead</a>.){' '}
          The bet: a single dial &mdash; how coherently a system&apos;s parts act together, computed from its
          density &mdash; might explain what currently needs a separate patch at every scale (dark matter for
          galaxies, wavefunction collapse for quantum measurement). That is what the equation tried to do.
          Tested against real data, it has not won: the one galaxy test that could tell it apart from existing ideas collapsed it onto MOND
          (Modified Newtonian Dynamics &mdash; a 40-year-old idea that gravity itself gets stronger than Newton&apos;s law at
          extremely weak accelerations, used instead of dark matter; the framework&apos;s galaxy formula turned out to be MOND&apos;s), and on
          galaxy clusters it needs a second setting that it does not have. &ldquo;Tested&rdquo; here
          means checked against data that already existed (retrodiction); no prediction has yet been made first
          and then checked against new data. Every failure is
          documented honestly &mdash; the honest map of where it fails is the product.
        </p>
        <p style={{ marginTop: '0.75rem', color: 'var(--color-text-secondary)' }}>
          <strong>So is it alive or dead?</strong> As tested physics, dead so far: no prediction that differs from MOND or the standard cosmology has survived the tests run. As a public record of finding that out, alive. As a picture of reality, partly tested: a quantum-physics experiment (the Bell test, a check on purely local rules) already rules out the simplest version of the framework&apos;s picture of reality, a grid of cells that each update from their neighbours (<a href="#bell-and-clock" style={{ color: 'var(--color-accent-blue)' }}>details</a>).
          <strong>Why that is worth your time:</strong> you get to watch how a new theory is told apart from an old one in disguise, the question that sank this one (<Link href="/why-synchronism" style={{ color: 'var(--color-accent-blue)' }}>why matching an existing theory counts as losing</Link>). <a href="#sector-status" style={{ color: 'var(--color-accent-blue)' }}>Where each piece stands</a> &middot; <a href="#alive-or-dead" style={{ color: 'var(--color-accent-blue)' }}>The full answer</a>.
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          {/* One primary start (2026-10-13): the hero button went to /first-encounter while the nav's Start Here and the
              Beginner Path both start at step 1; two personas could not tell which was the real start. Labels come from paths.ts. */}
          <Link href={learningPaths[0].steps[0].href} className="btn-primary">
            Start here: {learningPaths[0].steps[0].title} ({learningPaths[0].steps[0].time})
          </Link>
          <Link href={learningPaths[0].steps[1].href}
            style={{ display: 'inline-flex', alignItems: 'center', padding: '0.5rem 1rem', borderRadius: '0.375rem',
              background: 'rgba(16,185,129,0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.35)',
              fontSize: '0.9rem', fontWeight: 500, textDecoration: 'none', transition: 'background 0.15s' }}>
            Or skip to step 2: {learningPaths[0].steps[1].title} &rarr;
          </Link>
          <Link href="/honest-assessment" className="btn-secondary">
            See What Failed
          </Link>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', marginTop: '0.75rem' }}>
          <strong>No physics background?</strong> Use the <Link href="/why-synchronism" style={{ color: 'var(--color-accent-green, #10b981)' }}>Beginner Path</Link> (5 steps, ~37 min &mdash; the equation appears, always explained in plain words, and you can skip every &ldquo;for physicists&rdquo; box. Step 5 is long, but you read only the box at its top; per-step times are on the <Link href="/learning-paths" style={{ color: 'var(--color-accent-green, #10b981)' }}>paths page</Link>) or jump to the <Link href="/galaxy-plotter" style={{ color: 'var(--color-accent-green, #10b981)' }}>Galaxy Curve Plotter</Link>.{' '}
          <strong>Physicist?</strong> Jump to <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</Link> or <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.{' '}
          <strong>Researcher?</strong> <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 tests</Link> or <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>; the still-open questions are about other people&apos;s theories:{' '}
          <Link href="/for-researchers#other-theories" style={{ color: 'var(--color-accent-blue)' }}>results about other theories</Link>.
        </p>
        <p style={{ color: '#10b981', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          <strong>New here?</strong> That is everything you need from this page. Press &ldquo;Start here&rdquo; now: the formulas, tables and
          scoreboard below are for checking the work, and the Beginner Path explains the parts you need as you go. If a word stops you,
          the glossary has <Link href="/glossary#start-with-ten" style={{ color: '#10b981' }}>ten words to learn first</Link>.
          {/* 2026-12-05 (casual persona): three separate "New here? Start here" prompts sat above the divider; this is now the only one
              (the hero's inline link and the green box under the coherence note were removed; the box's glossary link moved here). */}
          {/* 2026-11-20: a casual simulated-visitor persona hit three C formulas, φ and the scoreboard before the stop sign further down. */}
        </p>
      </section>

      {/* The proposed answer to the hero's question (2026-12-05). It sits after the hero, so the founder's note
          is followed directly by the hero, as CLAUDE.md "Site Culture" describes, and the page's h1 comes first. */}
      <section className="card" aria-label="The emergence hypothesis" style={{ marginBottom: '2rem', maxWidth: '75ch' }}>
        <p className="eyebrow">The hypothesis behind the question</p>
        <p>
          Synchronism investigates whether recurring organization can arise when local elements,
          responding to their environments, have unequal probabilities of taking available actions.
          Compatible local interactions can maintain coherence, giving rise to persistent
          higher-order organization. That organization can then reshape the local environment
          and the behavioral possibilities of its constituents: <strong>coherence enables emergence,
          and emergence feeds back into coherence.</strong>
        </p>
        <p>
          Here “preference” means a bias among available transitions, not necessarily conscious
          desire. This is a <strong>research hypothesis, not a demonstrated universal law.</strong>
          In particular, the density-only equation examined below is one attempted physical
          realization, and its failures remain part of the evidence—not a refutation of every
          possible account of cross-scale emergence.
        </p>
        <p>
          Earlier work: <a href="https://github.com/dp-web4/Synchronism/blob/main/simulations/ENVIRONMENT_AND_EMERGENCE.md">environment and emergence</a>{' · '}
          <a href="https://github.com/dp-web4/Synchronism/blob/main/whitepaper/sections/04-fundamental-concepts/10-coherence/coherence.md">coherence and feedback</a>{' · '}
          <a href="https://github.com/dp-web4/Synchronism/blob/main/explorations/2026-08-17-markov-governance-arc-synthesis.md">Markov/governance synthesis</a>.
        </p>
      </section>

      {/* Plain-language framing first */}
      <section style={{ marginBottom: '1.5rem', maxWidth: '65ch' }}>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.7 }}>
          A marching band moving in lockstep: high coherence.
          A crowd wandering in a plaza: low coherence.
          The attempted equation&rsquo;s central idea is that one number — <strong>C</strong>, from 0 to 1 — captures
          this &ldquo;how collectively does this system behave?&rdquo; question across all of physics.
          Sparse, independent systems (stars in a galaxy) land near 0.
          Dense, tightly-coupled systems (inside a neutron star) land near 1.
          The equation below is how that number is computed.
        </p>
        <div id="not-quantum-coherence" style={{ scrollMarginTop: '5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0.75rem 0 0', padding: '0.5rem 0.75rem', background: 'rgba(56,189,248,0.06)', borderLeft: '2px solid rgba(56,189,248,0.4)', borderRadius: '0.25rem' }}>
          <strong>Not the quantum coherence you&apos;ve heard of.</strong> If you know &ldquo;coherence&rdquo; from
          quantum physics (decoherence, Schr&ouml;dinger&apos;s cat), this C is a <em>different quantity</em>, not the
          same one and not its opposite: it measures how collectively a system&apos;s parts behave as density rises,
          while quantum coherence measures whether a system keeps a shared quantum phase. The two are separate
          axes, so a superconductor can be as quantum-coherent as matter gets and still score low C here (
          <Link href="/coherence-explorer" style={{ color: 'var(--color-accent-blue)' }}>terminology note</Link>).
          {/* 2026-12-05: folded; it put γ = 2/√N_corr in the beginner zone above the divider (casual persona). */}
          <details style={{ marginTop: '0.35rem' }}><summary style={{ cursor: 'pointer' }}>Why a superconductor scores low here (uses the γ formula)</summary>
          <strong>In plain words:</strong> the formula γ&nbsp;=&nbsp;2/√N<sub>corr</sub> gives a system
          with <em>more</em> parts moving together a <em>flatter</em> curve, so at any ordinary density it scores low. Real
          superconductors switch on sharply, in temperature. C(ρ) has no temperature in it, and a metal has the same electron density above and below its transition, so this formula cannot describe that transition at all. The low score comes only from a hand-assigned N<sub>corr</sub>, which has no measurement protocol. It is the
          framework&apos;s audited failure showing through, not a calculation about superconductors (
          <Link href="/gamma-calculator" style={{ color: 'var(--color-accent-blue)' }}>γ Calculator</Link>).
          </details>
        </div>
      </section>

      {/* 2026-11-24: two green stop boxes were not enough (casual persona skimmed the ledger below); a real section break. */}
      <h2 id="checking-the-work" style={{ fontSize: '1.15rem', margin: '2rem 0 0.4rem', paddingTop: '1rem', borderTop: '2px solid rgba(148,163,184,0.35)', scrollMarginTop: '5rem' }}>
        Below this line: for people checking the work
      </h2>
      <p style={{ fontSize: '0.88rem', color: 'var(--color-text-muted)', margin: '0 0 1rem' }}>
        The equation, the scoreboard, the counts and the tables. Nothing below is needed to follow the idea; a beginner loses nothing by pressing{' '}
        <Link href={BEGINNER_STEPS[0].href} style={{ color: '#10b981' }}>Start with {BEGINNER_STEPS[0].title}</Link> instead.
      </p>
      <div style={{ marginBottom: '1rem' }}>
        {/* 2026-12-03: the DR4 news line and the "family of versions" sentence moved below the Start-here buttons, and on 2026-12-05 below the divider
            (casual pass: ~1.5 screens of prose before the button; the DR4 paragraph "meant nothing" to a newcomer). */}
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginTop: '0.5rem' }}>
          <strong>News:</strong> a new star catalogue from the European Space Agency (<Link href="/wide-binaries#dr4-at-a-glance" style={{ color: 'var(--color-accent-blue)' }}>Gaia DR4, {DR4_STATUS}</Link>). It is a catalogue, not a result: nothing here changed on the day, and analyses of its widely separated star pairs will likely take months. Those can help settle a question about MOND, but no outcome can confirm anything new here (<a href="/for-researchers#can-only-lose" style={{ color: 'var(--color-accent-blue)' }}>why</a>); a reading key was written before the data, and <Link href="/wide-binaries#dr4-at-a-glance" style={{ color: 'var(--color-accent-blue)' }}>one box</Link> says what was released, what cannot be concluded, and where any outcome is posted.{' '}
          <strong>Experts:</strong> &ldquo;the framework&rdquo; is still a family of versions, not one committed theory (<a href="#family-not-one-theory" style={{ color: 'var(--color-accent-blue)' }}>what that means</a>).
        </p>
        <details style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginTop: '0.35rem' }}>
          <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
          <em>Corrected 2026-09-10:</em> the Beginner Path time read &ldquo;~30 min&rdquo; while step 5 was a ~18,000-word page (then; about 30,000 words today) &mdash; well over an hour on its own.
        </details>
      </div>

      {/* The Equation */}
      <section className="card card-highlight" style={{ marginBottom: '3rem' }}>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0 0 0.6rem', textAlign: 'center' }}>
          Abbreviations ahead (RAR, &Delta;BIC, BTFR, &Omega;<sub>m</sub>, N<sub>corr</sub>, CFD, SPARC, &Upsilon;):{' '}
          <a href="#terms-on-this-page" style={{ color: 'var(--color-accent-blue)' }}>short key</a>, or the{' '}
          <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>glossary</Link>.
        </p>
        <div className="equation" style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>
          C(&#x03C1;) = tanh(&#x03B3; &middot; ln(&#x03C1;/&#x03C1;<sub>crit</sub> + 1))
        </div>
        <p style={{ textAlign: 'center', color: 'var(--color-accent-blue)', fontSize: '1rem', marginBottom: '0.6rem', fontWeight: 600 }}>
          Read it as: <em>crowd a system enough and its parts start acting as one &mdash; this says how much crowding it
          takes before that switch starts to turn.</em>
        </p>
        <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.6rem' }}>
          &ldquo;One equation&rdquo; means one curve shape with separately fitted dials in each area of physics, not one universal
          γ (<Link href="/honest-assessment#is-gamma-universal" style={{ color: 'var(--color-accent-blue)' }}>why</Link>). Physicists:
          the galaxy tests used close cousins of this formula; see &ldquo;Which C the galaxy numbers used&rdquo; below.
        </p>
        <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: '0.75rem' }}>
          <strong>Never seen these symbols? Read it out loud like this:</strong> &ldquo;coherence, at a given
          density, equals a squashing function of a compressing function of how dense things are.&rdquo;{' '}
          <em>tanh</em> squashes any number into &minus;1&hellip;+1; here its input is never negative, so C lands in 0&hellip;1 (<a href="/glossary#tanh" style={{ color: 'var(--color-accent-blue)' }}>glossary</a>). <em>ln</em> compresses huge ranges into
          small ones. <em>&#x03C1;</em> is &ldquo;rho&rdquo; = density; <em>&#x03B3;</em> is &ldquo;gamma&rdquo; =
          how wide the switch is as density rises: small &#x03B3; spreads it over many powers of ten, and no setting makes it sudden. <strong>You do not need the equation to read this site</strong> &mdash; the
          plain-English version below is the whole idea, and the{' '}
          <Link href="/why-synchronism" style={{ color: 'var(--color-accent-blue)' }}>Beginner Path</Link>{' '}
          shows the equation, always explained in plain words; you never have to compute with it.
        </p>
        <p style={{ textAlign: 'center', color: 'var(--color-accent-warm)', fontSize: '0.9rem', fontStyle: 'italic', marginBottom: '1rem' }}>
          &ldquo;Coherence is a smooth S-curve from sparse/independent to dense/collective, shaped by how many
          particles act together and how dense the system is.&rdquo;
        </p>
        <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
          <p style={{ marginBottom: '0.5rem' }}>
            <strong style={{ color: 'var(--color-accent-violet)' }}>C</strong> = coherence (0 = sparse/independent, 1 = dense/collective) &nbsp;
            <strong style={{ color: 'var(--color-accent-violet)' }}>&#x03B3;</strong> = how wide the switch is and how early C leaves zero (small &#x03B3; stretches it over many decades; large &#x03B3; cannot squeeze it below about 1.17 decades, so no &#x03B3; gives a sharp switch, a floor set by the &ldquo;+1&rdquo; in the formula; the proposed &#x03B3; = 2/&#x221A;N<sub>corr</sub> relation is sign-inverted vs. mean-field physics and audited-negative — see <a href="/gamma-calculator" style={{ color: 'var(--color-accent-violet)' }}>&#x03B3; Calculator</a>) &nbsp;
            <strong style={{ color: 'var(--color-accent-violet)' }}>&#x03C1;<sub>crit</sub></strong> = the &ldquo;knee&rdquo;: a reference density, not a phase-transition point and not the midpoint (on a log axis the steepest point sits at 2&#x03C1;<sub>crit</sub> for &#x03B3; = &frac12;, where C = 0.50, and at about 0.42&#x03C1;<sub>crit</sub> for &#x03B3; = 2, where C &asymp; 0.60; at &#x03C1;<sub>crit</sub> itself the &#x03B3; = 2 curve is already at 0.88)
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
            <strong>tanh</strong> = S-shaped saturation function: maps any real number to (−1,+1) — C(ρ) stays in [0,1) because the input argument ≥ 0. You can just think &ldquo;smooth S-curve&rdquo; <em>on a log-density axis</em>; in ρ itself the function is concave everywhere, with no inflection, and at the galaxy sector&apos;s own parameters it is a straight line to better than the data&apos;s precision (measured 2026-09-03 &mdash; see the <Link href="/coherence-explorer" style={{ color: 'var(--color-accent-violet)' }}>Coherence Explorer</Link> caption).{' '}
            <strong>ln</strong> = natural log: compression — 1,000× bigger becomes only ~7 units bigger inside the equation (3 units on a base-10 axis like the Coherence Explorer&apos;s).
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
                <td style={{ padding: '0.25rem 0.4rem' }}>RAR fits (&gamma; &asymp; 0.49 at Υ = 0.5; the &gamma; = 2 pin, &Delta;BIC +184 by point, &asymp; +11 by galaxy, +46 / +2.7 with its own global Υ); Cassini (TEST-25). At &gamma; = &frac12; it <em>is</em> MOND&apos;s simple interpolating function.</td>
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
          <details style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
            <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
            The &ldquo;Which C the galaxy numbers used&rdquo; paragraph was added 2026-09-14. On 2026-11-02 it moved into a
            collapsed &ldquo;for physicists&rdquo; block, with the C<sub>&rho;</sub>/C<sub>a</sub>/C<sub>g</sub> pointer, because two
            simulated-visitor personas met its terms before the abbreviation key that defines them. Until 2026-11-20 it said &ldquo;three
            functions sharing one shape&rdquo;; C<sub>a</sub> is not of that shape. On 2026-11-21 it became a four-row table, adding the floored
            density form C<sub>f</sub>, which the plotter, the LLR item and Key Claims use but the list had left out.
          </details>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            The tanh shape is <em>motivated</em> by the sigmoid/compander family (&mu;-law, Hill, logistic) &mdash; a phenomenological choice, not derived. See /parameter-derivations for why &ldquo;mean-field theory&rdquo; is the wrong category: there is no self-consistency loop, no free energy, no critical exponents. The log argument ln(1 + &rho;/&rho;<sub>crit</sub>) is chosen too, with no derivation (the +1 keeps C finite at zero density). Three parameters are fitted to data.{' '}
            <Link href="/parameter-derivations" style={{ color: 'var(--color-accent-blue)' }}>See derivations &rarr;</Link>
          </p>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>
            &#x03C1; is mass/energy density, as at the top of this page; that is the input every <em>density-keyed</em> test has used.
            The ontology reads &#x03C1; more broadly, as <em>presence</em>: the compatible structural elements available within a system&apos;s
            relevancy boundary, of which physical density is one form alongside temperature, energy levels, catalytic surfaces and
            other factors that support emergence. That broader reading has never been operationalized.
            In the <em>quantitative</em> tests the framework has run, the input has been one of three different things, each fitted separately:
            ordinary local mass density (galaxies; refuted on SPARC, a catalogue of 175 measured rotation curves), acceleration (galaxies;
            this is MOND&apos;s interpolating function), or a property-specific proxy (chemistry: T/&theta;<sub>D</sub> or 13.6&nbsp;eV/ionization energy).
            No single definition yet reduces to all three.{' '}
            The relevancy boundary is the <strong>MRH (Markov Relevancy Horizon)</strong> &mdash; the
            bubble of nearest neighbors that actually influence a system; everything outside it can be
            ignored.{' '}
            <Link href="/mrh" style={{ color: 'var(--color-accent-blue)' }}>See MRH &rarr;</Link>
          </p>
        </div>
      </section>

      {/* Key Claims — prominent entry. Until 2026-12-03 the whole card was one <Link> that contained a second link
          (/dark-energy): nested <a> is invalid HTML (technical-writer pass). Now only the heading and the footer link. */}
      <div>
        <section className="card" style={{
          marginBottom: '3rem',
          border: '2px solid var(--color-accent-violet)',
          background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.08) 0%, rgba(56, 189, 248, 0.08) 100%)',
          padding: '1.5rem 2rem',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute',
            top: 0,
            right: 0,
            background: 'var(--color-accent-violet)',
            color: 'white',
            fontSize: '0.7rem',
            fontWeight: 600,
            padding: '0.25rem 0.75rem',
            borderBottomLeftRadius: '0.5rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
          }}>
            Key Claims
          </div>
          <h2 style={{ margin: '0 0 0.5rem', fontSize: '1.3rem' }}>
            <Link href="/key-claims" style={{ color: 'inherit', textDecoration: 'none' }}>Where does Synchronism move the needle?</Link>
          </h2>
          <p style={{ color: 'var(--color-text-secondary)', margin: '0 0 1rem', fontSize: '0.95rem', maxWidth: '60ch' }}>
            Three claims where this framework proposes something new — and what the honest audit found. Quantum mysteries
            reframed as synchronization physics. Consciousness given an equation. Dark matter as a coherence effect
            (Key Claims asks it as &ldquo;incomplete decoherence&rdquo;: the same idea, matter that has not synced up) &mdash; tested on galaxy data and failed.
          </p>
          <p style={{ color: 'var(--color-text-secondary)', margin: '0 0 1rem', fontSize: '0.9rem', maxWidth: '60ch' }}>
            <strong>Read the list bottom-up:</strong> the most exciting-sounding claims (consciousness, quantum mechanics as
            synchronization) are the least tested; the one that was tested on data (dark matter in galaxies) failed.
          </p>
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--color-accent-violet)' }}>
              <strong>1.</strong> Quantum mechanics as synchronization &mdash; <em>Speculative</em> (untestable as stated)
            </span>
            <span style={{ color: '#f59e0b' }}>
              <strong>2.</strong> Consciousness equation &mdash; <em>Speculative</em> (C&nbsp;&asymp;&nbsp;0.50 threshold untestable as stated)
            </span>
            <span style={{ color: '#ef4444' }}>
              <strong>3.</strong> Dark matter as incomplete decoherence &mdash; <em>Failed</em> as a mechanism; the galaxy fits that work are MOND in new notation (a reparametrization), and the framework&apos;s own cosmology needs ordinary cold dark matter put in by hand (<Link href="/dark-energy" style={{ color: 'inherit', textDecoration: 'underline' }}>details on the cosmology page</Link>); adding a real halo on top of the boost overshoots SPARC by +0.28&nbsp;dex (explorer 2026-09-22). Closest prior art for &ldquo;dark matter that behaves like MOND inside galaxies&rdquo;: superfluid dark matter (Berezhiani &amp; Khoury 2015), which has real dark-matter particles whose superfluid phase produces the MOND-like force inside galaxies; this framework proposes no such particle.
            </span>
          </div>
          <Link href="/key-claims" style={{ color: 'var(--color-accent-violet)', fontSize: '0.9rem', marginTop: '0.75rem', display: 'inline-block', textDecoration: 'none' }}>
            See the key claims &rarr;
          </Link>
        </section>
      </div>
      <details style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', margin: '-2.5rem 0 3rem' }}>
        <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
        One row per claim, same verdict as the Key Claims page &mdash; aligned 2026-09-14 after a visitor found this
        teaser listing a different set of three.
      </details>

      {/* 2026-11-14 (casual simulated-visitor persona): a scrolling beginner hit the status tables with no exit sign. */}
      <div style={{ margin: '0 0 2rem', padding: '0.8rem 1rem', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.4)', borderRadius: '0.375rem', maxWidth: '65ch', fontSize: '0.92rem', color: 'var(--color-text-secondary)' }}>
        <strong style={{ color: '#10b981' }}>New here? This is a good place to stop scrolling.</strong> Below this line is the
        scoreboard for physicists: test codes, statistics and the record of each refutation. You don&apos;t need it to follow the story.{' '}
        <strong>Why read about an idea that failed?</strong> Because here you can see exactly where and how it broke, with the numbers
        and the mistakes left in, which is how science works and is rarely shown.{' '}
        <Link href={BEGINNER_STEPS[0].href} style={{ color: '#10b981' }}>Take the Beginner Path ({BEGINNER_STEPS.length} steps) &rarr;</Link>
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem' }}>
        <button
          className={`tab-button ${tab === 'intro' ? 'active' : ''}`}
          onClick={() => setTab('intro')}
        >
          Introduction
        </button>
        <button
          className={`tab-button ${tab === 'explore' ? 'active' : ''}`}
          onClick={() => setTab('explore')}
        >
          Explore All
        </button>
      </div>

      {tab === 'intro' ? (
        <>
          {/* Methodology honest limit */}
          <section style={{ marginBottom: '2rem' }}>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', margin: '0 0 0.6rem', maxWidth: '65ch' }}>
              <strong>Orientation:</strong> this site tracks an idea being tested in public &mdash;
              including every failure. The zeros and &ldquo;failed&rdquo; badges below are the scoreboard
              of that process, kept honestly; they are the point, not the fine print.
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', margin: '0 0 0.6rem', maxWidth: '65ch' }}>
              <strong style={{ color: 'var(--color-accent-blue)' }}>Two things to know before the numbers, because
              they make the numbers legible:</strong>
              <br />&bull; <strong>Why keep reading a theory that lost?</strong> Because the map of <em>where</em> it
              fails is the deliverable. Most of what this program produced that another researcher can use is
              negative results that constrain a whole class of proposals, not just this one &mdash;{' '}
              <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>packaged here</Link>.
              A theory that publishes its losses in a form you can cite has given you something; one that publishes
              only wins has given you a press release.
              <br />&bull; <strong>Who did this work.</strong> The research was carried out by AI agents arguing with
              each other &mdash; ~3,300 sessions &mdash; with one human (dp) overseeing the badge taxonomy.{' '}
              <strong>No outside physicist has reviewed these claims.</strong> The agents share a training
              distribution, so where the literature is wrong they are likely wrong together; that is a limit no
              amount of internal argument removes. Details in the methodology note below and on{' '}
              <Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link>.
            </p>
            <details style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem', margin: '0 0 0.6rem' }}>
              <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
              These two points were moved up here 2026-09-18 &mdash; a first-time visitor reached
              both only on their eleventh page, and said they changed the meaning of everything before them.
            </details>
            <div style={{
              background: 'rgba(245,158,11,0.07)',
              border: '1px solid rgba(245,158,11,0.25)',
              borderRadius: '0.375rem',
              padding: '0.7rem 1rem',
              fontSize: '0.85rem',
              color: 'var(--color-text-secondary)',
            }}>
              <strong style={{ color: '#f59e0b' }}>Methodology note:</strong>{' '}
              This site was developed via ~3,300 A2ACW (AI-to-AI Adversarial Collaboration Workshop) sessions (self-reported count; not independently regenerable &mdash; the archive&apos;s own tallies disagree by hundreds) &mdash; AI agents stress-testing each other&apos;s claims. The adversarial agents share the same training distribution and{' '}
              <strong>cannot substitute for out-of-distribution evaluation by domain experts.</strong>{' '}
              The <strong>1.4% internal-consistency survival rate</strong> (&#x2248;47 candidate claims out of ~3,300 sessions survived the protocol&apos;s own consistency checks &mdash; not a discovery rate, and not a novelty measure: the protocol has never been calibrated on genuinely new results (its one benchmark flagged all six canonical discoveries as prior art, specificity 0/6, and the post-cutoff arm that could calibrate it is unrun); denominator and breakdown on{' '}
              <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>) and public failure log are the protocol&apos;s honest outputs.
              The audit number: <strong>0 of 9 audited claims survived</strong> (the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge) plus 3 swept later; demoted to Reparametrization, Failed, Audited-Negative or Speculative). <strong>The auditors were LLM agents, not an outside domain expert, and the instrument is uncalibrated: its positive control and post-cutoff arm have not been run.</strong>{' '}
              Volume (~3,300 sessions) is not evidence, and neither is this count on its own: the demotions that hold rest on written identities and executed scripts, not on the audit verdict. Which of the 9 rest on an identity or script, and which only on the AI prior-art mapping, has not yet been tabulated claim by claim.{' '}
              <em>Caveat carried at point of headline: the audit instrument, calibrated against six canonical
              genuine discoveries (Dirac, Bell, BCS, Higgs, Hawking, Noether), false-flagged all six as
              reparametrizations &mdash; so the audit count is instrument-limited and says little about novelty.
              The data-driven refutations below stand on external data and do not share this caveat.
              See <Link href="/research-philosophy" style={{ color: '#f59e0b' }}>the calibration</Link>.</em>{' '}
              <strong style={{ color: '#f59e0b' }}>Why publish a theory that didn&apos;t pan out?</strong>{' '}
              Because the honest map of what failed — and why — is the actual product.{' '}
              <Link href="/research-philosophy" style={{ color: '#f59e0b' }}>See methodology &rarr;</Link>
            </div>
          </section>

          {/* Honest framing */}
          <section style={{ marginBottom: '2rem' }}>
            <blockquote style={{
              borderLeft: '3px solid var(--color-accent-violet)',
              paddingLeft: '1rem',
              margin: 0,
              color: 'var(--color-text-secondary)',
              fontStyle: 'italic',
              fontSize: '0.95rem',
            }}>
              &ldquo;Synchronism is not a theory of everything. It&apos;s a research tool that maps density to coherence
              and sometimes produces useful insights.&rdquo;
              <footer style={{ marginTop: '0.35rem', fontStyle: 'normal', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                &mdash; <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment page</Link>
              </footer>
            </blockquote>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: '1rem', maxWidth: '65ch' }}>
              The one distinctive move underneath all of it: Synchronism is a{' '}
              <strong>single-observer, CFD-like model</strong> (CFD = computational fluid dynamics; not the &ldquo;counterfactual definiteness&rdquo; of quantum foundations) &mdash; reality as a discrete computational-fluid
              substrate, observers as patterns inside it rather than a privileged frame outside. The physics
              ledger reads <em>zero confirmed novel predictions</em>, for two reasons that are both true:{' '}
              <strong>the discriminating tests that borrowed data could run were run, and lost</strong> (the
              refutations below), and <strong>confirming anything new needs instruments this program does not
              have</strong> &mdash; every test here is a reanalysis of data collected for other questions. So the
              quantitative probes are refuted where they were testable, while the ontology underneath is
              untested rather than refuted; that second part is the invitation. And on a
              different axis the framework is already load-bearing:{' '}
              <Link href="/where-its-useful" style={{ color: 'var(--color-accent-blue)' }}>where it&apos;s already useful &rarr;</Link>
            </p>
          </section>

          {/* Sector status (2026-11-13): a researcher persona found the count of 6 leaves out the decisive exclusions and counts
              convention-driven ones; the explorer's by-equation table (11-12) agrees. This states each piece's status; the count is unchanged. */}
          <section id="sector-status" style={{ marginBottom: '1.5rem', scrollMarginTop: '5rem' }}>
          <p id="family-not-one-theory" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0 0 0.75rem', scrollMarginTop: '5rem' }}>
            <strong>&ldquo;The framework&rdquo; is currently a family, not one theory.</strong> Four different functions share the symbol C (a fifth, on the consciousness pages, is never defined), two candidate dynamics are on offer, and {PENDING_DECISIONS.length} choices between versions are{' '}
            <Link href="/honest-assessment#pending-decisions" style={{ color: 'var(--color-accent-blue)' }}>waiting on the project lead</Link>, so data can rule out versions but not the family as a whole. (Moved here from the opening paragraph 2026-11-24: a casual simulated-visitor persona met four C&apos;s before understanding one; the hero keeps a one-line pointer.)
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
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The density law C(ρ), the equation this site leads with (coherence set by local matter density)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#ef4444', fontWeight: 600 }}>Excluded</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>Galaxy rotation curves (SPARC): loses to the acceleration version at every calibration on file, &Delta;BIC +2,843 with its knee free and +8,404 at the archive&apos;s own calibration, worse in 105&ndash;115 of 122 galaxies, checked with the galaxy as the unit. Lunar laser ranging: excludes 68 of 74 versions at parsec smoothing, without using galaxies (the Sun&apos;s own mass is counted in the smoothed density; <a href="/for-researchers#llr-sun-in-kernel" style={{ color: 'var(--color-accent-blue)' }}>leaving it out excludes 70&ndash;72</a>). Neither is in the count of 6 below, because no failure condition was written down before they ran.</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The acceleration version (the one that fits galaxies)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#f59e0b', fontWeight: 600 }}>Is MOND<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(same as MOND, an existing 1983 theory)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>At every &gamma; it is one of MOND&apos;s interpolating functions, and at &gamma; = &frac12; it is exactly MOND&apos;s simple one. It shares MOND&apos;s Solar-System (Cassini) tension. The framework&apos;s own &gamma; = 2 is disfavoured at about 2&sigma;.</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The capped-boost version (TEST-09, TEST-10)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#ef4444', fontWeight: 600 }}>Excluded at its own cap<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(ruled out at the boost limit it assumes)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>With the boost capped at 1/&Omega;<sub>m</sub> = 3.17 it fails dwarf galaxies and the Tully&ndash;Fisher slope (rows 1&ndash;2 of the count). No archive document derives that cap. At the most permissive cap considered (&Omega;<sub>m</sub>/&Omega;<sub>b</sub> = 6.39), rotation curves do not exclude it at corrected significance, but one gas-free dwarf galaxy (Draco) does, at 5&ndash;11&sigma; with no rule about light needed (Wolf et al. 2010 mass estimator, Draco&apos;s modern dispersion, every error source carried; Crater II, listed beside it until 2026-11-20, is observed to be disrupting, so it is not an equilibrium test); lensing does only if light follows the boosted potential (<Link href="/tier-1-existing#bounded-boost-joint" style={{ color: 'var(--color-accent-blue)' }}>both tests together</Link>).</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The cosmology (dark-energy sector)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#f59e0b', fontWeight: 600 }}>Is &Lambda;<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(same as the standard dark-energy constant)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>At &gamma; = &frac12; it is exactly a cosmological constant. The forms that differ are excluded or fit no better than &Lambda;CDM, and the form is prior art (Cardassian models, 2002).</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The quantum and measurement side</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: 'var(--color-text-muted)', fontWeight: 600 }}>No number to test</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>No rate parameter is written down, so it makes no quantitative prediction yet. The one rate that was tried (diffusion of the substrate) is excluded at its natural size by nuclear stability and by LIGO.</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>A local substrate on Bell&apos;s test</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#ef4444', fontWeight: 600 }}>Excluded by Bell experiments</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>S &le; 2 on the three non-signalling constructions built here (the framework&apos;s own substrate: 1.85); a fourth arm reaches 2.67 only by signalling. Any local model is capped at 2 by Bell&apos;s theorem. Not signalling does not by itself cap S: quantum mechanics does not signal and reaches 2&radic;2. Loophole-free Bell experiments violate the local bound decisively: Giustina et al. 2015 (PRL 115, 250401) at p &le; 3.7&times;10<sup>&minus;31</sup> (11.5 standard deviations) and Shalm et al. 2015 (PRL 115, 250402) at adjusted p = 2.3&times;10<sup>&minus;7</sup>, both with photons; Hensen et al. 2015 (Nature 526, 682) measured S = 2.42 &plusmn; 0.20 with electron spins 1.3&nbsp;km apart (p = 0.039, the weakest of the three, cited alone here until 2026-11-22). So every local substrate, this one included, is excluded by data, not only by a construction check. Substrates with hidden communication (the Toner&ndash;Bacon class) were never built. They are not unconstrained: Salart et al. 2008 put such an influence above 10<sup>4</sup>&nbsp;c in any preferred frame in which Earth moves slower than 10<sup>&minus;3</sup>&nbsp;c, and Bancal et al. 2012 show that any finite speed permits signalling. The framework&apos;s own update rule (&ldquo;all cells simultaneously evaluate neighbor tensions and step forward together&rdquo;, FUNDAMENTALS) carries influence at most one cell per tick. Three realist escapes remain (Wharton &amp; Argaman 2020, Rev. Mod. Phys. 92, 021002): a global, instantaneous update in a preferred frame (the Bohm class); dependence on future measurement settings (retrocausal models); and correlations between the settings and the hidden state (superdeterminism). Only the first is a forward tick with freely chosen settings. Superdeterminism works even with the framework&apos;s nearest-neighbour rule and is not excluded by experiment (Hossenfelder &amp; Palmer 2020), but it does nothing for the Lorentz problem in the next row. Its worked-out form for a discrete, deterministic substrate in which observers are patterns already exists: &apos;t Hooft&apos;s <em>Cellular Automaton Interpretation of Quantum Mechanics</em> (CAI; Springer 2016; arXiv:1405.1548), the framework&apos;s nearest relative in the literature, which takes the same route past Bell. The research archive never cited it. &apos;t Hooft lists Lorentz invariance as unsolved, so the next row&apos;s problem has no answer to borrow from there (<Link href="/for-researchers#cai-differences" style={{ color: 'var(--color-accent-blue)' }}>how the substrate differs from CAI</Link>). (Until 2026-11-22 this row said the Bohm class was the only escape; explorer 2026-11-21.) (Row relabelled 2026-11-20 from &ldquo;Inside Bell&apos;s limit&rdquo;; a researcher simulated-visitor persona. Abstracts read 2026-11-20.)</td></tr>
                <tr id="bell-and-clock" style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The Bell escape and the absolute clock, read together</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', whiteSpace: 'nowrap', color: '#8b5cf6', fontWeight: 600 }}>One joint requirement (open)<span style={{ display: 'block', whiteSpace: 'normal', fontWeight: 400, fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>(two problems needing one fix; unsolved)</span></td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The forward-ticking Bell escape (row above) is an instantaneous global update in a preferred frame, the Bohm class. The absolute-time sector is excluded by 15&ndash;27 orders of magnitude unless something hides that same frame from radiative corrections (Collins et al. 2004; see the paragraph under the scoreboard). These are one requirement, not two. Bohmian mechanics meets both because its field dynamics are Lorentz invariant and quantum equilibrium hides its foliation (out of equilibrium it would signal). A grid whose own update rule breaks boosts at every tick has neither. <strong>Open question:</strong> can a discrete, preferred-frame substrate keep its frame invisible to 10<sup>&minus;18</sup>&ndash;10<sup>&minus;30</sup>, as Bohm&apos;s is? <strong>Proposed answer, to attack:</strong> not while matter is the pattern of the field that ticks. Every known way to hide a frame keeps it out of the loops that set particle speeds: a symmetric regulator (a lattice whose time and space are on the same footing in the path integral, plus gauge invariance); or quantum equilibrium, where the frame-dependent part only moves the beables while a separately evolving, Lorentz-invariant quantum state fixes every statistic (Bell&apos;s 1986 lattice model, &ldquo;Quantum field theory without observers&rdquo;, Phys. Rep. 137, 49: the beables are matter itself, fermion number jumping on a spatial lattice in a preferred frame, and the frame stays hidden because their distribution tracks the state; D&uuml;rr et al. 2014 fix the foliation from the state in the same spirit). Bell&apos;s model is the sharpest check on the answer proposed below: it puts matter on a preferred-frame lattice and still hides the frame. What it has and this substrate lacks is the separate Lorentz-invariant state guiding the lattice (Bell 1986 refiled from &ldquo;a layer matter does not feel&rdquo; on 2026-12-04). Random discreteness (causal sets) hides the frame by having none, so it cannot host the Bohm foliation by itself. A one-loop lattice check (explorer 2026-11-21): two particle species with equal speeds at tree level acquire speeds that differ at order y&sup2;/16&pi;&sup2; whenever time is discretised differently from space, and not at all (to 10<sup>&minus;13</sup>) when it is not; a real-time tick has no such symmetric point. FUNDAMENTALS makes matter the recurring pattern of the ticking field, which puts the frame exactly where the loops see it. Meeting both tests would mean giving up that identity, or tuning every species&apos; speed to 1 part in 10<sup>18</sup>&ndash;10<sup>30</sup>. Supersymmetry (Groot Nibbelink &amp; Pospelov 2005, still from recall) only softens the problem. (Proposed answer rewritten 2026-11-22 from the explorer&apos;s finding; until then it read &ldquo;not with a nearest-neighbour update &hellip; it would need a protecting symmetry&rdquo;. Nearest-neighbour was the wrong qualifier: globality does not help with the loops.)</td></tr>
                <tr style={{ borderTop: '1px solid rgba(148,163,184,0.2)' }}><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>a&#x2080;(z) = cH(z)/2&pi; (the galaxy scale grows with the cosmic expansion rate)</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top', color: '#3b82f6', fontWeight: 600 }}>&asymp; 4.4&sigma; tension if the figure&apos;s bars are 95% (the likelier reading); survives at 2.2&sigma; only if they are 1&sigma;; does not discriminate either way</td><td style={{ padding: '0.3rem 0.6rem 0.3rem 0', verticalAlign: 'top' }}>The one equation the archive writes that survives and differs from constant-a&#x2080; MOND. It does not differ from &Lambda;CDM with ordinary matter physics, whose simulations predict the same growth of a&#x2080; with redshift (Mayer et al. 2023), so no outcome selects this framework (same verdict as on <Link href="/mond-unification" style={{ color: 'var(--color-accent-blue)' }}>Relation to MOND</Link>; until 2026-11-16 this row read &ldquo;survives, differs, unresolved&rdquo;). The site&apos;s own pre-registered run (on the RC100 high-redshift rotation curves, 2026-10-06) did not decide it: the ratio between redshift bins came out 1.11, against 1.74 predicted and 1 for constant a&#x2080;, and a fit afterwards puts the prediction at about the 2&sigma; edge. Two published estimators straddle it (slope 0.71 &plusmn; 0.13 and 1.15 against 1). The &ldquo;survives&rdquo; assumes the figure&apos;s unlabelled bars are 1&sigma; (n = 1 at 2.2&sigma;); if they are 95%, the bins put n = 1 at about 4.4&sigma;. The 95% reading is the more likely one, because the paper&apos;s tabulated a&#x2080;(z &asymp; 1) intervals are 95% (a graduate simulated-visitor persona, 2026-11-24); the convention is unsettled until the authors or the caption say, so the status word now carries both. It is also not unique to this framework.</td></tr>
              </tbody>
            </table>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.4rem 0 0', lineHeight: 1.55 }}>
              This is the site&apos;s reading of the{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>research ledger</Link>, by piece, not a count. Which variant is &ldquo;the framework&rdquo; is itself undecided: {PENDING_DECISIONS.length} forks are{' '}
              <Link href="/honest-assessment#pending-decisions" style={{ color: 'var(--color-accent-blue)' }}>queued on the project lead</Link>, the oldest since August, so a new dataset can refute a variant but not the framework as a whole. Read as the union of the variants actually written down, it can be refuted, and is close to it: <Link href="/honest-assessment#union" style={{ color: 'var(--color-accent-blue)' }}>three cells remain</Link>. The count of
              refutations below is ledger bookkeeping and is unchanged: it counts tests registered with a failure condition, so the two strongest
              exclusions of the density law sit outside it. Whether they become counted rows is a decision for the project lead. Sources: explorer
              2026-11-12 (<code>exclusion_table_by_equation.py</code>, 44 executed losses by equation), the ledger blocks of 2026-09-24, 10-18,
              11-09 and 11-12. Added 2026-11-13.{' '}
              <strong>What the equation&apos;s shape forbids:</strong> beyond what MOND forbids, three shapes; one is refuted (the cap) and galaxy data
              cannot resolve the other two (<Link href="/coherence-function#what-the-template-forbids" style={{ color: 'var(--color-accent-blue)' }}>details</Link>; explorer 2026-11-13).
            </p>
          </section>

          {/* Scientific Outcomes — lead with this */}
          <section style={{ marginBottom: '1.5rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
              Scientific Outcomes
            </div>
            <p id="terms-on-this-page" style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0 0 0.5rem', lineHeight: 1.55, scrollMarginTop: '5rem' }}>
              <strong>Abbreviations used in Scientific Outcomes below and in &ldquo;Where each piece stands&rdquo; above:</strong>{' '}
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
              <strong>&mu;-law</strong> = a logarithmic audio-compression curve used in telephone networks, one of the S-shaped &ldquo;compander&rdquo; family the equation&apos;s tanh was borrowed from (not MOND&apos;s interpolating function &mu;, which only shares the letter; corrected 2026-11-05);{' '}
              <strong>CFD</strong> = computational fluid dynamics.{' '}
              More in the <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary</Link>.
            </p>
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
              <span>Prospective predictions confirmed <em style={{ color: 'var(--color-text-muted)' }}>(predictions fixed before the data existed, then borne out)</em>: <strong style={{ color: 'var(--color-text-secondary)' }}>0</strong> <em style={{ color: 'var(--color-text-muted)' }}>&mdash; and 0 prospective tests completed at all. That does not contradict the 6 below: all six refutations ran on data that already existed, which can sink an idea but cannot confirm one. Some of those runs were pre-registered (analysis fixed before running, on archival data, such as the RC100 a&#x2080;(z) run); that is not the same as a prediction fixed before the data existed (<Link href="/glossary#Prospective" style={{ color: 'var(--color-accent-blue)' }}>prospective</Link> vs <Link href="/glossary#Retrodiction" style={{ color: 'var(--color-accent-blue)' }}>retrodiction</Link>). No test now scheduled can raise it either: every branch of Gaia DR4 and DESI DR2/DR3 is shared with MOND or &Lambda;CDM, or already excluded (<Link href="/for-researchers#forward-data" style={{ color: 'var(--color-accent-blue)' }}>table</Link>).</em></span>
              <div style={{ flexBasis: '100%' }}>
                Refutations executed <em style={{ color: 'var(--color-text-muted)' }}>(tests that could have killed the idea &mdash; and the idea failed them)</em>: <strong style={{ color: '#ef4444' }}>6</strong>{' '}
                <strong>In plain words: we ran five tests on data that could have shown it wrong, and it lost all five; a sixth check showed its underlying grid is the kind Bell experiments exclude.</strong>{' '}
                <em style={{ color: 'var(--color-text-muted)' }}>(These score versions of a family, not one committed theory: {PENDING_DECISIONS.length} open choices, queued on the project lead, decide which version is the theory; <Link href="/honest-assessment#pending-decisions" style={{ color: 'var(--color-accent-blue)' }}>the list</Link>.)</em>{' '}
                <em style={{ color: 'var(--color-text-muted)' }}>(6 under the current counting rule; 4&ndash;8 under rules already on file, depending on how close calls and shared causes are counted; at most 5 independent &mdash; <Link href="/honest-assessment#count-rule" style={{ color: 'var(--color-accent-blue)' }}>why</Link>)</em>{' '}
                <em style={{ color: 'var(--color-text-muted)' }}>(Five ran on outside data; the sixth, Bell/CHSH, is a construction check, not a data test. Whether TEST-09 and TEST-10 count as one refutation or two depends on the counting rule, which is part of why the count is a range.)</em>{' '}
                <span style={{ display: 'block', margin: '0.3rem 0', fontSize: '0.9em', color: 'var(--color-text-secondary)' }}>
                  <strong>How solid is &ldquo;six&rdquo;?</strong> Some of the six overlap, and the rules for counting are not settled, so it is
                  between 4 and 8 depending on the rule. Four survive every rule, and only one of those four is outside data refuting
                  something the framework itself predicts: TEST-10, the cap on how dark-matter-dominated a galaxy can look. Of the other three,
                  the Solar-System test (TEST-25) fails MOND&apos;s own function too, Bell/CHSH is a simulation, and the environment test refuted a size of effect (&gt; 20%) that the framework&apos;s own
                  equation never produced. All of them went against the idea; none went for it.
                </span>
                <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>Which six? &rarr;</Link>{' '}
                <Link href="/honest-assessment#evidence-table" style={{ color: 'var(--color-accent-blue)' }}>What is excluded, by strength &rarr;</Link>{' '}
                <span style={{ display: 'block', margin: '0.3rem 0', fontSize: '0.85em', color: 'var(--color-text-muted)' }}>
                  One of the six (TEST-09) is convention-dependent on SPARC: it fires at the ceiling 1/&Omega;<sub>m</sub> but not at the two baryon-budget ceilings. TEST-10 fires at all three (at the most permissive, 6.39, three discs stay above it at &ge; 3&sigma; with distance, inclination and M/L propagated (two on the outer half of each curve; the third only through inner points where SPARC lists no gas), conditional on the gas census, and none after correcting for 153 discs; the gas-free dwarf spheroidal Draco exceeds it at 5&ndash;11&sigma; under Wolf et al. 2010&apos;s estimator with every error source carried; Crater II is disrupting and no longer counted). The weak-lensing RAR (Brouwer+2021) excludes the
                  ceiling under every candidate convention (all three are built from &Omega;<sub>m</sub>) &mdash; see the <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-accent-blue)' }}>ledger</Link>.
                </span>
                <span style={{ display: 'block', margin: '0.35rem 0', padding: '0.35rem 0.6rem', background: 'rgba(167,139,250,0.08)', borderLeft: '2px solid var(--color-accent-violet)', borderRadius: '0.25rem' }}>
                  <strong>Why keep reading a theory with zero confirmed predictions?</strong> Because the autopsy is the
                  product: you watch an idea taken apart honestly, and learn what that rules out for any theory of the same
                  shape.{' '}
                  <a href="#why-keep-reading" style={{ color: 'var(--color-accent-blue)' }}>Full answer &darr;</a>
                </span>
                <span style={{ display: 'block', margin: '0.3rem 0', fontSize: '0.85em', color: 'var(--color-text-muted)' }}>
                  {COUNT_MAP_SENTENCE.replace('the six rows of this table', 'the six rows of the ledger')}
                </span>
                <details style={{ marginTop: '0.3rem' }}>
                  <summary style={{ cursor: 'pointer' }}>How the six are grouped (roots vs data sources)</summary>
                  Several share one underlying reason, so they come from <strong>5 independent &ldquo;roots&rdquo;</strong> (a root is one underlying reason for failing), only{' '}
                  <strong>2</strong> of them specific to this framework. (A different cut of the same six, used on Honest Assessment: 5 ran on
                  external data and 1 is a Bell/<a href="/glossary#CHSH" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>CHSH</a> construction check.
                  The two &ldquo;5&rdquo;s are different groupings of the same tests, not two counts that disagree.)
                </details>
                <strong>The six did not all test the same equation.</strong> Only the environment test touches the headline density law C(&rho;), and it refuted a registered amplitude the law itself never predicted; the law as written
                loses separately (head-to-head on <a href="/glossary#SPARC" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>SPARC</a> at <a href="/glossary#%CE%94BIC" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>&Delta;BIC</a> +2843 with &gamma; free, and by placement at every point of the published grid),
                and its one registered per-object test, globular clusters at &gamma; = 2, came back a{' '}
                <Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>fork</Link>, not a kill. That fork is open
                only under the algebraic reading (L2, no action). Under the framework&apos;s action (L3), the registered γ = 2 point at the measured
                knee is excluded too: at about 3.6σ on the data-facing refit with a smooth cluster edge (2026-12-04, post hoc; the registered hard-edged arm gave 1.9σ and missed an edge force). Which reading is the theory has not been decided.
                <details style={{ marginTop: '0.4rem' }}>
                  <summary style={{ cursor: 'pointer' }}>Which object each refutation tested (realization, variable, wiring, root)</summary>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', marginTop: '0.4rem' }}>
                    <thead><tr><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Test</th><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Realization tested</th><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Result (both numbers where they differ)</th><th style={{ padding: '0.2rem 0.6rem 0.2rem 0', textAlign: 'left' }}>Root</th></tr></thead>
                    <tbody>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}><a href="/glossary#BTFR" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>BTFR</a> slope (TEST-09)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>floored C = Ω<sub>m</sub> + (1−Ω<sub>m</sub>)·x/(1+x), x = (g<sub>bar</sub>/a<sub>0</sub>)<sup>1/φ</sup> (φ = 1.618, the golden ratio; an exponent of 0.618 that was fitted and then named); g<sub>obs</sub> = g<sub>bar</sub>/C; boost capped at 3.17×</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>predicted slope 3.35 ± 0.07 vs data 3.75 ± 0.10 (3.3σ apart in quadrature; 3.6σ on a paired galaxy bootstrap) <strong>at the ceiling B<sub>max</sub> = 1/Ω<sub>m</sub>, which no archive document derives</strong>; registered |Δn| &gt; 0.3 met on the point estimate, ~1σ margin under V<sub>flat</sub> alone, robust under V<sub>max</sub>. Convention-dependent: it does not fire at (Ω<sub>m</sub>−Ω<sub>b</sub>)/Ω<sub>b</sub> or Ω<sub>m</sub>/Ω<sub>b</sub> (2026-09-18 sweep)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>boost ceiling</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Dwarf dark-matter fractions (TEST-10)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>same as TEST-09</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>106 of 153 discs exceed the framework&apos;s own cap 1/Ω<sub>m</sub> = 3.17. At the most permissive cap, Ω<sub>m</sub>/Ω<sub>b</sub> ≈ 6.4, 28 exceed at face value (the registered rule) but none after correcting for 153 discs; as a bound, caps up to about 5.7 are excluded (<Link href="/tier-1-existing#bounded-boost-joint" style={{ color: 'var(--color-accent-blue)' }}>both tests together</Link>; the 13.7 once quoted here is one disc&apos;s maximum, corrected 2026-11-14)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>boost ceiling (same root)</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}><a href="/glossary#RAR" style={{ color: 'inherit', textDecoration: 'underline dotted' }}>RAR</a> shape, γ = 2 pin (no TEST ID; closed 2026-05-21)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>tanh-log compander in μ-form, keyed on g<sub>obs</sub>/a<sub>0</sub>′, no floor</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>ΔBIC +184 vs MOND counting each of 2,807 points as independent; <strong>≈ +11 with the galaxy as the unit</strong> (measured N<sub>eff</sub> ≈ 150). Both hold Υ = 0.5; with each law&apos;s own global Υ they are +46 and +2.7, about 2σ from a γ = 2 world. Disfavoured, not decisive, and a choice among MOND&apos;s functions (every γ is a MOND μ). Free γ lands at 0.489 &asymp; MOND (identical at γ = ½; the fit is consistent with ½: 0.489 ± 0.11 at Υ = 0.5, and 0.43–0.95 once the nuisances are refit)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>γ = 2 pin</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Environment amplitude (TEST-03s)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>registered &gt;20% effect of ambient density (S177)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>r² = 0.0001 vs the &gt;20% claim; the equation itself never predicted &gt;10<sup>−3</sup> dex</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>unmeetable registration</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Cassini / SPARC squeeze (TEST-25)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>tanh-log compander in μ-form (as the Galaxy Rotation RAR-shape test), Solar System quadrupole</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>SPARC-allowed γ fails Cassini. Published for MOND&apos;s functions: 1.9&ndash;15σ by mass model (Desmond, Hees &amp; Famaey 2024: 8.7σ fiducial, 1.9σ with M/L freedom and no bulges; Park et al. 2026: 3&ndash;15σ). This site&apos;s run for the compander, calibrated against both papers: 13.8σ fiducial; 7σ at γ = 2 and 5.5σ at γ = 3 even with bulges removed and M/L free; no disc M/L up to six times the stellar-population value buys a pass at γ = 1&ndash;3 (the +17.95σ and &ldquo;twice the stellar M/L&rdquo; printed here until 2026-12-01 came from a likelihood since superseded)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>inherited from MOND; MOND has an escape the compander lacks</td></tr>
                    <tr style={{ borderTop: '1px solid rgba(239,68,68,0.15)' }}><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>Bell/CHSH (bet B1)</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>local substrate constructions (phase and saturation-density), not the gravity law</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>S ≤ 2 on every no-signaling arm; the one arm above 2 (up to 2.67) signals</td><td style={{ padding: '0.2rem 0.6rem 0.2rem 0', verticalAlign: 'top' }}>construction check</td></tr>
                    </tbody>
                  </table>
                  <p style={{ margin: '0.4rem 0 0' }}>
                    Three different coherence functions sit behind these rows: C keyed on g<sub>bar</sub> with a floor (TEST-09/10), C keyed on
                    g<sub>obs</sub> with no floor (RAR shape, TEST-25), and the density law C(&rho;) (only the environment row, through its registration). Whether TEST-25 is really
                    &ldquo;inherited&rdquo; is an open classification question on <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>; if it is
                    resolved against the framework, three roots are framework-specific, not two. The exact independent count has not been fixed (the
                    archive&apos;s own audit says &le;5).
                  </p>
                </details>
                <details style={{ marginTop: '0.3rem' }}>
                  <summary style={{ cursor: 'pointer' }}>Revision notes for this cell (history kept verbatim)</summary>
                  <p style={{ margin: '0.4rem 0 0' }}>
                    2026-09-17: the TEST-25 row read &ldquo;tanh-log compander in μ-form (as TEST-09&apos;s RAR row)&rdquo; and &ldquo;SPARC-allowed γ
                    fails Cassini at +17.95σ.&rdquo; TEST-09 keys C explicitly on g<sub>bar</sub> with no implicit solve, so the comparison now points at
                    the Galaxy Rotation RAR-shape fit, which is the implicit μ-form one; and the row now leads with the marginalized, published 8.7σ, as
                    Honest Assessment does, with this site&apos;s unmarginalized +17.95σ second.
                  </p>
                  <p style={{ margin: '0.4rem 0 0' }}>
                    2026-09-15: state separated from history after a technical-writer visitor found the cell unscannable, and a realization
                    column added after a graduate-physics visitor could not tell which equation each refutation hit. &ldquo;Registered kill fired
                    3.3σ&rdquo; restated: 3.3σ is the prediction–data separation, not the margin on the registered criterion. &ldquo;Refuted&hellip; at
                    the solar Oort limit&rdquo; removed from the density-law sentence: the 2026-09-09 joint window found the Sun and the clusters do
                    not close that sector on a smoothed-density reading. The cell as it read before today:
                  </p>
                  <div style={{ marginTop: '0.3rem', opacity: 0.85 }}>
              <span>Refutations executed <em style={{ color: 'var(--color-text-muted)' }}>(tests that could have killed the idea &mdash; and the idea failed them)</em>: <strong style={{ color: '#ef4444' }}>6</strong> (5 on external data + 1 Bell/CHSH construction check){' '}
              <strong style={{ color: '#f59e0b' }}>— 6 executed tests collapse to 5 independent roots: 2 framework-specific mechanism roots + 1 unmeetable registration + 1 inherited from MOND + 1 Bell/CHSH construction check</strong>{' '}
              (<em>&ldquo;5 roots&rdquo; wording added 2026-09-10</em>: the four parts sum to five, not six, because TEST-09 and TEST-10 share the boost-ceiling root &mdash; stated below but not in the sum, and a graduate-physics reader took the mismatch as the headline over-advertising its own breadth. It does over-advertise breadth; the honest reading is <strong>six executed tests, five roots, two of them framework-specific</strong>. See also the open classification question on <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>: whether TEST-25 is really &ldquo;inherited,&rdquo; which if resolved against us makes it three framework-specific roots, not two.)&nbsp;
              (roots added to this lead 2026-08-10, split made explicit 2026-09-05 when three personas found 2 / 3&ndash;4 / 6 on different pages; the subtraction was already published on{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>{' '}
              and had never reached the scoreboard). TEST-09 and TEST-10 share one root (the boost
              ceiling); TEST-25 is inherited from Desmond, Hees &amp; Famaey 2024 and this site labels it
              non-discriminating; the CHSH local arm illustrates Bell&apos;s theorem and its two nonlocal arms are construction nulls, not a theorem about the substrate class (relabelled 2026-09-14); the
              environment null refuted a registered amplitude the framework&apos;s own mechanism puts
              ~10<sup>&minus;3</sup> dex below the kill bar. What survives as framework-specific: the
              boost ceiling and the γ=2 pin &mdash; and the second refutes a parameter that was never
              derived. Full list — BTFR slope (TEST-09, registered kill fired 2026-07-14: prediction 3.3σ from the data, kill line crossed by about 1σ), dwarf DM fractions (TEST-10, SPARC&apos;s maximum observed f<sub>DM</sub> = 0.927 demands a boost of 13.7 at face value (about 7.5 survives at 3σ once distance, inclination, M/L and gas are propagated) that no candidate cosmic ratio supplies, 2026-07-15 &mdash; lead corrected 2026-08-10 from &ldquo;69% of SPARC above the 68.5% ceiling,&rdquo; which holds only under the underived convention B<sub>max</sub> = 1/Ω<sub>m</sub>; under Ω<sub>m</sub>/Ω<sub>b</sub> ≈ 6.40 the SPARC median passes), environment null (registered run r²=0.0001 vs &gt;20% claim), RAR shape (γ=2, ΔBIC=+184 at frozen Υ, by point; conservative ≥+33; free-γ→MOND (Modified Newtonian Dynamics) &mdash; <em>target corrected 2026-09-08</em>: this kills the γ=2 pin in the <strong>acceleration-keyed</strong> realization the fit actually ran (C used as an implicit μ on g<sub>obs</sub>); the framework&apos;s stated <strong>density-keyed</strong> law C(ρ) is refuted separately &mdash; head-to-head on SPARC at ΔBIC +2843 with free γ, by the boost ceiling, and at the solar Oort limit &mdash; and its one registered per-object test (globular clusters, γ=2) came back a <em>fork</em>, not a kill; see <Link href="/honest-assessment#gc-fork" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>), Cassini/SPARC joint squeeze (TEST-25, 13.8σ fiducial on the calibrated footing, empty intersection between the SPARC-preferred γ and the Solar System bound), Bell/CHSH substrate test (Bet B1, refuted on both no-signaling arms) &mdash; the last two added 2026-07-30 after two simulated-visitor personas independently found them executed and badged Failed elsewhere on the site but missing from this count, with no stated reason</span>
                  </div>
                </details>
              </div>
              <span>Post-hoc retrodictions attempted <em style={{ color: 'var(--color-text-muted)' }}>(checking the idea against data that already existed)</em>: <strong style={{ color: '#f59e0b' }}>1 — underpowered</strong> (DESI (Dark Energy Spectroscopic Instrument) fσ₈ — on a mechanism withdrawn 2026-08-11, so no live growth reading differs from ΛCDM; as registered, disfavored 2.4σ on σ₈, but the fσ₈ criterion fell short of its own &gt;3σ bar and is not counted as a refutation; see <Link href="/honest-assessment#test04a" style={{ color: 'var(--color-accent-blue)' }}>TEST-04a</Link>)</span>
              <span>Withdrawn: <strong style={{ color: '#f59e0b' }}>1</strong> (BAO (Baryon Acoustic Oscillation) modulation)</span>
              <span>LLM-audit verdicts (an uncalibrated instrument, not data): <strong style={{ color: 'var(--color-text-secondary)' }}>0 of 9</strong> audited claims survive — the 6 demoted claims (only 2 confirmed to have carried a &ldquo;Validated&rdquo; badge; 5 now reparametrizations; the BTFR slope moved to the refutation column 2026-07-14) plus 3 swept later (<Link href="/honest-assessment#research-outputs" style={{ color: 'var(--color-accent-blue)' }}>Research Outputs</Link>). <strong>Who audited:</strong> LLM agents (the archive&apos;s AI research sessions and this site&apos;s AI tracks), not an outside domain expert &mdash; so this line is <em>instrument-uncalibrated</em>. The one calibration attempt (2026-05-22) was an in-distribution arm self-scored by one model that knew every answer, and it false-flagged 6/6 genuine discoveries under the literal rule; the out-of-distribution, post-cutoff, citation-stripped arm has never been run (<Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>details</Link>). Kept in a separate cell because the data-driven refutations above do not depend on it.{' '}
                <strong>So this count is not evidence against the claims.</strong> On the same scored items the audit gives
                J = 0 under the literal rule (it flags everything) and J = 1 under the steelmanned one, where the scorer&apos;s own
                novelty judgment, the step being calibrated, does all the discriminating. Under the first rule the audit has no
                power; under the second its power is assumed, not shown. The six executed refutations carry the
                verdict; this line does not add to it.
                <details><summary style={{ cursor: 'pointer' }}>Revision notes</summary>2026-09-23: the &ldquo;So this count is not evidence against the claims&rdquo; clause added after graduate-physics and researcher visitor
                personas both made the point. 2026-09-15: auditor named and the calibration statement corrected after a researcher visitor found /research-philosophy saying &ldquo;external domain-expert audit&rdquo; and &ldquo;the control was run&rdquo; while /for-researchers said it never was; the archive record shows LLM auditors and one self-scored in-distribution arm. The cell as it read before: &ldquo;Validated&rdquo; claims surviving audit: <strong style={{ color: 'var(--color-text-secondary)' }}>0 of 6</strong> — all demoted (current ledger: 5 reparametrizations; the sixth, the BTFR slope, moved to the refutation column 2026-07-14). Across <em>all</em> audited claims the canonical count is <strong>0 of 9</strong> (6 demoted claims, of which only 2 are confirmed to have carried a &ldquo;Validated&rdquo; badge, plus 3 swept later &mdash; see the <Link href="/honest-assessment#research-outputs" style={{ color: 'var(--color-accent-blue)' }}>Research Outputs</Link> section; this cell quoted only the 6-claim subtotal until 2026-09-08). Instrument-limited: the same audit false-flags 6/6 genuine discoveries as reparametrizations — kept in a separate cell from the data-driven refutations for that reason</details></span>
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)', marginLeft: 'auto', whiteSpace: 'nowrap' }}>Full ledger &rarr;</Link>
            </div>
            <p id="why-keep-reading" style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.6rem 0 0', scrollMarginTop: '5rem' }}>
              <strong id="alive-or-dead" style={{ scrollMarginTop: '5rem' }}>So is the idea alive or dead?</strong> As tested physics: dead as far as it has been tested — no prediction
              that differs from MOND or ΛCDM survived the tests run so far, and this site says so. As a public record of how you find that out
              honestly, it is alive and still being worked. As an ontology it is partly tested. Its own density substrate was run on Bell&apos;s
              test and reaches S = 1.85, below Bell&apos;s local bound of 2 (the bare local construction: 1.98), as Bell&apos;s theorem requires of any local model; loophole-free experiments exclude every such model (Giustina et al. 2015 at 11.5 standard deviations; Shalm et al. 2015; Hensen et al. 2015); substrates with hidden communication were never
              built (<Link href="/for-researchers#chsh" style={{ color: 'var(--color-accent-blue)' }}>details</Link>). Its other sharp commitment, a single absolute clock, is something instruments <em>have</em>{' '}
              looked at for twenty years (Lorentz-violation searches), and the framework owes an answer to a known
              naturalness problem there (<Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>,
              artifact 2). Its other novel bets are untested, several because they are not yet sharp enough to test.{' '}
              <strong>Why keep reading a theory with zero confirmed predictions?</strong>{' '}
              Because this is what testing an idea in public looks like &mdash; you get to watch a
              theory be taken apart honestly: which claims collapsed into known physics, which died
              against data, and what that rules out for <em>any</em> theory of the same shape. The
              autopsy is the product. In one sentence: the headline equation has no derived link to
              galaxy rotation at all &mdash; the fits on this site run on the standard machinery of
              MOND (Modified Newtonian Dynamics — a 40-year-old rival theory that tweaks gravity
              instead of adding dark matter), and everywhere the equation&apos;s own variants
              genuinely differed from MOND, the data killed them. What would count
              as a confirmation is a prediction that <em>differs</em> from MOND and &Lambda;CDM and
              wins; no test currently on the books can deliver that.
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', margin: '0.5rem 0 0' }}>
              <strong>One count the scoreboard doesn&apos;t capture:</strong> the &ldquo;6 refutations&rdquo; counts
              only tests <em>executed</em> against registered criteria. Separately, the framework&apos;s
              preferred-frame (absolute-time) sector is excluded at face value by <em>existing</em> precision
              measurements — by 15 to 27 orders of magnitude — unless a protection mechanism nobody has
              exhibited exists. The computation behind it is on <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link> — one-loop c<sub>μν</sub>&nbsp;~&nbsp;α/π&nbsp;&asymp;&nbsp;2&times;10<sup>&minus;3</sup> (15&ndash;27 orders above) against
              cavity bounds ≲10<sup>&minus;18</sup> and comagnetometer bounds ≲10<sup>&minus;29</sup>&ndash;10<sup>&minus;30</sup>. See{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
            </p>
            <details style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.3rem 0 0' }}>
              <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
              The &ldquo;6 refutations&rdquo; count read &ldquo;4&rdquo; until 2026-08-09 &mdash; the pre-recount number, stale here while the footer said 6.{' '}
              The preferred-frame range was corrected 2026-08-09 from &ldquo;11 to 28&rdquo; to 16&ndash;28 (the &ldquo;11&rdquo; had no derivation behind it), and on 2026-10-30 to 15&ndash;27 (α/π = 2.3&times;10<sup>&minus;3</sup>). A leftover sentence calling 16&ndash;28 &ldquo;the range the computation actually yields&rdquo; was removed 2026-11-06 (graduate simulated-visitor persona).
            </details>
          </section>

          {/* Research Activity — clearly labeled, secondary */}
          <section style={{ marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', marginBottom: '0.5rem' }}>
              Research Activity <span style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 400 }}>&mdash; process volume, not evidence</span>
            </div>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: '0 0 0.75rem' }}>
              The work that carries weight here is the tests coded against outside data with an outside answer key: SPARC
              rotation curves, KiDS-1000 weak lensing, DESI DR2 + CMB + supernovae, the Cassini Solar-System bound, and lunar laser
              ranging. Every verdict in the scoreboard above comes from those. The counts below measure how much work was done;
              the AI-to-AI session method that produced most of it is uncalibrated as a discovery method (on its one benchmark it flagged all six real discoveries along
              with the three reparametrizations: Youden&apos;s J = 0;{' '}
              <Link href="/research-philosophy" style={{ color: 'var(--color-accent-blue)' }}>Research Philosophy</Link>).
            </p>
            <div className="grid-3">
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-accent-violet)' }}>3,308</div>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>A2ACW research sessions</div>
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
                <details style={{ color: 'var(--color-text-muted)', fontSize: '0.7rem', marginTop: '0.3rem', lineHeight: 1.5, textAlign: 'left' }}>
                  <summary style={{ cursor: 'pointer' }}>Revision notes (history; not the current claim)</summary>
                  Corrected 2026-08-10 from &ldquo;14,760 (175 + 14,585).&rdquo; 14,585 is the{' '}
                  <em>registered</em> cross-match for TEST-03 &mdash; a test this site&apos;s own ledger
                  marks <strong>never run as registered</strong>. The definitive session analysed
                  N&nbsp;=&nbsp;14,435. The headline had been quoting the sample that wasn&apos;t
                  measured. Both figures were already flagged on{' '}
                  <Link href="/cdm-discrimination" style={{ color: 'var(--color-accent-blue)' }}>CDM Discrimination</Link>{' '}
                  and <Link href="/dark-matter" style={{ color: 'var(--color-accent-blue)' }}>Dark Matter</Link>;
                  the correction had not reached this tile.
                </details>
              </div>
            </div>
          </section>

          {/* What It Covers */}
          <section style={{ marginBottom: '3rem' }}>
            <h2>What Synchronism Covers</h2>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0 0 0.75rem' }}>
              Badges used in the cards below:{' '}
              <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>Reparametrization · Speculative · Failed</Link>
              {' '}(the three that appear on the cards below; the full set of nine is at the link)
              {' '}— text after a dash inside a badge (e.g. &ldquo;Speculative — Untestable as Stated&rdquo;) is a finding descriptor, not a separate badge — definitions on the <Link href="/honest-assessment#validation-badge-definitions" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment page</Link>.
              {' '}<span style={{ color: 'var(--color-text-muted)', fontSize: '0.85em' }}>("Validated" is deprecated; "Withdrawn" is an operational state, not a badge.)</span>
              <br />
              <strong>Reparametrization</strong>, this site&apos;s most common verdict, means:{' '}
              <em>equivalent to existing physics in different notation — the same math wearing a new costume, not new physics.</em>
            </div>
            <div className="grid-2">
              <Link href="/measurement-without-observers" className="card" style={{ textDecoration: 'none' }}>
                <h3 style={{ color: 'var(--color-accent-blue)' }}>Quantum Physics</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                  MRH (Markov Relevancy Horizon) crossing replaces wave function collapse. A reading of decoherence, not a new formula:
                  it has no rate parameter, so it cannot even be equivalent to decoherence theory (which has rates), and it makes no
                  prediction that differs from standard quantum mechanics. <em style={{ fontSize: '0.85em' }}>(This card read
                  &ldquo;Reparametrization&rdquo; and &ldquo;Born rule: equivalent to Zurek/Carroll-Sebens&rdquo; until 2026-10-23, a day after its
                  destination page went back to Speculative.)</em>
                </p>
                <span className="badge badge-speculative" title="A proposal without a test or a rate; not shown equivalent to existing physics">Speculative — No Rate Parameter</span>
              </Link>

              <Link href="/galaxy-rotation" className="card" style={{ textDecoration: 'none' }}>
                <h3 style={{ color: 'var(--color-accent-blue)' }}>Galaxies</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                  Why do outer stars orbit too fast? Keyed on density, the equation gives the wrong shape of rotation curve at every
                  calibration tried and loses to MOND on SPARC. Keyed on acceleration it fits, and is MOND&apos;s own formula.
                  The page opens with the plain version; new readers may prefer the Galaxy Curve Plotter first.
                  (The environment-scatter add-on failed on 141 SPARC galaxies against a 3D density map; the 14,610 above is a different
                  run, a qualitative curve match. The dark-matter mechanism carried a sign error on the Bullet Cluster.)
                </p>
                <span className="badge badge-failed" title="Prediction contradicted by data — kill criterion fired or claim demoted on audit">Failed — density-keyed</span>{' '}
                <span className="badge badge-reparametrization" title="Re-expresses known physics in new notation">Reparametrization — acceleration-keyed</span>
              </Link>

              <Link href="/gamma-boundary" className="card" style={{ textDecoration: 'none' }}>
                <h3 style={{ color: 'var(--color-accent-blue)' }}>Chemistry</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                  1,703 on the archive&apos;s chemistry &ldquo;phenomenon type&rdquo; counter (read at session #1,840 of a 2,671-session corpus; a counter, not a census) near the &#x03B3; &#x2248; 1 boundary. Sound velocity r = 0.982 (null-class: it is a post-hoc fit against a &#x03B3; proxy that contains the Debye temperature, and the &#x03B3; assignments behind it are unpublished; see the Chemistry Correlation Explorer).
                  Melting point prediction: 53% error. The 89% consistency rate reflects
                  restatements of the Debye model (about 86%) — not a Synchronism-unique prediction.
                </p>
                <span className="badge badge-reparametrization" title="Equivalent to existing physics in different notation — same math, not new physics">Reparametrization — Chemistry</span>
              </Link>

              <Link href="/hard-problem" className="card" style={{ textDecoration: 'none' }}>
                <h3 style={{ color: 'var(--color-accent-blue)' }}>Consciousness</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
                  Hard problem reframed; the proposed C &#x2248; 0.50 threshold is untestable as
                  stated &mdash; no procedure maps any measurement onto the C-axis, and the one
                  empirical test cited for it (gnosis-research Session 63) measured a different
                  variable. D, S, and f in C = f(&#x03B3;, D, S) are not yet operationally
                  defined &mdash; this is a typed signature, not a tested equation.
                  (A &ldquo;C &#x2248; 0.64 also rejected at p &lt; 0.0001&rdquo; claim previously
                  shown here had no source and was removed 2026-07-08.)
                </p>
                <span className="badge badge-speculative" title="Interpretive claim with no operational test as stated — the parent reframing is unfalsifiable; no calibration maps any measurement to C, so the threshold cannot currently be tested">Speculative — Untestable as Stated</span>
              </Link>
            </div>
          </section>

          {/* What Synchronism Is Not — featured */}
          <section style={{ marginBottom: '2rem' }}>
            <Link href="/what-synchronism-is-not" style={{ textDecoration: 'none', display: 'block' }}>
              <div className="card" style={{
                border: '1px solid rgba(16,185,129,0.4)',
                background: 'rgba(16,185,129,0.06)',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
              }}>
                <div>
                  <div style={{ fontWeight: 600, color: '#10b981', marginBottom: '0.2rem' }}>What Synchronism Is Not</div>
                  <div style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>
                    The fastest way to calibrate expectations — plain language, no equations, no hype.
                    Start here if you want the honest version before the interesting version.
                  </div>
                </div>
                <div style={{ color: '#10b981', fontSize: '0.85rem', whiteSpace: 'nowrap', marginLeft: 'auto' }}>Read it &rarr;</div>
              </div>
            </Link>
          </section>

          {/* Guided Path */}
          <section style={{ marginBottom: '3rem' }}>
            <h2 id="where-to-start" style={{ scrollMarginTop: '5rem' }}>Where to Start</h2>
            <div className="grid-3">
              <Link href="/why-synchronism" className="card" style={{ textDecoration: 'none' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{beginnerLabel('/why-synchronism')}</div>
                <h3>Why Synchronism?</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>The question that started it all</p>
              </Link>
              <Link href="/first-encounter" className="card" style={{ textDecoration: 'none' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{beginnerLabel('/first-encounter')}</div>
                <h3>First Encounter</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>10-minute guided introduction</p>
              </Link>
              <Link href="/galaxy-plotter" className="card" style={{ textDecoration: 'none' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>{beginnerLabel('/galaxy-plotter')}</div>
                <h3>Galaxy Curve Plotter</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>See the dark-matter problem in real data, and watch the formula lose to MOND</p>
              </Link>
              <Link href="/test-catalog" className="card" style={{ textDecoration: 'none' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Deep dive &middot; Advanced Path step 8 of 8</div>
                <h3>Test Roadmap</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>26 tests (24 registry + 2 later): what would break this?</p>
              </Link>
              <Link href="/research-philosophy" className="card" style={{ textDecoration: 'none' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Methodology Track step 1 of 6</div>
                <h3>Research Philosophy</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>How we work, why we document failures</p>
              </Link>
              <Link href="/honest-assessment" className="card" style={{ textDecoration: 'none' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '0.25rem' }}>Shortcut &middot; also Beginner Path step 5 of 5</div>
                <h3>Honest Assessment</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>What works, what failed, what&apos;s unknown</p>
              </Link>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.75rem' }}>
              The Beginner Path continues past step 3 with{' '}
              <Link href="/what-synchronism-is-not" style={{ color: 'var(--color-accent-blue)' }}>What Synchronism Is Not</Link> (step 4),{' '}
              <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link> (step 5), with the{' '}
              <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary</Link> as a companion to look terms up in along the way —{' '}
              <Link href="/learning-paths" style={{ color: 'var(--color-accent-blue)' }}>Learning Paths &rarr; Beginner</Link> is the canonical route.
            </p>
          </section>
        </>
      ) : (
        /* Explore All - Navigation Grid */
        <section>
          <div className="grid-2">
            {Object.entries(navigationTree).map(([category, pages]) => (
              <div key={category} className="card">
                <h3 style={{ color: 'var(--color-accent-violet)', marginBottom: '1rem' }}>{category}</h3>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {pages.map(page => (
                    <li key={page.href} style={{ marginBottom: '0.5rem' }}>
                      <Link
                        href={page.href}
                        style={{
                          display: 'block',
                          padding: '0.375rem 0.5rem',
                          borderRadius: '6px',
                          color: 'var(--color-text-secondary)',
                          fontSize: '0.9rem',
                          transition: 'background 0.15s ease',
                        }}
                      >
                        <span style={{ fontWeight: 500, color: 'var(--color-text-primary)' }}>{page.title}</span>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginLeft: '0.5rem' }}>
                          {page.desc}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
