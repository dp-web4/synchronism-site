'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

/** Sections split off Honest Assessment on 2026-12-22. Old links carry the hash only in the browser, so the redirect runs here. */
const MOVED: Record<string, string> = {
  'a2acw-self-audit': '/open-tensions',
  'cosmological-tensions': '/open-tensions',
  'dark-energy': '/open-tensions',
  'density-form-free-null': '/test-record',
  'gc-fork': '/test-record',
  'h0-tension': '/open-tensions',
  'inherited-mond-problems': '/open-tensions',
  'is-gamma-universal': '/open-tensions',
  'landscape': '/open-tensions',
  'ledger-classification': '/test-record',
  'research-outputs': '/open-tensions',
  'structural-tensions': '/open-tensions',
  'test04a': '/test-record',
  'what-failed': '/test-record',
  'what-was-tested': '/test-record',
  'whats-untested': '/open-tensions',
};

export default function MovedAnchors() {
  const router = useRouter();
  useEffect(() => {
    const go = () => {
      const id = window.location.hash.slice(1);
      if (Object.hasOwn(MOVED, id)) router.replace(`${MOVED[id]}#${id}`);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [router]);
  return null;
}
