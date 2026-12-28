import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  const link = { color: 'var(--color-accent-blue)' };
  return (
    <section className="section content-width">
      <h1>Page not found</h1>
      <p>There is no page at this address. It may have moved, or the link may be wrong.</p>
      <p>
        Try <Link href="/all-pages" style={link}>All Pages</Link>, the <Link href="/glossary" style={link}>glossary</Link>, or{' '}
        <Link href="/" style={link}>the front page</Link>. The search box at the top looks through every page title.
      </p>
    </section>
  );
}
