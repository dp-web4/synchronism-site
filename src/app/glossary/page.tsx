'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import PathNav from '@/components/PathNav';
import RelatedConcepts from '@/components/RelatedConcepts';
import { getAllTerms } from '@/lib/terms';
import LabelMap from '@/components/LabelMap';

// ASCII alias id for each entry (so a₀ and a₀′ get distinct anchors, and γ, η, ξ, ρ get ASCII ones).
// Other pages link to these ids: do not change the mapping.
function glossarySlug(t: string): string {
  return t.replace(/Δ/g, 'delta ').replace(/₀/g, '0').replace(/′/g, ' prime').replace(/γ/g, 'gamma ')
    .replace(/η/g, 'eta ').replace(/ξ/g, 'xi ').replace(/ρ/g, 'rho ')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Letter group for a term: its first Latin letter, or "Greek" for symbol-led terms
// (γ, η, ξ, ρ_crit, ΔBIC, ΛCDM, σ…), which sort after Z.
function letterGroup(t: string): string {
  const c = t.charAt(0).toUpperCase();
  return /[A-Z]/.test(c) ? c : 'Greek';
}
const JUMP_GROUPS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), 'Greek'];
const letterId = (g: string) => `letter-${g.toLowerCase().replace(/ /g, '-')}`;

export default function Glossary() {
  const allTerms = useMemo(() => getAllTerms()
    .slice()
    .sort((a, b) => a.term.localeCompare(b.term, undefined, { sensitivity: 'base' })), []);

  // The filter matches term, full name and definition text, so "dataset" finds SPARC
  // even though the word isn't in its name.
  const [filter, setFilter] = useState('');
  const needle = filter.trim().toLowerCase();
  const terms = needle
    ? allTerms.filter(t => [t.term, t.fullName, t.brief, t.explanation]
        .some(field => typeof field === 'string' && field.toLowerCase().includes(needle)))
    : allTerms;
  // While filtering, terms whose name matches come first (visitor 2026-12-25: "MRH" listed 14 other terms before MRH).
  const nameHit = (t: { term: string; fullName?: string }) => [t.term, t.fullName].some(f => typeof f === 'string' && f.toLowerCase().includes(needle));
  const groups = (needle
    ? [{ g: 'Name matches', items: terms.filter(nameHit).sort((a, b) => Number(b.term.toLowerCase() === needle) - Number(a.term.toLowerCase() === needle)) }, { g: 'Mentioned in', items: terms.filter(t => !nameHit(t)) }]
    : JUMP_GROUPS.map(g => ({ g, items: terms.filter(t => letterGroup(t.term) === g) })))
    .filter(x => x.items.length > 0);
  const presentGroups = JUMP_GROUPS.filter(g => allTerms.some(t => letterGroup(t.term) === g));

  return (
    <>
      <Breadcrumbs currentPath="/glossary" />
      <PathNav currentPath="/glossary" />

      <h1>Glossary</h1>
      <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
        Key terms used throughout Synchronism, listed alphabetically (Greek-symbol terms sort
        after the Latin alphabet; the nine formal status badges are marked &ldquo;(badge)&rdquo;). Some pages
        highlight terms with a dotted underline; tap or hover them to see these definitions inline. Most pages link here instead.
      </p>
      <div style={{ marginBottom: '1rem' }}>
        <input
          type="search"
          value={filter}
          onChange={e => setFilter(e.target.value)}
          placeholder={`Filter ${allTerms.length} terms — name, expansion or definition text…`}
          aria-label="Filter glossary terms"
          style={{
            width: '100%',
            maxWidth: '40rem',
            padding: '0.55rem 0.8rem',
            borderRadius: '0.375rem',
            border: '1px solid var(--color-border, rgba(255,255,255,0.15))',
            background: 'rgba(255,255,255,0.04)',
            color: 'var(--color-text-secondary)',
            fontSize: '0.95rem',
          }}
        />
        <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', margin: '0.4rem 0 0' }}>
          {needle
            ? `${terms.length} of ${allTerms.length} terms match “${filter.trim()}”`
            : `${allTerms.length} terms`}
        </p>
      </div>

      {!needle && (
      <div id="start-with-ten" style={{ marginBottom: '1.5rem', fontSize: '0.88rem', color: 'var(--color-text-secondary)', scrollMarginTop: '5rem' }}>
        <strong>New here? Start with these ten.</strong> One line each; the name links to the full entry.
        <ul style={{ margin: '0.4rem 0 0', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          {([
            ['Coherence', 'parts acting together, like a marching band. The site’s question is about this. The tested equation’s C was proposed as a measure of it but scores only crowding. Not the “quantum coherence” of popular science.'],
            ['Emergence', 'when parts hold together and the whole gets behaviour of its own: molecules become a crystal, cells become a body, people become a city.'],
            ['Density (ρ)', 'how much stuff is packed into a volume. It is the input the equation was written for.'],
            ['γ', 'a dial that sets how early and how gradually the equation’s S-shaped switch turns on.'],
            ['tanh', 'an S-shaped curve that rises from 0 and levels off at 1.'],
            ['MOND', 'an existing rival to dark matter, from 1983: gravity is slightly stronger than Newton’s where it is very weak.'],
            ['Dark matter', 'unseen mass proposed to explain why the outer parts of galaxies orbit so fast.'],
            ['Reparametrization', 'a result that turns out to be existing physics written in different symbols, so it predicts nothing new.'],
            ['Refutation (executed)', 'a test with a stated failure condition that was actually run, and that the idea failed.'],
            ['MRH', 'Markov Relevancy Horizon: the bubble of surroundings that matter for a thing. An atom does not feel the Andromeda galaxy.'],
          ] as [string, string][]).map(([t, d]) => (
            <li key={t}><a href={`#${encodeURIComponent(t)}`} style={{ color: 'var(--color-accent-blue)' }}>{t}</a>: {d}</li>
          ))}
        </ul>
        <p style={{ margin: '0.5rem 0 0', color: '#10b981' }}>
          That is all a newcomer needs. If a badge or label puzzles you, see{' '}
          <a href="#label-map" style={{ color: 'var(--color-accent-blue)' }}>how to read labels</a> (after the A&ndash;Z list).
        </p>
      </div>
      )}

      {!needle && (
        <nav id="glossary-letters" aria-label="Jump to letter" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.3rem', marginBottom: '1.5rem', fontSize: '0.95rem', scrollMarginTop: '5rem' }}>
          {presentGroups.map(g => (
            <a
              key={g}
              href={`#${letterId(g)}`}
              style={{
                color: 'var(--color-accent-blue)',
                minWidth: '2.2rem',
                padding: '0.3rem 0.45rem',
                textAlign: 'center',
                border: '1px solid rgba(148,163,184,0.25)',
                borderRadius: '0.3rem',
              }}
            >
              {g === 'Greek' ? 'Greek (γ, ρ, σ…)' : g}
            </a>
          ))}
        </nav>
      )}

      {terms.length === 0 && (
        <p style={{ color: 'var(--color-text-muted)' }}>
          No term matches “{filter.trim()}”. The glossary covers this framework&apos;s own vocabulary;
          survey names and statistics are in it too (try <em>SPARC</em>, <em>BTFR</em>, <em>sigma</em>).
        </p>
      )}
      {groups.map(({ g, items }) => (
        <section key={g} aria-labelledby={letterId(g)} style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '0.75rem', margin: '0 0 0.6rem' }}>
            <h2 id={letterId(g)} style={{ fontSize: '1.2rem', margin: 0, scrollMarginTop: '5rem' }}>
              {g === 'Greek' ? 'Greek symbols' : g}
            </h2>
            {!needle && (
              <a href="#glossary-letters" style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                &uarr; letters
              </a>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {items.map(term => (
              <div key={term.term} className="card" id={term.term} style={{ scrollMarginTop: '5rem' }}>
                {/* lowercase-slug alias so /glossary#kill-criterion works as well as the raw-term id */}
                {glossarySlug(term.term) && glossarySlug(term.term) !== term.term && <span id={glossarySlug(term.term)} aria-hidden="true" />}
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: '0.75rem', marginBottom: '0.5rem' }}>
                  <span style={{
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: 'var(--color-accent-violet)',
                    fontFamily: "'Times New Roman', serif",
                    fontStyle: 'italic',
                  }}>
                    {term.term}
                  </span>
                  {/* whitespace matters: without it, screen readers and text extractors
                      concatenate term + fullName ("A2ACWAI-to-AI…") — flex layout ignores it */}
                  {' '}
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>
                    {term.fullName}
                  </span>
                </div>
                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
                  {term.brief}
                </p>
                {term.explanation && (
                  <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem', whiteSpace: 'pre-line' }}>
                    {term.explanation}
                  </p>
                )}
                {term.educationalNote && (
                  <p style={{ color: 'var(--color-accent-warm)', fontSize: '0.8rem', fontStyle: 'italic', marginTop: '0.5rem' }}>
                    Note: {term.educationalNote}
                  </p>
                )}
                {term.learnMore && (
                  <Link
                    href={term.learnMore}
                    style={{ color: 'var(--color-accent-blue)', fontSize: '0.85rem' }}
                  >
                    Learn more &rarr;
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>
      ))}

      <hr style={{ margin: '2rem 0 1.5rem', border: 0, borderTop: '1px solid rgba(148,163,184,0.25)' }} />
      <LabelMap />

      <RelatedConcepts currentPath="/glossary" />
    </>
  );
}
