#!/usr/bin/env python3
"""Phone layout check: page scrollWidth vs viewport, nav row geometry, and whether every nav link is reachable.

Usage: python3 phone_nav_check.py BASE_URL OUT_DIR
Written 2026-12-08 after the visitor found the nav row 978 px wide on a 390 px viewport (8 of 9 links unreachable).
Also re-tries the Coherence Explorer gamma preset tap that failed under is_mobile emulation.
"""
import sys
from playwright.sync_api import sync_playwright

base, out = sys.argv[1].rstrip('/'), sys.argv[2]
pages = ['/', '/coherence-explorer', '/why-synchronism', '/for-researchers', '/galaxy-plotter', '/test-catalog']
with sync_playwright() as p:
    b = p.chromium.launch()
    for mobile in (False, True):
        ctx = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=mobile, has_touch=mobile, device_scale_factor=2)
        pg = ctx.new_page()
        for path in pages:
            pg.goto(base + path, wait_until='networkidle')
            sw = pg.evaluate('document.documentElement.scrollWidth')
            nav = pg.evaluate("""() => { const n = document.querySelector('nav.nav-links'); const r = n.getBoundingClientRect();
                return {x: r.x, w: r.width, sw: n.scrollWidth, links: n.querySelectorAll('a').length}; }""")
            print(f"mobile={mobile} {path}: page scrollWidth={sw} nav x={nav['x']:.0f} w={nav['w']:.0f} inner={nav['sw']} links={nav['links']}")
        pg.goto(base + '/', wait_until='networkidle')
        pg.screenshot(path=f'{out}/landing_top_mobile{int(mobile)}.png')
        # scroll the nav row to its end and click the last link
        pg.evaluate("document.querySelector('nav.nav-links').scrollLeft = 10000")
        pg.screenshot(path=f'{out}/landing_nav_scrolled_mobile{int(mobile)}.png')
        last = pg.locator('nav.nav-links a').last
        try:
            last.click(timeout=5000)
            pg.wait_for_load_state('networkidle')
            print(f'mobile={mobile} last nav link click -> {pg.url}')
        except Exception as e:
            print(f'mobile={mobile} last nav link click FAILED: {e}')
        pg.goto(base + '/coherence-explorer', wait_until='networkidle')
        btn = pg.get_by_role('button', name='γ = 2', exact=False).first
        try:
            (btn.tap if mobile else btn.click)(timeout=5000)
            print(f'mobile={mobile} gamma=2 preset tap ok')
        except Exception as e:
            print(f'mobile={mobile} gamma=2 preset tap FAILED: {str(e)[:200]}')
        ctx.close()
    b.close()
