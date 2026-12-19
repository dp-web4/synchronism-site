// Single source of truth for learning-path definitions.
// Consumed by /learning-paths (the index) and by PathNav (per-page step navigation).
// Added 2026-07-18: two visitor personas independently found that no path could be
// followed end-to-end from its own page chrome (step indicators and Next buttons each
// existed on some pages but never both). PathNav derives both from this data.

export interface PathStep {
  title: string;
  href: string;
  /** Rough per-step reading time at ~200 wpm, measured from rendered prose
   *  (added 2026-09-10). A casual-reader persona followed the Beginner path
   *  believing "~30 min" and hit a ~16,300-word page at step 5 with no warning:
   *  an honest-by-mission site publishing a time estimate that is off by 3x is
   *  a credibility cost out of all proportion to the fix. */
  time?: string;
  /** Time if the reader stops where the page itself says they can (measured 2026-12-16 at ~200 wpm from text visible on a
   *  phone with folds closed). Shown on /learning-paths instead of `time`; the landing hero still uses `time` (its wording is dp's). */
  short?: string;
  /** Optional in-page anchor the learning-paths index links to (PathNav still matches by href). */
  anchor?: string;
}

export interface LearningPath {
  name: string;
  desc: string;
  color: string;
  kind: 'difficulty' | 'domain';
  /** Rough end-to-end reading time, shown on the index (visitor request 2026-07-24:
   *  the landing page promised "~30 min" but the paths page showed no estimates). */
  timeEstimate?: string;
  steps: PathStep[];
}

export const learningPaths: LearningPath[] = [
  {
    name: 'Beginner',
    timeEstimate: '~15 min if you stop where each page says you can; about 37 min if you read each page in full (the figure on the home page)',
    desc: 'No physics background needed. Plain language, core concepts only. Keep the Glossary open alongside for any word you trip on. Step 5 (Honest Assessment) is the site\'s long audit page — on this path, read its "If you read nothing else" box and stop there; the full read (over 30,000 words, about 2 hours on its own) is for when you want the evidence rather than the verdict.',
    color: '#10b981',
    kind: 'difficulty',
    steps: [
      { title: 'Why Synchronism?', href: '/why-synchronism', time: '~8 min; the technical fold is optional', short: '~2 min to the stop line; ~8 min with the technical fold (the figure on the home page button)' },
      { title: 'First Encounter', href: '/first-encounter', time: '~6 min', short: '~6 min' },
      { title: 'Galaxy Curve Plotter', href: '/galaxy-plotter', time: '~6 min: read the green "three things" box at the top, then pick a galaxy', short: '~4 min: read the green "three things" box at the top, then pick a galaxy' },
      { title: 'What Synchronism Is Not', href: '/what-synchronism-is-not', time: '~9 min', short: '~1 min: the box at the top is enough' },
      { title: 'Honest Assessment', href: '/honest-assessment', anchor: 'if-you-read-nothing-else', time: '~4 min: the "If you read nothing else" box (the stop on this path); full page over 30,000 words, about 2 hours, optional', short: '~2 min: the "If you read nothing else" box (the stop on this path); the full page, over 30,000 words, is optional' },
    ],
  },
  {
    name: 'Intermediate',
    timeEstimate: '~1 hour 40 min',
    desc: 'Undergrad science background. Equations with explanations, key results.',
    color: 'var(--color-accent-blue)',
    kind: 'difficulty',
    steps: [
      { title: 'The Core Idea', href: '/core-idea' },
      { title: 'The Coherence Function', href: '/coherence-function' },
      { title: 'The γ Parameter', href: '/gamma-parameter' },
      { title: 'Dark Matter Reframed', href: '/dark-matter' },
      { title: 'Galaxy Rotation Curves', href: '/galaxy-rotation' },
      { title: 'The γ ≈ 1 Band', href: '/gamma-boundary' },
      { title: 'The Hard Problem: A Proposed Reframing', href: '/hard-problem' },
      { title: 'How We Handle Failure', href: '/handling-failure' },
    ],
  },
  {
    name: 'Advanced',
    timeEstimate: '~2 hours',
    desc: 'Grad-level audit: what was claimed, what turned out to be known physics, what failed.',
    color: 'var(--color-accent-violet)',
    kind: 'difficulty',
    steps: [
      { title: 'Where the Parameters Come From', href: '/parameter-derivations' },
      { title: 'Compression Action', href: '/compression-action' },
      { title: 'Relation to MOND', href: '/mond-unification' },
      { title: 'Dark Energy & DESI', href: '/dark-energy' },
      { title: 'Superconductivity (η)', href: '/superconductivity' },
      { title: 'Born Rule: An Equivalent Formulation', href: '/born-rule' },
      { title: 'Falsifiability', href: '/falsifiability' },
      { title: 'Test Roadmap (26 tests: 24 in the original registry + 2 added later)', href: '/test-catalog' },
    ],
  },
  {
    name: 'Physics Track',
    timeEstimate: '~1 hour 45 min',
    desc: 'Quantum → galaxies → predictions',
    color: '#38bdf8',
    kind: 'domain',
    steps: [
      { title: 'The Coherence Function', href: '/coherence-function' },
      { title: 'MRH: Markov Relevancy Horizon', href: '/mrh' },
      { title: 'Measurement Without Observers', href: '/measurement-without-observers' },
      { title: 'Dark Matter Reframed', href: '/dark-matter' },
      { title: 'Galaxy Rotation Curves', href: '/galaxy-rotation' },
      { title: 'Relation to MOND', href: '/mond-unification' },
      { title: 'Quantum Predictions', href: '/quantum-predictions' },
    ],
  },
  {
    name: 'Chemistry Track',
    timeEstimate: '~25 min',
    desc: 'The γ ≈ 1 band → correlations → limitations',
    color: '#22c55e',
    kind: 'domain',
    steps: [
      { title: 'The γ Parameter', href: '/gamma-parameter' },
      { title: 'γ Regimes: Crossovers, Not Phase Transitions', href: '/gamma-regimes' },
      { title: 'The γ ≈ 1 Band', href: '/gamma-boundary' },
      { title: 'Sound Velocity', href: '/sound-velocity' },
      { title: 'Superconductivity', href: '/superconductivity' },
      { title: 'Chemistry Limitations', href: '/chemistry-limitations' },
    ],
  },
  {
    name: 'Philosophy Track',
    timeEstimate: '~30 min',
    desc: 'Consciousness → free will → identity',
    color: '#a78bfa',
    kind: 'domain',
    steps: [
      { title: 'The Core Idea', href: '/core-idea' },
      { title: 'The Hard Problem: A Proposed Reframing', href: '/hard-problem' },
      { title: 'Consciousness Threshold', href: '/consciousness-threshold' },
      { title: 'Qualia as Coherence', href: '/qualia-coherence' },
      { title: 'Free Will', href: '/free-will' },
      { title: 'Identity', href: '/identity' },
      { title: 'Consciousness Predictions', href: '/consciousness-predictions' },
    ],
  },
  {
    name: 'Methodology Track',
    timeEstimate: '~50 min with step 6\'s summary box only; add about 2 hours for that page in full',
    desc: 'How the research was done → how we handle failure',
    color: '#f59e0b',
    kind: 'domain',
    steps: [
      { title: 'Research Philosophy', href: '/research-philosophy' },
      { title: 'A2ACW Protocol', href: '/a2acw' },
      { title: 'Autonomous Research', href: '/autonomous-research' },
      { title: 'How We Handle Failure', href: '/handling-failure' },
      { title: 'Falsifiability', href: '/falsifiability' },
      { title: 'Honest Assessment', href: '/honest-assessment', anchor: 'if-you-read-nothing-else' },
    ],
  },
];

export interface PathMembership {
  path: LearningPath;
  stepIndex: number; // 0-based
}

export function getPathMemberships(currentPath: string): PathMembership[] {
  const memberships: PathMembership[] = [];
  for (const path of learningPaths) {
    const idx = path.steps.findIndex(s => s.href === currentPath);
    if (idx !== -1) memberships.push({ path, stepIndex: idx });
  }
  return memberships;
}
