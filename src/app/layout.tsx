import type { Metadata } from "next";
import Link from "next/link";
import SiteSearch from "@/components/SiteSearch";
import { getAllTerms } from "@/lib/terms";
import "./globals.css";

// Derived, not hand-written: the nav tooltip read "30+ terms defined" while the glossary held
// 72, which a docs-audit simulated-visitor pass (2026-07-27) caught as stale metadata under-selling the
// site's strongest reference page. Computing it removes the class of defect, not just the instance.
const GLOSSARY_TERM_COUNT = getAllTerms().length;

export const metadata: Metadata = {
  title: {
    template: '%s | Synchronism',
    default: 'Synchronism | What if one equation described reality from quantum to cosmic?',
  },
  description:
    "Synchronism: a proposed one-equation framework, tested in public — what it claimed, where it failed, and what the failures rule out for any theory of its shape. Interactive tools, an honest assessment, and a prediction ledger.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="navbar">
          <Link href="/" className="nav-logo">Synchronism</Link>
          <nav className="nav-links" aria-label="Main navigation">
            <SiteSearch />
            <Link
              href="/why-synchronism"
              style={{ color: 'var(--color-accent-blue)', textDecoration: 'none', fontSize: '0.9rem', fontWeight: 600 }}
              title="New here? Start with Why Synchronism? — step 1 of the Beginner Path"
            >
              Start Here
            </Link>
            <Link
              href="/learning-paths"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title="Choose by level (Beginner → Advanced) or by topic (Physics, Chemistry, Philosophy, Methodology)"
            >
              Learning Paths
            </Link>
            <Link
              href="/tier-1-existing"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title="Tier 1 tests using existing datasets"
            >
              Tier 1: Existing Data
            </Link>
            <Link
              href="/test-catalog"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title="26 test IDs by tier (24 registry + 2 added later)"
            >
              Test Roadmap
            </Link>
            <Link
              href="/interactive-tools"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title="Interactive tools"
            >
              Interactive Tools
            </Link>
            <Link
              href="/glossary"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title={`${GLOSSARY_TERM_COUNT} terms defined`}
            >
              Glossary
            </Link>
            <Link
              href="/research-philosophy"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title="Methodology, falsifiability, badge families (definitions on Honest Assessment)"
            >
              Research Philosophy
            </Link>
            {/* Promoted from footer-only to the top nav 2026-09-18. Three of four visitor
                personas on 2026-09-18 independently named this the site's actual product and
                the clearest IA misalignment on the site: the landing page says the autopsy is
                the product, and the page packaging the autopsy was reachable only by scrolling. */}
            <Link
              href="/for-researchers"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title="The citable negative results — what this program produced that transfers"
            >
              For Researchers
            </Link>
            <Link
              href="/honest-assessment"
              className="honest-link"
              title="What works, what failed, what we don't know"
            >
              Honest Assessment
            </Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="footer">
          <p>
            Synchronism is an experimental research framework.{' '}
            <Link href="/honest-assessment">See what works and what doesn&apos;t.</Link>
          </p>
          <p style={{ marginTop: '0.5rem', lineHeight: 1.8 }}>
            <Link href="/why-synchronism">Start Here: Why Synchronism?</Link>
            {' \u00B7 '}
            <Link href="/first-encounter">First Encounter</Link>
            {' \u00B7 '}
            <Link href="/learning-paths">Learning Paths</Link>
            {' \u00B7 '}
            <Link href="/key-claims">Key Claims</Link>
            {' \u00B7 '}
            <Link href="/honest-assessment">Honest Assessment</Link>
            {' \u00B7 '}
            <Link href="/tier-1-existing">Tier 1: Existing Data</Link>
            {' \u00B7 '}
            <Link href="/test-catalog">Test Roadmap</Link>
          </p>
          <p style={{ marginTop: '0.25rem', lineHeight: 1.8 }}>
            <Link href="/interactive-tools">Interactive Tools</Link>
            {' \u00B7 '}
            <Link href="/glossary">Glossary</Link>
            {' \u00B7 '}
            <Link href="/research-philosophy">Research Philosophy</Link>
            {' \u00B7 '}
            <Link href="/for-researchers" title="What's citable - the numbered artifacts, each with its limits">For Researchers</Link>
            {' \u00B7 '}
            <a href="https://github.com/dp-web4/Synchronism" target="_blank" rel="noreferrer">
              Research Archive
            </a>
            {' \u00B7 '}
            <a href="https://github.com/dp-web4/synchronism-site/issues" target="_blank" rel="noreferrer">
              Report an Issue
            </a>
          </p>
          <p style={{ marginTop: '0.5rem', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            All sessions, derivations, and failures are public.{' '}
            0 confirmed predictions &middot; <strong>6 refutations executed</strong> under the current counting rule (4&ndash;8 under rules on file, depending on how close calls and shared causes are counted). By kind, in rows: 2 rows refute the framework&apos;s own content on data (TEST-09 and TEST-10, one shared root, the boost ceiling; TEST-10 under every counting rule), 1 row disfavours it at about 2&sigma; (the &gamma;&nbsp;=&nbsp;2 pin), 1 inherited from MOND, 1 unmeetable registration, 1 construction check; several of the strongest exclusions of its own equations (density-keyed law, covariant dark-energy completion) were run without a prior failure condition and sit outside the count{' '}
            &rarr;{' '}
            <Link href="/honest-assessment#what-was-tested" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>ledger</Link>
            {' \u00B7 '}
            <Link href="/honest-assessment#count-rule" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>counting rules</Link>
            {' \u00B7 '}
            <Link href="/honest-assessment#pending-decisions" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>decisions pending on the project lead</Link>
            {' \u00B7 '}
            <Link href="/what-synchronism-is-not" style={{ color: 'var(--color-text-muted)' }}>What this is not &rarr;</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
