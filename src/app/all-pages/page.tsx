import Link from 'next/link';
import Breadcrumbs from '@/components/Breadcrumbs';
import { navigationTree } from '@/lib/navigation';

export const metadata = {
  title: 'All Pages',
  description: 'Every page on the site, by section',
};

/** The full page list (2026-12-20). It existed only as a tab about ten phone screens down the landing page. */
export default function AllPages() {
  return (
    <>
      <Breadcrumbs currentPath="/all-pages" />
      <h1>All Pages</h1>
      <section className="section content-width">
        {Object.entries(navigationTree).map(([category, pages]) => (
          <div key={category} style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.1rem' }}>{category}</h2>
            <ul>
              {pages.map(p => (
                <li key={p.href}>
                  <Link href={p.href} style={{ color: 'var(--color-accent-blue)' }}>{p.title}</Link>
                  <span style={{ color: 'var(--color-text-muted)' }}>: {p.desc}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  );
}
