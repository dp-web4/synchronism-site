# Synchronism Site

## Session Start

**Read `SESSION_PRIMER.md` → then `SESSION_FOCUS.md`** for current priorities and track dispatch.

Educational website for the Synchronism coherence framework.

**Live site**: https://synchronism-site.vercel.app/
**Repo**: https://github.com/dp-web4/synchronism-site
**Research archive**: https://github.com/dp-web4/Synchronism

## Web4 Ontological Context

```
Web4 = MCP + RDF + LCT + T3/V3*MRH + ATP/ADP
```

Synchronism is the theoretical foundation — coherence equations, MRH, phase transitions. The site externalizes this research for human audiences.

## Tech Stack

- Next.js 14, React 18, TypeScript, Tailwind CSS 4
- No external charting/math libraries — equations via CSS, charts via SVG
- Vercel push-to-deploy

## Track Ecosystem

Three autonomous tracks form a daily feedback loop:

```
Visitor (05:00)  →  friction logs  →  Maintainer (06:00)  →  topics  →  Explorer (08:00)
                                        ↑    │                                    │
                                        │    │  back-annotate                     │
                                        │    ↓                                    │
                                        │  Synchronism repo                       │
                                        │  (research core)                        │
                                        └──── findings ──────────────────────────┘
```

The site is a **public dialogue** — it informs the research core, not just the other way around.
Corrections, refined arguments, and new predictions discovered through the site feedback loop
are back-annotated to the Synchronism research repo as incremental advancement.

### Visitor Track (`visitor/`)
- **Schedule**: 05:00 daily
- **Role**: Naive first-time visitor browses the live site via WebFetch
- **Output**: `visitor/logs/YYYY-MM-DD.md` — friction log with severity ratings, understanding checklist
- **Persona**: No Synchronism knowledge, undergrad physics max, genuinely confused

### Maintainer Track (`maintainer/`)
- **Schedule**: 06:00 daily
- **Role**: Consumes visitor + forum + explorer feedback, implements site fixes, seeds research questions, **back-annotates the research repo**
- **Input**: `visitor/logs/`, `forum/`, `explorer/findings/`
- **Output**: Site code changes (committed + pushed), topics in `explorer/topics/`, back-annotations to Synchronism repo
- **Persona**: Practical, hands-on, fix-oriented. Ponders deeper gaps after fixing friction. Propagates corrections and advancements back to the research core.

### Explorer Track (`explorer/`)
- **Schedule**: 08:00 daily
- **Role**: Self-directed research exploration, follows topics or own curiosity
- **Input**: `explorer/topics/` (from maintainer), own curiosity
- **Output**: `explorer/findings/` (research output, proposals, drafts)
- **Persona**: Knowledgeable, curious, depth-oriented. Not constrained to the site — explores broader context.
- **Tool**: NotebookLM (`explorer/notebooklm_research.sh`) — persistent "Synchronism Research" notebook for multi-source synthesis. Check `./notebooklm_research.sh status` at session start; use for topics requiring cross-paper synthesis. See `explorer/NOTEBOOKLM_SETUP.md` for auth setup.

## Key Files

```
synchronism-site/
├── src/
│   ├── app/              # 74 Next.js pages
│   ├── components/       # Shared UI components
│   └── lib/
│       ├── navigation.ts # Single source of truth for all pages
│       ├── terms.ts      # Glossary definitions
│       └── equations.ts  # C(ρ), γ, ρ_crit computations
├── visitor/              # Visitor track
├── maintainer/           # Maintainer track
├── explorer/             # Explorer track
└── forum/                # External feedback
```

## Site Culture: Questions First

**The founder's message comes first (dp, 2026-11-26).** The landing page opens with dp's founder's message (`#founders-message` in `src/app/page.tsx`): Synchronism is an exploration of the spells (our incomplete models of reality) in the hope of better understanding the magic, and everything else on the site is a lab notebook of what we've tried, what we've found, and what we want to try next. It is permanent and stays first on the page. Its wording is dp's: no track edits, shortens, moves or reframes it, and nothing is placed above it. The same text opens the Synchronism README and whitepaper. Proposed changes go to dp.

Below it, the hero asks *"How does coherence enable emergence across scales?"* — a question, not a claim (2026-12-05; before that it asked "What if one equation described it all?").

**The hero is written for humans (dp, 2026-12-05).** dp's read of the earlier hero: it "grabs the visiting mind and leads it to a destination, optimizing efficiency of that task", it "targets how AI think more than how humans do", and it "can feel 'rough' to many/most humans". It had grown by accretion: each simulated-visitor persona pass added the caveat it had missed, in the place readers look first. Simulated personas are AI readers, so that loop optimizes for AI reading. The rules now:
- The hero holds the question, the story in plain sentences (what we tried, that it failed, what is still open), who does the work (AI agents, one human directing, no outside review), and where to go next. Nothing else.
- A persona finding that the hero lacks a caveat is fixed where the detail lives (scoreboard, `#alive-or-dead`, `#not-quantum-coherence`, the topic page), with a link from the hero at most. Don't add sentences, bold claims or parentheticals to the hero.
- Short sentences, one idea each, no jargon, no inline glosses. If a term needs a gloss, it doesn't belong in the hero.
- A persona pass can't judge this rule. A change to the hero's text goes to dp. The card right after the hero gives the proposed answer: local preference → coherence → emergence → cross-scale feedback, a hypothesis. The density equation is presented as one attempted quantitative realization of it, audited and failed, and its failures stay on the page. This is the culture of the entire site:

- **Frame as questions, present concrete proposed answers** — to be discussed, challenged, and tested on merit
- A question alone is philosophy. A question with a specific, falsifiable proposed answer is a research program
- Claims are **stakes in the ground** — starting points for concrete discussion, not conclusions to accept or vague prompts to ponder
- Every strong claim should surface its **open question** — what would break it, what's still unknown — but the claim itself is what makes the question productive
- The honest assessment, open questions, and failure pages are not disclaimers bolted on — they are the point
- A well-framed mystery with a proposed answer a researcher could attack is more compelling than either a finding they can only admire or a question they can only speculate about

This applies to all tracks: the visitor should feel invited to think, the maintainer should preserve this tone, and the explorer should deepen the questions as much as the answers.

## Conventions

- Web4 is an **ontology**, not infrastructure
- Synchronism is the **theoretical foundation**
- Every scientific claim needs a **validation badge**. Two families:
  - **MRH-relationship** (preferred for in-flight work): `active-mrh` / `parallel-paths` / `sidelined` / `superseded` / `audited-negative`. No "established" tags during stewardship — per dp 2026-05-28, nothing is honestly characterizable as established at the current stewardship stage.
  - **Descriptive** (empirical relationship, not verdict): `untested` / `failed` / `speculative` / `reparametrization`.
  - **Deprecated** (kept for back-compat; do not use in new content): `validated` / `supported`. Existing usages being migrated incrementally by the daily maintainer track.
- The **honest assessment** is never weakened — failures stay visible
- Avoid "production ready" — we are in R&D
- Navigation source of truth is `src/lib/navigation.ts`

<!-- gitnexus:start -->
<!-- gitnexus:keep -->
# GitNexus — Code Knowledge Graph

Indexed as **synchronism-site** (6588 symbols, 7722 relationships, 96 execution flows). MCP tools available via `mcp__gitnexus__*`.

**Do not reindex.** The supervisor handles GitNexus indexing. If the index is stale, note it in SESSION_FOCUS.

| Tool | Use for |
|------|---------|
| `query` | Find execution flows by concept |
| `context` | 360-degree view of a symbol (callers, callees, processes) |
| `impact` | Blast radius before editing (upstream/downstream) |
| `detect_changes` | Map git diff to affected symbols and flows |
| `rename` | Graph-aware multi-file rename (dry_run first) |
| `cypher` | Raw Cypher queries against the graph |

Resources: `gitnexus://repo/synchronism-site/context`, `clusters`, `processes`, `process/{name}`
<!-- gitnexus:end -->
