'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';

/** Sections split off Honest Assessment on 2026-12-22 and 2026-12-28. Old links carry the hash only in the browser, so the redirect runs here. */
const MOVED: Record<string, Record<string, string>> = {
  '/honest-assessment': {
    'a2acw-self-audit': '/open-tensions',
    'cosmological-tensions': '/open-tensions',
    'dark-energy': '/open-tensions',
    'count-rule': '/count-rules',
    'decisions-pending': '/count-rules',
    'density-form-free-null': '/test-record',
    'gc-fork': '/test-record',
    'h0-tension': '/open-tensions',
    'how-firm-is-the-6': '/count-rules',
    'inherited-mond-problems': '/open-tensions',
    'is-gamma-universal': '/open-tensions',
    'landscape': '/open-tensions',
    'ledger-classification': '/test-record',
    'pending-decisions': '/count-rules',
    'research-outputs': '/open-tensions',
    'structural-tensions': '/open-tensions',
    'test04a': '/test-record',
    'union': '/count-rules',
    'what-failed': '/test-record',
    'what-was-tested': '/test-record',
    'whats-untested': '/open-tensions',
  },
  // The landing's scoreboard moved to its own page on 2027-01-01.
  '/': {
    'activity': '/scoreboard',
    'alive-or-dead-detail': '/scoreboard',
    'bell-and-clock': '/scoreboard',
    'family-not-one-theory': '/scoreboard',
    'sector-status': '/scoreboard',
    'terms-on-this-page': '/scoreboard',
    'why-keep-reading': '/scoreboard',
  },
  // Split into one page per result on 2026-12-27.
  '/for-researchers': {
    'a2acw-open-question': '/for-researchers/ai-review',
    'c-a-planets': '/for-researchers/boost-ceiling',
    'cai-differences': '/for-researchers/what-differs',
    'chsh': '/for-researchers/bell-check',
    'dim4-liv': '/for-researchers/lorentz-violation',
    'distinct-content': '/for-researchers/what-differs',
    'dynamics-per-branch': '/for-researchers/dynamics',
    'forward-data': '/for-researchers/upcoming-data',
    'front-page-question': '/for-researchers/front-page-question',
    'gc-window': '/for-researchers/gc-window',
    'gdot-llr': '/lunar-ranging-bound',
    'grid-anisotropy': '/for-researchers/what-differs',
    'l3-acceleration': '/for-researchers/dynamics',
    'locality-no-go': '/for-researchers/local-density',
    'oracle-result': '/for-researchers/ai-review',
    'ot-a0z': '/for-researchers/other-theories',
    'ot-cassini': '/for-researchers/other-theories',
    'ot-draco': '/for-researchers/other-theories',
    'ot-open-clusters': '/for-researchers/other-theories',
    'ot-wide-binaries': '/for-researchers/other-theories',
    'other-theories': '/for-researchers/other-theories',
    'prior-art': '/for-researchers/front-page-question',
    'relativistic-gaps': '/for-researchers/what-differs',
    'snapshot-vs-memory': '/for-researchers/front-page-question',
    'unidentifiability': '/for-researchers/unidentifiability',
    'which-dynamics': '/for-researchers/dynamics',
  },
};

export default function MovedAnchors() {
  const router = useRouter();
  const pathname = usePathname();
  useEffect(() => {
    const go = () => {
      const id = window.location.hash.slice(1);
      const moved = MOVED[pathname] ?? {};
      if (Object.hasOwn(moved, id)) router.replace(`${moved[id]}#${id}`);
    };
    go();
    window.addEventListener('hashchange', go);
    return () => window.removeEventListener('hashchange', go);
  }, [router, pathname]);
  return null;
}
