export interface NavItem {
  title: string;
  href: string;
  desc: string;
  prerequisites?: string[];
  related?: string[];
  keywords?: string[];
}

export interface NavigationTree {
  [category: string]: NavItem[];
}

export const navigationTree: NavigationTree = {
  // Renamed 'Getting Started' -> 'Start Here' on 2026-09-10: the top nav said one and the
  // breadcrumb said the other, and a technical-writer persona read them as two sections.
  // 'Start Here' wins because it is the label a reader meets first.
  'Start Here': [
    {
      title: 'Why Synchronism?',
      href: '/why-synchronism',
      desc: 'The question before the answer',
      keywords: ['why', 'introduction', 'start', 'begin', 'beginning', 'how do i start', 'where do i start', 'new here', 'motivation', 'overview', 'whirlpool', 'stream', 'swirl'],
      related: ['/first-encounter', '/core-idea', '/honest-assessment', '/key-claims'],
    },
    {
      title: 'First Encounter',
      href: '/first-encounter',
      desc: 'A guided walk through the idea and the equation, starting with ice',
      keywords: ['ice', 'water', 'freezing', 'crystal', 'marching band', 'emergence', 'tutorial', 'beginner', 'start', 'guided', 'introduction'],
      related: ['/why-synchronism', '/core-idea', '/learning-paths'],
    },
    {
      title: 'Fundamentals',
      href: '/fundamentals',
      desc: 'The four foundations — everything else flows from these',
      keywords: ['fundamentals', 'foundations', 'intent', 'reification', 'saturation', 'grid', 'axioms'],
      related: ['/core-idea', '/why-synchronism', '/two-reframes', '/what-synchronism-is-not'],
    },
    {
      title: 'The Core Idea',
      href: '/core-idea',
      desc: 'The one-equation attempt, and where it failed',
      keywords: ['overview', 'summary', 'equation', 'core', 'idea'],
      related: ['/fundamentals', '/coherence-function', '/gamma-parameter', '/scale-invariance'],
    },
    {
      title: 'Learning Paths',
      href: '/learning-paths',
      desc: 'Choose by level (Beginner → Advanced) or by topic (Physics, Chemistry, Philosophy, Methodology)',
      keywords: ['guide', 'pathway', 'curriculum', 'track'],
      related: ['/first-encounter', '/glossary'],
    },
    {
      title: 'Glossary',
      href: '/glossary',
      desc: 'Terms and definitions',
      keywords: ['terms', 'definitions', 'vocabulary', 'glossary'],
      related: ['/core-idea', '/learning-paths'],
    },
    {
      title: 'What Synchronism Is Not',
      href: '/what-synchronism-is-not',
      desc: 'Scope boundaries: not a TOE, not peer-reviewed, not original physics',
      keywords: ['scope', 'boundaries', 'not', 'limitations', 'overclaim', 'honest'],
      related: ['/honest-assessment', '/research-philosophy', '/why-synchronism'],
    },
    {
      title: 'Honest Assessment',
      href: '/honest-assessment',
      desc: 'What works, what failed, what we don\'t know',
      keywords: ['refutation', 'refuted', 'decision', 'scoreboard', 'honest', 'failures', 'limitations', 'status', 'assessment', 'transparency'],
      related: ['/test-record', '/open-tensions', '/why-synchronism', '/research-philosophy', '/what-synchronism-is-not'],
    },
    {
      title: 'Scoreboard',
      href: '/scoreboard',
      desc: 'Each piece of the framework and how it did against data, plus the counts',
      keywords: ['scoreboard', 'status', 'results', 'count', 'refutations', 'sector', 'Excluded', 'Is MOND', 'abbreviations'],
      related: ['/honest-assessment', '/count-rules', '/test-record', '/for-researchers'],
    },
    {
      title: 'Test Record',
      href: '/test-record',
      desc: 'Every test that was run and what failed, in full: the detail behind Honest Assessment',
      keywords: ['refutation', 'refuted', 'failed test', 'tested', 'failed', 'failures', 'results', 'globular clusters', 'TEST-04a', 'gc-fork'],
      related: ['/honest-assessment', '/open-tensions', '/tier-1-existing', '/test-catalog'],
    },
    {
      title: 'How the 6 Is Counted, and What Is Undecided',
      href: '/count-rules',
      desc: 'The counting rules behind the 6 refutations (4 to 8 under others), and the decisions waiting on the project lead',
      keywords: ['count', 'counting rule', 'refutations', 'range', 'pending decisions', 'project lead', 'undecided', 'ledger'],
      related: ['/honest-assessment', '/test-record', '/open-tensions'],
    },
    {
      title: 'Open Tensions',
      href: '/open-tensions',
      desc: 'Where the framework strains, what is untested, and the problems it inherits from MOND',
      keywords: ['tensions', 'untested', 'Hubble tension', 'H0', 'landscape', 'inherited problems', 'research outputs'],
      related: ['/honest-assessment', '/test-record', '/dark-energy', '/mond-unification'],
    },
    {
      title: 'Key Claims',
      href: '/key-claims',
      desc: '3 claims where Synchronism proposes something new: one failed, two that cannot yet be tested',
      keywords: ['key', 'claims', 'novel', 'predictions', 'needle', 'new', 'original'],
      related: ['/why-synchronism', '/honest-assessment', '/quantum-predictions', '/consciousness-threshold', '/free-will', '/test-catalog'],
    },
    {
      title: 'Entity Criterion',
      href: '/entity-criterion',
      desc: 'Γ < m: demoted 2026-05-20 — standard narrow-width condition (Breit-Wigner), novel survivors now 0',
      keywords: ['entity', 'criterion', 'gamma', 'mass', 'decay', 'PDG', 'resonance', 'novel', 'prediction'],
      related: ['/key-claims', '/honest-assessment', '/quantum-predictions'],
    },
  ],

  'Core Theory': [
    {
      title: 'Presence (ρ)',
      href: '/presence',
      desc: 'ρ: compatible structural elements within the MRH — the universal input',
      keywords: ['presence', 'density', 'rho', 'input', 'compatible', 'MRH', 'structural'],
      related: ['/coherence-function', '/mrh', '/critical-density'],
    },
    {
      title: 'The Coherence Function',
      href: '/coherence-function',
      desc: 'C(\u03C1) = tanh(\u03B3 ln(\u03C1/\u03C1_crit + 1))',
      keywords: ['coherence', 'function', 'equation', 'tanh', 'density', 'C(rho)'],
      related: ['/gamma-parameter', '/critical-density', '/gamma-regimes'],
    },
    {
      title: 'The \u03B3 Parameter',
      href: '/gamma-parameter',
      desc: '\u03B3 = 2/\u221AN_corr \u2014 the proposed derivation and why it did not survive testing',
      keywords: ['gamma', 'parameter', 'correlation', 'N_corr', 'derivation'],
      prerequisites: ['/coherence-function'],
      related: ['/critical-density', '/scale-invariance', '/gamma-regimes'],
    },
    {
      title: 'Reference Density (\u03C1_crit)',
      href: '/critical-density',
      desc: '\u03C1_crit = 0.028\u00B7V^0.5 in the archive: where C(\u03C1) bends, a reference density, not a transition point',
      keywords: ['density', 'critical', 'rho_crit', 'transition', 'threshold'],
      prerequisites: ['/coherence-function'],
      related: ['/gamma-parameter', '/parameter-derivations'],
    },
    {
      title: 'Where the Parameters Come From',
      href: '/parameter-derivations',
      desc: 'Status of every parameter: motivated choices, dimensional fits, reparametrizations',
      keywords: ['derivation', 'first principles', 'parameters', 'A', 'a0'],
      prerequisites: ['/coherence-function', '/gamma-parameter', '/critical-density'],
      related: ['/mond-unification', '/equation-walkthrough'],
    },
    {
      title: 'Compression Action',
      href: '/compression-action',
      desc: 'Alternative \u03BE formulation: topology + geometry + dynamics',
      keywords: ['compression', 'action', 'xi', 'alternative', 'formulation'],
      prerequisites: ['/coherence-function'],
      related: ['/parameter-derivations', '/scale-invariance'],
    },
    {
      title: 'γ Regimes: Crossovers, Not Phase Transitions',
      href: '/gamma-regimes',
      desc: '\u03B3 > 1.4, 0.6\u20131.4 (\u2248 1), < 0.6 regimes \u2014 smooth crossovers in C(\u03C1), not phase transitions',
      keywords: ['phase', 'transition', 'regime', 'quantum', 'classical', 'boundary'],
      prerequisites: ['/gamma-parameter'],
      related: ['/gamma-boundary', '/chemistry-phase-transitions', '/crossover-regime-visualizer'],
    },
    {
      title: 'Scale Invariance',
      href: '/scale-invariance',
      desc: 'The Planck-to-cosmic claim, and why one tanh-of-log switch saturates within ~2 decades',
      keywords: ['scale', 'invariance', 'Planck', 'cosmic', 'orders of magnitude', 'universal'],
      prerequisites: ['/gamma-parameter'],
      related: ['/scale-navigator', '/one-equation'],
    },
    {
      title: 'MRH: Markov Relevancy Horizon',
      href: '/mrh',
      desc: 'The neighbourhood that matters to a thing: past its edge, the rest of the world can be ignored',
      keywords: ['MRH', 'Markov', 'relevancy', 'horizon', 'causal', 'boundary', 'decoherence'],
      prerequisites: ['/coherence-function'],
      related: ['/measurement-without-observers', '/cosmic-horizons', '/decoherence-mrh'],
    },
  ],

  'Quantum Physics': [
    {
      title: 'Two Reframes',
      href: '/two-reframes',
      desc: 'CRT and pendulum clock: how Synchronism sees physics differently',
      keywords: ['CRT', 'pendulum', 'reframe', 'analogy', 'synchronization', 'observer', 'heliocentrism', 'raster', 'entanglement'],
      related: ['/measurement-without-observers', '/observer-problem', '/first-encounter', '/entanglement-coherence'],
    },
    {
      title: 'Measurement Without Observers',
      href: '/measurement-without-observers',
      desc: 'MRH crossing replaces wave function collapse',
      keywords: ['measurement', 'observer', 'collapse', 'MRH', 'quantum', 'decoherence'],
      prerequisites: ['/two-reframes', '/mrh', '/coherence-function'],
      related: ['/observer-problem', '/decoherence-mrh', '/wave-function', '/two-reframes'],
    },
    {
      title: 'The Observer Problem',
      href: '/observer-problem',
      desc: 'Geocentrism analogy: removing the privileged frame',
      keywords: ['observer', 'geocentrism', 'heliocentrism', 'privileged', 'frame'],
      prerequisites: ['/measurement-without-observers'],
      related: ['/wave-function', '/born-rule'],
    },
    {
      title: 'Entanglement as Coherence',
      href: '/entanglement-coherence',
      desc: 'Non-local correlations from shared \u03B3',
      keywords: ['entanglement', 'coherence', 'non-local', 'correlation', 'EPR', 'Bell'],
      prerequisites: ['/gamma-parameter', '/measurement-without-observers'],
      related: ['/born-rule', '/quantum-predictions'],
    },
    {
      title: 'Born Rule: An Equivalent Formulation',
      href: '/born-rule',
      desc: 'Restates the Born rule; assumes the answer in one step, so not a derivation',
      keywords: ['Born', 'rule', 'probability', 'derivation', 'conservation'],
      prerequisites: ['/coherence-function', '/measurement-without-observers'],
      related: ['/quantum-computing', '/entanglement-coherence'],
    },
    {
      title: 'Quantum Computing',
      href: '/quantum-computing',
      desc: 'Gates as coherence operations, speedup as coherent parallelism',
      keywords: ['quantum', 'computing', 'gates', 'speedup', 'coherent', 'parallelism'],
      prerequisites: ['/born-rule'],
      related: ['/quantum-predictions', '/entanglement-coherence'],
    },
    {
      title: 'Wave Function Interpretation',
      href: '/wave-function',
      desc: 'What \u03C8 means in Synchronism',
      keywords: ['wave', 'function', 'psi', 'interpretation', 'meaning'],
      prerequisites: ['/measurement-without-observers'],
      related: ['/observer-problem', '/born-rule'],
    },
    {
      title: 'Decoherence at the MRH',
      href: '/decoherence-mrh',
      desc: 'Why classical emerges from quantum',
      keywords: ['decoherence', 'classical', 'quantum', 'emergence', 'MRH', 'boundary'],
      prerequisites: ['/mrh', '/measurement-without-observers'],
      related: ['/gamma-regimes', '/cosmic-horizons'],
    },
    {
      title: 'Quantum Predictions',
      href: '/quantum-predictions',
      desc: 'Two formulas that restate known physics, and 6 protocols (1 run, 1 closed)',
      keywords: ['predictions', 'testable', 'protocols', 'experiments', 'quantum', 'decoherence', 'Bell'],
      prerequisites: ['/measurement-without-observers'],
      related: ['/test-catalog', '/tier-2-pilots', '/key-claims', '/decoherence-mrh'],
    },
  ],

  'Cosmology': [
    {
      title: 'Dark Matter Reframed',
      href: '/dark-matter',
      desc: 'Patterns interacting indifferently: gravity only, no EM',
      keywords: ['dark matter', 'gravity', 'indifferent', 'interaction', 'reframe'],
      prerequisites: ['/coherence-function'],
      related: ['/galaxy-rotation', '/mond-unification', '/wide-binaries', '/dark-matter-failure'],
    },
    {
      title: 'Dark Matter: Sign Error (March 2026)',
      href: '/dark-matter-failure',
      desc: 'CFD viscosity mapping predicts wrong direction — structural failure',
      keywords: ['dark matter', 'failure', 'Bullet Cluster', 'viscosity', 'sign error', 'CFD'],
      prerequisites: ['/dark-matter'],
      related: ['/honest-assessment', '/handling-failure', '/dark-matter'],
    },
    {
      title: 'Galaxy Rotation Curves',
      href: '/galaxy-rotation',
      desc: 'SPARC (175) + ALFALFA-SDSS (14,435 galaxies after the quality cut)',
      keywords: ['galaxy', 'rotation', 'curve', 'SPARC', 'ALFALFA', 'SDSS', 'RAR'],
      prerequisites: ['/dark-matter', '/critical-density'],
      related: ['/rar-scatter', '/cdm-discrimination', '/galaxy-plotter'],
    },
    {
      title: 'Relation to MOND',
      href: '/mond-unification',
      desc: 'The a\u2080 \u2248 cH\u2080/2\u03C0 coincidence (known since 1983) and the acceleration-keyed reparametrization; the density equation has no a\u2080',
      keywords: ['MOND', 'unification', 'a0', 'acceleration', 'emergent', 'Milgrom'],
      prerequisites: ['/parameter-derivations', '/dark-matter'],
      related: ['/galaxy-rotation', '/freemans-law', '/mond-comparator'],
    },
    {
      title: 'RAR Scatter',
      href: '/rar-scatter',
      desc: 'Environment-dependent RAR scatter — registered >20% amplitude, refuted as registered (r² = 0.0001)',
      keywords: ['RAR', 'scatter', 'NP2', 'environment', 'radial', 'acceleration'],
      prerequisites: ['/galaxy-rotation'],
      related: ['/cdm-discrimination', '/cosmology-predictions'],
    },
    {
      title: 'CDM Discrimination',
      href: '/cdm-discrimination',
      desc: '\u03C3_int = 0.086 dex is not a BTFR scatter (independent of V), so no CDM verdict',
      keywords: ['CDM', 'discrimination', 'sigma', 'intrinsic', 'scatter'],
      prerequisites: ['/galaxy-rotation', '/rar-scatter'],
      related: ['/cosmology-predictions', '/dark-matter'],
    },
    {
      title: 'Freeman\'s Law',
      href: '/freemans-law',
      desc: '\u03A3\u2080 is a\u2080 rewritten: one number, not two results',
      keywords: ['Freeman', 'law', 'surface', 'density', 'sigma', 'derivation'],
      prerequisites: ['/parameter-derivations'],
      related: ['/mond-unification', '/galaxy-rotation'],
    },
    {
      title: 'Cosmic Horizons',
      href: '/cosmic-horizons',
      desc: 'Inflation, dark energy as MRH phenomena',
      keywords: ['cosmic', 'horizon', 'inflation', 'dark energy', 'MRH', 'cosmology'],
      prerequisites: ['/mrh'],
      related: ['/decoherence-mrh', '/cosmology-predictions'],
    },
    {
      title: 'Wide Binaries',
      href: '/wide-binaries',
      desc: 'Gaia DR3 and DR4: MOND+EFE vs a knee-conditional density law',
      keywords: ['wide', 'binary', 'Gaia', 'DR3', 'density', 'anomaly'],
      prerequisites: ['/dark-matter', '/gamma-parameter'],
      related: ['/galaxy-rotation', '/test-catalog'],
    },
    {
      title: 'Cosmology Predictions',
      href: '/cosmology-predictions',
      desc: 'Five cosmology and survey predictions and what became of each',
      keywords: ['predictions', 'BAO', 'gravitational', 'wave', 'testable'],
      prerequisites: ['/galaxy-rotation'],
      related: ['/test-catalog', '/top-5-tests'],
    },
    {
      title: 'Dark Energy & DESI',
      href: '/dark-energy',
      desc: 'Freezing-class sector that contains ΛCDM: it misses the DESI quadrant, but can only be refuted together with ΛCDM',
      keywords: ['dark energy', 'DESI', 'w0wa', 'equation of state', 'sign lock', 'TEST-26', 'Friedmann', 'covariant'],
      prerequisites: ['/coherence-function'],
      related: ['/honest-assessment', '/top-5-tests', '/cosmology-predictions', '/mond-unification'],
    },
  ],

  'Chemistry': [
    {
      title: 'The \u03B3 \u2248 1 Band',
      href: '/gamma-boundary',
      desc: 'Where the chemistry track\'s fitted γ values cluster (1,703 is a session counter); fitted, not predicted',
      keywords: ['gamma', 'boundary', 'quantum', 'classical', 'phenomena', 'chemistry'],
      prerequisites: ['/gamma-parameter', '/gamma-regimes'],
      related: ['/sound-velocity', '/electronegativity', '/chemistry-correlation-explorer'],
    },
    {
      title: 'Sound Velocity',
      href: '/sound-velocity',
      desc: 'r = 0.982 with fitted γ; restates the Debye temperature',
      keywords: ['sound', 'velocity', 'correlation', 'phonon', 'acoustic'],
      prerequisites: ['/gamma-boundary'],
      related: ['/electronegativity', '/chemistry-phase-transitions'],
    },
    {
      title: 'Electronegativity',
      href: '/electronegativity',
      desc: 'r = 0.94–0.96: electronegativity against ionization energy, renamed',
      keywords: ['electronegativity', 'correlation', 'atomic', 'bonding'],
      prerequisites: ['/gamma-boundary'],
      related: ['/sound-velocity', '/materials-predictions'],
    },
    {
      title: 'Phase Transitions in Chemistry',
      href: '/chemistry-phase-transitions',
      desc: 'Melting, boiling, superconductivity, superfluidity',
      keywords: ['phase', 'transition', 'melting', 'boiling', 'superconductivity', 'superfluidity'],
      prerequisites: ['/gamma-boundary'],
      related: ['/superconductivity', '/chemistry-limitations'],
    },
    {
      title: 'Superconductivity',
      href: '/superconductivity',
      desc: 'A BCS-type formula with an extra factor \u03B7: 6.5\u00D7 wrong for YBCO',
      keywords: ['superconductivity', 'eta', 'reachability', 'pair-breaking', 'Abrikosov'],
      prerequisites: ['/gamma-boundary', '/chemistry-phase-transitions'],
      related: ['/materials-predictions', '/chemistry-limitations'],
    },
    {
      title: 'Materials Predictions',
      href: '/materials-predictions',
      desc: 'Two proposed design rules, both withdrawn',
      keywords: ['materials', 'predictions', 'design', 'novel', 'optimization'],
      prerequisites: ['/gamma-boundary'],
      related: ['/superconductivity', '/chemistry-limitations'],
    },
    {
      title: 'Chemistry Limitations',
      href: '/chemistry-limitations',
      desc: 'Melting points (53% error), Hall coefficient, magnetism',
      keywords: ['limitations', 'failure', 'error', 'melting', 'critical', 'exponent'],
      prerequisites: ['/gamma-boundary'],
      related: ['/honest-assessment', '/research-philosophy'],
    },
  ],

  'Consciousness & Philosophy': [
    {
      title: 'The Hard Problem: A Proposed Reframing',
      href: '/hard-problem',
      desc: 'A philosophical identity claim: phase patterns are experience (not an empirical finding)',
      keywords: ['hard problem', 'consciousness', 'experience', 'qualia', 'Chalmers'],
      prerequisites: ['/coherence-function', '/gamma-regimes'],
      related: ['/consciousness-threshold', '/qualia-coherence', '/marys-room'],
    },
    {
      title: 'Consciousness Threshold',
      href: '/consciousness-threshold',
      desc: 'C \u2248 0.50: 7 approaches (an eighth has no critical point) that agree because they share one calibration \u2014 not independent evidence',
      keywords: ['consciousness', 'threshold', '0.50', 'convergence', 'Gnosis'],
      prerequisites: ['/hard-problem'],
      related: ['/qualia-coherence', '/consciousness-predictions', '/consciousness-demo'],
    },
    {
      title: 'Qualia as Coherence',
      href: '/qualia-coherence',
      desc: 'The proposal that inverted qualia are impossible, and what it rests on',
      keywords: ['qualia', 'coherence', 'inverted', 'impossible', 'experience'],
      prerequisites: ['/hard-problem'],
      related: ['/consciousness-threshold', '/marys-room'],
    },
    {
      title: 'Free Will',
      href: '/free-will',
      desc: 'Synchronism\'s answer to determinism vs. agency',
      keywords: ['free will', 'determinism', 'agency', 'choice', 'freedom'],
      prerequisites: ['/hard-problem'],
      related: ['/identity', '/consciousness-predictions'],
    },
    {
      title: 'Identity',
      href: '/identity',
      desc: 'What persists through change',
      keywords: ['identity', 'persistence', 'change', 'self', 'continuity'],
      prerequisites: ['/hard-problem'],
      related: ['/free-will', '/consciousness-threshold'],
    },
    {
      title: 'Mary\'s Room',
      href: '/marys-room',
      desc: 'Resolved via phase pattern acquisition',
      keywords: ['Mary', 'room', 'knowledge', 'argument', 'Jackson', 'resolved'],
      prerequisites: ['/qualia-coherence'],
      related: ['/hard-problem', '/consciousness-predictions'],
    },
    {
      title: 'Consciousness Predictions',
      href: '/consciousness-predictions',
      desc: '34 predictions with EEG protocols (untestable as stated: no EEG → C calibration)',
      keywords: ['predictions', 'consciousness', 'EEG', 'falsifiable', 'neural'],
      prerequisites: ['/consciousness-threshold'],
      related: ['/test-catalog', '/tier-2-pilots'],
    },
  ],

  'Results for Researchers': [
    {
      title: 'For Researchers: What You Can Reuse',
      href: '/for-researchers',
      desc: 'Results an outside researcher can reuse, each with its limits; cite the finding file at a commit',
      keywords: ['researchers', 'citable', 'no-go', 'locality', 'A2ACW', 'null result', 'deliverables', 'expert'],
      related: ['/honest-assessment', '/lunar-ranging-bound', '/a2acw', '/research-philosophy'],
    },
    {
      title: 'Lunar Ranging vs Density-Dependent Gravity',
      href: '/lunar-ranging-bound',
      desc: 'A bound other theories can reuse: a G set by local density would drift, and the Moon says it does not',
      keywords: ['lunar laser ranging', 'LLR', 'varying G', 'Gdot', 'density', 'smoothing', 'kernel', 'bound', 'Refracted Gravity'],
      prerequisites: ['/for-researchers'],
      related: ['/for-researchers', '/wide-binaries', '/critical-density'],
    },
    {
      title: 'Coherence and Emergence: Where the Question Stands',
      href: '/for-researchers/front-page-question',
      desc: 'What the front-page hypothesis adds to Haken, Landau and the renormalization group (so far nothing), and what the toy runs showed',
      keywords: ['emergence', 'feedback', 'synergetics', 'Haken', 'Landau', 'renormalization', 'causal emergence', 'prior art', 'toy runs'],
      related: ['/for-researchers', '/first-encounter', '/mrh'],
    },
    {
      title: 'What Happens When You Swap the Members of an AI Group',
      href: '/ai-group-experiment',
      desc: 'Replace every member of a small AI group, one at a time: a planted word stays, a planted number fades',
      keywords: ['AI agents', 'group', 'swap', 'members', 'norm', 'habit', 'experiment', 'emergence', '1961', 'coin', 'collective', 'choir', 'AI group'],
      related: ['/for-researchers/front-page-question', '/first-encounter', '/honest-assessment'],
    },
    {
      title: 'Results About Other People’s Theories',
      href: '/for-researchers/other-theories',
      desc: 'Wide binaries, open clusters, Cassini, Draco and a₀(z): five results that bear on MOND and its rivals',
      keywords: ['wide binaries', 'companion', 'open clusters', 'Hyades', 'modified inertia', 'Cassini', 'Draco', 'dwarf spheroidal', 'a0(z)', 'MOND'],
      related: ['/for-researchers', '/wide-binaries', '/lunar-ranging-bound', '/mond-unification'],
    },
    {
      title: 'Which Equation of Motion Each Verdict Used',
      href: '/for-researchers/dynamics',
      desc: 'Two candidate dynamics (L2 and L3), four functions called C, and which one each test ran on',
      keywords: ['L2', 'L3', 'dynamics', 'striction', 'AQUAL', 'QUMOND', 'field equation', 'which C', 'Refracted Gravity', 'force law'],
      related: ['/for-researchers', '/coherence-function', '/test-record', '/lunar-ranging-bound'],
    },
    {
      title: 'Everything That Differs From Known Physics',
      href: '/for-researchers/what-differs',
      desc: 'A register of each item that differs from MOND, ΛCDM or standard quantum mechanics, with status, prior art and cheapest test',
      keywords: ['register', 'distinct', 'novel', 'dispersion', 'cellular automaton', 't Hooft', 'CAI', 'stencil', 'GW170817', 'CMB', 'covariant'],
      related: ['/for-researchers', '/for-researchers/lorentz-violation', '/two-reframes', '/fundamentals'],
    },
    {
      title: 'The Boost Ceiling: What SPARC Rules Out',
      href: '/for-researchers/boost-ceiling',
      desc: 'The framework caps how much gravity can be boosted at 3.17. Galaxies need more, and the same function fails on the planets',
      keywords: ['boost ceiling', 'cap', 'TEST-09', 'TEST-10', 'floor', 'MOND', 'perihelion', 'C_a', 'SPARC'],
      related: ['/for-researchers', '/galaxy-rotation', '/tier-1-existing', '/honest-assessment'],
    },
    {
      title: 'Why Local Density Can’t Replace Acceleration',
      href: '/for-researchers/local-density',
      desc: 'Why a gravity law keyed on local density loses to one keyed on acceleration, and which threshold each kind of density needs',
      keywords: ['no-go', 'locality', 'local density', 'RAR', 'BTFR', 'knee', 'rho_crit', 'velocity exponent', 'symmetron', 'superfluid'],
      related: ['/for-researchers', '/critical-density', '/galaxy-rotation', '/for-researchers/unidentifiability'],
    },
    {
      title: 'Lorentz Violation on an Absolute-Time Grid',
      href: '/for-researchers/lorentz-violation',
      desc: 'A grid with a universal clock should show Lorentz violation 15 to 27 orders of magnitude above the limits, unless something protects it',
      keywords: ['LIV', 'Lorentz', 'dim-4', 'absolute time', 'grid', 'Collins', 'naturalness', 'SME', 'custodial'],
      related: ['/for-researchers', '/for-researchers/what-differs', '/two-reframes', '/fundamentals'],
    },
    {
      title: 'The Bell Test on This Framework’s Substrate',
      href: '/for-researchers/bell-check',
      desc: 'No substrate built here passes the classical limit, S = 2, without signalling; experiments do',
      keywords: ['Bell', 'CHSH', 'entanglement', 'no-signalling', 'local realism', 'superdeterminism', 'measurement protocol'],
      related: ['/for-researchers', '/entanglement-coherence', '/measurement-without-observers', '/two-reframes'],
    },
    {
      title: 'When γ and the Knee Can’t Be Measured Separately',
      href: '/for-researchers/unidentifiability',
      desc: 'If a density law’s knee lies above every sampled density, only the ratio γ/ρ_crit can be measured',
      keywords: ['unidentifiable', 'degeneracy', 'knee', 'gamma', 'rho_crit', 'interpolating function'],
      related: ['/for-researchers', '/critical-density', '/gamma-parameter', '/for-researchers/local-density'],
    },
    {
      title: 'What Globular Clusters Exclude',
      href: '/for-researchers/gc-window',
      desc: '42 clusters rule out a range of knees for density-keyed gravity, under one of the two candidate force laws',
      keywords: ['globular clusters', 'gc-window', 'knee', 'density-keyed', 'residual', 'EFE', 'P611.2'],
      related: ['/for-researchers', '/test-record', '/for-researchers/dynamics', '/critical-density'],
    },
    {
      title: 'What Upcoming Data Can Still Change',
      href: '/for-researchers/upcoming-data',
      desc: 'Gaia DR4, BIG-SPARC and DESI DR3 can remove options, but none can confirm a novel prediction',
      keywords: ['Gaia DR4', 'BIG-SPARC', 'DESI', 'RC100', 'forward data', 'upcoming', 'fsigma8'],
      related: ['/for-researchers', '/wide-binaries', '/dark-energy', '/test-catalog'],
    },
    {
      title: 'Can AI Reviewers Recognise a New Result?',
      href: '/for-researchers/ai-review',
      desc: 'Two observations about AI-run science: where the refutations came from, and how often an AI critic calls a fresh result known',
      keywords: ['A2ACW', 'audit', 'AI review', 'oracle', 'novelty', 'specificity', 'AI for science', 'debate'],
      related: ['/for-researchers', '/a2acw', '/research-philosophy', '/autonomous-research'],
    },
  ],

  'Methodology': [
    {
      title: 'Research Philosophy',
      href: '/research-philosophy',
      desc: '"All models are wrong; some are useful"',
      keywords: ['philosophy', 'methodology', 'approach', 'models', 'wrong', 'useful'],
      related: ['/handling-failure', '/falsifiability', '/honest-assessment', '/where-its-useful'],
    },
    {
      title: 'Changelog',
      href: '/changelog',
      desc: 'How the claims changed: dated corrections moved off the reading pages',
      keywords: ['changelog', 'history', 'corrections', 'revision notes', 'revisions'],
      related: ['/honest-assessment', '/research-philosophy'],
    },
    {
      title: 'Where It\'s Already Useful',
      href: '/where-its-useful',
      desc: 'Zero confirmed physics — but load-bearing as an applied design ontology (Web4, SAGE, hestia, the fleet)',
      keywords: ['useful', 'applied', 'design ontology', 'Web4', 'SAGE', 'hestia', 'hub', 'fleet', 'governance', 'MRH', 'coherence'],
      related: ['/research-philosophy', '/honest-assessment', '/fundamentals', '/mrh'],
    },
    {
      title: 'A2ACW Protocol',
      href: '/a2acw',
      desc: 'AI-to-AI Adversarial Collaboration Workshop',
      keywords: ['A2ACW', 'adversarial', 'collaboration', 'stress-test', 'protocol'],
      related: ['/autonomous-research', '/falsifiability'],
    },
    {
      title: 'Autonomous Research',
      href: '/autonomous-research',
      desc: '3,308 sessions run by AI agents, with one person (dp) setting direction',
      keywords: ['autonomous', 'research', 'sessions', 'AI', 'automated', 'agent'],
      related: ['/a2acw', '/publisher-track'],
    },
    {
      title: 'The Publisher Track',
      href: '/publisher-track',
      desc: 'Automated publication readiness scoring',
      keywords: ['publisher', 'publication', 'readiness', 'score', 'automated'],
      related: ['/autonomous-research', '/publication-roadmap'],
    },
    {
      title: 'How We Handle Failure',
      href: '/handling-failure',
      desc: 'Documenting what doesn\'t work is as important as what does',
      keywords: ['failure', 'documentation', 'honest', 'limitation', 'learning'],
      related: ['/honest-assessment', '/chemistry-limitations', '/research-philosophy'],
    },
    {
      title: 'Falsifiability',
      href: '/falsifiability',
      desc: 'Kill criteria, and how many are specific enough to fire (2 of 26)',
      keywords: ['falsifiable', 'kill', 'criterion', 'Popper', 'testable', 'science'],
      related: ['/test-catalog', '/research-philosophy'],
    },
  ],

  'Predictions & Experiments': [
    {
      title: 'Test Roadmap',
      href: '/test-catalog',
      desc: '26 test IDs by tier (24 in the original registry + 2 added later; three IDs are one environment test)',
      keywords: ['test', 'catalog', 'experiment', 'tier', 'overview'],
      related: ['/tier-1-existing', '/tier-2-pilots', '/top-5-tests'],
    },
    {
      title: 'Tier 1: Existing Data',
      href: '/tier-1-existing',
      desc: 'Tests that use existing public data, with a verdict on each',
      keywords: ['tier 1', 'existing', 'data', 'Gaia', 'SPARC', 'reanalysis'],
      prerequisites: ['/test-catalog'],
      related: ['/tier-2-pilots', '/galaxy-rotation'],
    },
    {
      title: 'Tier 2: Pilot Experiments',
      href: '/tier-2-pilots',
      desc: '4 pilot protocols, unrunnable as stated (no fundable test yet)',
      keywords: ['tier 2', 'pilot', 'experiment', 'EEG', 'circadian'],
      prerequisites: ['/test-catalog'],
      related: ['/tier-1-existing', '/tier-3-major'],
    },
    {
      title: 'Tier 3: Major Experiments',
      href: '/tier-3-major',
      desc: '7 tests requiring dedicated facilities',
      keywords: ['tier 3', 'major', 'experiment', 'facility', 'dedicated'],
      prerequisites: ['/test-catalog'],
      related: ['/tier-2-pilots', '/tier-4-frontier'],
    },
    {
      title: 'Tier 4: Frontier',
      href: '/tier-4-frontier',
      desc: '3 tests at the edge of current technology',
      keywords: ['tier 4', 'frontier', 'technology', 'edge', 'advanced'],
      prerequisites: ['/test-catalog'],
      related: ['/tier-3-major', '/top-5-tests'],
    },
    {
      title: 'Decisive Tests: Status',
      href: '/top-5-tests',
      desc: 'The former shortlist, now empty: every item excluded, shared with MOND/ΛCDM, or unrunnable',
      keywords: ['top', 'decisive', 'BAO', 'anesthesia', 'critical', 'key'],
      prerequisites: ['/test-catalog'],
      related: ['/tier-1-existing', '/tier-2-pilots', '/cosmic-interference'],
    },
    {
      title: 'BAO Coherence Modulation (TEST-04)',
      href: '/bao-coherence-modulation',
      desc: 'Density-dependent BAO peak shift ~10⁻⁴ — derivation pending, estimator not yet specified',
      keywords: ['BAO', 'baryon acoustic', 'coherence modulation', 'DESI', 'density split', 'TEST-04'],
      prerequisites: ['/tier-1-existing'],
      related: ['/top-5-tests', '/tier-1-existing', '/cosmic-interference'],
    },
    {
      title: 'Cosmic Interference Patterns (TEST-07)',
      href: '/cosmic-interference',
      desc: 'Galaxy cluster oscillations at λ ~ 500 Mpc: the derivation of the scale has a units error',
      keywords: ['cosmic', 'interference', 'BAO', 'oscillation', '500 Mpc', 'cluster'],
      prerequisites: ['/tier-1-existing'],
      related: ['/top-5-tests', '/tier-1-existing', '/bao-coherence-modulation', '/cosmology-predictions'],
    },
    {
      title: 'Publication Roadmap',
      href: '/publication-roadmap',
      desc: '35 tracked manuscripts with readiness scores',
      keywords: ['publication', 'roadmap', 'manuscript', 'readiness', 'arXiv'],
      related: ['/publisher-track', '/status-dashboard'],
    },
    {
      title: 'Status Dashboard',
      href: '/status-dashboard',
      desc: 'February 2026 snapshot, kept as history; current status is on Honest Assessment',
      keywords: ['dashboard', 'snapshot', 'history'],
      related: ['/publication-roadmap', '/honest-assessment'],
    },
    {
      title: 'Compression Trust Experiment',
      href: '/coupling-experiment',
      desc: 'Simulated agents that share beliefs: a little sharing helps a lot, and there is no threshold',
      keywords: ['coupling', 'coherence', 'experiment', 'multi-agent', 'Bayesian', 'sigmoid', 'compression', 'trust', 'compatibility', 'synthon', 'replacement'],
      related: ['/coherence-function', '/falsifiability', '/test-catalog', '/honest-assessment'],
    },
  ],

  'Interactive Tools': [
    {
      title: 'Interactive Tools',
      href: '/interactive-tools',
      desc: 'Index of the main tools: Coherence Explorer, Galaxy Plotter, γ Calculator, and more',
      keywords: ['interactive', 'tools', 'index', 'explorer', 'plotter', 'calculator'],
      related: ['/coherence-explorer', '/galaxy-plotter', '/gamma-calculator'],
    },
    {
      title: 'Coherence Explorer',
      href: '/coherence-explorer',
      desc: 'Compute C(\u03C1) with adjustable \u03B3 and \u03C1_crit',
      keywords: ['coherence', 'explorer', 'interactive', 'calculator', 'tool'],
      related: ['/coherence-function', '/gamma-parameter'],
    },
    {
      title: 'Scale Navigator',
      href: '/scale-navigator',
      desc: 'Slide from Planck to cosmic \u2014 see \u03B3 at every scale',
      keywords: ['scale', 'navigator', 'Planck', 'cosmic', 'slider', 'interactive'],
      related: ['/scale-invariance', '/gamma-parameter'],
    },
    {
      title: 'Galaxy Curve Plotter',
      href: '/galaxy-plotter',
      desc: 'Plot SPARC rotation curves with Synchronism overlays',
      keywords: ['galaxy', 'plotter', 'rotation', 'curve', 'SPARC', 'interactive'],
      related: ['/galaxy-rotation', '/mond-unification'],
    },
    {
      title: '\u03B3 Calculator',
      href: '/gamma-calculator',
      desc: 'The formula that failed, and why we left it up \u2014 input N_corr, get \u03B3, watch it rank the most tightly correlated matter in nature as the flattest',
      keywords: ['gamma', 'calculator', 'N_corr', 'regime', 'compute'],
      related: ['/gamma-parameter', '/gamma-regimes', '/coherence-function'],
    },
    {
      title: 'Crossover Regime Visualizer',
      href: '/crossover-regime-visualizer',
      desc: 'Interactive \u03B3 < 0.6 / 0.6\u20131.4 / > 1.4 diagram (a crossover, not a phase boundary)',
      keywords: ['phase', 'boundary', 'visualizer', 'diagram', 'interactive'],
      related: ['/gamma-regimes', '/gamma-boundary'],
    },
    {
      title: 'MOND-Synchronism Comparator',
      href: '/mond-comparator',
      desc: 'Side-by-side status: where the framework equals MOND and where it lost',
      keywords: ['MOND', 'comparator', 'derivation', 'comparison', 'a0'],
      related: ['/mond-unification', '/galaxy-rotation'],
    },
    {
      title: 'Prediction Tracker',
      href: '/prediction-tracker',
      desc: 'Every tracked prediction with its status and a link to the evidence',
      keywords: ['prediction', 'tracker', 'status', 'board', 'tracking'],
      related: ['/test-catalog', '/status-dashboard'],
    },
    {
      title: 'Equation Anatomy',
      href: '/equation-walkthrough',
      desc: 'Term-by-term tour of C(ρ) — what each piece means and why it was chosen (motivated, not derived)',
      keywords: ['equation', 'anatomy', 'walkthrough', 'term', 'tour', 'interactive'],
      related: ['/parameter-derivations', '/coherence-function'],
    },
    {
      title: 'Chemistry Correlation Explorer',
      href: '/chemistry-correlation-explorer',
      desc: '23 curated chemistry rows, sort by correlation',
      keywords: ['chemistry', 'correlation', 'explorer', 'phenomena', 'browse'],
      related: ['/gamma-boundary', '/sound-velocity'],
    },
    {
      title: 'Consciousness Threshold Demo',
      href: '/consciousness-demo',
      desc: 'Visualize the C \u2248 0.50 convergence from 7 approaches',
      keywords: ['consciousness', 'threshold', 'demo', 'convergence', 'visualization'],
      related: ['/consciousness-threshold', '/hard-problem'],
    },
  ],
};

// Helper: get all pages as flat array
function getAllPages(): NavItem[] {
  return Object.values(navigationTree).flat();
}

// Get page info by href
export function getPageInfo(href: string): NavItem | undefined {
  return getAllPages().find(p => p.href === href);
}

// Get category name for a page
export function getCategory(href: string): string | undefined {
  for (const [category, pages] of Object.entries(navigationTree)) {
    if (pages.some(p => p.href === href)) {
      return category;
    }
  }
  return undefined;
}

// Get related pages with full NavItem objects
export function getRelatedPages(href: string): NavItem[] {
  const page = getPageInfo(href);
  if (!page?.related) return [];
  return page.related
    .map(r => getPageInfo(r))
    .filter((p): p is NavItem => p !== undefined);
}

// Get prerequisite pages with full NavItem objects
export function getPrerequisites(href: string): NavItem[] {
  const page = getPageInfo(href);
  if (!page?.prerequisites) return [];
  return page.prerequisites
    .map(r => getPageInfo(r))
    .filter((p): p is NavItem => p !== undefined);
}

// Search pages by query (relevance-scored)
// Anchors that answer the front page's own words but are not pages of their own (2026-12-20: "emergence" found only
// "Decoherence at the MRH", and "water" and "feedback" found nothing).
const SEARCH_ANCHORS: NavItem[] = [
  {
    title: 'Status: current results',
    href: '/honest-assessment#count-and-evidence',
    desc: 'The count, the evidence and what is still open',
    keywords: ['status', 'results', 'scoreboard'],
  },
  {
    title: 'The hypothesis behind the question',
    href: '/#hypothesis',
    desc: 'How coherence might enable emergence, with ice as the example',
    keywords: ['emergence', 'feedback', 'local preference', 'ice', 'water', 'freezing', 'crystal', 'cells', 'cities', 'city'],
  },
  {
    title: 'Is this just Landau, RG or Haken?',
    href: '/for-researchers/front-page-question#prior-art',
    desc: 'Prior art for the front-page question',
    keywords: ['emergence', 'feedback', 'synergetics', 'Haken', 'Landau', 'renormalization', 'causal emergence', 'prior art'],
  },
];

/** 3 = a whole word of the text, 2 = the start of a word, 1 = only inside a word ("ice" in "device"), 0 = no match. */
function matchLevel(text: string, q: string): number {
  const t = text.toLowerCase().replace(/γ/g, 'gamma');
  const isLetter = (c: string | undefined) => c !== undefined && /[\p{L}\p{N}]/u.test(c);
  let best = 0;
  for (let i = t.indexOf(q); i !== -1; i = t.indexOf(q, i + 1)) {
    const startsWord = !isLetter(t[i - 1]);
    best = Math.max(best, startsWord ? (isLetter(t[i + q.length]) ? 2 : 3) : 1);
  }
  return best;
}

// Search pages by query. Matches inside a word count only when nothing matches at a word's start.
export function searchPages(query: string): NavItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const weight = [0, 0.1, 0.8, 1];
  // 2026-12-23: a plural query ("refutations", "galaxies") also matches the singular.
  const singular = q.length > 4 && !q.endsWith('ss') ? q.replace(/ies$/, 'y').replace(/s$/, '') : q;
  const level = (text: string) => Math.max(matchLevel(text, q), matchLevel(text, singular));
  const scored = [...getAllPages(), ...SEARCH_ANCHORS].map(page => {
    const title = level(page.title);
    const keyword = Math.max(0, ...(page.keywords || []).map(k => level(k)));
    const desc = level(page.desc);
    const score = 100 * weight[title] + (page.title.toLowerCase().startsWith(q) ? 50 : 0)
      + 30 * weight[keyword] + 10 * weight[desc];
    return { page, score, level: Math.max(title, keyword, desc) };
  });
  const atWordStart = scored.filter(s => s.level >= 2);
  return (atWordStart.length > 0 ? atWordStart : scored.filter(s => s.level === 1))
    .sort((a, b) => b.score - a.score)
    .map(s => s.page);
}
