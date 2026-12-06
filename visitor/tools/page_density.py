#!/usr/bin/env python3
"""How much text a human meets on a page: the numbers WebFetch hides.

WebFetch hands the persona a text extract, so a 250-word paragraph and a 40-word one look
alike. This prints what a human reader actually faces, from the served HTML:

  python3 visitor/tools/page_density.py https://synchronism-site.vercel.app/

- words before the first h2 (roughly the opening screen and a scroll on a phone)
- paragraph lengths: how many run over 60 and 100 words, and the longest
- mean sentence length
- total words on the page, with nav, footer, scripts and styles excluded

Stdlib only. A reading aid for the visitor track, not a score to optimise.
"""
import re
import sys
import urllib.request
from html.parser import HTMLParser

SKIP = {"script", "style", "nav", "footer", "noscript", "svg", "head"}
BLOCK = {"p", "li", "td", "th", "h1", "h2", "h3", "h4", "summary", "blockquote", "figcaption"}


class Collect(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.skip = 0
        self.blocks = []  # (tag, text, seen_h2_before)
        self.stack = []
        self.buf = []
        self.seen_h2 = False

    def handle_starttag(self, tag, attrs):
        if tag in SKIP:
            self.skip += 1
        elif not self.skip and tag in BLOCK:
            self.flush()
            self.stack.append(tag)

    def handle_endtag(self, tag):
        if tag in SKIP:
            self.skip = max(0, self.skip - 1)
        elif not self.skip and tag in BLOCK:
            self.flush()
            if tag == "h2":
                self.seen_h2 = True

    def handle_data(self, data):
        if not self.skip:
            self.buf.append(data)

    def flush(self):
        text = " ".join("".join(self.buf).split())
        self.buf = []
        if text:
            tag = self.stack[-1] if self.stack else "text"
            self.blocks.append((tag, text, self.seen_h2))
        if self.stack:
            self.stack.pop()


def words(s):
    return len(re.findall(r"[\w’'-]+", s))


def main(url):
    req = urllib.request.Request(url, headers={"User-Agent": "synchronism-visitor-density/1"})
    html = urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "replace")
    c = Collect()
    c.feed(html)
    c.flush()
    paras = [t for tag, t, _ in c.blocks if tag in ("p", "li", "blockquote", "text")]
    plens = sorted((words(t) for t in paras), reverse=True)
    before_h2 = sum(words(t) for _, t, seen in c.blocks if not seen)
    sentences = [s for t in paras for s in re.split(r"(?<=[.!?])\s+", t) if words(s) > 2]
    mean_sent = sum(words(s) for s in sentences) / len(sentences) if sentences else 0
    total = sum(words(t) for _, t, _ in c.blocks)
    print(f"url: {url}")
    print(f"words before the first h2: {before_h2}")
    print(f"paragraphs: {len(plens)}; over 60 words: {sum(n > 60 for n in plens)}; "
          f"over 100 words: {sum(n > 100 for n in plens)}; longest: {plens[0] if plens else 0}")
    print(f"mean sentence length: {mean_sent:.1f} words")
    print(f"total words: {total}")
    if paras:
        longest = max(paras, key=words)
        print(f"longest paragraph starts: {longest[:120]}…")


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit("usage: page_density.py URL")
    main(sys.argv[1])
