import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Status Dashboard',
  description: 'February 2026 snapshot, kept as history; current status is on Honest Assessment',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
