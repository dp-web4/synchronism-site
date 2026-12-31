import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MRH: Markov Relevancy Horizon',
  description: 'The neighbourhood that matters to a thing: past its edge, the rest of the world can be ignored',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
