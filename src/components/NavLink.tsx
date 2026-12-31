'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps } from 'react';

/** Main-nav link that marks the page the reader is on (2026-12-31: "Start Here" was always blue and nothing was marked). */
export default function NavLink({ href, className, title, children }: { href: string } & Pick<ComponentProps<'a'>, 'className' | 'title' | 'children'>) {
  const current = usePathname() === href;
  return (
    <Link
      href={href}
      className={className}
      title={title}
      aria-current={current ? 'page' : undefined}
      style={{
        fontSize: '0.9rem',
        textDecoration: current ? 'underline' : 'none',
        textUnderlineOffset: '0.3em',
        ...(className ? {} : { color: current ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }),
        ...(current ? { fontWeight: 600 } : {}),
      }}
    >
      {children}
    </Link>
  );
}
