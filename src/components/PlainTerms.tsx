import Link from 'next/link';

// One-sentence translation for readers without the statistics vocabulary.
export default function PlainTerms({ children }: { children: React.ReactNode }) {
  return (
    <p style={{ background: 'rgba(59,130,246,0.07)', borderLeft: '3px solid rgba(59,130,246,0.5)', borderRadius: '4px', padding: '0.5rem 0.75rem', fontSize: '0.85rem', color: 'var(--color-text-secondary)', margin: '0.5rem 0' }}>
      <strong>In plain terms:</strong> {children}{' '}
      <Link href="/glossary" style={{ color: 'var(--color-accent-blue)' }}>Glossary&nbsp;&rarr;</Link>
    </p>
  );
}
