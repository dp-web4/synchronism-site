import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Core Idea',
  description: 'The one-equation attempt, and where it failed',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
