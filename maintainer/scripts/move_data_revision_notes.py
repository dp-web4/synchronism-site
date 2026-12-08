#!/usr/bin/env python3
"""Move data-driven revision notes (string fields rendered through a JSX conditional) into /changelog.

extract_revision_notes.py moves literal <details> blocks; it skips `{x && (<details>…)}` because those render
data. This script handles the two data sources that remained after 2026-12-08's cut:

  - /tier-1-existing: `revisionNotes: [ '…', … ]` per test card (11 cards)
  - /what-synchronism-is-not: `note: '…'` per item (3 items)

For each, the strings are appended to maintainer/changelog_blocks.json as a <details> block (strings embedded as
JSON string expressions, so no HTML escaping is needed), the fields are removed from the data, and the page's
render branch and type field are removed. Run build_changelog_page.py afterwards.

Why (maintainer 2026-12-08): the 12-08 technical-writer persona found 21 "Revision note" boxes still live after
/changelog said the notes had moved; Tier 1's 11 per-card boxes were the largest group.
"""
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[2]
STORE = ROOT / 'maintainer' / 'changelog_blocks.json'
STR = r"'((?:[^'\\]|\\.)*)'"


def unescape(s):
    return re.sub(r"\\(.)", r"\1", s)


def block(summary, notes):
    items = '\n'.join(f'    <li>{{{json.dumps(n, ensure_ascii=False)}}}</li>' for n in notes)
    return (f"<details>\n  <summary style={{{{ cursor: 'pointer' }}}}>{summary}</summary>\n"
            f"  <ul style={{{{ margin: '0.4rem 0 0', paddingLeft: '1.1rem' }}}}>\n{items}\n  </ul>\n</details>")


def jsx_text(s):
    return s.replace('&', '&amp;').replace("'", '&apos;').replace('<', '&lt;').replace('>', '&gt;').replace('{', '&#123;').replace('}', '&#125;')


store = json.loads(STORE.read_text(encoding='utf-8'))

# --- Tier 1 ---------------------------------------------------------------------------------------------------
p = ROOT / 'src' / 'app' / 'tier-1-existing' / 'page.tsx'
t = p.read_text(encoding='utf-8')
arr = re.compile(r"\n[ \t]*revisionNotes: \[\n((?:[ \t]*" + STR + r",?\n)+)[ \t]*\],")
moved = 0
for m in list(arr.finditer(t)):
    head = t[:m.start()]
    tid = re.findall(r"id: '(TEST-[^']+)'", head)[-1]
    name = unescape(re.findall(r"name: " + STR, head)[-1])
    notes = [unescape(s) for s in re.findall(STR, m.group(1))]
    store.append({'route': '/tier-1-existing', 'anchor': tid,
                  'jsx': block(f'Revision notes, {tid} {jsx_text(name)} ({len(notes)})', notes)})
    moved += 1
t = arr.sub('', t)
render = re.compile(r"\n[ \t]*\{t\.revisionNotes && t\.revisionNotes\.length > 0 && \(\n.*?\n[ \t]*\)\}", re.S)
assert len(render.findall(t)) == 1, 'tier-1 render branch not found exactly once'
t = render.sub('', t)
t = re.sub(r"\n[ \t]*revisionNotes\?: string\[\];[^\n]*", '', t)
assert 'revisionNotes' not in t, 'tier-1 still mentions revisionNotes'
p.write_text(t, encoding='utf-8')
print(f'tier-1: moved {moved} cards')

# --- What Synchronism Is Not -----------------------------------------------------------------------------------
p = ROOT / 'src' / 'app' / 'what-synchronism-is-not' / 'page.tsx'
t = p.read_text(encoding='utf-8')
field = re.compile(r"\n[ \t]*note: " + STR + r",")
moved = 0
for m in list(field.finditer(t)):
    claim = unescape(re.findall(r"claim: " + STR, t[:m.start()])[-1])
    store.append({'route': '/what-synchronism-is-not', 'anchor': '',
                  'jsx': block(f'Revision note, &ldquo;{jsx_text(claim)}&rdquo;', [unescape(m.group(1))])})
    moved += 1
t = field.sub('', t)
render = re.compile(r"\n[ \t]*\{item\.note && \(\n.*?\n[ \t]*\)\}", re.S)
assert len(render.findall(t)) == 1, 'wsin render branch not found exactly once'
t = render.sub('', t)
t = re.sub(r"\n[ \t]*note\?: [^\n]*", '', t)
p.write_text(t, encoding='utf-8')
print(f'what-synchronism-is-not: moved {moved} notes; remaining "note" mentions: {len(re.findall(r"\\bnote\\b", t))}')

STORE.write_text(json.dumps(store, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
print(f'{len(store)} blocks in {STORE}')
