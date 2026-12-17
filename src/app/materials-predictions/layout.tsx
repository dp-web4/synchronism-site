import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Materials Predictions',
  description: 'Two proposed design rules, both withdrawn',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
