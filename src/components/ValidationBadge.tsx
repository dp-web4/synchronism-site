'use client';

import { useState } from 'react';
import type { ValidationStatus } from '@/lib/types';
import { badgeOneLiner, capitalize } from '@/lib/statusLabels';

const def = (name: string) => capitalize(badgeOneLiner(name));

interface ValidationBadgeProps {
  status: ValidationStatus;
  label?: string;
}

/**
 * Two families of badges (see `src/lib/types.ts` for full discipline).
 *
 * Prefer MRH-relationship tags for in-flight work. Descriptive tags describe
 * empirical relationships. `validated` / `supported` are deprecated.
 *
 * Rationale (from `forum/post-kimi-reframe-site-update-instructions-2026-05-28.md` §1):
 * per dp 2026-05-28, *"we're not at a stage where anything can be honestly claimed
 * as 'established'."*
 */
const statusConfig: Record<ValidationStatus, { className: string; defaultLabel: string; definition: string }> = {
  // MRH-relationship tags (preferred)
  'active-mrh':       { className: 'badge badge-active-mrh',       defaultLabel: 'Active-MRH',        definition: def('Active-MRH') },
  'parallel-paths':   { className: 'badge badge-parallel-paths',   defaultLabel: 'Parallel-Paths',    definition: def('Parallel-Paths') },
  'sidelined':        { className: 'badge badge-sidelined',        defaultLabel: 'Sidelined',         definition: def('Sidelined') },
  'superseded':       { className: 'badge badge-superseded',       defaultLabel: 'Superseded',        definition: def('Superseded') },
  'audited-negative': { className: 'badge badge-audited-negative', defaultLabel: 'Audited-Negative',  definition: def('Audited-Negative') },
  // Descriptive tags
  untested:           { className: 'badge badge-untested',         defaultLabel: 'Untested',          definition: def('Untested') },
  failed:             { className: 'badge badge-failed',           defaultLabel: 'Failed',            definition: def('Failed') },
  speculative:        { className: 'badge badge-speculative',      defaultLabel: 'Speculative',       definition: def('Speculative') },
  reparametrization:  { className: 'badge badge-reparametrization', defaultLabel: 'Reparametrization', definition: def('Reparametrization') },
  // Deprecated — kept for back-compat; do not use in new code
  validated:          { className: 'badge badge-validated',        defaultLabel: 'Validated',         definition: 'Deprecated badge — see Honest Assessment for current taxonomy' },
  supported:          { className: 'badge badge-supported',        defaultLabel: 'Strongly Supported', definition: 'Deprecated badge — see Honest Assessment for current taxonomy' },
};

export default function ValidationBadge({ status, label }: ValidationBadgeProps) {
  const [open, setOpen] = useState(false);
  const config = statusConfig[status];
  // Contract (2026-07-08): every badge displays its formal status name, even when a
  // free-text finding label is supplied — labels describe the specific result, they
  // are not additional badge types. Skip the prefix if the label already contains it.
  // 2026-12-09: the pill holds the status name only; a free-text label renders beside it in normal case.
  // Upper-casing 30-50 word labels turned γ into Γ and σ into Σ (a different symbol on this site), and three
  // simulated readers skipped everything after the first word.
  const name = config.defaultLabel;
  let note = label ?? '';
  if (note.toLowerCase().startsWith(name.toLowerCase())) note = note.slice(name.length);
  note = note.replace(/^[\s—–:|-]+/, '');
  // 2026-12-16: a tap shows the one-line definition in place, with the full list one tap further (it used to jump
  // into a 30,000-word page). Spans with handlers, not <button>/<a>: badges sit inside card <Link>s, where nested
  // interactive elements are invalid HTML; stopPropagation keeps the card link from firing.
  const definitionsHref = '/honest-assessment#validation-badge-definitions';
  return (
    <span>
      <span
        className={config.className}
        title={`${name}: ${config.definition}`}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={`${name}: what this badge means`}
        style={{ cursor: 'help' }}
        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setOpen(o => !o); }}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); setOpen(o => !o); } }}
      >
        {name}
        <span aria-hidden="true" style={{ marginLeft: '0.35em', opacity: 0.7, fontSize: '0.85em' }}>&#x24D8;</span>
      </span>
      {open && (
        <span style={{ display: 'block', margin: '0.35rem 0', padding: '0.4rem 0.6rem', fontSize: '0.8rem', lineHeight: 1.5, fontWeight: 400, textTransform: 'none', letterSpacing: 0, color: 'var(--color-text-secondary)', background: 'rgba(148,163,184,0.1)', borderRadius: '0.25rem' }}>
          {config.definition}.{' '}
          <span
            role="link"
            tabIndex={0}
            style={{ color: 'var(--color-accent-blue)', cursor: 'pointer', textDecoration: 'underline' }}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.location.assign(definitionsHref); }}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); window.location.assign(definitionsHref); } }}
          >
            All badges
          </span>
        </span>
      )}
      {note && (
        <span style={{ marginLeft: '0.45em', fontSize: '0.8rem', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{note}</span>
      )}
    </span>
  );
}
