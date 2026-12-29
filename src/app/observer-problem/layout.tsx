import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'The Observer Problem',
  description: 'One observer, many witnesses. How can a partial view be accurate?',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
