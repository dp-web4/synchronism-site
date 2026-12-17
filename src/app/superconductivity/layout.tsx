import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Superconductivity',
  description: 'A BCS-type formula with an extra factor \u03B7: 6.5\u00D7 wrong for YBCO',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
