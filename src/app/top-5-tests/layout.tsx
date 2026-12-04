import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Decisive Tests: Status',
  description: 'The former decisive-test shortlist, now empty: every item excluded, shared with MOND/ΛCDM, or unrunnable',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
