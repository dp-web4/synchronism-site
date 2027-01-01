import Link from 'next/link';
import MovedAnchors from '@/components/MovedAnchors';
import { learningPaths } from '@/lib/paths';

// Landing step labels are computed from the path list (2026-10-09: two visitor personas
// found hard-coded "Step 1 of 6" labels on a 5-step path, and a card still pointing at a
// page that left the path on 10-08).
const BEGINNER_STEPS = learningPaths.find(p => p.name === 'Beginner')!.steps;
const beginnerLabel = (href: string) =>
  `Beginner Path · Step ${BEGINNER_STEPS.findIndex(s => s.href === href) + 1} of ${BEGINNER_STEPS.length}`;

export default function Home() {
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

      {/* Hero (rewritten for human readers, dp 2026-12-05). dp: the earlier hero "grabs the visiting mind and
          leads it to a destination, optimizing efficiency"; it "targets how AI think more than how humans do, and
          can feel rough to many/most humans". It had grown by accretion: each simulated-visitor pass added the
          caveat it missed, in the place readers look first. Keep this one short: the question, the story in
          plain words, who did the work, where to go. Every detail it used to carry is further down the page
          (scoreboard, #alive-or-dead, #bell-and-clock, #not-quantum-coherence); link to it, don't pull it back up. */}
      <section style={{ marginBottom: '3rem', maxWidth: '68ch' }}>
        <p className="eyebrow">An open research notebook, not a theory of everything</p>
        <h1 className="hero-title">
          How does coherence enable emergence across scales?
        </h1>
        <p className="hero-subtitle">
          Water freezes into ice. Cells become bodies. People become cities. Again and again, simple parts
          start acting together, and what they form then shapes the parts. Synchronism asks whether that
          is one process, at every scale, and how it works.
        </p>
        <p className="hero-subtitle">
          We tried one specific answer: a single equation that scores how much the parts of any system act
          together, from an atom to a galaxy. Then we tested it against real data. It did not hold. Where it
          fit, it turned out to be existing physics in new notation.
        </p>
        <p className="hero-subtitle">
          This site is the notebook: what we tried, what failed, and what is still open.{' '}
          <a href="#alive-or-dead" style={{ color: 'var(--color-accent-blue)' }}>Is the idea alive or dead?</a>
        </p>
        <p style={{ marginTop: '1rem', color: 'var(--color-text-secondary)', fontSize: '0.92rem' }}>
          How it is made: the research is done by AI agents, with one person (dp) setting direction.
          No journal or outside physicist has reviewed it.
        </p>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', flexWrap: 'wrap' }}>
          {/* One primary start (2026-10-13): the hero button went to /first-encounter while the nav's Start Here and the
              Beginner Path both start at step 1; two personas could not tell which was the real start. Labels come from paths.ts. */}
          <Link href={learningPaths[0].steps[0].href} className="btn-primary">
            Start here: {learningPaths[0].steps[0].title} ({learningPaths[0].steps[0].time})
          </Link>
          <Link href="/honest-assessment" className="btn-secondary">
            See what failed
          </Link>
        </div>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.9rem', lineHeight: 1.7 }}>
          No physics background? The <Link href="/why-synchronism" style={{ color: 'var(--color-accent-green, #10b981)' }}>Beginner Path</Link> takes
          about 37 minutes, and explains each idea in plain words as it comes up.
          <br />
          Physicist? Start with <Link href="/key-claims" style={{ color: 'var(--color-accent-blue)' }}>Key Claims</Link> or
          the <Link href="/honest-assessment" style={{ color: 'var(--color-accent-blue)' }}>Honest Assessment</Link>.
          <br />
          Researcher? Try the <Link href="/tier-1-existing" style={{ color: 'var(--color-accent-blue)' }}>Tier 1 tests</Link> or <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>For Researchers</Link>.
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>
          The formulas and scoreboard further down are there for checking the work. You don&apos;t need them to
          follow the story. If a word stops you, the glossary has{' '}
          <Link href="/glossary#start-with-ten" style={{ color: '#10b981' }}>ten words to learn first</Link>.
        </p>
      </section>

      {/* The proposed answer to the hero's question (2026-12-05). It sits after the hero, so the founder's note
          is followed directly by the hero, as CLAUDE.md "Site Culture" describes, and the page's h1 comes first. */}
      <section id="hypothesis" className="card" aria-label="The emergence hypothesis" style={{ marginBottom: '2rem', maxWidth: '75ch', scrollMarginTop: '5rem' }}>
        <h2 className="eyebrow" style={{ fontWeight: 400, margin: '0 0 0.5rem', lineHeight: 1.4 }}>The hypothesis behind the question</h2>
        <p>
          When water freezes, each molecule only responds to its neighbours. But some arrangements are more likely to last than
          others, and once enough molecules settle into one, the crystal limits what the next molecule can do. The hypothesis is
          that this loop is general: parts lean toward some behaviours over others (a local preference), what holds together becomes something new, and
          that new thing changes what its parts do next. <strong>Coherence enables emergence, and emergence feeds back into
          coherence.</strong> For ice, <Link href="/for-researchers/front-page-question#prior-art" style={{ color: 'var(--color-accent-blue)' }}>textbook physics already says all of this</Link>. Whether it adds anything elsewhere is open.
        </p>
        <p>
          “Preference” means some behaviours are more likely, not that anything wants them.
          This is a <strong>research hypothesis, not a demonstrated law.</strong> The equation was one attempt to make it
          exact. That attempt failed, and the failures stay on this site.
        </p>
      </section>

      {/* Plain-language framing first */}
      <section style={{ marginBottom: '1.5rem', maxWidth: '65ch' }}>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.7 }}>
          A marching band moving in lockstep: high coherence. A crowd wandering in a plaza: low coherence. That is the idea.
          The equation we tried does not measure it. It sees only crowding: a packed train would score high, and a band spread
          over a field would not. Its claim was that one number, <strong>C</strong>, from 0 to 1, says how collectively any system
          behaves, from the thin gas between galaxies (near 0) to the inside of a neutron star (near 1).
        </p>
        <div id="not-quantum-coherence" style={{ scrollMarginTop: '5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0.75rem 0 0', padding: '0.5rem 0.75rem', background: 'rgba(56,189,248,0.06)', borderLeft: '2px solid rgba(56,189,248,0.4)', borderRadius: '0.25rem' }}>
          <strong>Not the quantum coherence you&apos;ve heard of.</strong> This C is a different quantity: not the same
          one and not its opposite (<Link href="/honest-assessment#coherence-meaning" style={{ color: 'var(--color-accent-blue)' }}>what &ldquo;coherence&rdquo; means here</Link>).
        </div>
        {/* 2026-12-09: the hero's "alive or dead?" link lands here, above the divider, in plain words. It used to land
            in the scoreboard, 26,000 px down a phone, inside the zone marked for checkers. Paid for by cutting the box above
            to one sentence. Keep this to three sentences; the checker's version is /scoreboard#alive-or-dead-detail. */}
        <p id="alive-or-dead" style={{ scrollMarginTop: '5rem', color: 'var(--color-text-secondary)', fontSize: '1rem', lineHeight: 1.7, margin: '1.25rem 0 0' }}>
          <strong>Is the idea alive or dead?</strong> The equation is dead: where it could be tested it failed, and where it
          fit it was physics people already had. The question at the top of this page is open, but as worded it only says
          what <em>can</em> happen, so no test can yet tell it apart from ordinary physics. The next step is to make it say
          something that could turn out wrong (<Link href="/scoreboard#alive-or-dead-detail" style={{ color: 'var(--color-accent-blue)' }}>the longer answer, for checkers</Link>).
        </p>
      </section>

      {/* Until 2027-01-01 the scoreboard, the equation card, the counts and a second site map followed here (about 20 phone
          screens). They are on /scoreboard. Keep this page short: route readers, don't host the audit. */}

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
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>A guided walk, starting with ice</p>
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

      <section id="checking-the-work" className="card" style={{ margin: '0 0 2rem', maxWidth: '75ch', scrollMarginTop: '5rem' }}>
        <h2 style={{ fontSize: '1.15rem', margin: '0 0 0.6rem' }}>For people checking the work</h2>
        <div className="equation" style={{ fontSize: '1.15rem', margin: '0 0 0.6rem' }}>
          C(&#x03C1;) = tanh(&#x03B3; &middot; ln(&#x03C1;/&#x03C1;<sub>crit</sub> + 1))
        </div>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: '0.92rem', lineHeight: 1.65, margin: '0 0 0.75rem', paddingLeft: '1.2rem' }}>
          <li>New predictions confirmed: <strong>0</strong>. Refutations: <strong style={{ color: '#ef4444' }}>6</strong> (4&ndash;8 under{' '}
            <Link href="/count-rules" style={{ color: 'var(--color-accent-blue)' }}>other counting rules</Link>).</li>
          <li>Keyed on density, this equation loses to MOND on galaxy rotation. Keyed on acceleration it fits, and it <em>is</em> a form of MOND.</li>
          <li>Its dark-energy version is the standard cosmological constant, or it is excluded.</li>
          <li>No prediction that differs from known physics is still alive.</li>
        </ul>
        <p style={{ fontSize: '0.92rem', margin: '0 0 0.5rem' }}>
          <Link href="/scoreboard" style={{ color: 'var(--color-accent-blue)' }}>Scoreboard, piece by piece &rarr;</Link>{' '}&nbsp;
          <Link href="/for-researchers" style={{ color: 'var(--color-accent-blue)' }}>Results for researchers &rarr;</Link>{' '}&nbsp;
          <Link href="/all-pages" style={{ color: 'var(--color-accent-blue)' }}>All pages &rarr;</Link>
        </p>
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.82rem', margin: 0 }}>
          <strong>News:</strong> outside groups have begun testing gravity on wide star pairs with the new Gaia catalogue (DR4).{' '}
          <Link href="/wide-binaries#dr4-at-a-glance" style={{ color: 'var(--color-accent-blue)' }}>What they report, and what it means here</Link>.
        </p>
      </section>
      <MovedAnchors />
    </>
  );
}
