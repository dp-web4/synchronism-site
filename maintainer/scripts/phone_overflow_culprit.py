#!/usr/bin/env python3
"""Find which element widens a page on a 390 px phone: hide each outermost too-wide element in turn and re-measure.

Usage: python3 phone_overflow_culprit.py BASE_URL /path1,/path2
Written 2026-12-09: a bounding-box scan alone could not tell a table inside a working scroller from one that widens the page.
"""
import sys
from playwright.sync_api import sync_playwright

base = sys.argv[1].rstrip('/')
JS = """() => {
  const de = document.documentElement, vw = de.clientWidth, base = de.scrollWidth, out = [];
  const wide = [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.right > vw + 1; });
  const set = new Set(wide);
  const outer = wide.filter(e => !set.has(e.parentElement));
  for (const e of outer) {
    const old = e.style.display; e.style.display = 'none';
    const now = de.scrollWidth; e.style.display = old;
    if (now < base) out.push({tag: e.tagName, cls: (e.className || '').toString().slice(0, 40), drop: base - now,
      top: Math.round(e.getBoundingClientRect().top + scrollY), text: (e.textContent || '').trim().slice(0, 80),
      parent: e.parentElement.tagName + '.' + (e.parentElement.className || '').toString().slice(0, 30)});
  }
  // content that spills out of a box whose own rectangle fits (an unbreakable string, a nowrap span)
  const spill = [];
  for (const e of document.querySelectorAll('body *')) {
    if (e.scrollWidth <= e.clientWidth + 1 || e.clientWidth === 0) continue;
    const cs = getComputedStyle(e);
    if (cs.overflowX !== 'visible') continue;
    const r = e.getBoundingClientRect();
    if (r.left + e.scrollWidth <= vw + 1) continue;
    if ([...e.children].some(c => c.scrollWidth > c.clientWidth + 1 && getComputedStyle(c).overflowX === 'visible' && c.getBoundingClientRect().left + c.scrollWidth > vw + 1)) continue;
    spill.push({tag: e.tagName, cls: (e.className || '').toString().slice(0, 40), reach: Math.round(r.left + e.scrollWidth),
      top: Math.round(r.top + scrollY), ws: cs.whiteSpace, disp: cs.display, text: (e.textContent || '').trim().slice(0, 90)});
  }
  return {base, vw, n: outer.length, out, spill};
}"""
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2).new_page()
    for path in sys.argv[2].split(','):
        pg.goto(base + path, wait_until='networkidle')
        r = pg.evaluate(JS)
        print(path, 'scrollWidth', r['base'], 'outermost wide elements', r['n'])
        for h in r['out']:
            print('   ', h)
        for h in r['spill']:
            print('    spill:', h)
    b.close()
