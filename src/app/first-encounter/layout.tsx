import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'First Encounter',
  description: 'A guided walk through the idea and the equation, starting with ice',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
