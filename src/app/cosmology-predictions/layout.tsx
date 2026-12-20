import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cosmology Predictions',
  description: 'Five cosmology and survey predictions and what became of each',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
