import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Test Record',
  description: 'Every test that was run and what failed, in full',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
