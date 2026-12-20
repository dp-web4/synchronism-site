import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Quantum Predictions',
  description: 'Two formulas that restate known physics, and 6 protocols (1 run, 1 closed)',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
