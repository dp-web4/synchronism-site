// One source for the chemistry track's "1,703" (maintainer 2026-11-30).
//
// Why this file exists: on 2026-11-30 three simulated-visitor personas found the number described two mutually
// exclusive ways on seven-plus pages: "phenomenon-type counter, not a [session] count" (landing, Why Synchronism) and
// "a session counter" (Glossary, Interactive Tools, Crossover, Honest Assessment, First Encounter). Each camp carried
// a "not the other thing" disclaimer written to prevent exactly that confusion.
//
// What the number is (γ ≈ 1 Band and Chemistry Correlation Explorer, audited 2026-10-09): the archive's chemistry
// "phenomenon type" counter. From session #138 on, every chemistry session was logged as exactly one new type
// (type = session − 137, zero exceptions over 824 checked pairs). 1,703 is that counter read at session #1,840
// (1,840 − 137 = 1,703). So it counts sessions #138–#1,840, not distinct phenomena, and not the whole corpus, which
// ran to 2,671 sessions. The per-material γ table behind it is unpublished.
//
// Render these strings instead of retyping the gloss. Retired wordings are in maintainer/tools/site_lint.py.

export const CHEM_COUNTER = '1,703';
export const CHEM_CORPUS_SESSIONS = '2,671';

/** Short parenthetical, for use right after the number. */
export const CHEM_COUNTER_SHORT =
  'a counter that went up by one per chemistry session from #138, so in effect a session count, not a count of distinct phenomena';

/** One-sentence gloss, for tiles, cards and glossary entries. */
export const CHEM_COUNTER_GLOSS =
  'The archive’s chemistry “phenomenon type” counter, read at session #1,840. From session #138 on it went up by exactly one per session (1,703 = 1,840 − 137), so it is in effect a count of sessions, not of distinct phenomena; the whole chemistry corpus is 2,671 sessions.';
