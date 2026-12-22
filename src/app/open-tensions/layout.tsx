import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Open Tensions',
  description: 'Structural tensions, what is untested, inherited MOND problems, and the modified-gravity landscape',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
