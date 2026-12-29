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
    default: 'Synchronism | Coherence, emergence, and cross-scale feedback',
  },
  description:
    "Synchronism investigates emergence through coherence and cross-scale feedback. Explore a proposed physical model, its openly documented failed tests, and the broader research questions.",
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
          {/* Search sits outside the link row so the row can scroll sideways on a phone
              without clipping the search dropdown. */}
          <div className="nav-search"><SiteSearch /></div>
          <nav className="nav-links" aria-label="Main navigation">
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
            {/* 2026-12-12: Honest Assessment and Glossary moved forward. On a 390 px phone the nav scrolls sideways and they sat at
                x = 966 / 612 px, two swipes off-screen (visitor tech-writer persona). */}
            <Link
              href="/honest-assessment"
              className="honest-link"
              title="What works, what failed, what we don't know"
            >
              Honest Assessment
            </Link>
            <Link
              href="/glossary"
              style={{ color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.9rem' }}
              title={`${GLOSSARY_TERM_COUNT} terms defined`}
            >
              Glossary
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
            <Link href="/all-pages">All Pages</Link>
            {' \u00B7 '}
            <Link href="/research-philosophy">Research Philosophy</Link>
            {' \u00B7 '}
            <Link href="/for-researchers" title="What's citable - the numbered artifacts, each with its limits">For Researchers</Link>
            {' \u00B7 '}
            <a href="https://dp-web4.github.io/Synchronism/whitepaper/index.html" target="_blank" rel="noreferrer">
              Whitepaper
            </a>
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
            0 confirmed predictions &middot; <strong>6 refutations</strong>{' '}
            &rarr;{' '}
            <Link href="/honest-assessment#refutation-ledger" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>ledger</Link>
            {' \u00B7 '}
            <Link href="/count-rules#count-rule" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>counting rules</Link>
            {' \u00B7 '}
            <Link href="/count-rules#pending-decisions" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>decisions pending on the project lead</Link>
            {' \u00B7 '}
            <Link href="/what-synchronism-is-not" style={{ color: 'var(--color-text-muted)' }}>What this is not &rarr;</Link>
            {' \u00B7 '}
            <Link href="/changelog" style={{ color: 'var(--color-text-muted)', textDecoration: 'underline' }}>changelog</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
