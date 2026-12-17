import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Chemistry Limitations',
  description: 'Melting points (53% error), Hall coefficient, magnetism',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
