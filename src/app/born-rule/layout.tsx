import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Born Rule: An Equivalent Formulation',
  description: 'Restates the Born rule; assumes the answer in one step, so not a derivation',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
