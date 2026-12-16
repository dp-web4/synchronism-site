import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Reference Density (\u03C1_crit)',
  description: '\u03C1_crit = 0.028\u00B7V^0.5 in the archive: where C(\u03C1) bends, a reference density, not a transition point',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
