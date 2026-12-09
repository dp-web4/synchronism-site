#!/usr/bin/env python3
"""Phone page check (390x844): page scrollWidth, the elements that cause sideways overflow, and where a hash link lands.

Usage: python3 phone_page_check.py BASE_URL OUT_DIR
Written 2026-12-09. The visitor reported Tier 1 at 708 px, Honest Assessment at 425 px and For Researchers at 412 px on
a 390 px screen, and the hero's #alive-or-dead link landing 26,000 px down the landing page.
"""
import sys
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
PAGES = (sys.argv[3].split(',') if len(sys.argv) > 3 else None) or ['/', '/honest-assessment', '/for-researchers', '/tier-1-existing', '/first-encounter', '/dark-energy',
         '/crossover-regime-visualizer', '/wide-binaries', '/why-synchronism', '/learning-paths']
FINDER = """() => {
  const vw = document.documentElement.clientWidth, hits = [];
  for (const el of document.querySelectorAll('body *')) {
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.right <= vw + 1) continue;
    // note whether an ancestor scrolls sideways: those elements usually do not widen the page
    let p = el.parentElement, scrolled = false;
    while (p && p !== document.body) {
      const ox = getComputedStyle(p).overflowX;
      if (ox === 'auto' || ox === 'scroll' || ox === 'hidden') { scrolled = true; break; }
      p = p.parentElement;
    }
    hits.push({tag: el.tagName, inScroller: scrolled, cls: (el.className || '').toString().slice(0, 30), right: Math.round(r.right), top: Math.round(r.top + window.scrollY),
               text: (el.textContent || '').trim().slice(0, 70)});
  }
  hits.sort((a, b) => (a.inScroller - b.inScroller) || (b.right - a.right));
  return hits.slice(0, 6);
}"""
with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2)
    pg = ctx.new_page()
    for path in PAGES:
        pg.goto(base + path, wait_until='networkidle')
        sw = pg.evaluate('document.documentElement.scrollWidth')
        print(f'{path}: scrollWidth={sw}')
        if sw > 391:
            for h in pg.evaluate(FINDER):
                print('   overflow:', h)
    # where the hero link lands
    pg.goto(base + '/', wait_until='networkidle')
    pg.click('a[href="#alive-or-dead"]')
    pg.wait_for_timeout(600)
    y = pg.evaluate('window.scrollY')
    divider = pg.evaluate("document.getElementById('checking-the-work').getBoundingClientRect().top + window.scrollY")
    print(f'hero link lands at scrollY={y:.0f}; the checkers divider is at {divider:.0f}; page height '
          f"{pg.evaluate('document.documentElement.scrollHeight')}")
    pg.screenshot(path=f'{out}/alive_or_dead_landing.png')
    # badge definitions anchor: is the nine-badge table visible on arrival?
    pg.goto(base + '/honest-assessment#validation-badge-definitions', wait_until='networkidle')
    pg.wait_for_timeout(600)
    vis = pg.evaluate("""() => { const e = document.getElementById('badge-table'); const r = e.getBoundingClientRect();
        return {h: Math.round(r.height), top: Math.round(r.top)}; }""")
    print('badge table on arrival:', vis)
    pg.screenshot(path=f'{out}/badge_definitions.png')
    for path, name in [('/dark-energy', 'dark_energy_top'), ('/crossover-regime-visualizer', 'crossover_top'),
                       ('/first-encounter', 'first_encounter_top')]:
        pg.goto(base + path, wait_until='networkidle')
        pg.screenshot(path=f'{out}/{name}.png')
    pg.goto(base + '/crossover-regime-visualizer', wait_until='networkidle')
    pg.locator('input[type=range]').first.scroll_into_view_if_needed()
    pg.screenshot(path=f'{out}/crossover_slider.png')
    b.close()
