#!/usr/bin/env python3
"""Move collapsed "Revision note(s)" <details> blocks from site pages into /changelog.

Usage:
  extract_revision_notes.py list FILE...         # per file: blocks, words, nearest anchor
  extract_revision_notes.py list ALL             # every src/app page except /changelog
  extract_revision_notes.py cut  FILE...         # cut the blocks, append them to maintainer/changelog_blocks.json (then run build_changelog_page.py)

Why (maintainer 2026-12-07): all four visitor personas on 2026-12-07 named in-page revision history as the main
cost of the site, and the researcher persona quoted a verbatim pre-September copy kept in one of these blocks
(the landing's "Full list ... kills the γ=2 pin") as if it were current. The pages now show the current claim;
/changelog keeps how it got there, with a link back to where each note sat.

Matching is by tag counting from the <details ...> opening that precedes the summary, so nested <details>
inside a revision block move with it. Blocks nested inside an earlier block are not cut separately.
"""
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[2]
STORE = ROOT / 'maintainer' / 'changelog_blocks.json'
OPEN = re.compile(r'<details\b')
CLOSE = re.compile(r'</details>')
SUMMARY = re.compile(r'<summary[^>]*>\s*Revision notes?\b')


def find_blocks(text):
    blocks = []
    for m in SUMMARY.finditer(text):
        start = text.rfind('<details', 0, m.start())
        if start < 0:
            continue
        depth, pos, end = 0, start, None
        while True:
            o = OPEN.search(text, pos)
            c = CLOSE.search(text, pos)
            if c is None:
                break
            if o is not None and o.start() < c.start():
                depth += 1
                pos = o.end()
            else:
                depth -= 1
                pos = c.end()
                if depth == 0:
                    end = pos
                    break
        # A block that is the body of a JSX conditional (`{x && (<details>…)}`) renders data, not text in the
        # page; cutting it would leave `{x && ()}`. Those are handled at the data source, not here.
        conditional = re.search(r'&&\s*\(\s*$', text[:start]) is not None
        if end is not None and not conditional:
            blocks.append((start, end))
    out = []
    for s, e in sorted(blocks):
        if out and s < out[-1][1]:
            continue
        out.append((s, e))
    return out


def route_of(path):
    rel = path.resolve().relative_to(ROOT / 'src' / 'app').parent.as_posix()
    return '/' if rel == '.' else '/' + rel


def nearest_anchor(text, pos):
    ids = list(re.finditer(r'\bid="([^"]+)"', text[:pos]))
    return ids[-1].group(1) if ids else ''


def main():
    mode, args = sys.argv[1], sys.argv[2:]
    if args == ['ALL']:  # every page except the changelog itself (the shell gate refuses $(...) globs)
        files = sorted(p for p in (ROOT / 'src' / 'app').rglob('page.tsx') if 'changelog' not in p.parts)
    else:
        files = [pathlib.Path(f) for f in args]
    store = json.loads(STORE.read_text()) if STORE.exists() else []
    for path in files:
        text = path.read_text(encoding='utf-8')
        blocks = find_blocks(text)
        route = route_of(path)
        if mode == 'list':
            for s, e in blocks:
                words = len(re.sub(r'<[^>]+>', ' ', text[s:e]).split())
                print(f'{path}:{text.count(chr(10), 0, s) + 1}\t{words} words\t#{nearest_anchor(text, s)}')
            print(f'{path}: {len(blocks)} blocks')
            continue
        new, last = [], 0
        for s, e in blocks:
            store.append({'route': route, 'anchor': nearest_anchor(text, s), 'jsx': text[s:e]})
            new.append(text[last:s])
            last = e
        new.append(text[last:])
        path.write_text(''.join(new), encoding='utf-8')
        print(f'cut {len(blocks)} from {path} ({route})')
    if mode == 'cut':
        STORE.parent.mkdir(parents=True, exist_ok=True)
        STORE.write_text(json.dumps(store, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
        print(f'{len(store)} blocks in {STORE}')


if __name__ == '__main__':
    main()
