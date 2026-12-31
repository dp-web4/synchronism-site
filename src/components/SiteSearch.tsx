'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { searchPages, NavItem, getCategory } from '@/lib/navigation';

/** Match "ncorr" to "N_corr" and "audited negative" to "Audited-Negative". */
const normalize = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');

const TIER_PAGES: [number, string, string][] = [
  [10, '/tier-1-existing', 'Tier 1: existing data'],
  [14, '/tier-2-pilots', 'Tier 2: pilot experiments'],
  [21, '/tier-3-major', 'Tier 3: major experiments'],
  [24, '/tier-4-frontier', 'Tier 4: frontier'],
  [26, '/tier-1-existing', 'Added after the registry closed; listed with Tier 1'],
];

/** "test-09", "TEST 9" and "test-04a" go straight to the card. */
function testResult(query: string): NavItem[] {
  const m = /^test[\s-]*0?(\d{1,2})(a?)s?$/i.exec(query.trim());
  if (!m) return [];
  const n = Number(m[1]);
  const tier = n >= 1 ? TIER_PAGES.find(([max]) => n <= max) : undefined;
  if (!tier) return [];
  const id = `TEST-${String(n).padStart(2, '0')}${n === 4 ? m[2].toLowerCase() : ''}`;
  return [{ title: id, href: `${tier[1]}#${id}`, desc: tier[2] }];
}

/** "badge" and "label" go to the one page that lists them all (visitor 2026-12-26: the search returned single badges only). */
function labelResult(query: string): NavItem[] {
  return /^(badge|label)s?$/i.test(query.trim())
    ? [{ title: 'How to read labels on this site', href: '/glossary#label-map', desc: 'Every badge and label, in one table' }]
    : [];
}

/** "contact", "feedback" or "report" goes to the public issue tracker (2026-12-31: the search found nothing). */
function contactResult(query: string): NavItem[] {
  return /^(contact|feedback|report|email|issue)/i.test(query.trim())
    ? [{ title: 'Report an issue or ask a question', href: 'https://github.com/dp-web4/synchronism-site/issues', desc: 'Public tracker on GitHub (needs a GitHub account)' }]
    : [];
}

export default function SiteSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<NavItem[]>([]);
  // Glossary entries load on first focus, so the term text stays out of every page's bundle.
  const [glossary, setGlossary] = useState<NavItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (query.length >= 2) {
      const q = normalize(query);
      const tests = [...testResult(query), ...labelResult(query), ...contactResult(query)];
      // Short queries must start a word: "ice" is not a hit in "choice" (2026-12-20).
      const hit = (title: string) => q.length >= 4 ? normalize(title).includes(q)
        : normalize(title).startsWith(q) || title.split(/[\s:(),/-]+/).some(w => normalize(w).startsWith(q));
      const words = glossary.filter(t => hit(t.title))
        .sort((a, b) => Number(normalize(b.title).startsWith(q)) - Number(normalize(a.title).startsWith(q)) || a.title.length - b.title.length)
        .slice(0, 4);
      setResults([...tests, ...searchPages(query).slice(0, 8 - tests.length - words.length), ...words]);
      setSelectedIndex(0);
    } else {
      setResults([]);
    }
  }, [query, glossary]);

  const loadGlossary = () => {
    if (glossary.length > 0) return;
    import('@/lib/terms').then(({ terms }) => setGlossary(Object.values(terms).map(t => ({
      title: t.fullName && t.fullName !== t.term ? `${t.term}: ${t.fullName}` : t.term,
      href: `/glossary#${encodeURIComponent(t.term)}`,
      desc: t.brief,
    }))));
  };

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(i => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(i => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      router.push(results[selectedIndex].href);
      setIsOpen(false);
      setQuery('');
    } else if (e.key === 'Escape') {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    function handleGlobalKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setIsOpen(true);
      }
    }
    document.addEventListener('keydown', handleGlobalKeyDown);
    return () => document.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          background: 'var(--color-dark-surface)',
          border: '1px solid var(--color-dark-border)',
          borderRadius: '0.5rem',
          padding: '0.375rem 0.75rem',
        }}
      >
        <svg
          width="16" height="16" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" strokeWidth="2"
          strokeLinecap="round" strokeLinejoin="round"
          style={{ color: 'var(--color-text-muted)', flexShrink: 0 }}
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search..."
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
          onFocus={() => { setIsOpen(true); loadGlossary(); }}
          onKeyDown={handleKeyDown}
          aria-label="Search pages and glossary"
          style={{
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--color-text-primary)',
            fontSize: '0.875rem',
            width: '120px',
          }}
        />
      </div>

      {isOpen && results.length > 0 && (
        <div
          role="listbox"
          style={{
            position: 'absolute',
            top: 'calc(100% + 0.5rem)',
            right: 0,
            width: '320px',
            maxWidth: 'calc(100vw - 2rem)',
            maxHeight: '400px',
            overflowY: 'auto',
            background: 'var(--color-dark-surface)',
            border: '1px solid var(--color-dark-border)',
            borderRadius: '0.5rem',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
            zIndex: 1000,
          }}
        >
          {results.map((page, idx) => {
            const category = page.href.startsWith('/glossary#') ? 'Glossary' : getCategory(page.href.split('#')[0]);
            const isSelected = idx === selectedIndex;

            return (
              <button
                key={page.href}
                role="option"
                aria-selected={isSelected}
                onClick={() => { router.push(page.href); setIsOpen(false); setQuery(''); }}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '0.75rem 1rem',
                  textAlign: 'left',
                  border: 'none',
                  background: isSelected ? 'rgba(139, 92, 246, 0.15)' : 'transparent',
                  cursor: 'pointer',
                  borderBottom: idx < results.length - 1 ? '1px solid var(--color-dark-border)' : 'none',
                }}
                onMouseEnter={() => setSelectedIndex(idx)}
              >
                <div style={{
                  fontSize: '0.875rem',
                  fontWeight: 500,
                  color: 'var(--color-text-primary)',
                  marginBottom: '0.125rem'
                }}>
                  {page.title}
                </div>
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <span style={{
                    fontSize: '0.75rem',
                    color: 'var(--color-text-muted)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}>
                    {page.desc}
                  </span>
                  {category && (
                    <span style={{
                      fontSize: '0.65rem',
                      padding: '0.125rem 0.375rem',
                      background: 'var(--color-dark-border)',
                      borderRadius: '0.25rem',
                      color: 'var(--color-text-secondary)',
                      whiteSpace: 'nowrap',
                      flexShrink: 0
                    }}>
                      {category}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 0.5rem)',
            right: 0,
            width: '280px',
            maxWidth: 'calc(100vw - 2rem)',
            padding: '1rem',
            background: 'var(--color-dark-surface)',
            border: '1px solid var(--color-dark-border)',
            borderRadius: '0.5rem',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.3)',
            zIndex: 1000,
            textAlign: 'center',
            fontSize: '0.875rem',
            color: 'var(--color-text-muted)',
          }}
        >
          Nothing found for &ldquo;{query}&rdquo;. Try the{' '}
          <button
            onClick={() => { router.push('/glossary'); setIsOpen(false); setQuery(''); }}
            style={{ background: 'none', border: 'none', padding: 0, color: 'var(--color-accent-blue)', textDecoration: 'underline', cursor: 'pointer', font: 'inherit' }}
          >
            glossary
          </button>.
        </div>
      )}
    </div>
  );
}
