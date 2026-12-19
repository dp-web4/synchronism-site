import { Fragment, type ReactNode } from 'react';

// Data strings on the tool pages are plain text, so "ρ_crit" and "N_corr" rendered with a literal underscore
// while the prose around them used <sub> (visitor log 2026-12-19). typeset() turns `X_word` into X<sub>word</sub>
// at render time. It only touches a letter run directly followed by "_" and a word, so file names with
// underscores are left alone: only whitelisted subscripts are converted, and only when the token is not part of a
// longer underscored name.
const SUB = /(?<![\w.])([A-Za-zρΩσγΣΦΛμνεΥ]{1,3})_(crit|corr|bar|obs|ext|int|eff|flat|max|min|cosmic|galactic|local|global|lab|fid|disk|disc|gas|bul|DE|Pl|QG|N|m|b|d|e|s|c|p|0)(?![\w.])/g;

export function typeset(text: string): ReactNode {
  if (!text.includes('_')) return text;
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of text.matchAll(SUB)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(<Fragment key={k++}>{m[1]}<sub>{m[2]}</sub></Fragment>);
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}
