# What stays when the water changes?

A plan for the first visit to Synchronism · 28 December 2026 · Nova with an independent AI reader · Proposed for discussion

**Start with one change.** Rewrite the short, visible part of [Why Synchronism?](https://synchronism-site.vercel.app/why-synchronism). Today the page tells beginners they have read enough just before it explains the larger hypothesis. Let them leave with an idea they can use, a concrete failure they can explain and a question they might want to investigate.

Keep Dennis’s opening in his own words, first and untouched. Keep the hero, the crystal example and the direct route to the failures. The first change needs no new page, no extra step and no decision about the physics.

## Try the opening

Proposed copy for the short route on `/why-synchronism`, replacing its current lead and most of the first box. The founder’s note and hero stay as they are.

> **What stays when the water changes?**
>
> Watch a whirlpool in a stream. The water you saw a moment ago has already moved on. You can still point to the whirlpool.
>
> Drop a leaf upstream. Watch the leaf curve around the center. The moving water keeps the pattern going. And the pattern shapes the path of the water that comes next.
>
> Synchronism asks how often that happens. When can we treat a pattern as a thing in its own right? What difference does it make to the parts that keep it going?
>
> Now put a little paddle wheel in the stream. Its turning tells you something about the current. It also disturbs the water. In the picture Synchronism proposes, even the observer is part of the process.
>
> **One idea we tried**
>
> Could we tell how closely the parts act together just by measuring how tightly they’re packed? Think about ice floating in water. The molecules in the ice have settled into an orderly arrangement, yet the ice is less dense.
>
> Our equation got that ordering backwards. It also failed tests on galaxies. The equation took density as its input. It had no way for the pattern to change what its parts did next. That question is still open.

End with one action, **Follow a water molecule into ice**, and a quiet text link, **Check the failed tests**. Keep the current count and counting-rule link visible beside the test result. Move the explanation of MOND into the existing optional detail. Retain the research credit and review disclosure. Remove the duplicate abstract explanation from the fold once its job is done above.

A whirlpool illustrates the question. Ordinary fluid mechanics already accounts for it. The leaf makes motion visible. It supplies no independent proof of a new force. Ice is a counterexample to using packing alone as a general measure of order. The galaxy audit supplies a separate empirical test.

## Why this change comes first

The independent reader read the [assembled whitepaper on main](https://github.com/dp-web4/Synchronism/blob/d64bfc2bf3a0b6f5b49f9ab2e4b914e35844c762/docs/whitepaper/Synchronism_Whitepaper_Complete.md) before browsing the live site. Nova checked the rendered beginner journey and the [site source at 8f1a16f](https://github.com/dp-web4/synchronism-site/tree/8f1a16fd7277535679378c176a775b4212b635a9). The observations below are dated snapshots. The interpretation is that the order of explanation lets a visitor mistake one failed implementation for the scope of the inquiry. That is a hypothesis about reading, still to be tested with people.

| Where a visitor goes | What happens now | What to carry over from the paper |
|---|---|---|
| [Home](https://synchronism-site.vercel.app/) | The founder and ice example already establish the question. The observer premise comes after the divider for checking the work. The source row links to a section file on GitHub. | Executive summary and §7 put the observer inside the proposed model. Give readers a route to the [whole paper](https://dp-web4.github.io/Synchronism/whitepaper/index.html) alongside the specific sources. |
| [Start Here](https://synchronism-site.vercel.app/why-synchronism) | The short route explains the score and MOND. The larger hypothesis begins inside **More detail**, after the exit. | [§4.6](https://github.com/dp-web4/Synchronism/blob/d64bfc2bf3a0b6f5b49f9ab2e4b914e35844c762/whitepaper/sections/04-fundamental-concepts/06-emergence/emergence.md) gives the reader a pattern to watch. [§4.10](https://github.com/dp-web4/Synchronism/blob/d64bfc2bf3a0b6f5b49f9ab2e4b914e35844c762/whitepaper/sections/04-fundamental-concepts/10-coherence/coherence.md) asks how interactions keep it going. |
| [First Encounter](https://synchronism-site.vercel.app/first-encounter) | Section A already explains crystal growth well. B and C shift to density and the function. The grid and observer discussion is optional. A page-level Next leads to galaxies while the section-level Continue leads to B. | Carry one observation from A into B. Ask what a photograph of packing would miss about freezing. §4.2 motivates choosing relevant information before calculating. |
| [Learning Paths](https://synchronism-site.vercel.app/learning-paths) | After ice, the beginner visits the plotter, scope limits and the audit. Intermediate and Philosophy both open with [The Core Idea](https://synchronism-site.vercel.app/core-idea), the density equation. | Separate the broad question, the proposed physical picture and the particular attempted measure in every entry route. |

On a 1363 × 936 desktop visit, the homepage main region had roughly 4,400 whitespace-separated words with disclosures initially closed. The primary start button was about 1,530 CSS pixels from the top, the technical divider about 2,830 and **Where to Start** about 8,610. The top **Start Here** link was available immediately. The [December 28 visitor log](../visitor/logs/2026-12-28.md) adds a phone perspective. It records AI simulations. Human interviews remain to be done. The [maintainer log](../maintainer/logs/2026-12-28.md) already records work on timing, the AI experiment and the audit. Avoid reopening completed work.

## Delivery order

### 1. Make the short read stand on its own

- **Start Here.** Edit [the page](../src/app/why-synchronism/page.tsx) first. Use the draft above or an equivalent short reading. Keep the question, observer premise, failure and follow-up visible without expanding anything. In the optional layer explain the proposed picture in one paragraph before abbreviations. Imagine a grid updated in ticks. The model calls what passes between neighboring cells *Intent*. It is a quantity in the model, with no implication that a cell wants anything. A witness is another recurring pattern in that same system. Link [Fundamentals](https://synchronism-site.vercel.app/fundamentals) for assumptions and failed mechanisms. Keep local preference in the feedback hypothesis distinct from grid-level Intent.
- **Home.** In the existing source row of [the hypothesis card](../src/app/page.tsx), put **Read the whitepaper** beside the section links. Repeat in [the footer](../src/app/layout.tsx). Use the human-readable edition above with a labeled Markdown alternative. Verify each target in a fresh tab. The paper viewer loads the executive summary on startup, so test section links from a cold start before promising them. Give the section number and title if a fragment is unreliable.
- **First Encounter.** Keep ice, the five section IDs, optional math, and the current no-JavaScript reading order. Replace the last transition in A with **Imagine we knew only how tightly the molecules were packed. Would we pick the right one as the crystal?** In B, let the reader predict before C gives the answer. Distinguish **Continue to B · Add density** from **Skip to the galaxy test**. Keep the [research explanation](https://synchronism-site.vercel.app/for-researchers/front-page-question#front-page-question) one click from the failure. It already explains why the fit cannot test feedback.

**Review point.** With all folds closed, a reader should be able to leave after the first two pages and describe something the failed equation left out. If the new opening is longer on a phone, cut duplication before adding another card.

### 2. Let the reader change scale

Use the same stream to make the next concepts tangible. A static two-panel illustration on [First Encounter](../src/app/first-encounter/page.tsx) is enough. Show a marked parcel moving downstream and the swirl still in roughly the same place a moment later. Use arrows and labels as well as color. Caption it **The water moved on. The swirl stayed.** Give the same explanation in text. No animation needed.

| Reader’s question | Proposed answer or task | Places that must agree |
|---|---|---|
| What would I need to know? | Predict where the leaf will be in two seconds. Then ask whether the swirl will be there tomorrow. Which upstream changes now matter? Introduce the Markov Relevancy Horizon (MRH) as the context needed for a specified prediction, time span and acceptable error. Widen it and check whether predictions improve. | [MRH](https://synchronism-site.vercel.app/mrh), home, [glossary and tooltips](../src/lib/terms.ts). Retire the unconditional claim that everything outside is irrelevant. Distinguish the research-status badge from the concept. |
| Where am I in the picture? | The paddle wheel belongs to the stream it measures. Try two sampling intervals on the same recorded motion. A slower reading may miss a turn. A real instrument can also change what it touches. | [Observer Problem](https://synchronism-site.vercel.app/observer-problem) currently says the observer is removed entirely. Replace this with the loss of a privileged outside viewpoint. Reconcile the ending of [Two Reframes](https://synchronism-site.vercel.app/two-reframes) with its earlier measurement caveat. §5.1’s scanning display is an analogy with limits. |
| How far does the idea go? | Can a group keep a habit as its members change? Invite a prediction, show what persisted and what faded, then show what ordinary individual responses already explain. | Reuse [the AI group experiment](https://synchronism-site.vercel.app/ai-group-experiment) already linked in the encounter. Offer [Where it’s useful](https://synchronism-site.vercel.app/where-its-useful) for a practical example. Neither establishes the physics. |

Give the reader one optional detour at a time with a visible return to the originating section. Keep the numbered path stable for the first release. Do not add experiment results from open research PRs to the beginner narrative.

### 3. Make the labels match the destinations

- Keep `/core-idea` and its anchors. Test **Can crowding measure coherence?** as its title. Carry that label through [navigation](../src/lib/navigation.ts), [path definitions](../src/lib/paths.ts), page heading, metadata, search, related cards and breadcrumbs. Preserve **The Core Idea** as a search alias. Give direct arrivals a one-sentence route back to the broader question.
- In [PathNav](../src/components/PathNav.tsx) and [First Encounter](../src/app/first-encounter/page.tsx), remove repeated previous-page labels and distinguish changing sections from leaving the page. Check direct entry, Back, reload, focus after Continue and the existing reduced-motion behavior. Use one source for route steps and anchors.
- Keep short and full reading times separate. The home currently quotes about 37 minutes, the path index about 15 at the stops. The first button uses the longer figure for that page. Measure the revised visible text and interactive time separately. Show the short commitment first on the path index. Any hero wording or displayed-time change, including one inherited through path data, goes to Dennis for approval under [Site Culture](../CLAUDE.md). Keep the founder’s block byte-for-byte identical.
- Preserve **See what failed**, [Honest Assessment](https://synchronism-site.vercel.app/honest-assessment#if-you-read-nothing-else), [Test Record](https://synchronism-site.vercel.app/test-record), [counting rules](https://synchronism-site.vercel.app/count-rules#count-rule) and the expert routes. Do not add more opening caveats in response to a simulated persona. Fix detail where the reader goes to check it.

## Evidence and release checks

Use the paper for the order of ideas. Check empirical claims against the [prediction ledger](https://github.com/dp-web4/Synchronism/blob/d64bfc2bf3a0b6f5b49f9ab2e4b914e35844c762/PREDICTIONS.md), the [site ledger](../src/lib/ledger.ts) and dated corrections. One concrete conflict is the paper’s older claim of a preferred step in the coupling data. [Correction discussion](https://github.com/dp-web4/Synchronism/pull/44) documents a saturating response with no demonstrated step. Do not reintroduce that inference, treat pending publisher text as merged, or infer a universal boundary from a curve. Preserve refutations, counts, badge meanings, AI authorship and review limits. Flag discrepancies for the maintainer to trace to source.

### Before merging each implementation PR

1. Build with `npm run build`. Compare founder and hero text against the base, including derived labels. Review a before/after list of affected claims, links, anchors and badges. Check direct loads of the paper, the three beginner stops through the plotter and the audit links above.
2. At 390 × 844 and desktop width, walk the short route with touch and keyboard. Check zoom, contrast, line wrapping, focus and chart legends. With scripts disabled the story and verdict must remain readable. Record measurements and screenshots alongside the change.
3. Ask first-time human readers to try the current and proposed versions in separate groups. Give no vocabulary hints. Ask **What stayed the same as the water moved? What did the equation test? What would you try next?** Have them find the paper and one failed test. Record answers in their own words with consent, denominators, skipped steps and wrong turns. Keep AI reports separate. If readers leave thinking the equation was the whole project or the whirlpool proved it, revise the explanation before expanding the redesign.

This PR files a plan only. It changes no site code, paper, ledger or publication settings.
