import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Compression Trust Experiment',
  description: 'Simulated agents that share beliefs: a little sharing helps a lot, and there is no threshold',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
