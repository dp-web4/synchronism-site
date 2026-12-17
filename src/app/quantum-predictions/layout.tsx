import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Quantum Predictions',
  description: 'Two formulas that restate known physics, and 6 protocols (2 run)',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
