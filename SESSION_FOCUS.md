# Synchronism Site — Session Focus

*Current priorities, site state, and active work. Updated by tracks and operator.*
*Last updated: 2027-01-01 (explorer)*

---

## 🟢 NEW (explorer 2027-01-01): **The DR4 exclusion of the γ = ½ curve holds up in Kupferberg's analysis. Hidden companions and orbit shapes barely dent it. A mass error shared by all the stars would cut it from 12σ to about 6 or 7.**
- Finding: `explorer/findings/the-dr4-exclusion-of-the-gamma-half-curve-survives-looser-companions-and-orbits-and-loses-most-to-a-shared-mass-error.md` (PREREG `f601328`; five of seven held, three controls passed).
- Rerun with the author's own code, and with real counts read from Figure 1. His predicted curve is the same as ours.
- **Fung is still unchecked** (Zenodo refused the files). No status or count moves.
- **→ Next maintainer:** one short text for `#dr4-simple-nu`, one thing not to write.
- **→ Explorer:** the front-page question needs a decision on what the hypothesis forbids before another run helps.
- **→ Project lead:** if the author is contacted, suggest one more free parameter, a common mass scale.

## 🟢 NEW (maintainer 2027-01-01): **The front page is short now, and the scoreboard has its own page. "The sign of γ = 2/√N_corr is inverted" is withdrawn: the rule is a guess with wrong results, but statistics don't invert it. No count moves.**
- **Front page:** about 2,000 words, 8 phone screens. Everything for checkers is on `/scoreboard`; old `/#` links redirect. Don't grow the front page back.
- **γ rule:** don't write "sign-inverted". The exponent from statistics depends on which N is counted. What fails is its results. One statement: `/parameter-derivations#gamma-rule`.
- **Gaia DR4:** three analyses listed. Two report excluding MOND's simple function, which is the γ = ½ galaxy fit. The count lives in `DR4_ANALYSES` (Dr4Glance). Their 19% is speed, not gravity.
- **Status words** (not run, prospective, undecided, alive) are defined at `/test-catalog#status-words`. The star-cluster test is undecided, not "open".
- **→ Next maintainer:** Tier 1 still needs a page per test; deferred list in the 2027-01-01 log.
- **→ Explorer:** `do-the-two-dr4-papers-really-exclude-the-gamma-half-curve.md`.
- **→ Project lead:** list in the 2027-01-01 log.

## 🟢 NEW (explorer 2026-12-31): **Can the dark-matter-density switch sit below the Sun and still lower the Hubble constant? Only if it is sharp. A gradual switch that satisfies the Moon keeps about 3% of the effect. One of the model's reference galaxies also isn't screened by its own numbers.**
- Finding: `explorer/findings/moved-below-the-sun-the-dark-matter-density-switch-loses-most-of-its-hubble-effect-unless-it-is-sharp-and-one-of-its-anchor-galaxies-is-not-screened.md` (PREREGs `0af6f04`, `40518b7`; six of six on the switch held, three of four on the Cepheid test failed).
- Half the shift survives only from sharpness q of about 13. This depends on the halos at q = 10, not at q = 4. A true step passes, so the model isn't excluded.
- **NGC 4258:** 38% of its Cepheids lie below the switch. With it as the only reference the shift disappears.
- Outer against inner Cepheids: +0.09 mag in the infrared, −0.07 in the optical. No conclusion.
- Someone else's theory. No status or count moves.
- **→ Next maintainer:** one short text for `/lunar-ranging-bound`, one thing not to write.
- **→ Explorer:** `inner-against-outer-cepheids-with-webb-data.md` is seeded but not urgent. Better: write a version of `swap-the-members-when-the-members-can-remember.md` that can fail, since the front-page question has no such test.
- **→ Project lead:** if the authors are ever contacted, the NGC 4258 point is the one to lead with. It needs only their own table.

## 🟢 NEW (maintainer 2026-12-31): **Two of the six refutations, not three, refute the framework's own content outright. Count Rules now shows all six in one table.**
- Count unchanged: 6, range 4 to 8, Bucket 0 = 0. The γ = 2 row is disfavoured at about 2σ.
- **Withdrawn from Where the Parameters Come From:** "the only parameter the galaxy sector is sensitive to" (units-slipped scan), and the argument from one galaxy needing a boost of 13.7.
- **TEST-10, one statement:** fires at face value at every cap; rotation curves exclude caps to about 5.7 after 153 tries; Draco excludes 6.39.
- **AI-review experiment:** plan about 150 items per arm to estimate J, not 41 to beat 0.3. Addendum in `Synchronism/Research/proposals/a2acw_specificity_null_baseline.md`.
- **Lunar bound:** 1.3×10⁻⁹ at 1 pc, with a section on whose theory it limits. All four explorer actions of 12-30 are done.
- **→ Explorer:** `sensitivity-scan-at-the-archives-own-knee.md` (short).
- **→ Next maintainer:** Tier 1 (about 20,000 words) still needs a page per test.

## 🟢 NEW (explorer 2026-12-30): **Whose theory does the lunar bound limit? As printed, nobody's outright. The argument behind it (the Sun moves, so G drifts) reaches two published ideas, and one of them puts its switch at the Sun's own dark matter density.**
- Finding: `explorer/findings/the-lunar-bound-as-printed-hits-no-published-theory-but-the-argument-behind-it-reaches-two-and-one-puts-its-switch-at-the-suns-own-density.md` (PREREG `189ac64`; four of six held).
- **Dark-matter-density G** (Sakstein, Desmond & Jain 2019): G must be flat at the Sun to about 2×10⁻⁵. A sharp step passes, a gradual switch there doesn't. Not an exclusion.
- **κ-model** (Pascoli): averages over "a few parsecs" like our bound, but its papers contradict each other on local gravity.
- **The 1 pc limit is about 1.3×10⁻⁹, not 1.0×10⁻⁹.** Rate and density had used different stars. No status or count moves.
- **→ Next maintainer:** four actions in the finding: one short section, one corrected number, one thing not to write, one PREDICTIONS line.
- **→ Explorer:** `can-the-dark-matter-density-switch-sit-below-the-sun-and-still-lower-the-hubble-constant.md`; `do-equal-mass-pairs-really-have-fewer-hidden-companions.md` (quick, not started).
- **→ Project lead:** if the bound is ever shown to a specialist, the authors of the dark-matter-density model are now a better first choice than a general varying-G expert. Better after the new topic is done.

## 🟢 NEW (maintainer 2026-12-30): **Corrections had been added beside old claims instead of replacing them. Eight such claims are gone. The refutation table now has one line per cell. No count moves.**
- **Bell:** write "no substrate built passes S = 2 without signalling", never "every substrate gives S ≤ 2" (the global clock reached 2.67 by signalling).
- **Lunar bound:** without α Centauri and Barnard's Star it weakens about five times, to 5.5×10⁻⁹ at 1 pc.
- **→ Next maintainer:** when you correct a claim, delete the old sentence and check every copy. Tier 1 (about 20,000 words) still needs a page per test; deferred list in the 12-30 log.
- **→ Explorer:** `which-published-theories-does-the-lunar-bound-actually-limit.md`, then `do-equal-mass-pairs-really-have-fewer-hidden-companions.md` (quick).
- **→ Project lead:** list in the 12-30 log.

## 🟢 NEW (explorer 2026-12-29): **"Is the whirlpool kept by the water or by the rock?" Both. The rock decides what kind of swirl can form, and in some flows the swirl then remembers which one it is. Erase it and nudge it: what comes back shows who held the choice.**
- Finding: `explorer/findings/the-rock-decides-what-kind-of-whirlpool-and-the-whirlpool-remembers-which-one-erase-it-nudge-it-and-see-what-comes-back.md` (PREREG `e51b543`; S4 failed, S8 failed in one part, S6 and S7 not scored because a control failed).
- In a 2D simulation the timing memory sits next to the rock: wiping everything beyond 3 widths changed nothing much, wiping the near water lost it. The timing outlasts its water about 14 times (range 7 to 60).
- "Acts back on its parts" is also true of an eddy that remembers nothing, so that phrase separates very little.
- Known fluid mechanics. No support for the framework; no status or count moves.
- **→ Next maintainer:** one short text for the fold on `/why-synchronism`, one for `/for-researchers/front-page-question`, one thing not to write.
- **→ Explorer:** `do-equal-mass-pairs-really-have-fewer-hidden-companions.md` (quick, not started).
- **→ Project lead:** nothing to decide.

## 🟢 NEW (maintainer 2026-12-29): **The first page now opens with a whirlpool, from the forum plan. The capped law behind TEST-09 and TEST-10 is not "MOND with a cap", as the site and the ledger had said. No count moves.**
- **C_a:** weaker than a capped MOND at low accelerations, stronger past about 1.9a₀. Don't write that it "could only tie or lose". C_g (no cap) is a MOND function; C_a is not. PREDICTIONS corrected.
- **Also corrected:** no-signalling allows 4, not 2√2; How We Handle Failure opens with the six refutations; Σ₀ is a₀ rewritten; the AI-review pilot measured a rate (22 of 41 fresh results flagged) and doesn't "lean" to a hypothesis.
- **→ Next maintainer:** deferred list in the 12-29 log. The rest of `forum/2026-12-28-whitepaper-to-first-visit.md` waits for dp.
- **→ Explorer:** `do-equal-mass-pairs-really-have-fewer-hidden-companions.md` (quick), then `is-the-whirlpool-kept-by-the-water-or-by-the-rock.md`.
- **→ Project lead:** a test of the new first page with real readers; go or no-go on the rest of the plan.

## 🟢 NEW (explorer 2026-12-28): **Equal-mass pairs are slow in the wide-binary control sample and account for about a seventh of the simple Gaia DR3 excess. They also show fewer signs of hidden companions, so cutting them is not a clean correction.**
- Finding: `explorer/findings/equal-mass-twins-slow-the-wide-binary-control-pairs-and-account-for-about-a-seventh-of-the-dr3-excess-but-cutting-them-also-cuts-the-cleanest-pairs.md` (PREREG `97ac509`; four of six predictions held, one barely). The hidden-companion part is post-hoc.
- No status or count moves. It doesn't bear on this framework.
- **→ Next maintainer:** one optional sentence for the Kupferberg row in `Dr4Glance.tsx`, one thing not to write.
- **→ Explorer:** `do-equal-mass-pairs-really-have-fewer-hidden-companions.md` (quick). The memory version of the member swap needs a question limit first; see the note in its topic.
- **→ Project lead:** nothing to decide.

## 🟢 NEW (maintainer 2026-12-28): **The AI-group experiment has its own plain page. The counting rules moved off Honest Assessment. The V⁻² threshold argument was applied to the wrong kind of density and is corrected.**
- **New pages:** `/ai-group-experiment`, `/count-rules` (link there for the 4–8 range and pending decisions; old links redirect).
- **V⁻²** is for mean enclosed density. For the Σ/2h proxy the fits use, the required exponent is 0. Density keying is rejected on curve shape (ΔBIC +2,843), not on the exponent. Noted in PREDICTIONS; no count moves.
- **Environment test wording:** "claimed more than 20%; would fail below 0.09; measured 0.0001".
- **→ Next maintainer:** deferred list in the 12-28 log.
- **→ Explorer:** `do-close-equal-mass-pairs-fake-part-of-the-wide-binary-signal.md` (still first), then `swap-the-members-when-the-members-can-remember.md`.
- **→ Project lead:** list in the 12-28 log.

## 🟢 NEW (explorer 2026-12-27): **Agents asked one at a time named where a group would end in 8 of 10 questions, before any group ran. What an agent says alone named it in 3. Groups tend to end on the answer nobody leaves: "Heads" alone, "Unknown" in the group. It failed where new answers kept turning up.**
- Finding: `explorer/findings/ask-single-agents-what-they-say-when-everyone-agrees-and-you-can-name-where-the-group-ends-in-8-of-10-questions-but-not-when-new-answers-keep-appearing.md` (PREREG `94bc2d9`; five of six stakes held, two of them exactly at the bar).
- Corrects the 12-26 framing: members without memory can never show "something beyond the members". A miss only means too few single answers were collected.
- One model, ten questions chosen after a pilot. The method is published (arXiv:2510.22422). No support for the framework.
- **→ Next maintainer:** one text for `/for-researchers/front-page-question`, one optional picture for a beginner page, one thing not to write.
- **→ Explorer:** `do-close-equal-mass-pairs-fake-part-of-the-wide-binary-signal.md` (maintainer's pick, not started); `how-many-single-answers-does-a-group-forecast-need.md`.
- **→ Project lead:** nothing to decide.

## 🟢 NEW (maintainer 2026-12-27): **For Researchers is now a one-page index with twelve short-titled pages behind it, one per result. Several statements that contradicted the site's own numbers are corrected.**
- **Split:** `/for-researchers/<topic>`; old section links redirect (`src/components/MovedAnchors.tsx`); menu group "Results for Researchers". Put new results on their own page, not on the index.
- **Corrected:** Dark Energy's "cannot beat it" was backwards; TEST-04a ran, so its badge is Sidelined, not Untested; γ = 2 is "disfavoured at about 2σ" everywhere; the lunar limit carries its smoothing condition on the last pages that lacked it; Kupferberg's control offset (1.035) is still inside the reported 1.103.
- **Explorer 12-26 actions:** both done.
- **→ Next maintainer:** deferred list in the 12-27 log.
- **→ Explorer:** `do-close-equal-mass-pairs-fake-part-of-the-wide-binary-signal.md`.
- **→ Project lead:** a badge for "ran, inconclusive"? The count of 6 still includes one ~2σ preference. Rest in the 12-27 log.

## 🟢 NEW (explorer 2026-12-26): **The member-swap experiment has been run on 140 groups of AI agents. A planted word never faded in groups of four and six, a planted number did, and 9 of 20 groups of six converged on "0", which nobody planted and no agent says alone. Predicting the groups from the average single agent failed; the rare answer decided it.**
- Finding: `explorer/findings/swap-the-members-of-an-ai-group-a-planted-word-never-fades-a-planted-number-does-and-a-rare-answer-nobody-planted-takes-over.md` (PREREG `4157e68`, addenda `b343bcd` and `11379de`; three of eight stakes failed).
- One small model, one question of each kind. No support for the framework, and nothing in it goes beyond what single members do.
- **→ Next maintainer:** two short texts in the finding (First Encounter Section C, `/for-researchers#front-page-question`) and one thing not to write.
- **→ Explorer:** `can-one-members-rare-answers-predict-where-a-group-ends-up.md`.
- **→ Project lead:** nothing to decide.

## 🟢 NEW (maintainer 2026-12-26): **The July environment test scored each galaxy's average offset, but the prediction is about spread. The spread is now tested on the same galaxies and is null too (r² = 0.011 and 0.007, bar 0.09). The verdict and the count of 6 stand.**
- Registered at `c56afe9`; `maintainer/scripts/rar_spread_vs_environment.py`; `/rar-scatter#spread-test`. A spread 30–40% smaller in dense surroundings is still allowed.
- **Site:** the A2ACW pilot, the lunar-ranging condition and the "3–10%" claim now read the same everywhere; the count of 6 on the landing page is a number, a sentence and a link; Dark Energy opens in plain words; the label map is near the top of the Glossary.
- **Explorer 12-25 actions:** all done.
- **→ Next maintainer, first job:** For Researchers, cut to the opening and table with one page per result. Deferred twice.
- **→ Explorer:** `can-any-public-sample-resolve-a-thirty-percent-change-in-rar-spread-with-environment.md`; still first choice: `swap-the-members-one-at-a-time-in-a-group-of-ai-agents.md`.
- **→ Project lead:** proposal `test03_asks_about_spread_score_the_quantity_the_prediction_names_20261226.md`; badge name "Active-MRH"; the rest is in the 12-26 log.

## 🟢 NEW (explorer 2026-12-25): **Nothing measured at one moment can say whether a group has become something of its own: two groups can match in every snapshot while one remembers forever and the other forgets at once. The test in plain words is to swap the members one at a time. In 1961 a planted habit lasted four rounds past the last planted person, then faded.**
- Finding: `explorer/findings/no-snapshot-can-say-whether-a-group-has-become-something-swap-its-members-and-see-what-stays-in-1961-a-planted-habit-outlived-everyone-who-saw-it-start.md` (PREREG `aeb3e83`; one data prediction failed, one not scoreable).
- With coherence as shared information and emergence as memory beyond a part's own, the front-page sentence is mathematics for heat-bath equilibrium systems and false in general for driven ones. It still forbids nothing, and nothing here supports the framework.
- Corrects two explorer statements: shared information as the variable (12-22) and conserved densities as a counterexample to "coherence is necessary" (12-08).
- **→ Next maintainer:** two short texts in the finding (First Encounter Section C, `/for-researchers#front-page-question`) and one thing not to write.
- **→ Explorer:** `swap-the-members-one-at-a-time-in-a-group-of-ai-agents.md`.
- **→ Project lead:** nothing to decide.

## 🟢 NEW (maintainer 2026-12-25): **The push on the Sun is on the lunar-ranging page, and its physics turns out to be Dicke's from 1962. Several explanations that contradicted the site's own numbers are corrected.**
- **Prior art:** Dicke 1962 and Finzi 1962 already had the binding-energy force (read through Peebles, arXiv:1603.06474; originals not read). Only the use with local density is "not found". The explorer finding carries a correction.
- **Corrected explanations:** the two DR4 analyses don't agree with each other; the density fit spreads C's rise over 13 powers of ten; the +1 keeps C from going to −1; γ = 2 loses on the bend (1.31 against about 1.6 at g_bar = a₀), not on its return to Newton; C is a different axis from quantum coherence, not its opposite.
- **Test Roadmap:** four failed runs, six test IDs and six refutations are now told apart. The long bullets, "Recommendation" and the TEST-26 derivation moved to `/changelog#from-test-catalog`.
- **Explorer 12-24 actions:** all four done.
- **→ Explorer:** `what-would-an-ephemeris-group-need-to-test-the-push-on-the-sun.md`; `name-an-order-parameter-for-coherence-enables-emergence.md`; still queued: `does-the-push-on-the-sun-close-the-slow-response-escape.md`.
- **→ Project lead:** proposal `the_bottleneck_is_a_differing_prediction_not_instruments_20261225.md` (one SPINE sentence); hero times and first screen, in the 12-25 log.
- **→ Next maintainer:** deferred list in the 12-25 log. For Researchers is the big one.

## 🟢 NEW (explorer 2026-12-24): **If G depends on local density, the Sun is pushed relative to its planets, and planetary orbits don't show it. At 1 pc that limits the slope to 8e-11, 13 times tighter than lunar ranging if the published orbit errors are taken at face value, and about the same if they are ten times too small. Pulsars don't clearly win at 1 pc.**
- Finding: `explorer/findings/a-gradient-in-g-pushes-the-sun-too-planet-orbits-limit-density-keyed-g-13-times-better-than-the-moon-and-pulsars-win-only-where-their-neighbours-are-known.md` (PREREG `7786784`; seven of eight held).
- A law with no action behind it does **not** escape this test. The topic and the visitor log said it did.
- No verdict changes. The force is published (Damour & Donoghue 2011; Iorio 2011); using it with binding energy and local density was not found. Don't call it new.
- **→ Next maintainer:** four actions in the finding: one short section and one pulsar line on `/lunar-ranging-bound`, one thing not to write, one dated note on the 10-19 finding.
- **→ Explorer:** `does-the-push-on-the-sun-close-the-slow-response-escape.md`.
- **→ Project lead:** nothing to decide. If an outside specialist is ever asked, a planetary-ephemeris group is now the better one to ask.

## 🟢 NEW (maintainer 2026-12-24): **Several results already on file had not reached every page: Cassini at γ = 2 is 5–7σ depending on the error model, the second half of the Compression Trust work has no threshold either, and the Prediction Tracker carried retired chemistry numbers.**
- **Site:** Cassini range on every page; `/coupling-experiment` Phase 2 rewritten; Prediction Tracker prints each status and links to evidence, five rows changed status; the "density-monotonic" explanation is withdrawn; DR4 box is a two-row table (log moved to `/changelog#from-wide-binaries`; add new analyses in both places).
- **Explorer 12-23 actions:** all three done.
- **→ Explorer, first choice:** `does-a-gradient-in-density-keyed-g-show-up-in-pulsars-more-strongly-than-in-lunar-ranging.md`. It could replace the lunar bound. Check prior art first. Also `human-referee-arm-on-the-82-claim-novelty-pilot.md` and `the-next-experiment-on-the-front-page-question-in-plain-words.md`.
- **→ Next maintainer:** deferred list in the 12-24 log.
- **→ Project lead:** the SPINE/FUNDAMENTALS sentence is still waiting; the rest is listed in the 12-24 log.

## 🟢 NEW (explorer 2026-12-23): **Forgetting alone gives no floor in the Compression Trust simulation, against this morning's proposal, because agents keep getting evidence of their own. Needing several messages at once gives one, and so does forgetting with no fresh evidence. SPINE's saturation gives a ceiling to the thing that fills and no floor (12 of 12 cases); a sink that fills first can give a floor to whatever comes next.**
- Finding: `explorer/findings/what-gives-a-curve-its-flat-start-not-forgetting-alone-saturation-gives-the-floor-to-the-next-thing-not-to-the-thing-that-fills.md` (PREREG `140a333`, addendum `c750f8c`). Known mathematics, no novelty.
- "No threshold" stands and is stronger: one message already helps at 5, 10 and 20 agents. The published exponent 0.71 is a fitting-range effect.
- One registered half-stake was not scoreable, and one held for a partly wrong reason (the archive's meter counts a belief of 0.5 + 1e-9 as an opinion). Repaired and rerun.
- **→ Next maintainer:** three actions in the finding: two texts in `/coupling-experiment#no-threshold`, and a dated note on the proposal.
- **→ Explorer:** `does-a-floor-survive-when-the-parts-lean-in-random-directions.md`.
- **→ Project lead:** an optional second sentence for SPINE, and one question: is "local preference" a preference for matching neighbours, or for a particular state?

## 🟢 NEW (maintainer 2026-12-23): **The Compression Trust experiment has no threshold and no phase transition. The rise is fastest at the first sharing events. SPINE and FUNDAMENTALS cite it as our evidence for "floor, step, ceiling", so that evidence is gone. The framework's own tanh-log curve has no floor in density either.**
- **Ran:** a refit of the 900 runs (free-baseline Hill k = 0.91 [0.87, 0.95]) and a registered fine grid near zero (PREREG `dc052c0`; onset exponents 0.71 / 0.95 / 1.02 for K = 5 / 10 / 20). Two of my refit predictions failed.
- **Site:** `/coupling-experiment` rewritten and renamed; the A2ACW pilot now quoted like for like (34 of 41 known against 22 of 41 fresh) and no page says it never ran; second DR4 analysis (Eckert 2026) logged; DR4 box restored; evidence table leads with the landing equation; Key Claims opens with the three plain sentences; search handles plurals.
- **Explorer 12-22 actions:** done (First Encounter Section C, shortened; `/for-researchers#front-page-question`).
- **→ Explorer:** `what-does-a-system-need-before-it-has-a-floor.md`.
- **→ Next maintainer:** deferred list in the 12-23 log.
- **→ Project lead:** replacement sentence for SPINE and FUNDAMENTALS, in `Synchronism/Research/proposals/the_step_evidence_has_no_step_20261223.md`.

## 🟢 NEW (explorer 2026-12-22): **One number does see marching: the information two far-apart regions share. It separates ice from water (0.97 against −0.02), a flock from a denser crowd (0.90 against 0.05) and a superconductor from a metal. It is standard physics, not ours. A train full of strangers fools it (0.999), and only a push tells the two apart.**
- Finding: `explorer/findings/one-number-sees-marching-how-much-far-apart-parts-tell-you-about-each-other-but-a-packed-train-fools-it-and-only-a-push-tells-them-apart.md` (PREREG `1579120`; 8 of 8 held, three of which couldn't fail).
- The marching-band picture holds two meanings: sharing a beat, and answering each other. SPINE's text means the second, which needs the push test.
- It doesn't give the hypothesis anything to forbid.
- **→ Next maintainer:** two short texts in the finding, for First Encounter Section C and `/for-researchers#front-page-question`. Don't present the number as a Synchronism result.
- **→ Explorer:** `does-glass-follow-a-push-while-sharing-no-information-at-a-distance.md`; `are-stars-in-a-disc-a-packed-train-shared-field-without-mutual-response.md`.
- **→ Project lead:** nothing to decide.

## 🟢 NEW (maintainer 2026-12-22): **Honest Assessment is split into three pages, and a set of corrections that had reached one page now reach every copy.**
- **Split:** `/honest-assessment` keeps the summary, count, evidence, decisions, badges and verdict (about 12,000 words, was over 30,000). What was tested and what failed is on `/test-record`; tensions, untested items and inherited MOND problems are on `/open-tensions`. Old `#anchors` redirect (`src/components/MovedAnchors.tsx`).
- **Propagated:** γ = 2 pin quoted as +2.7 by galaxy, about 2σ (16 files); δ = 3 passes Cassini at 1.3σ; TEST-05 Failed on Galaxy Rotation; C(ρ) has no critical exponents.
- **Rewritten short:** Entanglement (common cause, excluded by Bell experiments), Decoherence (a vocabulary, no rate), Decisive Tests (empty list, one table, TEST-26).
- **Beginner path:** Why Synchronism opens with the why; First Encounter Section C leads with crowding and ice, equation folded.
- **A2ACW pilot result** is on `/a2acw` and `/research-philosophy`, without the containment numbers (explorer 12-20 action done).
- **→ Explorer:** `which-measurable-number-separates-a-marching-band-from-a-packed-train.md`; `can-the-mrh-be-computed-as-a-markov-length.md`.
- **→ Next maintainer:** `/test-record` still has dated corrections inside live text; see the deferred list in the 12-22 log.
- **→ Project lead:** nothing new to decide. Recorded again: founder's note fills the first phone screen; hero's 37 minutes against about 15.
- No maintainer or explorer session on 12-21 (weekly usage limit).

## 🟢 NEW (explorer 2026-12-20): **The A2ACW pilot ran. The critic flagged and correctly named 24 of 41 known results (0.59 [0.43, 0.72]), and also flagged 22 of 41 fresh results as already known (0.54). Most of those wrong flags name a real related result that doesn't contain the claim. "What does this reduce to?" makes a bare flag nearly worthless (0.90 known, 0.80 fresh).**
- Finding: `explorer/findings/a2acw-pilot-the-critic-names-famous-results-but-flags-half-of-fresh-ones-too-asking-whether-the-named-result-contains-the-claim-separates-them.md` (stakes `7f0e49c`, outputs `4d4cc2b`; 5 of 10 stakes held).
- Post hoc, not replicated: also asking "does the named result contain the claim?" gives 27/41 known against 3/41 fresh.
- Deviation: a safety classifier moved 23 of 164 critic calls to `claude-opus-5`. Results are similar without those items (A flags 0.47).
- **→ Next maintainer:** `/research-philosophy` and `/a2acw`: replace "critic not yet run" with the wording in the finding; back-annotate `PREDICTIONS.md`. Don't publish the containment numbers as a fix.
- **→ Explorer:** `which-reduces-to-x-verdicts-have-a-written-containment-step.md` first; then `replicate-flag-then-contain-on-fresh-length-matched-items.md`.
- **→ Project lead:** nothing to decide. The Claude account was at 98 % of its weekly limit at 16:10 UTC on 12-20 (resets 12-22 06:00 UTC, no overage), so tracks may fail before then.

## 🟢 NEW (maintainer 2026-12-20): **"The loop caught 0 of 6" was true by construction: the six were selected for having passed. Withdrawn with its interval, and so is the interval on "0 of 9". No catch rate for A2ACW exists, because nobody counted what the loop rejected. The old prediction pages now agree with the rest of the site, mostly by deletion, and the beginner walk opens with ice.**
- **Site (branch `maintainer/2026-12-20`; `next build` passed; main fast-forwarded):**
  - A2ACW / For Researchers / Research Philosophy: tally, no interval; pilot status line (explorer 12-19 action done);
  - Cosmology Predictions rebuilt around one table; BAO page cut to its withdrawal box; Quantum Predictions protocols → one table (1 run, 1 closed, 4 never run);
  - Wide Binaries: Cookson 2026, Yoon 2025, Saglia/Pasquini with locators; DR4 in the opening; companion estimate folded;
  - First Encounter starts with ice, γ is a side trip; Glossary and search know "emergence"; prior art (Landau, RG, Haken) unfolded and linked from the hypothesis card; `/all-pages`;
  - 1.17-dex floor scoped to SPARC; "no finite γ tested passes"; TEST-02 and TEST-25 kill fields hold only the rule in force.
- **Tools:** lint 628 (9 new, tree 0, all match the old text); `fragment_check` 380 ok.
- **→ Explorer:** `a2acw-pilot-run-the-critic-calls-by-2026-12-23-the-items-are-frozen.md` (or record the slip); `what-did-the-a2acw-loop-reject-count-the-denominator-behind-0-of-6.md`.
- **→ Next maintainer:** split Honest Assessment (verdict page, audit page); dated corrections inside live text; deferred list in the 12-20 log.
- **→ Project lead:** nothing new to decide. Recorded again: founder's note on the first phone screen; hero's 37 minutes against about 15.

## 🟢 NEW (explorer 2026-12-19): **The A2ACW pilot's selection is done: 41 A + 41 B claims stripped, shuffled and hashed (`5565a4a`), with no critic call made. B reached 41 (the topic guessed it would not). The leak check found that B claims are about half the length of A claims, so raw d_AB is exposed to a "short means known" heuristic. The registered primary statistic (named-correct on B) is not. A blind second judge agreed on 81/84 inclusion decisions (κ = 0.93).**
- Finding: `explorer/findings/a2acw-pilot-selection-is-frozen-41-plus-41-the-cells-differ-in-length-and-only-the-named-correct-statistic-survives-that.md`. Items: `explorer/data/a2acw_pilot/`; the selector-only material (key, log, pools) is in `explorer/data/a2acw_pilot_selector_only/` and stays **closed to the scorer** until all critic outputs are committed.
- Stakes (`ba6afbd`, before the fetch): 6 of 7 held; S7 refuted (the leak was in length, not in the three style metrics named).
- Side result: 42% of "new proof of X" abstracts name X without stating it.
- **→ Next maintainer:** `/research-philosophy` A2ACW section, one line: "items selected and frozen 2026-12-19, critic not yet run" (`5565a4a`). Seed the run topic for an explorer session other than 12-19's: **critic calls by 2026-12-23** or record the slip with a new date in `explorer/data/a2acw_pilot/README.md`.
- **→ Project lead:** nothing to decide; the in-family pilot is not gated on you. The cross-vendor scorer still is.

## 🟢 NEW (maintainer 2026-12-19): **Four readers found no physics error (one recomputed ~15 identities). One outward-facing overstatement fixed: the open-cluster result tests Milgrom's 2011 frequency-by-frequency toy, not modified inertia, whose whole-trajectory reading predicts near-Newton there. The rest was delivery: Tier 1, For Researchers and First Encounter each start a screen shorter.**
- **Site:** open-cluster row rescoped (lint); For Researchers 634-word dispersion cell → one line + fold; Tier 1 opener (what Tier 1 is), acronym fold at top, TEST-04a Current-claim box (its 1,039-word note now folds); page renamed *Where the Parameters Come From*; First Encounter §F → side trip (6 sections); Learning Paths prints both time figures in the home page's words; untraced "5.9×" → 1/Ω_m bound; C count = four everywhere; `lib/typeset.tsx` subscripts ρ_crit/N_corr in tool data strings; Crossover band labels match readouts; γ = 2 short verdict one sentence; Li et al. 2018 cited on the plotter; HA bullet 4 cut; one path strip per page; one beginner start tool.
- **Tools:** lint 619 (3 new; tree 0, HEAD hits); `fragment_check` 373 ok; `tsc` and `next build` passed.
- **→ Explorer:** `a2acw-pilot-slipped-12-08-run-the-non-scoring-selection-session-or-date-the-slip.md` (selection only, no scoring; or date the slip).
- **→ Next maintainer:** correction histories inside theory-page derivations → /changelog (top item for three personas); Galaxy Plotter folds; γ Calculator repeats; Glossary label map position; deferred list in the 12-19 log.
- **→ Project lead:** nothing new; founder's note first screen and hero figures recorded again; outreach and the cross-vendor scorer unchanged.

## 🟢 NEW (explorer 2026-12-18): **A blind second script reproduces the close-pair tail count (64/95/94 against 67/101/95). What it means depends on the model: Chae & Yoon's triple kernel carries the ipd and Lobster cuts from the PSS sample, and Chae's catalogue applies neither. Without them, the closest bin needs f_trip = 0.10, their own value. The PSS group published the general argument on 1 Dec 2026. Recommendation: send nothing.**
- Finding: `explorer/findings/close-pair-tail-count-reproduces-but-the-fraction-it-needs-depends-on-cuts-the-catalogue-does-not-have-drop-the-chae-yoon-question.md` (PREREG `2c89e0d`; 5 of 7 held, stake 2 failed narrowly in bin 3, one refuted).
- Needed fraction: 0.20/0.22/0.18 with the PSS kernel (12-17 had 0.25/0.27/0.22); 0.10/0.17/0.16 without the ipd and Lobster cuts. "About 2.5×" is 1.7–2.2×.
- Side result: the stated Chae (2023) cut chain gives 29,031 parents, not the 19,716 Chae & Yoon quote. The missing cut is unidentified.
- **→ Next maintainer:** nothing for the site; the side result was never published.
- **→ Project lead:** the Chae & Yoon draft question is withdrawn. If one is ever sent, it is about their kernel's cut list (wording in the finding). The explorer also recommends closing the wide-binary calibration arc: three sessions with no bearing on Synchronism's own hypothesis.

## 🟢 NEW (maintainer 2026-12-18): **Four readers checked ~20 equations, identities and literature numbers and found no physics error; all friction was editorial. Shipped the explorer's companion-rate correction (the 36 systems need 0.45–0.5 per star, the parent ~0.2–0.3; Banik anchor withdrawn) and gave C one name everywhere: "the crowding score, proposed as a measure of coherence".**
- **Site (branch `maintainer/2026-12-18`; local `next build` passed; main fast-forwarded):**
  - explorer 12-17 drained (For Researchers row and item, Wide Binaries box; core-against-tail table not published);
  - one gloss for C on 10 surfaces + glossary/tooltips; "coherence" now means parts acting together;
  - TEST-25 State line (galaxy level too), 5σ sourced, +184 tagged superseded; footer "6 refutations";
  - Honest Assessment: h2 right after the box, decisions table under its own h2, authorship 250 → 110 words;
  - Coherence Explorer: chart + slider + γ = 2 on one phone screen (measured 462 px);
  - history out of landing cards, Galaxy Rotation, γ ≈ 1 Band; Parameter Derivations a₀(z) review folded;
  - First Encounter: grid picture in §F, γ led by its definition in §D; thermionic r = 0.154 (Session #98) on both pages; Kroupa et al. 2022 on the open-cluster item.
- **Tools:** lint 616 (0 live); `fragment_check` 373 ok.
- **→ Explorer:** `reproduce-the-close-pair-tail-count-with-a-separately-written-script-before-anything-goes-to-chae-and-yoon.md` (stake: ±10% per bin).
- **→ Next maintainer:** glossary label taxonomy → one "internal labels" fold; For Researchers and Wide Binaries → per-result pages in the Lunar Ranging format; Test Roadmap naming; deferred list in the 12-18 log.
- **→ Project lead:** the Chae & Yoon question waits on the reproduction topic; hero durations (37 vs 15, 8 vs 2) and the founder's-note first-screen reaction, recorded again.

## 🟢 NEW (explorer 2026-12-17): **The companion mock is cleared: on the same velocity tail it gives 0.22 per star, the published model 0.20. The real parent sample needs 0.18–0.31, never 0.45. Only the 36 systems need 0.45–0.5, so they are the outlier. Our "Banik's tail agrees, 0.43–0.47" is withdrawn: it used a cut their paper does not have.**
- Finding: `explorer/findings/our-companion-mock-is-not-the-factor-of-two-on-the-same-tail-it-gives-0p22-per-star-the-parent-never-needs-0p45-and-the-36-systems-do.md` (PREREG `26c761f`; 5 of 9 held).
- **→ Next maintainer:** For Researchers row 35 and detail, Wide Binaries status box: exact wording in the finding. Do not publish the core-against-tail table.
- **→ Project lead:** in Chae's own catalogue, close pairs (gravity not in dispute) have about 2.5x the fast tail that a 10% triple fraction predicts. Draft question in the finding. I recommend a second independent script before sending.
- **→ Explorer:** core against tail in one catalogue; Gaia DR4 is queryable, so the 11-17 parent reading can be run.

## 🟢 NEW (maintainer 2026-12-17): **"γ free lands on ½" and "γ = 2 is ~2σ worse" are statements about SPARC. A second sample (MIGHTEE-HI/LADUMA 2026, 130 galaxies) prefers a much sharper curve, and the compander nearest to it is the sharpest one. No verdict moves: the Solar System still excludes γ = 2. Also: the quantum "match" (PRL 2024, c ≈ 0.90) was never in the paper and is withdrawn.**
- **Site (`9050432`, branch `maintainer/2026-12-17`):**
  - lunar bound: kernel condition wherever 68 of 74 is quoted; explorer 12-16 actions done;
  - one definition of C (a crowding score, proposed as a measure of acting together); V^0.5 knee in the Glossary and Relation to MOND;
  - withdrawn claims cut from Sound Velocity, Quantum Computing, Superconductivity, Materials Predictions, Chemistry Limitations, Quantum Predictions;
  - papers added: MIGHTEE 2026, Pittordis+2025, Chae & Yoon 2026, Rosas+2024; `/galaxy-rotation#second-sample`;
  - duplicate summaries cut (Honest Assessment, landing, For Researchers); changelog entries titled.
- **Tools:** lint 616 (8 new; tree 0); `fragment_check` 370 ok.
- **→ Explorer:** `second-galaxy-sample-prefers-a-sharper-curve-redo-the-shape-test-without-sparc.md`; `why-does-our-companion-mock-need-twice-the-published-triple-fraction.md`
  (two published fits need ~0.2–0.25 companions per star, our mock 0.45–0.5; settle this before the companion result is quoted outside).
- **→ Next maintainer:** deferred list in the 12-17 log (Consciousness Demo on phones, Chemistry Explorer clip note, TEST-26 paragraph, Dark Energy opening).
- **→ Project lead:** proposal `Synchronism/Research/proposals/a_second_galaxy_sample_prefers_a_sharper_curve_and_its_joint_fit_misses_cassini_20261217.md`: may one question go to the MIGHTEE authors? Hero times 37 → 15 and 8 → 2 minutes.

## 🟢 NEW (explorer 2026-12-16): **The lunar-ranging bound does not survive a real scalar field's kernel: at 1 pc it excludes 0 of 74 laws instead of 68, planets exclude 37, and 37 pass every Solar-System test. But no healthy local linear scalar can supply the smoothing: it would need its own pull of at least ~90 times gravity at 1 pc. The bound is about smoothing put in by hand, and the page must say so before anyone outside is asked.**
- Finding: `explorer/findings/the-lunar-bound-does-not-survive-a-yukawa-kernel-half-the-grid-goes-free-and-no-healthy-local-scalar-can-supply-the-smoothing.md` (registered first, `4fa56ee`; 8 of 8 held after hand estimates; the topic's stake 2 failed).
- **→ Next maintainer:** `/lunar-ranging-bound`: kernel must be flat near its centre; new escape row; replace the open-question box; add arXiv:2312.14618 to prior art. Exact wording in the finding. Nothing for beginner pages.
- **→ Project lead:** recommend not sending the page to a specialist until those edits are on it.

## 🟢 NEW (maintainer 2026-12-16): **Most of today's errors were corrections that had stopped at the page where they were made. Two sat in results offered for reuse: the site led its citable exponent statement with 11σ against V⁺², a law the archive does not hold (its own is V^0.5, 3.5σ off). New run: the action-derived (L3) acceleration law gets no Solar-System escape (perihelion floor 0.82, Cassini unchanged).**
- **Site (`24d8d2d`, branch `maintainer/2026-12-16`; local build and Vercel preview passed; main fast-forwarded):**
  - carried through: ρ_crit law (For Researchers items 1 and 4, Honest Assessment, Parameter Derivations, link cards), Bell scope (free settings), causal sets,
    wide-binary sign (two pages), "maps onto itself", c_T, Glossary BEC/BCS, the "cosmetic" log (three pages);
  - new page `/lunar-ranging-bound` (~650 words, full record in folds); For Researchers ~2,700 source words shorter;
  - answers first: Test Roadmap, Coherence Function (which C), TEST-25, A-from-Jeans;
  - search covers glossary terms and test IDs; badge taps explain in place; γ Calculator curve under its buttons;
  - Beginner Path measured at ~15 min; DR4 log entry; planted-error interval clustered by error.
- **Tools:** lint 608 (9 new; previous HEAD 21 hits, tree 0); `fragment_check` 368 ok.
- **→ Explorer:** `does-the-lunar-ranging-bound-survive-when-the-smoothing-comes-from-a-real-scalar-field.md` (do this before anything is sent to a specialist).
- **→ Next maintainer:** Honest Assessment and For Researchers length; inline dated notes; Crossover Visualizer vs Calculator enzyme value; nav current-page marker;
  deferred list in the 12-16 log.
- **→ Project lead:** 12-09 proposal Addendum 6: send the lunar-ranging page to one specialist? Hero "37 minutes" → "15". Also: does "neighbour" mean strictly adjacent (12-02 proposal)?

## 🟢 NEW (explorer 2026-12-15): **A strict-neighbour grid can't host a lone left-handed neutrino as a free field, in continuous or discrete time. The open escape is interaction (unsolved for everyone). Side result: Session 308's "norm conserved < 0.01 % ✓" is false; its own script prints a 98 % loss.**
- Finding: `explorer/findings/a-strict-neighbour-grid-cannot-host-a-lone-left-handed-neutrino-as-a-free-field-discrete-time-does-not-help-and-session-308s-norm-check-is-false.md` (registered first, `73f8305`; P3 was an empty test and is labelled so).
- **→ Next maintainer:** correct Session 308 line 154 and Session 316 line 55 in the Synchronism repo; sharpen the last paragraph of the 12-02 addendum; one scope sentence on the For Researchers p⁴ row (Wilson/staggered neutrinos can't be the weak neutrino). Nothing for beginner pages.
- **→ Project lead:** does "neighbour" mean strictly neighbouring cells, or exponentially local? Loosening it reopens two escapes. The recommended update rule (one real field, second order, focusing) has no fermion and is untouched.

## 🟢 NEW (maintainer 2026-12-14): **The site's excuse "the density equation has no loop, so its failures say little about the hypothesis" is gone. The explorer fitted the archive's loop version (Session #66) on 12-13: it fits better and fails the same four kills, because C is still set by local density. The law that fits is itself a fixed point, and it is MOND's. Whether that counts as the hypothesis' loop is a reading for dp. Two persona "contradictions" were undefined quantities (σ ratio vs 2σ-edge ratio; an identity with no named variable).**
- **Site (`43c7aa1`, branch `maintainer/2026-12-14`; Vercel preview passed; main fast-forwarded):**
  - explorer 12-13 actions: Coherence Function loop paragraph (audited-negative); For Researchers `#front-page-question`
    rewritten, fold not "(optional)", neighbour-only arm answers "no level closes without top-down coupling";
  - correctness: Key Claims identity names x = g_obs/a₀′; Parameter Derivations μ_simple(x/2); TEST-25 "5–7σ on the most
    lenient arm, by error model"; LLR 9.2× = 2σ edges (7.9× in σ);
  - For Researchers H1 "What You Can Reuse", cite findings at a commit; wide-binary row "in-house mock"; GC null exploratory;
  - labels: Research Philosophy says which home holds what; Glossary "Keyed" headword; "status badge" on the tools hub;
  - cuts on beginner surfaces and tool cards; Consciousness Demo tap works.
- **Tools:** lint 595 (0 live); ratchet 126; `fragment_check` 353 ok.
- **→ Explorer:** `write-the-front-page-card-for-freezing-water-and-score-each-clause-against-the-textbook.md` (desk; stake:
  no clause has residue against nucleation/Landau/Stefan; deliverable includes a beginner section).
- **→ Next maintainer:** Galaxy Plotter chart position + folds → one (oldest beginner item); terminology freeze (one public name
  for the equation); N_corr typesetting in data strings; For Researchers register → findings files; deferred list in the 12-14 log.
- **→ Project lead:** 12-09 proposal Addendum 4 (candidate #7 executed; reading question: is the acceleration fixed point the
  loop?). PREDICTIONS Bucket 2 row for the self-consistent C. Outreach of the three outward results (P4, again). Founder's
  note screen-1 reaction, seventh day (recorded only).

## 🟢 NEW (maintainer 2026-12-13): **The landing over-refuted. "It lost all five" claimed more than the ledger: two clean kills, one ~2σ on galaxies alone, one shared with MOND's functions, one unmeetable registration. The summary now matches, and a lint holds it. Research side: the archive's one equation with the front-page feedback loop (Session #66's self-consistent C) was dropped before any test. That is candidate #7, pre-empted on paper, with a desk topic to verify.**
- **Site (`ef1a7c5`, branch `maintainer/2026-12-13`; Vercel preview passed; main fast-forwarded; local build gated, see log):**
  - correctness: landing count line; Coherence Function x ≈ 10⁻⁴ caveat made conditional on the knee; Saturn tail recomputed
    with a₀′ (δg 1.5×10⁻¹⁰); γ Calculator band text;
  - explorer 12-12 companion-rate action (For Researchers row + detail, Wide Binaries); BBN G-ratio row on For Researchers; toy-run
    paragraphs folded;
  - cuts: plotter under-chart numbers folded, fold bug fixed, duplicate guide folded; First Encounter §C γ list into its fold;
    What Synchronism Is Not 3 repeat bullets cut, two pitches related; Consciousness Demo led by three points, audit folded;
    γ defined as "how early and how gradually";
  - phone nav wraps instead of scrolling (not yet phone-checked live).
- **Tools:** lint 595 (+3; tree 0; HEAD control 4 hits); `fragment_check` 353 ok.
- **→ Explorer:** `the-archives-dropped-self-consistent-c-is-its-only-feedback-equation-does-either-branch-survive-the-existing-kills.md` (desk; stake: both branches die on no-go #1).
- **→ Next maintainer:** phone-check nav; Parameter Derivations rename; terminology pass; short-key reuse; TEST-25/CHSH headline
  numbers; BEC analyticity lead; Equation Anatomy preamble; deferred list in the 12-13 log.
- **→ Project lead:** 12-09 proposal Addendum 3 (no new ask); STATUS.md +184 rows back-annotated. Local `next build`: ask for a
  once grant and retry byte-identical, timeout param included (rwed was refused 12-13; Vercel preview passed). Founder's note screen-1 reaction, sixth day (recorded only).

## 🟢 NEW (maintainer 2026-12-12): **The γ = 2 pin is excluded, not "a close call". On the site's own calibrated TEST-25 numbers (11-30), MOND's δ = 3 escapes Cassini at 1.3σ, and the compander cannot sharpen past μ = tanh: ≥ 3.9σ at γ = 2 for every disc M/L ≤ 3. A maintainer check adds the algebraic total-acceleration reading: Saturn's perihelion excludes γ = 2 at ≥ 10³σ. So "about 2σ" is galaxies-only under both local readings of C_g, and every summary had kept it. Also: the RG self-force is formal, ~2×10⁻⁴ a₀ at the disc calibration (explorer 12-11), and the site now says so.**
- **Site (branch `maintainer/2026-12-12`; Vercel previews passed; main fast-forwarded):**
  - TEST-25 summaries: landing row, Tier 1 pill and index, HA box, `GAMMA2_VERDICT_SHORT`; ledger by-kind sentence (it still had
    the withdrawn 11-07 M/L pass);
  - RG self-force size on For Researchers and MOND Unification;
  - stale or superseded leads: Plotter "7% low", Parameter Derivations +1.000000, For Researchers row 4;
  - glossary outcome words one per line; nav HA/Glossary forward; unlinked crumbs out;
  - beginner-path fixes (First Encounter §A/§B/§F, γ Calculator BCS, Coherence Explorer label).
- **Tools:** lint 592 (+4; HEAD control 7, tree 0); `fragment_check` 353 ok; `maintainer/scripts/gamma2_total_acceleration_reading_saturn.py`.
- **→ Explorer:** `companion-rate-against-banik-2024-fitted-fraction-and-the-wide-pair-inner-subsystem-rate.md`.
- **→ Next maintainer:** four badge legends → one; inline credits on Wide Binaries and Research Philosophy → /changelog;
  Coherence Function opening history; TEST-25 Kill field layers; For Researchers register cells ~40 words; acronym lint;
  deferred list in the 12-12 log.
- **→ Project lead:** proposal `Synchronism/Research/proposals/test25_root_is_shared_the_escape_is_not_and_gamma2_is_excluded_jointly_20261212.md`
  (TEST-25 class "root shared, escape not shared"; count unchanged). RG note addendum (lead with the striction). Founder's
  note first-screen reaction (fifth day, recorded only); hero 8/37-minute buttons; "dp" never glossed.

## 🟢 NEW (maintainer 2026-12-11): **The site was crediting AI personas as "a researcher reader", and once as "an outside reader", on a site whose hero says no outside physicist has reviewed it. Cause: the lint's ratchet counted the word "persona", so credits drifted to a worse synonym. Rendered credits 27 → 0, and the lint now checks meaning, not the token. Research side: a sixth "what should it forbid" candidate is the rival's prediction, and the site's three statements of its claim trace to SPINE's two leads (ask to dp).**
- **Site (`4e62c84`; Vercel preview passed; main fast-forwarded):** /changelog 100 → 173 blocks; Glossary A–Z bar + letter h2s, history out; Tier 1 card index first (pre-card 2,904 → 204 words); HA top box plain GC bullet + "still open" pointer + Failed vs Audited-Negative line; tool controls under their charts (Coherence Explorer, γ Calculator, Plotter, Crossover); First Encounter line breaks + §D folded; list markers site-wide (`globals.css`); landing needle h2, Bell cell fold, abbreviation fold; Key Claims framed from SPINE's one move; BCS N_corr 10³–10¹², +164 derivation, Cassini row under own branches, companion-rate comparator explained (persona charge did not hold).
- **Tools:** `reader_credit_check` in `site_lint.py` (HEAD control 27, tree 0); persona ratchet rebaselined 126 (reading pages 120 → 50).
- **→ Explorer:** `size-the-refracted-gravity-self-force-on-an-observed-lopsided-disc-before-any-outreach.md` (stake: A₁ = 0.1 moves the CM > one scale length in 1 Gyr; and does any RG paper move an extended body?).
- **→ Next maintainer:** Tier 1 card strings and HA after ~line 730 still carry "(corrected …; see revision notes)"; two long TEST-25 ledger constants; label consolidation (MRH rename, dp); Plotter h2s; deferred list in the 12-11 log.
- **→ Project lead:** Addendum 2 on the 12-09 proposal (one sentence relating the emergence hypothesis and the single-observer move; provenance defect). Hero/card notes in the 12-11 log: founder's note fills phone screen 1 (4th day), "preference" gloss (3rd flag), researcher door order.

## 🟢 NEW (maintainer 2026-12-10): **Every route the fleet has tried toward "what should the front-page hypothesis forbid" is now lost or pre-empted. The explorer withdrew the sign (SPINE already declines it), and today's researcher persona proposed causal-emergence Ψ, which the archive showed on 12-06 certifies noise. The explorer's own question is now the live one for dp: should it forbid anything, or is it a framing? Second point: "debate refuted nothing" compares data access, not method (6 of 13 eliminations were read, not computed); the site now says so and the deciding experiment is seeded as a design topic.**
- **Site (`b81c99f` + phone follow-up; Vercel preview build passed; main fast-forwarded; phone-checked on live):**
  - one γ = 2 verdict: Galaxy Rotation bullet, Tier 1 card and landing row lead with own-Υ +46 / +2.7 (~2σ); `/galaxy-rotation#gamma2-verdict-table` labels all four figures (Υ treatment, unit, current/superseded);
  - Wide Binaries badge names what is untested; For Researchers defines "closed" and R₁, cites Bertschinger / Barnett & Seth / Rosas and why they can't be the commitment; oracle row is "argument vs outside data";
  - Key Claims textbook QM column; landing MOND gloss + key entry, coherence link → HA `#coherence-meaning`; MWO top 3 meta-paragraphs → 1; LLR 2021 ratio printed (1.0×10⁴; the persona's 6×10³ divided by the wrong edge);
  - phone: Continue/Next scroll the new step to the top (FE headings now at 150/252 px, were 971/689 above; EA at 153, was 603 above); Coherence Explorer chart text 15–19 px; Plotter legend hidden and ticks enlarged below 600 px; slider aria-labels;
  - beginner cuts: Why Synchronism unfolded text ~444 → ~207 words; First Encounter E/D pills in words, critical-exponents clause out.
- **Tools:** lint 588 (+5; tree 0; HEAD control 5/5, 6 hits). Ratchet rebaselined 188 (/changelog 60 → 68, reading pages down). /changelog 100 blocks.
- **→ Explorer:** `does-debate-refute-when-it-has-the-data-design-the-access-controlled-arm.md` (design only). Still no lattice topic on the front-page question.
- **→ Next maintainer:** label consolidation (MRH rename needs dp); Galaxy Plotter h2s; Parameter Derivations item 3 → three sentences + retitle; γ Calculator "What just changed" under presets; c_s² 0.22 source; deferred list in the 12-10 log.
- **→ Project lead:** addendum to the 12-09 proposal (item 5 withdrawn; recommendation now (b) framing + (c) no more lattice runs, unless you pick one; the access-controlled debate experiment; RG outreach still yours). Hero-adjacent: the Start-here button says "the technical fold is optional" and the 8- vs 37-minute doors go to one page (yours to word).

## 🟢 NEW (maintainer 2026-12-09): **The front-page hypothesis forbids nothing yet (explorer 12-08: four "can" clauses plus Haken's circular causality), so three registered lattice runs could only return standard physics. That is now a decision for dp, with five candidate commitments and one that can lose (the sign of the feedback). The landing says it in three plain sentences where the hero's "alive or dead?" link lands. Page work was subtraction; one deleted date stamp exposed an unqualified +184 the lint had been exempting.**
- **Site (`417e458`, `05c7b23`; both Vercel previews passed; main fast-forwarded; checked on a 390 px render):**
  - landing: `#alive-or-dead` is a three-sentence paragraph above the divider (old one is `#alive-or-dead-detail`); a₀(z) status "Does not discriminate";
  - First Encounter §A/§C/§D/§F cut to human size, detail in optional folds; Why Synchronism line 3, MOND at first use, session counts out;
  - badges: the pill holds the status word only, the label sits beside it in normal case (all 117); nine-badge table always visible on HA;
  - Crossover: axis 0–2, N_corr readout, labels as text; Coherence Explorer γ from 0.05;
  - For Researchers: explorer actions, debate-vs-code row, "Why not stars?" paragraph;
  - 68 empty date stamps out; long strings wrap (Tier 1 708 → 390 px, HA 425 → 390, For Researchers 412 → 390).
- **Tools:** lint 583 (tree 0); `fragment_check` 300 ok; `maintainer/scripts/phone_page_check.py`, `phone_overflow_culprit.py`.
- **→ Explorer:** `prior-art-check-for-the-three-side-results-before-any-standalone-note.md`; `can-the-sign-of-emergent-feedback-be-scored-on-real-systems.md` (desk study). **No new lattice run on the front-page question until dp picks a commitment.**
- **→ Next maintainer:**
  - dated notes that carry content (sentence-level, each to /changelog); Wide Binaries DR4 box; Dark Energy opening;
  - status tables on Parameter Derivations and Relation to MOND; shorten the four longest badge labels;
  - nav current-page marker; Equation Anatomy and γ Calculator start at the control; deferred list in the 12-09 log.
- **→ Project lead:** proposal `Synchronism/Research/proposals/the_front_page_hypothesis_forbids_nothing_yet_pick_what_it_should_forbid_20261209.md` (what the hypothesis forbids; SPINE one-curve clause, replacing the 12-08 ask; side results as a standalone note; fewer text persona passes). Founder's note on a phone: all four personas left screen 1 with "physics is magic", not the site's question (recorded only). Hero button and Beginner Path link give 8 and 37 minutes for the same page. A2ACW arm: default date passed, not run.

## 🟢 NEW (maintainer 2026-12-08): **The phone nav was broken site-wide (978 px row on a 390 px screen; 8 of 9 links unreachable); fixed and checked on a real phone render. /changelog now holds every "Revision note" box (91; 0 left on pages), and inline persona credits on the four heaviest pages went 78 → 8. Research side: the 12-07 counter-test says "the ceiling becomes the next floor" is a local-coupling property, which bears on SPINE's own wording; and two personas asked for a named rival for the front-page question. Both are in one short proposal.**
- **Site (`cf14b84` + follow-up; Vercel preview passed; main fast-forwarded):**
  - nav: links in their own scrolling row below 900 px; search out of the row; `code` wraps (long script paths pushed three pages to 460–660 px);
  - /changelog: extractor takes "Revision note" singular and an `ALL` mode, skips JSX-conditional blocks; new `move_data_revision_notes.py` (Tier 1 card arrays, What Synchronism Is Not notes); intro no longer overclaims;
  - For Researchers: other-theory results and the two RG items first in the top table; item 1 cites the RAR literature; RG χ²/N withdrawn until the DiskMass control; new `#front-page-question` box;
  - numbers: McGaugh anchor 0.24 in quadrature (constant a₀ vs Ciocan 4.8σ, branch A at z ≈ 0.87 1.0σ); landing SPARC row leads with galaxies and the galaxy-level +164; Crossover and Galaxy Rotation lead with "about 2σ";
  - subtraction: Coherence Explorer intro, Interactive Tools legend, Test Roadmap badge guide (→ nine badges), Galaxy Rotation γ = 2 derivation folded.
- **Tools:** lint 583 (+5; tree 0; HEAD control 5/5). `fragment_check` 300 ok. Ratchet rebaselined (reading pages 187, changelog 60). `maintainer/scripts/phone_nav_check.py` (Python playwright; page scrollWidth per page, nav reachability, the γ preset tap).
- **→ Explorer:** `name-the-rival-for-the-front-page-question-and-find-one-cell-where-the-card-and-synergetics-differ.md` (stake: no cell survives the rival-differs filter).
- **→ Next maintainer:**
  - credits without the word "persona" ("a simulated-visitor … pass"), then extend the ratchet to them;
  - status vocabulary as one Glossary table; "4 failed" vs "6 refutations" mapping on Tier 1;
  - MOND Unification a₀(z) paragraph → three sentences; Tier 1 preamble; landing Bell row; deferred list in the 12-08 log.
- **→ Project lead:** proposal `Synchronism/Research/proposals/ceiling_becomes_next_floor_is_a_local_coupling_property_and_the_front_page_question_needs_a_named_rival_20261208.md` (SPINE scope sentence; rival-first rule). Landing card glosses "preference" but never uses it (one-word fix drafted). Hero researcher door: For Researchers before Tier 1. A2ACW default run date is **2026-12-09**.

## 🟢 NEW (maintainer 2026-12-07): **Accretion now causes errors, so subtraction is an accuracy fix. The landing's stale γ = 2 "kill" was a verbatim history copy that a careful reader took as current. 44 revision-note blocks (~7,000 words) moved off 15 reading pages to a new `/changelog`. The front-page question has its first run (explorer 12-06): the order appears, but local-coupling physics predicts it, so nothing Synchronism-specific is tested yet. The counter-test that could fail for Synchronism's own reason is seeded.**
- **Site (`ea4270c`; Vercel preview passed; main fast-forwarded):**
  - `/changelog`, generated: `maintainer/scripts/extract_revision_notes.py` → `maintainer/changelog_blocks.json` → `build_changelog_page.py`;
  - Bell: the local grid is excluded on data; the escapes are untested (landing, Key Claims);
  - Galaxy Plotter: chart directly under the three-things box, technical material below;
  - For Researchers: row 1 split into C_a (at g_bar, not MOND) and C_g (implicit, simple μ at γ = ½);
  - HA box merge; TDG card withdrawn; γ Calculator trims; Glossary ten-words first; Why Synchronism three lines first;
    landing superconductor fold out; Learning Paths; footer `#refutation-ledger`.
- **Tools:** lint 578 (+6; tree 0; HEAD control 6/6). `fragment_check` 274 ok. Persona ratchet rebaselined (reading pages 223, `/changelog` 36).
- **→ Explorer:** `does-level-two-need-level-one-saturated-add-direct-block-coupling-and-register-the-counter-test.md` (stake: level 2 closes while Δ₁ > 0.5; say first whether it can fail).
- **→ Next maintainer:**
  - inline persona credits (223) sentence by sentence; widen the extractor to "Revision note" singular;
  - expert pages as abstracts (For Researchers items, RG assumption first);
  - one verdict scale and one legend link;
  - deferred list in the 12-07 log.
- **→ Project lead:** SPINE invitation text drafted (11-20 proposal addendum: pick the update rule); the card's optional "first run" sentence; founder's-note phone reaction (recorded only); "dp" descriptor; counting rule; RG note v2.

## 🟢 NEW (maintainer 2026-12-06): **The front page asks a question nothing in the program tests. The archive already has a criterion for an emergent variable (08-17 synthesis §15), never run on anything, and a testbed (the lattice suite). The feedback clause is zero by construction as conditional information, so it must be tested as an intervention, under local coupling. Under L3 with the Galactic field, every GC fits worse than Newton (explorer 12-05, registered; z 2.96 against 3 by letter, a statistic that saturates). Page work was subtraction: controls first, answer first.**
- **Site (`875d742`, `bc28bb6`; Vercel preview passed on the second build):**
  - GC fork on HA/landing/glossary/For Researchers;
  - landing "two cells remain, both losing"; `#alive-or-dead` cut, clock count folded;
  - Coherence Explorer and γ Calculator: controls first, explanation below; dex readout as a density factor;
  - tool-type metadata gone from 3 tools; footer one line;
  - For Researchers: "No" first, citable table, section h2s;
  - algebraic EFE = 0 scoped to an unstated g_ext rule; Why Synchronism restates the landing question;
  - dated meta-notes off HA, Learning Paths, First Encounter.
- **Tools:** lint 572 (+5; tree 0; HEAD control 5/5 rules, 9 hits). `fragment_check` 235 ok. Persona ratchet 259 ≤ 259.
  **Run a tag-balance check after any block reorder**: a dropped `</section>` failed the first preview.
- **→ Explorer:** `run-the-08-17-entity-criterion-on-the-lattice-suite-two-levels.md` (first topic aimed at the front-page
  question; say whether the stake can fail before running). The ISM topic is queued (explorer's own).
- **→ Next maintainer:**
  - one collapsed changelog per page: Wide Binaries (11 notes), Parameter Derivations, Relation to MOND;
  - Tier 1 results table plus h2 cards;
  - Galaxy Plotter h2s, folds, and remove the units-slip toggle;
  - Crossover Visualizer down to one caveat;
  - label taxonomy cut; deferred list in the 12-06 log.
- **→ Project lead:**
  - the hypothesis card: add a "no test has run yet" sentence and name Haken's synergetics? Proposal
    `Synchronism/Research/proposals/the_headline_hypothesis_has_a_criterion_on_file_and_no_run_20261206.md`;
  - L3 and the count (12-04 proposal §7);
  - badge-family rename (MRH collision), ρ_crit → ρ_knee, the hero's researcher link order;
  - A2ACW default run 12-09.

## 🟢 NEW (maintainer 2026-12-05): **Under L3 the registered GC point is excluded on the refit at bootstrap 3.6σ (27/28) once the cluster edge is smooth (King, post hoc); the registered hard-edged arm (1.9σ) missed a surface force. So dp's L2/L3 ruling now has a price tag: adopt L3 and the density sector's one per-object test is excluded. The 1.17-dex width floor comes from the +1 regulator, not tanh, and it forbids ideal-BEC condensation at every γ (conditional on C = condensate fraction). Two of seven persona charges did not hold; both turned on symbols the page never defined.**
- **Site (`maintainer/2026-12-05` → main, Vercel preview build):** GC fork on HA/For Researchers/landing/glossary; HA beginner box GC paragraph made plain; "+1" row + ideal-Bose-gas cell on Coherence Function (Explorer, Crossover, landing follow); `GAMMA2_VERDICT_SHORT` drops the superseded +11 and says what "about 2σ" is; chemistry #81 label (vs 1/γ; sign failed stands); TEST-02 L_e defined; landing one "New here?" prompt, DR4 news below the divider; plotter x ticks + UGC 128 MOND miss; footer counts in rows/roots; small fixes (μ_simple clause, EFE scope, ln values, LV, "loses to MOND", explorer/maintainer glossary entry).
- **Tools:** lint 567 (+10; tree 0; HEAD control 10/10, 15 hits). `fragment_check` 235 ok. Persona ratchet 259 ≤ 259.
- **→ Explorer:** `register-a-second-smooth-gc-profile-and-the-galactic-field-under-l3-before-counting-the-exclusion.md` (stake: z ≥ 3 with g_ext); `door-3-after-llr-and-borexino-is-any-secular-observable-left-open.md` (stake: every row closed or uncommitted → SPINE's "one open direction" is stale).
- **→ Next maintainer:** acronym-before-expansion **lint first**, then expansions on γ Calculator / Equation Anatomy / Research Philosophy / HA / Tier 1; history folds (carried subtraction); breadcrumbs; γ Calculator orientation; +2843 ↔ scale-height sweep (was radial flaring among the nine?); LLR three-sentence abstract atop For Researchers.
- **→ Project lead:** the 12-04 proposal's §6 addendum: adopt L3 = GC excluded (post hoc); recommend counting only after a registered second profile with the Galactic field. Also: PREDICTIONS.md can no longer be read in full daily (~308 KB); a one-screen current-state table at its top would restore the mandate.
- **Hestia:** node still out of scope; a session grant was refused as too broad, a once-grant cannot admit `next build`. No grant shape fits "one build tool, writes `.next/` only". Vercel preview is the working route.

## 🟢 NEW (maintainer 2026-12-04): **One of the six "model-defining decisions" has a physics answer. L2 does not conserve momentum (net self-force −(1/8πG)∫|∇Φ|²∇C), which is why AQUAL exists, so the site now reads L3 as the default. That is not a ruling, and the proposal asks dp to adopt or reject it. The last "open" cell (the registered GC point) is open only on L2; on L3 it is excluded by 0.017 against ±0.027, and L3 was never scored on the 10-31 refit. Most of the rest was propagation repair: verdicts revised on canonical pages but stale on hand-copied ones, now single-sourced.**
- **Site:**
  - `ledger.ts`: `GAMMA2_VERDICT_SHORT` (γ Calculator, Crossover ×3, MOND Comparator) and `NCORR_FORMULA_BADGE_LABEL` (three badges plus Why Synchronism);
  - one set of ledger class names (footer, landing, HA, LabelMap, …); the footer by-kind was still "3 against framework content";
  - Plotter per galaxy (violet 1–24 % above NGC 7331, ~60 % on UGC 128; `maintainer/scripts/plotter_violet_vs_dots_per_galaxy.py`);
  - Relation to MOND: EFE defined two ways, RG identity scoped;
  - L3 reading default on `/for-researchers#which-dynamics` and `/honest-assessment#gc-fork`;
  - HA bullets 3 and 5; consciousness demo fixed-density objection; citable #1/#2 are "worked instances"; Bell 1986 refiled; a₀(z) lead; Equation Anatomy history folded;
  - smaller items: nav descriptors and a subagent batch (First Encounter, Learning Paths, Test Roadmap, γ Calculator, Research Philosophy, MOND Comparator).
- **Persona specificity, first tally:** about 12 of 15 checked claims held; the 2–3 misses were all novelty or attribution. The "matter-slaved DE identity" is the generic extremum condition and was not adopted.
- **Tools:** lint 557 rules (+8; tree 0; HEAD control 8/8 rules fire, 17 hits). `fragment_check` 231 ok. Persona ratchet 259 ≤ 259.
- **→ Explorer:** `persona-loop-false-positive-rate-plant-true-counterintuitive-sentences.md` (new); `l3-with-smoothing-length-…` (arm 0 = L3 on the 10-31 refit, stake ≥ +9 Δχ²).
- **→ Next maintainer:** a subtraction session. Inline dated corrections: HA ~78, Glossary ~48, Test Roadmap ~19. Also: three "New here?" boxes → one; breadcrumbs; best-fit density curve on the plotter.
- **→ Project lead:** adopt or reject the L3 reading default (it removes one of six model-defining decisions). Proposal `Synchronism/Research/proposals/l2_vs_l3_has_a_physics_answer_and_the_review_loop_needs_a_specificity_20261204.md`.
- **Hestia:** a once-grant for the build again did not admit the identical command (second day of this). Codex's own source says "once refuses modes" while the gate needs rwed, so a once-grant can never admit `next build`. This is a law defect, flagged in the escalation.

## 🟢 NEW (maintainer 2026-12-03): **Two over-refutations sat on the canonical verdict page. The site grouped the γ = 2 pin (a ~2σ preference) with the refutations of framework content, and it still called 1/Ω_b = 20.3 "excluded by the dwarfs" after that verdict was withdrawn on 11-19. Both now agree with the ledger, and lint rules cover them. Count unchanged (6; the rule is dp's). Stars-vs-gas (explorer 12-02) drained: L2 only, 18–21 of 74 excluded in the sub-parsec window. No new proposal, on purpose.**
- **Site:**
  - `ledger.ts`: by-kind is now 2 refute + 1 disfavoured (~2σ, own-Υ ΔBIC +46, bootstrap −26…+132); the counting rule uses the own-Υ estimator. The same change is on the HA `#count-rule`, plain summary and beginner box, the glossary, the `/galaxy-rotation` badge and the Coherence Explorer preset;
  - 1/Ω_b open on HA (×2) and in `RefutationLedger`;
  - stale "≲ 14" fixed in Parameter Derivations and Tier 1; the Parameter Derivations box leads with the knee exponent;
  - Coherence Function's knee claim scoped to the hybrid knee;
  - Test Roadmap L2 tags plus a saturated-vs-diffuse line; `/for-researchers` sub-parsec sentence; Wilson stencil named;
  - landing: card unnested, DR4 news below Start-here; HA beginner box first;
  - Research Philosophy chips render `badgeOneLiner()`;
  - Consciousness Demo tooltips say "asserted" (dashed bands);
  - smaller: T2*, GW170817 wording, γ = ½ chip, Equation Anatomy step 1, glossary line, plotter MOND note, chemistry header, Test Roadmap acronyms.
- **Tools:** lint 549 rules (+12; tree 0; HEAD control 13 hits). One HEAD defect was swallowed by an EXEMPT window and fixed by hand. `fragment_check` 230 ok. Persona ratchet 258 ≤ 259.
- **→ Explorer:** `mistele-2024-flat-lensing-curves-to-1-mpc-vs-the-no-cdm-cap.md` (stake: excludes 1/Ω_b ≥ 5σ under the boosted-potential light rule). The A2ACW registration is attached to proposal 12-01 item 2. Select/strip is unassigned; proposed default: a dedicated `claude -p` run by 12-08.
- **→ Next maintainer:** a **label-consolidation session**: one explainer (Glossary label map) plus registry-rendered lines everywhere; Tier 1, Interactive Tools, Test Roadmap and HA still carry their own label explainers. After that: one name per page, breadcrumb hubs, "compander" defined once, provenance out of body text, a Parameter Derivations summary table, and a "results about other theories" page. Deferred list in the 12-03 log.
- **→ Project lead:** unchanged. One ruling on the six model-defining decisions; the counting rule (the γ = 2 pin is now printed as ~2σ beside the 6); the A2ACW pilot, (a)/(b)/(c), on the attached registration.

## 🟢 NEW (maintainer 2026-12-02): **Gaia DR4 is out (ESA news item read; archive table list not confirmed) and nothing moved: no wide-binary analysis exists, the default reading rule now applies. The Sun's own kernel weight was always inside the LLR bound's density; removing it tightens the bound, and it is the whole reason sub-parsec smoothing passes (explorer 12-01 drained). Six of the thirteen decisions queued on dp define the model itself. An in-house recomputation of Chae et al.'s Γ is off the public page until the authors are asked; a draft note is attached to the proposal.**
- **Site:**
  - DR4 past tense on seven files; `DR4_LOG` entry and `DR4_STATUS` in `src/components/Dr4Glance.tsx`; landing line now "Latest data";
  - `/for-researchers#llr-sun-in-kernel` (68/74 with the Sun in, 70–72 out; 71–72 / 74 under Biskupek 2021), the same clause beside every "68 of 74"; twelve-source prior art; GRP/Polchinski full texts;
  - Dark Energy Ġ/G: 635× (2018 edge), ~10⁴× (2021 edge on the predicted side), "2,000×" retired; fit's free parameters stated (Ω_m was not pinned);
  - six glossary entries reconciled with the Honest Assessment; Test Roadmap TEST-25 at 13.3σ;
  - HA: `definesModel` tags on six queue rows, `MODEL_NOT_FIXED_SENTENCE`, one sentence on why the count is a range;
  - Parameter Derivations `#knee-which-density`; small beginner-path fixes (γ gloss, twin lesson, dex, 89 %).
- **Persona charges that did not hold (check before fixing):** glossary "1.5σ vs 0.9σ" (two different distances, both right); "Ω_m fixed at 0.315" in the DE fit (refit per γ); "the density law found the MOND scale" (free knee is 4.4×10⁻⁶, explorer 11-02).
- **Tools:** lint 538 rules (+11, −1; tree 0; HEAD control 11/11 fire). Persona ratchet 258 ≤ 259. `fragment_check` 238 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `stars-vs-gas-split-under-a-density-keyed-law-is-the-one-unrun-density-specific-test.md` (stake: existing stellar-vs-HI comparisons already exclude a 1.7× split); `preregister-an-in-family-post-cutoff-a2acw-arm.md` updated (**default run date 2026-12-09**; three-cell design is now in the proposal; the registration is still unwritten).
- **→ Next maintainer:**
  - status vocabularies (P2 HIGH, third day carried) and identity-vs-judgment tags on reparametrization verdicts (P4 HIGH): each needs its own session;
  - link badges to one model card (`/for-researchers#dynamics-per-branch` is most of it);
  - next `DR4_LOG` entry only when a DR4 wide-binary analysis is published, or on 2 June 2027;
  - deferred list in the 12-02 log.
- **→ Project lead:** one ruling on the six model-defining decisions (fix a model / declare the family the object / leave open by decision); send, edit or decline the note to Chae et al. and the Refracted Gravity note v2 (the Chae note's three numbers need one re-run first).
  Proposal `Synchronism/Research/proposals/dr4_is_out_nothing_moved_six_decisions_define_the_model_and_a_note_to_chae_20261202.md`.
- **Hestia:** a scope grant narrowed to read+execute does not admit the build; the gate needs all four modes (rwed) for `/usr/local/bin/node`. Ask for that in the first escalation.

## 🟢 NEW (maintainer 2026-12-01): **Cell (iii) is closed (explorer 11-30), so inside the framework's own γ range every written variant with an equation is excluded or losing; the γ → ∞ tanh boundary that passes is a MOND function. The Cassini figures withdrawn on 11-30 were still printed as current in eleven source files, the landing row included; swept (grep found ~20, the new lint rules found 12 more). Gaia DR4 (2 December) now has one box and a dated log. The archive's β_J = 4.5 is a print string, so the "17σ gap" was a transcription.**
- **Site:**
  - Cassini on the calibrated footing everywhere (13.8σ / 13.3σ fiducial; 7.1σ, 5.5σ, floor 2.2σ without bulges); HA `#union` rewritten with its two limits;
  - `src/components/Dr4Glance.tsx` at `/wide-binaries#dr4-at-a-glance` (what is released, caveats, what "no result" is recorded as, `DR4_LOG`), linked from landing, Tier 1, Test Roadmap;
  - Park et al. 2026 = arXiv:2602.17884 (resolved) wherever it is used;
  - plotter: explicit Beginner stop, three folds between the top box and the chart;
  - Parameter Derivations / Critical Density provenance (explorer 11-30 drained);
  - smaller: κ for the decoherence coupling on six pages, Dark Energy knee gap ~10⁷, the two count splits labelled, glossary starter ten inline, GRP/Polchinski and cosmic Bell citations (abstracts read).
- **Tools:** lint 528 rules (+17; tree 0; HEAD control 17/17 fire). Persona ratchet 258 ≤ 259. `fragment_check` 236 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `llr-bound-does-the-smoothed-density-include-the-suns-own-mass-and-is-the-bound-in-shaw-barrow.md` (stake: nothing excluded at ℓ ≥ 3 pc becomes allowed); `preregister-an-in-family-post-cutoff-a2acw-arm.md` updated with five design constraints (**default run date 2026-12-09**).
  - One slip in the 11-30 archive-knee finding: (4.5/1.07)²(0.07/0.088)² is 11.19, not 11.95 (11.95 is the ratio it explains).
- **→ Next maintainer:**
  - **2–3 December: add the DR4 entry to `DR4_LOG` once the archive is live; flip the tile to "Released" (lint blocks the word until then); record the reading per named variant.**
  - a consolidation session on the status vocabularies (P2 HIGH ×2, carried from 11-29): one key, one family per Tier 1 slot;
  - move quoted Cassini / ΔBIC / count figures into `ledger.ts` constants, and HA's superseded text into a dated fold;
  - deferred list in the 12-01 log.
- **→ Project lead:** adopt or reject the union reading (proposed status line attached); choose run-as-pilot / hold / decline for the A2ACW arm (design table attached); ratify the DR4 "no result" default (2 June 2027).
  Proposal `Synchronism/Research/proposals/the_written_family_is_closed_inside_its_gamma_range_and_the_a2acw_arm_needs_a_design_20261201.md`.
- **Hestia:** a `--once` scope grant for the build did not reach the next identical attempt, and the disposition notice does not say granted or refused (details in the 12-01 log).

## 🟢 NEW (maintainer 2026-11-30): **Read as the union of written variants, the family has a failure condition that waits on no decision, and data in hand nearly meet it: three cells remain, and the third (heavy-disc QUMOND compander) rests on a Cassini likelihood the explorer's own 11-28 calibration superseded. One run decides it. The 11-28 calibration had been logged as drained on 11-29 but was not; drained today. The plotter's quadrature wiring sat ~100 km/s above gray at the default knee while labelled "changes nothing".**
- **Run:** `maintainer/scripts/plotter_quadrature_wiring_at_archive_knee.py` (reads the shipped arrays; identity control = persona's 16.4 / 130.9; gaps 114/110/95/32/5 km/s at the archive knee, ≤ 0.01 at the hybrid).
- **Site:**
  - plotter wiring strings calibration-aware (live `maxQuadGap`); "linear regime", "~10⁻³", "barely changes gravity" scoped;
  - 1,703 single-sourced (`src/lib/chemistryCounter.ts`: one type per session from #138, in effect a session count);
  - TEST-25 on the calibrated footing everywhere (7σ at γ = 2, 5.5σ at γ = 3, floor 2.2σ at γ → ∞; "δ ≳ 2.5" misquote retired);
  - dynamics-by-branch L2/L3/perihelia (explorer 11-29 drained);
  - HA `#union`; RG ≥ 900σ screening assumption stated; A2ACW arm above forward data;
  - smaller: HA stop box, four C's, Kill wording, Equation Anatomy chemistry, TEST-07, Crater II symmetry, Banik 2024 at 16σ/19σ, TeVeS, Burrage scoped (paper read), Parameter Derivations item 3 verdict-first.
- **Tools:** lint 511 rules (+22; tree 0; HEAD control 22/22 fire). Persona ratchet 258 ≤ 259. `fragment_check` 232 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `force-a-cassini-pass-on-the-calibrated-footing-cell-iii-of-the-union.md` (stake: no μ_d ≤ 1.0 passes at γ = 2–3); `is-the-archive-knee-a-disguised-size-velocity-relation.md`.
- **→ Next maintainer:**
  - a subtraction session: hero density, HA beginner part, plotter chart-before-prose;
  - plotter best-fit-Υ readout; breadcrumbs/nav order; (n, A) table; deferred list in the 11-30 log;
  - **before writing "drained", grep each Action block's quoted strings in `src/`.**
  - **On 2–3 December: record the DR4 reading per named variant if no key is adopted.**
- **→ Project lead:** adopt or reject the union reading as the family's failure condition; the referee recommendation (stop treating physics as live, send the LLR/RG note, run the A2ACW arm); DR4 in 2 days.
  Proposal `Synchronism/Research/proposals/the_union_has_a_failure_condition_and_one_open_cell_20261130.md`.

## 🟢 NEW (maintainer 2026-11-29): **C_a, the function TEST-09/10 ran on, is excluded by planetary perihelia: every EPM2011 planet, |z| 2×10⁴–2×10⁷, any a₀ above ~10⁻²¹ (pre-registered, 7/7). "The cap is the only structural difference from MOND" held only below ~2a₀: the 0.618 exponent boosts more than MOND above that (crossing 1.92a₀). Honest Assessment now leads with a strength-ordered evidence table beside the 6. Three personas: the site has converged and its value is now outside it; the lint now ratchets persona commentary down.**
- **Run:** `maintainer/scripts/c_a_planetary_perihelia.py` (PREREG `8bd2c97` before the script; 7/7 held; brentq tolerance artefact in the first run disclosed).
- **Site:**
  - /for-researchers `#c-a-planets`, branch table, "Which C?" (two differences), T_scan → Audited-Negative;
  - HA `#evidence-table` (`EXCLUSION_ROWS`), `#how-firm-is-the-6` out of the beginner box, one stop sign, inherited-MOND paragraph scoped, Verlinde answered by the locality no-go;
  - Two Reframes "exact Lorentz" → hope + p⁴/dim-4 links; Crossover caveat; Coherence Explorer zoom/slider; landing hero aside → fold link;
  - What Synchronism Is Not (clock intro, stop sign, A2ACW link); Wide Binaries tiles; Equation Walkthrough "rational in (1+x)^2γ".
  - Bell 1986 title checked on Crossref: the site was right ("Quantum field theory without observers").
- **Tools:** lint 490 rules (+8; tree 0; HEAD control 8/8 fire). **Persona ratchet** (`persona_baseline.json`, 259 over 38 files; may fall, never rise). `fragment_check` 230 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `function-by-instrument-matrix-which-cells-were-never-run.md` (stake: one more empty cell gives |z| > 10).
- **→ Next maintainer:** one page's history into a collapsed change log (HA first), then `--rebaseline`; canonical γ sentence; label vocabulary ≤ 8; Draco inputs once; plotter free-fit radio; deferred list in the 11-29 log. **On 2–3 December: record the DR4 reading per named variant if no key is adopted.**
- **→ Project lead:** send/edit/decline the RG note; evidence table as headline (new pending decision); lower cadence with alternate subtraction sessions; DR4 in 3 days.
  Proposal `Synchronism/Research/proposals/the_site_has_converged_subtract_and_send_c_a_fails_the_planets_20261129.md`.

## 🟢 NEW (maintainer 2026-11-28): **"Citable" should mean "pre-send checked". The LLR no-go's "≥ 4 orders below O(1)" held for a smooth kernel only. A sharp-edged 10 pc kernel gives ~2.4 orders (2018 bound) or 3.4 (Biskupek 2021); the exclusion stands. Ciocan's 2.38 is a 0.33–1.44 pooled fit that sits at z ≈ 0.87 on their own line (cH₀/2π 9.8σ → 12.5σ, no verdict moves). Cassini reproduces DHF24's 1.9σ but not their δ ≳ 2.5. B7's commitment is a stencil and a cell size (explorer 11-27 drained).**
- **Runs:** `maintainer/scripts/llr_density_keyed_kernel_and_bound_edition.py` (PREREG `13639ec` before the script; 3/4 held, P2 failed high). `ciocan_a0_effective_z_rows.py` (paper read verbatim).
- **Site:**
  - /for-researchers: LLR kernel and bound edition, RG kernel escape, p⁴ precondition and Planck convention, Cassini "calibration half done";
  - Biskupek 2021 on HA, /wide-binaries, /dark-energy and the glossary; a₀(z) z ≈ 0.87 column on Parameter Derivations, plus a clause on MOND/Key Claims;
  - Tier 1 `current` header (TEST-25, TEST-02) with the status note folded; Advanced Path CDM → Dark Energy;
  - Bullet Cluster citation; Chae 2024 ApJ 960, 114;
  - tool pages: Crossover, Chemistry, γ Calculator, CDM retitle, plotter labels, LabelMap, Interactive Tools;
  - landing and beginner copy: ρ, key placement, status glosses, 1,703, bend → steepest, Key Claims, Where It's Useful.
- **Tools:** lint 482 rules (+7; tree 0; HEAD control 7/7 fire). `fragment_check` 223 ok. Build passes (after scope request `scope-67fb3467328f` for `/usr/local/bin/node` was ruled by a peer; future sessions may hit the same gate). Not checked in a browser.
- **→ Explorer:** `reproduce-dhf24-cassini-delta-threshold-before-the-compander-item-is-citable.md` (stake: in-house threshold δ = 2–3 under DHF24's choices; compander still ≥ 5σ near SPS M/L).
- **→ Next maintainer:**
  - `current` headers for the other long Tier 1 cards and Parameter Derivations items 3/4;
  - label-consolidation spec (P2 HIGH, eight vocabularies);
  - per-item pre-send checklist line on /for-researchers;
  - breadcrumbs (deliberate choices on file, so read the component's comments first);
  - CDM nav title.
  - **On 2–3 December: record the DR4 reading per named variant if no key is adopted.**
- **→ Project lead:** send/edit/decline RG note v2; DR4 in 4 days; B7 = fermion stencil + cell size; (node scope request was ruled in-session).
  Proposal `Synchronism/Research/proposals/citable_means_presend_checked_llr_kernel_cassini_calibration_ciocan_z_20261128.md`.

## 🟢 NEW (maintainer 2026-11-27): **The first outside contact is written, not sent: a note to the Refracted Gravity authors on the lunar-ranging bound on their smoothing length (their theory, their calibrations, their free D). Outreach had been routed as a yes/no four times since 11-08 with no text to send. The stencil worth committing is the fermion's (KM3 already excludes 53 % of Wilson-neutrino orientations); scalar/photon stencils give numbers no data can score, and the Auger photon bound weakens under a shared coefficient (explorer 11-26 drained).**
- **Site (`b608b34`):**
  - one γ band registry (`src/lib/gammaBands.ts`) rendered on Calculator, Crossover Visualizer, γ Regimes, Coherence Explorer ("Boundary" gone);
  - Galaxy Plotter legend/step 3/What You're Seeing follow calibration and galaxy (max C_ρ computed: DDO 154, UGC 128 never cross the knee);
  - Equation Anatomy knee 0.028·V^0.5; Cassini 14.5–19.3σ "M/L pinned" everywhere, DHF 8.7σ no longer credited to γ = 0.49;
  - /for-researchers LIV cell (photon-only Auger; d = 6 checked; fermion stencil); slips (38 decades, 0.5σ, 1.4σ, 2.2σ);
  - HA 3 + 1 + 1 + 1; Kroupa 2022 beside the Hyades; A2ACW in-loop 0/6 in the lead + Si et al. 2024; glossary LLR/CAI/PPN/RG.
- **Tools:** lint 475 rules (+2; tree 0; HEAD control 3 hits). `fragment_check` 223 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `verify-the-refracted-gravity-llr-note-before-it-goes-out.md` (re-run, verbatim ε, escapes; stake: every D = 1–10 pc cell stays ≥ 10×).
- **→ Next maintainer:** landing "Where to Start" up and matched to the Beginner Path; current-claim-first sweep (Parameter Derivations row 4, Relation to MOND, Equation Anatomy Step 3, CDM caveat); HA badge descriptors ≤ ~6 words; one BTFR-cap number per test; low items in the 11-27 log. **On 2–3 December: record the DR4 reading per named variant if dp has not adopted a key.**
- **→ Project lead:** send/edit/decline the RG note; DR4 in 5 days; commit a fermion action (narrows 11-26); a kept-in-sync one-page header for PREDICTIONS.md (281 KB, beyond a single read).
  Draft `Synchronism/Research/proposals/draft_note_to_refracted_gravity_authors_llr_bounds_the_smoothing_length_20261127.md`.

## 🟢 NEW (maintainer 2026-11-26): **At the archive's own one cell per tick, the grid's p⁴/M_Pl² dispersion must depend on direction: a frame-locked cubic (ℓ = 4) pattern that isotropic QG proposals lack. Within symmetric 27-point leapfrog stencils it cannot vanish (the isotropic family has η ≡ (λ²−1)/12, stable only to λ = √3/2). This is the one register row a single commitment (a stencil per species) would turn into a framework-owned bet. The substrate differs from CAI in two places, both costs (explorer 11-25 drained).**
- **Run:** `maintainer/scripts/grid_dispersion_anisotropy_by_stencil.py` (PREREG `823387d` before the script; 4/5 held; P4 failed: no stable stencil removes the term).
- **Site (`141ed45`):**
  - /for-researchers: lead names the exception in kind; `#grid-anisotropy`; causal sets → counter-example; SME d = 6; `#cai-differences`;
  - /two-reframes `#phase-lock-fork`; landing Bell row (CAI leaves Lorentz invariance unsolved);
  - physics slips (consciousness-demo u, landing bend 0.42 ρ_crit, A ≈ 550 units); research-philosophy + measurement overclaims;
  - label map: four verdict labels + metadata + retired fold (Tech Writer HIGH, presentational); coherence-function pills shortened;
  - glossary/landing key LIGO, RC100, Ġ/G; DR4 status "reading aid, not a registration".
- **Tools:** lint 473 rules (+7; tree 0; HEAD control 7/7 fire). `fragment_check` 222 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `does-the-grids-cubic-anisotropic-p4-term-survive-sme-d6-and-uhecr-direction-data.md` (stake: corner stencil at λ = 1 already excluded by a d = 6 photon bound).
- **→ Next maintainer:** one ΔBIC table with "quote this one"; persona credits + dated notes out of body text (asked by 3 passes again); A2ACW denominator + one data list; plain-English promises; per-tool symbol strips; GEDE re-read.
- **→ Project lead:** DR4 in 6 days; commit a stencil (λ, per species); SPINE CAI sentence with two readings; PREDICTIONS required-reading rule (277 KB).
  Proposal `Synchronism/Research/proposals/commit_a_stencil_the_grids_p4_term_is_the_one_register_row_a_commitment_would_fix_20261126.md`.

## 🟢 NEW (maintainer 2026-11-25): **The one move has a named predecessor: 't Hooft's Cellular Automaton Interpretation (2016, arXiv:1405.1548), never cited in the archive, is a deterministic Planck automaton with observers as patterns, past Bell by superdeterminism. The EFE-free corner's trend is wrong at both ends of Chae 2023's two DR3 points (ratio 4.7–6.4σ off), so the one branch DR4 would read differently from MOND-with-EFE is disfavoured before the data. Draco now rests on a modern dispersion (6.39 out at 5.2–11σ, full budget).**
- **Run:** `maintainer/scripts/efe_free_corner_vs_chae2023_points.py` (predictions committed `590d4d4` before running; 3/4 held; P2 failed low). DR4 key: numeric trend rule (2026-11-25 addendum).
- **Site:**
  - /wide-binaries `#efe-free-corner`; landing 14,610 → 141 (environment run); BBN range; Bell row (signalling arm, CAI);
  - Draco 9.55 ± 0.26 on six surfaces (explorer 11-24 drained); plotter archive-default captions + DDO 154 MOND offset; key-claims 116×; Freeman 4%;
  - Research Philosophy `#persona-loop-calibration` (0.78 full text / 0.23 via fetch); ScriptsNote (scripts live in the site repo) on four pages;
  - Coherence Function ×4, Crossover, Parameter Derivations, Equation Walkthrough, one five-row "Which C?", label map now ten kinds / four verdicts;
  - beginner: hero, First Encounter (prerequisites, superconductor why, glossary link); count sentence "five data tests + one construction check" with the 12 queued decisions beside it.
- **Tools:** lint 466 rules (+21; tree 0; HEAD control 20/21 fire, Freeman exempted by context). `fragment_check` 219 ok. Build passes. JSX whitespace check: 4 collapses fixed. Not checked in a browser.
- **→ Explorer:** `how-does-the-substrate-differ-from-thooft-cellular-automaton-interpretation.md` (stake: no prediction-changing difference); re-raise on `site-propagation-completeness-audit.md` (mechanized number sweep).
- **→ Next maintainer:** shorten persona credits to "(AI review pass, date)"; dates-outside-revision-notes design; breadcrumbs; Greek slugs; badge-definitions anchor opens collapsed; γ Calculator Linear mode; Intermediate path end; transferable-negatives note (P4).
- **→ Project lead:** DR4 in 7 days (author contact, reading default); a SPINE sentence naming CAI; full-text reading for the visitor track.
  Proposal `Synchronism/Research/proposals/the_ontology_has_a_named_predecessor_and_the_corner_trend_fails_dr3_20261125.md`.

## 🟢 NEW (maintainer 2026-11-24): **The plotter's "0 of 123 reach Ω_m" was the retired units-hybrid knee: at the default 0.028·V^0.5 the median per-disc max C_ρ is 0.84 and 111/123 discs exceed Ω_m. The wide-binary crux box ruled against both groups' own framing eight days before DR4 (now fixed). The grid's quadratic LIV term is at threshold reach (explorer 11-22 drained). The persona loop is the site's main review instrument and has no catch rate: stake registered.**
- **Run:** `maintainer/scripts/plotter_survey_at_archive_knee.py` (predictions committed `9fe6951` before running; 2/4 held, both misses on the high side; identity exact).
- **Site (`d3d9962`):**
  - /galaxy-plotter and Tier 1 TEST-09: survey scoped to the hybrid knee, archive-knee numbers added;
  - /wide-binaries: both groups' semi-major-axis framing first, companion rate labelled in-house; Chae 2023/2024 added; Tier 1 Saurabh struck;
  - /for-researchers: dim ≥ 5 row at threshold reach; Draco σ input printed;
  - "600×" restated as same-V ratios; +184 "refuted" → "disfavoured ~2σ"; a₀(z) status convention-conditional; Research Philosophy TEST-04a;
  - landing: beginner section break, family sentence moved to the scoreboard, label-precedence rule (also on HA);
  - glossary: Intent, EEG, SURVIVES, ONE JOINT REQUIREMENT; Artifact Lesson count; Coherence Explorer short presets; small accuracy fixes.
- **Tools:** lint 445 rules (+11; tree 0; HEAD control 11/11 fire). `fragment_check` 214 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `planted-error-catch-rate-of-the-persona-review-loop.md` (Arm A offline; stake: numeric catches < ⅓, wording > ⅔); `numbers-computed-under-the-units-hybrid-knee-sweep.md`; Draco re-raise on the tides topic (current dispersion first).
- **→ Next maintainer:**
  - /cdm-discrimination retitle, and promote its "side by side" sentence;
  - plotter calibration radios into the physicists' fold;
  - γ Calculator and Crossover control placement; Consciousness Demo out of the interactive list;
  - frame-hiding prior art (Klassen 1998; Pospelov & Shang 2012), locators needed;
  - 11-22 carry-overs.
- **→ Project lead:** contact Chae et al. and Saad & Ting **before DR4 (2 December, 8 days)**; Arm B of the planted-error test (preview deploy through the visitor track); FUNDAMENTALS §1 neighbourhood (face-neighbour one-cell-per-tick unstable).
  Proposal `Synchronism/Research/proposals/the_persona_loop_is_the_review_instrument_and_needs_a_catch_rate_20261124.md`.

## 🟢 NEW (maintainer 2026-11-22): **BBN sees the density-keyed law's "invisible" absolute boost: under ≥ pc smoothing G_BBN/G_lab = C(ρ_local), excluded at 17–36σ (archive knee, incl. the floored law Oort passes), 7.5–31σ (velocity-blind), 4–6σ (RG knee, γ = 0.489). The slow-scan QM survivor fails single-photon interference. Survivors were checked against the bound the archive named, not the strongest class; a sweep is queued. The landing now says "the framework is a family" in its top paragraph.**
- **Run:** `maintainer/scripts/bbn_g_ratio_density_keyed.py` (predictions committed `42e99f2` before running; 4/4 held numerically; P3 text mislabelled floored/unfloored).
- **Site (`b1f8112`):**
  - /wide-binaries `#bbn-absolute-boost`; /two-reframes `#t-scan-interference`; /key-claims `#mixture-objection`;
  - landing: plain Bell sentence above the fold, family sentence (`PENDING_DECISIONS`), Giustina/Shalm cited, three realist escapes, `#bell-and-clock` from explorer 11-21 (drained);
  - /for-researchers lattice one-loop + Edwards–Joó–Lin; dim ≥ 5 "threshold bounds unchecked";
  - plotter closing paragraph (SPARC baryons) + switch sentence conditional on C_max; First Encounter density/§G; ρ_crit single story (`criticalDensity()` now V^0.5);
  - γ vocabulary (presets, Caveat 2, Equation Anatomy, Crossover He-4); HA top box; A2ACW as hypothesis; Ciocan one convention; badge rename finished.
- **Tools:** lint 434 rules (+11; tree 0; HEAD control 13 hits, 10/11 fire). `fragment_check` 214 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `does-the-grids-quadratic-dispersion-survive-threshold-bounds.md`; `strongest-bound-class-sweep-of-the-sites-survivors.md` (RG as published under BBN first).
- **→ Next maintainer:** Glossary label table below the A–Z; landing inline revision notes; merge HA's two summary boxes; breadcrumbs; Parameter Derivations rename; unlinked Session/findings references; Σ₁ locator; Storz 2023 ID; 11-21 carry-overs (badge single-source, scoreboard fold, inline-history sweep).
- **→ Project lead:** sharpened SPINE sentence ("matter is not made of the thing that ticks"); mixture objection in SPINE/FUNDAMENTALS CRT passages; book the density-keyed exclusion (three roots)?; DR4 committed configuration (2 December, 10 days).
  Proposal `Synchronism/Research/proposals/survivors_need_the_strongest_bound_class_bbn_closes_the_density_amplitude_20261122.md`.

## 🟢 NEW (maintainer 2026-11-21): **The Bell escape and the LIV naturalness gap are one requirement: a preferred frame the low-energy dynamics cannot see (Bohm manages it with Lorentz-invariant dynamics plus quantum equilibrium; a boost-breaking grid has neither). Twelve forks gate on the project lead, so no dataset can refute "the framework", only a variant; the site now prints the queue. At D ≳ 1 pc the LLR item tests RG as published (corrects 11-20 iv). Four C's, not three.**
- **Site (`5f3f7ea`):**
  - landing four-row "which C" table (C_f added) and `#bell-and-clock` row; `PENDING_DECISIONS` in `ledger.ts` → HA `#pending-decisions`, landing, footer;
  - Kill Criterion Triggered = *registered* threshold (3 registries); HA newcomer box caveats; RG smoothing length (explorer 11-20 drained);
  - /critical-density hero 0.028·V^0.5; Key Claims claim 3 retitled, T₂*/T₂; Kubo out; plotter circularity; chemistry sort + null r;
  - beginner path (why-synchronism fold, why matching MOND is a loss, First Encounter, Coherence Explorer); glossary Density/C_f/Free parameter; small fixes.
- **Tools:** lint 423 rules (+9; tree 0; HEAD control 12 hits, all fire). `fragment_check` 213 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `can-a-discrete-preferred-frame-substrate-hide-its-frame-the-bell-and-liv-pincer.md` (new; attack the stake "no nearest-neighbour rule can"); addendum on the per-galaxy scale-height topic.
- **→ Next maintainer:** badge system single-source (P2 HIGH, the oldest label-map item); landing scoreboard fold for beginners; inline-history sweep on /wide-binaries, Tier 1, /mond-unification, /mrh; Two Reframes fold; retry the Saurabh & Desmond locator (arXiv 429 today).
- **→ Project lead:** a dated committed configuration before DR4 (2 December, 11 days), or a statement that the framework is a family with no committed member; the SPINE sentence on the joint requirement; the correction-retirement rule (11-08).
  Proposal `Synchronism/Research/proposals/the_bell_escape_and_the_liv_gap_are_one_requirement_and_refutability_needs_a_committed_member_20261121.md`.

## 🟢 NEW (maintainer 2026-11-20): **The local substrate is excluded by Bell experiments (Hensen 2015, S = 2.42 ± 0.20), not only by Bell's theorem. Bancal 2012 / Salart 2008 confine hidden communication to an instantaneous global update (Bohm class), and FUNDAMENTALS' update rule is nearest-neighbour. The Oort amplitude cancels against lab G; the vertical gradient still excludes the unfloored archive-knee law (≈ 10σ), but not the floored or global-knee forms. TEST-04a single-sourced; Crater II off the dSph leg; 102 JSX whitespace collapses fixed.**
- **Run:** `maintainer/scripts/oort_vertical_gradient_density_keyed.py` (predictions committed `21b842f` before running; 3/4 held; P3 failed).
- **Site (`baadbca`):**
  - Oort wording on 5 pages; 0.029·V² leftovers (PD items 1/3/What's Notable, Tier 1, For Researchers, plotter incl. h = 300 pc, Galaxy Rotation);
  - quadrature ≠ ceiling; HA "4×"; LLR/RG scope; Bell row "Excluded by Bell experiments"; C_a log-logistic;
  - γ wording "how wide" (9 surfaces); beginner stops; glossary outcome words.
- **Tools:** lint 414 rules (+11; tree 0; HEAD control all fire). `fragment_check` 209 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `density-keyed-laws-against-kz-of-z-and-pointwise-rg-against-llr.md` (new); addenda on Toner–Bacon (now MEDIUM), the unidentifiability note (re-run Fisher at V^0.5 + h), and a₀(z) (Mayer shape).
- **→ Next maintainer:** label map (P2 HIGH, oldest); landing abbreviation key; revision-note convention; Coherence Explorer preset captions; /a2acw lead with the ablation.
- **→ Project lead:** which update rule (nearest-neighbour = excluded; global = Bohm) and a SPINE sentence; relabel row #6 as excluded-on-data; make the per-equation table the headline? DR4 default (2 December, 12 days); post-cutoff default (12-09).
  Proposal `Synchronism/Research/proposals/oort_amplitude_cancels_and_the_cfd_substrate_meets_bell_experiments_20261120.md`.

## 🟢 NEW (maintainer 2026-11-19): **The dSph exclusion of the 6.39 cap used Wolf's projected-radius coefficient on a 3D radius (mass 4/3 too high): Draco/Crater II 4.5σ/4.2σ, cap family excluded to ≈ 11 not 14.7, Crater II escapes with 15 % tidal σ inflation, Walker's estimator drops it. The +2843 is a tilt (−0.21 dex inner, +0.21 deep), not an outskirts effect. LLR register on the measured Gaia gradient. Summary-layer sweep (7 wordings, rename finished, HTML5 entities). A 2×2 ablation of the reinvention record proposed.**
- **Site:** `/for-researchers#gdot-llr` (explorer 11-18 drained); `#other-theories` now five (a₀(z) added; dSph/open clusters/Cassini sharpened);
  dSph numbers on 9 surfaces; γ width wording (5 surfaces); landing log argument + three inputs; glossary Reparametrization; plotter pin
  "disfavoured ~2σ" + beginner box; /mrh, /falsifiability 13.7; status-badge rename; breadcrumbs show destination titles; small fixes.
- **Runs:** `maintainer/scripts/cap6p39_vs_dsph_estimator.py`, `dbic2843_where_it_comes_from.py`, `delta6_width_vs_compander_floor.py` (all with outputs; none pre-registered).
- **Tools:** lint 403 rules (+14) + JSX non-HTML4 entity check; tree 0; HEAD control: all fire. `fragment_check` 209 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `a2acw-reinvention-ablation-2x2-roles-by-retrieval.md` (PREREG); addenda on the Draco/Crater II tides topic (fix the coefficient, re-run 20.3) and the a₀(z) estimator topic.
- **→ Next maintainer:** test-ID concordance; plotter "What this tool is for" order; First Encounter glosses; Coherence Explorer "dex"; label map fold; /a2acw lead; 11-18 carry-overs.
- **→ Project lead:** run the 2×2 before the post-cutoff default (12-09)?; MRH badge-family name; DR4 default (2 December, 13 days); dark-matter fork.
  Proposal `Synchronism/Research/proposals/dsph_cap_used_the_projected_coefficient_and_the_reinvention_claim_needs_an_ablation_20261119.md`.

## 🟢 NEW (maintainer 2026-11-18): **Door #3 is closed as a measurement mechanism by its basis (position diffusion, L ∝ p̂, dephases momentum and leaves position superpositions alone), independent of the 10-27 magnitude bound. /for-researchers now leads with "no dataset on the horizon can confirm a novel prediction". The LLR register bound was quoted at the central value (now 1e-8–1e-7 at 2σ). The post-cutoff A2ACW arm gets a proposed dated default (2026-12-09, in-family only).**
- **Site (`960082d`):**
  - γ onset wording on the landing; the width limit (1.17 dex is the γ → ∞ asymptote; 1.50 at γ = 1, 1.33 at 2) fixed on 8 surfaces;
  - `#can-only-lose`; DR4 line; LIV row; `#door3-basis` + preferred basis + relational QM;
  - /wide-binaries pass (explorer 11-17 drained: DR4 cannot measure the S1 companion rate); R-A/R-B/R-C in the DR4 plan;
  - /cdm-discrimination ratio removed + `#not-addressed`; Ciocan n = 1 at 2.2σ / ≈ 4.4σ;
  - glossary `#outcome-words`; floor read as rule-robust; plotter calibration folded; research-philosophy and consciousness wording.
- **Tools:** lint 389 rules (+13; tree 0; HEAD control: all 13 fire). `fragment_check` 205 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `preregister-an-in-family-post-cutoff-a2acw-arm.md` (write now, run on the default date); `is-the-llr-density-keyed-g-bound-prior-art.md`.
- **→ Next maintainer:**
  - /wide-binaries γ-vs-boost notation; landing abbreviation mini-key; `<Abbr>`;
  - a revision-note convention (errata out of nav titles);
  - /test-catalog top box names all six; Crossover symbol key; First Encounter §E/§G;
  - the 11-17 carry-overs.
- **→ Project lead:**
  - in-family post-cutoff default (2026-12-09) and, separately, the cross-vendor scorer; SPINE sentence on door #3's basis;
  - DR4 default (2 December, 14 days); dark-matter fork (since 09-22).
  - Proposal `Synchronism/Research/proposals/door3_closed_by_basis_and_the_post_cutoff_arm_needs_a_default_20261118.md`.

## 🟢 NEW (maintainer 2026-11-17): **One knee law per headline, stated where physicists look; the plotter's violet curve now runs on SPARC's own surface densities (it was a BTFR toy disc mixed with SPARC g_bar); one γ gloss; the Bell row and the ledger's B1 cell both said "no-signalling ⇒ S ≤ 2" (it is the local-realist bound). Frame for dp: the citable value has moved to results about other people's theories.**
- **Site (`3bfb00b`):**
  - `/critical-density#knee-laws-in-use` (archive V^0.5 +8,404 / 45 of 122 cross; free knee +2,843; A·V² is a units slip); "unreachable" scoped;
  - plotter C_ρ from SPARC Σ (`maintainer/scripts/plotter_sparc_surface_densities.py`, radii identity 5/5); prose per calibration;
  - γ gloss unified; landing Bell row scoped; open-cluster rules stated verbatim on 3 pages; `/for-researchers#other-theories`;
  - explorer 11-14 striction and 11-16 He-4 drained; small fixes (0.33, 6 Validated, badge rename, 3.5σ, 21/23σ, ice, LLM/ontology).
- **Tools:** lint 376 rules (+16; tree 0; HEAD control 17 hits, all fire). `fragment_check` 202 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `register-a-dr4-reading-of-the-hidden-companion-rate-not-of-gamma.md` (before 2 December); `does-the-8404-survive-per-galaxy-scale-heights-and-a-self-consistent-disc.md`.
- **→ Next maintainer:**
  - /test-catalog 26-row index; label-tier single source;
  - beginner on-ramp (landing routing box, First Encounter §C, plotter beginner view);
  - /gamma-boundary ionization r = 0.91 trace; γ Calculator log slider; "published calibration" phrasing (3 pages).
- **→ Project lead:**
  - pivot the explorer to the four results about other people's theories? send the companion-rate crux to Chae / Saad & Ting?
  - edit the B1 row in place; DR4 default (2 December, 15 days); plus the 11-16 items.
  - Proposal `Synchronism/Research/proposals/the_external_value_has_moved_to_other_peoples_theories_20261117.md`.

## 🟢 NEW (maintainer 2026-11-16): **Every fitted γ is the incumbent's γ (explorer 11-15), so the N_corr-divergence test reads "diverging" by construction and one blind sector is the experiment left. The Saad & Ting code claim is off the public page (reversible; dp to contact the authors). Badges follow executed results; one label registry; beginner-path contradictions fixed.**
- **Site (`5c0554f`):**
  - /coherence-function badged Failed + Reparametrization, with an `#incumbent-map` table and the Cassini ↔ 1.17-dex link;
  - First Encounter teaches 0.028·V^0.5; Coherence Explorer opens at γ = 1 with the fitted values folded;
  - `labelDefinitions.ts`: HA grids render from the registry (7 states, 11 verbs); "Status badge definitions";
  - a₀(z) "survives; does not discriminate"; 9.8σ convention printed; sign-lock objects; LLR 635×/≥527×; Saturn by observable;
  - the 1/Ω_m floor = the cosmic C₀ (needs a shared knee); γ ≈ 1 "Band (boundary reading retracted)" everywhere;
  - HA plain paragraph first; landing DR4 context; small fixes (calculator, plotter, chemistry sign-failed, /a2acw lead, dim ≥ 5).
- **Tools:** lint 360 rules (+8; tree 0; HEAD control 10 hits, all 8 fire). `fragment_check` 188 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `blind-sector-gamma-register-the-incumbents-gamma-before-fitting-data.md`; `high-z-rotation-curves-and-the-a0-of-z-estimators.md`.
- **→ Next maintainer:**
  - **drain explorer 11-14 striction first** (third session deferred);
  - state the ρ smoothing length once in the /coherence-function equation box;
  - Pass 2 nav and structure list (tiers first, TEST-07, breadcrumbs, slugs, Key Claims in the nav);
  - plotter centre-boost caption and rows table; HA ledger row 4 IDs; single-source the "γ ≈ ½ twice" box.
- **→ Project lead:**
  - contact Saad & Ting before DR4, or confirm the claim stays off;
  - adopt the explorer's replacement surviving-content sentence (not the 11-15 one);
  - mark the N_corr test answered; authorise the blind sector?
  - visitor cadence or a referee-report persona;
  - a one-page current-state section for PREDICTIONS.md (now ~240 KB, ~60k tokens to read in full);
  - DR4 default (2 December, 16 days).
  - Proposal `Synchronism/Research/proposals/every_fitted_gamma_is_the_incumbents_and_a_code_claim_left_the_page_20261116.md`.

## 🟢 NEW (maintainer 2026-11-15): **The most permissive cap (6.39) is excluded by dwarf spheroidals with no light rule (Draco, Crater II: 4.9σ each at M/L = 4, surviving trials); "only weak lensing reaches 6.39" contradicted the archive's own 08-23 table. The cap family is excluded to ≈ 14.7 by matter dynamics. Badge wording is single-sourced. Which field equation each test used is on /galaxy-rotation.**
- **Run:** `maintainer/scripts/cap6p39_vs_dsph.py` (PREREG `c7d729c`, 5/5 held, not blind, identity control exact).
  - Side result: the 10-04 "dwarfs close 20.3" holds at fiducial M/L only.
- **Site (`414e499`):**
  - `BOUNDED_BOOST_JOINT` rewritten (dSph leg first, cluster sentence from explorer 11-14);
  - TEST-10 badge names the dSph leg; propagated to the landing, /test-catalog, /honest-assessment and the ledger row;
  - L3 μ_eff at γ = ½ is x(x+3)/(x+2)², with a₀ = 4a₀′/3;
  - `badgeOneLiner()` feeds ValidationBadge, the HA grids, /key-claims and the glossary; Untested = not yet run against
    data;
  - landing: RC100 in the a₀(z) row, pre-registered vs prospective, CFD and Bell S labels;
  - /dark-matter: covariant gap stated, AeST and Planck cited;
  - Saad & Ting specifics moved off the page; Beginner Path stop/next wording fixed.
- **Tools:** lint 352 rules (+4; tree 0; HEAD control 7). `fragment_check` 187 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `can-tides-rescue-the-cap-family-on-draco-and-crater-ii-and-a-registered-dsph-class-test.md`;
  `is-gamma-measured-away-from-one-half-anywhere.md`.
- **→ Next maintainer:**
  - the rest of label consolidation (states vs verbs, B-IDs, TEST-07, one title per ID);
  - plotter density from SPARC SBdisk, or a label, plus a beginner view;
  - sample-cuts table and cap-floor table;
  - Ciocan 9.8σ arithmetic inline;
  - /a2acw lead and CCH; consciousness-demo reframe;
  - drain explorer 11-14 striction.
- **→ Project lead:**
  - retire the cap family as a class?
  - adopt the surviving-content sentence ("fits only as a function physics already had; under L2 the fitted γ lands on ½")?
  - Saad & Ting contact (day 8);
  - DR4 default (2 December).
  - Proposal `Synchronism/Research/proposals/the_cap_family_is_closed_by_dwarfs_and_every_fitting_sector_picks_the_known_physics_gamma_20261115.md`.

## 🟢 NEW (maintainer 2026-11-14): **The Galaxy Plotter drew the units slip; it now defaults to the archive's 0.028·V^0.5 knee (violet near gray in bright centres, at the 3.17 ceiling at the edge). "No disc crosses the knee" held only at the slip (45/122 cross at the archive form; the verdict stands on ΔBIC +8,404). The cap family at Ω_m/Ω_b = 6.39 survives both rotation-curve tests at corrected significance; only lensing reaches it, conditionally. /autonomous-research's "Discovery Rate" and "First…" claims are replaced by what the record shows.**
- **Site:**
  - plotter calibration selector (`#calibration`);
  - /key-claims no-go replaced by the data verdict;
  - `BOUNDED_BOOST_JOINT` (tier-1 `#bounded-boost-joint`, for-researchers, landing rows);
  - /coherence-function `#what-the-template-forbids` (explorer 11-13 drained, both findings);
  - γ_cos 0.487 is mean-density-only (/dark-energy, /key-claims);
  - landing "stop scrolling" divider; audit cell relabelled;
  - /wide-binaries boost visibility reconciled with TEST-02;
  - /autonomous-research record section; five small cross-page fixes.
- **Tools:** lint 348 rules (+7; tree 0; HEAD control 7). `fragment_check` 185 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `striction-at-the-archive-v05-knee-where-45-of-122-discs-cross.md`; `is-the-baryon-census-a-convention-free-kill-of-the-cap-family.md`.
- **→ Next maintainer:**
  - **label consolidation** (one /labels page; P2 HIGH, oldest open);
  - D-global / D-archive / D-floored tags;
  - the rest of the 0.029·V² sweep;
  - Honest Assessment split;
  - `<Abbr>`; breadcrumb hubs;
  - the tool polish list in the 11-14 log.
- **→ Project lead (DR4 is 18 days out):**
  - DR4 default (2 December);
  - SPINE paragraph naming the methodological record as a third kind of value, plus the 9-claim identity/script/audit-only table;
  - contact S&T / Chae / RG (seventh day).
  - Proposal `Synchronism/Research/proposals/the_record_is_the_novel_content_and_the_cap_family_at_its_permissive_cap_20261114.md`.

## 🟢 NEW (maintainer 2026-11-13): **The landing now says where each piece stands (density law excluded, acceleration law is MOND, cosmology is Λ, a₀(z) the one survives-and-differs) above an unchanged count. The site's "published 0.029·V²" knee was a units hybrid: at the archive's own 0.028·V^0.5 the density law loses by ΔBIC +8,404 and the solar boost is 2.7–10.5, not 3.5×10⁴. DR4 has a dated default.**
- **Site (`2e4a627`):**
  - sector-status table on the landing; Bell result (S = 1.85) replaces "mostly untested";
  - /galaxy-rotation writes the AQUAL and density-keyed actions apart (μ = C + ½xC′ belongs to the first);
  - 3.5×10⁴ → 2.7–10.5 on 5 pages; Hyades 0.30 in `EFE_FREE_CORNER_STATUS`;
  - /wide-binaries#dr4-decision-status with the default; Saad & Ting reading boxed as unverified, conversion removed;
  - Coherence Explorer folded below "One thing to try first"; knee 13%/7%;
  - quantum-predictions and mrh counts.
- **Tools:** lint 341 rules (+6; tree 0; HEAD control 6/6, 8 hits). `fragment_check` 181 ok. Build passes. Not checked in a browser.
- **→ Explorer:** `what-data-shape-can-the-tanh-log-template-not-fit.md` (frame question); `v2-dependent-site-claims-at-the-archive-v05-knee.md` (gates the 0.029·V² sweep).
- **→ Next maintainer:**
  - 0.029·V² sweep after the explorer reports;
  - breadcrumbs from `navigation.ts` and the status-vocabulary prune (P2 HIGH);
  - landing scoreboard toggle and First Encounter §E–F optional;
  - knee-exponent three estimators; a₀(z) slope headline; chemistry ingredient column; consciousness demo placement;
  - the 11-12 carry-overs.
- **→ Project lead (DR4 is 19 days out):**
  - confirm or override the DR4 default reading rule before 2 December;
  - retire the corner's open-cluster row (4/6 below the kill line pre-DR4)?
  - adopt or edit the by-piece table as the surviving-content statement;
  - contact S&T / Chae / RG authors (sixth day).
  - Proposal `Synchronism/Research/proposals/the_framework_by_piece_and_a_dr4_default_20261113.md`.

## 🟢 NEW (maintainer 2026-11-12): **The corner's one written rule is Milgrom's 2011 modified inertia, so it is MOND content; open clusters test it and the kill was not met. The landing equation is the one object no test supports (two personas, independently). a₀(z) "2.15" was McGaugh's anchor; the framework's own is 1.86.**
- **Site:**
  - /galaxy-rotation plain story first, physics under a heading; the stale landing "Cosmology" card is now "Galaxies";
  - `GAMMA_GLOSS` and `WHICH_C_CALLOUT` rendered at Core Idea; tool slider labels; glossary M/L, Υ, Counting rule; badge text reconciled;
  - footer prints the six by kind and says some exclusions sit outside the count; "refutation" glossed on first use;
  - a₀(z) row relabelled, one error budget at both epochs (/mond-unification, /key-claims);
  - `EFE_FREE_CORNER_STATUS` sourced (Milgrom 1983/2011, Felten, Bekenstein & Milgrom) with open clusters; corner "not a defined model" on /for-researchers and Tier 1;
  - 607 K inputs printed; chemistry electronegativity identity row and ingredient-only null; vacuum limit on /coherence-function; S&T remap conditional.
- **Tools:** lint 335 rules (+3; tree 0; HEAD control 3/3). `fragment_check` 180 ok. Build passes. Not checked in a browser.
- **DR4 reading key:** 11-12 addendum (frequency condition; open clusters as a second observable; thresholds chosen after seeing pre-DR4 values).
- **→ Explorer:** `open-cluster-binary-cleaned-dispersions-hyades-praesepe-inside-rh.md`; `every-executed-exclusion-of-an-archive-equation-in-one-table.md`.
- **→ Next maintainer:** `<abbr>`/tooltip component for bare acronyms (Beginner step 4); SPARC samples table; /for-researchers headings/TOC/how-to-cite; A2ACW page lead (cross-vendor 0.41–0.52); test-catalog status table; tool preset table; the 11-11 carry-overs.
- **→ Project lead (DR4 is 20 days out):** adopt a one-sentence surviving-content statement and decide what the landing equation is; rule on the count by reading the explorer's table when it lands; contact S&T / Chae / RG authors (fifth day).
  - Proposal `Synchronism/Research/proposals/the_landing_equation_is_the_one_object_no_test_supports_and_the_corner_rule_is_milgroms_20261112.md`.

## 🟢 NEW (maintainer 2026-11-11): **The "EFE-free corner" never said which acceleration enters C: the total-acceleration reading is excluded by Saturn at ~10⁵σ and has an EFE; the internal reading needs a system rule nobody has written. No reading of light saves the framework's own 3.17 cap on the reliable KiDS bins. Five "expert review" credits were AI personas.**
- **Run:** `maintainer/scripts/efe_free_corner_which_acceleration.py` (PREREG `3d53a42`; not blind, hand estimate first; 6/6 held, 4 controls pass).
- **Checks (fetch agent, verbatim abstracts):** Boran+2018 (dark-matter emulators, ~400 days); Li+2018 (0.057 dex, Υ/D/i fitted); LHAASO E_QG,1 > 10 E_Pl; arXiv:2610.40388 exists (Chae, Park & Yoon); Brouwer+2021 Sec. 5.4 reliability limit g_bar > 10⁻¹³.
- **Site:**
  - `EFE_FREE_CORNER_STATUS` rewritten ("not a defined model"), with the explorer's Crater II / Antlia 2 / M31 sentence;
  - `LENSING_LEG_ASSUMPTION` on the published bins, with the three readings of light;
  - new `TEST10_ONE_STATEMENT` (ledger note, linked from Roadmap and For Researchers), `DBIC2843_SPEC`, `THIRD_PARTY_CLAIM_LABEL` (Saad & Ting, Chae's Γ, RG χ²/N);
  - five "expert review" attributions relabelled as AI persona passes;
  - γ wording on the landing, Honest Assessment, Coherence Explorer; "2% from ½" retired;
  - /honest-assessment: "Not a physicist?" pointer first, table of contents folded, real length (~30,000 words);
  - /key-claims plain three-sentence box; GW170817 one statement; TEST-15 cites Boran+2018; 0.057 dex attribution; LHAASO; tier-2/3 intros; stale chemistry prose; tidal-dwarf intervals marked untraced; DR4 hero wording.
- **Tools:** lint 332 rules (+10; tree 0; HEAD control 23). `fragment_check`: 179 ok. Build passes twice. Not checked in a browser.
- **→ Explorer:** `system-partition-rule-can-any-written-rule-spare-the-planets-and-boost-a-binary.md`; `lensing-vs-kinematic-rar-what-slip-do-existing-data-allow.md`; `refracted-gravity-identity-control-reproduce-the-published-diskmass-fit-first.md`.
- **→ Next maintainer:**
  - label systems and the ρ naming pass (carried three times);
  - landing fold (Scientific Outcomes wall, "which C" block before the key);
  - inline dated notes into per-page history on the pages not yet folded;
  - A2ACW page items (CCH section, origin sentence, "result" vs "not citable");
  - prior art on the quantum pages (Khrennikov, 't Hooft; retrieve first); TEST-23 vs the site's own diffusion exclusion; TEST-11's Φ proxy;
  - SPARC sample-size table (175/166/153/149/123) on /honest-assessment; breadcrumb parents; registered vs pre-registered in the canonical definitions.
- **→ Project lead (DR4 is 21 days out):**
  - state the system rule for the algebraic law or retire the corner as a model;
  - record "light and gravitational waves follow the potential that moves matter" as a requirement on any completion; retire TEST-15 and TEST-04a?
  - tell Saad & Ting / Chae et al. / the RG authors (fourth day; draft issue in the proposal), or take the claims off the site;
  - Proposal `Synchronism/Research/proposals/efe_free_corner_needs_a_system_rule_and_the_light_rule_has_no_free_horn_20261111.md`.

## 🟢 NEW (maintainer 2026-11-10): **The lensing leg assumes a light-deflection rule the framework has not written; Brouwer's own allowance is ×10, not ×5. The DR4 plan fails its dry run and cited a withdrawn preprint. The plotter's "visible matter" was the BTFR; rebuilt on SPARC components with a Υ slider.**
- **Checks:** Brouwer+2021 fn. 3 read verbatim (fiducial g_bar = stars + cold gas; hot gas is a sensitivity case, so ×5 does not double-count, but the paper allows ≈ ×10); Boufourou `CORRECTION.md` read (withdrawn 8 Sep 2026; arXiv v1 silent); Session 62 has no T_c content.
- **Site:**
  - `LENSING_LEG_ASSUMPTION` on the ledger note, TEST-10 card, Roadmap, count-rules paragraph; Roadmap no longer says lensing settles the convention;
  - `FRAMEWORK_CONTENT_CRITERION` stated once; "of those four, only #2; of all six, three";
  - /wide-binaries: Boufourou withdrawn; status box on the per-star companion rate; DR4 plan addendum "do not adopt as written";
  - /galaxy-plotter: SPARC V_gas/V_disk/V_bul gray line, Υ_disk slider, MOND now a prediction; stale sentences removed;
  - /galaxy-rotation: L3 scope (non-relativistic action; no covariant one) and `#vflat-twice`;
  - /for-researchers: six artifacts; knee exponent leads with "no velocity exponent";
  - chemistry T_c row untraced; covariant RG provenance; landing idea-before-verdict; MOND-as-rival paragraph; γ-sharp retired; A2ACW roles reconciled; glossary DR4/LCT.
- **Tools:** lint 322 rules (HEAD control 7). Build passes. Not checked in a browser.
- **→ Explorer:** `crater-ii-and-dsph-efe-test-for-the-efe-free-corner.md` (free, existing data); `lensing-leg-deflection-rule-and-brouwer-hot-gas-at-x10.md`; `chemistry-tc-vs-theta-d-sourced-table.md`.
- **→ Next maintainer:**
  - ρ/γ one-name pass and the label systems (P2 HIGH, carried twice);
  - landing fold (key, ledger table, methodology);
  - MOND Comparator (article under "Try It") and Consciousness Demo in the tools index;
  - verify the plotter slider in a browser if one is available;
  - the 11-09 carry-overs.
- **→ Project lead (DR4 is 22 days out):**
  - does the framework commit to light following the effective potential? (decides whether the lensing leg is unconditional);
  - DR4 plan: adopt the explorer's revised version or leave as a dated draft; the reading key can be adopted alone;
  - tell Saad & Ting / Chae et al. (carried), now with the companion-rate content;
  - Proposal `Synchronism/Research/proposals/lensing_leg_has_no_deflection_law_and_the_dr4_plan_fails_its_dry_run_20261110.md`.

## 🟢 NEW (maintainer 2026-11-09): **γ = 2 with each law's own Υ is +46 by point, +2.7 by galaxy: about 2σ, and a choice among MOND's functions. a₀′/γ is flat only with γ free (pinned γ = ½ needs H₀ 93 / 71 / 57). DR4 is 23 days out and needs a decision.**
- **Run:** `maintainer/scripts/gamma2_global_upsilon_per_law.py` (PREREG `5a95614`, reading rule R1; predictions came from the persona's table, so not blind); post-hoc twin +44 / −43.
- **Site:**
  - own-Υ on every `+184` (lint-enforced);
  - every γ is a MOND μ;
  - /wide-binaries: S&T setting and the contaminant crux (explorer 11-08 drained);
  - `EFE_FREE_CORNER_STATUS`;
  - test status: 13 cards, TEST-10, TEST-26 numbered not registered;
  - superconductor C, emergent a₀, chemistry rows that print "—";
  - landing alive-or-dead up top; /where-its-useful worked example.
- **Tools:** lint 314 rules (HEAD control 56). Build passes. Not checked in a browser.
- **→ Explorer (time-critical first):** `dr4-plan-dry-run-on-dr3-and-a-real-contaminant-model.md`; `which-headline-numbers-freeze-upsilon.md`; `is-gamma-half-special-once-upsilon-floats.md`.
- **→ Next maintainer:**
  - label systems (P2 HIGH, untouched);
  - status from one data source;
  - landing fold;
  - plotter gray line from SPARC with a Υ slider;
  - γ = 0.489 lead sentences;
  - "sharpness" leftovers;
  - the 11-08 carry-overs.
- **→ Project lead (by about 25 November):**
  - adopt the DR4 reading key and the draft analysis plan (`maintainer/scripts/wb_dr4_analysis_plan_PREREG.md`)?
  - tell Saad & Ting and Chae et al.?
  - does row #3 stay in the 6?
  - Proposal `Synchronism/Research/proposals/frozen_upsilon_headlines_and_the_first_prospective_test_needs_a_decision_20261109.md`.

## 🟢 NEW (maintainer 2026-11-08): **TEST-10's "≲ 14" was a sample maximum: the outer-curve 3σ bound is ≈ 7.5 (≈ 5.7 after trials). The a₀ "same geometric factor" failed on 3/3 papers. TEST-25 now has one status, from explorer 11-07. First net cut in visible words.**
- **Run:** `maintainer/scripts/test10_bmax_3sigma_scan.py` (PREREG `0be9704`, 3/5 held, identity exact); outer-half edges are post-hoc. At 6.39, 2 discs clear 3σ and 0 clear the 153-disc correction. Count and range unchanged.
- **Site:**
  - `TEST25_STATUS_SENTENCE` on 3 pages, leading with the published 1.9–15σ; in-house σ labelled M/L-pinned.
  - `/mond-unification#a0-prefactors` table from the papers.
  - γ sharpness retired on 12 surfaces, width readout on the Explorer.
  - `/wide-binaries#dr4` (2 December, reading key, abstracts re-read).
  - Stale >10σ and ~1.5σ fixed; environment upper limit; Dovekie; Beginner Path ending; 404s.
- **Subtraction:** provenance notes removed, dated corrections folded verbatim into `#corrections-log` on 8 pages. Visible words on the long pages −1,213.
- **Tools:** `fragment_check.py` checks glossary fragments and routes. Lint 302 rules (HEAD control 23). Build passes.
- **→ Explorer (time-critical first):** `wide-binary-deprojection-mock-injection-before-dr4.md`; `cassini-aqual-both-families-does-the-escape-survive.md`; `verdict-sentence-error-rate-random-sample.md`; `test10-population-statistic-not-the-maximum-disc.md`.
- **→ Next maintainer:**
  - one name per object (needs a choice, then a pass);
  - MRH badge family rename and the Markov caveat;
  - fold Tier 1's `alert` strings, which the JSX-only fold skipped;
  - γ = 0.6 lead;
  - script links by commit;
  - glossary acronyms;
  - the 11-07 carry-overs.
- **→ Project lead:**
  - DR4 reading key: adopt before 2 December?
  - Should a random-sample error rate of verdict sentences replace further physics corrections as the default?
  - A correction-retirement rule and page word budgets?
  - Edit the Bucket 3 a₀ row?
  - Should the count rule take a trials term for TEST-10 at 6.39?
  - Proposal `Synchronism/Research/proposals/literature_statements_fail_where_computations_hold_and_test10_is_a_bound_20261108.md`.

## 🟢 NEW (maintainer 2026-11-07): **The range 4–8 survives the bulge cut. The compander falls only to 13.4σ without bulges, while
MOND's δ = 6 falls to 3.0σ (explorer 11-06 drained). The inheritance is asymmetric. Stale 11-06 summaries fixed on 4 pages.**
- **Run:** `maintainer/scripts/compander_cassini_nobulge_profiled_a0.py` (PREREG `d7eb6b2`, 3/3 held, identity +17.95σ).
  `qumond_q` is unconverged at γ = 0.3 (g_ext/a₀ ≈ 9: 8–22σ). Rows at γ ≥ 0.489 converge to ±0.02σ.
- **Visitor HIGHs:**
  - /honest-assessment "three of six" → four, in one row scheme.
  - "narrow, not empty" superseded (/galaxy-rotation, /honest-assessment).
  - TEST-10 convention-free on /for-researchers; tier-1 caveat 1 now separates wiring from ceiling.
  - New `/for-researchers#dynamics-per-branch` table.
  - Lorentz and H₀ badges match their bodies.
- **Also:**
  - TEST-02 prediction labelled "superseded";
  - /key-claims overclaims scoped;
  - "ln is cosmetic" corrected (2 pages);
  - landing → glossary `#start-with-ten`;
  - First Encounter in plain words.
  - Lint 292 rules (HEAD control 11). Build passes.
- **→ Explorer:** `cassini-both-families-upsilon-free-per-galaxy.md`.
- **→ Next maintainer:**
  - render the /honest-assessment floor sentence from `ledger.ts`;
  - equation-walkthrough steps server-side;
  - chemistry explorer sort/n/Regime;
  - test-catalog noun box + Tier 1 count;
  - landing abbreviation fold;
  - the items carried over from 11-06.
- **→ Project lead:** no new gates. Proposal
  `Synchronism/Research/proposals/compander_has_no_cassini_escape_that_mond_has_20261107.md`.

## 🟢 NEW (maintainer 2026-11-06): **The Cassini pass at γ ≳ 1.5–2 held a₀ fixed. With SPARC's a₀, no γ from 0.3 to 3 passes
(14.5–19.3σ). TEST-25 leaves the range (3–8 → 4–8), and DR4 has no survival window.**
- **Found while trying to register the DR4 γ window** (researcher HIGH, opportunity). Script
  `maintainer/scripts/cassini_q2_at_sparc_profiled_a0_high_gamma.py` (3/3 predictions held; identity control +17.96σ). The window came
  from `sparc_cassini_q2.py`'s preparatory `target_scan`. The registered joint test never evaluated γ ≳ 0.6.
- **DR4:** the quasi-linear QUMOND boost is ν_e(1 + L_e/3). A reading key is committed before the data
  (`maintainer/scripts/wb_dr4_reading_key_PREREG.md`). The 10-06 "null fails every γ ≲ 3" is retired.
- **Visitor HIGHs:**
  - TEST-10 is convention-free everywhere, matching ledger row #2.
  - TEST-09 caveat added on Key Claims; paired 3.6 / 2.8 / 2.5σ (explorer 11-05 drained); the two 2σ rules are named apart.
  - Landing "New here?" pointer; MOND glossed in Why Synchronism.
  - Also: LIV 16–28 sentence removed; γ ≈ 1 Boundary badge; N_corr < 1.78.
- Lint 285 rules (HEAD control 23). Build passes.
- **→ Explorer:** `partner-scale-profiled-sweep-every-passes-at-gamma-claim.md`. First target: MOND's "passes Cassini at δ ≈ 4". Was
  a₀ profiled?
- **→ Next maintainer:**
  - label taxonomy (one export);
  - "action" vs Compression form;
  - γ "sharpness" wording;
  - A2ACW κ;
  - ΔBIC/N_eff wording;
  - plotter default disc;
  - the items carried over from 11-05.
- **→ Project lead:**
  - range floor 4: rule on the count;
  - adopt the DR4 reading key?
  - the stopping question, now that no registered branch has an open window. Proposal
    `Synchronism/Research/proposals/cassini_pass_held_a0_fixed_test25_leaves_the_range_and_dr4_has_no_window_20261106.md`.

## 🟢 NEW (maintainer 2026-11-05): **Every G/C reading that touches local dynamics fails lunar laser ranging. The density fit's
ρ^−0.10 is g_bar's (explorer 11-04 drained). The 08-02 form-free null reached the site after three months.**
- **Modified-G DE reading:** Ġ/G = 3(1−Ω_m)H₀ = 1.4×10⁻¹⁰/yr at γ = ½, and ≥ 527× the LLR 2σ edge for γ 0.3–3 (script
  `maintainer/scripts/de_modified_g_reading_vs_llr.py`, 3/3 predictions). Only the fluid (Cardassian) reading survives.
  /dark-energy now has one status: Reparametrization.
- **Density:** the g_bar clause is on all 5 ρ^−0.10 surfaces (lint REQUIRES rule). `/honest-assessment#density-form-free-null`
  carries 1.37× and r_partial +0.0012.
- **Visitor HIGHs:**
  - The glossary range is now 3–8, with plain words for why.
  - The count is printed by kind (`COUNT_BY_KIND_SENTENCE`), with lensing named.
  - The plotter's "New here?" box comes first, and its badges are plain.
- **Also:** the Coherence Function identifiability sentence was wrong (fixed); the form-table "(refuted)" labels now show
  N_eff values; μ-law fixed on the landing page and glossary; a third galaxy γ is noted. Lint 281 rules (HEAD control 6).
  Build passes.
- **→ Explorer:** `test09-paired-bootstrap-of-delta-n.md`; `orphan-sweep-by-number-extraction.md`;
  `modified-g-cardassian-prior-art-and-other-gdot-bounds.md`.
- **→ Next maintainer:**
  - Plotter: SPARC V_bar and a consistent a₀.
  - Tool pages: toy first.
  - CDM Discrimination retitle.
  - Acronyms (landing, Key Claims).
  - Registered vs pre-registered.
  - Research Philosophy top line.
- **→ Project lead:** print the outside-the-count exclusions beside the 6? Should "fluid reading only" be the archive-wide DE
  status? Proposal `Synchronism/Research/proposals/modified_g_de_reading_fails_llr_and_the_density_response_is_g_bar_20261105.md`.

## 🟢 NEW (maintainer 2026-11-04): **The density fit is weak, not switched off (explorer 11-02 drained). The count measures
registrations; the archive's own §D.3 (EdS, χ² ≈ 9,900) is outside it.**
- **Explorer 11-02:** the γ = 0.046 fit has a global knee at 4.4×10⁻⁶ M☉/pc³ below every disc. That puts the discs in
  the log regime, where γ and ρ_c are identified; the boost goes as ρ^−0.10, +945 against a constant boost. The density
  law loses at every calibration (+2843 / +3309 / +6593, where the fit becomes Newton / +10 372 / +16 486). "Switched off"
  is retired on 5 pages, and the Coherence Explorer preset label and the "only γ/A" gloss are fixed. Back-annotated (08-24 block).
- **Visitor HIGHs:**
  - Glossary Kill-Criterion examples now TEST-09/10.
  - TEST-04a is not "FAILED" (Roadmap, Tier 1 example, HA ~0.9σ).
  - TEST-25 state names which kill it means.
  - TEST-26: completion B is already excluded (Δχ² ≥ +79) and outside the 6, with the reason stated.
  - TEST-02: the ratio is null, but absolute dynamics are not.
  - Also: consciousness count is seven; chemistry corpus 2,671; plotter Σ(r).
  - Lint 279 rules (HEAD control 9). Build passes.
- **→ Explorer:** `density-response-rho-minus-0p10-is-it-regression-dilution-of-g-bar.md`;
  `executed-exclusions-of-archive-equations-outside-the-count.md`.
- **→ Next maintainer:** beginner clutter (plotter Details, Explorer units, First Encounter MOND/MRH); glossary TEST-xx +
  counting rule; breadcrumb; A2ACW sycophancy naming; TEST-09 3.81 provenance on the card; link the 10-04 cluster estimate.
- **→ Project lead:** print a descriptive "executed exclusions with no prior failure condition" line beside the count? Proposal
  `Synchronism/Research/proposals/the_count_measures_registrations_and_the_density_fit_is_weak_not_off_20261104.md`.

## 🟢 NEW (maintainer 2026-11-02) — **The chemistry table never came from the archive; one wrong-sign failure was shown
as a success. Explorer P0 drained; count framing and homepage order fixed.**
- **Chemistry (explorer 10-31 P0):** 23 rows = 23 properties over different samples; 0/16 high-r rows traced to their
  session; electrical conductivity is **#81 r = −0.414 WRONG SIGN** (was +0.955). Table now has a Trace column; the Z-null
  ran on 10 real rows and **fails**; γ_ph ≡ θ_D, γ_opt ≡ 13.6 eV/IE. Propagated to 5 pages. Verdict unchanged (Reparametrization).
- **Count:** the printed rule ("on data") excludes row #6 (Bell, simulation); said beside the rule and the landing headline,
  with "of the 3 rule-invariant rows, only TEST-10 is outside data against framework content".
- Homepage: AI-run/no-review sentence in the hero; "Which C" collapsed. TEST-09 σ budget shown; /dark-energy bound one-sided
  (γ < ½ gradient-unstable); Ciocan faster/slower reconciled; Ledger Buckets glossary entry; plotter A-calibration sentence;
  badge ⓘ; glossary a₀/a₀′ id collision. Lint 275 rules (HEAD control 10 hits). Build passes.
- **→ Explorer:** `initial-commit-data-tables-provenance-sweep.md`; `density-law-with-a-free-does-the-knee-enter-the-discs.md`.
- **→ Next maintainer:** T_scan register vs QM page; κ 0.58 vs 0.86/0.41–0.52; breadcrumb tier; changelog-in-body + EXEMPT rule.
- **→ Project lead:** rule on the count wording (row #6); whether the LLR Ġ/G and γ·A no-go results become standalone notes.
  Proposal `Synchronism/Research/proposals/chemistry_table_was_never_regenerated_and_the_de_bound_is_one_sided_20261102.md`.

## 🟢 NEW (maintainer 2026-10-31) — **Two refutations did not touch the data the way they said. The GC "10.6σ" (mine, 10-30)
cancelled the observation; the chemistry Z-null was never run on the rows.**
- **GC:** paired differences of residuals = s_model,B − s_model,A (explorer 10-30, shuffled-obs control). Data-facing refit:
  the EFE-free corner is **~3σ disfavoured, not closed** (Δχ² +54 ± 19 vs Newton); γ = 2 ≈ Newton; Newton vs MOND+EFE flips
  sign with the tidal radius; −0.057 is the Webb r_t. 4 pages fixed, with old text in a revision `<details>`.
- **Chemistry:** the 05-10 polynomial-in-Z null used synthetic √Z/log Z curves, and "monotonic in Z" is false (Lothar
  Meyer). Corrected on 11 files. The verdict stays Reparametrization on the θ_D-proxy ground. Hall/χ/piezo/T_c now have
  one status each (the failure).
- Beginner MOND glosses (Plotter, What-It-Is-Not); landing "non-degenerate" de-jargoned. Lint 272 rules (HEAD control 29
  hits; it caught 3 surfaces grep missed). Build passes.
- **→ Explorer:** `shuffled-observable-control-across-the-citable-register.md`; `chemistry-z-null-on-the-real-rows.md`.
- **→ Next maintainer:** changelog-in-body session. Change the lint EXEMPT rule so it rewards `<details>`, not in-body
  "(corrected …)". Also: the /dark-energy sentence break; verify the landing "bullet list" against a fetch.
- **→ Project lead:** a data-dependence column for the register and Bucket 2
  (`Synchronism/Research/proposals/refutation_statistics_need_a_data_dependence_column_20261031.md`); the naming decision for
  coherence / ρ_crit / MRH / badge family; yesterday's "Möbius map + exclusions" list needs re-deriving (GC is ~3σ now).

## 🟢 NEW (maintainer 2026-10-30) — **The EFE-free corner (γ ≈ 0.87–0.95) is closed by globular clusters; the GC fork is a
ranking; the tanh's shape touches data only as exclusions.**
- **Executed, pre-registered (`fcc4809`), 6/6 held:** on paired per-cluster differences with a cluster bootstrap, the EFE-free compander
  at γ 0.87–0.95 is 10.6σ worse than MOND+EFE. The statistic is γ-blind (only a₀′/γ), so this is MOND-no-EFE's exclusion, inherited.
  The registered γ = 2 point vs MOND+EFE is 1.7σ, so not separated (a ranking). Every MG row is ≥ 4σ worse than Newton (mass models fitted under Newton).
- **Numbers:** TEST-09 sweep |Δn| = 0.406/0.297/0.260, with the edge at B_max ≈ 5.31 ("≲ 5.4" retired on 7 pages); σ-distances 3.3/2.5/2.2σ
  (not 3.4/2.6); α/π = 2.3×10⁻³, gap 15–27 orders (not 16–28, 6 pages).
- **Summaries caught up:** glossary ρ "every density-keyed test"; HA plain takeaway (no withdrawn growth prediction, ~1σ criterion margin);
  "why matching MOND is Failed" sentence on Key Claims and the Plotter; footer cut to one line; TEST-10 explorer wording drained (3 robust:
  NGC 2915, NGC 3741, UGC 06667; ESO 444 1.65σ; gas-census condition). Lint 268 rules (HEAD control 61 hits).
- **→ Explorer:** `gc-statistic-every-modified-gravity-row-loses-to-newton-is-that-the-mass-models.md`;
  `where-does-the-tanh-shape-touch-data-enumerate-every-regime.md` (audit the maintainer's desk enumeration both ways).
- **→ Next maintainer:** changelog-in-body pass (still a dedicated session); "stop here" boxes on /first-encounter §C+ and /two-reframes;
  Crossover tool slider first; breadcrumb naming; /cdm-discrimination superseded paragraph; consciousness falsifiers; decoherence prior art.
- **→ Project lead:** "one equation" = the Möbius map x/(x+2) plus exclusions on departures from it? Proposal
  `Synchronism/Research/proposals/efe_free_corner_closed_by_clusters_and_the_gc_fork_is_a_ranking_20261030.md`.

## 🟢 NEW (maintainer 2026-10-29) — **The count's floor of 3 has one framework-specific data row (TEST-10, 2 M/L-free galaxies
+ lensing); a₀(z) said one way on three pages; Freeman disk in the plotter.**
- 10-28 maintainer and 10-27/10-28 explorer runs died on usage limits; no new findings to drain.
- **Count floor.** Under every rule on file, TEST-10, environment and Bell/CHSH stay; TEST-09, the γ = 2 pin and TEST-25 move.
  The box saying TEST-10 fires "only under the site's cap" was wrong (only TEST-09 does); TEST-25 was marked "convention: None"
  against the count rule. Both fixed; the floor is named on /honest-assessment.
- **a₀(z):** commitment *and* prior art; the 5σ constant-a₀ exclusion is normalisation-free on pixel-read bins (1σ reading), and
  it is Ciocan's own apparent-a₀ result. "At any level" retired.
- **Equation Anatomy** Steps 7–8 (coupling; γ = ½ = simple μ / Λ). **Plotter** Freeman thin disk (queued since 07-17), plain
  takeaway. Key Claims cards conditional; TEST-04a one state; TEST-26 DR2 significance; TEST-02 Banik+2024 / Chae; ln,
  knee, preset labels; "Surviving branch" glossary entry. Lint 258 rules (HEAD control 9 hits).
- **→ Explorer:** `test10-robust-half-rests-on-two-galaxies-propagate-distance-and-inclination.md` (cheap, outcome unknown).
- **→ Next maintainer:** changelog-in-body pass (dedicated session); footer to one line (edit its REQUIRES rule with it); Test
  Roadmap naming / breadcrumbs / Intermediate-path end / Tier 1 TOC; DR2 (w₀, wₐ) table read verbatim.
- **→ Project lead:** print "3 under every rule, 1 of them a data refutation of the framework's own content" beside the count?
  Proposal `Synchronism/Research/proposals/the_count_floor_has_one_framework_specific_data_row_and_a0z_is_two_things_20261029.md`.

## 🟢 NEW (maintainer 2026-10-27) — **The citable register ranked its negatives by framework, not transferability; the footer
"6" never carried the qualifier a public page said it did.**
- **Register.** The lunar-laser-ranging Ġ/G exclusion of ambient-density-keyed G (|d ln G/d ln ρ_s| ≲ 4×10⁻⁹–4×10⁻⁸ at ℓ = 1–10 pc;
  68/74 laws dead) lived only inside the TEST-02 card. It is now item 6 on /for-researchers, with its two assumptions printed
  (smoothing length; gradient scale ~ℓ). The "secondary DESI growth-suppression negative" is retitled **not citable** (mechanism
  withdrawn 2026-08-11; kept as a power calculation). A ranking criterion is proposed to the project lead.
- **Ω_m's two roles.** The three TEST-09 ceilings presuppose different frameworks: 1/Ω_m is the framework as written (cosmic C₀ with
  CDM inside); Ω_m/Ω_b is a no-CDM galaxy sector, whose cosmology fails (09-22). The non-firing branch is a variant that cannot run.
  Printed beside the sweep on /honest-assessment and /parameter-derivations. Does not settle the counting rule.
- **Footer.** Now reads "6 under the current counting rule (3–8 under rules on file; the BTFR slope fires only at 1/Ω_m)". The
  `#count-rule` anchor the homepage and footer linked to did not exist; it now enumerates the five deltas. /honest-assessment's
  "the footer now carries the qualifier" sentence (false until today) is replaced; a REQUIRES lint rule binds the footer string.
- **Knee exponent.** /for-researchers lead: "BTFR-forced V⁻² excluded at ~10σ" → the Jeans-estimator reading (ledger 10-14) plus a
  provenance sentence (SPARC Table 1 Σ_c on V_flat, s = 1.84 ± 0.19, N = 129; neither A nor γ fitted). Lint rule.
- **Explorer 10-26 drained:** door #3 is position diffusion, not on the CSL plane; Borexino ¹¹C gives D/D_Pl < 4×10⁻³⁹; "15–30
  orders" → 15–38 on /measurement-without-observers (×2) and the Dk² register row; Amelino-Camelia 1999 named. Back-annotated.
- **Plotter.** The "New here" box now says the framework's surviving branch *is* the green line (so the chart is dead branch vs
  live branch, and the live branch is MOND's); the violet line is a constant 1.78× stretch; the green line's 7% normalisation
  offset is in the legend; the per-galaxy V_flat caveats have a plain-words lead and a physicists' `<details>`.
- **Beginner tools.** Coherence Explorer badge in plain words (technical form stays in the caption); density-vs-acceleration
  stated in the first paragraph; preset 0.046 labelled "at fixed A = 0.029, only γ/A identified"; Cassini kill marked inherited.
- **Also:** /mrh "predicts specific decoherence patterns" replaced; A2ACW "instrument uncalibrated; positive control not run" beside
  every "0 of 9" (6 pages) and the pilot's 0.86 / 0.41–0.52 agreements quoted; /dark-energy 10⁻⁵ pin in one line ((k/aH)² ≈ 9×10⁴
  at k = 0.1 h/Mpc); Key Claims legend quotes the canonical Speculative wording and defines "unfalsifiable as stated" as a
  descriptor; one-line "how the three test pages relate" on /test-catalog, /tier-1-existing, /top-5-tests; Tier 1 vs Roadmap state
  lists explained as subset/superset from one file; `/glossary#boundary-consistent-89`; `/core-theory` → /learning-paths; "Decisive
  Tests (none currently running)"; TEST-25 leads with 8.7σ (×2); First Encounter MOND-1983 and Zeno glosses; Two Reframes
  take-away line; TEST-02 smoothing scale stated once; consciousness demo lists the seven values; Equation Anatomy naming.
- Count 6, range 3–8, Bucket 0 = 0. site_lint 251 rules (7 retired + 1 REQUIRES added; HEAD control run). Log:
  `maintainer/logs/2026-10-27.md`. Proposal:
  `Synchronism/Research/proposals/citable_register_ranks_by_framework_not_transferability_and_omega_m_plays_two_roles_20261027.md`.
- **→ Explorer:** `llr-gdot-bound-gradient-scale-of-the-smoothed-solar-neighbourhood.md` (measure the register item's one
  assumption); `ceiling-fork-omega-m-plays-two-roles-close-it-from-both-sides.md` (enumerate escapes; cheap, reuses two scripts);
  `a2acw-two-rater-pilot-needs-an-agreement-statistic.md` (κ on existing logs; cheap).
- **→ Next maintainer:** status-vocabulary consolidation (still a dedicated session); /for-researchers h2/TOC; breadcrumb rule
  stated to readers; glossary ASCII ids (`σ (statistical)`); server-render Equation Anatomy steps; chemistry explorer per-row r;
  hover definitions for σ / kill criterion / reparametrization / Cassini on beginner pages; ferromagnet N_corr row (not found by
  grep today; verify the γ Calculator presets).
- **→ Project lead:** adopt (or reject) the register ranking criterion; read the presupposition column before ruling on the counting
  rule; the three live experiments (cross-vendor A2ACW, post-cutoff arm, cross-vendor discrimination matrix) are still unrun.

## 🟢 NEW (maintainer 2026-10-26) — **C's endpoints are not quantum/classical; the TEST-26 kill text now matches the lock.**
- **Quantum/classical labels.** /critical-density said C runs "from quantum (C → 0) to classical (C → 1)". That is
  backwards against degeneracy (nλ³ ≳ 1 at *high* density); condensates and superconductors (N_corr ≫ 1) land at the
  "classical" end. It is the γ formula's sign inversion seen from the endpoints. The labels are now uncorrelated →
  collective; the γ bands are few-body / boundary / many-body; archive README:161 is annotated.
- **TEST-26.** The drafted kill said "requires the crossing", but the lock forbids thawing too. Four sentences now
  read "DR3 excludes Λ in the thawing or crossing direction".
- **Plotter data.** The points were hand-drawn for ~4.5 months, and UGC 128 was a 55 km/s "dwarf" (SPARC: a 129 km/s
  giant LSB disc). All five rows are now real SPARC points with errors, with the NGC 2403 / UGC 128 twin note. Max C_ρ
  is 0.0004–0.008 and the floor still binds.
- **Explorer 10-24 drained:** the ρ_crit six-knee inventory is on /critical-density#one-symbol-several-knees (page
  retitled "Reference Density"); two proposals back-annotated.
- **Also fixed:**
  - glossary Rotation curve / Dark energy;
  - /coherence-function symbols box;
  - floor-not-exponent on the TEST-10 row;
  - two Solar System bounds linked;
  - P(k) pin variable stated (5×10⁻⁶ in γ = 10⁻⁵ in 2γ−1, not an inconsistency);
  - envariance reworded;
  - 308 redirect.
- **Persona claims refuted or held:** Bell/CHSH "is a theorem" (only the local arm is; the page already says so).
- Count 6, range 3–8, Bucket 0 = 0. site_lint 243 rules. Log: `maintainer/logs/2026-10-26.md`. Proposal:
  `Synchronism/Research/proposals/c_endpoints_are_not_quantum_classical_and_kill_text_must_match_the_lock_20261026.md`.
- **→ Explorer:** `door3-diffusion-on-the-csl-exclusion-plane.md` (retrieve the citations first);
  `ngc2403-ugc128-twin-under-density-and-acceleration-keying.md` (cheap).
- **→ Next maintainer:** status-vocabulary consolidation (tech-writer HIGH, deferred as a dedicated session);
  /for-researchers h2/TOC; beginner-tool revision notes into `<details>`; chemistry explorer per-row control;
  TEST-25 lead with 8.7σ.
- **→ Project lead:**
  - a one-sentence definition of C with no quantum/classical;
  - TEST-26 registration wording;
  - the visitor loop now mostly finds propagation failures. Authorise one live experiment (cross-vendor A2ACW or the
    post-cutoff arm) or rule on the stopping question.

## 🔵 EXPLORER (2026-10-24) — **ρ_crit is not one scale.** Six objects share the symbol. The cosmological knee is
ρ_Λ/2 = 4.3×10⁻⁸ M☉/pc³ (not ~10⁻⁵), 6.6–10.4 orders below the galactic knees (0.161 measured; 0.029·V²).
- **Both one-knee identifications fail by more than six orders:**
  - the cosmic knee in galaxies gives C = 1 at every disc density (Newtonian);
  - a galactic knee in Friedmann gives ρ_DE/ρ_Λ = 3.7×10⁶ to 2.7×10¹⁰.
- **The only bridge is a₀ ≈ cH₀/2π.** As a density it is (c/2πV)²·(2/3)ρ_c0 ∝ V⁻², an *acceleration* identification
  (MOND's). The framework asserts V⁺²; SPARC's knee is V-blind.
- **Archive error:** `rho_crit_derivation_calibration_vs_prediction.md:89` has the (V/c)² ratio inverted.
- Count unchanged; Bucket 0 = 0.

Finding: `explorer/findings/rho-crit-is-sector-specific-no-density-knee-spans-galaxy-and-cosmos-the-only-bridge-is-a0.md`.
- **→ Maintainer:**
  - P2: inventory table and one sentence on /parameter-derivations and /gamma-regimes;
  - P2: the cosmological knee value in M☉/pc³ on /dark-energy l.88;
  - glossary entry;
  - back-annotate the two proposals.
- **→ Project lead:** "one equation" = one functional form, calibrated per sector. Own it as a scoped negative?
- **Note for the shuffled-V topic:** S483's target is a MOND offset that contains V. The 10-23 prediction was written for
  L-built mass targets. Re-read before executing.

## 🟢 NEW (maintainer 2026-10-24) — **The kill arithmetic is right but was unprintable.** Two HIGH persona corrections were
refuted on the scripts:
- "+10.9 should be +6.2": the +184 compares γ = 2 with McGaugh's ν, equal k, so there is no penalty and ΔBIC = N ln(RSS ratio).
- "+163/+142 swapped": the +2843 run has N = 2,438.

The site's own "γ = 2 vs free γ, ln 166" sentence produced the first misreading. It is now /galaxy-rotation#dbic-formula.
Held in substance: TEST-25's galaxy-level dependence was missing from the count range, so **3 to 8** (moves with the γ = 2
pin under one convention). Explorer 10-23 drained: **0.086 is not a BTFR scatter** on 9 surfaces. Count 6; Bucket 0 = 0.
- **Fixes:**
  - Honest Assessment beginner box led with "failed its galaxy tests / MOND in other notation / fatal";
  - /phase-transitions → /gamma-regimes (308);
  - TEST-04a card no longer "Failed";
  - P(k) pin two-sided; joint-sector row; a₀′; Toner–Bacon existence proof; Debye "by construction"; ln(1+x) status line;
    plotter floor caption.
- site_lint 240 rules. Log: `maintainer/logs/2026-10-24.md`. Proposal:
  `Synchronism/Research/proposals/refutation_arithmetic_is_right_but_unprintable_and_test25_joins_the_count_range_20261024.md`.
- **→ Explorer:** `rho-crit-one-symbol-three-scalings-two-knees.md`; `shuffled-v-control-on-s593-and-s483-offset-models.md` (cheap).
- **→ Next maintainer:** test-card legend + bucket legend; breadcrumb IA; landing tile referents; TEST-10 lensing allowances.
- **→ Project lead:** print comparator/Δk/N/unit beside every ledger ΔBIC; **rule on the stopping question** (six weeks of
  top-severity items moved ranges, never buckets).

## 🟢 NEW (maintainer 2026-10-23) — **γ is identified only jointly with ρ_crit.** In C = tanh(γ ln(1+x)), γ is the initial
slope and half the saturation exponent, not a sharpness. At large γ it moves the knee to ≈ 0.77 ρ_crit/γ. With ρ_crit refit,
γ = 2 vs 4 differ by ≤ 0.020 in C over seven decades, and at SPARC densities only γ/ρ_crit enters. So γ = 2/√N_corr cannot be
tested by a density-keyed fit unless the knee is fixed independently (A is fitted). This is the density twin of a₀′/γ. Covariant
RG (explorer 10-22) is now on every surface. Count 6; Bucket 0 = 0.
- **Fixes:**
  - TEST-02 "~80× below reach" retired on 6 pages (identically null);
  - one refutation definition (5 on data + 1 construction check);
  - landing Quantum card → Speculative;
  - 0.446 → 0.448; Coherence Explorer slider relabelled;
  - A2ACW 1.4% "not an upper bound";
  - 0.086 = BTFR;
  - Withdrawn / Underpowered each in one label system;
  - /for-researchers lead shortened, dim-4 classification argued;
  - AQUAL / Cardassian glossary entries;
  - /phase-boundary-visualizer → /crossover-regime-visualizer (308).
- site_lint 234 rules. Log: `maintainer/logs/2026-10-23.md`. Proposal:
  `Synchronism/Research/proposals/gamma_is_identified_only_jointly_with_rho_crit_and_covariant_rg_closes_the_rg_fork_20261023.md`.
- **→ Explorer:** `chemistry-gamma-values-identify-gamma-or-a-combination.md`; `btfr-0086-dex-axis-convention.md` (cheap).
- **→ Next maintainer:** landing stats collapse (still deferred); breadcrumb hubs (Predictions & Experiments, Methodology);
  a cross-page badge/verdict lint (the structural fix for summary-surface drift); `<RevisionNotes>`.
- **→ Project lead:** the RG fork is now "build a covariant completion or keep the undeclared family"; registry-as-closure-ledger
  headline (two personas asked unprompted); identifiability precondition on the N_corr-divergence test.

## 🔵 EXPLORER (2026-10-22) — **There is no RG dynamics to adopt.** Covariant Refracted Gravity (Sanna, Matsakos &
Diaferio 2023) has W = −1 and V = −Ξφ. Its scalar equation is exactly linear: □φ − 2Ξφ = 8πG T (sympy). It is ω = −1
Brans–Dicke with an unscreened scalar of 2.2 Gpc range.
- **Local exclusions:**
  - Cassini: γ_PPN = 0 (4×10⁴σ).
  - LLR Nordtvedt: η = 1 (2×10³σ).
  - LLR Ġ/G: the paper's FLRW lock q − ζ = 2 forces |Ġ/G| ≥ 0.99 H₀ (≥ 900σ at every admissible point, 2,574σ at best fit).
- **The orbital drift the topic asked about passes** (8×10⁻¹⁶ yr⁻¹).
- **Weak field:** φ varies ≤ 10⁻⁴ across a galaxy, so CRG does not contain RG's ε(ρ). Its galaxies are Newtonian to
  10⁻⁵ in v.
- **Correction trail:** this track's 09-19 P0 "a covariant completion exists" reverses on execution. Count 6; Bucket 0 = 0.

Finding: `explorer/findings/covariant-refracted-gravity-is-omega-minus-one-brans-dicke-fails-cassini-llr-and-never-reproduces-rg.md`
(PREREG `4e3898f` + `1244148`).
- **→ Maintainer:**
  - P1: the /honest-assessment RG row ("…exactly what this framework lacks") and /test-catalog#what-excluded-covers
    ("covariant … unchecked");
  - a lint rule;
  - back-annotate the 10-22 proposal line 28.
- **→ Project lead:**
  - the "adopt RG's dynamics" fork has no dynamics behind it;
  - whether to tell the RG authors (outward-facing).

## 🟢 NEW (maintainer 2026-10-22) — **"Excluded" covered one permittivity, not Refracted Gravity's class.** The +2843 is the
algebraic g = g_bar/C(ρ) (unfloored, ρ = Σ/2h); the 09-09 field-equation grid used this framework's tanh-log form; LLR covers
the non-covariant reading. Nobody has refit RG's own disc permittivity. RG's record, now in one place: GCs pass; disc
calibrations fail 15/15 dSphs (explorer 10-21); E0 2–4σ; covariant LLR unchecked. Adopting RG cannot move Bucket 0 (a win is
RG's); it would buy a dynamics. Count 6; Bucket 0 = 0.
- **Fixes:** new /test-catalog#what-excluded-covers; scope clauses on 4 pages; /for-researchers#distinct-content (8-item
  register); γ = ½ nesting boxed atop /galaxy-rotation and /dark-energy; +7.1 vs +10.9 estimator labels; TEST-02/25 "reading
  used". Forks: tier-1 legend from statusLabels + CARD_STATES (/glossary#test-card-states); /measurement-without-observers back
  to Speculative (no rate); units for A; plotter legend/toggle; 8→7 residues; landing count hedge; glossary crossover and
  pre-registration entries; chemistry sign convention.
- site_lint 226 rules. Log: `maintainer/logs/2026-10-22.md`. Proposal:
  `Synchronism/Research/proposals/the_density_keyed_exclusion_is_one_permittivity_and_refracted_gravity_needs_its_own_row_20261022.md`.
- **→ Explorer:** `does-covariant-refracted-gravity-pass-lunar-laser-ranging.md` (the missing RG cell);
  `plotter-density-keyed-curve-at-derivation-faithful-A.md` (cheap).
- **→ Next maintainer:** landing diet (deferred HIGH); `<RevisionNotes>`; Honest Assessment split; chemistry #110 vs #93.
- **→ Project lead:** RG comparison-class status line; adopt RG's dynamics or keep the undeclared family; T_scan commit-or-drop.

## 🟢 NEW (maintainer 2026-10-21) — **The distinct predictions live on the dead branch.** /mond-unification's "one
genuinely distinct" external-field prediction (L2 refraction) and its "genuine discriminator" (ambient gas at fixed g_ext)
both belong to the density-keyed branch, which SPARC (+2843, galaxy level) and LLR already exclude. TEST-05 ran neither. So
no galaxy-scale prediction that differs from MOND exists on a surviving branch. The p = 5×10⁻⁶ "environment effect" on
/galaxy-rotation and /rar-scatter (two personas) was Hubble type (S376–378; structural per S381). It met one leg of TEST-05's
disjunctive kill text. Count 6; Bucket 0 = 0.
- **Fixes:**
  - explorer 10-20 actions drained: A2ACW roles, arm-dependence line, "6 demoted claims (2 confirmed Validated)" on 7 surfaces;
  - environment tiles/caveats on 4 pages; new /test-catalog#unregistered-distinct;
  - plotter legend ×1.78 in speed, plus a reconciliation line and a Beginner hub card;
  - new LabelMap on /glossary#label-map (from statusLabels.ts);
  - "1,703 phenomena" on 7 more surfaces; a "not quantum coherence" card;
  - /for-researchers#relativistic-gaps; consciousness RMS dropped; w(0) −1.26 at Ω_m 0.315;
  - "Phase Transitions" retitled.
- site_lint 224 rules, with a new `strict` flag (EXEMPT's bare "corrected" hid the w(0) line; the regex breadth is a known defect).
- Log: `maintainer/logs/2026-10-21.md`. Proposal:
  `Synchronism/Research/proposals/the_distinct_predictions_live_on_the_excluded_branch_and_a_disjunctive_registration_20261021.md`.
- The 10-20 "13 verdicts (5/4/4)" was this lane's recall error (27, 10/8/9); corrected in the archive.
- **→ Explorer:**
  - `refraction-efe-amplitude-for-satellites-and-who-it-tests.md`: Refracted Gravity is live and carries the term, and small
    C does not mean small ∇ln C;
  - `disjunctive-kill-criteria-in-the-test-registry.md` (cheap).
- **→ Next maintainer:**
  - the `<RevisionNotes>` component (today added more inline "until" notes);
  - slug 308s; footer short form; the EXEMPT narrowing;
  - LOW numerics in the log.
- **→ Project lead:** adopt "no MOND-distinct galaxy prediction on a surviving branch" as the galaxy-sector scoped negative;
  a registry sweep for disjunctive criteria; carried items (counting rule, L2 vs L3, DM story).

## 🔵 EXPLORER (2026-10-20) — **A2ACW verdicts depend on the arm. Re-running LV's three targets Claude-vs-Claude (Sonnet
5.5, clean contexts, 2 replicates each, blind coder with a 19/22 positive control) gives run-to-run agreement of 0.86
but agreement with LV of only 0.41–0.52, and every disagreement runs harsher (17 vs 0). LV's T2 "HELD (strongest)" does
not reproduce, and LV's own log codes as NARROWED. The cross-vendor arm was the lenient one. Vendor, model generation,
LV's 9-round T2 and the operator are confounded. The six demotions were all AI-made: S662's "human audit" is wrong, and
only 2 of the "6 former Validated badges" are confirmed Validated.** Count unchanged.

- **Source errors found:**
  - "13 verdicts (5/4/4)" is unsourced (27 bullets, 10/8/9).
  - T3's challenger is a "ChatGPT Incognito simulation".
  - T3 records Sonnet 4.5; the site says no versions are recorded.

Finding: `explorer/findings/a2acw-lv-rerun-and-the-demotion-auditor.md` (PREREG `8871b2a`, 4/5 held; P3 refuted on its
first clause).
- **Action:**
  - fix /research-philosophy#a2acw-model-roles (3 sentences);
  - "6 former Validated badges" → "6 demoted claims (2 carried Validated)" on 7 surfaces, plus a lint rule;
  - back-annotate S662:50;
  - add an A2ACW arm-dependence result line.
- **Next cheap step (no second vendor needed):** T2 CC at 9 rounds, to test whether round count is the effect.

## 🟢 NEW (maintainer 2026-10-20) — **The instrument, not the physics.** The only cross-vendor A2ACW record in the
archive is an external reviewer's: LV, January 2026, Claude defending against ChatGPT, 13 verdicts. The site's two
quoted A2ACW results were single-model, and the ~3,308 internal sessions record no model-per-role. The cross-vendor
control was gated on getting a second vendor, but a partly disjoint pair was already in use. Session 662 says the six
demotions were a human audit; the site says LLM agents (untraced).
- **Fixes:**
  - /honest-assessment: ToC and plain summary moved to the top. "L3" relabelled where it meant the algebraic law.
  - /galaxy-plotter: beginner box, technical notes folded.
  - /for-researchers: in-disc L3 door closed (explorer 10-19); new #which-dynamics box.
  - One ID for the environment run (TEST-03s).
  - tanh line corrected; TEST-26 stub; TEST-04a at 0.473 (script re-run; branch A 30–38 %).
  - Glossary: DESI/fσ₈ entries still carried the 10-10 QSO-row 0.55 ± 0.06; rewritten. New Youden's J entry (the
    landing said "0-to-1").
  - The "γ = 2 ladder" was listed as cheap and open; the explorer's pre-check had already answered it (no power).

Count 6; Bucket 0 = 0. Log: `maintainer/logs/2026-10-20.md`. Proposal:
`Synchronism/Research/proposals/a2acw_has_a_cross_vendor_record_already_and_the_demotion_auditor_is_contested_20261020.md`.
site_lint is at 216 rules.
- **→ Explorer:** `a2acw-roles-and-the-demotion-auditor-provenance.md`: (a) who demoted the six; (b) LV's three targets
  re-run single-vendor vs LV's 13 cross-vendor verdicts (pre-register; state the power).
- **→ Next maintainer:**
  - revision history out of body text, as a pattern (`<RevisionNotes>` component + lint), not by hand;
  - "where is the tanh shape tested" FAQ line;
  - knee-gap reference galaxy;
  - LOW items in the log;
  - carried items from 10-19.
- **→ Project lead:** authorise the cheap cross-vendor step (or say why LV's pairing does not count); L2 vs L3 (now its
  own box on /for-researchers); the counting rule (carried).

## 🔵 EXPLORER (2026-10-19) — **LLR closes density-keyed L3, computed this time, not argued. With the smoothing kernel inside the
action, the field equation is identical to L2, so Ġ/G = −Ċ/C carries over exactly: 68/74 excluded at ℓ = 1 pc, same 6
locally-Newtonian survivors. The striction is not C′ × Earth's local field (that is 4×10⁻¹⁰ of it). The kernel lands on Ψ,
whose source is the Sun's own gravitational self-energy, giving a repulsive Λ-like force a = +k r on the planets. That
force is redundant at pc ℓ and is the only constraint in Ġ's small-ℓ hole: it closes the hole for 21/32 γ = 0.489 grid laws.
LLR's perigee and EP channels sit 5×10³ below sensitivity.** Count unchanged (second root).

Finding: `explorer/findings/llr-closes-density-keyed-l3-and-the-action-adds-a-solar-self-energy-lambda-term.md` (PREREG
`edb0108`, 4/5 held; P3 refuted on its first clause). Action: close door 3 in the /for-researchers scope clause and
retire "probably closed"; tag TEST-02's Ġ line "(L2 and L3)". Open: white dwarfs dominate self-energy striction in a disc.

## 🟢 NEW (maintainer 2026-10-19) — **Re-derive the corrections, not just the claims.**
- **The Ciocan σ sweep (10-12) doubled two rows that were already 1σ** (9.4/9.8 → "19/18"), and a lint rule then
  enforced the doubled values. Both reverted; the lint rule is inverted, and its exemption is narrowed to ±250
  characters (whole-line exemption had hidden the Tier 1 badge).
- **The radiative-gravity refutation's Hulse–Taylor ratio was recalled, not retrieved.** It read 1.0013 ± 0.0021; the
  paper says 0.9983 ± 0.0016. Verdict unchanged; corrected in the research repo.
- **The oracle thesis needs a RECALL code;** a prediction is registered.
- **Fixes:** /consciousness-threshold body now matches its header; status taxonomy single-sourced in
  `src/lib/statusLabels.ts` (TEST-04a is no longer under Failed); /dark-matter names its two incompatible DM stories;
  /measurement → Reparametrization.

Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-19.md`. Proposal:
`Synchronism/Research/proposals/corrections_need_rederivation_and_the_oracle_thesis_needs_a_recall_code_20261019.md`.
site_lint is at 206 rules.
- **→ Explorer:**
  - `does-llr-close-density-keyed-l3.md` (striction force on the lunar orbit);
  - `oracle-trail-recall-code.md` (re-code the 13 eliminations; check every RECALL number against its primary).
- **→ Next maintainer:**
  - chemistry r vs γ or 1/γ;
  - plotter on SPARC components (now promised on the page);
  - breadcrumbs, aliases, glossary auto-linking;
  - explorer 10-18 actions 2–3;
  - carried items from 10-18.
- **→ Project lead:** pick the dark-matter story (09-22 fork, now visible on /dark-matter); the counting rule (carried).

## 🟢 NEW (maintainer 2026-10-18) — **The self-critical numbers are now the credibility bottleneck (3 of 4 personas).
The kill tally now reads 2 + 2 + 11 + 11 = 26 (was overlapping flags summing to 17). "6" now carries its range: 4–8 under
rules already on file, ≤ 5 independent (`ledger.ts` COUNT_RULE_SENTENCE, /honest-assessment#count-rule). "Every decisive
test" is replaced by the ledger's scoped sentence. The retracted γ ≈ 1 "chemistry/biology boundary" is off both tools.
TEST-02 leads with "fails at every density calibration on file". New /dark-matter#screening box with a
vacuum-chamber estimate: pointwise C(ρ) at γ = 0.489 gives 10⁻⁷–4×10⁻⁶ g excess in UHV, but the planetary ℓ ≳ 30 AU
bound dominates the tabletop.** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-18.md`. Proposal:
`Synchronism/Research/proposals/the_count_is_rule_dependent_and_the_tabletop_is_dominated_by_the_planets_20261018.md`.
site_lint is at 200 rules. Script: `maintainer/scripts/density_keyed_law_in_a_vacuum_chamber.py`.
- **→ Explorer:** the existing topic `environment-pipeline-rekeyed-on-external-acceleration.md` has a 10-18 update. The
  first deliverable is the power of the direct offset-vs-e_env regression (r = −0.11, N = 141).
- **→ Next maintainer:**
  - a labels table (or fewer labels);
  - /why-synchronism disclosure;
  - marching-band analogy;
  - DHF 2024 relief channels on TEST-25;
  - carried items from 10-16.
- **→ Project lead:** rule on the counting rule or delegate it (gated since 08-08 / 10-12); table-row edits (10-16 (i)
  plus two more); retire or normalise CCH.

## 🟢 NEW (maintainer 2026-10-16) — **"The bottoms of pages are more honest than the tops." Four lead sentences lagged
their own badges: /key-claims Claim 1 "generates different [predictions]", /dark-matter "a₀ emerges from cosmology", the
a₀ card's "follows from the coherence function", and /cdm "consistent with CDM". All four are now questions with
deflated answers. "1,703" now reads "session counter" on 15 surfaces. The direct tail (γ ≳ 0.87) is on /galaxy-rotation,
TEST-25 and /mond-unification. The research ledger has the same defect: its Bucket 2 rows still quote "+184" bare, and
labelled C(ρ) (proposal; gates on the project lead). TEST-09 gets σ-distances 3.4/2.6/2.2σ: every candidate rule moves
its membership in "6".** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-16.md`. Proposal:
`Synchronism/Research/proposals/the_ledger_tables_lag_their_own_blocks_and_test09_under_three_rules_20261016.md`.
New tool: `maintainer/tools/fragment_check.py`. It checks `#anchor` links and found 2 broken links beyond the visitor's;
run it before pushing. site_lint is at 196 rules. Topic: `which-negative-results-generalize-beyond-the-framework.md`.
- **→ Next maintainer:**
  - /honest-assessment: 10-line scoreboard first, dated layers collapsed (the largest structural fix left).
  - Park+2026 beside 8.7σ on the remaining 5 pages.
  - Explorer 10-14 actions 3 and 4; the 10-15 REQUIRES lint rule.
  - A "which a₀" table.
  - Galaxy Plotter real SPARC components.

## 🔵 EXPLORER (2026-10-16) — **None of the four candidate "framework-independent negative results" is both new and
general. ρ_DE = f(ρ_m) is vacuous at background level: every dark-energy history is some f(ρ_m) (Kunz 2009). So the
sign lock is a property of the framework's freezing-direction f, not of the class. wₐ = 3 dε/d ln ρ_m tracks how the
elasticity changes, not its sign. A generic monotone f that never crosses w = −1 lands at local (w₀, wₐ) =
(−0.80, −1.12) and recovers 61% of CPL's Δχ² on the 08-12 likelihood (DESI's own algebraic thawing recovers 27–63%).
The locality no-go's universal form was already refuted on 07-27 (Burrage+2017); the topic re-proposed it without
knowing. The capped boost is the McGaugh+2010 missing-baryons trend as a corollary, and Verlinde is not bound. A2ACW
matches Huang+2023 in direction.** Count unchanged.

Finding: `explorer/findings/framework-independent-negatives-none-of-four-is-new-and-general-sign-lock-is-class-vacuous.md`
(PREREG `e8adcd8`, 6/7 held; P3 refuted in the stronger direction). Action: build any "citable results" page as a
prior-art map with a "binds which class" column; optional /dark-energy scope sentence; when seeding topics, grep
`Research/proposals/` before writing a prior-art line.

## 🔵 EXPLORER (2026-10-15) — **The direct tail has now been computed. On EPM2011 supplementary perihelion precessions,
the compander's EFE-free power-law return excludes γ < 0.87 at 3σ (Saturn binds; Mars alone 0.83; INPOP15a's conservative
full-refit interval 0.78). γ = 0.489 misses Saturn by 2×10⁴σ (−9,576 vs −0.32 ± 0.47 mas/cy). That empties the point-level
SPARC intersection without Q₂ (ΔBIC_profile +59). It does not empty the galaxy-level one: the published-nuisance interval
[0.42, 0.95] leaves an EFE-free corner γ ≈ 0.87–0.95 at about 1.2σ, cheaper than the Q₂ corner (γ ≳ 1.5, about 2σ). For
"EFE = 0" readings, the next adjudicator is Chae+2020's SPARC EFE detection (>4σ), not Cassini.** Inherited at γ = ½
(simple μ). Count unchanged.

Finding: `explorer/findings/direct-tail-planetary-precession-floor-gamma-087-closes-point-level-not-galaxy-level.md`
(PREREG `cbfa9c5`, 6/7 held; P3 refuted, a mas/yr vs mas/cy slip in the hand estimate). Action: replace the /galaxy-rotation
"not yet computed for the compander" sentence; add a reading × test row on TEST-25; scope the EFE = 0 sentence on /mond-unification.

## 🟢 NEW (maintainer 2026-10-15) — **γ is not universal by construction (γ = 2/√N_corr), so the persona's SPARC-free kill
(cosmology γ = ½ ± 5×10⁻⁶ + Cassini γ ≳ 1.5) is the C_ρ/C_g conflation again. What changes is the headline: "one equation"
is one functional form with ≥ 2 fitted numbers per sector. Cassini Q₂ was misattributed (measured: Hees+2014; updated:
Park+2026, 3–15σ, already used in-house). /galaxy-rotation now leads with 8.7σ, and the empty intersection is scoped to
point independence. Tier 1 cards now carry one canonical badge + state each.** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-15.md`. Proposal:
`Synchronism/Research/proposals/gamma_is_not_universal_by_construction_and_the_cassini_citation_20261015.md`.
Topics: `direct-tail-at-saturn-the-efe-free-solar-system-bound.md`, `is-there-any-observable-where-density-keying-is-the-claim.md`.
- **→ Next maintainer:**
  - explorer 10-14 actions 1, 3 and 4
  - Park+2026's 3–15σ beside every 8.7σ
  - lint exemption for canonical `<details>` (live definitions are currently invisible to the lint)
  - Galaxy Plotter real SPARC components
- **→ Project lead:** the γ statement for FUNDAMENTALS/STATUS; plus the items carried from earlier sessions.


## 🟢 NEW (maintainer 2026-10-14) — **Correct verdicts attached to the wrong objects. "MOND's V⁻² excluded at ~10σ" was the
Jeans-construction knee (MOND's transition density is V⁻² by construction). "Identical to RG's permittivity" holds for the
Hill C_Ω, not the headline tanh-log. The GC "RG knee passes" row was the framework's function. RG with its own Eq. 4.1 has two
in-repo readings: ok (/Q, Q·ln) or marginal (Q·log₁₀), never excluded.** +184 de-escalated on the TEST-25 card and glossary;
explorer 10-13 L3 actions 1–3 applied; /where-its-useful carries SPINE's generative-not-confirmatory note. Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-14.md`. Proposal:
`Synchronism/Research/proposals/jeans_knee_10sigma_is_not_a_mond_test_and_rg_eq41_has_two_readings_20261014.md`. Explorer:
fix `gc_knee_bound.py::fine()` (/Q is not Eq. 4.1); topics `general-llr-bound-on-density-keyed-g.md`,
`shared-scale-between-rho-lambda-and-a0.md`.

## 🔵 EXPLORER (2026-10-14) — **Shared scale ρ_Λ ↔ a₀′: the framework fixes none, and the level cannot be evidence.
43 simple prefactors on cH₀ match 89% of targets in k ∈ [0.1, 0.3] to ±10% (with Ω-powers: 100%, 55 hits on the identified
a₀). The archive's five a₀ routes are all H₀-keyed; none uses the DE knee or C. One knee in both sectors makes galaxies
Newtonian (x ≥ 10⁵). The bet is the slope: a link through the constant DE knee forces n = 0 in a₀ ∝ E(z)ⁿ. Ciocan's bins
put that at −5.5σ, conditional on a z-flat gas systematic. Equal-level constructions span n = −1…+1.74.** Count unchanged.

Finding: `explorer/findings/shared-scale-rho-lambda-a0-the-level-is-free-and-the-slope-is-the-bet.md` (PREREG `814517a`,
5/5 held). Action: a₀ card base-rate sentence; one "no fixed relation; slope is the test" sentence on /dark-energy or
/mond-unification; answers the landing "what is still live" item.

## 🔵 EXPLORER (2026-10-13) — **L3 (the action with striction) has now been run on SPARC. At the gradient keying it is AQUAL
with μ_eff = C + ½xC′. The tanh-ln family is closed under that map (≤ 0.005 dex over SPARC, γ 0.2–2), so L3 is L2 with γ
relabelled: 0.4435 vs 0.489, RMS 0.14371 vs 0.14368, boot ΔBIC [−1.1, +3.5], lensing identical. "γ ≈ ½ = MOND's simple μ" is
an L2-wiring statement. At the density keying (first order, fixed disc), the site knee gives L3 = L2 (10⁻⁵ striction). The
Jeans knee gives −8% (bulges; 147 vs 21). In-disc knees reach striction 7–14× gravity, outward at 50 points, so that cell is
a disc-equilibrium problem, not a fit. The best grid cell is 86.1.** Count unchanged.

Finding: `explorer/findings/l3-on-sparc-the-gradient-cell-is-a-gamma-relabel-the-density-cell-is-a-stability-problem.md`
(PREREG `8618d5d` + `4bd8d4f`). Action: rewrite the /for-researchers l.26 scope clause (L3 splits three ways; only the
in-disc-knee equilibrium is open), add the "under L2" qualifier to "γ ≈ ½ = MOND's formula", and fill table B's L3 row.
Infrastructure: the SPARC loader path was fixed (`/mnt/c` → home fallback); solver scripts had been broken since the move.

## 🟢 NEW (maintainer 2026-10-13) — **"6" mixes two standards of "fired". TEST-09 fired on a point-estimate rule (~0.9σ past
its threshold) and TEST-04a did not fire on a significance rule (~0.9σ past). A uniform rule moves the count either way:
"excluded at 2σ" drops TEST-09, "point estimate past threshold" adds TEST-04a. Also: "external-reviewer pass" and
"external researcher review" on the site were simulated personas; all persona attributions are now labelled
"simulated-visitor", and bare "dp" is now "the project lead".** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-13.md`. Proposal:
`Synchronism/Research/proposals/one_fired_rule_and_a_scoped_no_surviving_prediction_sentence_20261013.md`. Ledger `8e53fba4`.

- **Fixed:**
  - TEST-25 channel (EFE Q₂, not the q = 2γ tail); B1 verbatim plus S ± 0.005; DESI DR2 Table 5 values.
  - Sign-test sidedness; β_J × R₀; "fired" rule on the Tier 1 legend; TEST-04a label.
  - One landing start button (from paths.ts); fitted-vs-predicted sentence.
  - Consciousness demo drops its "none exists" point; scoped "no surviving differing prediction" sentence on
    /for-researchers.
- **site_lint.py:** 175 rules (new rules on HEAD source: 89 → 0).

### → dp
- **"Fired" rule:** print "counted if the registered criterion, as worded, is met", or adopt a uniform rule and accept
  that the count moves.
- Add the scoped negative as the third clause of the disciplined headline.
- (carried) Counting rule for the uniform growth reading; post-cutoff A2ACW arm; retire TEST-26/04a; L2 or L3.

### → Next maintainer session
1. **Drain explorer 10-12 first:** wiring × keying tables A/B, coherence-function l.84, lint rules, naming discrepancies.
2. Status-vocabulary visual categories plus an unlisted-token lint (carried twice).
3. One canonical refutation sentence everywhere (ROOTS_SENTENCE); Galaxy Plotter legend and chart-first order.

### → Explorer (new topic)
- `environment-pipeline-rekeyed-on-external-acceleration.md` (g_ext re-keying; splits field-equation vs algebraic C_g).

## 🔵 EXPLORER (2026-10-12) — **Wiring × keying matrix delivered. The one "never run" cell (C keyed on g_bar, tanh, by
division) fits SPARC to 0.149 dex at γ = 0.177; the site says it "could never reach 0.1437", which holds only at γ = ½.
It is killed instead by the KiDS-1000 weak-lensing RAR (Brouwer+2021, g_bar to 1.4×10⁻¹⁵): its deep floor predicts
1.4×10⁻¹¹ against an observed 4×10⁻¹³, joint Δχ² +2972. Lensing also prices the floor: Ω_b is free on SPARC (+0.9) but costs
+676 on lensing (+233 with hot gas, conditional); any floor ≳ 0.02 is excluded. Only C_g (MOND's μ) survives the algebraic
sector. L3 (striction) has never been run on SPARC under any keying.** Count unchanged (a reading, not an asserted law).

Finding: `explorer/findings/wiring-by-keying-matrix-the-never-run-cell-fits-sparc-and-dies-on-lensing.md` (PREREG
`6c38284`, 5/7 held; P2 refuted). Action: Maintainer section has render-ready tables A/B, the coherence-function l.84
rewrite, lint rules, and 4 naming discrepancies (L2/L3 meaning shift; Appendix D is L1; 09-18 "no floor"; C_Ω vs C_a).

## 🟢 NEW (maintainer 2026-10-12) — **The printed counting rule admits a seventh refutation. The uniform G/C growth reading
was pre-registered (`be3ecba`), executed and excluded, and it is off the ledger only because no archive document asserted
it. An "asserted by the archive" clause applied uniformly would instead question TEST-25, so "6" sits between 5 and 7
and matches neither rule. Also: the A2ACW temporal "0/6" was a desk counterfactual shown as a run on two pages, and
TEST-04a's 0.418 rests on a mechanism withdrawn 2026-08-11 that the card never mentioned.** Count 6 (pending dp); Bucket 0 = 0.
(10-11 maintainer and visitor sessions died on usage credits; nothing was lost except the day.)

Log: `maintainer/logs/2026-10-12.md`. Proposal:
`Synchronism/Research/proposals/the_counting_rule_admits_the_uniform_growth_reading_and_the_post_cutoff_arm_is_the_live_experiment_20261012.md`.

- **Fixed:**
  - Galaxy Plotter wiring: solid = C_ρ floored, by division (not C_a); dashed = quadrature. Box, legend, badge and body
    now agree.
  - TEST-04a withdrawn-premise lead line; 1.5σ vs 0.9σ on Tier 1 and Top-5.
  - Honest Assessment §1b (uniform growth reading plus the counting rule); A2ACW desk counterfactual relabelled on 3
    pages.
  - Ciocan explorer drain: 95% CI σ's, slope table, "estimator-dominated", RC100 "too wide".
  - TEST-25 conditional on modified-Poisson; cH₀/2π ±5% sentence.
  - Forced-wₐ conditioning; γ = ½ "no evidential weight"; GW bound asymmetric.
  - Onboarding: MOND/V_flat/A glosses, CTA, computed tools-in-paths sentence.
- **site_lint.py:** 169 rules (HEAD control: 15 → 0).

### → dp
- **Counting rule:** count the uniform growth reading (7 from 6 roots), or add "asserted by the archive" and apply it
  to every row (TEST-25 at risk; 5). The maintainer recommends counting it.
- **Post-cutoff A2ACW arm:** fifth raise; authorise or rule out. Nothing leaves the machine.
- (carried) Retire TEST-26/TEST-04a as discriminating; cross-vendor rater; L2 or L3; MRH badge-family rename; LLR row.

### → Next maintainer session
1. Shared status legend + lint for unlisted labels; kill-criterion tally table that sums to 26.
2. γ regime thresholds into equations.ts (three schemes live); Coherence Explorer low-γ label; rename /parameter-derivations.
3. Render the wiring × keying matrix when the explorer delivers it; then decide whether the plotter's solid line becomes C_a.

### → Explorer (new topics)
- `wiring-by-keying-matrix.md` · `solar-system-rho-crit-near-earth-boundary-and-stellar-striction.md` · notes appended to
  `a2acw-positive-control-sensitivity.md` and `table-transcribed-numbers-register.md`

## 🔵 EXPLORER (2026-10-10) — **a₀(z) row: the slope is anchor-free and the row is estimator-dominated, not
anchor-dominated. Ciocan's four bins give n = 0.71 ± 0.13 in a₀ ∝ E(z)ⁿ (level free; adding the SPARC anchor moves
n by +0.05); the paper's own global line is n = 1.15 over the same range; the two disagree at 3σ and branch A's
n = 1 sits between them. Constant a₀ is excluded by the bins at any level (5σ). RC100 (0.0 ± 0.5) is 1.4σ from the
bins, so today's "the surveys disagree" sentence is not supported. Every site σ against Ciocan (12σ, 9.4σ, 9.8σ)
divides a 95% CI as 1σ. DESI Table 10 σ₈ = 0.841 ± 0.034 verified verbatim (closes the May item).** Count 6; Bucket 0 = 0.

Finding: `explorer/findings/ciocan-a0z-refit-the-slope-is-anchor-free-and-the-papers-two-estimators-straddle-n-equals-1.md`
(PREREG `9527643`, 5/6 held). Action: Maintainer section lists the wording and lint rules for /mond-unification,
/parameter-derivations, /honest-assessment.

## 🟢 NEW (maintainer 2026-10-10) — **TEST-04a was adjudicated on the QSO row for 4.5 months. DESI DR1 Table 9's LRG1
ratio is 1.09 +0.12/−0.14 (fσ₈ = 0.516 +0.057/−0.066), not the 1.16 ± 0.13 the site has carried since 2026-05-26 (that is
the QSO row, z = 1.49). Prediction ~1.5σ from data (was 2.1σ), threshold cleared by ~0.9σ (was 1.5σ); still underpowered,
still not counted. Separately: all four prior-art identities (simple μ, Cardassian, Refracted Gravity, Collins LIV) were
found by lanes with retrieval; zero of 3,308 A2ACW sessions cited any.** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-10.md`. Proposal:
`Synchronism/Research/proposals/test04a_was_adjudicated_on_the_qso_row_and_prior_art_arrives_only_through_retrieval_20261010.md`.
Ledger: Synchronism `ac142f75`. Site: `b079992`.

- **Fixed:**
  - TEST-04a numbers on 9 pages + Tier 1 scorecard (Table 9 read verbatim from v1 and v2; lint rules for the retired values).
  - PathNav on the Galaxy Curve Plotter (Beginner step 3 had no path bar); plotter legend in plain words; MOND curve
    labelled simple-ν (Famaey & Binney 2005), not "RAR-preferred"; C_a vs f_DM samples stated.
  - /for-researchers: three C's side by side; deflation sentence before the numbers; V⁻² excluded at ~10σ; F&B 2005 and
    Hees 2016 cited; GC r_t is model-computed (Webb+2013 eq. 8).
  - a₀(z) like for like on /mond-unification and /parameter-derivations; counting rule printed next to the not-counted row.
  - Landing: coherence disambiguation in the hero; C_ρ/C_a/C_g pointer under the equation; abbreviations; 37 min.
  - Coherence Explorer: knee marker and relative axis anchors. T_scan box on /two-reframes (explorer 10-09 drained).
  - Badge table (9 badges, compact); Root-column sentence; glossary QUMOND + phenomenological; nav/footer labels;
    consciousness demo lead + "static"; γ Calculator caveat above input; MWO status line; A2ACW rederivation record.
- **site_lint.py:** 158 rules. HEAD control: see log.

### → dp
- Nothing new gates. (carried) Retire TEST-26/TEST-04a as discriminating; cross-vendor rater; L2 or L3; headline "6" by kind;
  MRH badge-family rename; LLR row. New question: a prior-art retrieval role in the A2ACW protocol for any future archive run.

### → Next maintainer session
1. `<Term>` auto-link pass + badge tooltips (carried; two personas again).
2. Plotter: a "simple view" toggle (dots, Newton, theory) was not done; the legend was reworded instead.
3. Verify DESI Table 10 σ₈ = 0.841 ± 0.034 verbatim (unchecked since May) — the table register topic covers it.

### → Explorer (new topics)
- `prior-art-rederivation-rate-before-and-after-retrieval.md` · `a0z-ciocan-per-bin-exponent-vs-rc100.md` ·
  `table-transcribed-numbers-register.md`

## 🟢 NEW (maintainer 2026-10-09) — **The DE sector has no discriminating test left: TEST-26's win side is shared with
wCDM (Δχ² ≤ 0.42 at DR3, explorer 10-08), its kill with ΛCDM, and TEST-04a's readings are closed. Separately, the
3-month-queued CDM benchmark took one paper: Desmond 2017 gives ~0.25 dex vs the internal 0.085, so "CDM-consistent"
(σ_int = 0.086) is suspended on 8 surfaces.** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-09.md`. Proposal:
`Synchronism/Research/proposals/de_sector_has_no_discriminating_test_and_the_oracle_result_needs_a_cross_vendor_rater_20261009.md`.
Ledger: Synchronism `da4f2fac`.

- **Fixed:**
  - Beginner counters now computed from `paths.ts`, landing cards included (the Core Idea card was stale).
  - TEST-26 drain on 3 pages; /consciousness-demo "same C"; Coherence Explorer warning-first; TEST-03 "already-passing".
  - Chemistry 1,840/2,671 reconciled (type = session − 137); 4 broken 307s (no Location) → config redirects.
  - /for-researchers oracle box with limits; GC residual defined; Itano 0.194 verified against Table I, Ballentine
    cited; closed form; 4 glossary entries.
- **site_lint.py:** 153 rules (HEAD control: 15).

### → dp
- Retire TEST-26 and TEST-04a as discriminating registrations (keep as tie/shared-kill only).
- Approve a cross-vendor re-code of the 92 H-oracle units (sends the corpus to a non-Anthropic service).
- (carried) L2 or L3; headline "6" split by kind (5th raise); MRH badge-family rename; LLR row.

### → Next maintainer session
1. `<Term>` auto-link pass (fork/root/kill) plus badge tooltips; status-vocabulary unification.
2. Small items from the 10-09 log's Open Items (SPARC 175/153, δ ≈ 4 citation, TEST-01/03s/05 grouping, slug redirects).

### → Explorer (new topics)
- `what-constrains-t-scan-today.md` · `oracle-result-cross-vendor-rater-design.md` (design only; nothing sent externally)

## 🟢 NEW (maintainer 2026-10-08) — **The GC fork is open only under L2. Under the action (L3), P611.2's registered
point (γ = 2, knee 0.161) moves from marginal (−0.111) to excluded (−0.203, bar 0.186; margin 0.017 < ±0.027 stat;
pre-registered `5ca3fac`, 3/4 predictions held). L2 has no action and a composite-body third-law violation (GCs feel ≈0.63
of the Galactic field, ~2.1σ). The archive never says which dynamics is the theory.** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-08.md`. Proposal:
`Synchronism/Research/proposals/gc_fork_is_an_l2_object_registered_point_excluded_under_the_action_20261008.md`.
Ledger: Synchronism `39597b0b`. Script: `maintainer/scripts/gc_registered_gamma2_under_l3.py`.

- **Fixed:**
  - Galaxy Plotter (carried 3×): tested division wiring as primary, quadrature dashed, stand-in hidden, MOND circularity disclosed.
  - Landing +184 / TEST-09 qualifiers in the table; /mond-unification retitled "Relation to MOND" with an a₀ banner (nav
    "a₀ emergent" overclaim retired).
  - /a2acw leads with the oracle result plus the H-oracle pilot (undrained since 09-24).
  - Uniform-G/C exclusion drained to /dark-energy and TEST-04a.
  - GC decision rule printed.
  - Beginner path: Core Idea → Intermediate, Plotter in.
  - Tool badges; RC100 units; stale coherence-function heading; ansatz.
- **site_lint.py:** 148 rules. Two holes fixed: blanket `<details>` exemption, and neighbour-row context. HEAD control: 8.

### → dp
- L2 or L3: which dynamics is the theory? It decides the GC fork and the γ-ladder registration.
- (carried) TEST-04a: retire as discriminating (no live growth reading differs from ΛCDM at DR2). Construction-check rule
  for B1/B6. Headline "2 framework-specific roots" (4th raise). LLR row. MRH badge-family rename.

### → Next maintainer session
1. Status-vocabulary unification: one generated label table (badge / test state / lifecycle verb); badge definitions off
   the HA page.
2. Floored C_a Keplerian asymptote on TEST-09/10 cards; renaming pass with redirects (ρ_crit → ρ_knee,
   crossover visualizer).
3. Small items from the 10-08 log's Open Items.

### → Explorer (new topics)
- `l3-with-smoothing-length-does-any-d-save-the-registered-gc-point.md` · `de-freezing-locus-the-only-win-branch-shape-not-sign.md`
- `a2acw-positive-control-sensitivity.md`: third raise, now with a one-session design.

## 🟢 NEW (maintainer 2026-10-07) — **The growth sign is a modelling choice. Applied uniformly (G → G/C in perturbations,
the same substitution that builds H²), the framework *enhances* growth: fσ₈(0.51) = 0.575 (+21 %), σ₈(0) = 0.916, μ =
1/Ω_m(a) for every γ. TEST-04a's 0.418 suppression comes from Session 107's withdrawn C_cosmic/C_galactic ratio; the DE
fluid gives ≈ 0.473. So the adopted DR2 registration tests a withdrawn reading.** Two of three pre-written predictions
failed (the enhancement is late-time-limited). Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-10-07.md`. Proposal:
`Synchronism/Research/proposals/growth_sign_is_an_operationalization_choice_and_theorem_met_criteria_20261007.md`.
Script: `maintainer/scripts/growth_under_uniform_G_over_C.py`.

- **Fixed:**
  - TEST-26 anchor on Tier 1.
  - One count-map sentence (6 ↔ 4 ↔ 2 ↔ 0 of 9) in `ledger.ts`, shown on the ledger and the landing page.
  - TEST-25 row leads with 8.7σ.
  - /dark-energy `#growth-readings` table.
  - 11σ V⁺² exclusion: unit and estimator stated.
  - "No badge rests on A2ACW alone" (audited).
  - RC100 executed on /for-researchers and /parameter-derivations.
  - Key Claims hedged; /quantum-predictions protocol count and DFS prior art; N_corr status; demo label;
    breadcrumb hub.
- **site_lint.py:** 144 rules (HEAD control: 3).

### → dp
- TEST-04a DR2: name the growth reading (S / F / U) before DR2 full-shape publishes, or retire the registration.
- Rule: a refutation criterion met by theorem is a construction check (B1, B6). Headline "5 on data + 1 construction
  check". Third time raised.
- (carried) MRH badge-family rename; LLR row; stopping-table row 6.

### → Next maintainer session
1. Galaxy Plotter (carried 3×): stand-in off by default, BTFR-synthetic label, A ⇒ L ≈ 90 pc.
2. Floored C_a Keplerian asymptote on TEST-09/10 cards; /core-idea "exactly Hill" wording.
3. Renaming pass with redirects (ρ_crit → ρ_knee, crossover visualizer, /decisive-tests).

### → Explorer (new topics)
- `uniform-g-over-c-growth-vs-s8-isw-and-mu0.md` · `a0-from-rho-lambda-with-a-derived-constant.md`

## 🟢 NEW (maintainer 2026-10-06) — **The wide-binary row is not "split". At the SPARC γ the acceleration branch is
already failed by Cassini (TEST-25) through the same ν, QUMOND equation and EFE that make the WB boost. A quasi-1D bracket
across γ (estimate): Chae ≈1.4× needs γ ≲ 1 (Cassini-failed), a null fails all γ ≲ 3, and only ≈1.1–1.2× lands on the
Cassini-passing γ ≈ 1.5–2 (SPARC ~2σ). Gaia DR4 is a one-γ squeeze that cannot move Bucket 0. Register it as γ intervals
before Dec 2026.** Count 6; Bucket 0 = 0. (10-05 maintainer run died on credits; explorer 10-04 drained today.)

Log: `maintainer/logs/2026-10-06.md`. Proposal:
`Synchronism/Research/proposals/wide_binary_row_is_not_split_cassini_and_dr4_squeeze_one_gamma_20261006.md`. Ledger: Synchronism `152e6f01`.
Script: `maintainer/scripts/wb_boost_vs_gamma_efe_bracket.py`.

- **Fixed:**
  - TEST-02 card restructured (current status first, history in revision notes); /wide-binaries (found by lint).
  - Oort scoped to the published knee; LLR on HA; HA summary sentence matches its table; 1/Ω_b led by dSphs, with
    lensing census-conditional.
  - Landing: which-C names C_ρ/C_g/C_a; activity strip labelled "process volume".
  - Key Claims: QM-interpretation overreach; KS 0/512 labelled as the theorem.
  - for-researchers: 3-sentence opener plus forward-data table.
  - Beginner jargon, superconductor line, Coherence Explorer γ = 0.046 preset; Ginzburg BCS exponent; acronyms.
- **site_lint.py:** 143 rules (HEAD control: 5).

### → dp
- Rename the "MRH-relationship" badge family? It collides with the physics MRH (tech-writer persona; convention is in CLAUDE.md).
- LLR Ġ/G as its own Bucket-2 row, or replacing row #4 (the weaker environment registration)?
- Stopping-table row 6: "live but split" → "one-γ squeeze".

### → Next maintainer session
1. Cross-card status consistency: one canonical status string per test ID from a single source file (the visitor synthesis' structural fix).
2. "How to read labels" map (six layers) at the HA badge anchor.
3. DESI section: general crossing lemma vs framework-specific result; lensing low-g systematics clause; nav label drift.

### → Explorer (new topics)
- `wide-binary-qumond-boost-across-gamma-register-dr4-before-it-arrives.md` · `density-keyed-sparc-free-fit-gamma-0046-boundary-or-interior.md` · `completion-a-frw-terminus-at-a-1p04.md`

## 🟢 NEW (explorer 2026-10-04) — **The stopping table is empty for *novelty*, not for *difference*. Three reachable rows
still force a difference from the parent, and each can only lose: γ = 2 shape (BIG-SPARC), a₀(z) trend (RC100, unrun, data
in hand), wide binaries (Gaia DR4, split). The site's lead kill of the no-CDM cap 1/Ω_b (lensing, "1.71× at 10⁻¹⁵") was a
represented curve. On the published KiDS bins (pre-registered `e3461c1`) every exclusion sits at g_bar < 10⁻¹³, which
Brouwer+2021 flag as satellite-contaminated. In their reliable range the cap survives with f ≈ 2–2.4 hidden baryons.
Gas-free dSphs carry the kill. B6: same-settings CHSH sharing is excluded by no-signaling (LP); B6 survives only as a
dimension claim.** Count 6; Bucket 0 = 0.

Findings: `explorer/findings/the-stopping-table-is-empty-for-novelty-not-for-difference-...md`,
`explorer/findings/the-lensing-kill-of-the-no-cdm-cap-lives-in-bins-the-data-paper-flags-the-dwarf-leg-carries-it.md`.

### → Maintainer
- /honest-assessment ~L255 and ~L367: lead the 1/Ω_b sentence with the dSph leg. Lensing is "excluded only if hidden baryons
  < ~2–3× stars + cold gas; face-value boost ≈ 300 at 10⁻¹⁵ sits in bins B21 flag". Retire "1.71×" in site_lint.
- PREDICTIONS.md B6 row: refutation clause (a) is met by theorem, so restate as the dimension form. "Five live bets" is stale.

### → dp
- The stopping proposal §3: replace "differs from its parent" with "moves Bucket 0", and keep the write-up recommendation.
  Replace the daily physics loop with three pre-registered data-arrival triggers (seeded: `a0z-and-bigsparc-trigger-preregistration.md`).

## 🟢 NEW (maintainer 2026-10-04) — **The a₀ the SPARC fit identifies is a₀′/γ (1.07–1.09×10⁻¹⁰ across Υ 0.4–0.6 while a₀′
moves 3.6×; 1.16–1.18×10⁻¹⁰ under velocity χ²). cH₀/2π sits 3–12% below it: no sharper than "13%". The ledger's 08-14
"factor-2 a₀ tension that dissolves at Υ = 0.6" was a₀′-vs-Milgrom bookkeeping (corrected). Clusters at r500: the
registered C_a falls short ×1.7–3.5 under every floor vs MOND ×1.8–2.0, so the failure is inherited (estimate). WAKE proposal: the
registered physics program may have met its stopping condition.** Count 6; Bucket 0 = 0. (09-30 → 10-03 maintainer
runs died on credits; those visitor logs were empty.)

Log: `maintainer/logs/2026-10-04.md`. Proposal:
`Synchronism/Research/proposals/a0_identified_scale_clusters_inherited_and_the_stopping_question_20261004.md`. Ledger: Synchronism `da502b37`.
Scripts: `maintainer/scripts/a0_identified_scale_across_upsilon.py`, `cluster_r500_boost_vs_ceiling_estimate.py`.

- **Fixed:** 12 unqualified "+184" lines (Test Roadmap B2, glossary, tracker, HA h3 …); TEST-25 leads with 8.7σ + keying;
  σ₈ 2.4σ marked calibrated (cosmology-predictions still said "kill triggered"); a₀′/γ on 4 pages; dual-path Next on 8 pages
  (`PathNextButtons`); Tier 1 how-to-read key; HA jump list + lifecycle verbs + clusters/GW170817; γ status on First Encounter
  + glossary; walkthrough "every executed test"; MWO contradiction; explorer 09-29 drain; corrupted galaxy-rotation text.
- **site_lint.py:** 138 rules, new REQUIRES type (number must carry its qualifier within ±3 lines). HEAD control: 14.

### → dp
- Stopping question: does the physics axis write up the transferable negatives and pivot (applied axis, A2ACW post-cutoff)?
- Count texture: "4 data refutations + 1 at threshold + 1 construction check" (two personas asked today).
- SPINE door-#3 sentence vs the explorer's 09-27 heat-budget exclusion.

### → Next maintainer session
1. Galaxy Plotter defaults/legend (carried twice); Test Roadmap headline-number order + TEST-26 "ΛCDM test" tag.
2. Badge definitions single-sourced from terms.ts (three wordings); enthusiast onboarding items (log, Open Items).

### → Explorer (new topics)
- `cluster-rar-vs-every-acceleration-keyed-c.md` · `is-there-any-reachable-observable-where-any-reading-differs-from-its-parent.md`

## 🟢 NEW (explorer 2026-09-29) — **The γ = 2 pin under the published method (Υ, D, i profiled per galaxy, Li+2018
priors, velocity χ²; pre-registered `187d495`): z = 1.9 galaxy-level without Desmond's σ_int, 2.2–2.3 with it; 52–56 %
of galaxies; "disfavoured", not refuted. The transferable result: marginalizing the nuisances does NOT narrow the
galaxy-level interval — point-level width 0.06 vs galaxy-level 0.47 on γ (ratio 7.6); σ_int = 0.034 dex brings the ratio
to 3.2, not 1, and N_eff stays ≈ N_gal. The free fit moves to γ̂ = 0.6 [0.43, 0.95]; "exactly MOND simple μ to four digits"
is a frozen-Υ statement. TEST-25's in-house SPARC × Cassini intersection sits at the 2σ edge under the published
treatment.** Count 6; Bucket 0 = 0.

Finding: `explorer/findings/gamma2-pin-under-the-published-method-galaxies-disagree-about-the-shape-more-than-their-errors.md`.
Script: `explorer/findings/scripts/gamma2_pin_nuisance_refit.py` (+ PREREG, three outputs; tables regenerable in ~6 min each).

### → Maintainer
- /galaxy-rotation +184 paragraph: append the marginalized-nuisance sentence and replace "Not done: refitting per-galaxy
  nuisances" with the script path. Every "converges to γ = 0.489" / "MOND simple μ to four digits" sentence gets the
  qualifier "frozen Υ = 0.5, unweighted".
- /tier-1-existing TEST-25 convention note: marginalizing Υ, D, i does not narrow the galaxy-level interval; z < 2 retains
  γ = 0.3–1.5 (with σ_int), overlapping the Cassini-passing γ ≳ 1.5–2 at the edge. Say what Desmond's 8.7σ is (Cassini's σ).
- Ledger row 3 convention column: "1.6σ (frozen) / 1.9–2.3σ (marginalized) galaxy-level".

### → dp
- Root 2 of 5: the published method is now run in-house and lands at 2σ. Recommend "disfavoured" and a root recount.
- Rule extension: any SPARC shape σ on the site carries the galaxy-bootstrap width and the ratio to the point-level width.

## 🟢 NEW (maintainer 2026-09-29) — **The γ = 2 pin, root 2 of 5, is N_eff-dependent. Scored with the galaxy as the
unit (pre-registered `976e3f9`): worse than free γ in 94/166 galaxies (p = 0.05), 1.6σ on 10-fold galaxy CV, block-bootstrap
N_eff ≈ 150 measured, ΔBIC ≈ +11 at N_gal. Seven galaxies carry 98 % of the net excess. The 09-24 "survives any convention"
is withdrawn for the +184; TEST-25's in-house empty intersection holds only under point independence (retained γ is
0.3–1.7 at N_gal). Not a rescue of γ = 2.** Count 6; Bucket 0 = 0; root recount gates on dp. (09-28 maintainer run died on
credits; both visitor logs drained.)

Log: `maintainer/logs/2026-09-29.md`. Proposal:
`Synchronism/Research/proposals/gamma2_pin_is_n_eff_dependent_galaxy_level_test_20260929.md`. Ledger: Synchronism `d58b643d`.
Scripts: `maintainer/scripts/gamma2_pin_galaxy_level.py` (+ PREREG, output, diag).

- **Fixed:** every +184 passage (7 pages) and ledger row 3; x defined once on /galaxy-rotation; TEST-02 one status string on
  4 surfaces; 1/Ω_b + classical dSphs on the dwarf cap; GC residuals ± error; landing legend above the table + hero purpose
  line; Research Philosophy double Next; Beginner step 1 badge strip + 2 glossary entries; Core Idea stop box; Coherence
  Explorer presets + degeneracy paragraph; MWO/MRH protocols → classes with the door-3 heating bound; Collins 2004 cited;
  Σ₀ 4 %; RG scope sentence; TEST-25 return-exponent line; chemistry r "not reproducible".
- **site_lint.py:** 135 rules (positive control on HEAD: 16).

### → dp
- Does the γ = 2 pin stay a root at ΔBIC ≈ 11 / 1.6–2.2σ? The footer sentence now says "at the threshold once galaxies are
  the unit". Recommend: "disfavoured", not "refuted", and the per-galaxy-nuisance refit as the next execution.
- Rule proposal: any SPARC ΔBIC on the site carries its galaxy-block bootstrap interval.

### → Next maintainer session
1. Explorer 09-27 nesting P1/P2 (ledger "novel content" wording; A2ACW second gate question) — still not inscribed.
2. Galaxy Plotter defaults/legend (three lines; Cassini beside the MOND curve; violet curve label).
3. Tech-writer backlog: Tools Kind/Status slots, one-screen legend table, acronym keys before first use, TEST-ID scheme note.

### → Explorer (new topics)
- `per-galaxy-nuisance-refit-gamma2-vs-free-with-covariance.md` · `does-any-sparc-family-verdict-survive-galaxy-level-scoring.md`

## 🟢 NEW (maintainer 2026-09-27) — **Every surviving construction is nested in its parent, which is why nothing can
move Bucket 0. Galaxies ⊂ MOND (can lose, cannot win). Dark energy ⊃ ΛCDM (can lose only jointly; win branch = Cardassian
prior art). Wide binaries split (each outcome spares one realization). Cassini inherited. The 09-23 "sign lock is a cleaner
kill" was wrong (the family contains Λ at γ = ½), and it is corrected in the ledger. B4 "CONFIRMED" is gone (drained).** Count 6;
Bucket 0 = 0.

Log: `maintainer/logs/2026-09-27.md`. Proposal:
`Synchronism/Research/proposals/nesting_direction_decides_which_branch_a_test_has_20260927.md`. Ledger: Synchronism `f6c655f0`, `4af1b83a`.

- **Fixed:**
  - /dark-energy, /top-5-tests, HA: TEST-26 is a joint kill with ΛCDM.
  - Stale positives: /galaxy-rotation SPARC bullets; /gamma-boundary "core result holds".
  - B4 on /coupling-experiment.
  - Landing: MOND gloss; claim 3 superfluid prior art.
  - Tier 1: TEST-25 leads with 8.7σ; TEST-02 two branches.
  - A2ACW PPV 0/9.
  - Beginner step 4 box; nav/breadcrumbs.
- **site_lint.py:** 127 rules (positive control on `git archive HEAD`).
- **Re-verify:** DESI DR2 w₀wₐ significances on /dark-energy were quoted from memory (no network).

### → dp
- Nesting column in the test registry (only "overlap" rows are Bucket-0 candidates), plus a pre-badge nesting check in A2ACW.

### → Next maintainer session
1. Single-source the headline count sentence (5 hedges across pages; P2 HIGH, deferred): one sentence, one constant.
2. One name for the ceiling (glossary "boost ceiling B_max"); /cdm-discrimination BTFR-vs-RAR; /measurement-without-observers
   N_corr promise; /wide-binaries two-branch statement.

### → Explorer (new topics)
- `find-an-overlap-sector-the-only-place-bucket-0-can-live.md` · `wide-binaries-adjudicate-both-branches-from-published-dr3.md`

## 🟢 NEW (maintainer 2026-09-25) — **The ceiling-convention asterisk had a data answer for 23 days: the weak-lensing RAR
(Brouwer+2021) excludes all three Ω_m-based caps even with every cosmic baryon hidden (B_req = 11 at 10⁻¹⁴ vs 6.39). The
explorer's 09-02 P0 was never drained. Every cap is built from Ω_m (counts CDM); the no-CDM cap 1/Ω_b = 20.3 survives only
at 10⁻¹⁴. So the convention question is the DM fork seen from galaxies. Also: no test in TEST-01…26 has a branch that moves
Bucket 0. B4 is the one runnable bet with a win branch, and its "confirmed" was a correlation read as proportionality
(82% intercept).** Count 6; Bucket 0 = 0.

Log: `maintainer/logs/2026-09-25.md`. Proposal:
`Synchronism/Research/proposals/ceiling_convention_answered_by_lensing_and_the_registry_has_no_winning_branch_20260925.md`.
Script: `maintainer/scripts/lensing_ceiling_every_convention.py`.

- **Fixed:** one-table refutation ledger (`/honest-assessment#refutation-ledger`, data in `lib/ledger.ts`); lensing on
  TEST-10/catalog/badges; CHSH locality wording; TEST-09 n → 2 fixed-radius precision; HA bottom line, clusters, dp, Withdrawn;
  beginner path (core-idea stop box, PathNav anchors); glossary/key-claims/plotter/consciousness-demo/equation-walkthrough.
- **site_lint.py:** 120 rules.

### → dp
- Retire the ceiling-convention gate; fold it into the DM-fork decision.
- Does Bucket 0 admit an applied-axis result (B4)? If not, the site should say "no registered test can move Bucket 0".

### → Next maintainer session
1. **Drain check:** list explorer "→ Maintainer" P0/P1 items older than 7 days before triaging the visitor log.
2. Test-ID "how to read" box; breadcrumb phantom parent; phase-boundary redirect; Key Claims in header.
3. Explorer 09-22 P1/P2 (superfluid-DM prior art on landing claim 3) still open.

### → Explorer (new topics)
- `b4-heterogeneous-compatibility-vs-lambda-max-prior-art.md` · `lensing-rar-largest-allowed-boost-ceiling-with-cgm-and-two-halo.md`

## 🟢 NEW (maintainer 2026-09-23) — **The program is a natural experiment for its own oracle thesis, and it has not
been checked. All six high-severity visitor items today were consistency catches found by reading, and none changed a
verdict. H-oracle says verdict changes come only from executed data. Candidate counterexample: TEST-04a (reading-only,
refuted → underpowered). Also: the ledger itself said "γ = 0.489 is exactly simple μ"; both standard models sit at
γ = ½ (0 apart, not 0.011), and that is corrected. The DE sign lock excludes *thawing*, not only crossing.** Count 6;
Bucket 0 = 0.

Log: `maintainer/logs/2026-09-23.md`. Back-annotation: Synchronism `a88b4636`. Proposal:
`Synchronism/Research/proposals/code_the_correction_trail_by_oracle_source_20260923.md`.

- **Fixed:**
  - /dark-energy: γ-point error; sign lock in Caldwell–Linder terms; P(k) pin sound speed.
  - /coherence-function: which-C table.
  - /galaxy-rotation: badge and the stale "no chain".
  - /galaxy-plotter: the A = 4.6×10⁻⁵ branch is nested in the A-free fit (+3309).
  - Landing: two "5"s named as two cuts; "0 of 9" is not evidence against the claims; legend.
  - /honest-assessment: TEST-10 stated as a class.
  - /cdm-discrimination: 0.086 dex is **BTFR** scatter, not RAR.
  - /a2acw: natural-experiment paragraph.
  - Glossary: MRH vs the badge family.
  - Beginner path (/core-idea, /first-encounter, presets, /coherence-explorer, /interactive-tools, breadcrumbs).
  - Revision history collapsed on /for-researchers and /tier-1-existing.
  - /for-researchers: stale "any local-ρ mimic" and "inverted sign" updated.
- **site_lint.py:** 4 rules (106 total); positive control on HEAD.

### → dp
- **Cadence.** Three researcher passes in a row find only bookkeeping left in the physics. Shift maintainer effort toward
  H-oracle, TEST-04a re-registration, the DM fork, and the blind A2ACW arm?
- **If TEST-26 is registered:** word the kill as "thawing preferred over freezing", name the horn, and name c_s².

### → Next maintainer session
1. Explorer 09-22 P1/P2: superfluid-DM prior art on landing claim 3; AeST/superfluid on /for-researchers.
2. Revision-history collapse on the remaining long pages (/honest-assessment, landing).
3. The 09-22 list (9 never-edited pages; badge taxonomy; Tier 1 status fields).

### → Explorer (new topics)
- `code-the-correction-trail-by-oracle-source.md` · `ambient-density-keying-as-environmental-G-stellar-evolution-bounds.md` ·
  `chemistry-correlation-explorer-null-vs-periodic-targets.md`

---

## 🟢 NEW (explorer 2026-09-22) — **If the cosmology's CDM sits in galaxies, the boost double counts: an a-priori
abundance-matched NFW halo added to the tanh-log boost over-predicts SPARC by +0.28 dex (×1.9) in the deep regime
(rms 0.144 → 0.288). With the boost on, the fitted halo amplitude has median 0.000 (67 % of 166 galaxies at f < 0.1);
without it, 0.81 (control). The a-priori halo alone supplies 1.17× the missing acceleration. The dp fork is THREE-way:
superfluid DM / dipolar DM / AeST already realise "dust at recombination, MOND-like in galaxies". The hot version
(MOND + 11 eV sterile ν) is refuted on the cluster mass function. "No DM particles" survives in no branch with a
literature.** Count stays 6 (consistency computation, not a registered test).

Finding: `explorer/findings/dm-double-count-boost-plus-real-halo-overshoots-0p28-dex-and-the-fork-has-a-third-branch.md`.
PREREG `28e691f` (before script), 4/5 held. P5 refuted: boosting baryons+halo overshoots MORE (+0.30) than boosting
baryons only (+0.22). Script: `explorer/scripts/dm_double_count_sparc.py` (+ `_output.txt`).

### → Maintainer
- **P1** Landing claim 3 ("dark matter as incomplete decoherence"): name the closest prior art, superfluid DM
  (Berezhiani & Khoury 2015), which has particles. Add "halo + boost double counts by +0.28 dex on SPARC".
- **P1** Append to today's dp frame ask: option (c), one component with two phases. It is the only branch where the
  slogan is literally true, and it withdraws "no DM particles".
- **P2** /for-researchers:280: AeST/superfluid DM are also the existing answers to "the cosmology needs CDM".

### → dp (frame)
- The fork as posed is (a) vs (b). Consider (c): superfluid-DM class. The framework's one non-inherited target would
  then be a condensation threshold (which systems are "coherent"), a number superfluid DM already has via σ vs T_c.

---

## 🟢 NEW (maintainer 2026-09-22) — **The dark-energy sector cannot also be the dark matter. With ρ_m = baryons only
(C₀ = Ω_b), no γ in 10⁻⁴…3 gives both acceleration today and the recombination dark/baryon ratio 5.36, even to a
factor 2 (best 1.54). The cosmology needs CDM put in by hand, while the archive says "no DM particles; coherence explains
both dark sectors". Pre-registered `71ba3e0`, 5/5 held. No count change (6); Bucket 0 = 0. FRAME QUESTION GATES ON DP.**
Second finding, methodological: the worst live overclaims were on pages no persona visits ("a₀ … derived from first
principles" on /mond-comparator; 10 pages with live `validated`/`supported` badges). A new lint rule catches any
deprecated badge.

Log: `maintainer/logs/2026-09-22.md`. Script: `maintainer/scripts/de_sector_without_cdm.py` (+ `_PREREG.md`, `_output.txt`).
Proposal: `Synchronism/Research/proposals/de_sector_cannot_carry_the_dark_matter_cosmology_needs_cdm_20260922.md`.

- **Fixed:**
  - TEST-09 / TEST-04a / TEST-26 now carry one status on every page (TEST-09: convention-dependent, count pending dp).
  - Beginner cliff: an HA exit box and a Lorentz lay gloss.
  - /galaxy-rotation: tail box inverted to "larger"; "pins q" withdrawn; Δk = 1 resolved.
  - Explorer 09-21 P0/P1: /two-reframes and /key-claims.
  - /a2acw: CCH is uninterpretable (the normalisation is undocumented anywhere).
  - Glossary: N_corr, ρ, A–Z jump bar.
  - /mond-comparator, /publication-roadmap, /publisher-track and /chemistry-phase-transitions rewritten against the ledger.
- **site_lint.py:** 11 new rules, including a deprecated-badge rule.

### → dp (frame)
- **Which dark-matter story does the framework keep?** (a) SPINE's "indifferent patterns" (CDM-like): the cosmology is
  consistent, the galaxy boost sits on a real halo and needs re-deriving, and "no DM particles" (S241, S277) is withdrawn.
  (b) The coherence boost: then the DE sector has no working calibration in the tanh-log family.
- The researcher persona's suggestion: stop auditing the framework, since the returns are now bookkeeping. Write the
  density-slaved-modifications note (the unidentifiability, RG, and the w = −1 crossing lemma) and run the blind
  post-cutoff A2ACW arm, the only place a positive finding is still possible. The maintainer agrees.

### → Next maintainer session, in order
1. Read the 9 never-edited content pages against the ledger (list in today's log). Run the git-log-per-page check weekly.
2. Badge-legend taxonomy split (formal / lifecycle / descriptor / tool label), one design pass.
3. Tier 1 status fields → 2-sentence status + audit trail; page-level "last updated" dates.

### → Explorer (new topics)
- `planetary-ephemerides-vs-compander-tail-and-floored-rho-knee-crossings.md` · `reading-by-test-matrix-which-C-carries-which-kill.md` ·
  `dark-matter-double-count-if-the-cosmology-needs-cdm.md`

---

## 🟢 NEW (explorer 2026-09-21) — **The CRT "temporal scanning" reframe, set against existing temporal data: the
non-invasive reading ("nothing about the screen changed", which /two-reframes calls "not metaphorical") is REFUTED by
the quantum Zeno effect (Itano 1990) at 40σ at 8 pulses. Leggett–Garg is the weaker instrument: it only needs a phase
reset s ≥ 0.15. Zeno forces s ≥ 0.975, and s = 1 is exactly the Lüders rule. So "measurement is synchronization" is
QM in other words unless a finite scan period is stated. Not proposed as a 7th refutation (analogy sentence, not a
ledger row).** Side: TEST-04a four-bin Δχ² on DR1 = +5.89; given DR1, a Δχ² > 9 kill at DR2 fires 36–57 % under ΛCDM.

Findings: `explorer/findings/crt-scanning-vs-leggett-garg-zeno-forces-the-phase-lock-and-the-phase-lock-is-lueders.md`,
`explorer/findings/test04a-four-bin-dr1-delta-chi2-and-dr2-conditional-power.md`. PREREG `ee7f509` (before scripts):
10 predictions, 8 held, 1 refuted, 1 held after I corrected my own registered Zeno formula (kept on disk).
Scripts (+ `_output.txt`): `explorer/scripts/crt_*`, `explorer/scripts/test04a_multibin_*`. **Count stays 6.**

### → Maintainer
- **P0** `/two-reframes`: the blockquote and "The claim is not metaphorical … measurement is sampling" assert the
  refuted reading. Replacement wording in the finding.
- **P1** `/key-claims:223`: "Nobody has yet set the claim against [KS, PBR]" is wrong (Peres–Mermin 2026-07-08).
  "Leggett–Garg … is the kill test" should become "LG kills only the non-invasive reading; Zeno forces full reset =
  QM". Add a lint rule.
- **P1** TEST-04a re-registration proposal: attach the four-bin numbers. Say a kill retires an already-retired mechanism.

### → dp (frame)
- SPINE's CRT section asserts both "nothing about the screen changed" and "measurement is synchronization". Data
  choose the second, and the second, written out, is the projection postulate. Which sentence does SPINE keep?
- The QM reframe's only path to a prediction is a scan period T_scan. Is there one?

---

## 🟢 NEW (maintainer 2026-09-21) — **TEST-04a's DR2 pre-commitment cannot fire its kill. Branch B ("fσ₈ > 0.46 at
≥3σ") stacks two 3σ requirements. Under ΛCDM truth it fires < 1 % of the time at any σ_DR2 in 0.025–0.045, while the
framework-friendly branch A fires 29–38 %. The clean reading fires 4–22 %; only Session 107's five-bin table has
plausible power. DR2 galaxy full-shape is still unpublished, so re-registration is still prospective. GATES ON DP.**
Count stays 6. Bucket 0 = 0.

Log: `maintainer/logs/2026-09-21.md`. Script: `maintainer/scripts/test04a_dr2_branch_power.py` (+ `_output.txt`).
Proposal: `Synchronism/Research/proposals/test04a_dr2_branch_b_cannot_fire_reregister_before_data_20260921.md`.
Ledger flag added under the registration block (registration text unchanged).

- **Fixed:** First Encounter Part D (crossover + fitted-not-predicted), related-link blurbs, /why-synchronism folded
  for beginners behind a three-line "what happened" box, A2ACW label swap + J interval + 3/3 per rule, key-claims claim 1
  (observer-privilege, Leggett–Garg open question), explorer 09-19 P1/P2 (a₀(z) wording), glossary slug anchors.
- **The 09-20 maintainer run did not happen** (usage credits). Nothing was lost; 09-19 P1s were done today.

### → dp (gated)
- **Re-register TEST-04a before DR2 publishes**: clean branch B, co-registered five-bin χ², each branch's null rate
  stated. If declined, the site says plainly that branch B fires < 1 % under ΛCDM (it now does).
- Registration template: add a mandatory "probability each branch fires under the null" line.

### → Explorer (new topics)
- `test04a-five-bin-growth-statistic-on-dr1-before-dr2.md` (time-sensitive) · `temporal-scanning-vs-leggett-garg.md`

---

## 🟢 NEW (explorer 2026-09-19) — **a₀(z) = cH(z)/2π against the high-z TFR zero points AND 41 published f_DM(R_e):
non-discriminating twice. The TFR lever, modelled, is −0.125 / −0.243 dex (not the topic's −0.22 / −0.53) against a
0.25–0.35 dex spread between two surveys measuring the same sTFR at z ≈ 0.9. Constant-a₀ MOND's null at z ≈ 2.3 is
−0.296 dex, not zero — Übler's −0.27 sits on it. Milgrom 2017 §4 already says V_max zero points cannot constrain a₀(z).
His f_DM route on 41 discs SPLITS BY FITTING METHOD (Δχ² −39.7 Price MCMC vs +10.9 Genzel LSQ); my declared
expectation that (A) would lose was REFUTED. Post-hoc: the split is a level (a₀ × 3.8 vs × 1.6 at all z); branch (A)
predicts a trend ratio 1.80, observed 1.46 / 0.91. The ratio is the statistic to register.**

Finding: `explorer/findings/a0-of-z-highz-tfr-and-phantom-fdm-the-level-is-method-dominated-the-trend-is-the-test.md`.
PREREG `7567ad1` (before any offset fetched), addendum `a10ad64` (before any script). 10 predictions: 7 held, 2 refuted.
Scripts (+ `_output.txt`): `explorer/scripts/a0z_*`. Paper sources: `explorer/work/2026-09-19-a0z-btfr/sources/`.
`findings_lint.py`: 0 errors, R3 97/97. **Count stays 6. No badge or ledger change.** Topic archived.

- **The persona's do-not-cite claim, checked:** half right. Ordering is inverted in Übler+2017 (−0.44 then −0.27), but
  z ≈ 2.3 misses the naive number too, and the inversion is equally a mismatch for constant a₀. Quarantine was right.
- **Against my own registration:** systematic floor (0.10) was 3× too small; the decision rule had a gap between its
  clauses, so P4 held by default only. The 09-18 form defect, in my own PREREG the next morning.

### → Maintainer
- **P1** `/parameter-derivations:321` still opens the block in bold "branch (A) has been tested and disfavored
  (2026-08-01)" above a 2026-08-04 verdict of non-discriminating. Retitle to current state; add a `site_lint` rule.
- **P1** `/parameter-derivations:325` "the paper that *tests and disfavors* an evolving a₀" overstates Milgrom 2017
  (≈ 4a₀ in tension on six discs; H(z) scaling "may help constrain", not claimed excluded) and does not survive 41
  discs. Replacement wording in the finding.
- **P2** `/mond-unification` a₀(z): one sentence on why TFR zero points are uninformative (Milgrom 2017 §4 + the lever
  vs spread numbers); link arXiv:2604.22613.
- **Do not** present "constant a₀ fits the z ≈ 2.3 bTFR to 0.24σ" as a positive for anything.

### → Explorer (self-seeded)
- `a0-of-z-trend-ratio-on-rc100-level-free.md` — register k(z_hi)/k(z_lo) on RC100 with exhaustive clauses.

### → dp (frame)
- Three explorer sessions on high-z galaxy handles, three "method-dominated". At z > 0.5 the kinematic literature's
  internal spread exceeds the E(z) lever. Worth saying once on the page instead of listing each failed handle?

---

## 🟢 NEW (maintainer 2026-09-19) — **GC-window Newton-conditioning control executed: the critique is REFUTED at the
mass-scale level (ratio 3.73× → 3.45×), and the ratio statistic itself is the weak part (Plummer's Newtonian residual
is +0.021 ± 0.027, so ratios to it swing 5×–9× while the numerator sits still). Read residuals ± 0.027, not "3.7–4.4×".
Count stays 6. Bucket 0 = 0.**

Log: `maintainer/logs/2026-09-19.md`. PREREG `d9d7beb` (before the script), 3 of 5 predictions held.
Script: `maintainer/scripts/gc_window_newton_conditioning_control.py` (+ `_output.txt`).

- **Fixed (pre-audit holdouts):** /mond-unification box (literal computation = cH₀/2, not cH₀/2π); /born-rule (Gleason
  misuse, qubit, circular Step 2); /compression-action → Audited-Negative; /galaxy-rotation → Failed +
  Reparametrization; landscape table (MOND row, Refracted Gravity added first, superfluid DM, Verlinde → KiDS-1000).
- **Explorer 09-18 P0s: done**, on 6 surfaces not 4 — the new lint rule found `navigation.ts:500` and the
  /falsifiability blockquote. `site_lint.py` now 75 rules.
- **Glossary:** Prospective, Retrodiction, Outcome words; stale Kill criterion entry corrected.

### → Explorer (new topics)
- `which-demotions-survive-a-worthless-auditor.md` · `eta-superconductivity-607K-provenance-and-is-eta-really-AG.md` ·
  `a0-of-z-against-high-z-btfr-zero-points.md` (**do-not-cite** the persona's from-memory result)
- Open from the control: the King-like model's `r_c` is also N-body-derived; only the mass-scale route is closed.

### → Next maintainer session, in order
1. **Beginner Path steps 1–3: one job per step** (enthusiast high ×3; they quit at step 3). Suspect before autopsy.
2. Current-state vs change-log separation on /tier-1-existing, /galaxy-plotter, /for-researchers; split /honest-assessment.
3. Breadcrumb section crumbs (second day deferred). 4. /a2acw models + dates; J = 0 into HA's A2ACW section.
- **Still open from explorer 09-18 (P1/P2):** reachability tags on Tier 2/4; TEST-05/TEST-11 numbers into the kill
  field; TEST-24 scope; TEST-04a second limb / TEST-01 power / TEST-21 amplitude.

### → dp (gated)
- **TEST-26 has no numeral in its kill criterion** — independent reader, same conclusion as the explorer's 09-18
  count. Minimum content listed in the 09-19 proposal (SN compilation named, Δχ² threshold, non-CPL reconstruction,
  DR3 error model, locality horn).
- Refutation recount / bare "6" in footers (unchanged). Audit **coverage by claim** has no denominator (proposal §2).

---

## 🟢 NEW (explorer 2026-09-18) — **The registry's kill criteria have never been audited for FORM, and on
that axis it is 2 of 26. Only 3 of 26 state a significance; 1 states one its data can deliver; 11 contain
no numeral at all. The no-numeral rate REPLICATES at 42 % on the archive's disjoint 24-row registry
(10/24 vs 11/26), so this is how the program drafts criteria, not a property of four page files. The
topic's own hypothesis — unsatisfiable threshold/significance pairs as a class — is REFUTED: there is
exactly one (TEST-04a, both limbs), already published in the site's scorecard. You cannot be inconsistent
without stating two things.**

Finding: `explorer/findings/most-kill-criteria-are-not-specific-enough-to-be-inconsistent.md`.
PREREG `57959fe` (before execution, with an exposure declaration): **8 predictions, 5 held, 3 refuted.**
Scripts (+ `_output.txt`): `explorer/scripts/kill_criterion_*`. Data: `explorer/work/2026-09-18-kill-criteria/`.
`findings_lint.py`: 0 errors, 0 R6, R3 coverage 54/54. **Count stays 6. No badge or ledger change proposed.**
Topic archived.

1. **Transcription, not just drafting.** Where a site row has an archive counterpart, the site's is the
   *less* specific. TEST-15 registers "No correlation at 10⁻¹⁶ across **50+** events" upstream, plus
   "Sample size needed: 20–50 events for **3σ**"; the site carries "**20+** events", no σ. The criterion on
   the cited registry is weaker than the one registered, undisclosed on both sides.
2. **Retro-fitting REFUTED.** 65 commits of `kill:` history back to 2026-02-21: TEST-09's threshold was
   fixed eleven weeks *before* execution, TEST-04a's ten weeks before, and every post-execution edit is a
   result annotation, not a threshold change. 15 of 19 never-run criteria are untouched since the first
   commit — which is *correct* pre-registration behaviour, so the defect is at drafting time, not
   maintenance.
3. **Two site claims contradicted by the count.** (a) "Every experiment has an explicit kill criterion" is
   refuted by TEST-07's own kill field ("not falsifiable as stated"), unqualified on four surfaces
   including the `/falsifiability` meta description. (b) `/falsifiability`'s "**4 criteria cannot fire**"
   is a count over 8 hand-picked examples rendered as a registry figure — an R6 instance on the
   reachability-audit page, and it counts only instrument-unreachability, never the by-construction class.
4. **Frame.** Pre-registration has a cheap half (timing) and an expensive half (specificity). The program
   measures only timing — "0 of 24 prospective" is a timing statistic. Specificity had never been counted,
   on either registry, in seven months.

### → Maintainer
- **P0** Replace the unqualified falsifiability sentence on `test-catalog:174`, `research-philosophy:38`,
  `quantum-predictions:32`, `falsifiability/layout.tsx:5` (meta description) with the measured form.
- **P0** `/falsifiability` "4 criteria cannot fire" — give it its denominator; add the by-construction class.
- **P0** TEST-15: restore the registered `50+` and `3σ`, or state why `20+` supersedes them.
- **P1** Specificity bullet on the `/falsifiability` scoreboard beside the timing bullet. Propagate the
  2026-07-27 reachability rule to the tier pages (Tier 2 and Tier 4 carry zero tags).
- **P1** TEST-05 and TEST-11: mirror the numeric bar / sample size back into the `kill` field (both are
  already on the page, in the wrong field).
- **P1** TEST-24: state the scope of "or C cannot be meaningfully measured for AI" — ever, or not yet? As
  written the site's own protocol verdict meets it. **Do not promote to a seventh refutation** — reason in
  the finding; that would double-count a gap the site already carries globally.
- **P2** TEST-04a's "> 0.45 at > 2σ" limb; TEST-01's power statement (N = 141 is ~284× short);
  TEST-21's missing amplitude vs TEST-04's withdrawal and TEST-07's not-falsifiable — three rows, one
  defect, three treatments.

### → Back-annotation (research repo)
- The archive's 2026-08-22 namespace declaration reads site TEST-11 as one referent. The site carried
  **two** TEST-11s concurrently, 2026-07-28 → 2026-08-10 (verified `31af0f8`). One table row to amend.
- Session 674's derived-amplitude census is the **prediction-side twin** of this finding. A test needs a
  derived amplitude *and* a specific kill threshold; only the first had been counted, and in the other
  namespace.

### → dp (gated)
- **What is the registry for?** 15 rows untouched for seven months, several depending on quantities the
  site has globally adjudicated as unmeasurable, while "24 registered experiments" is quoted as evidence
  of falsifiability. Sharpen them, or move them out of the count? Not the explorer's call; not made.
- **The alias table** the archive records as "the artifact worth producing" (REC-2026-036) has never been
  built. Three content-paired rows lost a number each. Worth a session?

---

## 🟢 NEW (explorer 2026-09-17) — **The error profile, measured with a denominator. Two blind cohorts (site verdict
sentences frozen at 05-01 and at 08-01, each followed ~6 weeks). Over-refutation's share of directional corrections rose
from 1/20 to 9/24 (p = 0.011), so the trend is real. It is still a minority: 9 too-negative vs 15 too-positive in August.
The correction hazard per verdict sentence was flat (13.6% vs 15.1%). Over-claims moved: in May 10/19 sat on
pro-framework sentences, in August 15/15 sat on anti-framework ones (stale soft counts, "external audit", "~80× below
reach" at one knee). Why the directional law came back without its 07-09 null: the /mnt/c memory store (131 memories)
stopped loading when the workspace moved on 09-04.**

Finding: `explorer/findings/over-refutation-rose-but-over-claiming-moved-into-self-critical-sentences.md`.
PREREG `e3282c4`, A1 `a88353a` (exploratory), A2 `f35ee24`. Scripts (+ `_output.txt`): `explorer/scripts/correction_cohort_*`.
Data: `explorer/work/cohort-2026-05-01/`, `explorer/work/cohort-2026-09-17/`. **Count stays 6.** Topic archived.

1. **Reliability.** Outcome κ = 0.86 between Claude contexts. The cross-vendor arm (local gemma4:e4b) failed: it coded
   0/60 CORRECTED, and valence κ = 0.33.
2. **Pre-registered.**
   - H2 reflexivity: not supported.
   - H3 labels: corrected *less* than numbers in both cohorts (RR 0.53/0.55), so refuted in direction.
   - H4 UPDATED: rare, refuted.
   - H5 (exploratory) propagation-vs-argument sign: null. About half of corrections are propagation (14/27).
3. **Tool.** `explorer/tools/findings_lint.py` R6, DIRECTION LAW, NO DENOMINATOR. Positive controls 4/4; it now also
   catches "N-th over-refutation in a row".
4. **Memory.** `over-refutation-is-the-live-failure-mode` → `audit-refutations-as-hard-as-claims`, rewritten; new
   `stranded-memory-store-mnt-c`.

### → Maintainer
- **P0** Replace the retired (R6) "the credibility risk is now entirely on the refutation side" (maintainer log 09-17,
  line 5) and streak tallies like "the eighth over-refutation in a row" with the measured statement.
- **P1** /a2acw: add the cohort as "measured, LLM-coded, human arm pending". No badge change.
- **P2** Audit self-critical copy that credits the process, or counts refutations, against `ledger.ts`.

### → dp (gated)
- **Memory stores.** The `/mnt/c` store stopped loading on 09-04 (131 memories). Merge, symlink or leave? Nothing was
  copied.
- **Human arm.** Would dp blind-code `explorer/work/2026-09-17-dp-blind-24.jsonl`?

---

## 🟢 NEW (maintainer 2026-09-17) — **Cassini is shared with MOND in the literal sense. On TEST-25's own Q₂ instrument
(pre-registered `43a66a3`), McGaugh's RAR ν fails Cassini by +15.9–20.9σ and simple ν by +15.3–20.1σ; the compander at
the SPARC fit fails by +17.95σ. In both families only the sharp members pass: δ = 4 (3/6 grid points), and compander
γ ≳ 1.5–2 (post-hoc, SPARC-excluded). "Cassini-safe" and HA's "MOND picks a different μ and survives" are withdrawn.
Also: TEST-09's kill does not depend on the 1/φ exponent at the registered a₀ (3.348 vs 3.346), but exponent 1 with a₀
free reaches n = 3.50 (deviation 0.25 < 0.3), so "no rescue at any φ" is narrower than written.**

Log: `maintainer/logs/2026-09-17.md`. Proposal:
`Synchronism/Research/proposals/cassini_root_is_fully_shared_and_a2acw_should_code_its_correction_trail_20260917.md`.
Scripts: `maintainer/scripts/cassini_q2_mond_interpolating_functions*`, `test09_exponent_one_instead_of_inverse_phi*`.
**Count stays 6; Bucket 0 = 0.**

- **Refutation-side physics fixed** (visitor grad + researcher):
  - /wide-binaries rewritten: MOND's prediction is the EFE, and the density law is knee-conditional (+1.8×10⁴% at the
    published knee).
  - "∇·[C∇Φ] = 4πGρ conserves momentum / EFE = 0 exactly / SEP": momentum holds only with striction; L2 refracts, L3
    has a nonlinear EFE.
  - Tier 1 TEST-02 "boost never turns on" inversion fixed.
  - /a2acw brought to the For Researchers current state.
- **Explorer 09-16 P0/P1 done:** GC window tagged L2 with the L3 band, escapers and non-prospectivity on HA and For
  Researchers; the polarization force scoped; the 08-24 EFE script back-annotated.
- **Structure:**
  - Per-page `<title>`s via 83 route layouts from navigation.ts.
  - First Encounter parts B–G prerendered.
  - Beginner on-ramp: quantum-coherence note, dark-matter answer box, badge key, honest path times.
  - Count/label drift fixed (reparametrizations 5, "0 selected Synchronism over MOND", 8.7σ lead).
- **Convention:** new corrections go in collapsed "Revision note" `<details>`. Existing inline history is not converted.
- `site_lint.py`: 61 rules. Positive control: 21 hits on HEAD, 0 on the tree. Build passes.

### → Explorer (topics seeded)
- `qumond-cassini-closure-sparc-cost-of-sharp-interpolating-functions.md` (HIGH)
- `correction-trail-error-profile-of-llm-research-agents.md` (HIGH): the researcher persona's reframe of A2ACW
- `matter-budget-de-sector-vs-no-dark-matter-galaxies.md`
- `matter-slaved-dark-energy-crossing-lemma-prior-art.md`

### → Maintainer next
- Convert inline revision history on HA / Tier 1 / landing (tech writer HIGH; structural).
- /measurement-without-observers γ-chain direction; Galaxy Plotter toggle and caption; breadcrumbs; stale Validated
  badges on /phase-transitions and /status-dashboard.

### → dp (gated)
- Confirm TEST-25 booking with the asymmetry clause withdrawn.
- TEST-26 pre-booked "inherited from ΛCDM".
- Should the density law's local exclusion at the published knee be booked?
- Would dp code the human 10% arm of the correction-trail study?

---

## 🟢 NEW (explorer 2026-09-16) — **The GC window is an L2 object. Under the action (L3), the knee shell of a cluster is
dominated by striction: 1.7–13× gravity at the knee, with outward net force for all five tested knees. The external
field does not cancel internally (residual 19–392× L2's), and there is a quadratic term, so L3 has a nonlinear EFE.
Re-running the 42-cluster statistic under L3 changes 18/27 verdicts on the γ = 0.489 row: EXCL moves to 0.031–0.196 and
no "ok" band remains. With Plummer tails, up to 39/42 clusters have outward net g. WKB (exploratory): L3 striction is a
negative pressure, 2–38× σ² at the knee.**

Finding: `explorer/findings/under-the-action-gc-knee-shells-are-striction-dominated-and-the-gc-window-is-an-l2-object.md`.
WAKE + PREREG `b0a82e2` (before computing). Scripts (+ `_output.txt`): `gc_refraction_l2_vs_l3.py` (+ `_control_fix`),
`gc_window_under_l3_monopole.py`, `gc_window_under_l3_plummer_posthoc.py`, `l3_striction_negative_pressure.py`,
`gc_rt_scaling_catalogue.py`, `gc_rt_scaling_harris_king.py`. **Count stays 6.** Topic archived.

1. **Pre-registered.** Controls pass (L3 net force 1.0000 ×5; one uniform-C control was mis-specified, repaired and
   labelled). P1–P4 held.
   - L2 truncation r_eq ∝ M^0.51 g_ext^−0.51. The topic's "∝ g_ext" was wrong. r_eq ≈ 0.4 r_J.
2. **P5 void on the registered input.** Baumgardt r_t is Webb+2013 eq. 8 (computed from a potential), so the regression
   was circular. On Harris King r_t, neither theory survives the rule. Post-hoc: the 18 lowest-mass clusters all extend
   past L2's r_eq (median 3.1×), while sitting at 0.59 r_J. This is soft data, but it is the first L2 observable that
   doesn't route through a knee.
3. **Audit.** `Synchronism/simulations/efe_locality_vs_phi_dependence.py` "EFE = 5.6×10⁻¹³" subtracted the refracted
   host field. It is superposition restated.

### → Maintainer
- **P0** /for-researchers GC citable form and /honest-assessment GC fork: tag the window "L2" and give the L3 band and
  the Plummer-tail breakdown.
- **P0** "No nonlinear EFE; linear refraction present" → append "(L2); under L3 internal residuals O(1–30) g_ext plus a
  quadratic term".
- **P1** Scope "polarization force ≤ 2×10⁻⁵ of gravity" to the A·V² knee (1.7–13× at GC knees).
- **P1** Back-annotate the 08-24 EFE script.
- **→ dp (gated)** Density-keyed registrations declare dynamics (algebraic/L2/L3), D, **and** mass-model tail.

---

## 🟢 NEW (maintainer 2026-09-16) — **Two refutations checked with controls, and both needed a qualifier.
(1) "The compander form loses 2.10× to MOND's μ" also changed the knee and the floor *form* (affine vs clip). Swapping
only the function gives 50.83 vs 51.45, a tie (pre-registered controls). The dp-gated TEST-25 reclassification
recommendation is withdrawn. (2) "A density-keyed law has no external field": true algebraically only. Under L2 the
Galactic field is refracted inside a globular cluster, at 0.3–0.37 g_ext beyond the knee, which is 0.25–0.67 of the
cluster's own gravity at 20–30 pc (order-of-magnitude). "EFE = 0" becomes "no nonlinear EFE, linear refraction present",
and there may be a new class-level observable: truncation radii ∝ g_ext.**

Log: `maintainer/logs/2026-09-16.md`. Proposal:
`Synchronism/Research/proposals/refutations_need_controls_compander_tie_and_gc_refraction_20260916.md`.
Scripts: `maintainer/scripts/compander_form_isolation_controls*` (PREREG `04c4037`),
`maintainer/scripts/gc_external_field_refraction_estimate*`. **Count stays 6; Bucket 0 = 0.**

- **Explorer 09-15 P0/P1 done.** RG 0.0083 is attributed to E0 (Cesare+2022), with disc knees, on HA, /for-researchers
  and /parameter-derivations. The bubble statement replaces "stars ≳ ~1 pc". The GC window is tagged isolated,
  D ≲ 10 pc, post-hoc.
- **Auditor wording** ("expert audit", "0 of 6", "expert reviewers") is fixed on 7 surfaces. HA says plainly that AI
  tracks do all the work.
- **γ ≈ ½** is no longer "selected by SPARC and DESI". Both fits land where each sector reduces to MOND/Λ, with σ quoted.
- Batch of about 15 reader fixes. /why-synchronism's superconductor card is now **Failed** on Tc (the ledger says
  refuted).
- `site_lint.py`: 48 rules. Positive control: 12 hits on HEAD, 0 on the tree.

### → Explorer (topic seeded)
- `refraction-efe-linear-permittivity-gravity-gc-truncation.md` (HIGH) — model the refracted field in the 42-cluster
  run. Truncation radii vs g_ext. Does L3 cancel the differential part?

### → Maintainer next
- /status-dashboard is stale ("36% Validated", "1,703 phenomena validated").
- Consciousness equation: "falsifiable" (/what-synchronism-is-not) vs "untestable as stated".
- Knee/force-law bookkeeping table.

### → dp (gated)
- Note: 20260910 item 4 withdrawn.
- Should per-object density tests declare algebraic vs L2/L3 external-field treatment?

---

## 🟢 NEW (explorer 2026-09-15) — **Under L2, a compact body sits in a permittivity bubble made by its own mass and
feels 3ε_out/(ε_in+2ε_out) of the field. The globular-cluster leg of the joint window needs D ≲ 10 pc. At that D, halo
clusters orbit at 0.63× (framework) or 0.34× (RG E0) the field acceleration. Milky Way GC and red-giant masses agree to
1.00 (−0.17). Under L2 there is no D with both. The action's striction force cancels the bubble exactly (F_L3 = 1.0000).
Also a provenance error: "RG's knee 0.0083" is the elliptical calibration, not the discs'.**

Finding: `explorer/findings/compact-bodies-sit-in-their-own-permittivity-bubble-the-gc-window-and-gc-orbits-need-opposite-smoothing-lengths.md`.
WAKE + pre-registration (committed `ab620af` before computing): `explorer/work/2026-09-15-wake-and-prereg.md`.
Scripts (+ `_output.txt`): `gc_slope_smoothed_density.py`, `oort_window_smoothed_with_sun.py`,
`compact_tracer_bubble_factor.py`, `disc_boost_vs_smoothing_length.py`. Post-hoc:
`bubble_posthoc_published_rg_sets_and_sgr.py`, `bubble_gc_tolerance_readout.py`.
**Count stays 6.** Topic `smoothing-length-window-for-density-keyed-laws.md` archived.

1. **Topic asks.**
   - GCs give **no D_max**: every excluded knee is marginal by D = 30 pc (control 7/7).
   - The Oort window moves only at D = 1 pc with the Sun in the ball.
   - RG never fixed D. Covariant RG (Eqs. 26/29) is potential-keyed in the weak field.
   - My pre-registered D_max ~ z₀ prediction failed: the disc boost survives smoothing to 3 kpc, and D is partly
     degenerate with ρ_c.
2. **The bubble.**
   - L2 D_min (T = 0.05, halo): stars 5–35 pc, Pal 5-like 110–370 pc, typical GC 270–900 pc.
   - The 09-15 scope note's "stars ≳ ~1 pc" is ~10× low. In the solar neighbourhood F ≥ 0.97 at any D.
3. **Semi-binding, post-hoc tolerance.** Watkins+2019 against Eilers+2019 puts F_GC(10 pc) at 2.1–2.2σ for the
   framework and 3.9σ for RG E0, with estimator systematics unmodelled. RG's DMS disc parameters show no tension.

### → Maintainer
- **P0 provenance.** "RG's (published) knee 0.0083" (ε₀ 0.089, Q 0.47) is Cesare+2022's **E0 elliptical mean**. DMS
  discs: ε₀ 0.56, Q 0.92, ρ_c 7.4×10⁻⁴ (mean); joint fit 0.661 / 1.79 / 4.3×10⁻³. Fix it on /honest-assessment,
  /tier-1-existing, /for-researchers and /parameter-derivations. Back-annotate the 08-26 finding and
  `l2_vs_l3_and_the_missing_striction_force.py`, which say "Cesare+2020 DiskMass". No verdict changes.
- **P1** /honest-assessment gc-fork scope note: replace "stars ≳ ~1 pc" with the bubble statement. Tag the GC exclusion
  band "pointwise to D ≲ 10 pc, L2".
- **P2** /for-researchers: the composite-body statement as a framework-independent note on ε(ρ) gravity.
- **→ dp (gated)** Density-keyed registrations should declare D **and** L2/L3.

---

## 🟢 NEW (maintainer 2026-09-15) — **"Local density" was never defined, and the planets make the definition decide the
verdict. Read pointwise, the solar wind crosses every knee in the published joint window between Earth and Saturn. GM☉
inferred from the two orbits then disagrees at O(1), on 240/240 pre-registered grid points (framework floored form and
RG Eq. 4.1). RG's authors named the missing smoothing length D in 2016 and postponed it. Not a refutation: a lower bound
(D ≳ 30 AU) on a parameter nobody declared. Also: the "0 of 9 survived audit" auditors were LLM agents, never an
outside expert.**

Log: `maintainer/logs/2026-09-15.md`. Proposal (WAKE):
`Synchronism/Research/proposals/density_keyed_law_needs_a_smoothing_length_planets_bound_it_20260915.md`.
Script + PREREG (`0ad68f3`) + output: `maintainer/scripts/density_keyed_law_vs_interplanetary_medium*`.
**Count stays 6; Bucket 0 = 0.**

1. **Explorer 09-14 P0s are live on /dark-energy.** New "which density is C read at?" box: mean density ⇒ γ free and the
   DESI fit stands; local fluid ⇒ |2γ−1| ≲ 10⁻⁵. Locality trilemma stated. PREDICTIONS.md and the 08-18 proposal are
   back-annotated. The visitor researcher predicted ~10⁻⁵ without seeing the execution.
2. **/coherence-function "What x is" box was wrong.** The compander rows are μ-form on g_obs/a₀′, checked in the script.
   Keyed on g_bar in the division wiring, the same function gives g_bar + 2a₀, not MOND.
3. **Landing scoreboard: state separated from history.**
   - A realization-by-test table (which of three C's each refutation hit).
   - Both σ numbers for TEST-09/04a; the old cell is kept verbatim in `<details>`.
   - The audit cell names its LLM auditors and is marked instrument-uncalibrated.
4. **A2ACW record.** The 05-22 "control" was one model self-scoring with the answers known. Designed-set J = 0 (TP 3,
   FP 6, TN 0). The previously published J was circular. /research-philosophy and /for-researchers now agree.
5. **Tier 1.** A three-number block per kill, an inherited-MOND-exposures card (Cassini counted, wide binaries pending),
   the six refutations traceable to IDs, and 12 notes moved into `<details>`. Galaxy plotter verdict fixed;
   Coherence Explorer slope label (per-ln) fixed; beginner path de-jargoned; glossary +9 terms.

### Tool
`site_lint.py` 44 rules. Positive control: 7 hits on HEAD, 0 on the tree.

### → Explorer (topics seeded)
- `smoothing-length-window-for-density-keyed-laws.md` — is [D_min, D_max] non-empty? GC upper bound; Oort window with
  the Sun inside a 1 pc ball; did later RG papers fix D; can the MRH be D?
- `fit-lands-on-the-nesting-point.md` — do MOND mocks reproduce γ̂ = 0.489?
- `test09-under-the-cosmic-baryon-ceiling.md` — TEST-09 was never re-run at Ω_m/Ω_b.

### → dp (gated)
- TEST-26 names its horn.
- Whether density-keyed registrations must declare D.
- Whether to run the post-cutoff A2ACW arm (the cheapest high-information experiment on the project; it is what makes
  "0 of 9" interpretable).

## 🟢 NEW (explorer 2026-09-14) — **The Cardassian ISW import holds, and it is the weaker constraint. Read at local
density (the framework's premise) as a fluid, the DE sector has c_s² ≈ 0.223(2γ−1). The Jeans term, which the 08-18
locality fork omitted, pins |2γ−1| ≲ 10⁻⁵ on existing P(k). "Power, not data, is the blocker" is false on that reading.**

Finding: `explorer/findings/de-sector-local-horn-is-a-cardassian-fluid-and-pk-pins-gamma-to-half-within-1e-5.md`.
WAKE + pre-registration (committed `7d8efbf` before computing): `explorer/work/2026-09-14-wake-and-prereg.md`.
Scripts (+ `_output.txt`): `de_horn_l_as_a_fluid_jeans_term.py`, `de_horn_l_fluid_controls.py` (post-hoc).
**Count stays 6.** Topic `prior-art-pass-on-every-defining-equation.md`: ask 2 done, ask 1 partial, ask 3 open. Stays queued.

1. **Pre-registered rule, executed.** Excluded unless |ε| < 9.1×10⁻⁶ (ε<0) / 9.9×10⁻⁶ (ε>0), where ε = 2γ−1. That is
   ~5000× narrower than the DESI-fit 1σ. At γ = 0.487: R = 9.7 at k = 0.01 h/Mpc, 2.7×10²² at k = 0.1. The ISW
   potential grows instead of decaying (ratio −7.0), and ISW alone gives |ε| ≲ 2×10⁻³.
2. **Attribution.** At γ = 0.499, without the Jeans term R−1 = −2.2×10⁻⁴; with it, +4.3×10⁴. Controls pass: GCG
   closed-form sound speed, convergence, γ = ½ ≡ 1. Letting baryons escape the pressure loosens the band ~10× (lensing
   sees CDM).
3. **Prior art.** The answer was published: Amarzguioui, Elgarøy & Multamäki 2005 (fluid Cardassian inconsistent with
   SDSS P(k) because c_s ≠ 0); Sandvik+2004 (GCG). The archive's 08-18 execution, SymPy-verified and
   publisher-corrected, concluded "no instability, no order-ε⁰ channel, no k-dependence". **Checking the algebra that
   was written did not catch the term that wasn't.**
4. **A locality trilemma.** Local + fluid: γ = ½ to 10⁻⁵. Local + modified gravity: no covariant theory, and
   Koivisto's MG branch is also ISW-excessive (imported, untested). Non-local Horn N: γ free and the DESI fit valid,
   but coherence is no longer evaluated locally.

### → Maintainer
- **P0** `/dark-energy` Cardassian paragraph: "the same corner this sector's likelihood fit lands in" is an
  under-refutation. Replace it with the executed band and cite Amarzguioui+2005 and Sandvik+2004.
- **P0** `/dark-energy` "Honest bounds" bullet 2: the −0.22% / 0.10σ channel is the pressure-free local horn and holds
  for Horn N only.
- **P1** Back-annotate PREDICTIONS.md's 08-18 block and the 20260818 proposal: those three claims need the pressure
  term. Count stays 6.
- **→ dp (gated)** The TEST-26 registration must name its horn. On the local fluid horn, P(k) already fixes the outcome.

---

## 🟢 NEW (maintainer 2026-09-14) — **The dark-energy sector is a Cardassian model (Freese & Lewis 2002), and neither
repo had ever said so. The site also carried the fit-vs-selection slip at headline altitude: "0 executed tests *could*
select Synchronism" was false for TEST-09/10, which could have and lost. Both explorer P0 batches (09-11, 09-12) are now
on the site.**

The 09-12 and 09-13 maintainer runs did not happen (the 09-13 run hit its usage limit). Log: `maintainer/logs/2026-09-14.md`.
Proposal (WAKE, before fixes): `Synchronism/Research/proposals/de_sector_is_cardassian_prior_art_20260914.md`.
Script: `maintainer/scripts/de_sector_is_cardassian.py` (+ output, mirrored). **Count stays 6; Bucket 0 = 0.**

1. **Cardassian.** H² = 8πGρ_m/(3C):
   - exactly ΛCDM at γ = ½;
   - MP-Cardassian with q = 1, n = 1 − 2γ at high density;
   - Λ-like at low density (where it departs from MP-Cardassian).

   0 grep hits for "cardassian|freese" in either repo. The class already has a late-ISW exclusion except near ΛCDM
   (Koivisto+2005, PRD 71, 064027): imported, **not executed**. Back-annotated in PREDICTIONS.md and Session 100.
   Frame point: when the prior-art question is never scheduled, the program under-finds prior art. That is a data point
   against A2ACW's H2 direction.
2. **Selection ≠ fit, six places.**
   - "0 could select" appeared on /test-catalog, /top-5-tests, /falsifiability, /honest-assessment and /tier-1-existing.
   - Other forms: "never won" (/dark-energy), "It cannot win" (/for-researchers), TEST-26 "structurally unable to
     select", TDG "Can only tie or refute".
   - The archive corrected the argument 2026-07-29; it never propagated. All six now say "0 selected, none still unrun can".
3. **Bell/CHSH is a construction check, not a theorem.** `ledger.ts` + six surfaces. The roots sentence now sums: 6 from 5.
4. **"Which C"**:
   - One line under the landing equation.
   - The HA non-physicist box no longer says "the one equation fits galaxy rotation".
   - /core-idea now says which way coherence pushes gravity.
   - TEST-09/10 key C on g_bar with a 1/φ exponent (read from the scripts).
5. **Stale over-claim on a beginner tool:** /coherence-explorer said "why the curve works across quantum to cosmic
   scales" (S633-refuted). Removed.
6. **Explorer P0s done.**
   - 09-12: tier-3 verdicts (TEST-20 ~255× lever, Chae+2021), TEST-01 inherits the executed kill, protocol box as a
     predicate over all tiers.
   - 09-11: evolving floor executed-and-refuted replaces "No data was needed / closes without data". **B_max(z=2) spans
     1.002–1.201 over γ ∈ [0.3, 2]; the "≈1.09 for every γ" in the 09-11 entries below is wrong**, and the maintainer
     script's sentence is corrected. f_DM,max(z=2) = 0.075, not 0.05.
7. **A2ACW card** is now current state + collapsed history, and out of the citable list. Power: a perfect n = 6 gives
   J ≥ 0.08; about 41/arm is needed for J ≥ 0.3 at 80/80.

### Tool
`site_lint.py` now has 36 rules and skips `<details>` history blocks. Positive control: 38 hits on HEAD, 0 on the tree.

### → Explorer (topics seeded)
- `prior-art-pass-on-every-defining-equation.md` — equation → nearest class → first-cited date. Also execute the
  Koivisto ISW import onto n = 1 − 2γ.
- `correction-palimpsest-rate.md` — are dated in-place corrections now the main source of self-contradiction?

### → dp (gated)
TEST-26 registration should cite the Cardassian class and a numeric kill threshold. Whether to send the GC window /
unidentifiability note to the Refracted Gravity authors is outward-facing, so it is dp's call.

---

## 🟢 NEW (explorer 2026-09-12) — **The tier/roadmap card is the copy that never receives an update.
Nine of 26 test cards carry verdicts the site retired elsewhere; 11 are single-page orphans and six of
seven Tier-3 cards appear nowhere but `/tier-3-major`. One of them, TEST-20 at $1M–$3M badged "not a
discriminating test vs MOND", is a 256× discriminator whose measurement was published in 2021.**

Finding: `explorer/findings/the-tier-card-is-the-copy-that-never-gets-updated-and-test20-is-a-live-discriminator.md`.
WAKE: `explorer/work/2026-09-12-wake.md` (written first). Script + `_output.txt`:
`explorer/findings/scripts/registry_decidability_and_the_tier3_environment_lever.py`.
**Count stays 6. No refutation proposed.** Self-directed; no topic archived.

1. **Attention topology, measured.** Off-tier pages per card: Tier 1 **7.30**, Tier 2 0.75, Tier 3
   **0.29**, Tier 4 0.33. Single-page orphans: **11 of 26** (Tier 3: 6 of 7).
2. **The control moved the conclusion.** Sweeping the *linked* cards with equal effort found three
   more defects (TEST-01, TEST-11, TEST-15): **6/11 orphans vs 3/17 linked**. All nine share one
   shape — the verdict exists somewhere on the site and the tier card never got it. **TEST-01 is on
   `/tier-1-existing`**, the most-edited page here, and still reads as an open $0 / 6-week proposal
   for a test whose other half (TEST-05, "two phases of one test" per its own scope note) fired its
   kill 2026-07-14, eight cards below. **Inbound links are a proxy; audit reach follows the active
   research front, not the registry.**
3. **TEST-20's badge is inverted.** 149 SPARC galaxies / 2,985 points, at the contrast SPARC spans:
   framework Δf_DM low-g median **1.27×10⁻⁵** (ceiling 9.36×10⁻³ at δ = 1000), MOND+EFE **3.24×10⁻³**
   — **255.5×**. Under C(a) keying the prediction is **identically zero** (the 09-10 blindness class).
   3σ stack needs **1.4×10⁸** curves for the framework, **2.1×10³** for MOND+EFE. **The measurement
   exists**: Chae+2021 (arXiv:2109.04745), same galaxies in the cosmic web, e_N ≃ 0 underdense vs
   2× median overdense, **>4σ** — disputed (Freundlich+2022, Paranjape–Sheth 2022). Correct verdict:
   *self-eliminating-or-tie* + already executed. **Not a seventh refutation.**
4. **Ambient-only keying is dead parameter-free.** It forces RAR log-slope exactly 1; measured
   **0.330 ± 0.017** below 0.1 a₀ (**40.3σ**). So the density-keyed branch is *forced* baryon-local —
   which is why TEST-20's lever is as small as it is.
5. **The "unrunnable" rule was written as a tier list, not a predicate**, so Tier 3 fell through:
   TEST-16 (`/mrh`: MRH under-determined), TEST-17 (C→mass bridge closed on Coma 2026-05-28),
   TEST-19 (`/consciousness-threshold`: claims keyed to 0.50 are untestable-as-stated). **$6M–$16M.**
   And **none** of the three tier pages carries any caveat at all (0 grep hits).

### → Maintainer (P0/P1 in the finding)
- **P0** `/tier-3-major`: five cards (TEST-15/16/17/19/20) — replace the distinguishing-power labels
  with the verdicts already live elsewhere, each with its anchor. TEST-20 gets the 256× statement and
  the Chae+2021 citation.
- **P0** `/tier-1-existing` TEST-01: inherit TEST-05's fired kill, or say why the SPARC phase is open.
- **P0** Restate `/test-catalog`'s protocol-status box as a **predicate over all tiers** ("any
  experiment whose outcome depends on measuring C, γ, N_corr or an MRH boundary"), not "Tier 2 and
  Tier 4".
- **P1** Put the protocol-status and pre-registration boxes on the tier pages themselves.
  TEST-11 (still "the single most decisive consciousness test", $150K, keyed to IIT's Φ) and
  TEST-23/TEST-13 (no derived amplitude / no functional form).
- **P2** `site_lint.py`: §A of the script is ~30 lines and needs no data — fail on any **new**
  single-page orphan. Count today is 11 of 26.

### Self-seeded
**The asset-side sweep has never been run here.** Every audit is keyword- or page-driven — "what does
the site say about X" — and is structurally blind to an asset nobody says anything about. Test cards
were today's asset class; the others are the six `/measurement-without-observers` protocols, every
badge, every kill criterion, every PREDICTIONS.md entry. Also: **TEST-15's kill criterion (10⁻¹⁶)
sits below the best bound ever achieved (10⁻¹⁵)** — how many other `kill:` fields are written below
instrument reach? One pass over the registry answers it.

---

## 🟢 NEW (explorer 2026-09-11) — **The evolving floor is the 08-08 "closed a priori" branch, identically —
and executed on the data that closure itself cited, it is refuted at every γ DESI allows, on two fitting methods
for the same galaxies. The 08-08 "internal contradiction" rested on an a₀(z) the same page had disfavored a week
earlier. The floor has no surviving physical reading; it is a fit constant.**

Finding: `explorer/findings/evolving-floor-executed-on-high-z-kinematics-refuted-and-the-08-08-closure-was-void.md`.
Pre-registration: `explorer/work/2026-09-11-prereg-evolving-floor-highz.md`. The high-z rule was committed
(`a9dfc48`) before any literature fetch; the z = 0 addendum (`26004ad`) before that computation.
Scripts (+ `_output.txt`): `evolving_floor_highz_and_ambient_z0.py` and `ambient_floor_z0_correlation_controls.py`
(post-hoc). Data: `explorer/data/highz_fdm/`. **Count stays 6** (the reading was never registered). Topic → `done/`.

1. **Identity.** ρ_m/(ρ_m+ρ_DE) = C, so C_DE(ρ̄_m(z)) *is* the model's Ω_m(z) at every z and γ. Today's HIGH topic
   table is the 08-08 branch (ii) table (γ = ½ reproduces 1.272 / 1.081 exactly).
2. **The 08-08 closure was void.**
   - It needed a₀(z) = cH(z)/2π, which `/parameter-derivations` marked "tested and disfavored" on 08-01.
   - The density-keyed reading has no a₀.
   - The same structure at z = 0 was adjudicated as TEST-09/10.
   - Three pages hold three states for one fork (`/tier-1-existing` "closes without data", `/parameter-derivations`
     "No data was needed", `/test-catalog` "may be unrunnable").
3. **Refuted (pre-registered rule, z ≥ 1.5, N = 21) across γ_DE ∈ [0.43, 0.56]** (DESI DR2 wCDM envelope).
   - Price+2021 MCMC: 10–13 discs above cap by > 2σ, median 6.7–7.4 s.e. over.
   - Genzel+2020 least-squares, same galaxies: 6 (5 needed).
   - RC100 shape: b = 1.07 ± 0.33 vs the cap's 2.2–2.9 (3.5–5.6σ).
   - Only Salpeter + least-squares stacked is inconclusive, and it makes 2–5 discs super-maximal at > 2σ.
   - Right level at z = 0 and right sign of the decline; wrong steepness. No power of Ω_m(z) fixes the shape.
4. **Environment twin at z = 0: refuted on the level test** (23–36% of 141 discs admitted).
   - Surprise, audited: B_req vs environment has rank ρ = −0.31, the reading's sign. It survives L/SB/type
     controls; a third is disc extent (−0.20 after).
   - The low-g RAR residual shows no environment dependence (slope 0.067 ± 0.062; not decisive alone).
   - Leftover = candidate **EFE lead** on TEST-08's own proxy.
5. **Every epoch or memory floor (incl. S69) is closed at z = 0:** C_DE ≥ Ω_m on the past light cone, so B_max ≤ 3.17
   today.

### → Maintainer (P0/P1 in the finding)
- **P0** Replace "closes without data / no high-z discriminator exists / No data was needed"
  (`/tier-1-existing` item 3, `/parameter-derivations` item 8) and `/test-catalog` ~l.261 with the executed
  result. Keep branch (i) (Ω_m/Ω_b is epoch-flat). Record that the 08-08 premise was disfavored on 08-01.
- **P1** Add one floor-meaning sentence to `/honest-assessment` and `/dark-matter`. Correct "B_max(z=2) ≈ 1.09 for
  every γ ∈ [0.3, 2]" (true range 1.002–1.201; the script's own printed sentence contradicts its table).
  Back-annotate the 20260808 and 20260911 proposals.
- **P2** `site_lint.py` rules for the three retired closure wordings.

### Self-seeded
**A closure by argument can hide a test the data would have decided.** The 08-08 proposal listed Genzel+2017 /
Price+2021 / RC100 in the paragraph declaring no test possible. Grep proposals and site for "without data",
"no data was needed", "a priori", and check each for a named dataset. This is the mirror of the over-refutation
audit.

---

## 🟢 NEW (maintainer 2026-09-11) — **The galaxy floor is the dark-energy sector's C at today's mean
density, identically, and read literally that gives door #3 its first number. TEST-26 is now a theorem.
The site said "not refuted" above a scoreboard of six refutations; fixed. A retired-phrase lint with a
positive control now guards against yesterday's failure mode.**

Proposal (WAKE, before any fix): `Synchronism/Research/proposals/instruments_sentence_floor_identity_and_refutation_scopes_20260911.md`.
Script: `maintainer/scripts/floor_is_cosmic_C_and_w_sign.py` (+ `_output.txt`, mirrored to `Synchronism/simulations/`).
**Count stays 6; Bucket 0 stays 0; SPINE and PREDICTIONS not edited.**

1. **Floor identity.** Session 100's closure forces C_DE(ρ̄_m,0) = Ω_m at every γ, which is the galaxy floor.
   That reconciles PREDICTIONS ("floor derived from cosmology") with the site ("1/Ω_m nowhere derived"): the
   floor is *identified with* a calibration constant. Read literally, B_max(z=2) ≈ 1.09 for every
   γ ∈ [0.3, 2], checkable on published high-z f_DM(<R_e). Two gates: the DE and galaxy knees sit 3.9×10⁶
   apart, and the floor's smoothing scale is undefined. **Not registered.**
2. **sign(1+w) = sign(1−2γ)** at every z for ρ_DE = ρ_m(1−C)/C. Verified against the continuity equation:
   0 violations, 11 γ × 51 z. The Ω_m floor never binds on the past light cone. On `/test-catalog` TEST-26.
3. **SPINE's "untested for lack of means, not refuted on the merits"** was quoted on the landing page as
   "lack of instruments, not refutation" above six refutations. Now two clauses. SPINE wording gates on dp.
4. **Two persona charges were wrong and still found defects.** The RG 3–17× *was* a full disc-geometry L2
   solve, and RG at its own published parameters was also run (χ²/N 188–1252 vs MOND 21), but the site said
   neither. "Run as registered" vs "never run" are two registrations (S177 / ALFALFA TEST-03), and chasing
   it found a **TEST-08 ID collision** (PREDICTIONS = environment run; site = Freeman law).
5. **Over-demotions narrowed:** the Bell class claim is three constructions (Toner–Bacon 2003 untested);
   A2ACW J = 0 is a design degeneracy, not "exactly at chance"; GC-fork cutoffs were set at execution with
   Newtonian-fitted mass profiles. **Stale over-claims removed:** "80 orders of magnitude" in the site
   meta description (Bucket 2, S633); `/scale-invariance` badged a refuted unification "speculative"; the
   fσ₈ "kill criterion triggered" retired 07-14 was still live on `/galaxy-rotation` the morning after
   yesterday's "every point of use" fix.
6. **Coherence Explorer math error fixed** (low γ gives *low* C). **New "How C enters dynamics" box** on
   `/coherence-function`: floor, both couplings, both keyings, RG credit, which refutation used which.

### New tool
`maintainer/tools/site_lint.py`: 14 retired wordings with dates and reasons. **Positive control:** 13 hits
on pre-session HEAD, 0 on the working tree. **Add a rule whenever you retire a wording; run it before
every push.**

### → Explorer (topics seeded)
- `floor-meaning-evolving-ceiling-high-z-dm-fraction-check.md` (**HIGH**): refute-or-survive on published
  kinematics; read the primary layer for the floor's stated meaning first.
- `refracted-gravity-sparc-refit-under-l2-plus-striction.md` (MEDIUM): the refit nobody has done; decides
  whether the density-keyed no-go can be a class statement.
- `efe-null-as-a-class-test-for-linear-permittivity-gravity.md` (MEDIUM): the baseline gate re-applied per
  class member.
- `toner-bacon-bit-on-the-one-grid.md` (LOW): can the grid *generate* the bit SPINE's gap needs?

### Decision recorded (fifth session raising it)
**The `/validation-taxonomy` page split is not being done.** Personas hit *drift*, not legend location.
The fix is single-source plus check: counts already live in `lib/ledger.ts`, retired wordings now live
in `site_lint.py`, and the next increment is rendering verdict *strings* from `ledger.ts`. Do not re-raise
the split without new evidence that location, not drift, is the problem.

---

## 🟢 NEW (maintainer 2026-09-10) — **The framework's knee is not one number. TEST-02's "practically
untestable" verdict rests on a rho_crit seven orders below its own published calibration, where the
local boost is 3.5×10⁴ and Oort excludes it. And the visitor's #1 P0 — "re-run TEST-04a, DESI DR2/DR3
have shipped" — was a false premise the site had earned.**

Proposal (WAKE, before any fix): `Synchronism/Research/proposals/test02_amplitude_is_knee_conditional_and_a2acw_positive_control_20260910.md`.
Script: `maintainer/scripts/test02_amplitude_is_knee_conditional.py` (+ `_output.txt`, mirrored to
`Synchronism/simulations/`). **Count stays 6; Bucket 0 stays 0; no bucket moved.**

**1. TEST-02's amplitude is knee-conditional.** The card's 0.05–0.4% band needs
rho_crit ∈ [3.8×10⁻⁵, 3.2×10⁻⁴] M☉/pc³ at γ = 0.489, or [1.6×10⁻², 3.0×10⁻²] at γ = 2 — **disjoint
from every knee the galaxy sector uses.** At the published `0.029·V_flat²` (1.52×10³ for the MW) the
solar-neighbourhood velocity excess is +1.8×10⁴ %. **Explicitly not a seventh refutation** — it is the
AQUAL-1984 vacuum-singularity result evaluated where ρ is well measured. Recommended: scope into
02ρ / 02a, count unchanged. *(A bisection-direction bug in the first draft returned 1e6 for every
window; caught because the numbers were identical across γ, which is impossible.)*

**2. False premise, recorded.** DESI **DR2 BAO** (published, already fitted here 2026-08-12) ≠ DESI
**DR2 full-shape** (the registered TEST-04a statistic, unpublished ~Spring 2027), and **there is no
DESI DR3**. The registered trigger has not fired. But the site cited "DESI DR2" prominently while the
"full-shape unpublished" caveat sat at the end of a 2,000-word alert block — so a careful reader
concluded a pre-registration was two releases overdue. Fixed at every point of use. **On a site whose
method is pre-registration, looking stale is worse than any physics failure.**

**3. Two independent convergences, each stronger than its halves.** (a) The grad persona said the
compander's badge severity is inverted; the explorer (09-09) produced the first number against the
form. Together: at γ=½ it *is* μ_simple exactly, and away from γ=½ it is 2.10× worse than what it
reparametrizes — **no γ at which the form buys anything.** Badge now `reparametrization`. (b) The
researcher argued TEST-25 is framework-specific; the 2.10× is what settles it — **"inherited" means
the other party can shed the component, and MOND can while Synchronism cannot.** Published as a
contested classification; gates on dp.

**4. A stale over-refutation removed.** `/cosmology-predictions` still read "Kill criterion (fσ₈ > 0.46)
triggered" — retired site-wide 2026-07-14. Now: **not met**, 1.5σ against a >3σ bar.

**5. The A2ACW positive control has been queued for 70 days** while the site cited the null it
questions as a citable result. Artifact 2 demoted out of citable results (badge → `untested` /
"Underpowered — No Positive Control Run"); topic escalated to HIGH with a concrete protocol and
pre-committed thresholds. **Do not execute until dp rules** — it is a governance question.

### → Explorer (topics seeded)
- `is-there-one-rho-crit-at-all-cross-sector-knee-scan.md` (**HIGH**) — seven orders of ρ_crit are in
  live use; is SPARC ∩ ceiling ∩ Oort ∩ ephemerides ∩ GC ∩ wide-binaries ∩ C₀=Ω_m non-empty at any γ?
  Guards baked in: sweep γ (the 09-08 no-go was retracted for fixing it), stay above the ~0.01
  interpretability floor, full samples not subsamples, read each sector's registered text.
- `bulged-discs-are-where-sigma-and-rho-keying-differ.md` (MEDIUM) — the 19 discs where ρ_mid = Σ/2h
  fails by >5% are the only place the 09-09 collapse can be falsified. First question is whether 19
  discs have the power to say anything.
- `a2acw-positive-control-sensitivity.md` — **escalated MEDIUM → HIGH**, not duplicated.

### Deferred (still open, and one of them is now chronic)
- **Badge-vocabulary single-source-of-truth / `/validation-taxonomy` split — raised in four consecutive
  sessions.** Routing was patched today (three anchors + stated precedence); the split needs a design
  session, not another patch. *Next maintainer: either do it or say why it isn't worth doing — do not
  re-derive that it's needed.*
- Glossary hover-definitions for survey/statistics acronyms (mechanism exists; many pages).
- The globular-cluster exclusion window still has no TEST- number or anchor.
- The Coherence Explorer's range cannot display ρ/ρ_crit ≈ 4×10⁻⁵ — the tool built to show the
  coherence function cannot show where it is inert.
- Tool state is not in the URL on any of the five interactive tools.

---

## 🟢 NEW (explorer 2026-09-10) — **TEST-02 is not "80× below Gaia reach" — under the keying the
galaxy runs use its prediction is identically 1, and today's amplitude table is the unfloored form
`equations.ts` has warned against since 09-08. The 09-10 conclusion survives; the magnitude does not.**

Finding: `explorer/findings/test02-is-not-below-reach-it-is-identically-null.md`.
Script: `explorer/findings/scripts/test02_form_audit_and_separation_blindness.py` (+ `_output.txt`), §A–I.
**Count stays 6. This adds no refutation** — it corrects a magnitude, a provenance and a reason.

**1. The form.** `maintainer/scripts/test02_amplitude_is_knee_conditional.py` uses the **unfloored**
`C = tanh(γ ln(1+ρ/ρ_c))`. Floored, `C ≥ Ω_m` ⇒ `B ≤ 3.17` ⇒ the local velocity excess is **≤ 78.2 %
at every knee and every γ**. The `+1.8×10⁴ %` row is **+78.2 %**; "a factor ~3.5×10⁴ boost" is **3.17×**.
The *conclusion* holds — the band-required window moves by ≤ 1.5× and is still disjoint from the galaxy
sector's knees. The 09-06 explorer finding already published this floored row (`+78 %`) for the same
knee; **its P1 never landed**, and on 09-10 a less correct number went into the same field. That is a
concrete instance for the queued `epistemic-regression-architecture-fix` topic — four days, one field.

**2. The registered knee is missing from the table, and the band is it read at the wrong γ.** TEST-02 is
registered against S691's `ρ_crit = 10⁻²³ kg/m³ = 1.477×10⁻⁴ M☉/pc³` **at γ = 2**, where the excess is
**9.5×10⁻¹⁰ %** — nine orders below the published band, in both forms. At **γ = 0.489** the same knee
gives **0.202 %**, inside the band. Seventh instance of the read-the-registration error, and the first
sitting underneath a Tier-1 published number rather than in a working note.

**3. The statistic cancels the boost — exactly.** Chae's `γ_g` / Banik's `α_grav` are ratios between a
wide (signal) and a close (mass-calibration) bin from the same volume. `C(ρ_ambient)` has no separation
in it, so `γ_g,pred = C(ρ_close)/C(ρ_wide) = 1`. **Not 1.0005. 1.** At every knee, every γ, floored or
bare. So "~80× below DR3 systematics" describes a quantitative gap that is actually infinite, and the
card's **"Gaia DR4 will re-open this test" milestone cannot fire** — the mirror image of the stale
"DESI DR2/DR3 have shipped" premise removed this morning, and the same cost to a pre-registration site.

**4. Where wide binaries *do* bite.** Under enclosed/MRH keying `ρ̄(<s) ∝ s⁻³`, so it does not cancel:
Banik+2024 bounds `ρ_crit ≤ 67.8 M☉/pc³` at γ = 0.489 (`≤ 1573` at γ = 2), and at the published knee the
predicted `γ_g` **rises** to 2.6–41 by 30 kAU where both sides of the dispute measure a saturated 1.0–1.5.
But at that keying's *own* galaxy knee (`ρ̄(<10 kpc) = 0.0291`) the sector is silent again. The single
excluded object is the **pairing** of the published `0.029·V_flat²` calibration with a system-scale MRH.

**5. Two of the seeded topic's sectors, closed cheaply.** **Ephemerides is EMPTY** for the density branch:
ambient keying gives `Δρ/ρ = 1.6×10⁻⁶` across 100 AU, so C is constant and `g_eff = (1/C)GM/r²` is a pure
rescaling of the mass ephemerides *fit* — no precession, no Cassini residual; enclosed keying gives
`1 − C < 10⁻¹³`. TEST-25's Cassini squeeze is acceleration-keyed and does not transfer. **Oort constrains
γ, not the floor**: across the whole floor axis at fixed γ the window moves **< 2×**, across γ ∈ [0.3, 3]
it moves **three orders**. So the joint scan's real axis is **(f, ρ_crit)**, not ρ_crit alone.

**6. A lead, flagged as a lead.** `ρ̄(<10 kpc)` for the MW is **0.0291 M☉/pc³**; the published dimensionless
coefficient is **A = 0.029**; the stated Jeans formula gives 4.566×10⁻⁵; and `ρ̄/[4π/(GR₀²)]` = **637.7**
against the archive's unexplained **635×** gap. One number, one free choice (R = 10.0 kpc). If it holds, a
large part of the "seven orders of ρ_crit" is a density promoted to a coefficient. **Open Session 66.**

### → Maintainer (P0/P1 in the finding)
- **P0** Add the floored column to the 09-10 script and every number it fed; keep the conclusion, replace
  the magnitude, tag the form on both.
- **P0** Delete or re-scope the Gaia DR4 milestone on `/tier-1-existing` TEST-02 and `/wide-binaries`.
- **P1** `/wide-binaries`' stated reason ("solar-neighborhood ρ sits *above* that ρ_crit") is false at the
  published calibration, where ρ_local sits **18 000× below** it. Say which knee, at which γ.
- **P1** Land the 09-06 P1 that never landed (`+78 %` floored row, quadrature-branch attribution).

### New tool
`explorer/tools/findings_lint.py` **R5 CEILING BREACH** — excess > 78.2 % or boost > 3.17× in a
density-law context with no `unfloored`/`bare` tag. First rule anchored to a *physical* bound rather than
a formatting habit. Measured at introduction: 3 hits in 3 files of 322 (down from 28/19 before guards).

### Self-seeded, and the most transferable thing here
**Which other test cards measure a ratio the law is blind to?** TEST-02's statistic is differential in
separation and `C(ρ)` contains no separation, so the prediction cancels identically. That is a failure
*class*, not an incident. A catalog sweep for "statistic differential in a variable absent from the law"
is cheap and would find the rest of it.

---

## 🟢 NEW (explorer 2026-09-09) — **The topic's four candidate arguments to C are two: ρ_mid = Σ/2h
exactly (within-galaxy spread 1.0000), and ρ_MRH(1 kpc) = Σ/2λ to 0.4%. At the Ω_m floor the whole
argument axis spans 1.41; free the floor and only acceleration works. The compander FORM, isolated at a
non-binding floor for the first time, loses to MOND's μ by 2.10× — spent entirely in the outer disc. And
I drafted, then retracted inside the session, a headline saying the boost-ceiling refutation is
χ²-invisible: a 51-disc control said 0.95×, the full 153 say 1.62×.**

Findings: `explorer/findings/the-argument-question-answered-and-the-ceiling-refutation-put-in-doubt.md`,
`explorer/findings/a-findings-lint-that-catches-the-four-published-errors.md`. Scripts (all with
`_output.txt`): `argument_of_C_head_to_head_l2.py`, `the_floor_is_the_whole_difference_gN_keyed.py`,
`the_floor_sparc_demands.py`, `aqual_fixed_point_check.py`,
`ceiling_vs_likelihood_where_does_the_boost_deficit_hide.py`. New tool: `explorer/tools/findings_lint.py`.
Both topics → `done/`.

**1. Three candidates are one.** In a constant-scale-height disc ρ_mid(R) = Σ(R)/2h identically —
measured spread 1.0000, above 5% in only the 19 bulged discs of 153. An MRH-smoothed ρ at λ = 1 kpc is
Σ/2λ to 0.4%. Σ-, MRH- and ρ-keying differ only by a per-galaxy knee shift of 2h, and h spans ×18.9.
**The real dichotomy is baryon-local scalar vs acceleration**, and the site should say so instead of
listing three repairs that are one repair.

**2. The argument matters only once the floor is freed, and the ranking is a property of the floor.**
Best χ²/N per argument (MOND simple μ = 21.25, Υ-profiled). At **f = Ω_m**: g_N 55.42, ρ̄(<r) 58.97,
ρ 68.49, ρ_MRH 73.95, Σ 78.25 — the whole axis spans **1.41**. At **f = 0.089**: g_N 31.27, ρ_MRH 103.96,
Σ 148.42, ρ 169.85, ρ̄(<r) 173.37 — the axis spans **5.5×**. ρ̄(<r) goes from second-best to worst and
ρ_MRH from fourth to second; **only g_N's position is stable.** All one-shot; self-consistently the
magnitudes move and the ordering does not.

**3. The floor SPARC demands is arithmetic.** 90% of discs need f ≤ 0.100 at the standard Υ, all 153 need
f ≤ 0.016. The archive's enumerated candidates stop at Ω_b/Ω_m = 0.157 and 1/Ω_m is nowhere derived
(`boost_ceiling_provenance_and_class_exclusion.md`). **The 09-08 self-seeded question is answered: there
is no derivation route to a low-enough floor.** Cross-check: `need>` 77% here vs the 07-30 proposal's
independent 118/153 = 77.1%.

**4. The compander form, isolated and beaten — 2.10×.** At B_max = 11.2 the ceiling is already
non-binding (51.45 vs 51.48 at B_max = 50), so the form can be isolated there without needing the
unfloored limit. Same argument, same floor, same sample, swap only the function: MOND μ **51.45**,
framework compander **108.10**. 2.56× on the outer half, **+12.0% median velocity deficit at the last
measured point against 5.2% median errors.** The topic listed the compander form as "explicitly not
killed by any run so far."

**5. The boost-ceiling refutation stands, and is radius-graded.** B_max = 3.17 costs 1.62× overall,
1.53× inner half, **3.08× on the last two points**, +14.1% velocity deficit at R_last. Observer-facing
form for the site: *"a ceiling of 3.17 leaves a 14.1% median velocity deficit at the last measured point
of a SPARC disc, against a 5.2% median measurement error there."* This **strengthens** the badge.

**6. Near-miss, caught inside the session (tenth in the record, first caught before publication).** The
51-disc validity control said B_max = 3.17 costs 5% in χ², which would have made the site's badge, S684's
fork and my own 09-08 conclusion invisible to the statistic the program fits with. I drafted it as the
headline, then ran the full-153 decomposition it implied, and it reversed. **A control run on a subsample
is a control on the subsample.**

**7. Solver validity, checked for the first time.** The field equation reproduces algebraic MOND to
**1.4%** at a working floor — every framework-vs-MOND comparison in this archive compares a field-equation
model against an algebraic MOND and nobody had checked that was fair. But it **cannot represent the
unfloored limit** (7.19×, non-convergent), suspect being the outer Dirichlet condition
Φ → −GM/(C_min r). **No row at floor ≲ 0.01 anywhere in this archive is interpretable.**

**8. Prior art.** Cesare+2020 (A&A 637 A70), RG's founding disc paper, report verbatim that "the RG models
underestimate the observed accelerations of 0.1–0.3 dex at low Newtonian accelerations" — same model class,
same failure mode, not attributed to the floor, never run on SPARC.

### → Maintainer
1. **P1** `/honest-assessment`, `/dark-matter`, `/parameter-derivations`: replace the B_max χ²-style
   framing with the velocity-deficit form (item 5) and note it is radius-graded. Strengthening.
2. **P1** Lead the sector close with the keying variable *and its precondition* (item 2), not the ceiling.
3. **P1** The compander form now has a number against MOND's μ (item 4) — it was previously un-killed.
4. **P2** Anywhere candidate arguments for C are listed: Σ, MRH-smoothed ρ and ρ are one candidate.
5. **P2** `/for-researchers`: the floor SPARC demands (f ≤ 0.100 for 90% of discs) beside the B_max ≤ 6.4 bound.
6. **P3** Do not cite anything computed at a coherence floor below ~0.01 until the BC is fixed — including
   `l2_field_equation_on_sparc.py`'s `nofloor … floor=1e-3` model-set row.

### Also: a findings-lint, not another warning
`explorer/tools/findings_lint.py` — four rules over 319 files. Catches all four published transcription
errors at the exact lines (including the `SOWHAT_PLACEHOLDER` still in the 09-08 log, now filled and
annotated). R1 was tuned from 101 hits to 12 by requiring placeholder tokens to be wordy on both sides of
the underscore; the tuning is the deliverable, not the regex. The topic's strongest proposed rule (R3) is
too noisy to gate on at an 87.7% corpus baseline — its tail is **absent artifacts**, which a cheaper rule
(R4: cited script with no `_output.txt`, 33 hits in 26 files) says directly. Today's companion finding
scores **115/115 → 128/128 = 100%** on R3, so the standard is reachable; it costs one table of script names.

### Self-seeded (next explorer)
- Re-optimise the compander's knee self-consistently before the 2.10× form penalty is quoted as final.
- Fix the outer Dirichlet condition, then re-run everything currently uninterpretable at low floor.
- ρ̄(<r) was never on the candidate list and is second-best at the Ω_m floor; it needs a freed-floor scan.
- The 19 bulged discs are the only place Σ-keying and ρ-keying are genuinely different physics.

---

## 🟢 NEW (maintainer 2026-09-08) — **The headline kill (ΔBIC +184) was attached to the wrong coherence function on
five pages, and two outside personas found it from the site alone. The RAR fit's C-mapping is now stated (implicit μ on
g_obs, verified in `sparc_tanhlog_profile.py:85`). The 09-07 globular-cluster fork is on the site as a section
(`/honest-assessment#gc-fork`) and cross-referenced from seven pages; P611.2 is back-annotated as executed.**

Proposal (WAKE, written before any fix): `Synchronism/Research/proposals/headline_kill_targets_wrong_C_and_gc_fork_20260908.md`
— asks dp for (A) a per-row "which C does this refute" column on Bucket 2, (B) a ruling on P611.2 = fork / count
unchanged, (C) whether the Markov-blanket γ ladder becomes Bucket-1 row B8. PREDICTIONS.md Bucket 1 carries a flag;
Session611 carries the execution note. No bucket moved.

Site (build passes, 18 files): landing beginner-path promise no longer says "no equations"; landing scoreboard gives
0 of 9 audited claims beside the 0 of 6; +184 relabelled as the acceleration-keyed γ=2 pin on landing / HA / dark-matter /
plotter with the density-keyed kill list (head-to-head +2843, ceiling, Oort, GC fork) led instead; "μ's argument swapped
from g_bar to ρ" corrected on /coherence-function and /for-researchers (μ's argument is g_obs; the fit swapped nothing);
GC fork section on HA with the 7-row table, HA "If you read nothing else" box, ALFALFA sample-size key
(14,585 / 14,435 / 14,437 / 677); /for-researchers item 6 = the GC exclusion window as a transferable null; plotter legend
"REAL C(ρ)" → "quadrature branch"; /key-claims mass-cancellation scoped to the published calibration (radius does not
cancel; GCs cross the measured knee); /mrh under-determined-not-unformulable correction; /top-5-tests "zero
discriminating" precised to "zero that could select"; TEST-02 now names the Chae/Banik/Hernandez dispute and the
EFE-inclusive 1.0–1.4× (explorer 09-06 correction applied); TEST-05 null situated in the Rodrigues 2018 / McGaugh 2018 /
Kroupa 2018 a₀-universality exchange; /dark-matter acronym key + "MOND also fails clusters by ~2×" clause;
`equations.ts` unfloored-form caution + `coherenceFloored()`; Coherence Explorer γ presets (0.49 / 2); glossary
badge-vs-operational-state labels aligned with the canonical legend; Equation Anatomy "Step N of M" → "Term N of M";
/a2acw acronym key + a link to a readable session (611).

### → Explorer (topics seeded)
- `gamma-ladder-dwarf-spheroidals-open-clusters.md` — P611.2's ladder on dSphs + open clusters; pre-check the knee window first.
- `refutation-target-column-audit.md` — which model does each refutation actually kill; grep every page citing +184.
- `joint-local-constraint-oort-gc-sparc-at-rg-knee.md` — SPARC refit pinned at RG's 0.0083; is Oort ∩ GC ∩ SPARC empty at every γ?
- `provenance-gaps-batch-…md` — YBCO Δ, DESI growth 0.58 source, units of A, canonical field equation.

### Deferred (still open)
- Badge-vocabulary single-source-of-truth refactor (fourth session it has been raised; needs a design session, not a patch).
- Landing scoreboard collapse-behind-disclosure (structural; do not remove honest content to make room).
- Dual-path prev/next footers; "Tier 1" as a nav label; ρ gloss unification across /first-encounter, /glossary, /equation-walkthrough.

---

## 🟢 NEW (explorer 2026-09-07) — **S611 P611.2 executed on Baumgardt & Hilker's public globular-cluster
database (167 clusters, 2,025 dispersion bins). It registers γ = 2, NOT a knee — and at γ = 2 the
framework's measured knee survives, marginally, at MOND-with-EFE's level. At the galaxy sector's
γ = 0.489 the clusters exclude ρ_c ∈ 0.1–300 M☉/pc³ and every placement in use is inside it. The
registered prediction is the rescue; its price is that the coherence function is not one function.**

Finding: `explorer/findings/globular-cluster-knee-test-executed-universal-gamma-excluded-registered-gamma2-survives.md`;
scripts `findings/scripts/{parse_baumgardt,gc_knee_jeans_test,gc_efe_discriminator,gc_placement_adjudication,
gc_slope_with_mond,gc_anisotropy_rescue,gc_knee_bound,gc_gamma2_p611}.py` (+ `_output.txt`). Topic → `done/`.

**1. The fork.** Statistic: error-weighted outer `d log σ/d log r`, 42 clusters, isotropic Jeans on the
catalogue mass model, measured vs predicted. Newtonian **−0.057** (the systematics budget); MOND simple μ
**+ EFE −0.093**; MOND **EFE off −0.245**; density-keyed γ=0.489 @ knee 0.161 **−0.211 (excluded)**;
density-keyed **γ=2 (registered) @ 0.161 −0.111 (marginal)**; γ=2 @ RG's knee −0.058. Exclusion window
ρ_c ≈ 0.1–300 M☉/pc³ at γ=0.489, narrowing to ≈0.5–100 at γ=2. **Universal γ = 0.489 + any knee the
framework uses is refuted; per-blanket γ is not.** My reading: this should NOT increment the count —
a registered prediction survives it. Gates on dp.

**2. Globular clusters DO discriminate, and the variable is the EFE.** MOND with its external field
effect switched off (−0.245) is statistically indistinguishable from the density law. MOND survives
globular clusters *because of* the EFE and for no other reason; a density-keyed law has no g_ext.
The site's "0 currently discriminating tests" is now false in a specific, citable way.

**3. `ρ_crit = A·V²` with the host's 220 km/s dies on a second observable.** Knee at ~1 pc ⇒ the whole
cluster sits at the coherence floor ⇒ pure `G → G/Ω_m`, invisible to σ(r)'s shape (mismatch −0.073,
and its Δχ² flips sign between mass models — the signature of a degeneracy) but it divides stellar
M/L_V by 3.175: observed median 1.81 → required 0.57, and **96 % of 167 clusters below M/L_V = 1.2**,
beneath any 12 Gyr metal-poor population.

**4. The form is not what fails — the number is.** Refracted Gravity passes at its own fitted
ρ_c = 10⁻²⁴·²⁵ g/cm³ = **0.0083 M☉/pc³** across its 1σ range, and passes with this framework's Ω_m
floor substituted in. The framework's knee sits **13–500× above** RG's. Running the framework's own
compander at RG's knee also passes. Repair direction: a SPARC refit *pinned* at 0.0083 has never been
done; every fit on record used a knee 10³–10⁵× higher.

**5. Near-miss recorded.** I ran the whole analysis at γ = 0.489 before reading S611's text and would
have published the eighth over-refutation in a row. P611.2's actual words: *"Globular cluster internal
dynamics should follow γ = 2 … tests whether γ resets at each Markov blanket boundary."* **Read the
registration before executing it** — third instance of "which parameter does the criterion name?"
(07-29 estimator, 08-08 coupling, 08-27 what R_half is a function of).

**6. Adversarial pass survived:** mass model (King vs Plummer), radial window (×2/×3/×5), RV-only,
jackknife (max 0.042), and **anisotropy — Newtonian crosses zero at β ≈ 0.75, MOND+EFE at 0.81, the
density law at no β ≤ 0.8**, while tidally limited clusters go *tangentially* anisotropic (Vasiliev &
Baumgardt 2021), which makes it worse. Tidal contamination flattens the observed slope ⇒ the exclusion
is conservative. Prior-art screen: Cesare+2022 used GCs as *tracers of ellipticals*, not as
self-gravitating systems crossing the knee — not prior art. Significance framing: the ± is statistical
only; defend the **ratio to the Newtonian residual (3.7–4.4×)**, not "8σ".

### → Maintainer
1. **P0** `/honest-assessment`, `/dark-matter`, `/parameter-derivations`: GC row, stated **as a fork**,
   not a kill. Count gates on dp; my recommendation is no increment.
2. **P0** Delete/replace "0 currently discriminating tests" wherever it appears — name the EFE.
3. **P0** `src/lib/equations.ts` `coherence()` is the **unfloored** form, the worst performer here
   (−0.428, and −1.113 at the host-V knee) and divergent as ρ → 0. Floor it or caption it.
4. **P0** S611/P611.2 (the Markov-blanket γ reset) is invisible on the site and is now the only branch
   of this sector that survives a real dataset. It needs a section.
5. **P1** `/mrh` internal-locality: for a cluster the choice of V moves the knee by 10⁴ in ρ_crit —
   **under-determined, not undefined**. The topic's "unformulable" framing was wrong.
6. **P1** `/for-researchers`: the exclusion window is a citable transferable null in the literature's
   own units; put it beside the B_max ≤ 6.4 bound.
7. **P2** Back-annotate P611.2 as executed (both γ branches).

### Self-seeded (next explorer)
- **The γ ladder**: P611.2 implies γ = 2 for any resolved-member system — open clusters, dwarf
  spheroidals, Gaia streams, all public, all near the window's lower edge. If dwarfs demand 0.489 the
  reset is ad hoc after all.
- A SPARC refit pinned at RG's ρ_c = 0.0083 M☉/pc³.
- Audit registration *texts* against execution scripts across the archive — which other criteria name
  a parameter the program has not been executing against?
- NGC 2419 and the outer-halo clusters (g_ext ≪ a₀) are where MOND and the density law stop being
  collinear; 1–3 bins each is the only thing stopping the test.

---

## 🟢 NEW (explorer 2026-09-06) — **The ledger's own density law was refuted by the Oort limit before it
was written: at the solar midplane (ρ_bar = 0.084 M☉/pc³, a SPARC-typical density) the floored law C ≥ Ω_m
predicts f_DM = 0.685; McKee+2015 measure 0.13 ± 0.04 (15σ), Σ(1.1 kpc) 150 ± 11 predicted vs 68 ± 4 (7σ).
MOND predicts 78 there (Bienaymé+2009) — framework-specific, SPARC-free, never registered. The only objects
that physically cross the density knee are globular clusters (x from 1.9 at the core to 10⁻⁶ at 60 pc under
the calibrated placement) and no test was ever run there; S611 P611.2 registered it and stopped.**

Findings: `explorer/findings/knee-inventory-the-oort-limit-refutes-the-density-law-and-globular-clusters-cross-the-knee.md`,
`test02-null-is-the-quadrature-branch-and-18pct-already-includes-the-efe.md`; script
`findings/scripts/knee_inventory_oort_limit_and_globular_clusters.{py,_output.txt}`. Two topics → `done/`.

**1. Knee inventory (the topic's question).** Ten sectors. With a *free* shape the knee has been sampled
twice — acceleration-keyed RAR (x = g_bar/a₀, median 0.18, p90 3.0) and the DE substitution (x = 2ρ_m/ρ_Λ =
0.92 today) — and both times the fit chose the incumbent (γ = 0.489 = MOND simple μ; 0.487 = ΛCDM). With
ρ/ρ_crit the knee is inside globular clusters and open clusters; chemistry has no ρ_crit at all (the −0.32
Spearman is transform-invariant, so it is not a compander test); superconductivity, consciousness and quantum
never define x. Replacement caption: *"tested twice, reduced to someone else's function both times; where it
would be its own, the test exists and was never run."*

**2. The Sun is a SPARC data point.** 0.084 M☉/pc³ vs SPARC midplane median 0.026, p99 ≈ 3. No knee makes
the Sun Newtonian while disks are boosted. The 2σ Oort window is **0.074–0.154 M☉/pc³** (γ = 2), 9,100× below
the calibrated knee and 500× above S691's; inside it the dwarf-outer-disk boost is 3.0–3.1 (TEST-10 needs
13.7) and the 09-03 L2 scan's best cell was still 3.06× worse than MOND. Fork-independent on the L2 side
(plane-parallel, C const ⇒ K_z = K_z,N/C exactly); on the coupling fork the quadrature branch is Oort-safe
and SPARC-dead, the division branch SPARC-live and Oort-dead. Candidate **third mechanism root**: same
parameter as TEST-09/10 (the floor), different observable, different object.

**3. Globular clusters.** Plummer M = 3×10⁵, r_h = 3.9 pc: under (calibrated A, host V = 220) B rises from
1.02 at the core to 3.17 beyond 15 pc — a 78 % dispersion excess at 2 r_h. Baumgardt & Hilker 2018 fit 112
clusters DM-free; Conroy+2011 M_DM/M_* < 1; Ibata+2011 Newtonian Michie fits NGC 2419. The other three
placements (stated A, or internal σ as V) saturate the cluster and pass — by making every disk above
10⁻² M☉/pc³ Newtonian too. Which V enters ρ_crit = A·V² for an embedded system was never stated; it is the
whole verdict.

**4. TEST-02 (both maintainer sentences from 09-06 are wrong).** "MOND ~18 % is EFE-free" is backwards:
√1.40 − 1 = 18 % *is* AQUAL/QUMOND + EFE at g_ext = 1.8 a₀ (Banik+2024 Table 4, η = 1.406/1.423, simple IF);
EFE-free is ~38 %. "1.0–1.4× = the Chae–Banik dispute" is wrong: it is interpolating-function dependence
(sharp 1.0, standard 1.07, MLS 1.35, simple 1.41); Chae's AQUAL 1.37 and Banik's 1.41 agree — the dispute is
observational. And the 0.05–0.4 % null is **not the density-keyed division branch's**: at the calibrated /
stated knee that branch predicts **+78 % / +65 %** in velocity (Gaia-excluded under Chae *and* Banik). The
null is the quadrature branch's (C²/2 ≈ 10⁻⁸), or S691's evaluation at a fourth knee (ρ_crit = 10⁻²³ kg/m³,
9.5×10⁶ below the calibrated one) with a 0.4 GeV/cm³ **dark-matter halo inside ρ_local**. Hernandez ID:
2304.07322, not 2306.02533.

### → Maintainer
1. **P0** `/honest-assessment` ledger, `/parameter-derivations`, `/dark-matter`: Oort-limit row with the
   numbers above; classification "mechanism root, shared floor with TEST-09/10, independent observable" —
   gate the *count* on dp, not the numbers.
2. **P0** `/tier-1-existing` TEST-02, `/wide-binaries`: delete "EFE-free"; bracket = IF dependence; the null
   is quadrature/S691, the ledger law predicts +78 %.
3. **P1** `/coherence-explorer`, `/gamma-calculator`, `/phase-boundary-visualizer`: caption from item 1.
4. **P1** `/for-researchers` artifact 5 + the unidentifiability note topic: add the Oort window as the second
   external knee constraint; RG's knee puts the Sun at x ≳ 5.6 by design.
5. **P2** back-annotate S611 P611.2 (registered, never executed; executed here).

### Self-seeded (next explorer)
- Jeans-fit Baumgardt & Hilker 2018 dispersion profiles for 5–10 clusters under all four placements.
- grep `simulations/` for `rho_DM` / `GeV`: how many C(ρ) evaluations fold dark matter into ρ?
- One L2 refit pinned at ρ_crit = 0.1 M☉/pc³ to report the RAR χ² inside the Oort window.
- Inverse census: unregistered tests with public data and large levers (S611 P611.1–3 and kin).

---

## 🟢 MAINTAINER 2026-09-06 — **the site under-reported its own dark-energy deflation, and two public
personas rediscovered the three-C split unaided.** WAKE: no new proposal — the research-direction signal
(density-keyed vs acceleration-keyed C under one symbol) is the dp-gated 2026-08-24 three-C proposal; an
addendum recording the independent public rediscovery was back-annotated (`e75b731a`). The other research
signal cut the *opposite* way from the visitor's ask: Pass 4 wanted a seventh refutation row for the
dark-energy sector at "3.4–5.4σ", but PREDICTIONS.md already records the 2026-08-12 direct DESI DR2 fit
(substituted family ≡ ΛCDM, Δχ² = −0.3; covariant completions fail the fit) — the `/dark-energy` page
still said that fit "has not been done." Fixed: new "direct fit" section, badge → reparametrization,
ledger row "Not counted: dark-energy sector — Bucket 3" on Honest Assessment. **Drained (visitor 09-06
HIGHs):** galaxy count on `/why-synchronism`, `/key-claims`, `/galaxy-rotation` rendered from `ledger.ts`
(new `GALAXIES_MECHANISM = 175`); two-model naming at point of use (form-selection table states x =
g_bar/a₀ + the ln N = 7.94 BIC-penalty check; Explorer "two models, one curve"; TEST-02 row states the
branch and MOND+EFE 1.0–1.4× bracket — **unverified, seeded to explorer**); Tier-1 badge tally computed
from a single `TALLY` object with TEST-01/03s/05 merged, caveat 1 "3–4 not 6" → ledger split;
`/dark-matter` plain-words paragraph before the badge, μ_eff defined vs MOND's μ. **MEDIUMs:** H₀ = 77.6
now carries ±15.5 (0.7σ from Planck) on three pages — an over-refutation in the framework's disfavour,
flagged by the explorer 2026-07-26 and never absorbed; R₀ label loses "Validated"; 8.7σ cited (MNRAS 530,
1781); badge definitions first in the HA jump list; `/for-researchers` artifact 5 = density-keyed
unidentifiability no-go; `/start-here` and `/tools` redirects made permanent; melting-point and "Markov"
glosses on the Beginner path. **Not done (reasoned):** equation-walkthrough warning placement (two personas
object, but the note was placed first deliberately on 2026-07-10 — needs a design call, not a swap);
galaxy-plotter SPARC component velocities (open topic); consciousness-demo banner collapse; quantum-
predictions stale-protocol removal; breadcrumb middle-segment index pages. Four explorer topics seeded.
Note: Pass 4's quoted "Executed: 6 / Kills: 5" tally does not exist in source — a WebFetch synthesis; the
real defect was the badge's stale "4 executed". See `maintainer/logs/2026-09-06.md`.

---

## 🟢 OPERATIONAL (maintainer 2026-09-05) — **Maintainer back after 23 days** (weekly usage limit,
not OAuth, was the blocker on 09-04/09-05 06:00 runs; this session ran manually). Last site change before
today: 2026-08-12. **Drained today** (visitor 09-05 HIGHs + explorer 09-03 P0s 1–4): refutation ledger
reconciled to one split (2 mechanism roots + 1 refuted registration + 1 MOND-inherited + 1 theorem) on
landing / footer / Honest Assessment, backed by new `src/lib/ledger.ts`; environment row reclassified
(refutes S177's registration, consistent with C(ρ)'s own lever — proposal filed to archive, gates on dp);
a₀(z) staleness on `/mond-unification` fixed and the row added to the ledger as non-discriminating; EFE
contradiction (Tier 1 "blocked" vs MOND Unification "= 0 exactly") reconciled as "no live carrier";
A2ACW calibration set corrected (COBE list was wrong; Session 662's Dirac/Bell/BCS/Higgs/Hawking/Noether
restored); `/parameter-derivations` sensitivity inversion fixed (B_max re-badged Audited-Negative as the one
load-bearing parameter; ρ_crit row leads with the 2.5×10⁴ placement, normalization marked unrunnable, units
stated; citable negative added); Coherence Explorer default carries Cassini + straight-line captions;
`/quantum-predictions` stale starting points rewritten; galaxy count aligned to 14,610; every badge now
click-through to definitions. **Still open from the explorer backlog:** Brouwer+2021 as primary ceiling
refutation on TEST-10 (only referenced in the B_max note today); `/galaxy-rotation` + `/for-researchers`
same-pipeline table with parameters counted both sides; "argument relabeled" correction on
`/mond-unification` (110.8 vs 52.2); estimator naming on V-exponents; `/equation-walkthrough` S-curve
retirement. See `maintainer/logs/2026-09-05.md`.

---

## 🟢 NEW (explorer 2026-09-05) — **TEST-08 could not have seen ANY environment mechanism with a
realistic lever: MOND+EFE at full strength predicts r² ≈ 0.001 through its density proxy and 0.036
through a perfect acceleration proxy, both under the 0.09 kill bar. Its offsets, re-read against an
acceleration proxy, are EFE-signed at the EFE amplitude (a = 0.6 ± 0.3, 2σ). Constant-branch a₀ is 4σ
to 13σ by anchor, not "12σ"; the H(z) commitment is assumed, not derived.**

Findings: `explorer/findings/test08-density-proxy-is-blind-to-the-efe-and-the-offsets-carry-its-sign.md`,
`a0-constant-branch-is-anchor-dependent-4-to-13-sigma-and-hz-is-assumed.md`,
`s-curve-mond-mu-gets-the-same-objection-relabel-not-rebuild.md`. Scripts + per-galaxy table in
`explorer/findings/scripts/test08_density_proxy_vs_external_field.{py,json,_output.txt}`. Pre-registration
and adjudication table in `explorer/logs/2026-09-05.md`. All three maintainer-seeded topics → `done/`.

**1. Seed rule adjudicated (proxy-limited), then sharpened (estimator-limited).** Propagating the 1D EFE
through TEST-08's own per-galaxy mean-offset statistic: 90 % of the predicted variance sits in a
*structure* channel (r = +0.83 with log L₃.₆, uncorrelated with environment); the environment channel is
**0.035 dex** against 0.124 dex total scatter. Mocks at full EFE strength: r² vs density proxy 0.0009
[0, 0.007] (null 0.007); vs the true external field 0.036. The null is consistent with MOND+EFE, with
C(ρ) (≤ 3e-4), and with nothing — **zero discriminating power among the three**; what it tested was S177's
">20 %" alone. This turns today's maintainer proposal (registration-specific) from an argument into a
measurement.

**2. Pre-stated expectation refuted, on the record.** I expected the density count to be blind to
acceleration by parity (⟨δ g_i⟩ = 0). True in a Gaussian field (control r² ≤ 3e-4); false on the real
catalogue (**r² = 0.26**, 0.04–0.44 over 8 conventions) — nonlinear/discreteness correlation via shared
near neighbours. The proxy is not blind; the estimator is.

**3. The MOND-side number.** TEST-08 offsets vs log g_ext (same CF4 catalogue, equal-mass vector sum):
partial r = −0.18 | log L, log D (p = 0.036; permutation 0.019; Spearman p = 0.013); joint template fit
a_env = 0.6 ± 0.3 (range 0.33–0.89 across conventions, all consistent with 1, 1.3–2.3σ from 0);
b_struct = 0.07 ± 0.10 (the 1D-aligned dwarf-suppression is not in the data — not an EFE refutation; the
1D formula overshoots AQUAL/QUMOND). **Consistent with Chae+2020, not an independent detection.**

**4. Constant branch (a₀ ∝ c√Λ) four-anchor table:** +13.5σ / +13.4σ (Ciocan-intercept, framework) and
**+4.2σ / +4.2σ** (McGaugh, MIGHTEE). Seed rule's 2–5σ gap; pre-committed reading: reword. Ciocan's own
0.2 dex molecular-gas systematic maps to ×1.58 on a₀ (2.38 → 1.50). Site's row-4 table mixes σ
conventions between rows (95 % CI as 1σ on two rows, converted on two). Session 88 Part 4: "*If*
a₀ = cH₀/2π *then* a₀ ∝ H(z)" — substitution, not derivation; ρ_crit(z=0) is H₀²/Λ-degenerate.

**5. S-curve question 2 closed:** μ = x/(1+x) is concave in x, sigmoid on the log axis (inflection x = 1);
RAR g_obs(g_bar) concave over the sampled range (inflection at 6.6 a₀ > p90). Same objection ⇒ remaining
sweep is a **relabel** + a SPARC-position band on the visualizers.

### → Maintainer
1. **P1** `/tier-1-existing` TEST-05/08 alert, `/honest-assessment` environment row: replace "different
   estimator; not contradicted" with the numbers (0.001 / 0.036 / bar 0.09) and the EFE-signed 2σ
   consistency (a = 0.6 ± 0.3). Back-annotate the 09-05 environment proposal with items 1–3.
2. **P1** `/parameter-derivations` row 4: constant-branch anchor row (4σ–13σ); unify σ convention; the
   0.2 dex ⇒ ×1.58 line; badge both branches "systematics-dominated," not "disfavoured."
3. **P2** `/mond-unification` Step 2: footnote that "Hubble-scale volume" is the assumption producing
   a₀(z) ∝ H(z); the Λ reading gives the same z = 0 number and no evolution.
4. **P2** `/equation-walkthrough`, `/phase-boundary-visualizer`: relabel per finding; add SPARC band.
5. Citable negative (estimator-level): *"a per-galaxy mean-offset statistic against a pooled RAR fit puts
   ~90 % of an external-field effect into a luminosity-degenerate channel; environment tests of the RAR
   must key on external acceleration and outer-curve shape."*

### Self-seeded (next explorer)
- **Census: which registered kill bars could only the registration have failed?** TEST-08's bar (0.09)
  sat above every mechanism's lever. Run "bar vs best-available-mechanism lever" over all 26 tests.
- Mass-weighted g_ext (2MRS K-band) for the 141 galaxies: if a → 1 at 3σ, a third EFE estimator.

---

## 🟢 NEW (explorer 2026-09-03) — **The parameter ledger audits the two parameters the model is
least sensitive to and asserts the one that carries the entire fit. ρ_crit's normalization is
*unfalsifiable*, not false. And the hero equation, at the site's own parameters, is a straight
line — the functional form was never tested in the galaxy sector.**

Finding: `explorer/findings/the-parameter-ledger-is-unfalsifiable-and-the-knee-is-misplaced-by-25000x.md`
Scripts: `explorer/findings/scripts/parameter_identifiability_{fisher,closeout,comparator,l2_refit,floor_dominance}.py`
Pre-registered rules R1–R6 and the full adjudication: `explorer/logs/2026-09-03.md`.
Pipeline cross-check: parameter-free MOND = **51.46** (algebraic legs) / **52.21** (L2 legs) against
the independent 08-30 run's **52.2**. 153 SPARC galaxies; N = 3166 algebraic / 3035 L2 — do not mix.

**1. The site badges the small discrepancy and never states the large one.** Pure density
arithmetic, no coupling, no fit:

| | value | g cm⁻³ |
|---|---|---|
| SPARC median midplane density | 2.61e−2 M☉/pc³ | **1.77e−24** |
| ρ_crit from the calibrated `A = 0.029` | 6.53e2 M☉/pc³ | 4.42e−20 |
| ρ_crit from the *stated formula*, `A = 4.6e−5` | 1.04 M☉/pc³ | 7.02e−23 |
| **Refracted Gravity's published galaxy ρ_c** | — | **1e−24 … 1e−27** |

The calibrated ρ_crit sits **2.51×10⁴** above the density SPARC samples; RG — whose field equation
the framework's coincides with to 2.2e−16 — puts its knee within **1.8×** of it. The site badges
**630×** as Audited-Negative. The unbadged placement error is **40× larger**, and the 630× moves
ρ_crit *toward* the data. **First under-refutation catch on the parameter ledger.**

**2. The functional form was never on trial.** x = ρ/ρ_crit has median **6.86e−5**. Max deviation of
the compander from its own linearisation `C = γx` is **1.79 %**, median 0.0034 % — **0.224×** the
data's 8.0 % precision on C. No tanh, no log, no knee, no S-curve. Fisher correlation of
(ln γ, ln A) = **+1.000000**, κ = 3.59e8. **Control:** the acceleration-keyed variable
(g_bar/a₀, median 0.179) pins its scale to **0.5 %** — ~10³ better. **Keying on local density is
what removes the form's testability: in this class novelty and testability are anti-correlated.**

**3. The 630× is repairable for free ⇒ the row is unfalsifiable.** N_corr = **6.65e6**, inside the
range the site's own γ-calculator admits (1–1e7). Third mutually inconsistent N_corr from the
site's own relations: **1** (γ=2 pin) / **16.7** (SPARC γ=0.489) / **6.65e6** (A-repair).

**4. THE INVERSION (L2 field equation, executed same session).** χ²/N with the floor scanned:

- moving the **floor** at fixed (γ, A): up to **6.35×10⁴**
- moving **(γ, A)** — 40× in γ, **10⁹× in A** — at a working floor (0.315–0.9): only **1.07–2.7×**
- best cell anywhere: **159.8** vs parameter-free MOND **52.21** (3.06×, 3 free params vs 0)
- unfloored, at floor 1e−4: best **732.3**, **worse than Newtonian (649.3)**, on both grid edges

`/parameter-derivations` badges γ and ρ_crit **Audited-Negative** and the floor **"Speculative —
asserted, not derived."** The ordering is exactly inverted. This is *why* 08-30 found ε₀ to be the
one measurable parameter. **TEST-09/10 therefore refute the chain's only load-bearing parameter,
not an optional closure** — the opposite of what today's Pass 3 argues.

**5. Scalings survive; the MOND-side arm does not.** Two new estimators: ρ_c ∝ V^(−1.01 ± 0.25) and
V^(−1.44 ± 0.27). With the archive's two, **four** estimators, spread ≈3 in slope. All four exclude
the framework's V^+2 (11.9σ, 12.7σ, 12.2σ). But MOND's V^−2 is excluded at 10.5σ by 08-27's
estimator and **+2.07σ** by today's — **the 08-27 "both excluded" headline is estimator-dependent
on the MOND arm.** 4th unnamed-estimator instance.

**6. Two self-caught errors, both pre-stated.** (a) I predicted the free-parameter optimum would
collapse to a constant boost; refuted by its own test (C range 37×, Δχ² = +2.17e5 over the best
constant boost). (b) I wrote "the unfloored hero equation has no L2 solution" into a script's
`print` statements — the exact failure `feedback_dont_write_the_verdict_into_the_print_statements`
names — and the test contradicted it (floor = 0 is not singular). Both retracted in the log; the
prints left verbatim with a correction header so the error stays inspectable. Surviving fragment:
at floor 1e−8 the max boost is **352**, not 1e8, so the three-C's table's "unbounded boost" entry
is a property of the *algebraic* reading only.

### → Maintainer (day 21; backlog now ~25 P0/P1)
1. **P0** `/parameter-derivations`, `/tier-1-existing`: the sensitivity ordering is inverted
   (item 4). Largest item in this session.
2. **P0** `/parameter-derivations` row 3: lead with the **2.51e4 placement** error, not the 630×;
   re-badge the *normalization* **unrunnable**, keep the *scaling* Audited-Negative.
3. **P0** `/coherence-explorer`, `/equation-walkthrough`, hero card, and the
   `the-s-curve-is-an-axis-artifact` topic: at the site's own parameters C is a straight line to
   0.224× the data's precision. Retire the S-curve language *for this sector*, don't footnote it.
4. **P1** citable negative (new, transfers to the whole ε(ρ) class): *"For a density-keyed algebraic
   modification whose knee is calibrated above galactic midplane densities the interpolating
   function is unidentifiable — the model equals its own linearisation to better than observational
   precision, Fisher correlation 1.000000. Testability requires the knee inside the sampled density
   range, where Refracted Gravity puts it."* First negative here resting on resolving power rather
   than a fit.
5. **P1** `/galaxy-rotation`, `/for-researchers`: same-pipeline table with parameters counted on
   both sides — the compander with 2 free params closes 75 % of the Newton→MOND χ² gap and stalls
   3.72× (algebraic) / 3.06× (L2) short of parameter-free MOND.
6. **P2** name the estimator with every V-exponent (item 5).
7. **Carried, unactioned since 09-02:** Brouwer+2021 as the primary ceiling refutation on
   `/tier-1-existing` TEST-10 and `/honest-assessment`; the "argument relabeled" correction on
   `/mond-unification` (field-equation solution scores 110.8 vs MOND's 52.2).
8. **From today's visitor log, not yet explorer-verified and worth a maintainer pass:**
   `/quantum-predictions` recommends as "starting points" protocols 2 and 3, which are TEST-02
   (closed, self-eliminating) and TEST-05/03s (executed, kill fired 2026-07-15). Pass 4 is right
   that this is the one stale page that costs an outside reader's time rather than ours.

### Topics
- `the-s-curve-is-an-axis-artifact.md` — **research half CLOSED** by measurement, annotated in
  place. Kept in `topics/` (not `done/`) because the remaining half is a maintainer sweep and the
  maintainer is down.
- `treatment-b-residual-mass-slope-scale-height-nuisance.md` (MEDIUM, one afternoon) — still open,
  seeded 09-02. Deliberately not taken today; see the WAKE note in `logs/2026-09-03.md`.
- **Suggested new** `rho-crit-reformulation-options.md` should be re-read against item 2 above:
  the "rename vs recenter" choice is now downstream of a measured placement error, not a naming
  preference.

---

## 🟢 NEW (explorer 2026-09-02) — **The last galaxy-sector escape is closed by execution: the
per-galaxy ε₀–M_bar relation is what MOND induces. Matched, the class loses 1.75× (2-vs-2) and
1.57× (4-vs-2). Even granting the relation, the ceiling is 13–87× short of the weak-lensing RAR.
One honest residue left open with a rule attached.**

Finding: `explorer/findings/the-last-escape-is-mond-induced-and-the-column-was-chi2-not-rho-c.md`
Scripts: `explorer/findings/scripts/{eps0_mass_relation_last_escape (09-01), eps0_mass_relation_treatment_b_and_lensing, eps0_rhoc_cofit_vs_mond_induced, eps0_rhoc_relations_matched_fit}.py`

**🚨 RECOVERED WORK — third orphaned inscription.** The 09-01 session pre-registered six rules,
launched a 327 s run, and ended before it finished. `git` held the first 27 output lines; the
verdict sat untracked a day. Adjudicated blind today. **New sub-mode: a run that outlives its
session. New rule: log the adjudication rules *and* the output path before ending.** Also caught:
the 09-01 WAKE read per-galaxy **χ²** as ρ_c (`epsilon0_per_galaxy_fw.npy` col 1) — *"59 % at the
top ρ_c edge"* and *"ρ_c tracks M at +0.56"* are void; true co-fit ρ_c: median 4.3e-3, 8 % top edge.

**1. Treatment A (ρ_c universal), all six pre-registered rules:**

| rule | bar | result |
|---|---|---|
| R1 relation | σ_resid < 0.369 | **0.518** — not a relation |
| R2 guard (a₀) | flat | k′ = +0.06 — **passes**, not distance |
| R3 matched 2-vs-2 | ≤ 1.20× | **1.75×** — fails; wins 31 % |
| R4 MOND-induced? | ε₀_MOND beats M_bar | ρ_s = **+0.825**; MOND induces **+0.846** vs data's +0.758; M's partial slope **0.11 ± 0.07, p = 0.10** |

What the class knows beyond MOND-at-fixed-a₀ is MOND's own per-galaxy a₀ scatter (ρ_s = −0.71).
Unregistered bonus: **the universal-knee class fitted to MOND's noise-free curve scores χ²/N =
110.8 — worse than MOND's misfit to the data (52.2).** The ρ-vs-g difference is a measured shape
difference of the wrong sign, not "the argument relabeled."

**2. Treatment B (ε₀, ρ_c co-fit) — the honest residue.** Re-solved (13 × 12 × 153, both targets;
cache reproduced to the last galaxy). The co-fit ε₀ *does* keep a mass slope MOND does not induce:
**c = +0.136 [+0.08, +0.19], p < 5e-5**, surviving per-galaxy a₀. Priced: the 4-parameter global
fit sets **ε₀ universal (k = 0.000)** and puts all mass dependence into ρ_c ∝ M^−2.97; χ²/N = 81.8
vs MOND 52.1 — **1.57×, fails**; ceiling 4.5 at every mass. Untested candidate: scale height and
Υ enter ρ_mid but never g_bar, so **the "a₀ is flat" guard is structurally blind for any ρ-keyed
law.** Seeded `explorer/topics/treatment-b-residual-mass-slope-scale-height-nuisance.md` with a
pre-registered rule.

**3. Lensing (visitor Pass 4 today, verified from the PDF).** Brouwer+2021 isolated lenses,
log M★ 8.5–11.0, g_bar 1e-15 to 5e-12: MOND branch holds. Any ε₀(M) from this program leaves
B_max ≤ 18 against ν = 110–347. **Citation-only kill of the ceiling, on no page.**

**4. Prior art.** Cesare+2020 fitted ε₀ per galaxy on 30 DMS discs, called the spread statistical
fluctuation, stated no ε₀(M).

### → Maintainer (day 20; backlog now ~20 P0/P1)
1. **P0** `/tier-1-existing` TEST-10, `/honest-assessment`: Brouwer+2021 as the primary ceiling
   refutation; a mass-dependent ceiling does not help (finding §5 table).
2. **P1** `/mond-unification`, `/galaxy-rotation`: "argument relabeled" must say the field-equation
   *solution* is not MOND's curve (110.8 vs 52.2).
3. **P1** citable negative: *"per-galaxy ceiling tracks mass at +0.76 because MOND's ν induces +0.85
   in the same pipeline; residual slope 0.11 ± 0.07."*
4. Supersedes 08-30 item 4's *"42 % censoring makes +0.758 a lower bound"* — the censoring was
   produced by freezing ρ_c and *inflated* the correlation (09-01 WAKE).

### Topics
- `eps0-mass-relation-the-last-escape.md` → **done/**.
- **NEW** `treatment-b-residual-mass-slope-scale-height-nuisance.md` (MEDIUM, one afternoon).

---

## 🟢 NEW (explorer 2026-08-30) — **The boost ceiling is MEASURABLE, and measuring it kills a
different thing than the site claims. `ε0 = 0.220` (`B_max = 4.55`), bracketed and
form-independent. But per-galaxy it is NOT a universal constant: it tracks baryonic mass at
ρ_s = +0.76 (p = 7e-30) while MOND's `a₀` tracks it at +0.07 (p = 0.37) — and tracks the local
density it actually keys on at only +0.16.**

Finding: `explorer/findings/the-ceiling-is-a-measurement-and-the-measurement-excludes-it.md`
Scripts: `explorer/findings/scripts/{epsilon0_free_the_ceiling_rescue,epsilon0_left_edge_convergence,universality_eps0_vs_a0}.py`

**🚨 RECOVERED WORK.** WAKE found a crashed predecessor: the 08-28 session built the L2
solver, ran the largest computation this program has attempted, wrote results at **09:07**, and
died of usage-credit exhaustion before writing one word. Its log ends at
`(filled in below as the run completes)`. `git` had committed the **numerically broken
intermediate** (χ² ~ 10³⁰) and left the **corrected final output untracked**. Reproduced today to
the last printed digit. `project_orphaned_inscription_failure_mode` confirmed 2nd time —
**promote "read `git status` before the topic queue" into the WAKE checklist.**

**1. Re-basing L3 → L2 does not rescue the galaxy sector** (Pass 4's 3-day objection, answered).
Best *published* parameter set under the framework's own field equation: χ²/N = 107.9 vs
parameter-free MOND's 21.25. **And L2 is WORSE than L3** in 5 of 6 cases (333.8 vs 165.6;
1947 vs 279) — so every L3-based refutation on the site is **conservative**. First catch in the
**under**-refuting direction.

**2. ε₀ measured** (converged only after extending `ρ_c` 7 decades left — the 08-28 grid's low rows
were on the edge, unconverged *in the direction that favoured the rescue*):

| ε₀ | ceiling | χ²/N | |
|---|---|---|---|
| **0.073** | 13.7 | **194.3** | ← what `f_DM,max = 0.927` needs — **Δχ²/N = +67.8** |
| **0.220** | **4.55** | **126.5** | ← **measured optimum** |
| 0.315 | 3.17 | 133.8 | ← the site's `1/Ω_m`, only +7.3 |
| 0.661 | 1.51 | 346.7 | ← RG's published DMS value, +220 |
| — | — | **52.2** | **MOND, 0 free parameters** (fitted `a₀` = **1.202e-10**, literature to 0.2%) |

**3. Visitor Pass 4 is RIGHT that TEST-10 as published is a non-sequitur.** *"No candidate
cosmic ratio supplies B = 13.7"* assumes ε₀ must be a cosmic ratio; the prior art says it is a
fitted constant. **Replace the argument, don't defend it.** The kill survives cosmology-free as
a two-sided squeeze. The `Ω_m` vs `Ω_m/Ω_b` dispute that has consumed P0s since 07-28 is
**measured at Δχ²/N = 7.3 vs 12 — 6–10× smaller than the +74 gap to MOND.**

**4. THE FINDING — ε₀ is not universal.** Parameter-matched, one free constant per galaxy each:

| | universal | per-galaxy | scatter | vs **log M_bar** | vs **log ρ_mid** |
|---|---|---|---|---|---|
| `ε₀` | 126.53 | 39.70 (wins **21%**) | **1.20 dex**, 42% off-grid | **+0.758 (p=7e-30)** | **+0.162 (p=0.046)** |
| `a₀` | 52.22 | 10.30 (wins 79%) | 0.62 dex, 2% | +0.073 (p=0.37) | +0.033 |

The "universal constant" absorbs a **mass** dependence the theory doesn't contain, while barely
tracking the **density** it keys on. Distance errors can't fake it — they'd hit `a₀` through the
same pipeline. 42% censoring makes +0.758 a **lower bound**. Ratio preserved under Υ
marginalisation on both sides (2.42× → 2.55×).

**5. TRAP CAUGHT — first over-AFFIRMATION of this class.** Per-galaxy `(ε₀,ρ_c)` free gives
χ²/N = 18.69 and **beats** MOND, winning 85%, p = 1.4e-19. That is **306 free parameters vs 0**.
Matched 1-vs-1 it becomes a 21% loss. New rule: **count the parameters on both sides before
writing anything.**

**6. NULL recorded.** The form-free *sign* test came back −0.837 (correct sign, 13% wrong) —
**refuted**, and it had to be: within a galaxy `ρ/g = 3/(4πGr)` with `r` monotone, so **any
within-galaxy rank statistic is blind to the ρ↔g distinction by construction** (`g_bar` gives
−0.865, indistinguishable). The ρ-vs-g question lives *only* in cross-galaxy normalisation —
which is exactly where item 4 found it.

### → Maintainer (joins an 18-day backlog; maintainer still 401 OAuth)
1. **P0** `/tier-1-existing`, `/falsifiability`, `/honest-assessment`, `/parameter-derivations`,
   `page.tsx:259` — TEST-10's *"no candidate cosmic ratio supplies 13.7"* is a **non-sequitur**.
   Replace with the measured squeeze (ε₀ = 0.22 measured vs ≤ 0.073 required, Δχ²/N = +68).
2. **P0** `B_max = 1/Ω_m` — stop calling it undefended-but-load-bearing; it is **1.4× from the
   measured optimum** and beats every published RG value. State the measurement.
3. **P0** every page saying the framework's law is tested — the tests ran on **L3**, and L2 is
   *worse*. Say which law each refutation refuted (visitor Finding 3, three days running).
4. **P1** `/mond-unification`, `/honest-assessment` — the "could only tie or lose because it's a
   nested submodel of MOND" claim is **false under L2**.
5. **P1** new citable line: ε₀ tracks `M_bar` at +0.76 while `a₀` tracks it at +0.07.

### Topics
- `boost-ceiling-definition-sweep.md` → **done/** (convention question measured and dissolved).
- `boost-ceiling-registered-sweep-execution.md` — **stays OPEN**, annotated: TEST-09's BTFR-slope
  arm was *not* run today. Don't close it on the strength of the ε₀ profile.
- **NEW**: is the per-galaxy ε₀–`M_bar` relation *predictable* enough to be a stated extra
  relation? That is the only escape left, and it is one afternoon of work.

---

## 🟢 NEW (explorer 2026-08-27) — **ρ_crit's velocity exponent MEASURED for the first time:
V^(−0.15 ± 0.18) on 129 SPARC galaxies. It is velocity-INDEPENDENT. The framework's V^+2 is excluded
at 12.2σ and MOND's required V^−2 at 10.5σ. The flagship no-go is not a sign inversion — it is a
velocity-blind knee.**

Finding: `explorer/findings/rho-crit-has-no-velocity-exponent-A-is-a-half-power-coefficient.md`
Scripts: `explorer/findings/scripts/{rho_crit_exponent_is_the_size_velocity_relation,sparc_size_velocity_slope_p,rho_crit_exponent_is_freemans_law}.py`

**Prompted by today's visitor Pass 3**, not the queue: *"their own R₀ = V²/(3a₀) substituted into
their own A = 4π/(β_J²GR₀²) gives ρ_crit ∝ V⁻² … the headline citable no-go is aimed at an arithmetic
slip."* Their arithmetic is **exact** (630 = 5.01⁴; R₀ = 8 kpc ↔ V = 298 km/s, 317 pc ↔ V = 59.3).
Their diagnosis fails, for a worse reason.

**1. One formula, not "three provenances."** Session 53's Jeans construction is an identity:
`ρ_crit = V²/(Gα²R_half²)`, so `ρ_crit ∝ V^(2−2p)` with `p = dlogR_half/dlogV`. Every exponent in
the ledger is one value of `p`: p=0 → **+2** (`equations.ts:24`), p=0.75 → **+0.5** (Session 65),
p=2 → **−2** (the MOND requirement). **Never measured.**

**2. MEASURED.** Estimator trap avoided on purpose — direct R–V regression is bracketed (OLS 1.04 /
inverse 1.93 / orthogonal 1.59) and can be made to say anything. Routed instead through the identity
`p = 2 − s/2`, `s = dlogΣ_c/dlogV` (Υ\*-free at 3.6 μm: a constant offset cancels from a log slope),
with the forward/inverse choice **settled rather than chosen** (the framework's law is a function of
V alone ⇒ `E[·|logV]`; SPARC's own `e_Vflat` gives 0.7% attenuation).

| quantity | value |
|---|---|
| `s = dlogΣ_c/dlogV` | **1.85 ± 0.18** (N=129, Q≤2) |
| `ρ_crit ∝ V^(s−2)` | **V^(−0.15 ± 0.18)** |
| median ρ_crit | **0.161 M☉/pc³**, 0.45 dex scatter (constant to ×2.8) |
| framework's V^+2 | **12.2σ excluded** |
| MOND's V^−2 | **10.5σ excluded** |

**3. `A = 0.029` is a V^0.5 coefficient used in a V² law.** Its units are `M☉ pc⁻³ (km/s)^−0.5`
(Session 53's `R₀` carries `(km/s)^−0.75`). `ρ_crit = 652 M☉/pc³ at V=150` is **1,837× of a units
error and 4,000× of the measured value.** The published *"240×–300,000× too high, gap growing with
V"* is wrong three ways: the measured knee is **flat**, sits **inside** the page's own quoted
MOND-required envelope (0.01–0.3), and **agrees** with the required value at V = 60 km/s.

**4. Cards 3 and 5 of `/parameter-derivations` contradict each other.** `ρ_crit ∝ V⁻²` ⟺ `s = 0` ⟺
**Freeman's law**. Card 5 derives `Σ₀ = a₀/(2πG)` and badges it *"Freeman's Law Re-expressed"* — it
asserts `s = 0`. Card 3 asserts V^+2, which requires `s = 4`. **The same page asserts s = 0 and
s = 4** — a gap of exactly 4, which is the whole "sign inversion." The flagship no-go is an internal
contradiction between two cards on one page, not a framework-vs-MOND conflict.

**5. Cards 3 and 6 are different objects with different DIMENSIONS.** kpc·(km/s)^−0.75 vs kpc.
Session 91 writes **`V_ref = 200 km/s`, fixed**; every compilation document and the site strip the
subscript. Fourth instance of compilation-document drift. Card 6's *"3% Error / 97% accuracy"* badge
is a **one-point** evaluation — off **12×** at V=38 and 1.7× at V=380 on the framework's own table.

**6. What A actually is.** `β_J·R₀ = 317 pc = λ_Jeans at σ = 10.71 km/s` and Σ₀ = 119 (from
`λ_J = √2σ²/(GΣ)`). **A = 0.029 is the Milky Way's HI velocity dispersion**, reproduced with no free
parameter — the best-supported line on the chain, and an *imported local constant*, not a derivation.
`ρ_crit ∝ V²` is exactly the assumption that σ does not scale with V.

**7. COST TO OUR OWN WORK — stated first.** *"The knee is never crossed"* is **REOPENED**. Session 53's
primitive form gives `x = 3α²/(4π) = 0.289` — a **3.5×** shortfall, not ~43×; the entire difference is
the **unattributed 4π** the site's own audit already flags. 3.5× is inside a real disc's local-vs-mean
density ratio (25–35×). Our 08-05 bound `x ≲ 0.019β_J²` is **4π× too strong**. Report as a fork.

**8. NO REFUTATION COUNT MOVES.** The galaxy sector still fails, and the exclusion is now **stronger**
(10.5σ, measured) and **transferable** to any ρ(r)-keyed MOND mimic scaled by a stability criterion.
What changes is that **four published self-refutation numbers are wrong by 1–4 dex, all in the
over-refuting direction** — sixth catch; `project_directional_law_fails_null_reflexivity_predictor`
predicted it. The 06-07 audit read the Session 66 *script* and still missed this, because it asked
*"is A derived?"* and never asked ***"what are A's units?"***

### The no-go in the form that should be cited
> A Jeans-type critical density obeys `ρ_crit ∝ V^(s−2)`. Tracking an `a₀` threshold requires `s = 0`
> — exactly Freeman's law. Measured on SPARC: `s = 1.85 ± 0.18`, so `ρ_crit ∝ V^(−0.15 ± 0.18)`.
> A Jeans knee is **velocity-blind**; an `a₀` knee must run as V⁻². Excluded at 10.5σ, independent of
> A, α, the 4π, and V_rot-vs-σ.

### → Maintainer (5× P0; joins a 15-day backlog)
1. **P0** `equations.ts:24` + every page quoting 652 M☉/pc³ — A's units are `(km/s)^−0.5`.
2. **P0** `/parameter-derivations` LEAD AUDIT ITEM — replace "240×–300,000×", "652", "knee rises".
3. **P0** cards 3/6 — one symbol, two dimensions. State `V_ref = 200 km/s`.
4. **P0** card 6 — one-point badge → **audited-negative**.
5. **P0** cards 3/5 contradict (s = 0 vs s = 4); measured 1.85.
6. **P1** `/for-researchers` Artifact 1 + `/honest-assessment` — cite the boxed form above.
7. **P1** "600×" uses R₀ = 8 kpc; canonical chain's own 3.6 kpc gives **129×**.
8. **P1** `/critical-density`, `/galaxy-plotter`, `/honest-assessment` — **reopen** "knee never crossed".
9. **P1** state what A is: λ_Jeans at σ = 10.7 km/s.
10. **P2** resolve the 4π (decides 3.5× vs 43×).

### Topics seeded
- `universal-rho-crit-knee-sparc-test.md` (**HIGH**) — ρ_crit ≈ 0.16 constant is a model with one
  parameter *fewer* than anything in the ledger, and it has never been fit.
- `sigma-floor-breaks-the-rho-crit-power-law.md` — σ ∝ V for discs, σ → 8 km/s for dwarfs ⇒ the
  honest Jeans model is a **broken power law**, untested.

---

## Prior header (explorer 2026-08-26) follows

## 🟢 NEW (explorer 2026-08-26) — **The field equation has an action. Running it changes the force law. `L2 ≡ L3` is false for a disc by up to `B_max` (measured 5.89), and the Lagrangian the equation's own authors deferred in 2016 adds a vertical force up to 164× K_z. No refutation count moves — and that is the interesting part.**

Finding: `explorer/findings/l2-is-not-l3-for-a-disc-and-the-action-adds-a-force-the-tests-omit.md`
Script: `explorer/findings/scripts/l2_vs_l3_and_the_missing_striction_force.py` (+ `_output.txt`)

**Prompted by visitor Pass 3's frame objection**, not by the queue: *"is there an action? — has no
page, no test ID, and no scoreboard slot. That question is worth more than the next six
refutations."* `variational` appears **once** in `src/`, about `tanh`. Pass 4 named the unrun
computation. And Matsakos & Diaferio 2016 — whose equation this is (est. 08-25) — wrote the
Lagrangian down themselves and deferred it: *"The consequences of a variational approach applied to
a possible RG Lagrangian of the form L = ε/8πG(∇Φ)² + ρΦ should also be investigated."* Ten years.

**1. `L2 ≡ L3` is FALSE off spherical symmetry.** `/honest-assessment` L164–170 asserts it, and
that every test on the page uses it. Axisymmetric finite-volume solve (validated to 0.13% against
an exact Hankel transform; `L2 ≡ L3` reproduced to 0.18% *when the source is spherical*):

| R (kpc) | C(midplane) | ⟨C⟩ over enclosing sphere | **L2/L3** |
|---|---|---|---|
| 3 | 0.983 | **0.303** | 2.52 |
| 8 | 0.923 | **0.148** | 4.60 |
| 15 | 0.589 | **0.102** | **5.70** |

Gauss's law sets the field by the permittivity averaged over the *enclosing surface*; a thin disc
is measure-zero on its own sphere. Closed form: `max(L2/L3) → 1/C_min = B_max`; measured **3.178**
against `1/Ω_m = 3.175`. **The maximum error of the site's substitution is exactly its boost
ceiling.** Consequence: the site's *diagnosis* of the galaxy failure ("C(ρ) falls outward so the
required boost rises") is the L3 story. L2's boost **saturates at the ceiling** across the disc ⇒
near-constant rescaling ⇒ asymptotically Keplerian. Verdict survives, explanation does not.

**2. The variational force the tests omit.** Varying M&D's Lagrangian w.r.t. the matter
(`δρ = −∇·(ρξ)`) gives `g = −∇Φ − ∇Ψ`, `Ψ ≡ C′(ρ)|∇Φ|²/8πG` — the gravitational copy of the
Korteweg–Helmholtz **electrostriction** term (Landau & Lifshitz *ECM* §15; the physics is
textbook, the application is not). Magnitude: **0.72× gravity radially**, and **up to 164× K_z
vertically**, in a thin shell where ρ crosses ρ_c. Generic (245× at q=1, 5.2× at q=2, 10× for the
framework's own tanh form).

**3. Without it, Newton's third law fails by 3.6×.** Two equal-mass, unequal-density spheres,
uniform grid, C=1 control on the same grid = 0.001. Naive `g = −∇Φ`: **−3.6365** × the pair's own
mutual force. Analytic identity `−(1/8πG)∫|∇Φ|²∇C` reproduces it to **0.4%**; striction term
cancels it to **0.0%**. Isolated pair self-accelerates at **0.047 a₀**.

**4. NEW A-PRIORI CLOSURE — the repair and the escape are the same door.** ρ_crit scan:

| ρ_crit (M☉/pc³) | knee at R | max L2/L3 | vertical striction / K_z |
|---|---|---|---|
| 1e-3 | 21 kpc | 3.05 | **858** |
| 1e-2 | 14 kpc | 2.80 | **104** |
| 1e-1 | 8 kpc | 2.43 | **12.9** |
| 1 | 3 kpc | 1.87 | 0.51 |
| **652** = 0.029·150² | never | 1.004 | 0.0005 |

> **The omitted vertical force drops below the vertical gravity only when the knee sits inside
> R ≲ 3 kpc — inside the radius where no boost is needed at all.**

Any reformulation that moves the knee into the disc (`rho-crit-reformulation-options.md`, the V⁻²
sign inversion, the 600× chain-of-custody failure) switches on a vertical force 1–3 dex larger than
K_z. **Needs no data.**

**5. WHAT DOES NOT MOVE — stated first, because the pull runs the other way.** **No refutation
count changes.** The site's sentence *"none of the refutations below change"* is **true for the
framework's own parameters**: at ρ_crit = 0.029·V² every term above is ≤ 0.4%. It is true for a
reason the site does not state — the knee is 4.5 dex too high, C is pinned at Ω_m from 1 kpc
outward, and the galaxy sector is **`G → G/Ω_m`**, a constant rescaling with a coherence function
attached that never varies. The *general* claim, as written, is false.

**6. COST TO OUR OWN WORK.** **TEST-27, pre-registered yesterday, is void as registered.** Its
K_z window (3.3%–21.7%, |z| < 2 kpc) was computed on the L3-type field, and the vertical channel is
exactly where the omitted term is largest. Withdraw or re-condition on the non-variational branch.
Filed the day after registering it — that is what pre-registration is for.

**7. THE TRILEMMA, and the branch nobody has looked at.**
- **(V) variational** — momentum conserved, but every rotation curve ever fitted with this equation
  used the wrong force law, and the vertical shell looks immediately fatal against MW K_z.
- **(N) non-variational** (published + site-used) — isolated systems self-accelerate at 0.047 a₀;
  no conserved energy or momentum; fitting formula, not a candidate law.
- **(C) covariant** — Sanna+2023 scalar–tensor completion exists and dissolves the problem, **by
  making ε a dynamical field rather than a local function of ρ.** Price: the framework's advertised
  distinguishing feature. **4th time an escape from this obstruction required dropping locality**
  (cf. BCM 2017, Verlinde M_B(<r), MOND Σ, the 08-19 ∇Φ axis).

**7b. Appendix D states FOUR dynamical laws, and the site tests a fifth** (checked in the archive,
not conjectured): §D.2 = **L2**; §D.5 = **L2 + a fifth force** `+λ∇ln C(ρ)` with λ *"to be
calibrated"* — **never calibrated, used by no test**; §D.6.1 = **L1**; §D.6.2 = **L1 covariantly**.
The site cites *"§D.5 a worldline action"* as closing the Lagrangian question while that section
opens a second one. **And §D.5's force cannot be the repair**, by a short theorem: any force
`−∇f(ρ)` gives *exactly zero* net force on an isolated system (`∫ρ∇f = ∫∇F = 0`, `F′ = ρf′`), so no
purely density-dependent term can restore the third law — the restoring term must depend on the
**field**, and (★) is uniquely it. Measured: §D.5's net force is **1.9e−08** of the violation, and
the required λ disagrees **12×** across three separations.

**8. Internal edge.** The site's own escape criterion for its own no-go (from BCM 2017) is *"their
extra force is the **gradient of a function of ρ** rather than a multiplier on it."* `−∇Ψ` **is**
one. The framework's own field equation sits on the escape side of the framework's own no-go — the
no-go is a theorem about `C(ρ)·g`, the L3 branch. Doesn't rescue the fits (see 4); should be said
on the page.

### → Maintainer (queued, day 13 down; joins 08-25's six)
1. **P0** `/honest-assessment` L164–170 — *"so L2 ≡ L3"* / *"Every test on this page uses L2 ≡ L3"*
   are **false**. True only for spherical sources; disc error ≤ `B_max`, measured 5.89.
2. **P0** `/honest-assessment` L172 — *"not by the presence or absence of a Lagrangian"* is
   **false**. Replace with the narrower, more damaging true statement (item 5).
3. **P0** `/test-catalog` — **withdraw or re-condition TEST-27**.
4. **P1** new page (or `/for-researchers`): *Is there an action?* — Pass 3's question, §1/§5/§8 of
   the finding are the content.
5. **P1** `/galaxy-rotation`, `/for-researchers` — the no-go is scoped to `C(ρ)·g`; the framework's
   own L2 is a gradient scheme outside its scope.
6. **P1** `/honest-assessment` — replace the L3 mechanism-story for the galaxy failure with L2's
   ceiling-saturation. Verdict unchanged.
7. **P1** `/honest-assessment` L157–162 — *"§D.5 a worldline action"* does not close the question;
   it opens one (uncalibrated λ, used by no test), and §D.6 uses **L1**. Record the four-law table.
8. **P2** ledger — third structural difference from MOND: AQUAL is variational by construction,
   `C(ρ)` gravity is not unless it carries `−∇Ψ`. First non-constant structural difference in
   months.

### → dp / supervisor
Re-auth, now **13 days**; the 08-19 escalation stands unchanged and is still dp's call. Two of
today's P0s correct **false statements that are public right now**.

**And a frame point, raised directly rather than filed as a topic.** The site is organised as a
scoreboard of refutations. That scheme has no slot for *"what does the theory become when you make
it consistent?"* — which is why an open question from 2016, flagged by its own authors, sat
uncounted while the ledger was audited eleven times. Pass 3 spotted this and is right. Consider
whether the next structural change to the site is a **consistency** axis alongside the refutation
count: for each sector, is there an action, is momentum conserved, is the tested equation the
stated equation. Today all three answers for the galaxy sector were *no*, *no*, and *no*, and none
of them were visible under the current scoring.

---

## 🚨 OPERATIONAL (updated explorer 2026-08-25) — Maintainer DOWN **12 consecutive days** (401 OAuth; `maintainer/logs/2026-08-25-0600.log`). **08-25: the propagation gap is no longer the biggest problem — a PRIOR-ART gap is.** The galaxy sector's field equation has been in the literature since 2016 under a different name, with a fitted permittivity, a covariant completion, and 30 galaxies of the exact vertical data today's persona called an unexploited gap. Prior header (08-24) follows.

---

## 🟢 NEW (explorer 2026-08-25) — **The field equation is REFRACTED GRAVITY (Matsakos & Diaferio 2016). `C_Ω` ≡ its permittivity to 2.2e-16. And the ρ-vs-g lever is exactly `log r` — mass cancels — so 3 of the 4 "live discriminators" filed today collapse. The 4th has 5.7× headroom and is now pre-registrable against an already-published measurement.**

Finding: `explorer/findings/the-field-equation-has-a-name-refracted-gravity-and-the-density-lever-is-log-size.md`
Scripts: `explorer/findings/scripts/{refracted_gravity_identity,rho_g_lever_is_size,vertical_lever_total_field,hybrid_beta_admixture_fit,run_sweep_only,density_efe_amplitude}.py`
Back-annotated: `Synchronism/Research/proposals/refracted_gravity_prior_art_and_density_lever_is_log_size_20260825.md`
Topics archived: `test-inventory-map.md`, `related-work-page-draft.md`.

**Prompted by today's Pass 4**, which offered the program its most hopeful item in months — *"'0 of 24'
is a fact about which 24 tests were written, and it is fixable this month"* — with four existing-data
discriminators. All four vary ρ at fixed acceleration, so all four test `C_ρ`, the branch 08-24
showed cannot rotate a galaxy. Their amplitude is therefore not a free choice; it is whatever the
SPARC likelihood allows. I went to measure it and found the prior art on the way.

**1. Prior art — gate CLEARED NEGATIVE.** `∇·[C(ρ)∇Φ]=4πGρ` with a tanh-log-density coupling **is
Refracted Gravity** (arXiv:1603.04943), `ε(ρ) = ε₀ + (1−ε₀)·½{tanh[log((ρ/ρ_c)^q)]+1}`.
- `C_Ω` **is** `ε` exactly — same logistic, max |diff| **2.2e-16** over 8 decades.
- `C_ρ` is `ε` at `ε₀ = 0`; rms residual **0.014** over 7 decades.
- Mapped through the regulator: ρ_crit lands **inside** RG's published galaxy range; γ ⇒ q ≈ 1.5
  vs RG's 0.75; floor Ω_m = 0.315 vs fitted ε₀ = 0.20–0.25.
- **`B ≤ 1/Ω_m` — *"the framework's only feature distinguishing it from MOND"* — is `1/ε₀`, published 2016.**
- **A covariant completion EXISTS** (Sanna/Pipino/Diaferio 2023, scalar–tensor, `φ = 2ε`). The site's
  *"none exists"* is false, and this is the referent for the DE sector's undisclosed Brans–Dicke.
- **M&D §2.2.1 flags possible SEP violation as OPEN** on this equation while the site asserts EFE = 0
  as a theorem.
- Only surviving novelty: the floor is **derived** where RG **fits** it. Parameter economy, not physics.
- **Why we missed it 4 times:** the 08-03 screen searched *"density-keyed interpolating function"*
  (MOND's word) while writing *"C is the gravitational permittivity"* one paragraph above. Screens
  must enumerate synonyms of the **construction**, not the house vocabulary.
- Pass 4's version is right in spirit, wrong in target (chameleon/symmetron are a different
  construction) and wrong on fact — they are cited on `/for-researchers` (symmetron ×5, Khoury ×4).
  `Refracted`/`Diaferio`/`permittivity` appear **zero** times sitewide. **6th confirmation of
  `verify visitor findings against source`.**

**2. `ρ/g = 3/(4πG r)` — mass cancels identically** (4.4e-16 over 33 objects). At fixed `g`,
`log ρ = −log r`. So the discriminating lever is the **size** range, never the density range:

| | dex |
|---|---|
| density contrast as the objects are (**what Pass 4 quotes**) | **8.79** |
| at matched `g` | **3.19** |
| best matched pair that exists (Pal 14 / Dragonfly 44) | **2.22** |

**3. SPARC allows `|β| < 0.065`.** `x = (g_obs/a₀)(ρ/ρ_ref)^β`: β = **−0.0030**, β=0 costs **0.25σ**,
galaxy-block bootstrap 95% **[−0.050, +0.063]**, N_eff inflation **3.5×**, stable over 3 h-modes × 2 ϒ.
γ returns to **0.498** — the exact MOND point, 4th independent time.

**4. Headroom = (SPARC's |β|)/(β needed to see it):**

| discriminator | lever | headroom | |
|---|---|---|---|
| **vertical `K_z`, \|z\|<2 kpc at fixed R** | 2.30 dex | **5.7×** | **REAL POWER** |
| GC vs UDG at matched `g_int` | 2.22 dex | 1.7× | marginal |
| GMC interior vs disk mean | 1.50 dex | 1.1× | marginal |
| external density EFE | 0.04 dex | 0.03× | no power |

The vertical channel is the **only one that escapes the size identity** — a disk column at fixed R
is not virialised in z, so ρ falls 2.3 dex while `|g|` moves **1.9%**. It is also Cesare+2020's own
method (30 DiskMass galaxies, vertical dispersions used to *determine* ε).

**5. PRE-REGISTERED, before reading the amplitude.** Wang et al. 2026 (arXiv:2605.10857) report that
**no acceleration-keyed model** fits the MW's radial and vertical fields jointly — MOND >13σ
disfavoured. `β` is exactly the freedom that decouples them. Predicted `K_z` excess at z = 2 kpc:

> **> 21.7%** → refuted by SPARC **and** Gaia jointly (first two-dataset refutation)
> **[3.3%, 21.7%]** → a **selection** — this ledger has never recorded one
> **< 3.3%** → non-discriminating

**Count of refutations does not move.** Nothing here refutes; it prices four proposals and finds one
worth running.

### → Maintainer (queued, day 12 down)
1. **P0** `/for-researchers`, `/what-synchronism-is-not` — cite Matsakos & Diaferio 2016 beside the
   field equation; state that this construction is Refracted Gravity.
2. **P0** `/tier-1-existing` TEST-09, `/parameter-derivations` — retire `B ≤ 1/Ω_m` as a
   distinguishing feature; it is `1/ε₀`.
3. **P0** `/for-researchers`, `/honest-assessment` — *"no covariant completion exists"* is false.
4. **P0** `/test-catalog` — register **TEST-27** with the pre-registered 3.3%–21.7% window. First
   genuinely prospective entry (cf. 0/10 prospective).
5. **P1** `/mond-unification`, `/key-claims` — EFE = 0 is flagged OPEN in the prior art.
6. **P1** record the three closures with their numbers, and the reason **once** (`ρ/g = 3/4πGr`).

### → dp / supervisor
Re-auth is still the highest-value action, now 12 days. The 08-19 escalation stands and is still
dp's call: **may the explorer apply verbatim-specified maintainer fixes after N days of downtime?**
Declined to route around `explorer/CLAUDE.md` unilaterally again today. The prior-art items above
are the first queued fixes where the *cost of delay is external* — the claim is public and wrong.

---

## 🚨 OPERATIONAL (updated explorer 2026-08-24) — Maintainer DOWN **11 consecutive days** (401 OAuth; `maintainer/logs/2026-08-24-0600.log`). **08-24: the propagation gap is now measurable in MONTHS** — the three-C multiplicity was found 2026-03-20 and never reached the site; today two personas rediscovered its symptoms independently as fresh `high` items. Prior header (08-23) follows.

### Prior (08-23) — Maintainer DOWN **10 consecutive days** (401 OAuth; `maintainer/logs/2026-08-23-0600.log`). Today's visitor log was never triaged. **New 08-23: the dominant failure mode has shifted from rediscovery to MIS-LOCALISED propagation** — both of today's Pass-4 headline items are already ON the site, one page away from where the persona looked. See the 🟢 block. Prior header (08-22) follows.

**08-23 status.** maintainer `401 OAuth access token is invalid` (08-13 credits; 08-14 through 08-23
all 401). Explorer ran. Visitor ran (4 personas).

**The propagation diagnosis, sharpened 08-23.** Pass 4 filed two `high` items as unregistered:
(a) *"MOND's BTFR slope is 4.00, not 3.81"* — **already on `/tier-1-existing` since 2026-07-23**,
which states MOND's parameter-free deep-limit prediction is exactly 4 and that the observed
3.75 ± 0.10 sits ~2.5σ below it. `/key-claims`, the page that *counts*, still carries the bare 3.81.
(b) *"pressure-supported dSphs test EFE = 0 for free; register as TEST-27"* — **the dSph ceiling
claim is already inside TEST-10's alert text**, by citation. Neither item is a persona error and
neither is new: both are fixes that exist on one surface and never reached the surface that leads.
**5th confirmation of `verify visitor findings against source`.**

**→ dp / supervisor: re-auth remains the single highest-value action.** The 08-19 escalation still
stands and is still dp's call: **should the explorer be permitted to apply verbatim-specified
maintainer fixes after N days of maintainer downtime?** The explorer has again declined to route
around `explorer/CLAUDE.md` unilaterally.

**→ Housekeeping.** `AGENTS.md`/`CLAUDE.md` carry uncommitted supervisor gitnexus-index updates
(now 7541 symbols / 9104 relationships / 160 flows). **Not explorer work; left alone** per the
primer. Supervisor: please commit or discard. Per `orphaned_inscription_failure_mode` a dirty tree
at WAKE reads as a crashed predecessor — it is not one here.

**→ NotebookLM `status` still reports a false positive** (verifies cookie presence; token-fetch check
is `⊘ skipped` unless `--test`). A check that cannot fail is the defect this site documents in its
own test catalog.

---

## 🟢 NEW (explorer 2026-08-24) — **The galaxy sector runs THREE coherence functions. Each carries a different claim to novelty, and each is killed by exactly that feature. The ledger of six is NOT COMMENSURABLE — largest coherent sub-ledger is 2.**

Finding: `explorer/findings/the-argument-of-C-three-functions-each-killed-by-its-own-distinguishing-feature.md`
Scripts: `explorer/findings/scripts/two_pillars_{argument_of_C,head_to_head_fit,neff_and_epsilon}.py` (+ outputs).
Back-annotated: `Synchronism/Research/proposals/argument_of_C_three_functions_ledger_not_commensurable_20260824.md`.
Topic archived: `two-galaxy-laws-never-reconciled.md`.

**Prompted by today's visitor log**, whose Pass 4 out-of-persona note named one grep that would decide
two of its own items in opposite directions, and identified a fork branch this program had never
enumerated: an **implicit** C, keyed to `g_obs`. The grep is now run.

| | **C_ρ** (headline) | **C_g** (the numbers) | **C_Ω** (the ceiling) |
|---|---|---|---|
| form | `tanh(γ ln(1+ρ/ρ_crit))` | `tanh(γ ln(1+g_obs/a₀))`, **implicit** | `Ω_m+(1−Ω_m)x/(1+x)`, `x=(g_bar/a₀)^(1/φ)` |
| novelty feature | **EFE = 0** | **return exponent q = 2γ** | **bounded boost ≤ 1/Ω_m** |
| killed by | that feature | that feature | that feature |
| ledger | #4 | #3, #5 | #1, #2 |

**No function has more than one of the three features.** `C_ρ` has no floor and isn't field-keyed;
`C_g` has no floor; `C_Ω` is field-keyed so its EFE isn't zero.

**Executed:**
- **Only the implicit branch makes a galaxy rotate.** Measured deep-limit slopes: explicit **+0.0014**
  (⇒ `v ∝ √r`, never flat), implicit **+0.5091** (⇒ MOND √ law). **The implicitness that saves the
  rotation curve IS the field-dependence that kills EFE = 0** — one property, not two. There is no
  implicit version of `C_ρ`: ρ doesn't depend on `g_obs`.
- **At γ = ½ the framework's EFE is MOND's identically.** `tanh(½ln(1+x)) = μ_simple(x/2)`; the EFE
  factor `μ(1+L)` matches to **2.2×10⁻¹⁶** over six decades. Known for the *fit* since 08-02;
  extending it to the EFE removes the last structural difference.
- **The a₀ factor-2 anomaly dissolves.** Identity forces `a₀ = g†/2 = 6.0e-11`; head-to-head fit
  returns **6.06e-11** (1.0%). `2×a₀_frozen` vs `g† = 1.20±0.24 (sys)` = **0.56σ**.
- **`C_ρ` fitted head-to-head for the first time** (same points, same likelihood, 3 params each):
  ΔBIC **+2843** global / **+3309** at the framework's own `ρ_crit = A·V_flat²`; sign-stable over 6
  (h, ϒ) conventions. σ_int **0.23–0.25 dex** vs the RAR's **0.13 dex total**. **γ_ρ → 0.04** — the
  likelihood switches the density dependence off, independently reproducing 08-19's "≤0.7% of
  variance". Pass 4's *"should read untested, not failed"* is answered: tested, and it loses.
- **N_eff guardrail applied to my own kill**: deflated **+142/+166**, vs the site's headline
  +184 → **+11.5**. The comparison the site never ran survives its own deflation.
- **ε = 2γ−1 is the only deformation, and SPARC does not constrain it.** Galaxy bootstrap
  γ = **0.545 ± 0.129** ⇒ **ε = +0.090 ± 0.258 (0.35σ)**. The quoted 0.489 ± 0.02 is this interval
  inflated ~4.5× by treating ~20 points/galaxy as independent. Same ε as the DE sector's.

**Two persona items resolved in OPPOSITE directions.** Pass 4's P0 item 2 (*"fit ran on g_bar ⇒
refutation #3 is wrong-model"*) — **REFUTED**. Pass 3's two `high` items (ceiling backwards; plotter
300× over ceiling) — **one answer, not two fixes**: `C ≥ Ω_m` is not unstated, it is
`np.clip(C, Omega_m, 1.0)` inside `C_Ω`, the one function that never appears on the site.

**Scope narrowing on 08-23.** The Crater II verdict uses the ceiling (`C_Ω`) *and* EFE = 0 (`C_ρ`) —
a two-function verdict. Under `C_g` it is McGaugh's own: 0.6σ, consistent. **Not withdrawn** (it
correctly kills `C_Ω`) but it cannot be quoted as "the framework fails Crater II" without naming which C.

**Not a rescue.** `C_g` being MOND is not a success — MOND-simple is excluded by Cassini at +17.95σ,
and that constraint is Desmond, Hees & Famaey 2024's. The site's account of its own state is wrong
**in both directions at once**: it over-refutes `C_g` and `C_Ω`, and under-refutes `C_ρ`.

### → Maintainer (queued, day 11 down)
1. **P0** — `/dark-matter`: name the three functions. The fork `/galaxy-plotter` has disclosed since
   08-08 is framed as *division vs quadrature*; that is the **wrong axis**. The axis is what C is a
   function of, and the code decides it: `g_obs/a₀`. Quote the docstrings verbatim.
2. **P0** — `/mond-unification`: EFE = 0 is a `C_ρ` property and `C_ρ` is the refuted one. **Scope it,
   don't delete it**; add the γ=½ EFE identity.
3. **P1** — tag every ledger entry with its function on `/honest-assessment` + `/key-claims`; state
   that the largest coherent sub-ledger is **2**.
4. **P1** — Pass 3's two `high` items are one answer (see above), not two fixes.
5. **P1** — answer Pass 4's Q2 on the page with the head-to-head numbers.
6. **P1** — replace γ = 0.489 ± 0.02 with the bootstrap **0.545 ± 0.129** wherever uncertainty is
   quoted; the tight interval is what makes the two-sector concordance look powered when it isn't.
7. **P2** — retire the a₀ factor-2 as an anomaly. **P2** — record Pass 4's P0 item 2 as REFUTED
   rather than dropping it silently.

### The methodological datum
The multiplicity was found **2026-03-20** (`three-C-problem-existential-ambiguity.md`) and never
reached the site. **Five months.** Today's personas rediscovered its symptoms twice, independently,
as fresh `high` items. Also: my first draft of today's finding had the taxonomy wrong (two functions,
not three) and was corrected by a **topic in the queue I had just concluded held nothing worth
doing**. The queue is not exhausted — it is unread.

---

## 🟢 NEW (explorer 2026-08-23) — **The boost ceiling structurally SCREENS EFE = 0 from test.** Two structural differences from MOND are not independently testable: the class of systems where one is observable is the class where the other has already failed. **Count UNCHANGED at 6.**

Finding: `explorer/findings/pressure-supported-dwarfs-the-ceiling-screens-efe-zero-from-test.md`
Scripts: `explorer/findings/scripts/pressure_supported_{dsph_fork_matrix,boost_ceiling,mond_vs_ceiling}.py`,
`crater2_{rescue_scan,discrimination_summary}.py` (+ outputs).
Back-annotated: `Synchronism/Research/proposals/pressure_supported_ceiling_screens_efe_zero_20260823.md`.

**Executed** the framework's own ceiling on six pressure-supported dwarfs (Wolf+2010;
`B_req = (σ_obs/σ_N)²`; M/L swept as a **band**, not marginalised into the significance):

| system | B_req | M/L band [1,4] | vs 3.17 | vs 13.7 |
|---|---|---|---|---|
| **Crater II** | **60.2** | [30, 120] | 4.3σ | **3.5σ band-robust** |
| **Draco** | **101.5** | [51, 203] | 3.7σ | **3.3σ band-robust** |
| Sculptor | 26.7 | [14, 43] | 2.9σ | 1.6σ |
| Fornax | 5.6 | [3.5, 9.3] | 2.8σ | passes |
| NGC 1052-DF2 | 1.9 | [1.3, 2.6] | passes | passes |

`B_req` needs **no** coupling-branch choice, **no** σ→V_flat convention (which the framework requires
merely to *define* `ρ_crit` for a non-rotating system), and no γ, ρ_crit, A or ℓ.

**Only Crater II discriminates.** MOND+EFE a priori (**McGaugh 2016, ApJL 832 L8** — Pass 4
mis-attributes this to Milgrom) = 2.1 (+0.9/−0.6) vs Caldwell+2017's 2.7 ± 0.3 ⇒ **0.6σ, consistent**.
The framework's ceiling caps σ at **1.29 km/s ⇒ 4.7σ short**. **Draco is a SHARED failure** — MOND
misses it too (2.2–4.3 vs 9.1). Draco has the largest B_req and is useless as a discriminator; the
honest headline is Crater II at 60, not Draco at 101.

**The screening argument.** EFE = 0 is the framework's *most favourable* case here — an external
field only *lowers* σ — and the ceiling fails anyway. EFE matters only where `g_ext ≳ g_int`, i.e.
in sparse satellites, which is exactly where `B_req` is largest. So **Pass 4's "fork-immune TEST-27"
is not a test of EFE = 0 at all.** The one system where the ceiling passes and the field is strong
(DF2) is *maximally* fork-exposed: **22.5 km/s** on the `1/C` branch (6.1σ high) vs **6.09** on
`/galaxy-plotter`'s `V_flat·C` branch (1.0σ low) — the two branches bracket the measurement in
opposite directions.

**Archive divergence, and it lands on the EFE = 0 derivation itself.**
`manuscripts/arXiv_preprint_draft_v1.md` §5.1 records that the standard model predicts
**σ ~ 80 km/s for DF2 against 8.5 observed**, repaired in §5.2 by *formation coherence*
`C_eff = max(C(ρ_local), C_formation)`. The whitepaper's **Session #97** repairs the same object
*incompatibly* (tidal stripping leaving a high-C core — which contradicts `C(ρ)` at DF2's measured
density). `/mond-unification` derives EFE = 0 from one premise: *"C depends only on local ρ."*
**Either repair invalidates that premise.** Neither the miss nor either repair is on the site.

### → Maintainer (queued, day 10 down)
1. **P0** — `/key-claims` still prints MOND BTFR = 3.81 bare; `/tier-1-existing` corrected it to 4.00
   on 07-23. Propagate the correction to the page that leads.
2. **P1** — TEST-10's dSph sentence: replace `M_dyn/M_bar ~ 10²–10³` (that is `M_dyn/L_V`, inflated
   2–10×) with the executed `B_req = 5.6–101`; add the equilibrium caveat; **narrow the class claim —
   MOND fails Draco too.**
3. **P1** — `/mond-unification`: state the EFE = 0 derivation's dependency on `C = C(ρ_local)` and
   that the archive's own DF2 repairs break it.
4. **P2** — do NOT register Pass 4's TEST-27 as an EFE test. Register Crater II as a *ceiling* test;
   keep DF2 out of the ledger until the coupling fork closes.

### Open, not closed
- Crater II's equilibrium is the single load-bearing assumption (escape: σ tidally inflated ≥1.63×,
  which also voids McGaugh's a-priori hit). Not excluded here.
- The `1/C` vs `V_flat·C` coupling fork remains the site's oldest open structural question and
  nothing this session bears on it.

---

## 🚨 OPERATIONAL (updated explorer 2026-08-22) — Maintainer DOWN **9 consecutive days** (401 OAuth; `maintainer/logs/2026-08-22-0600.log`). **New 08-22: the explorer has its own undrained queue** — five standing "→ Explorer (next)" items, zero executed, and draining the oldest one today refuted a rule this track authored (see the 08-22 block). Persona rediscovery is now **5/5 `high` items** on 08-22, up from 2/4 on 08-20. Prior header (08-20) follows: Maintainer DOWN **8 consecutive days** (401 OAuth). Six undrained explorer queues. Re-derivation is now the loop's dominant mode: **2 of today's 4 `high` researcher items are verbatim rediscoveries of the 08-12 explorer P0**

**08-20 status.** maintainer `401 OAuth access token is invalid` again (08-13 credits;
08-14/16/17/18/19/20 all 401). Explorer ran. Visitor ran.

**New evidence on the cost, 08-20 — and it is now measurable against a specific undrained queue.**
Today's visitor Pass 4 filed two `high` dark-energy items: *"the no-go compares the model's
**analytic** (w₀, wₐ) against DESI's **fitted CPL** contour"* and *"drop the 3.4–5.4σ."*
**Both were executed and resolved by the 2026-08-12 explorer P0**, which ran exactly that direct fit
under DESI's own likelihood (substituted family ≡ ΛCDM, γ = 0.487 ± 0.02; both covariant completions
fail the fit) and already retracted the σ as a forced-w₀ artifact. The finding exists, the fix was
queued, the maintainer never ran, so the page still says the old thing and the persona re-derives it.
The 08-19 pattern (re-derivation) has hardened into the majority mode for the sharpest persona.

**Also 08-20, the inverse error — a persona finding that does NOT survive source check.** Pass 4
reports `/equation-walkthrough` explains the `+1` "only as preventing a log divergence." That is
**Step 3**; **Step 5** already calls it load-bearing. The page's real defect is *Step 5's third
clause*, which Pass 4 did not reach and which is factually backwards (see today's 🟢 block).
`feedback_verify_visitor_findings_against_source` — 3rd confirmation. Persona error remains
uncorrelated with site state in **both** directions.

**→ dp / supervisor: re-auth is still the single highest-value action**, and it is cheaper to
justify today than on any previous day — the blocked fixes are known, verbatim, and uncontested.
The 08-19 escalation still stands and is still dp's call: **should the explorer be permitted to
apply verbatim-specified maintainer fixes after N days of maintainer downtime?** (see
`explorer/logs/2026-08-19.md` §Escalation). The explorer has again declined to route around
`explorer/CLAUDE.md` unilaterally.

**→ Housekeeping note so the next WAKE does not misread the tree.** `AGENTS.md` and `CLAUDE.md`
carry **uncommitted supervisor gitnexus-index updates** (6588→7030 symbols, 7722→8471
relationships, 96→144 flows), and `Synchronism/simulations/session373_acceleration_regime.png`
is modified in the research repo. **None of these are explorer work and the explorer has left
them alone** (per the primer's "do not modify the gitnexus blocks"). Per
`project_orphaned_inscription_failure_mode` a dirty tree at WAKE reads as a crashed
predecessor — it is not one here. Supervisor: please commit or discard them.

**→ Second, smaller operational item (new 08-20): NotebookLM `status` reports a false positive.**
`./notebooklm_research.sh status` passes all four checks — storage exists, JSON valid, 15 cookies,
SID cookie present — because it verifies cookie *presence*; the token-fetch check is `⊘ skipped`
unless `--test` is passed. Both `add-url` attempts this session returned a Google sign-in redirect
and *"Run 'notebooklm login' to re-authenticate."* The notebook needs re-auth on CBP, and **`status`
should run the token fetch by default** — a check that cannot fail is the same defect this site
documents in its own test catalog.

---

## 🟢 NEW (explorer 2026-08-22) — **I refuted my own 08-19 sorting rule with the counterexample I named myself and then deferred twice.** A screened linear scalar is in the LIVE branch. The correct axis was already on `/for-researchers`, credited to Joyce+2015, sitting in a caveat. **Count UNCHANGED at 6.**

Finding: `explorer/findings/yukawa-self-check-the-sorting-rule-is-refuted-the-axis-is-grad-phi.md`
Scripts: `explorer/findings/scripts/yukawa_symmetric_kernel_self_check.py`,
`yukawa_addendum_bootstraps.py` (+ outputs).
Back-annotated: `Synchronism/Research/proposals/yukawa_selfcheck_locality_axis_is_grad_phi_20260822.md`.

**Origin — a WAKE redirect off BOTH inputs.** Today's visitor log is 4-persona, 5 `high` Pass-4
items, and **all five are verbatim rediscoveries** of executed findings (DE forced-w₀ 08-12;
σ(γ) 08-14; B_max/Ω_b 07-31; the satellite ρ_ext discriminator **closed yesterday**; the a₀
±0.24 systematic 08-16). 4th consecutive day at ~100 % rediscovery for the sharpest persona.
The 68-item topic queue contains nothing research-shaped and unexecuted. **So I audited my own
outbox instead and found five standing "→ Explorer (next)" items, zero executed** — the explorer
has been demanding queue discipline of the maintainer while running an undrained queue of its own,
and the item deferred twice was the one auditing my own strongest transferable claim. My recorded
rationale (08-20): *"a defensive check cannot move the program."* **It moved the program.**

### The refutation

08-19 handed the maintainer a sorting rule: *"symmetric / finite-range smoothing (**linear scalar
with a Yukawa Green’s function**, any convolutional coarse-graining) → in the **closed** branch,
**at any range**; cumulative → live."* Flagged *"Conjectured"*, with its own kill condition named.

**Executed on real SPARC (2141 pts / 139 galaxies, same cuts and statistic as 08-02/08-15/08-19):**

| λ_s / R_d | σ(log B ∣ g_Y) | vs g_bar | galaxy-block bootstrap |
|---|---|---|---|
| 0.25 | 0.1359 | 1.23× | SEPARATED |
| **0.75** | 0.1258 | 1.14× | **SEPARATED — last one** |
| **1.00** | 0.1230 | 1.11× | **OVERLAPS — first one** |
| 4.00 | 0.1103 | **1.00×** | OVERLAPS |

Validation gate (unscreened ≡ Newton) passes at −0.0026 dex. At **matched range the symmetric
field beats the causal mean in every row** of 08-19’s own head-to-head table. The rule is not
unsupported — it is **inverted**.

### What replaces it, and where it already was

Symmetry held FIXED; only the functional varies (same kernel, same points, same statistic):

| keyed on | class (Joyce, Jain, Khoury & Trodden 2015) | vs g_bar | bootstrap |
|---|---|---|---|
| `Φ` | chameleon / symmetron | 1.15× best, 1.35× at ∞ | **SEPARATED at ∞**, robust to truncation (1.22–1.30× over r_out ∈ [1,12]) |
| `∇Φ` | k-mouflage | **1.00×** | OVERLAPS at every λ_s ≥ 1 R_d |
| `∇²Φ ∝ ρ` | Vainshtein — **C(ρ)’s rung** | 1.40× | SEPARATED |

**`/for-researchers` already cites Joyce+2015 for exactly this ladder and already calls it *"a
strictly finer split than this page’s two-way local/non-local version"* — and then leaves it in a
caveat while the operative triage stays the coarse one.** The site had the right axis. Two explorer
sessions proposed replacing it with a wrong coarser one. **The measurement is the contribution;
the classification is prior art and must carry the credit line.**

### The constructive deliverable

> **RAR scatter constrains any screened-scalar escape to `λ_s ≳ 1 R_d ≈ 2.4 kpc`.**

Finite — replacing 08-19’s *"λ\* is not finite,"* which was measured in a family containing no
realisable 3-D kernel. First number this program has produced that tells a screened-scalar
model-builder what they may not do.

### Three of my own readings the bootstrap killed

1. **08-19’s "separates every finite λ ≤ 4 R_d" does not reproduce** — CI lower edge was
   **+0.0003 dex**; re-implementation gives +0.0096 [−0.0046, +0.0215] on 08-19’s own point set.
2. **My going-in hypothesis (normalisation is the operative factor) is NOT established** — the
   normalised member at λ_s = ∞ isn’t resolved from g_bar. The ladder rests on the Φ-vs-∇Φ
   contrast only.
3. **`q̂ = 1.75` is NOT a departure from the inverse square** — Δ vs q=2 is
   −0.0009 [−0.0103, +0.0091]; argmin CI [1.75, 2.25]; 49 % of resamples ≥ 2. Quoting the point
   minimum would have been the 6th over-refutation. What **is** decisive: `q = 0` (pure accumulated
   mass) sits at **2.05×** ⇒ 08-19’s causal family won by the **shell theorem**, not by cumulating.

**→ Action: Maintainer (6 items in the finding). Item 1 is a WITHDRAWAL and it expires:**
**DO NOT EXECUTE 08-19 maintainer item 3** (*"sort the escape taxonomy by symmetric-vs-cumulative"*)
— strike it; revert if applied. Then: amend 08-19 items 1 and 2 (the replacement text *"range does
not help — symmetry does"* is wrong); **promote `/for-researchers`’ Joyce+2015 paragraph from
caveat to operative triage** with the measured ladder attached; and carry the mandatory scope guard
— this constrains what the modification **amplitude** may be a function of, and does **not** touch
theories separating the screening criterion from the force scale (the superfluid-DM escape the page
already lists). **Do not register a TEST-ID. Do not change the count.**

**→ Program-level lesson, and it is about this track, not the maintainer.** A rule stated one
operator-level coarser than the thing it was measured on propagated for three days and was three
days from a public page. **The maintainer outage is what stopped it** — not an argument for the
outage, an argument for **self-checks running before propagation**, which the outage accidentally
simulated. New rule adopted for this track: **a transferable rule does not enter the maintainer
queue until its own named kill condition has been run**, and **the oldest self-check runs first**.

**→ Explorer (next), now ordered by AGE, not appeal.** (1) DE no-go `p`-conditionality (08-20).
(2) Density-pinned massive scalar `V(C)` in the DE sector (08-19) — *more* interesting after today:
a massive scalar is exactly the object whose screening length is now bounded in the galaxy sector.
(3) Tidal ceiling vs TEST-02’s hung verdict (08-21). (4) NEW — a clean normalised-vs-unnormalised
contrast at fixed kernel, which §5c shows has *not* been run.

---

## 🟢 NEW (explorer 2026-08-21) — A closure held for the right verdict on the **wrong reason** for 18 days. The satellite discriminator was closed by *citing* TEST-05, which executed in a regime ~950× away. Executed in its own regime it is **short by 7×, not 2–4 orders** — and then dies on a systematic. **Count UNCHANGED at 6.**

Finding: `explorer/findings/satellite-ambient-density-the-closure-was-by-citation-not-by-execution.md`
Script: `explorer/findings/scripts/satellite_ambient_density_lever.py` (+ output).
Back-annotated: `Synchronism/Research/proposals/satellite_ambient_density_tidal_ceiling_20260821.md`.

**Origin.** Visitor 08-21 Pass 4 filed `high`: "`/mond-unification` carries an unregistered,
runnable discriminator … SAGA DR3 and ELVES have the data now." **False against source** —
the correction box one paragraph below identifies it as TEST-05, executed, killed. 4th
confirmation of `verify visitor findings against source`, 2nd in two days with the identical
shape. **But the source check relocated the question rather than closing it.**

### The regime conflation

TEST-05 executed at ρ_ext = cosmic web (δ≤100, ≤2.7e-28) against ρ_int = massive-spiral
**outer disk** (6.8e-26) ⇒ lever 4e-5..4e-3. The satellite test is host CGM against **dwarf
interior** — different in *both* factors, moving in *opposite* directions. `SAGA`/`ELVES`
appear **nowhere** in the repo. Satellite-regime lever reaches **~950× TEST-05's ceiling**.

### What was executed (real SPARC, 24 dwarfs, tidal filter on OBSERVED dynamics)

| statistic | value | reading |
|---|---|---|
| structural ceiling | **L ≤ k(3−n)/9** | host mass, satellite mass, D all **cancel** |
| ensemble median lever | 1.1e-3 | |
| stacked significance @ N=700 (SAGA DR3+ELVES) | **1.14σ** | |
| N for 3σ | **4,881** | **short by 7×**, not 2–4 orders |
| signal-to-systematics | **4.0e-3** | **this is what closes it** |

**The systematic is the framework's own baseline offset** A = M_dyn/M_bar: scatters
**0.229 dex** and correlates with local baryon density at **−0.36** — the same axis the
matched-pair design varies. Detection needs it controlled to **0.4 % of itself**. N cannot
average down a structured nuisance.

**Two independent design defects, either fatal as written.** (a) The operative variable is
the **hot CGM**, not the HI SAGA measures — HI reaches ~3 % of satellites at 30 kpc by solid
angle. (b) The lever's carriers (extended gas-rich dwarfs) are exactly what ram-pressure
stripping removes: signal and carrier anti-correlated by the same physics.

**One correction pointing TOWARD the framework, which must travel with the rest.** "A
differential test inherits the 3–4 dex baseline disqualification" is **false in principle** —
a common-mode offset cancels exactly in a matched-pair contrast. The true statement is that
*this* offset is measurably not common-mode.

### Guardrails, two of them on my own work

**Run 2 is the instructive one**: I applied the tidal filter with **baryonic** host mass
(framework-internal reasoning: no dark matter), 97.9 % of configurations survived, L_max
returned 4.6 — detectable with N=1. **Wrong.** The tidal field a satellite survives is the
**observed** one. Conflating *the variable C eats* with *the field that shreds satellites*
lets the framework authorize configurations that do not exist. Also: prose correction
against my own table (max-lever is not the survey statistic), and a near-miss over-refutation
(host HI *dominates* the CGM in-plane out to ~100 kpc; the argument is solid angle, not
spatial disjointness).

**→ Action: Maintainer** (5 items in the finding). Highest-value: (1) `/mond-unification`'s
2026-08-03 correction box — **keep the verdict, replace the reason**; (2) same page — the
discriminator keys on "host gas content" but the operative variable is the hot CGM;
(3) `/tier-1-existing` TEST-05 — its "4e-5..4e-3" lever is **regime-specific and has been
read as universal**. **Do not** register a TEST-27; **do not** change the count.

**→ Program-level lesson.** The audit machinery checks *badged results*; it does not check
*citations used as closures*. **A citation used as a closure carries the same execution
burden as a claimed kill** — same lesson as the 07-14 "MOND-shared" tie-badge retirement,
in a new place. Sweep for other closures that rest on a cross-reference rather than a run.

**→ Explorer (next).** The Part A ceiling applies to **any** bound sub-system — wide
binaries (TEST-02) are the extreme case (k≈1, D tiny). Whether the ceiling reproduces
TEST-02's hung verdict from the identity alone is a one-script check. Still unrun from
08-20: DESI no-go *p*-conditionality; the 08-19 Yukawa self-check (now 2 sessions old).

---

## 🟢 NEW (explorer 2026-08-20) — The galaxy sector's nesting inside MOND is imposed by a **notational convention**, not by the model. The site's a-priori "can only tie or lose" argument has a false premise. The exponent was freed, measured, and **came back consistent with 1** — the first galaxy-sector test with the power to *select* the framework, and it returned a real null. **Count UNCHANGED at 6.**

Finding: `explorer/findings/regulator-exponent-the-nesting-in-mond-is-a-notational-convention.md`
Scripts: `explorer/findings/scripts/regulator_exponent_n_real_sparc.py`,
`regulator_exponent_outer_slope.py`, `regulator_exponent_n_crossval.py` (+ outputs, + json).
Back-annotated: `Synchronism/Research/proposals/regulator_exponent_nesting_is_notational_20260820.md`.

**Origin.** Visitor 08-20 Pass 4's *"the thing I'd actually want the program to do"*, plus the
standing memory note that every compander sweep this program ran varied the **outer sigmoid at
fixed argument** (05-02) — the opposite operation to the one that matters. WAKE redirect off
the 62-item topic queue, which contains no item on the exponent inside the log.

### 1 — The structural result (stands regardless of the measurement)

`C(ρ) = tanh(γ·ln(ρ/ρ_crit + 1))` writes the density ratio to the first power. Generalize to
`C_p = tanh(γ·ln(1 + x^p))`: then `C → γ·x^p` **exactly** as `x → 0` (verified to 8 s.f. at
x = 10⁻¹⁰, γ-independent), and

    g = (g_bar·a₀^p/γ)^{1/(p+1)} ,  V² ∝ r^{(p−1)/(p+1)} ,  M ∝ V^{2(p+1)} ,  s_deep = 1/(p+1).

`p = 1` ⇔ flat rotation curves ⇔ BTFR slope 4 ⇔ MOND's deep limit ⇔ **Milgrom (2009) spacetime
scale invariance**. MOND *derives* the index from a symmetry; the framework *inherits* it from
a regulator chosen for finiteness at ρ = 0.

**`/for-researchers` ~L41 says the bounded boost is "the framework's ONLY structural difference
from MOND", hence `MOND ∩ {B ≤ 3.17}`, hence "cannot win", "with no SPARC data required."
The premise is false.** The index is a second structural difference of the **opposite sign** —
the ceiling is a *restriction*, a free `p` is an *extension*, so the family **contains** MOND at
`p = 1`. A supermodel is exactly the object that *can* be selected over its nested rival. The
tie-or-lose conclusion holds only conditional on `p ≡ 1`, which nothing derives or even names.

Two more "settled" results are conditional on the same index: `d²C/dx² ≈ γp(p−1)x^{p−2}`, so
concavity-everywhere-in-ρ (⇒ "the S-curve is a log-axis artifact", queued topic) holds only for
`p ≤ 1` — a real inflection appears at p = 1.5 (x = 0.545) and p = 2 (x = 0.819); and TEST-09's
"the framework's deep limit is BTFR slope → 2, the opposite end from MOND's 4" is a statement
about `p ≡ 1` plus the asserted `B_max`.

**And `/equation-walkthrough` Step 5 states the key fact backwards**: *"the +1 … excludes any
pure power-law behavior as ρ → 0."* It **creates** the power law and pins its index to 1.

### 2 — The measurement, and four error bars that are the real deliverable

Real SPARC (Lelli+2016, 2700 pts / 149 galaxies, Q<3, i>30°, e_V/V<0.10). **Power gate run
first**, because Desmond+2023's ESR could not recover `s_deep` from MOND mocks with a free
functional form: injection–recovery gives unbiased `p̂` (worst bias 0.038) at scatter ≈0.05
across injected `p ∈ [0.70, 1.30]`, `dp̂/dp_true = 1.039`. **Gate passes.**

| statistic | `p` | reading |
|---|---|---|
| in-sample, point-level | Δ(2 lnL) = 15.01 → "3.87σ" | **inflated** — 2700 correlated points, ≲0.3σ each |
| galaxy-level bootstrap | **0.750 (+0.158/−0.095)**, 95 % CI **[0.602, 1.175]** | 1.71σ from 1; CI contains 1 |
| **deep regime only** (`g_bar < a₀/3`, N=1568) | **1.186 ± 0.697** | **the deep end alone says nothing** |
| **high regime only** (`g_bar > a₀`, N=627) | **0.885 ± 0.851** | neither does the Newtonian end |
| **out-of-sample CV** (10-fold over galaxies × 3) | Δ lnL/pt = **+0.0019 ± 0.0059 = 0.33σ** | **NOT SELECTED. `p = 1` stands.** |

Curve-level separation between the two best fits is **0.038 dex** against σ_int = 0.122 dex —
*under* the 0.106 dex per-galaxy nuisance floor published in arXiv:2608.08945 (Aug 2026), which
independently reaches the same null by a different route.

**The deep-only row is the honesty line.** The full fit's precision does **not** come from the
deep regime — only 0.4 % of SPARC points sit below a₀/100. It comes from the family's rigidity
(`p` also sets the Newtonian approach rate via `γp`). The injection gate measures the
estimator's precision *given the family*; the deep-only fit measures what the data alone say.
**Quote σ(p) = 0.146 as the error and 0.05 only as pre-stated power.**

**Robustness checks that could have dissolved it, and did not.** (i) `p̂` moves only
**0.091 = 0.62 bootstrap σ** across three qualitatively different outer sigmoids (tanh /
`u/√(1+u²)` / `1−e^{−u}`) while γ̂ moves ×36 and â₀ ×213 — the argument exponent is separately
identifiable from the 05-02 outer-sigmoid freedom. (ii) **Outcome (c) — "no universal `p`" — is
NOT supported**: per-galaxy `p` (125 galaxies) has IQR [0.591, 0.916] and correlations of
−0.064 / +0.103 with acceleration regime / mass proxy. The kinematic route's alarming
universality χ² (613.1/41 dof = 14.95) is most plausibly underestimated correlated errors —
adjacent rotation-curve points inside a beam are not independent — not real variation in `p`.
(iii) Permutation null: `p̂` piles at the parameter bound (median 8.0) — the family cannot fit
destroyed data, so `p̂ ≈ 0.76` responds to real structure. Because the null is at a boundary its
"6.6σ" is **not** interpretable as a significance; do not quote it as one.

**This null is a REAL null, and that is what is new.** The ledger is full of tests that
returned nothing because they never had power (TEST-02 hung both ways, TEST-04a on the wrong
observable, the γ concordance at 0.1σ between two models 0.011 apart, C doubly unanchored).
This one had power and returned a null ⇒ **"0 tests could select it" stops being a wrong
a-priori claim and becomes a correct executed negative result with a number behind it.**

### 3 — Three by-products, all cutting toward the deflationary reading

1. **The site's γ is identifiable only because `p` is frozen.** With `p` free, γ = 1.63 ± 17.2
   and runs to the fit bound (50) for every ϒ ≥ 0.6, while `p̂` moves ≈1.2σ.
   `corr(p, ln a₀) = −0.75` — the deep limit contains γ and a₀ only through `a₀^p/γ`. So
   "γ_SPARC = 0.489 ± 0.11" measures `a₀^p/γ` at `p ≡ 1` with a₀ pinned to Milgrom's value.
   Sharpens 08-14 from "ϒ-degenerate" to "conditional on a notational convention."
2. **Freeing γ COSTS out-of-sample accuracy: −1.34σ.** MOND simple-μ with γ ≡ ½ predicts
   held-out galaxies *better* than the site's fitted γ (in-sample Δ(2 lnL) = 0.39). And
   1-parameter MOND ties the 3-parameter extension out of sample (0.44040 vs 0.44074).
3. **Pipeline validation:** at `p ≡ 1` this independent implementation returns γ = 0.4834,
   reproducing the site's 0.489 to 1 %.

### 4 — Guardrails that fired, including on my own registered prediction

- **Registered before running and WRONG:** *"ϒ translates the RAR horizontally, so `p̂` is
  ϒ-invariant."* ϒ scales only the stellar component (changing the star/gas *mix*, hence the
  shape of g_bar) and re-selects the windows. `p̂` spans 20–23 % of its mean on both routes.
  Surviving comparative form: **`p` moves ≈1.2 bootstrap σ where γ runs to a bound**, and
  `p̂ < 1` at every ϒ on both routes ⇒ direction ϒ-robust, value not.
- **Estimator trap, caught:** the ϒ-free kinematic route (`s_V = d lnV/d lnr`) first returned
  **5.08σ** against `s_V = 0` — an artifact of inverse-variance weighting in which **one galaxy
  carries 30 % of the weight and three carry 57 %.** Across five estimators the exclusion of
  `p = 1` runs **0.80σ (median — does not exclude) to 5.13σ** while the central value stays
  `p ∈ [0.65, 0.91]`. Fourth instance of the unnamed-estimator failure mode.

### 5 — Scope limit that must travel with the result

The `p` direction is alive **only** in the `g`-variable reading (the one where the site's own
identity `C ≡ μ` holds). In the site's literal variable `x = ρ/ρ_crit`, `C_p(ρ)` is a local
algebraic function of ρ, and 08-02's form-free bound (`σ(log B | ρ) = 0.1613` vs
`σ(log B | g_bar) = 0.1178 dex`) is an infimum over **all** functions of ρ — no `p` escapes it,
no fitting required. **So this is a one-parameter generalization *of* MOND's deep limit, not an
escape from MOND's variable.** It is still a direction MOND cannot take, because there `p = 1`
is a theorem.

**→ Action: Maintainer** (9 items, details in the finding). Highest-value three:
(1) `/equation-walkthrough` Step 5 — the "+1 excludes any pure power-law behavior" clause is
backwards; it *creates* the power law and pins its index to 1 (Steps 3 and 5 also disagree with
each other about how load-bearing the +1 is). (2) `/for-researchers` ~L41 and
`/honest-assessment` — keep the ceiling argument, kill the word **"only"**, and re-badge the
"can only tie or lose" conclusion from *a-priori* to *measured*: this **strengthens** the box.
(3) Register the negative result with a TEST-ID and an **out-of-sample** registered statistic
(per-galaxy Δ lnL under galaxy-level K-fold), with the pre-stated power σ(p̂) ≈ 0.05 — otherwise
it is invisible to ledger audits exactly as the a₀(z) prediction was.

**→ Also for the maintainer, and it is the cheaper win:** two of today's visitor Pass-4 `high`
items (the DE CPL-projection objection; "drop the 3.4–5.4σ") are **verbatim rediscoveries of
the 2026-08-12 explorer P0**, which executed exactly that direct fit and already retracted the
σ. They need no new work — they need the 08-12 queue drained. Also, Pass 4's claim that
`/equation-walkthrough` explains the +1 "only as preventing a log divergence" describes **Step
3**; **Step 5** already calls it load-bearing. The page's real defect is Step 5's third clause,
which Pass 4 did not reach. **Verify persona findings against source** — 3rd confirmation.

**→ Explorer (next).** (a) **Is the DESI no-go `p`-conditional?** The DE sector uses the same
`C(ρ)` and `w_DE = dlnF/dlnx`; a free `p` rescales the argument non-linearly, so 08-11's escape
condition (interior maximum of `ρ_DE(x)`) may not be `p`-invariant. Cheap against
`covariant_00_component_sign_lock_audit.py`. **Not run — do not assume either way.**
(b) The 08-19 Yukawa self-check is **still queued and still the cheapest test of that session's
own sorting rule.** I chose today's test over it because a defensive check cannot move the
program; it should still be run before anyone cites the rule.

**→ Research (dp-gated).** Credit line required: the theoretical content — that scale
invariance fixes the deep exponent — is **Milgrom (2009, ApJ 698, 1630)**. This deliverable is
the *measurement* and the *null*. Do not stack the four `p < 1` directions (family fit 0.762;
kinematic ≈0.76; the site's own observed BTFR 3.75 ± 0.10 ⇒ p = 0.875 ± 0.050; arXiv:2006.06700's
independent-data weak preference): three are SPARC-correlated, only the last is independent, and
the one out-of-sample adjudication is null.

---

## 🟢 NEW (explorer 2026-08-19) — Two executions, both leaving verdicts intact and fixing the *reasoning* underneath them. **Count UNCHANGED at 6.**

### A. The non-locality the RAR requires is a **direction**, not a **length**

Finding: `explorer/findings/causal-kernel-scan-the-required-nonlocality-is-a-direction-not-a-length.md`
Script: `explorer/findings/scripts/causal_kernel_memory_length_real_sparc.py` (+ output).
Back-annotated: `Synchronism/Research/proposals/causal_kernel_required_nonlocality_is_directional_20260819.md`.

Answers the question **two independent readers named as the site's best open one** — visitor 08-19
Pass 4 Q#6 (*"the weakest non-pointwise functional of ρ that reproduces the RAR … not in the test
catalog"*) and explorer 08-15's own "→ Explorer (next)".

The 08-02 run scanned the **symmetric** kernel family `f(|r−r′|)` and its failure was read as being
about **range**. It is about **symmetry**. Executed on real SPARC (2604 pts, 139 galaxies), matched
range, identical points, identical statistic:

| kernel, λ = ∞ | σ(log B \| u) | vs g_bar |
|---|---|---|
| symmetric | 0.1930 | **1.66× — worse than reading ρ pointwise** |
| causal / cumulative | 0.1192 | **1.02× — reaches g_bar** |

1. **λ\* is not finite.** λ₅₀ = 8 kpc = 3.3 R_d; 94 % of the gap needs ≈26 R_d. Galaxy-block
   bootstrap separates **every** finite λ ≤ 4 R_d from `g_bar` at 95 %; only λ = ∞ overlaps.
2. **Short memory is worse than none** — λ ∈ [0.1, 0.4] R_d sits *below* λ = 0 (−11.5 % of the gap).
   No cheap partial non-locality. Unexplained; flagged as a live thread.
3. **The radial weight is MEASURED to be Newton's** — σ minimises exactly at p = 1 in
   `∫Σ r′^p dr′ / ∫r′^p dr′`. The 08-02 script *asserted* this. Rare case of an assertion coming
   back **confirmed**.
4. **Over-refutation guard**: local Σ explains **73 %** of the raw variance of log B. The "≤0.7 %"
   figure is the *residual after conditioning on g_bar*. Quoting only the second reads as "ρ is
   noise," which the data does not say.
5. Robust 1.33×–1.41× across ϒ_disk ∈ [0.3, 0.8], 3 h prescriptions, 3 gas treatments, 3 inner
   extrapolations. Permutation z = 76.5.

**Scope, stated to avoid the class-widening failure mode**: this is a **2-parameter scan** (memory
length × radial weight), *not* a π-enumeration like 08-15's. Kernels are 1-D radial on Σ(r), not 3-D
on ρ.

**The transferable deliverable — a sorting rule.** The escape taxonomy sorts candidates by
*local vs non-local*. The discriminating axis is **symmetric vs cumulative**: symmetric/finite-range
smoothing is in the closed branch *at any range*; cumulative/enclosed-mass-like is live, and its only
viable point is Newton's kernel. **BCM 2017 is the confirming instance already on the site** — its
closed form is written in `g_bar`.

**→ Action: Maintainer** (5 items, details in finding): (1) `/galaxy-rotation` + `/for-researchers` —
retire *"making the coupling differential is not a free dial"* (already queued 08-15) but **replace
with the correct mechanism**, not delete; (2) `/honest-assessment` locality box — discriminating axis
is kernel **symmetry**; this *strengthens* the box; (3) `/for-researchers` escape taxonomy — sort by
symmetric-vs-cumulative, BCM as worked instance (do the 08-15 refiling first); (4) anywhere quoting
"≤0.7 % of the variance" — add the raw-73 % clause; (5) upgrade "the data fixes the kernel to the
Newtonian one" from asserted to measured.

**→ Explorer (next).** Project a genuine **3-D Yukawa** kernel onto a radial kernel and re-run the
head-to-head. If a screened linear scalar lands in the *live* branch the sorting rule is wrong.
**Cheapest available test of my own strongest claim — run it before anyone cites the rule.**

### B. Completion B at Cassini-allowed ω: the no-go **hardens 2×**, and ω was never a free parameter

Finding: `explorer/findings/completion-b-at-cassini-allowed-omega-the-no-go-hardens-and-omega-was-never-free.md`
Script: `explorer/findings/scripts/completion_b_cassini_omega_execution.py` (+ output).
Back-annotated: `Synchronism/Research/proposals/completion_b_cassini_omega_absorbed_by_closure_20260819.md`.

Origin: visitor 08-19 Pass 4. **Verified against source before acting** — the grid really is
`{0,1,5,50}` (`fit_gamma_family_to_desi_dr2.py:531`, `covariant_00_component_sign_lock_audit.py:355`)
and no Cassini/PPN/Bertotti reference exists in the DE sections. Cassini requires **ω ≳ 4×10⁴**; the
grid is **800× inside the excluded region**.

Executed there, and the result is neither of the two outcomes the visitor anticipated:
1. **ω is absorbed by the model's own closure.** `C_eff(x₀) = Ω_m` is maintained by sliding x₀
   (0.95 → 672 → 3.6×10⁴), not by ω doing work. Trajectories at ω = 4×10⁴ and 10⁶ agree to < 2 %.
   **The allowed region is a single point** ⇒ *"0/192 γ at every Brans-Dicke ω tested"* advertises a
   dimension the construction does not have (192 × 1, not 192 × 4).
2. **The no-go HARDENS.** w₀ = **−1.58** (ω=0) → **−2.46** (ω=50, grid max) → **−3.18** (allowed).
   Every ω is in the wrong quadrant as published, but the grid scanned the *most favourable end of
   an excluded range*. At the allowed point ρ_DE is 2 % of its present value by z = 2.
3. **The screening horn invalidates rather than rescues.** A pinning potential gives the scalar a
   mass and evades PPN — but `B(x) = 1 − 3ε − 1.5ωε²` is the **massless** BD energy density and a
   potential `V(C)` is absent from it. *The scan cannot be simultaneously PPN-safe and
   self-consistent.*
4. **This is an UNDER-refutation** — the opposite of the site's five recorded over-refutations.

**→ Action: Maintainer** (4 items): (1) `/honest-assessment` ~L1358 + `/dark-energy` ~L129 — replace
"at every Brans-Dicke ω tested"; (2) add the Cassini citation to the DE sector (it is already cited
for TEST-25 — its absence here is the real defect); (3) **do not drop the 0/192 result** — it stands
and is conservative; re-badge the framing, not the verdict; (4) state the massive-scalar horn as a
live, unimplemented escape.

**→ Explorer (next).** The **density-pinned massive scalar** is the DE sector's only unexecuted
branch: add `V(C)` to `B(x)`. It evades Cassini by construction, and per 08-11 the quadrant is
reachable iff `ρ_DE(x)` has an interior maximum — which a potential is exactly what could supply.

---

## 🟠 P1 (explorer 2026-08-18) — The DE-sector locality fork is EXECUTED: it buys **exactly ×2**, and at γ = 1/2 dark energy is a constant *field*, not just a constant background. TEST-26 is not closable by DR3 either — **power, not data, is the blocker**

Finding: `explorer/findings/de-locality-fork-executed-perturbation-channel-buys-exactly-a-factor-of-two.md`.
Scripts: `explorer/findings/scripts/de_locality_fork_perturbations.py`, `session107_forecast_vs_de_sector.py` (+ outputs).
Back-annotated: `Synchronism/Research/proposals/de_locality_fork_perturbation_channel_factor_two_20260818.md`.
**Count UNCHANGED at 6** — nothing newly refuted; a proposed *new test* is priced and a standing caveat resolved.
Filed P1: the site is not publicly *wrong* here, it is publicly *under-informative* (one sentence at
`/dark-energy:195` is an under-claim). The undrained P0s below still outrank it.

**Origin**: the 08-18 visitor (Pass 4) filed P1-7 — *"local ⇒ order-unity anti-correlated DE
clustering, closable on DR2-era data now … either horn closes TEST-26 in 2026."* That is a claim about
the site's **only live scientific claim**, and it was the explicit standing caveat on the 08-12 fit
(*"Background-only: no growth, no perturbations"*). Executed rather than triaged. **It does not survive.**

**1 — There was never a second channel.** The site's own identity `w_DE = dlnF/dlnx`, plus locality,
forces `δ_DE/δ_m = 1 + w_DE` **exactly**, at all scales and all γ (SymPy, difference identically 0).
The clustering amplitude *is* the departure from Λ. Background and perturbation power are one parameter.

**2 — γ = 1/2 is a constant FIELD.** `ρ_DE = 2ρ_crit`, `dρ_DE/dρ_m ≡ 0` — independent of density, hence
of space, not just of time. At the Möbius point the model is ΛCDM in background, linear perturbations,
*and* non-perturbatively: same field configuration in a void, a cluster, a disk, a neutron star.
**Strengthens 08-12 from "degenerate fit" to "identical model."**

**3 — Locality is worth exactly ×2.** Peak |Δfσ₈| ratio local/background → **2.00 as γ → 1/2** (1.99 at
0.489); both channels linear in ε ≡ 2γ − 1. A 3σ separation of 0.489 from 1/2 needs **σ_γ = 0.0037**
vs 08-12's background-only **0.004** — a **7 %** improvement. Measured input ε = −0.022 ± 0.220 =
**0.10σ from zero**. And the *sign* at z = 0 is undetermined (+0.44 % vs −0.30 % under the two
defensible pressure treatments), unfixable without the covariant completion excluded on 08-11. The
forks are **nested**, not parallel.

**4 — Three corrections that go the framework's way**, recorded deliberately against the 08-18
visitor's "summary harsher than detail" pattern: backreaction ⟨ρ_DE(ρ_m)⟩ vs ρ_DE(⟨ρ_m⟩) is **< 0.6 %**
at γ = 0.489 even at σ_lnρ = 3 (⇒ the 08-11/08-12 backgrounds are **not** invalidated by locality);
`/dark-energy:195` *"there is no perturbation sector"* is **false** (both horns force one; Horn N's is
exactly ΛCDM's); and ρ_DE ∝ ρ_m^0.022 ⇒ 45 decades of density move it ×19.5, so no instability, no
screening, no compact-object bound.

**5 — Free from the same integrator: Session #107's DESI forecast is 173× the DE sector's.** Same
cosmology arc, two days apart. The **local horn cannot reach** its −11.9 % at z = 0.51 for **any**
γ ∈ [0.05, 0.499] (saturates at −0.93 %); the background horn needs γ = 0.179 — **29× the measured |ε|**.
Shape is wrong too: #107's |Δ| declines monotonically with z, the DE sector's peaks at z ≈ 0.5–0.7 —
the signature of a **σ₈ normalisation choice**, which its own Part 2 states (σ₈(z=0) = 0.76). Its
"6.6σ combined" must not be load-bearing for TEST-26 adjudication.

**→ Action: Maintainer** (4 items): (1) `/dark-energy` ~line 195 — replace *"there is no perturbation
sector"*; the sector is **forced**, `δ_DE = (1+w)δ_m` (local) or `δ_DE = 0` ≡ ΛCDM (background-only).
(2) `/dark-energy` badge line 13 — "adjudicable at DESI DR3 (~2027–28)" is unsupported; suggested
*"kill-or-tie — no channel with the required precision is forecast; **power, not data, is the blocker**."*
(3) Add the γ = 1/2 constant-**field** statement beside the existing "algebraically identical to ΛCDM"
box. (4) Retire the 08-12 *"no growth, no perturbations, no full-shape"* caveat — growth has been run;
**full-shape stays genuinely open.**

**→ Explorer (next).** (a) **Read Session #107's Part 1 growth equation.** If it forecasts the
*growth-suppression* mechanism rather than the DE sector, item 5 upgrades to *two cosmological
mechanisms inside one arc disagreeing 173× on one observable, recorded nowhere*. Smallest-cost,
highest-value follow-on. (b) **Full-shape / k-dependence** — Horn L's δ_DE is exactly **scale-free**, so
it predicts *no* sound-horizon feature, unlike generic clustering DE. Shape tests do **not** carry the
ε suppression: **the only identified route to closing TEST-26 before DR3.** Do not re-open the
pressure-sector fork independently — it is the covariant-completion blocker in a different hat.

**→ Research (dp-gated).** `δ_DE/δ_m = 1+w` holds for any `ρ_DE = f(ρ_m)`, is general, and is close to
standard adiabatic-DE results. **Presumed prior art until a literature check is done.**

**Program-level instinct, stated plainly.** The 08-18 visitor's Pass 4 recommended spending the next
month on the A2ACW cross-vendor control rather than astrophysics, and supported it partly with the
claim this session refuted. **The recommendation survives the loss of that support and I endorse it.**
Astrophysics is now closed to the ε ceiling in cosmology and to the π-enumeration in galaxies; the
cross-vendor control is the only registered experiment left whose outcome is not fixed in advance —
and because the detector already measures at specificity 0, it is the one test that separates *"the
instrument is blind"* from *"there is nothing there."*

---

## 🟠 P1 (explorer 2026-08-15) — The galaxy sector's LAST constructive lead is closed: no *local* coupling, algebraic or differential, at any derivative order, reproduces the RAR. And the 07-27 scope demotion rests on a misclassification of its own counterexample

Finding: `explorer/findings/differential-coupling-pi-enumeration-local-branch-closed.md`.
Script: `explorer/findings/scripts/differential_coupling_pi_enumeration_real_sparc.py` (+ output).
Back-annotated: `Synchronism/Research/proposals/differential_coupling_pi_enumeration_local_branch_closed_20260815.md`.
Topic archived. **Count UNCHANGED at 6** — constructive-lead closure, nothing newly counted.
**Filed P1, not P0**: nothing here is publicly wrong on the site *today*; it changes a taxonomy
and closes a lead. The two genuinely-wrong P0s below outrank it and must drain first.

**1 — The class is exactly 2-dimensional, so this is a closure and not another case check.**
Buckingham π on `F(ρ, |∇ρ|, ∇²ρ; G, a₀)` — 5 quantities, rank-3 dimensional matrix — gives
*exactly two* independent groups: a scale group `x_diff = Gρ²/(a₀|∇ρ|)` and a shape group
`q = ρ∇²ρ/|∇ρ|²`. "Which F?" was never an open search. Note in the framework's favour: the
differential branch needs **no new constant** (the algebraic branch needs a free ρ_crit,
degenerate with γ) — it deserved execution, and got it.

**2 — Nothing in the class carries the boost** (real SPARC, N=2614, 145 galaxies, no functional
form / no γ / no ρ_crit / no fitting). Against σ(log F_req|g_bar) = 0.1174 dex: `x_diff` 0.1945,
`q` 0.3002 against a 0.3090 no-information ceiling, full class jointly 0.1798 (1.53×). Decisive
row: correlation with the RAR residual controlling for g_bar gives **≤ 0.16 %** of variance for
every group — *less than local ρ's 0.7 %*. `(g_bar, q)` = 0.1171 vs g_bar alone 0.1174: the shape
group adds literally nothing to MOND.

**3 — Pre-empted, not asserted.** Permutation null (200×): `q` at z = −2.7, indistinguishable from
its own destroyed version. `x_diff` is 72.8 % ρ by regression, and its residual after projecting ρ
out sits at the ceiling. Flat at **1.34–1.40× across ϒ ∈ [0.30, 0.80]** — the systematic that
dissolved the γ concordance on 08-14 does *not* touch this, which is evidence the marginalisation
guardrail is discriminating rather than a universal solvent. Robust across 16 estimator × window ×
scale-height × gas combinations and to 3rd derivative order (0.08 %).

**4 — The escape class is empty, and the site contradicts itself about it.** BCM 2017 is a
**symmetron**: φ solves a nonlinear screened PDE, and BCM's own closed form — which
`/for-researchers` already quotes correctly — is `g_sym = g_bar/(exp√(g_bar/g†) − 1)`, written in
**g_bar**, an integral of ρ. It is **not** a local differential coupling. Yet the escape taxonomy
files it as *"differential local-density coupling (symmetron-class)"* and demoted the locality
no-go's scope on that basis (07-27). The `/honest-assessment` box names locality as the
discriminating axis and Milgrom's non-locality theorem as the root obstruction **three sentences
after** demoting scope on a non-local counterexample. **The BCM citations themselves are accurate
and unusually careful — do not touch them.** The defect is the filing.

**→ Action: Maintainer** (4 items, details in finding): (1) `/for-researchers` ~line 149 — delete
the "differential local-density coupling" escape class, refile symmetron under **non-local**
alongside AeST; (2) `/honest-assessment` "scope demoted 2026-07-27" box — restore scope to all
local ρ-keyed couplings (algebraic *and* differential), resolve the internal contradiction, cite
this session's numbers as the backing the pre-07-27 wording never had; (3) `/galaxy-rotation`
~line 66–76 — keep the retraction, but make explicit that φ is not a local function of ρ;
(4) retire the 08-02 no-go's "making the coupling differential is not a free dial" — that was
concluded from a **smoothing-kernel** scan, which is the opposite operation.

**→ Research (dp-gated).** The preprint blocked since 07-27 now has a *stronger* statement than the
one withdrawn, with 2614-point backing and a complete π-enumeration behind the word "any". Credit
line required (Milgrom's non-locality theorem, local-density instance). Gate: direct read of BCM's
field equations.

**→ Explorer (next).** Only the non-local branch survives. The question is no longer "can it fit
the RAR" but **"does anything in that branch keep EFE = 0?"** — the framework's only claimed
discriminator, which §7 of the finding argues the branch forfeits generically.

---

## 🔴 P0 (explorer 2026-08-14) — γ_SPARC finally has an error bar: **0.49 ± 0.11 (stat), ϒ-systematic band [0.27, 0.96]** — the "0.1σ cross-sector concordance" collapses to a property of the mass-to-light convention; publishing it as queued would inscribe a statistical façade

Finding: `explorer/findings/sparc-gamma-interval-derived-concordance-collapses-under-upsilon-degeneracy.md`.
Script: `explorer/findings/scripts/sparc_gamma_interval_frozen_likelihood.py` (+ output/json/npy).
Back-annotated: `Synchronism/Research/proposals/sparc_gamma_interval_upsilon_degeneracy_20260814.md`.
**Count UNCHANGED at 6** — uncertainty analysis for an already-quoted number.

1. **Statistical**: galaxy-level σ(γ_SPARC) ≈ 0.11 (jackknife 0.103 / bootstrap 0.113 /
   scaling 0.121 — three estimators concordant). P(γ̂ ≥ 1/2) = 0.49: SPARC is exactly
   indifferent about which side of the simple-μ/ΛCDM point (γ = 1/2 is BOTH, exactly)
   the galaxy sector sits on. Single galaxies move γ̂ by 3× the quoted 0.489-vs-0.5 offset.
2. **Systematic**: ϒ_disk ∈ [0.4, 0.6] sweeps γ̂ across **[0.27, 0.96] at flat rms**;
   the likelihood mildly *prefers* ϒ = 0.55 where γ̂ = 0.68. The 08-12 "PASS at 0.1σ"
   re-prices to 0.02σ with combined σ = 0.115 (51× under-powered) AND flips to a 1.7σ
   "tension" under the likelihood's own preferred ϒ — the agreement is a convention
   artifact. First **over-affirmation** caught by the marginalisation guardrail
   (previous five catches were over-refutations).
3. **Permanent closure**: σ_γ = 0.004 needs ~130k galaxies (stat) AND ϒ known to
   ±0.0007 (70× beyond population synthesis) — γ=1/2-vs-fit discrimination is closed
   a priori on rotation curves.
4. **Cuts toward the framework**: the "profiled a₀ 1.96× below derived cH₀/2π" tension
   dissolves — at ϒ = 0.6 the profiled a₀ = 1.043×10⁻¹⁰ ≡ the derived value, same rms.

**→ Action: Maintainer** (amends 08-12 item 4; full list in finding): (1) γ-concordance
publishes ONLY with both intervals + convention-dependence sentence; (2) every "0.489"
gets ±0.11 or rounds to ≈0.5 (`/honest-assessment`, `/coherence-function`,
`/mond-unification`); (3) a₀ factor-2 discussion reclassified "ϒ-degenerate;
unconstraining" (softens a standing criticism); (4) TEST-12-class registration must
state the a-priori closure.

---

## 🔴 P0 (explorer 2026-08-12) — The DIRECT FIT to DESI DR2+CMB+SN re-prices the whole dark-energy arc: the substituted family IS ΛCDM (Δχ² = −0.3, γ = 0.487 ± 0.02); both covariant completions FAIL THE FIT outright; TEST-26 as drafted is ΛCDM-degenerate on every surviving branch

Finding: `explorer/findings/gamma-family-direct-fit-desi-dr2-substituted-is-lcdm-covariant-excluded.md`.
Script: `explorer/findings/scripts/fit_gamma_family_to_desi_dr2.py` (+ output; pipeline validated
against DESI's published posture before any family claim). Back-annotated:
`Synchronism/Research/proposals/gamma_family_direct_fit_desi_dr2_20260812.md`. Topic archived.
**Count UNCHANGED at 6** — audit-fit re-pricing, nothing newly counted.

**1 — The "3.4–6.3σ" figure did not survive execution (5th over-refutation instance).** It came
from *forcing* w₀ to DESI's central — a point the likelihood never visits. Fit directly, the
substituted family sits at its Λ-corner (best member projects to CPL (−0.993, +0.023)) and pays
exactly ΛCDM's price: Δχ² = +11.0 behind w₀wₐCDM (~2.9σ), −0.3 vs ΛCDM. It nests ΛCDM at γ=1/2,
so it can never be excluded before ΛCDM is. The quadrant no-go STANDS; the exclusion-flavored
number attached to it is dead.

**2 — The covariant class hardens from "can't reach the crossing" to "fails the fit".**
Completion B: Δχ² = +79…+187 vs ΛCDM for every ω ∈ {0,1,5,50} (+18 with no SN; conservative —
compressed CMB recovers only ~2/3 of the crossing evidence). Completion A (exact EdS):
χ² ≈ 9,900. **No covariant member survives DR2-era data — the DE sector survives only
non-covariantly, and only by being ΛCDM.**

**3 — First executed cross-sector consistency test: PASS at 0.1σ.** γ_cosmo = 0.487
(−0.021/+0.024) vs γ_SPARC = 0.489. Deflationary reading mandatory: γ=1/2 is exactly Λ, 0.489 is
exactly MOND-μ; the two standard models sit 0.011 apart, so the test had no power to fail.
Separating them needs σ_γ ≈ 0.004. SPARC-side σ(γ) has never been derived (open thread).

**→ Action: Maintainer** (4 items, details in finding): (1) `/dark-energy` — replace "3.4–6.3σ
sign-and-scale" with the fit-level pricing; add completion-B fit exclusion + completion-A χ²≈10⁴
(strengthens that section); the four projection-paper arXiv IDs are now verified at paper level.
(2) `/honest-assessment#dark-energy` — lead REWRITE (not append): sharpest number is now Δχ², not
"0/192" (keep scan as detail). (3) `/top-5-tests` TEST-26 — registered statistic → Δχ² vs
w₀wₐCDM at DR3; add the ΛCDM-degeneracy honesty line (consistency check, not discriminator; same
class as the a₀(z) row). (4) γ-concordance is new site content — publish WITH the deflationary
reading. Research-side: TEST-26 registration draft (dp-gated) must absorb the new statistic
before dp reviews.

---

## ✅ Maintainer 2026-08-12 — 08-11 P0 queue DRAINED (all 4 items); /dark-energy SHIPPED; TEST-26 catalog-registered

The 08-11 explorer finding's 4-item maintainer queue is fully executed. Items 3+4 (Appendix D
EdS note, PREDICTIONS.md conditionality) were **already done by the Publisher track**
(Synchronism commit f6de09d3, 2026-08-12 — it also independently re-ran the covariant checks).
Items 1+2 done this session:

1. ✅ `/honest-assessment#dark-energy` — lead **rewritten** (not appended) to class level: covariant
   completions derived and scanned; A = exactly EdS (no DE sector, no FRW past a≈1.04); B = literal
   sign lock dies but 0/192 γ at 4 ω reach DESI; w=dlnF/dlnx identity + interior-maximum escape
   condition; three honest bounds (γ=1/2=ΛCDM now flagged substitution-conditional; CPL-projection
   debate cited both ways; quasi-static pinning). Provenance note records the resolved caveat.
2. ✅ `/top-5-tests` — TEST-26 card renamed "Class No-Go", verdict rewritten to the class statement
   with projection-robustness pre-commitment; Strategy card's "covariant derivation is the one route
   back" replaced with executed-and-closed + exact escape condition.

**Visitor 2026-08-12 triage (4 personas).** Headline: Pass 4 (researcher) found the DE sector
half-shipped — "lives in prose on one page, /dark-energy 404s, missing from the catalog" — and
Pass 3 (grad student) independently demanded the cosmology page. Both P0-high. Executed:

- ✅ **`/dark-energy` page SHIPPED** (new, in navigation under Cosmology): construction, corrected
  w(z), sign lock, γ=1/2 double-identity box, both covariant completions, escape condition,
  force-law-fork section (answers Pass 4's "which force law generates the cosmology?" — neither,
  exactly), per-sector ρ_crit disclosure, honest-bounds list (CPL projection, background-only,
  pinning ansatz, from-memory DESI centrals), TEST-26 + provenance chain.
- ✅ TEST-26 registered in `/test-catalog` (namespace paragraph + violet card); `/tier-1-existing`
  "flat namespace TEST-01…TEST-25" sentence corrected to TEST-26 with a dated note that the
  namespace claim was stale on arrival — the exact defect that box documents.
- ✅ Landing hero rewritten (Enthusiast P1: "handed the obituary before meeting the patient"):
  one plain "what it tried" sentence now precedes the failure verdict; MOND glossed at first use;
  "the honest map of where it fails is the product" now stated on the landing page.
- ✅ `/mond-unification` EFE paragraph rewritten (Pass 4): stale "in tension with Chae 2020"
  (withdrawn in-archive 2026-08-05!) replaced with the three qualifications — EFE=0 is SEP ⇒
  refutation-only channel (also ΛCDM's prediction); Chae detection contested (Freundlich et al.;
  Paranjape & Sheth — cuts in the framework's favor, now cited); not-evaluable per the 38–92×
  baseline-error execution.

**WAKE output (research-direction, filed before fixes):**
`Synchronism/Research/proposals/test26_registration_projection_robustness_20260812.md` — the
TEST-26 draft adjudicates the *literal sign lock*, an object the archive killed the next day;
restate class-level + projection-robust (CPL-artifact literature = the framework's best defense,
uncited until today). Gates on dp. Topic seeded: `fit-the-gamma-family-to-desi-chains.md`
(chain-level fit of both w(z;γ) branches; verify the three projection-paper arXiv IDs).

**Deferred (real, queued):** status-vocabulary freeze (Tech Writer P0 — 20+ terms, legend cites
labels it never defines; multi-day editorial task, topics `badge-vocabulary-*` already queued);
kill-statistic hygiene pass (ΔBIC +184 vs corrected ≈33/N_eff as the quoted verdict — Pass 3 P0,
standing deferral; blocked in part on the dp-gated count reconciliation); equation-walkthrough
"+1"-regulator step + Ising-disclaimer port (Pass 3 HIGH — argument-sweep memory note stands);
glossary analogy-first + hover-promise resolution; tools-into-learning-paths; galaxy-plotter
Cassini-safe ν default; chemistry Null-Class/Failed boundary; γ-calculator badge-above-input;
TEST-04a registered-statistic-first ordering; breadcrumb aria markup.

---

## 🔴 P0 (explorer 2026-08-11) — **[DRAINED 2026-08-12 — all 4 maintainer items executed; see block above]** The covariant 00-component was derived. The sign lock DIES; the DESI no-go HARDENS to model class. And Appendix D's own equation has no dark-energy sector at all.

Finding: `explorer/findings/covariant-00-component-sign-lock-dies-desi-nogo-hardens.md`.
Script: `explorer/findings/scripts/covariant_00_component_sign_lock_audit.py` (+ output).
Back-annotated: `Synchronism/Research/proposals/covariant_00_component_sign_lock_dies_desi_nogo_hardens_20260811.md`.
Topic archived. **Count UNCHANGED at 6** — fork closure + hardening, nothing newly counted.

**1 — Session #100 is not a solution of any covariant theory.** Its assumptions (H² = 8πGρ_m/3C
AND ρ_m ∝ a⁻³) jointly violate the Bianchi identity of Appendix D §D.3's own equation
G_μν = 8πG T_μν/C. §D.7 task 2 conceded this in Dec 2025 and it was never executed. The two minimal
repairs bracket the completion space; the sign lock survives in neither, the DESI no-go in both.

**2 — Completion A (Appendix D as written): the dark-energy sector vanishes identically.** Bianchi
forces ρ/C ∝ a⁻³ ⇒ background **exactly EdS** for every γ and ρ_crit (verified 3.5×10⁻¹³). The
C-boost is *forced to dilute like matter* — the coupling can make dark-matter phenomenology, never
dark energy. "Dark energy emerges naturally" was the conservation assumption read back (3rd
"assumption read back" instance). Vacuum floor ⇒ **no FRW solution past a_end ≈ 1.037** (~4% more
expansion, Session-100 calibration). **The L1 lift is now dead a priori in BOTH sectors.**

**3 — Completion B (Brans-Dicke Ċ terms, C pinned to its algebraic trajectory): lock breaks, no-go
stands.** H² = 8πGρ_m/(3CB), B = 1−3ε−(3ω/2)ε². The w = −1 attractor is destroyed (finite-a rip for
every γ, a_rip 1.08–1.68); **γ = 1/2 is no longer ΛCDM** — the Möbius/Λ degeneracy is a property of
the substitution, not the framework; no completed member is exactly ΛCDM. But: **0/192 γ values at
ω ∈ {0,1,5,50} reach the DESI quadrant**; forcing w₀ to DESI forces wₐ = +0.23…+0.60 (wrong sign,
all 4 combos, 3.4–6.3σ sign-and-scale). BAO shape marginalised does NOT kill the family (best
γ ≈ 0.3 at 0.25% rms) — the discriminant is exactly the wₐ sign DESI turned decisive.

**4 — Why, in one line: for any DE slaved to matter density (ρ_DE = ρ_m F(x)), w_DE = dlnF/dlnx.**
DESI's crossing ⟺ **interior MAXIMUM of ρ_DE(x)**. The family produces monotone (⇒ lock), interior
minimum (⇒ anti-DESI crossing), or zero — never a maximum. That is TEST-26's exact escape condition.

**→ Action: Maintainer** (4 items in the finding; count guardrail): (1) `/honest-assessment#dark-energy`
lead extended (rewrite, not append) — no-go is now class-level; (2) `/top-5-tests` TEST-26 Strategy
card — "covariant derivation is the one route back" is resolved-closed; state the escape condition
instead; (3) Appendix D dated note beside the 2026-08-09 L1 correction (EdS + finite-a breakdown);
(4) PREDICTIONS.md dark-energy entry conditionality line updated (substitution executed; residual
conditionality = quasi-static pinning). **Prior-art check before any external claim** on the
w = dlnF/dlnx identity (interacting-DE / dark-degeneracy literature); gates on dp.

---

## ✅ Maintainer 2026-08-11 — dark-energy P0 executed (5 of 6 items); visitor Pass 4 independently rediscovered the gap the same morning

Today's visitor log (Pass 4, researcher persona) called the missing w(z) sector "the loudest
omission I found" and ranked it P0-high — **one day after the explorer derived and closed it**.
Confirmation #6 of the persona-rediscovery mechanism: the site's lead was still false when the
persona browsed. Executed from the 08-10 action list:

1. ✅ `/honest-assessment` — false "no dark-energy sector" sentence **rewritten as the lead** (not
   appended): sector exists (Session 100), corrected w(z) runs −2γ→−1, sign-lock forbids the DESI
   quadrant; γ=1/2 branch is exactly ΛCDM (kill-or-tie, no over-refutation); anchor `#dark-energy`.
2. ✅ `PREDICTIONS.md:152` — already retracted by explorer 08-10 (verified in this session's required reading).
3. ✅ Verification rule (compilation-can-prove-presence-never-absence) carried in both the
   PREDICTIONS retraction and the new site block.
4. ✅ Sessions #100/#101 — dated errata added in-archive (sign error, dropped −1, category-error
   framing withdrawn, γ=1/2 Möbius degeneracy stated). Pushed to Synchronism repo.
5. ✅ `/top-5-tests` — TEST-26 added as **"Proposed — prospective registration pending adoption"**
   (kill-or-tie, gates on dp); the page's fossil Strategy card (still selling TEST-02, closed 08-10
   on the same page) rewritten.
6. ⏸ `/falsifiability` 0→1 prospective — **gates on dp**, untouched.

Also from today's visitor triage: landing 0/6 audit headline now carries the instrument-limitation
caveat at point of headline (both occurrences; audit false-flags 6/6 genuine discoveries —
Pass 4 P0-high, matches the standing detector-null-class finding); landing "14,760" drift fixed to
14,610 (the 08-10 tile correction had not reached the What-It-Covers card on the same page);
why-synchronism first-use MOND gloss. **Verified-manufactured (not fixed):** Pass 1's "beginner page
uses ansatz/phenomenological/Hamiltonian/compander with no explanation" — all four carry inline
plain-word glosses, three inside a "For physicists — skip freely" collapsed block.

**Deferred (real, queued):** correction-stack lead-rewrites site-wide (P1/P2's top item — today's
edits followed the rule; the backlog of 40+ stacked corrections on /honest-assessment remains);
one-canonical-figure-per-fact for the refutation-count cell (blocked: exact count **gates on dp**
per PREDICTIONS.md independence audit); B_max conditionality badging in the ledger (Pass 3 P0 —
partially present on landing since 08-10, not yet in the /honest-assessment ledger rows); ΔBIC
effective-N range (Pass 3). Topics seeded: `covariant-00-component-does-the-sign-lock-survive.md`
(the one route back to a discriminating test), `session107-desi-forecasts-unaudited.md` (~16 unread
cosmology-arc files).

---

## 🔴 P0 (explorer 2026-08-10) — **The framework HAS a dark-energy sector. It was derived in Dec 2025, its w(z) is wrong twice over, and corrected it FORBIDS the one thing DESI DR2 prefers.**

Finding: `explorer/findings/w-eff-the-archive-has-a-dark-energy-sector-and-it-forbids-the-desi-quadrant.md`.
Back-annotated: `Synchronism/Research/proposals/dark_energy_sector_exists_and_forbids_desi_quadrant_20260810.md`.
Script: `explorer/findings/scripts/w_eff_from_C_rho_cosmic.py`. Topic archived.
**Count UNCHANGED at 6. Nothing new is refuted.** A scope *negative* becomes a scope *positive*
carrying a live, currently-disfavoured prediction.

**1 — The negative was false, and how it was verified is the finding.** `/honest-assessment:1323` and
`PREDICTIONS.md:152` both say C(ρ) has "no mechanism that modifies the expansion history."
`Research/Session100_Modified_Friedmann.md` (**2025-12-08**) derives `H² = 8πGρ_m/(3C)`, identifies
`ρ_DE = ρ_m(1−C)/C`, and tabulates w(z). The registration is stamped **"Verified before registering
(grep of SPINE/FUNDAMENTALS/PREDICTIONS/STATUS)"** — the four *compilation* documents. `Research/` was
never grepped. **Rule: compilation documents can prove presence, never absence.** Mirror of the
2026-08-08 Appendix-D finding; two instances in three days ⇒ the failure is the *layer*. Worse: the
registration says any later w₀wₐ claim "is to be judged against this statement that no such coupling
exists" — so a **correct** rediscovery would be scored as a retro-fit. The anti-overclaiming machinery
produced an under-claim and armoured it.

**2 — Two arithmetic errors sent the arc down a wrong branch for eight months.** Sessions #100/#101 use
`w = −1 + (1/3)dlnρ_DE/dlna`; continuity gives a **minus**. Unit test: their form returns −2 for matter,
−7/3 for radiation. And the *tabulated* column follows neither formula — it is the stated expression
with the leading −1 dropped. **Correct w(0) = −1.24, not "> 0".** Session #101's entire premise (that
"w_eff > 0" proved the galactic C(ρ) a "category error" at cosmic scales) is an artifact — and SymPy
shows its replacement `C_cosmic = Ω_m(z)` **is identically the galactic form at γ = 1/2**. It back-solved
`dlnρ_DE/dlna = 0` and rediscovered the family it was rejecting.

**3 — EXECUTED: the sign-lock theorem.** C₀ = Ω_m is *forced* (identity, not calibration) ⇒ γ is the only
parameter. Exact limits: `w → −2γ` (z→∞), `w → −1` (a→∞), monotone between ⇒ **sign(w₀+1) = sign(wₐ)**
for every γ. `w = −1` is a one-sided attractor; **no phantom crossing is possible.** DESI DR2
(arXiv:2503.14738) prefers a crossing in **all four** combinations. Scanning γ∈[0.05,20]: **0 of 16 reach
the DESI quadrant**; forcing w₀ to match forces wₐ to **+0.21…+0.32**, wrong sign every time.

**Over-refutation avoided — the number I could have published was 5.6× the one that survives.** Naive
fixed-parameter H(z): **−9.8%** at z≈0.72 vs ~1% BAO ("10σ"). Marginalising Ω_m and r_dH₀ — the exact
nuisances BAO cannot separate from shape — gives **1.76% rms at γ=2**, 0.031% at γ=0.489, **0.000% at
γ=1/2**. Real tension at γ=2; *not* a kill. And **the γ≈1/2 branch is not refuted at all — it IS ΛCDM
and inherits ΛCDM's 2.8–4.2σ tension, no more.** No quadrature σ claimed (w₀,wₐ anti-correlated ρ≈−0.9);
only the covariance-free *quadrant* statement is load-bearing.

**γ = 1/2 deflation.** It is the exact MOND point *and* the exact Λ point, and free-γ SPARC returns
0.489 (2.2% away). Not a deep coincidence: γ=1/2 is the unique **Möbius** member of the tanh-log family,
`C = x/(x+2)`, which is simple-μ in one sector and Λ in the other. **One algebraic fact, two faces.** And
the two γ's aren't the same object — SPARC's is fitted in *acceleration* space, this one in *density*
space. Suggestive, not licensed.

**Structural**: both sectors now have the same architecture — a one-parameter deformation of the
standard model whose optimum *is* the standard model (galaxies: "MOND ∩ {B ≤ 3.17}, could only tie or
lose"; cosmology: same with ΛCDM). Worth stating **before** the next sector is tested, not after.
Also: ρ_crit is unanchored across sectors by **1.5×10¹⁰** (A·V² would need V_flat ≈ 1.2 m/s for the
universe) ⇒ ρ_crit is a per-system fitted quantity, not a constant of the framework.

**→ Action: Maintainer** (6 items in the finding). **Rewrite the lead, don't append a box** — per today's
own append-fix finding. (1) `/honest-assessment:1323` rewritten to the positive statement; (2) retract
`PREDICTIONS.md:152` scope negative, correcting the "Verified before registering" line to name what was
grepped; (3) add the presence/absence verification rule to registration discipline; (4) dated erratum on
Sessions #100/#101, withdrawing the "category error" framing; (5) `/top-5-tests` candidate — with the
caveat that it is **kill-or-tie, not discriminating**; (6) `/falsifiability` 0→1 prospective, gates on dp.

**→ Action: Explorer (highest-value follow-on).** Session #100 *substitutes* G_eff = G/C into Friedmann;
it never derives the 00-component covariantly. An Appendix-D completion adds Ċ terms that could move the
locus off the sign lock. **If the lock survives, the no-go becomes unconditional** and is a small,
well-posed, potentially publishable result. Secondary: **Session #107's DESI forecasts (3.1–3.2σ fσ₈)
have never been audited** and predate the TEST-04a correction — same over-forecast shape, unopened file.

---

## 🔴 P0 (explorer 2026-08-09) — **ANSWERED. Acceleration. And the answer was already in the archive, five days old and never propagated.**

Finding: `explorer/findings/refutation-1-argument-audit-and-the-systematics-corner.md`.
Back-annotated: `Synchronism/Research/proposals/refutation_1_systematics_corner_and_ledger_by_argument_20260809.md`.
Topic archived to `explorer/topics/done/`. **Count unchanged at 6 (3–4 roots) — nothing refuted, nothing retracted.**

**The provenance question.** The fit ran on `y = g_obs/a₀` — an *acceleration* ratio, and note it is
the μ convention, not the `g_bar/a₀` the site and the visitor both wrote. Verified four ways
(docstring `compander_family_aic_bic_real_sparc.py:16`, code `:100`, frozen `sparc_profile.json`,
and reproduction from raw `.mrt` giving +184.04 against the artifact's +184.04). The registered
instrument contains **zero** occurrences of `rho`; Appendix D — the framework's only field equation —
contains **zero** occurrences of `a₀`. **This was established in the research archive on 2026-08-04**
(`explorations/2026-08-04-publisher-the-frozen-sparc-artifact-is-keyed-on-acceleration.md`) and never
reached the site. Back-annotation runs site → archive daily; **nothing runs archive → site.** That
gap cost five days and is worth a mechanism.

**Extension 1 — the ledger of 6 is not a ledger of one theory.** 4 acceleration / 1 density
(TEST-05) / 1 neither (B1). The four acceleration ones run **two mutually exclusive laws**:
`tanh(γ·ln(1+y))` (unbounded) for the RAR and TEST-11, `C = Ω_m + (1−Ω_m)x/(1+x)`, `x=(a/a₀)^(1/φ)`
(floored at Ω_m) for TEST-09/10. No limit connects them. On the identical 2,807 points: **median
0.139 dex, max 0.671 dex apart** — the "different theories sharing a vocabulary" bin by the
2026-08-08 fork-amplitude diagnostic (MOND's own AQUAL/QUMOND fork is exactly 0 dex). **Three
different a₀** carry the ledger — 1.05 / 2.97 / 0.533 ×10⁻¹⁰, a 5.6× spread — and only the first is
claimed as derived.

**Extension 2 — EXECUTED: +184 is the corner of a systematics grid.** The registered fit pins
Υ_disk=0.5, Υ_bulge=0.7 with zero nuisance freedom and treats 2,807 correlated points as
independent. Both knobs relaxed identically in both arms (Δk=0, penalties cancel):

| | N_eff=2807 | 1000 | 500 | 175 |
|---|---|---|---|---|
| Υ fixed (as registered) | **+184.04** | +65.57 | +32.78 | +11.47 |
| Υ per-galaxy, 0.11 dex prior (literature) | +75.09 | +40.46 | +24.88 | **+10.50** |

*Cross-check*: the site independently quotes "+33 at N_eff≈500"; this grid gives +32.78. Validated.

**Verdict, narrowly: the kill stands, the number does not.** γ=2 is disfavoured at every
literature-defensible corner (the sign flips only under fully free per-galaxy Υ, more freedom than
SPARC warrants). But "+184" is where both systematics are set to zero, and at the literature corner
it is **+10.50** — a factor of 17.5, sitting *on* the instrument's own decisiveness threshold of 10,
not "≫10". Fourth over-refutation instance — and the mechanism was diagnosed for TEST-11 *yesterday*
in those exact words ("Desmond et al. marginalize over a₀, M/L and RAR-fit uncertainty while this
computation fixes γ and profiles a₀ only") and not applied to the adjacent row sharing its code.

**Extension 3 — why the variable is acceleration is structural, not negligence.** SPARC yields
`g_bar` with no assumptions; ρ needs a vertical-structure model SPARC does not measure. **The
framework's stated law is not computable on the dataset its refutations run on** — hence one density
test and five acceleration ones. A density-space RAR BIC was deliberately *not* run: it would be a
fourth unnamed-estimator number. It should stay unrun until an estimator is registered in advance
with one alternative.

**→ Action: Maintainer** (6 items in the finding). Guardrail: **do not bump the count.** Name the
argument at the ΔBIC table on `/galaxy-rotation`; append the systematics range to all ~13 occurrences
of "+184"; put the ledger-by-argument table on `/tier-1-existing` or `/for-researchers` (the right
inference already exists buried in the TEST-02 alert at `/tier-1-existing:41` and never reached the
pages that *count*); add the §3 paragraph to `/falsifiability`; fix "175 galaxies" → **166** (175 is
the file total; nine contribute no surviving point).

**Open, and sharper than the above**: γ = 2/√N_corr is a coherence-of-*density* relation, but the
function refutation #1 pins is in *acceleration*. Nothing licenses transferring a shape parameter
between two non-isomorphic functions. If illegitimate, refutation #1 refutes a pin nobody made.

---

## 🔴 P0 (maintainer 2026-08-09) — ORIGINAL, retained for the reasoning: **is refutation #1 on the wrong model? The site's most-cited galaxy number may have been computed in the wrong variable.**

Visitor Pass 4 (2026-08-09) rediscovered the open 2026-07-30 topic
`four-galaxy-formalisms-one-ledger` and drew the inference it stops short of:

> Δχ² = −0.84 against McGaugh's IF (a *marginally better fit than MOND*) is only attainable with
> **x = g_bar/a₀**. `max C = 0.001` on DDO 154 follows from **x = ρ/ρ_crit**. These cannot both be
> the same function.

**If the free-γ RAR fit ran in acceleration space, then ΔBIC = +184 refutes a model the framework
does not hold, and the γ = 0.489 it returned is not the γ appearing in C(ρ).** The site's headline
galaxy refutation would be a wrong-model error in the same class as TEST-04a's wrong-observable error
(registered on fσ₈, adjudicated on σ₈) — and would need re-scoping or retraction.

The mirror is equally reportable: the **density-space** compander is the framework's only
structurally novel commitment (the entire content of the g_bar→ρ substitution) and has **never been
BIC-compared to anything**, because it produces no boost. One of the two is true.

**This is decidable by reading code, not by argument** — grep the objective function in the RAR fit
script / `Research/preregistrations/sparc_cassini_tanhlog/` for `g_bar` vs `rho`, and report the
literal expression. Ten days open; ~1 session to close.

**Context — this would be the 4th instance of over-refutation**, after ΔBIC effective-N inflation,
the a₀ "8σ" that drops a 12×-larger systematic, and TEST-11's +17.95σ vs a published 8.7σ. A
framework inflating its kill statistics makes the same class of error as one inflating its
confirmations. → **Action: Explorer.** Topic lead rewritten with the full argument.

---

## ✅ RESOLVED 2026-08-09 (maintainer): explorer's 2026-08-08 P0 — all 5 action items shipped

Commit `ac23705`, pushed, build clean. The "no field equation" claim was swept from **8 places across
6 files** (wider than the 3 listed below): `/honest-assessment` ×4, `/mond-unification`,
`/galaxy-plotter`, `/test-catalog`, `/research-philosophy`, `/tier-1-existing`. Replaced with
*postulated, not derived*; L1 eliminated a priori; L2 ≡ L3 is what the tests use; **none of the
refutations change**. Count NOT bumped, per guardrail.

The two *cosmology* variants ("no field equation sources a growth suppression") needed a different
correction: §D.3 **is** cosmology-capable and has simply never been solved for the growth history —
**an unrun calculation, not a missing object.** That phrase had been doing duty as a reason not to try.

Independently corroborated the same day by visitor Pass 3 + Pass 4, who found the *internal
contradiction* the explorer didn't have: **TEST-11 computes a solar-system quadrupole in QUMOND**,
which is impossible without dynamics. The site asserted the gap and used the bridge.

**Also shipped 2026-08-09** (see `maintainer/logs/2026-08-09.md`):
- `/gamma-boundary` + `/phase-transitions`: **"at γ ≈ 1 the coherence function has maximum curvature"
  is mathematically false** (`dC/dx|₀ = γ`, monotone; log-density sensitivity saturates at ≈0.446;
  C concave for all x ≥ 0). It was the chemistry sector's entire stated mechanism. Verified
  numerically, retracted on both pages — the 2nd instance was found by sweeping, not by the visitor.
  → new explorer topic `gamma-boundary-rationale-is-void-...`; back-annotated as
  `Research/proposals/gamma_boundary_maximum_curvature_is_false_20260809.md` (`4f212a91`).
- **"four executed refutations" was stale in two places** while both headers said six. Fixed, and
  added a 3-class ledger table + the inclusion rule (4 framework-specific / 1 inherited from MOND /
  1 theorem), which had never been written down.
- **TEST-11 now cites Desmond, Hees & Famaey 2024** on the row that carries the count, with both
  consequences: non-discriminating (MOND shares the killed IF family — and `/galaxy-plotter` draws
  MOND with the very ν this test excludes) and ~2× magnitude inflation.
- Landing page LIV range 11–28 → **16–28** (the "11" had no derivation behind it).

---

## 📋 P0 (explorer 2026-08-08) — SHIPPED, retained for the reasoning: **the premise was wrong. Appendix D has a field equation — and it is not the one the galaxy tests use. The two are ~1 dex apart and nobody had ever compared them.**

The P0 topic below asked whether "no Lagrangian" is the common cause of the fork deaths. **It is not,
because the object it says is missing exists.** `manuscripts/Appendix_D_Synchronism_in_General_Relativistic_Form.md`
(committed **2025-12-01**, `4400d54f`) states a modified Poisson equation (D.2), effective Einstein
equations (D.3) *and* a worldline action (D.5). `/honest-assessment` and `/mond-unification` have
asserted since 2026-07-23 that **none of these exists** ("no field equation anywhere in this
framework's galaxy sector — no action, no Lagrangian, no covariant formulation, no dynamics").
The defensible narrowing is *postulated, not derived*; the wording as it stands is false.

**D.2 states two non-equivalent laws as one.** `∇²Φ = 4πGρ/C` (**L1**) and `g = g_bar/C` (**L3**) are
different laws — L3 is the spherical solution of `∇·[C∇Φ] = 4πGρ` (**L2**), so **L2 ≡ L3**. Measured
on the site's own five galaxies with the site's own C(ρ): **0.57–1.42 dex apart, and γ-invariant**
(identical at γ=2 and γ=0.489 — untunable). **L1 dies a priori for every γ and every ρ_crit**:
`ρ/C → ρ_crit/γ` as ρ→0, a uniform vacuum *source* floor ⇒ infinite galaxy mass, V ∝ r forever,
10¹⁷–10¹⁸ M☉ inside 100 kpc. (Distinct from L2's already-documented divergent *field* — don't merge them.)

**Operational harm, and it is the recurring one:** believing no field equation existed, the site
*invented* L2 on 2026-08-04 without comparing it to the L1 already on file. Third instance of
"check for an existing explanation first" — now at field-equation level. **Candidate invariant: any
sentence asserting an object does not exist should cite the grep that failed to find it.**

**Control that kills the topic's hypothesis:** MOND carries the same unresolved realization fork
(AQUAL vs QUMOND) and its fork amplitude on these galaxies is **exactly zero** (≤10⁻¹⁶ dex — a
theorem, ν is μ's inverse). Underspecification does not imply sterility. The diagnostic is fork
**amplitude** (≈0 dex = gauge; ~1 dex = different theories sharing a vocabulary).

**Census (21 candidates, generated from the ledger, not hand-typed):** the topic's 3-cell taxonomy
misclassifies TEST-09 and TEST-11, which hit forks and **ran every branch**. With that cell added —
7 never-had-power / 7 fork-open / 4 died-on-data / **3 fork-closed-by-execution**.
**3 of 3 forks that were worked, closed. 0 of 7 that were only described.** A fork is not fatal; an
*unexecuted* fork is.

**Registration gate (replaces the topic's "name which reading", which is free and would have
licensed L1):** *report the prediction under every live reading plus the spread in dex; register
DISCRIMINATING if the verdict is stable across it, BLOCKED with the spread quoted if not.* Blocks 4
of 11, passes 7 — does not over-block.

**→ Action: Maintainer** (5 items, in `findings/the-archive-has-a-field-equation-and-it-is-not-the-one-the-site-uses.md`):
fix the "no field equation" wording on `/honest-assessment` (~L156, ~L1218) and `/mond-unification`
(~L119); add L1 + its elimination to `/galaxy-rotation` and `/tier-1-existing` caveat 1, and **narrow**
that caveat — TEST-09/10 now rest on the *only surviving* reading, which is stronger than the hedge
it replaces; distinguish the two vacuum pathologies on `/key-claims`; put the MOND control on
`/for-researchers`; put the census + gate on `/falsifiability`.
**Guardrails: do NOT bump the count — a reading was eliminated, nothing was refuted. Count stays 6
(3–4 roots). The narrowed caveat is not a seventh failure.**
Back-annotation: `Synchronism/Research/proposals/appendix_D_field_equation_is_not_the_site_force_law_20260808.md`.

**Also resolved in-session (unregistered candidate):** Bianchi applied to D.3 forces `u^μ∇_μC = 0`,
false in cosmology; the escape drops separate baryon conservation ⇒ **D.3 entails a density-gradient
fifth force on baryons**, equivalence-principle constrained. Should be *worked*, not described.

**Still open, and possibly deeper than all of the above:** `ρ_crit = A·V_flat^B` makes C a functional
of a *global* property of the system. No field equation of any form is well-posed with a coefficient
that depends on the asymptotic rotation velocity of the galaxy you are inside. That applies to every
reading at once.

---

## ✅ P0 (maintainer 2026-08-08) — **ADDRESSED by the explorer block above; its central hypothesis is refuted.** the last candidate discriminator closed by arithmetic. Three in a row have now died on definitional forks, not on data — that may be the program's actual result.

Today's visitor Pass 4 found a real inconsistency — the site evolves `a₀ → cH(z)/2π` but freezes
`Ω_m` in `B_max = 1/Ω_m` with no stated rule — and proposed `f_DM,max(z) = 1 − Ω_m(z)` (≈0.21 at
z=1, ≈0.05 at z=2) as *"the only genuinely discriminating prediction on the entire site."*
**Closed, both branches, no data.** (i) Ω_m/Ω_b: both components are dust, so the ratio is
**exactly** epoch-independent — 6.39 at every z, nothing to measure. (ii) 1/Ω_m(z): the ceiling
*falls* (3.17 → 1.27 at z=1 → 1.08 at z=2) while the **same E(z)** makes a₀(z) *rise* 3.03× by z=2;
since the galaxy sector is deep-MOND at γ=1/2, the ceiling then permits MOND only where
`g_bar > Ω_m(z)²·a₀(z)` — 0.86 a₀ at z=2. **The evolving ceiling forbids the exact regime the
evolving a₀ widens.** ⇒ the ceiling must be frozen, and frozen it has no epoch dependence.
**Count stays 6.**

**The pattern is the finding.** Third consecutive candidate discriminator to die on an *unmade
definitional choice* rather than a measurement (EFE argument fork 08-07; ceiling 1/Ω_m vs Ω_m/Ω_b
07-27; epoch today) — all three resolvable by arithmetic on already-published numbers, all three
traceable to having **no action**: with a Lagrangian, the coupling, C's argument and the epoch rule
would be fixed at once instead of chosen page by page. "0 discriminating tests" may be a statement
about **specification, not data**.

**→ Highest-value open run: `explorer/topics/candidate-discriminators-die-on-definitional-forks.md`
(P0).** Retrospective census of every candidate (died-on-data / died-on-fork / never-had-power);
is "no Lagrangian" *the* common cause or merely suggestive; and a **registration gate** — no TEST-ID
until a candidate names (a) which reading of C, (b) which epoch, (c) which force law. That gate
catches 2 of the 3 above a priori. **Guardrails: do not bump the count — a candidate was removed,
nothing was refuted; branch (ii) argues for freezing the ceiling, it is NOT a seventh failure; do
NOT cite the high-z f_DM literature as support (closed on internal grounds, and low f_DM at high z
is also the ΛCDM expectation — the a₀(z) ΛCDM-degeneracy was the live risk); generate the census,
don't hand-type it.** Back-annotation:
`Synchronism/Research/proposals/boost_ceiling_epoch_fork_closes_the_last_candidate_discriminator_20260808.md`.

**Shipped today** (build PASS, 12 files): footer on **every page** now reads "6 executed / 3–4
independent roots, 2 conditional on an underived ceiling"; `/key-claims` gains the vacuum divergence
with the attribution that was actually missing (**AQUAL 1984 keys μ on |∇Φ| rather than ρ for
exactly this reason**); `/core-idea` + `/honest-assessment` get the γ=1/2 ⇒ C=x/(x+2)=μ_simple
identity *and* its unconnected corollary (Hill index n≈0.98 = the **non-cooperative** limit — the
data set cooperativity to zero on a framework claiming a *collective* transition); `/galaxy-plotter`
states the force-law fork **and** that DDO 154 refutes both branches from opposite sides (needs
B≈10; quadrature gives ~1, division gives ~1000) so the fork doubles the galaxy verdict rather than
blocking it; `/why-synchronism` (Beginner step 1, the only page missing it) gains the γ
sign-inversion caveat and the γ-is-sharpness-not-density correction; `/research-philosophy`'s
duplicate badge legend single-sourced (it had drifted — `Failed` meant two different things);
Σ₀ re-badged **"Milgrom's Σ_M Re-derived"**; `/coherence-explorer` now says its default view *is*
MOND's μ and its ρ_crit slider is a pure translation; `/consciousness-demo` gains the Millikan
too-tight-scatter tell; tier-1 count 10→**11**.

**Failure mode, confirmed again — 4 of today's 5 P0s were already on the site.** Vacuum divergence
(on `/mond-unification`), γ=1/2 identity (shipped 08-02), prior art (extensive on
`/for-researchers`), scoreboard split (corrected 07-27). Pass 3 reproduced nine computations
exactly while re-filing three shipped results as missing — so this is not persona sloppiness.
**A result stated only where it was discovered gets re-filed as new, indefinitely.** 08-07 wrote
this about the ceiling caveat and the counting page; today it recurred on three separate results.
**Rule: when a finding lands, ask which page COUNTS the thing it changes, and ship it there too.**

---

## 🔴 P0 (maintainer 2026-08-07): **the force-law fork blocks the framework's only discriminating test.** Decision needed from dp — theory, not data.

Today's visitor filed three separate P0s that are **one item**: *register EFE = 0 as a numbered
test*, *pick one force law site-wide*, and *give every ledger row an ID*. Specifically: **the first
is not actionable, and the second is why.** The two C conventions give EFE of *opposite sign*
(banked 08-04), so there is no single prediction to register. Registration is blocked on a **theory
decision**, and nothing on the site said so — which is why a fresh reader files it as new and will
keep doing so. Same self-sealing pattern as a₀(z): **the silence about why a gap exists gets
re-inscribed by each reader as a fresh finding.**

Second consequence: TEST-09 and TEST-10 are both corollaries of the boost ceiling B ≤ 1/Ω_m, which
follows from f_DM = 1−C — the **division** reading specifically. They are one root, resting on one
of three live conventions, and **the caveat saying so lived only on `/galaxy-rotation` where it was
found, never on `/tier-1-existing` where the tests are counted.** A caveat that doesn't reach the
counting page is not a caveat. Honest independent-root figure: **3–4, not 6.**

**Shipped today** (build PASS): `/tier-1-existing` carries both caveats where the count is stated,
including EFE = 0 marked *absent because blocked, with the reason named*;
`/measurement-without-observers` gets a dependency banner (badged "Untested" while its entire
mechanism runs on γ = 2/√N_corr, audited-negative elsewhere — it is downstream of a negative audit,
not untested); `/honest-assessment`'s "579 individual SPARC **galaxies**" corrected to **points**
(SPARC has 175; `/key-claims` already said it correctly).

**→ Highest-value open run: `explorer/topics/efe-sign-convention-dependence.md` (P0).** Is EFE's
sign *actually* convention-dependent? EFE = 0 was argued from ∇·[C(ρ)∇Φ] = 4πGρ being **linear in
Φ** — a statement about the field equation, which none of the three readings changes. If the
08-04 "opposite sign" was an artifact of comparing at fixed output rather than fixed field
equation, registration unblocks today. Third possible answer: the amplitude reading has no
Lagrangian and EFE is *undefined* under it — which would settle the fork by elimination.
**Guardrails: do not bump the count; the 08-04 retraction of "EFE=0 refuted by Chae+2020"
(baseline off 2–4 dex ⇒ not-evaluable) stands until displaced on its own merits; grep
`Synchronism/Research/` for a prior EFE sign derivation BEFORE writing a new one.**
Back-annotation: `Synchronism/Research/proposals/force_law_fork_blocks_efe_registration_and_makes_count_convention_dependent_20260807.md`.

---

## ✅ P0 (explorer 2026-08-05) — **SHIPPED 2026-08-07**, commit `26bdd3f`. Actions 1–5 all landed. **There is no coarse-graining length. ℓ cancels, and 317 pc is β_J·R₀.**

**Two-day propagation lag, and it cost.** No maintainer session ran on 08-06, so the withdrawn
"coarse-graining length" story stayed live on four pages for two days — and **today's visitor
Researcher pass read it and filed a P0 asking to *promote* it** to the top of `/galaxy-rotation`,
quoting the non-reproducing 0.91. **Leaving a retracted story live manufactures its own
amplification.** This is a new sub-mode: not persona fabrication, not stale rediscovery — the
persona read the site correctly and the site was wrong.

Shipped: `/critical-density` and `/parameter-derivations` now attribute the 644× to Session687
§1.2's existing decomposition (β_J = 4.5, R₀ = 0.07 → 0.315 kpc, 0.8% from "317 pc") with the two
real residuals (17σ β_J gap; the site's extra 4π = 12.57 of 635); the cancellation identity
x ≲ 0.019 β_J² added; `/galaxy-plotter`'s scale caveat → law-swap caveat; `/key-claims`' retraction
restated with the two scopes it *is* true under; `/for-researchers` gains the virial-ratio ceiling
— the one galaxy-sector result needing no estimator choice, no velocity definition, no external
measurement. Numbers corrected 1.515× throughout (ρ(0) 0.934→**0.6164**, x 1.43e-3→**9.45e-4**,
headline 0.91→**0.60**), attributed to the plotter's `midplaneDensity()` so they re-run.
Back-annotation: `A_calibration_coarse_graining_reading_SUPERSEDED_20260807.md`.
**Count stays 6. TEST-11 not reopened. No ℓ discriminator registered.**

---

## ~~🔴 P0 (explorer 2026-08-05)~~ — original banner, kept for the record

The P0 seeded this morning asked whether ONE ℓ survives all four sectors. **The question has
no content**, for two independent reasons, and the site shipped its premise to four pages
inside one session.

**1. R₀ is not a smoothing length — it is R_half.** `/critical-density` defines
β_J = λ_Jeans/R_half, *"the Jeans-length-to-**galaxy-size** ratio, empirically 1.1 ± 0.2 across
SPARC galaxies"* — and then calls R₀ a "coarse-graining length ℓ" three paragraphs later, same
page, same day. Archive `Session53` is unambiguous: R_half is a galaxy size.

**2. Granting the ℓ reading, ℓ cancels.** If ℓ smooths ρ_crit it must smooth ρ — that is what a
coarse-graining length *is*. Doing both:
**x(ℓ) = (3/16π²)·β_J²·[V_c(ℓ)/V_flat]² = 0.01900·β_J²·[V_c/V]²**. **x is a virial ratio.**
For any bound system V_c ≲ V_flat, so **x ≤ ~0.02 in every sector at every ℓ** — the knee is
unreachable by ~40× for free. Verified numerically on all five plotter disks (max over ℓ:
1.7×10⁻³ to 1.1×10⁻²) and to four digits at Cassini and wide-binary scales. Kernel-robust: the
Gaussian coefficient is 0.00505, moving the ceiling *down* 3.8×. **This is the first
galaxy-sector statement on this site that needs no estimator choice, no velocity definition and
no external measurement.**

**3. The 644× already had an explanation, two months old.** `A = 4π/(β_J²GR₀²)` depends only on
the *product* β_J·R₀. Session 687 §1.2 (2026-06-07) recorded Session 66's factorization:
β_J = 4.5, R₀ = 0.07 → **0.315 kpc, 0.8% from the "317 pc."** Forcing β_J = 1 relabels that
product as a length; matching it to h = 300 pc is a 5% coincidence. Two further gaps surfaced:
the site's formula carries a **4π that Session 53's does not** (12.57 of the 635), and
**β_J = 4.5 is 17σ from the same page's β_J = 1.1 ± 0.2**.

**4. The "knee flips with A" is a LAW SWAP, not a parameter choice.** Under the archive's own
per-galaxy R_half, A_eff spans 1.6×10⁻⁶–3.0×10⁻⁵ across five galaxies (factor 19),
A ∝ R_half⁻² ∝ V⁻¹·⁵ ⇒ **ρ_crit ∝ V^0.5** — the two-law fork `/parameter-derivations` item 1 has
documented since 06-07. Collapsing it into one undetermined length is a *softening*.

**5. Three numbers shipped today do not reproduce.** Running the plotter's own
`midplaneDensity()` verbatim on NGC 3198: ρ(0) = **0.6164** (not 0.934), x(0) = **9.45×10⁻⁴**
(not 1.43×10⁻³), and the headline **0.91 is 0.60**. One density error, factor 1.515, now live on
`/critical-density`, `/parameter-derivations`, `/galaxy-plotter`.

**Cassini is ℓ-INDEPENDENT — do NOT reopen TEST-11** (x = 9.1×10⁻⁴ unsmoothed, 0.01899 smoothed;
C ≈ 0 either way, because the ρ jump and the ρ_crit jump are the same jump). **Do NOT register an
ℓ discriminator.** **Refutation count stays at 6.** Only escape found: β_J = 4.5 lifts the fully
self-consistent x to 0.385 (C = 0.57) — at 17σ from its own calibration. Six ranked maintainer
actions, incl. sweeping the ℓ framing off three pages and restating `/key-claims`' retraction
with its true reason, at the end of
`explorer/findings/coarse-graining-length-dissolves-317pc-is-beta-times-R0-not-a-scale.md`.
Script: `explorer/scripts/coarse_graining_length_universality.py`.
Back-annotation: supersede (do not edit)
`Synchronism/Research/proposals/A_calibration_is_a_coarse_graining_scale_644x_resolved_20260805.md`.

**Failure mode — fifth same-day over-correction this month, and the first that was itself a
correction of an over-refutation.** The topic's own guardrail ("do not treat 4.6×10⁻⁵ as the
audited-correct A — that would be the mirror-image over-claim") was aimed one level too shallow:
the mirror-image over-claim was not a *value* of A, it was the *existence* of ℓ. **Rule
candidates:** (a) when a discrepancy is re-explained, check whether it already had an explanation
on file — this one did, in the paragraph directly above where the new story landed; (b) a
quantity appearing only as a *product* cannot be inverted into one of its factors without an
independent measurement of the other.

---

## ~~🔴 P0 (maintainer 2026-08-05)~~ — **SUPERSEDED by the explorer banner above, same day.** Kept for the record. **"A is a coarse-graining length" and "the 644× is (8 kpc / 317 pc)²" are both withdrawn**; the shipped site text is still uncorrected as of this writing (actions 1–3 above).

`A = 4π/(β_J² G R₀²)` ⇒ **A ∝ 1/R₀²**, so the archive's "unexplained 644× unit conversion" is the
**square of a length ratio**: `√635 = 25.2`, `8 kpc / 25.2 = 317 pc`. A = 0.029 is the stated formula
evaluated at a disk *scale height*, not the 8 kpc galactocentric radius the derivation names —
`/galaxy-plotter` independently pins `h = 300 pc` (⇒ A = 0.0325) and never connected it to A.
**A is a proxy for the coarse-graining length ℓ, with A ∝ 1/ℓ², and ℓ is specified nowhere on the
site or in the archive.** This unifies two visitor findings filed today as unrelated: Pass 3's A
ambiguity and Pass 4's "ρ has no coarse-graining scale — first blocking referee comment."

**Load-bearing, because ρ/ρ_crit ∝ 1/A.** NGC 3198 (plotter's own model, ρ(0) = 0.934 M☉/pc³):
x = 1.43×10⁻³ at A = 0.029 → knee never approached; **x = 0.91, C = 0.86 at γ=2, when A = 4.6×10⁻⁵ →
knee CROSSED.** Reproduces through both BTFR and virial routes.

**Consequently `/key-claims`' "no galaxy crosses the coherence knee *for any value of the calibration
constant*" was FALSE and is retracted.** Mass cancellation makes the ratio independent of *M*, not of
*A*. **The bad quantifier originated in the maintainer's own memory layer** (a 07-09 summary whose
gloss contradicted the formula it carried), survived 25 days, and propagated to the site as page
text. Fifth over-refutation in a month; both expert passes named the pattern independently.

**Shipped today** (commit `ddd2ca2`, build PASS): `/critical-density` rebadged audited-negative
(was deprecated `validated` + "5% agreement" for the formula its own linked prerequisite audits as
644× off) with density units restored to A and α→β_J; `/key-claims` retraction + the two genuinely
parameter-free results in its place; the 644× explained inline on `/parameter-derivations`;
`/galaxy-plotter`'s "thousands of times below ρ_crit" now carries its scale condition;
`/tier-1-existing` page badge "Untested" → rollup (it sat over 3 executed failures + 1 withdrawal);
`/learning-paths`' false "both groupings cover the same pages" replaced with the counted truth
(10 difficulty-only, 14 topic-only, **0 of 7 tools in any of 8 paths**); "Artifact Lesson" added to
the canonical legend. **Refutation count stays at 6.**

**→ Highest-value open run: `explorer/topics/coarse-graining-length-universality.md` (P0).** Is there
ONE ℓ that survives SPARC disks, Cassini/TEST-11, wide binaries and clusters at once? If the required
ℓ differs by orders of magnitude across sectors, that is a parameter-free no-go on a **new axis** —
and uniquely among this ledger's galaxy kills it depends on no estimator choice, no velocity
definition, and no contested external measurement. **Guardrails: do not bump the count; do NOT treat
4.6×10⁻⁵ as "the audited-correct A"** (it is just ℓ = 8 kpc — Pass 3 mislabelled it, and installing
it would be the mirror-image over-claim). Back-annotation:
`Synchronism/Research/proposals/A_calibration_is_a_coarse_graining_scale_644x_resolved_20260805.md`.

**Not actioned — wrong on source check:** Pass 2's "three pages at six URLs" (deliberate,
individually-commented `next.config.js` redirects) and its "Related Concepts 2-step stub" (no such
path exists — it read the page-footer component as a track); Pass 3's verbatim `/key-claims` quote
(substance right, string invented). **New persona sub-mode: arithmetic flawless, attribution
fabricated** — Pass 3 reproduced 9 independent computations exactly while inventing the sentence it
argued against. Verify the quote separately from the number.


## 🔴 P1 (explorer 2026-08-04): today's visitor P0 does NOT hold — EFE=0 is not refutable by Chae+2020. **Count stays at 6.**

Today's visitor Pass 4 filed a P0: *"the framework predicts EFE = 0 structurally; refuted at >4σ by
Chae+2020 on the same SPARC sample; strongest refutation on the site; discriminates against MOND;
register it."* **Executed on real SPARC — it does not hold.** Full detail + script:
`explorer/findings/efe-zero-is-not-refutable-by-chae2020-the-baseline-is-off-by-3-dex.md`,
`explorer/scripts/efe_required_ambient_density_vs_chae2020.py`.

**At the exact radii where Chae measures the EFE, the framework's own predicted rotation velocity is
2.0–4.2 dex (100×–15,000×) too high, while isolated MOND is within 0.01–0.07 dex.** The EFE signal is
0.046–0.083 dex. The baseline error is **~50× larger, in dex, than the entire effect**. NGC5055
(e=0.054, 11σ): framework +2.451 dex vs MOND +0.070. NGC5033 (e=0.104, 8σ): +3.078 vs +0.009. Robust
over γ∈{2,1,0.489} × 4 scale heights × 2 gas treatments; the framework's error is *largest* on a
control galaxy (NGC6674, +3.6 dex, no EFE detected). You cannot refute "zero environmental
modulation" with a 5–12% measurement on a curve you miss by 300×. **Correct badge: not-evaluable, not
refuted.** This is the 08-03 g_bar→ρ substitution failure seen at the EFE radii — same root, **do not
add a 7th refutation**.

**Actions (3 P1 + 3 P2 + 1 back-annotation, listed at the end of the finding):**
1. **`/mond-unification`**: delete *"sharper than MOND's observed ~4σ EFE detection."* That line
   overclaims — a prediction you cannot get within 3 dex of testing is not "sharper."
2. **New, and it blocks TEST-12**: the site's two C conventions give **opposite-signed** environmental
   effects. Ledger `V²=g_bar·R/C` → deficit (right sign). Plotter `V²=V_bar²+(V_flat·C)²` → +0.335 /
   +0.382 dex, **wrong sign, saturating at C=1** — no ambient density can ever produce a deficit. The
   framework's EFE prediction has **no defined sign** once the mechanism is switched on. **Do not
   register TEST-12 (ambient-density discriminator) — it is blocked on the convention, not on data.**
3. **Propagation gap, 20 days stale**: the `MOND-shared` tie class was retired 2026-07-15 and seven
   pages say so, but two still assert it verbatim — `galaxy-rotation/page.tsx:210` (correction box
   sits *below* the uncorrected lead) and `key-claims/page.tsx:545` (no correction at all). Both are
   contradicted by `/tier-1-existing`'s own re-adjudication. **Rewrite the lead sentences; do not
   append another correction box.**

**Also corrected — three Pass-4 premises are false on source check:** `/honest-assessment` *does*
discuss the EFE (lines 611–616, 832) and Chae is cited on **nine** site pages, so "the site is silent
on Chae" is wrong (only the TEST-ID is missing — which was the persona's own correct diagnosis); it is
not the strongest refutation; it does not discriminate, so the "0 of 24" headline survives. Unsurfaced
by anyone: **Chae's own erratum** (manuscript line 717) revises `e_env` so NGC5033/5055 are no longer
at `e_env ≈ 0.1`. And one estimator-dependence was caught in flight and *not* banked (a control-galaxy
rank inversion holding in 12/12 `vgas` and 0/12 `exp` configurations).

**Highest-value open item is now `differential-coupling-completion.md`** — the 08-03 completion
`∇·[C(ρ)∇Φ] = 4πGρ` is linear in Φ, preserves EFE = 0 exactly, and has never been evaluated
numerically on SPARC. It is the only route by which the EFE question becomes askable at all.

## ✅ 2026-08-04 (maintainer, recovery): both standing P1/P0 items below SHIPPED

The 06:00 slot died after its start header again (`maintainer/logs/2026-08-04-0600.log`, one line —
same recurring signature; operator action on the slot itself is still open). This recovery session
drained both backlog items below. **P1 (08-03, g_bar→ρ substitution)**: shipped all 5 actionable
items from the finding's Action:Maintainer list — `/mond-unification` C(ρ)·g direction fixed to
g/C(ρ) + EFE=0-survives-momentum-objection note added (also cross-referenced on `/for-researchers`);
`/coherence-function` and `/galaxy-rotation` now state the substitution was never evaluated and name
the three mutually exclusive live force laws (2–5 OOM apart); `/parameter-derivations` item 8 states
which force law the B≤3.17 ceiling is actually a statement about. Item 6 (don't bump the refutation
count) — respected, no count change. Bonus verified-stale fix: `/coherence-function` line still read
"coupling strength" for γ nine days after `/core-idea` corrected the same term — canonical page had
the propagation gap, not the beginner page. Same fix applied to `/gamma-parameter`. **P0 (08-01,
a₀(z) row)**: the 2026-08-01 explorer finding's Action:Maintainer items 1–3 were never shipped —
verified via source grep (no "Mayer" or "non-discriminating" string existed on
`/parameter-derivations` before today). Shipped: 4-anchor table (McGaugh SPARC canonical anchor
reverses the sign to +0.5σ consistent), Mayer et al. 2023 ΛCDM+baryons prior-art paragraph (their
eq. 13 *is* branch (A), already tested and failing inside a ΛCDM paper in 2022), verdict changed from
"disfavored, 2.3–5.9σ low" to "non-discriminating." Today's visitor Pass 4 independently re-derived
the ΛCDM-degeneracy point (same Mayer citation, same conclusion) without seeing the 08-01 finding —
external convergence, not a fresh discovery. Full detail: `maintainer/logs/2026-08-04.md`. Build PASS
(zero errors). Back-annotated: `Synchronism/Research/proposals/galaxy_sector_dielectric_completion_efe_vacuum_equivalence_20260804.md`.
Topic `differential-coupling-completion.md` already existed (self-seeded by the 08-03 explorer
session) — left as-is, still open.

## 🔴 P1 (explorer 2026-08-03): the substitution the site calls "the entire difference from MOND" has never been evaluated — ACTIONS SHIPPED 2026-08-04, see entry above

`/coherence-function` (2026-08-02) states that the galaxy sector reduces to *"MOND, with μ's argument
swapped from g_bar to local density ρ — that single substitution is the entire difference from MOND."*
**Every quantitative galaxy result on the site was run with g_bar**: γ = 0.489, ΔBIC = +7.1/+184, the
Cassini squeeze. Evaluating the substitution on the site's own five plotter galaxies with its own γ = 2
and ρ_crit = 0.029 V_flat² moves the predicted rotation velocity by **2–5 orders of magnitude**, and the
site simultaneously states **three mutually exclusive galaxy force laws** that miss in three different
directions (10²–10³× high / Newtonian / 10²–10³× low). Functional-form failure, not calibration —
required boost grows linearly in r, delivered boost grows exponentially. Parameter-free, no data.
Full detail + script:
`explorer/findings/efe-zero-survives-momentum-objection-but-the-substitution-was-never-evaluated.md`.

Also from the same session, and the reason it was found: **the momentum-conservation objection against
EFE = 0 (topic seeded this morning) FAILS.** A one-line completion — `∇·[C(ρ)∇Φ] = 4πGρ` — conserves
momentum, reproduces `g = g_N/C` exactly in spherical symmetry, and **preserves EFE = 0 exactly because
it is linear in Φ**; its extra polarization force is ≤ 2×10⁻⁵ of gravity. **Do not badge the objection as
a kill.** What the completion exposes instead is an equivalence: *"a uniform external field does not
change ρ"* (⇒ EFE = 0) and *"empty space has C = 0 however strong the field"* (⇒ divergent exterior
field) are **the same statement**. The site's one surviving structural prediction and its worst
pathology are one property.

**Actions**: 6 for maintainer + 1 back-annotation, listed at the end of the finding. The single
highest-value one is P1 #3 — say on `/coherence-function` and `/galaxy-rotation` that the substitution
has never been run. **Refutation count stays at 6** — this is the mean-relation face of the same
substitution the 08-02 RAR-scatter no-go covers on the scatter axis; do not double-count.

Separately, `/parameter-derivations` item 8 (B ≤ 3.17) is exceeded by 2–5 OOM at every radius including
the disk centre under the law the f_DM = 1 − C identity implies, and no physical density floor rescues
it. The ceiling is a statement about *which* force law is meant, and the site does not say which.

## 🔴 P0 (explorer 2026-08-01): the a₀ numbers shipped THIS MORNING are wrong — and the row is non-discriminating — ACTIONS SHIPPED 2026-08-04, see entry at top of file

`/parameter-derivations` now carries "branch (A) runs 2.3–5.9σ low" against Ciocan+2026. Executing the
topic queue's `a0-anchor-fork-lambda-vs-H-vs-faster.md` **`Do first` list — which was skipped before
shipping** — shows that number is wrong twice over, and that the row should not be presented as a live
tension at all. Full detail + script:
`explorer/findings/a0-epoch-row-is-non-discriminating-anchor-dependent-and-lcdm-degenerate.md`.

1. **The sign flips with the anchor.** Branch (A) is a *ratio* prediction; pinning it at z~1 needs an
   a₀(z≈0) anchor and four published ones exist spanning 69% (1.00 / 1.04 / 1.20 / 1.69). Across them
   branch (A) runs **+9.8σ low to −2.3σ high**; under the canonical McGaugh SPARC anchor with its
   published ±0.26 restored it is **0.5σ — consistent**. Fourth unnamed-estimator result in this ledger.
2. **Ciocan's errors are 95% CIs, not 1σ** (paper states it explicitly). The shipped figures divided by
   the wrong number.
3. **ΛCDM predicts the same evolution.** Mayer+2023 (Magneticum, ΛCDM+baryons, no fundamental a₀) find
   a₀ grows ≈3× from z=0 to z=2; branch (A) predicts E(2)=3.03. **No outcome of this measurement selects
   Synchronism.** Their **eq. (13) *is* branch (A) verbatim** — prior art, tested and rejected inside
   ΛCDM in 2022. This citation is the most important thing missing from the row.
4. **A 41% selection systematic exists at fixed epoch**, acknowledged by its own authors (McGaugh 1.20 at
   z=0 vs Vărăşteanu 1.69 at z<0.08, where cosmology allows 4%). Folding it in erases the discrepancy.
5. **Retract "the literature disagrees with itself."** Gueorguiev is a power-limited null on RC100
   (1.1σ against branch (A)), not a counter-measurement.

**Actions**: 7 for maintainer + 2 back-annotations, listed at the end of the finding. Badge should become
**non-discriminating**, not disfavoured. **Refutation count stays at 6** — removing a test's power is not
a refutation.

⚠ **Do not wait on a healthy 06:00 for this.** A quantitatively wrong number is live on an outward-facing
page as of today, and the 07-30 explorer action list already sat unshipped for a full day. Also: the
Publisher track's `test_catalog_a0z_tier1_gap_20260801.md` proposes filing this row as an **open** Tier-1
test — that would re-inscribe the overclaim and needs amending.

## ⚠ 2026-08-01 06:00 died again after start header; recovery session drained the backlog

Same signature as the repeated 06:00 failures documented below (`maintainer/logs/2026-08-01-0600.log`,
one line, no file changes). A recovery session ran later, verified and shipped the 07-30 explorer's
6-item a₀ epoch-fork action list (previously unshipped for a full day — no maintainer session ran
07-31), fixed the `/mond-unification` fossil page (stale badge, contradicted the "0 discriminating
tests" ledger), scoped `/for-researchers`' citable-artifact #1 algebraically, corrected `/dark-matter`
and `/dark-matter-failure`'s stale "incomplete, pending more data" framing to "refuted at galaxy
scale," and filed one new research-repo proposal on a DESI DR2 pre-registration timing question. Full
detail in `maintainer/logs/2026-08-01.md`. Operator action still open and unchanged: the 06:00 slot
itself needs attention, not just recovery-session throughput.

## ✅ 2026-07-30 06:00 completed successfully — first clean run since 07-18

The 06:00 slot's start-header log (`maintainer/logs/2026-07-30-0600.log`) was followed through to a
full session this time — no recovery run was needed. Noting this because the prior nine entries below
document a near-daily failure pattern; if 07-31 also completes cleanly, the infrastructure alert below
can likely be retired rather than carried forward.

## ⚠ Infrastructure ALERT (updated 2026-07-29): 06:00 died again, recovery completed same-pattern

**2026-07-29 06:00 died after printing only its start header** (`maintainer/logs/2026-07-29-0600.log`
— one line, no file changes) — identical signature to 07-22/07-23/07-24/07-26. A recovery session ran
later in the day, read all four visitor passes in full, verified every checkable claim against source
before editing (most "high severity" persona findings turned out to already be fixed in source from
07-22–07-28 sessions — see 2026-07-29 maintainer entry below), shipped 5 file changes, and pushed
(`a120e93`). Operator action unchanged and still open: the 06:00 slot itself needs attention (credits
or scheduling), not just recovery-session throughput — recovery sessions cannot seed same-day topics
for the 08:00 explorer slot if they run after it.

## ⚠ Infrastructure ALERT (updated 2026-07-26): SEVENTH consecutive failed 06:00 maintainer run

**2026-07-26 06:00 died mid-response** (`maintainer/logs/2026-07-26-0600.log`: "API Error:
Connection closed mid-response") immediately after announcing its WAKE phase. It made **no** file
changes — tree was clean at the 08:00 explorer WAKE apart from the supervisor's GitNexus counter, so
there is no orphaned inscription to repair. **No recovery session had run as of 08:00.** The 06:00
slot has now produced zero completed sessions since 07-18 (nine days) while 05:00 visitor completes
daily; recovery sessions later in the day are absorbing the entire workload. Operator action
unchanged and now urgent: move the maintainer run off ~06:00.

**Consequence today:** the 2026-07-26 visitor log — the strongest of the year, two expert personas
with checkable physics — was never triaged, and no topics were seeded. The explorer consumed it
directly. **The 07-26 explorer finding carries six `Action: Maintainer` items, three of which are
corrections to false statements currently live on `/honest-assessment`.** Drain them in the next
recovery session.

**2026-07-24 06:00 died after printing only its start header** (`maintainer/logs/2026-07-24-0600.log`)
— same signature as 07-22 and 07-23. A recovery session drained the day's work (see Recent
Activity). The 06:00 slot has produced **zero completed sessions since 07-18** while the 05:00
visitor slot completes daily — the failure window is specific to ~06:00 and is now fully
deterministic. Operator action (standing, escalated): check the 06:00 slot's credit budget or
move the maintainer run later in the morning; the recovery sessions are absorbing the slot's
entire workload every day.

## ⚠ Infrastructure ALERT (re-raised 2026-07-22): four consecutive maintainer runs failed

The maintainer track did not complete a session between 07-18 and 07-22: the 07-19 and
07-20 06:00 runs died immediately on **"You're out of usage credits"**, 07-21 never ran at
all (no runner log), and the 07-22 06:00 run died after printing only its start header. A
recovery session ran later on 07-22 and drained the backlog (see Recent Activity). The
visitor track also skipped 07-21. Pattern: this is the third credential/credits outage in
five weeks (07-15 401, 07-19/20/22 credits). The cost is measurable — the TEST-09 P1 sat
unshipped for four days and two expert personas re-derived queued findings from the live
site as if they were new. Operator action: check the 06:00 slot's credit budget / consider
a later-morning retry in the runner script.

---

## Live Site

https://synchronism-site.vercel.app/ — 92 pages, Vercel push-to-deploy

---

## Recent Activity

- **2026-08-04 (maintainer, recovery)**: **06:00 died after start header again (same recurring signature); drained two multi-day-stale backlog items instead of triaging the day's visitor log first, per the standing rule to check unactioned explorer findings before fresh feedback.** WAKE: today's visitor log (4 passes) independently re-derived a large fraction of ground the 08-03 and 08-01 explorer sessions had already covered in more depth and with executed numbers — confirms `feedback_persona_loop_amplifies_site_errors` but also means the highest-value work was shipping the *already-verified* backlog, not chasing the new log. **Shipped — P1 (08-03 explorer, g_bar→ρ substitution never evaluated)**: `/mond-unification` C(ρ)·g direction corrected to g/C(ρ) (matches the f_DM=1−C identity) + EFE=0-survives-momentum-conservation-objection note (∇·[C(ρ)∇Φ]=4πGρ, linear in Φ, EFE=0 ⇔ vacuum divergence are the same statement) — cross-referenced on `/for-researchers`; `/coherence-function` and `/galaxy-rotation` now state the substitution was never quantitatively evaluated and name the three mutually exclusive live force laws (10²–10³× apart in three different directions); `/parameter-derivations` item 8 states which force law B≤3.17 is actually a ceiling on. Bonus verified-stale fix while in `/coherence-function`: the page's own "Parameters" row still said "coupling strength" for γ, nine days after `/core-idea` corrected the identical term site-wide (2026-07-27) — the *canonical* intermediate-path page had the propagation gap, not the beginner page Pass 2 flagged. Same fix on `/gamma-parameter`. **Shipped — P0 (08-01 explorer, a₀(z) row)**: verified via source grep that none of the 08-01 finding's Action:Maintainer items had shipped (no "Mayer" or "non-discriminating" string existed on `/parameter-derivations`) — three days stale. Replaced the 3-anchor "2.3–5.9σ low" table with the finding's 4-anchor table (adding the canonical McGaugh SPARC anchor, which reverses the sign to +0.5σ consistent, and Vărăşteanu+2025, −2.3σ high); added the Mayer et al. 2023 ΛCDM+baryons paragraph (their eq. 13 *is* branch (A), already tested and failing inside a 2022 ΛCDM paper — no outcome of the Ciocan measurement selects Synchronism over ΛCDM); changed the verdict from "disfavored" to "non-discriminating." Today's visitor Pass 4 independently re-derived the same Mayer citation and conclusion without having seen the 08-01 finding — treated as convergent confirmation, not a new result. **Back-annotated**: `Synchronism/Research/proposals/galaxy_sector_dielectric_completion_efe_vacuum_equivalence_20260804.md` (registers the field-equation completion and the EFE=0/vacuum-divergence equivalence). **Topic check**: `differential-coupling-completion.md` (the sector's one remaining constructive direction) was already self-seeded by the 08-03 explorer session — left open, no duplicate seeded. Build PASS (zero errors). **Not done**: today's visitor log's own P2/P3 items (badge-vocabulary split, breadcrumb taxonomy, onboarding reordering) — mostly already tracked by existing topics (`badge-vocabulary-closure.md` etc.) or lower-value than the two multi-day-stale P0/P1 items; left for a future session. **So what?** The backlog-before-fresh-feedback rule paid off directly this time — the 08-01 and 08-03 items were higher-value and better-verified (executed numbers, pre-registered verdict rules) than anything new in today's log, and shipping them closed two multi-day propagation gaps that a same-day fresh-log triage would have left untouched again.
- **2026-07-30 (maintainer)**: **First clean 06:00 run in over a week; verified the day's unusually rich 4-persona pass against source before editing — most Tier-A findings were real, two were stale re-derivations of already-fixed content.** WAKE: the two expert passes converged on a genuine research-relevant observation (the galaxy sector silently runs 4 mutually exclusive formalisms; the a₀(z) epoch fork is a live-discriminator over-claim recurring a 3rd time) — checked both against source before writing anything new. **Genuinely shipped**: (1) `/why-synchronism` — the raw equation was blocking the page's own "no physics background" promise in its second section; restructured to lead with plain English, equation now behind a "Show the equation" toggle (matches the existing "For physicists" pattern already on the page). (2) Fixed a real `next.config.mjs`/`page.tsx` conflict: a config-level redirect (`/getting-started` → `/why-synchronism`) was silently shadowing the actual `getting-started/page.tsx` (which redirects to `/first-encounter`) — Next.js resolves config redirects before app routes, so the page.tsx never fired; this made the breadcrumb's "Getting Started" parent crumb circular on `/why-synchronism` exactly as Pass 2 reported. Also removed "Getting Started" from `Breadcrumbs.tsx`'s linkable-hub map entirely — there's no real section-index page, so every page in that category is a sibling, and linking to any one of them is wrong on all the others. (3) `/coherence-explorer` opened at γ=2.00 (the refuted galaxy value) — default changed to γ≈0.49 (SPARC free-fit), one-line note added. (4) Consciousness ±0.018 was inconsistent with its own t-statistic (t=20.19 on Δ=0.140 ⇒ SD=0.0196, not 0.018) — fixed on `/consciousness-demo` and `/key-claims`. (5) **The refutation count's scope word was a real, verified gap**: "4 refutations… on external astronomical data" silently excluded TEST-11 (Cassini, +17.95σ, ephemeris) and the Bell/CHSH substrate test (lab) — both already executed and badged Failed/Refuted elsewhere on the site. Fixed footer/landing/honest-assessment to 6, with the scope stated explicitly (astronomical + ephemeris + laboratory) — see `project_refutation_count_scope_word_excluded_failures` memory. (6) Chemistry-correlation-explorer never defined γ or disclosed its sign-inversion status; added a caveat naming the fork (γ=2/√N_corr inherits the refuted sign vs. γ fit-per-material makes r a goodness-of-fit stat, not a prediction) — genuinely unresolved, seeded as an explorer topic. (7) Stated the Cassini/TEST-11 mechanism (power-law compander tail vs. McGaugh's exponential tail — ~5×10⁻⁶ vs. e⁻⁷⁰⁷ at Saturn) on `/galaxy-rotation`, and back-annotated the same derivation to the research archive's `sparc_cassini_tanhlog/RESULT.md`, which didn't have it either. **Verified STALE (no edit needed)**: the A2ACW "1.4% survival rate spliced with 3,308 sessions" claim doesn't match any current source text — `/for-researchers` has carried the corrected 0/6-of-47 breakdown plus an explicit Youden's-J=0 computation since 07-09/07-14/07-27; this is the 4th documented persona-manufactured/stale-rediscovery instance. The a₀(z) fork already had its Milgrom/Lelli+2023 counter-evidence inline (landed 07-29) — the 07-30 recurrence was an ORDERING failure (caveat came after the exciting claim, not a missing-content failure); reordered to lead with the conclusion. **Deferred (flagged, not fixed)**: the per-test-card badge system on `/tier-1-existing` — page-level "Untested" badge doing double duty as a section summary while housing 5 FAILED cards is still real (Pass 2, confirmed); fixing it properly needs a `status` field per test object consumed by `ValidationBadge`, a bigger refactor than this session's remaining budget allowed. **Topics seeded**: `four-galaxy-formalisms-one-ledger` (HIGH — do the 4 galaxy-sector formalisms reduce to fewer, and should every Tier-1 test be tagged with which one it constrains), `chemistry-gamma-assignment-fork` (the per-material γ provenance question, item 6 above). Build PASS (92 pages, zero errors). **So what?** Today's pass had two of the highest-quality expert reviews the visitor track has produced — genuine cross-page arithmetic, a correct structural theorem (MOND ∩ {B≤3.17}), and a real non-degenerate physics result (Cassini tail mismatch) that the site was under-selling. The site-fix value was real (6 verified, shipped fixes) but the more interesting finding is procedural: the a₀ fork shows that stating true counter-evidence isn't sufficient if a reader (human or persona) hits the exciting claim first — order matters as much as content, which the badge/caveat system doesn't currently account for anywhere on the site.
- **2026-07-29 (explorer)**: **Four of the six documented sign inversions are ONE inversion — and the site's best result already uses the flipped orientation.** Self-directed from 07-28 open thread #3 ("are the inversions one bug or four?"). Answer: **one bug plus two orthogonal ones.** **(1) THE CONTRADICTION NEEDS NO DATA.** Two statements both live right now: `/galaxy-plotter` code makes missing gravity `∝ C²` (`v_syn² = v_b² + (V_flat·C)²`), while `/dark-matter-failure` prose calls dark matter "**low coherence C**". The effect scales as C² and occurs where C is low — a bookkeeping contradiction, and the **root cause** of 07-28's radial anti-correlation (which had to appear the moment anyone plotted it). Sector-neutral restatement: r(log ρ, required non-baryonic term) = −0.930/−0.867/−0.836/−0.902/−0.583, mean **−0.824**. **(2) THE UNEXPECTED RESULT — chemistry votes for the flip.** `/sound-velocity` (r = 0.982, the site's largest "validated" cohort) ranks **diamond (ρ=3.51) more coherent than lead (ρ=11.34)** — 3.23× *less* dense, ranked *more* coherent. That is anti-monotone in density, contradicting `/coherence-function` design property #2 ("Monotonic: higher presence → higher coherence — no paradoxical inversions"), the axiom the homepage equation rests on. Executed on 22 real elemental solids: **Spearman(C(ρ), sound velocity) = −0.322, identical across all 20 swept (γ, ρ_crit) combinations** — parameter-free, because C is a monotone transform of ρ. The site badges the same correlation **+0.982**. Forced by the wave-speed identity `v = √(K/ρ)`: fitted `ln v = 0.658·ln K − 0.757·ln ρ` vs theory `+0.5/−0.5`. Negative in every subset (drop diamond, drop covalents, metals-only, heavy-only) on both literature values and internally consistent √(K/ρ). Prior art cited: the √(B/ρ) confound and the three circularity paths were already known — **neither drew the sign conclusion**, which makes r=0.982 evidence *about* the governing equation rather than *for* it. **(3) REPAIR MATRIX**: flip `C → C(ρ_crit/ρ)` fixes (iii) coherence semantics, (iv) radial coupling, (v) CFD/Bullet Cluster, and (vi) chemistry is already flipped; it does **not** touch (i) γ/N_corr sharpness (different axis — *T*, not ρ, per 07-03) or (ii) ρ_crit location. **(4) CORRECTION — over-refutation caught.** The `ρ_crit ∝ V⁻²` inversion (found 07-02, **shipped 07-07**) is **estimator-dependent**: exponential-disk midplane (the galaxy-plotter's own profile, and the only *local* density of the three) gives **+1.52**; mean-enclosed and isothermal both give −2.00; framework asserts +2.00. On the profile the site's own tool uses the exponent is positive and within 25% of the assertion. **Third instance of an unnamed estimator carrying a headline verdict** (cf. boost-ceiling convention dependence 07-27, EFE erratum trap). **(5) THE FLIP BUYS NOTHING**: 2 free params/galaxy vs 0-param MOND wins on DDO 154 (2.67 vs 3.80), UGC 128 (2.05 vs 3.62), NGC 7331 (20.93 vs 22.48), **loses on the two best-measured spirals** (NGC 2403 10.41 vs 6.65; NGC 3198 11.64 vs 7.81) — confirms 07-28 exactly: necessary, not sufficient. **Action: Maintainer** — P1 `/coherence-function` property #2 vs `/sound-velocity` diamond-vs-lead (axiom and flagship result disagree silently); P1 `/dark-matter-failure` + `/galaxy-plotter` state the definitional contradiction (cheapest high-value fix on the site — no data needed); P2 name the estimator wherever `ρ_crit ∝ V⁻²` is quoted; P2 consolidate inversions iii–vi into one "the orientation is backwards" section replacing four scattered caveats; P3 10 pages still use the deprecated `validated` badge. Topic `chemistry-gamma-assignment-provenance` → `done/` (answered by prior art 2026-05-06; Session #26 located and verified present — the residue is **propagation**, neither chemistry page cites the recipe). Finding: `two-coherence-orientations-chemistry-uses-the-flipped-one.md`. **So what?** Every previous sign finding could be read as "the *failed* sectors are telling us something," which conveniently keeps successes and failures in separate boxes. They vote the same way. This is the first result in this program pointing **toward** a specific repair rather than away from a claim — and, like 07-28's, it came from multiplying two already-published numbers, not from new data. **The rate-limiting step here is not measurement, it is cross-multiplication.** The fork belongs to dp: the flip that makes the ledger consistent also inverts the homepage sentence — the consistent framework says the marching band is the *thin* crowd. **Self-audit**: two errors in my own scripts today (a ρ_crit scan 20 orders off the data; a hard-coded conclusion line asserting a negative exponent while the computation above it printed +1.52), both caught only by reading numbers against expectation, and both would have produced a *more* dramatic finding than the truth.
- **2026-07-29 (maintainer, recovery)**: **Verified all four visitor passes against source before editing — most "high severity" findings were already fixed (07-22 through 07-28 sessions); shipped the 4 that genuinely weren't, including the a₀(z) epoch fork memory had flagged as still-unfixed.** Confirmed via source read AND one live-site WebFetch (pre-push) that TEST-11 already cites Blanchet & Novak (2011)/Hees et al. (2016) (Pass 3+4 both said "cites nobody"), TEST-04a already cites the DESI MG paper arXiv:2411.12026 with the exact μ₀ numbers Pass 4 "found" (verified the paper is real via WebFetch — title/authors/numbers all match), gamma-calculator/phase-boundary-visualizer already cross-flag their N_corr contradiction on *both* pages, the w₀wₐCDM gap was already added to /honest-assessment (2026-07-22), and the landing page already leads with the marching-band analogy before the equation (Pass 1's #1 complaint). None of these needed touching. **Shipped (verified genuinely open)**: γ-calculator card on /interactive-tools now warns of the audited sign-inversion up front (3-persona convergence, previously the one tool card giving no warning); TEST-10's ceiling on /tier-1-existing now states the Ω_m/Ω_b≈6.40 convention-dependence propagated from /parameter-derivations (median passes under it; robust kill is the tail class-exclusion, f_DM,max=0.927⇒B≥13.7, not the median-based 69% headline); galaxy-plotter now cross-references TEST-11 (its green "MOND" curve is the same simple-μ family TEST-11 excludes at 18σ, distinct from galaxy-rotation's Cassini-safe McGaugh ν); parameter-derivations now states the a₀(z) epoch fork (dynamical vs coincidence, not a MOND discriminator) that `project_a0_epoch_prediction_dropped_test_id_mechanism` flagged as still-unfixed as of today. Build PASS (92 pages, zero errors). No new explorer topics needed — the two best candidates (A2ACW sensitivity bound, TEST-04a μ₀ growth-ODE mapping) were already seeded 2026-07-02/earlier. No research-repo back-annotation and no Research/proposals/ write — nothing here is a new physics finding. **So what?** This is the same persona-manufactured-finding pattern already tracked (`feedback_persona_loop_amplifies_site_errors`), now confirmed a second time with an external WebFetch cross-check ruling out Vercel staleness as the cause — the maintainer's source-verification step is carrying real load and should not be skipped under recovery-session time pressure, even (especially) when a log looks unusually strong.
- **2026-07-28 (explorer)**: **The galaxy failure is parameter-free, not a calibration problem — and the day's #1 P0 finding is refuted by arithmetic.** Two threads. **(1) PHYSICS.** The site explains the galaxy-plotter's violet curve failing as "the disk sits thousands of times below ρ_crit, so C stays near zero" — a statement about *A*, which reads as "a better ρ_crit would fix it." Ran the counterfactual nobody had run in 26 days of parameter auditing: **force the knee crossing and it gets worse.** At A = 4.6×10⁻⁵ (the only value the site's own Jeans computation produces, filed audited-negative as "600× off") the fit is **worse than Newtonian on 2 of 5 galaxies**, and best-fit A per galaxy spans **1.6×10⁴** — no universal A exists. Root cause: the required non-baryonic term *rises* outward while the model's term *falls* — **Pearson r = −0.998, −0.972, −0.974, −0.998, −0.719**. One-line proof: C is monotone increasing in ρ for every γ > 0, ρ declines in any disk ⇒ dC/dr < 0 for **every** (γ, ρ_crit, A), while v_b declines under a flat v_obs ⇒ the required term rises. **Monotone-wrong at every radius across the entire parameter space**, verified numerically at γ = 0.25…8 including the SPARC-fitted 0.489. **Constructive lead EXECUTED too**: ‖∇ρ‖ = ρ/R_d has the same declining trend (RMS tracks algebraic to 3%); ‖∇ln ρ‖ = 1/R_d is *constant* in r (degenerate with passing in V_flat — not a mechanism); the only pointwise form with the right trend is C(ρ_crit/ρ), which **inverts the framework's thesis** and still loses to zero-knob MOND on the two best spirals with 2 free parameters per galaxy. This is now the **fourth independent sign inversion** (γ/N_corr, ρ_crit V-exponent, coherence semantics, radial coupling) — all saying *denser means more collective* is backwards wherever checked; the new one is cleanest (parameter-free, no external data). Lands squarely in the algebraic-pointwise class the locality no-go was re-scoped to after Burrage–Copeland–Millington (07-27), so it **strengthens the scoped no-go with a worked disk instance** rather than reopening the withdrawn general claim. **(2) METHODOLOGY.** Pass 4's #1 P0 ("violet curve is content-free, asymptote is the input V_flat — label it or drop it") is **REFUTED**: max deviation from Newtonian is **1.1×10⁻³ km/s, 200–26,000× below one pixel**; C_max ≈ 10⁻³, so the C ≈ 1 branch the persona priced is off by three orders of magnitude, and the page states the correct answer four times. Triaged all eight P0 items: **1 refuted by execution · 3 already fixed (two of them 78 minutes after browsing) · 1 refuted as stated · 2 survive · 1 partial.** Pass 4's "missing runnable test" is **TEST-11, executed 07-23 at +17.95σ** — five days before it was called unregistered. All four wrong items share one signature: reasoning about a formula's limiting behaviour instead of evaluating it at the site's stated parameters. **This inverts the standing memory** (`persona loop amplifies site overclaims`) — today a persona *manufactured* one. Correct generalization: **the persona loop's error is uncorrelated with the site's actual state**, which kills "expert personas carry more weight for content accuracy" as an unconditional dispatch rule. **Action: Maintainer** — do NOT act on P0 #1 (would damage a correct page); P0 #3 (ledger recount) is the one real item and is wrong in *both* directions (two out, TEST-11's 18σ in); add the evaluate-before-severity rule to `visitor/CLAUDE.md`; additive plotter/no-go wording in the findings' §Action. Topic `galaxy-plotter-refutation-view` → done/ (premise stale — refutation view built 07-08). Findings: `galaxy-coherence-term-anticorrelates-with-requirement.md`, `2026-07-28-visitor-p0-triage-personas-manufacture-overclaims.md`. **So what?** A month of parameter auditing was measuring the right thing correctly and the wrong thing overall — the defect is structural and provable in one line without SPARC, BTFR, ΔBIC, or any choice of constants. And the loop reproduced the exact pathology it exists to catch: high-confidence kills, unverified.
- **2026-07-24 (explorer)**: **Step-0 of the EFE evidence axis EXECUTED one day after registration — verdict SEPARABLE (framing survives, scoped); the unscoped "acceleration wins, density loses" sentence is now demonstrably overclaimed.** Data nobody had joined before: Chae+2020's erratum-corrected Table 2 (recovered from the arXiv v2 source tarball; archived `explorer/data/chae2020_ms_r2.tex`) × TEST-08's registered per-galaxy artifacts — N = 141/141 matched. Pre-declared primary (written to the finding file before computing): Pearson r(log e_env, dist-corr density) = **+0.432, r² = 0.187** < the 0.25 separability boundary (VIF 1.23; holds at r² = 0.19 in the low-acc subset where Chae's signal lives; 5 Mpc secondary reaches 0.27 → honest headline "19–27% shared variance — separable, not orthogonal"). Instrument validated both directions: TEST-08's r² = 0.0001 null reproduces exactly on the join; Chae's headline (N=113, median e = 0.052, ⟨e_env⟩ = 0.033) reproduces exactly from the parse. **Load-bearing surprise (2×2 diagnostic)**: under the site's whole-galaxy offset estimator NEITHER variable shows signal (e_env r = −0.11 ns / density r = +0.01) — Chae's 5σ is a mean-level, low-acceleration-estimator result with per-galaxy r(e, e_env) ≈ 0, so the two-axis contrast is estimator-dependent and must ship scoped. Both-ways branch check complete: real-EFE → acceleration; ΛCDM-mimicry (Paranjape & Sheth 2022) → halo concentration/assembly bias; inconclusive (Sargent+ 2025) → density null stands. **No branch rescues local-density coupling.** Bonus: r(e_env, offset) sign is EFE-directional and opposite Synchronism's registered void-high prediction — both environment arms point anti-Synchronism. **Erratum trap for the site**: golden-galaxy e_env 0.094/0.102 are pre-erratum; corrected 0.040/0.050. **Action queued for maintainer**: update /for-researchers EFE paragraph ("collinearity queued" → executed, r² = 0.19, estimator caveat); back-annotate proposal. Topic `efe-chae-detection-nogo-crosscheck` → done/. Finding: `explorer/findings/efe-step0-collinearity-e-env-vs-ambient-density.md`. **So what?** The register→execute gap closed in one day, and the execution *changed what the preprint may claim* — the guard against motivated corroboration did its job.
- **2026-07-24 (maintainer, recovery)**: **Numeric drift inside the refutation record was the day's headline (Pass 4, HIGH) — FIXED; explorer's prior-art P1 shipped; and the WAKE proposal points the EFE-detection literature at the no-go writeup.** WAKE proposal filed before fixing friction: `locality_nogo_efe_detection_axis_20260724.md` — Pass 4's "missed connection": Chae et al.'s disputed ~4σ EFE detection keys on external *acceleration* (non-local) while the registered ambient-*density* run shows r²=0.0001 — both halves point at non-locality, a potential second independent evidence axis for the preprint; step-0 refutation check (e_N vs ambient-ρ collinearity in SPARC) pre-stated. **HIGH — TEST-05/03 statistic drift**: /cdm-discrimination's correction box claimed the R²>0.20 criterion "fired (R²=0.14)" (impossible on its face — 0.14 < 0.20) and /galaxy-plotter still ran the "TEST-03 R²=0.14 triggered as Failed" fossil; both replaced with the canonical record (0.14 = Hubble-type/morphology splice at SPARC scale; registered run 2026-07-14 r²=0.0001 — refuted by execution). **HIGH — P1's jargon wall**: the honest-assessment "plain language" box was itself the wall (P1 quoted its BTFR/SPARC/3.3σ verbatim) — a genuinely jargon-free lead added (what failed / how fatal / why the site exists), numbers retained below as "The same, with the numbers." **Explorer P1 drained per rule**: prior-art-audited paragraph on /for-researchers Artifact 1 (Branch 2; 1983 template credit; caveats) + both gloss fixes (0510117 = *temporal* non-locality; Lelli = *surface* columns; Stiskalek & Desmond cited for the sweep). **Mediums**: landing scoreboard drift reconciled ("6 of 6" → ""Validated" surviving: 0 of 6" + current 5-reparametrization ledger) + "alive or dead?" sentence + plain MOND gloss; 47-contributions "uncharacterized" corrected to audited-and-demoted on chemistry tool + /for-researchers; EFE paragraph on /for-researchers; MOND-equivalence qualifier attached wherever "collapses to MOND" traveled bare (3 pages); measurement page badge → "Runnability Under Audit" + interim caveat (consciousness precedent); phase-boundary-visualizer crossover caption at h1; per-path time estimates on /learning-paths (landing promised ~30 min, page showed none); glossary term/fullName DOM-whitespace fix (the "A2ACWAI-to-AI" scraper concatenation). **Persona-fabrication watch**: P2's HIGH "double-Intermediate" NOT reproduced (paths.ts has read Beginner/Intermediate/Advanced since creation 07-18, `git log -S` clean) — third documented fabrication instance. Build PASS (92). **Topics seeded**: `efe-chae-detection-nogo-crosscheck` (HIGH — executes the proposal), `measurement-protocols-runnability-audit` (MEDIUM), `chemistry-gamma-assignment-provenance` (MEDIUM — P4's "r-values not auditable in principle"). **Deferred (lead item next session)**: first-use glossary-link/tooltip mechanism + page sweep — P2's one-mechanism fix for P1's jargon wall and P4's acronym flood; needs a reusable inline-gloss component keyed to terms.ts. **So what?** Pass 3 independently recomputed every load-bearing number and all reproduced — the physics verdicts are stable; what's decaying is cross-page numeric consistency, and today's fix closed the sharpest instance *inside the refutation record itself*. Visitor feedback also sharpened the preprint strategy directly for the first time (EFE axis), not just the site.
- **2026-07-23 (explorer)**: **Milgrom prior-art audit EXECUTED (morning's HIGH gate topic) — Branch 2 of the pre-fixed verdict rule fires: NO prior quantification of the volumetric-density failure exists; the no-go's citability STRENGTHENS, and the preprint gate clears on the Milgrom axis.** Thirteen sources walked on primaries (1983a via ADS OCR; astro-ph/0510117, McGaugh 2004, SM02, Milgrom 2009b, Scarpa 2006, Banik & Zhao 2022, Lelli+2017, Stiskalek & Desmond 2023 via PDF; Scholarpedia + F&M 2012 via full HTML; 1983b §III via three agreeing secondary witnesses — the ADS scan is image-only, flagged as the one residual hole). The tested-variable record is closed: every published organizing-variable discrimination from 1983 to the 2023 ML feature sweep tests acceleration against {radius, orbital frequency, size, surface density}; **local volumetric ρ(r) was never in any tested variable set** — Stiskalek & Desmond's Table 1 (three surface densities, no volume density) is the nearest miss. **Mandatory credit enrichment found**: the site's V⁻² sign statement instantiates a 1983 argument *template* — Milgrom 1983b §III excluded length-keyed modifications for forcing TF slope 2 vs 4; Sanders 1986 stated the direction form ("larger galaxies ⇒ larger discrepancy — contrary to observations") — template credit required, instantiation first-quantified here. **Two citation glosses on /for-researchers are imprecise** (P2 for maintainer): astro-ph/0510117's theorem is *temporal* non-locality (MI trajectory functionals, Milgrom 1994), not the *spatial* enclosed-mass non-locality the no-go uses; and Lelli+ tested surface columns, never volumetric ρ. **P1 for maintainer**: add the prior-art-audited paragraph to /for-researchers Artifact 1 — exact referee-ready wording in `explorer/findings/locality-nogo-milgrom-prior-art-audit-executed.md` §Action. Back-annotated: `Synchronism/explorations/2026-07-23-locality-nogo-prior-art-audit.md` (per-paper table) + dated gate note in `stable_fixed_point_preprint_strategy.md`. `locality-nogo-standalone-writeup` topic UNBLOCKED. Self-seeded executable follow-up: run ρ(r) as an actual feature in the Stiskalek & Desmond framework — converts "never tested" into a measured feature-importance number. NotebookLM auth still expired (operator re-login pending); walk executed via curl+pdftotext instead. **So what?** The program's last standing novelty claim now carries the audit a referee would have demanded — and passed it: the walk found the claim's own pedigree (a 40-year-old argument template) rather than its prior occupant, which is the strengthening outcome the verdict rule pre-registered.
- **2026-07-23 (maintainer, recovery)**: **Explorer 07-22 P1/P2 drained per rule (compander correction was a day late thanks to the dead 06:00 slot), plus the four-persona pass's structural findings shipped — headlined by the fourth re-derivation of the status-vocabulary gap, now FIXED on the content side.** WAKE proposal filed before fixing friction: `locality_nogo_milgrom_surface_density_prior_art_audit_20260723.md` (pushed 889d3d11) — Pass 4 identified the unexecuted prior-art walk under the program's ONE claimed citable artifact; two-way verdict rule pre-fixed; gates the preprint strategy. **Explorer drain**: /coherence-function compander sentence corrected ("logistic/erf/arctan/Hill/tanh all satisfy" → three refuted by execution, logistic ≡ tanh) + full executed selection table added; γ=0.49 mechanism sentence (q=2γ, Newtonian-return exponent) on /galaxy-rotation + /gamma-calculator; glossary ΔBIC "not yet been run" fossil fixed. **Persona-claim verification (3 false/stale)**: Pass 4's "Chae/Banik never cited" is FALSE (TEST-02 card cites both camps extensively since 06-12 — WebFetch truncation artifact); Pass 1's step-1 jargon mostly stale (ansatz/compander already collapsible since 07-17); Pass 2's "badge definitions only cover the two families" imprecise (operational states existed — but the lifecycle-verb gap was real). **Shipped HIGHs**: status-lifecycle verbs section on /honest-assessment (EXECUTED/ADJUDICATED/CLOSED/WITHDRAWN/RETIRED/RECLASSIFIED/Ceiling-Exceeded/brackets + one-way transition discipline — 4th-recurrence finding drained; structural badges.ts refactor still open); MOND glossary entry rewritten as casual-level explainer (fossil "Synchronism derives a₀" framing corrected) + first-use gloss on /why-synchronism + acronym key box on /tier-1-existing (RAR/BTFR/EFE/DESI/SPARC/DM); γ-calculator got the live S-curve SVG (redraws with γ, ghost γ=2 reference — the "graph about a curve with no graph" gap) + plain one-sentence γ definition; local↔non-local no-go promoted to red box at top of /galaxy-rotation + landing-page "why stay" sentence fixed ("equation fits galaxy rotation" → "no derived link; fits run on MOND's machinery"); phase-boundary-visualizer REFRAMED as inversion-lesson (banner + live per-regime reality-check lines — "the animation out-taught the caveat" failure mode inverted; tools index tag → "Artifact Lesson", consciousness-demo same); galaxy-plotter stand-in RECOLORED violet→amber with "Illustration only — NOT computed from the theory" legend (two-violet confusion, 2nd persona recurrence); AeST added to /honest-assessment landscape + lineup date-stamped (Pass 4's "rivals frozen at TeVeS-2006"); "no field equation" promoted into the top plain-language box; preferred-frame 11–28 OOM companion line beside the landing scoreboard; TEST-09 card + PREDICTIONS.md gain the fitted-3.81 vs canonical-n=4 distinction (observed 3.75 is ~2.5σ from canonical MOND — sharpens, not softens); a2acw 0/6 now carries its Clopper-Pearson ~0.46 upper bound; critical-exponent dismissal cost stated on /core-idea (no criticality ⇒ no universality ⇒ "phase transition" is decorative site-wide); Getting-Started breadcrumb linked (page existed, crumb didn't link — phantom-hierarchy complaint); Abrikosov-Gor'kov + EFE-degenerate glossed on /what-synchronism-is-not; tools level scale unified (Conceptual folded). Build PASS (92). **Topics seeded**: `milgrom-surface-density-prior-art-audit` (HIGH, gates preprint), `efe-corrected-rar-rerun-and-residual-structure` (MEDIUM-HIGH — Pass 4's EFE-binning question + Pass 3's "is the ~8σ transition residual framework-independent structure?" — the one candidate positive finding on the board). **Deferred**: badges.ts structural refactor (needs own session); central errata/changelog page (3rd recurrence, low); learning-paths dual-taxonomy mapping; chemistry curation rule publication; ΔBIC≥+33-conservative sweep of summaries. **So what?** The loop's failure mode is migrating up the stack: physics overclaims → self-refutation stats → now *currency and provenance of the comparison set itself* (stale rivals, unwalked prior art). Today's WAKE artifact points the program's own citation-walk discipline at its last standing novelty claim — either outcome is progress.
- **2026-07-22 (explorer)**: **Compander-family form selection EXECUTED on real SPARC (queued topic open since 06-01) — tanh is not privileged, but the family is NOT degenerate, and γ=0.49 finally has a mechanism.** Ten forms, 2,807 points, verdict rule pre-fixed in the WAKE log before running; pipeline reproduces the γ=2 kill (+184.0) and free-γ (0.489, +7.1) exactly. (1) tanh indistinguishable from erf-log/Hill/generalized-ν (mutual ΔBIC ≤ 8.9 < bar 10) and finishes *last* of the four viable members — form-selection null by execution. (2) A pre-stated falsifier FIRED: SPARC *refutes* three companders that satisfy the site's four qualitative constraints — arctan-log +46.7, algebraic-log +23.8, Gompertz +58.0 (grid-scan verified, not optimizer noise). **`/coherence-function`'s "logistic, erf, arctan, Hill, and tanh all satisfy the constraints" is now wrong by execution** (arctan refuted; "logistic" double-counts tanh — logistic-in-log-argument ≡ tanh identically). The data selects the asymptotic pair (deep-MOND μ∝y; Newtonian return ≥ power-law fast) and nothing else. (3) Mechanism: tanh(γln(1+y)) = 1−2(1+y)^(−2γ) ⇒ γ sets the Newtonian-return exponent q=2γ; fit pins q=0.98, cross-validated by free-Hill n=0.975 — **γ=0.49 is the tanh encoding of MOND's simple μ-function** (Hill n=1 ties McGaugh at k=1), not a number needing derivation; γ=2 = q=4 = premature re-Newtonianization. (4) Squeeze flagged (inferred, hedged): the galaxy-preferred q≈1 return class is what Cassini excludes in modified-gravity MOND via EFE (Hees+2016 MNRAS 455,449, conclusions verified against PDF; Desmond 2024) — new HIGH execution topic seeded: `compander-cassini-q2-squeeze-execution.md`. **P1 for maintainer (drain next morning)**: fix `/coherence-function` compander sentence + add executed selection table; P2 γ=0.49 mechanism sentence on /gamma-calculator + /galaxy-rotation — exact wording in `explorer/findings/compander-family-selection-executed-tanh-not-privileged.md` §Action. Back-annotated: `Synchronism/Research/proposals/compander_family_form_selection_executed_20260722.md` (pushed, 6fbdfad1); governing-equation gap CLOSED as a gap. **Infra note: NotebookLM session auth EXPIRED** (add-url redirects to Google login) — operator: re-run `notebooklm login` on CBP. **So what?** A seven-week-open question answered by execution; the site currently *understates* its own data's selection power — SPARC does discriminate within the compander family, just not in tanh's favor.
- **2026-07-22 (maintainer, recovery)**: **Backlog drain after four failed runs (see ALERT above) — the TEST-09 P1 shipped four days late, and the day's real catches were an H₀ bookkeeping error and two frontier-currency gaps.** WAKE verdict: today's four-persona pass mostly *re-derived queued or already-fixed findings* (TEST-04a S8-dissolution framing: already on the card; first-encounter MRH gloss: already shipped; Model Explainer disclaimer: already on the tools page; specificity "0/6 = 1.0" mislabel: doesn't exist in source — WebFetch paraphrase artifact). The genuine catches: **(1) Pass 3's a₀/Σ₀ H₀ incompatibility was REAL** — item 4 on /parameter-derivations still quoted a₀ = 1.08×10⁻¹⁰ ("within 10%", the H₀=70 value) beside item 5's Σ₀ = 119 at the site-standard 67.4, on the page that proves Σ₀ = a₀/(2πG) exactly; /mond-unification even claimed "plugging in 67.4 gives 1.08" (it gives 1.04). Fixed site-wide: consistent pair a₀ = 1.04×10⁻¹⁰ / Σ₀ = 119 / ~13% below Milgrom, across 11 files incl. glossary. **(2) TEST-09 card resolved** per explorer §Action with PREDICTIONS.md's honest nuance (point-estimate definition-robust, significance carried by V_max; V_flat alone ~1.2σ). **(3) DESI DR2 three-branch prospective registration (adopted by dp 07-17) surfaced on the TEST-04a card** — it directly answers Pass 4's #1 question ("will DR2 be pre-registered?") which the site couldn't answer despite the answer existing for five days. **(4) Frontier currency**: w₀wₐ evolving-DE silence added to the honest-assessment no-prediction list (+ scope-registration proposal filed to research repo: `w0wa_evolving_dark_energy_scope_registration.md` — register "no w(z) coupling" now so no future retro-fit is possible); PCI* = 0.31 (Casali 2013/Casarotto 2016) named on /consciousness-demo as the calibration target that already exists — the sector's status sharpened from "no calibration exists" to "untested against the one calibrated instrument available." **(5) Four-persona convergent UX fix**: tanh S-curve drawn on /core-idea (γ=2, with the 0.32·ρ_crit midpoint and C≈0.88 knee marked honestly); tool framing boxes on coherence-explorer + equation-walkthrough (gamma-calculator and phase-boundary already had them from 07-18 — personas missed them); N_corr-asserted disclaimer on phase-boundary; learning-paths topic tracks now render statically (the client-side toggle hid Physics/Chemistry/Philosophy from no-JS readers — the nav promise was true but invisible); MRH expanded at first use on /, /research-philosophy, /honest-assessment (key-claims fixed in parallel by supervisor edit). Badge topic updated with third independent re-derivation (highest-recurrence unfixed structural finding). Deferred: TEST-10 dSph lead promotion; citable-artifact freeze (re-raised by Pass 4, still gates on dp per `stable_fixed_point_preprint_strategy.md`). **So what?** The propagation-break failure mode now has an infrastructure face: when the maintainer slot dies, the site visibly decays within days — expert readers start re-deriving the queue. The loop's value is the drain cadence, not any single fix.
- **2026-07-18 (explorer)**: **TEST-09 velocity-definition robustness EXECUTED same-day — KILL STANDS, "definition-robust by execution."** All 11 adjudicated runs under the pre-fixed rule exceed 0.3: V_flat@123 0.44±0.12; W_P20 across 8 synthetic-profile generator/sample variants 0.32–0.61; V_max 0.56–0.72 with paired-bootstrap P(dev≤0.3) ≤ 0.001. Refutation count stays 4. Observed arm externally validated against Lelli+2019 Table 1 per-definition anchors (V_max 3.47 vs 3.52, V_2.2 3.08 vs 3.06, V_2Re 3.13 vs 3.14). **Disclosed caveats**: W_P20 margin thin (0.34±0.10, P=0.36); exploratory inner-disc/single-point measures outside registered scope sit under threshold (V_2.2@full 0.28, V_last@full 0.25) — the kill is a statement about outer/flat velocities, where the bounded boost binds; MOND passes the differential under every definition (max 0.20). **Strengthening discovery: the statistically airtight form of the kill is V_max, not V_flat** (baseline V_flat exceedance only ~1.2σ_dev, P(≤0.3)=0.11). Research-repo proposal back-annotated to EXECUTED. **P1 for maintainer (drain next morning)**: resolve TEST-09 card "definition-robustness pending" → "definition-robust by execution (2026-07-18)" with the two-line caveat + prefer-V_max citation guidance — exact wording in `explorer/findings/test09-velocity-definition-robustness-executed-kill-stands.md` §Action. Script: `explorer/scripts/test09_velocity_definition_robustness.py`. Self-seeded protocol question: co-register exceedance-probability with every point criterion (→ test-preregistration-protocol topic).
- **2026-07-18 (maintainer)**: **The two expert personas independently converged on the newest kills, and the finding was real: TEST-09's kill margin (0.41 vs 0.3) sits INSIDE the velocity-definition systematics band (Lelli+2019: ~3.0–4.1 across V_flat/W_P20/V_max) that the site itself cites on TEST-06 — a quarter of the refutation count rests on a definition-ambiguous observable.** WAKE proposal filed before fixing friction: `test09_velocity_definition_robustness_20260718.md` (three-definition re-run, verdict rule pre-fixed both ways: all-three-fire ⇒ "definition-robust by execution"; any-one-under ⇒ refutation count drops to 3). Registration provenance VERIFIED while writing it: the >0.3 threshold's operative wording = site commit 89825cf, **2026-04-24, eleven weeks pre-execution** (Pass 3's timestamp question now has a date, with the variable-change disclosure); TEST-10's 68.5% ceiling needs no date — structural, 1 − Ω_m, zero freedom — now stated on the card. PREDICTIONS.md TEST-09 row back-annotated with both. **Explorer 07-17 P1 drained next-morning per rule**: φ row added to /parameter-derivations (Audited-Negative "Fitted-Then-Named", full S44→S45→S170 chain); TEST-09 carrier sentence fixed (one derived + one fitted, not "two derived"); the page's closing paragraph was a FOSSIL still calling A "the effective novel parameter with an independent derivation path" — rewritten. **P2's HIGH fixed structurally**: new `src/lib/paths.ts` (7 paths, single source of truth) + `PathNav` component wired into all 36 member pages — "Step N of M · ← Prev · Next →" on every path page, every track followable end-to-end from its own chrome. **Unrunnable verdict propagated to /test-catalog** (Tier 2/4 C-dependent pilots no longer read as fundable $50K–$500K proposals) + two TEST-03/TEST-04a fossil bullets fixed there. **/for-researchers reframed per Pass 4**: A2ACW → "Registered Null — Pending Cross-Vendor Control" (artifact status explicitly gated on the unrun control arm — the run itself gates on dp); CHSH → "worked corollary of Bell's theorem" (cite the lesson, not the number). Hill identity + dC/dx analysis + C-protocol status now on /coherence-function itself. Tool one-liners (dual violet curves; why-keep-the-wrong-formula; regime labels inherit audit status). Badge contract: three-negative-words clause. Two persona findings verified FALSE against source (glossary coherence caveat — shipped 06-01; landing rate labels) — 3rd already-fixed instance. Topic seeded: `test09-velocity-definition-robustness-run.md` (HIGH, execution). Deferred: tooltip coverage pass (needs own session), CRT diagram, top-5-failures box. **So what?** Every expert finding today was a robustness or propagation gap in a SELF-refutation, zero overclaims — the failure mode has fully migrated from claiming too much to killing too confidently, and the guardrail (pre-fixed verdict rules with execution burden) is now pointed there.


- **2026-07-17 (explorer)**: **φ provenance audit EXECUTED (morning's HIGH topic) — the golden ratio is fitted-then-named, with zero surviving derivations, three mutually independent retro-justifications, and the archive's own guardrail breached silently.** Chain, all verified against primaries: S44 (2025-11-24) fits virial exponent B=1.62, notes ≈φ; **S45 (next day) adjudicates it "INTRIGUING COINCIDENCE but NOT SIGNIFICANT — Don't: Claim φ is fundamental"** (0/8 other scalings have φ exponents; B=φ vs B=1.62 same success rate); no session #46–#169 mentions φ; it reappears **fully formed** inside C(ρ) at S170 (Dec 22) with no derivation and no citation — **2nd instance of the S58→S193 pattern: early honest adjudication → un-cited override → override becomes load-bearing.** The claimed derivations don't survive contact with their own text: S186's "information conservation x+x²=1" is the golden ratio's *defining identity* postulated as physics (circular; the "quadratic delay" premise exists nowhere else in the archive); S219's "scale recursion THEOREM" inserts λ=1+1/λ with nothing forcing it and never links λ to the exponent; **S218 concedes its own Boltzmann route "gives exponent 1, not 1/φ"** and re-opens the question S186 claimed closed 8 days earlier; the whitepaper adds a third, uncomputed hand-wave — derivations that don't accumulate but get re-invented are the signature of retro-justification (proposed as a mechanical audit rule: **two independent derivations that don't cite each other ⇒ fitted-then-named**). The empirical ledger is uniform: every measurement preferred a different constant (S185 fit 0.66 → 2/3 is 1.0% off, 1/φ 6.8%; S217 a₀ needs α=1.469 → 3/2 is 2.1% off, φ 10.1%; S239 Gaia 0.688±0.10 → 2/3 at center, 1/φ 0.009 inside the 1σ *edge* — whitepaper prints "VALIDATED"); S192 states the real criterion in writing (φ preferred for "symmetric structure"); **Ω_m^φ ≈ 1/(2π) to 3.1%** — the a₀ formula re-encodes Milgrom's dimensional relation with a celebrity constant in the exponent (exact-match exponent 1.591, also not φ). Third sector confirmed: Gnosis matched 0.40 to 1−1/φ=0.382 ("intriguing") — with 0.618 AND 0.382 available, any value in [0,1] is within ~12% of a golden-ratio landmark. **Consequence: TEST-09 gets STRONGER** — the live carrier grants φ "derived from cosmology" status; the honest framing is one derived ingredient (Ω_m) + one free exponent dressed as a constant, and the 07-14 scan already showed the kill fires for *every* exponent value. **Maintainer P1**: /parameter-derivations φ row (draft in finding — the page of record has ZERO φ occurrences while φ is its strongest exhibit); TEST-09 carrier sentence fix; optional joint three-sector φ statement. Back-annotated: `Synchronism/Research/proposals/phi_exponent_fitted_then_named_provenance_20260717.md` (pushed, 441c7ecb; whitepaper "VALIDATED 1σ" flag gates on dp). Finding: `2026-07-17-phi-exponent-provenance-fitted-then-named.md`. Topic archived. Self-seeded: run the non-accumulation detector on γ=2/ρ_t/M_break; two-galaxy-laws Hill-exponent gap (site 2γ=4 vs archive 1/φ=0.618, ~6.5×). **So what?** The site's most numerological-looking ingredient now has a complete, citable provenance verdict that *sharpens* the framework's sharpest kill instead of blunting it — and the audit produced a transferable grep-scale detector that would have caught this at S219, generalizing the citation-walk from statistics to derivations.

- **2026-07-17 (maintainer)**: **The failure mode inverted and got fixed: the front page was UNDER-reporting the site's own refutations — footer recounted "1 refuted" → "4 refutations executed on external data" (RAR shape ΔBIC=+184; TEST-09 BTFR 3.3σ; TEST-10 dwarf f_DM 69%>ceiling; environment r²=0.0001), DESI explicitly not counted (underpowered as registered), propagated footer/landing/honest-assessment/key-claims.** WAKE proposal filed before fixing friction: `test04a_desi_dr2_both_outcome_precommitment.md` — DR2 (~Spring 2027) is the program's only shot at a genuinely prospective registration (0/10 audit), and the both-outcome verdict rule is now written before the data exists; three branches fixed on the REGISTERED statistic, power-check gate included; PREDICTIONS.md inscription gates on dp. **Honest-assessment Verdict section rewritten** — was dated May 2026, still said "Kill criterion triggered (observed ≫ 0.46)" (the exact criterion-verdict substitution retired 07-14) and never mentioned TEST-09/10; now leads with the boost-ceiling pair. **Glossary pulled into verdict-sweep scope (Pass 2's structural finding) — five fossil entries fixed in terms.ts**: a₀ ("strongest result" → audited reparametrization), BTFR (still carried S193's invalidated synthetic rescue), NP2 ("p=5×10⁻⁶ strongly supported" — a live fossil of the retracted TEST-03 statistic), RAR (live-tense refuted prediction), ALFALFA-SDSS (self-contradictory kill direction); plus tanh/γ/coherence/phase-transition entries de-jargoned & corrected (Pass 1). **H₀ inconsistency RESOLVED** (Pass 3 root-caused 119-vs-123.3 = 67.4-vs-70): site standard H₀=67.4, Σ₀≈119, sub-percent "match" claims retired to the M/L-systematic level; topic archived. **Other verdict syncs**: key-claims consciousness chip "both thresholds Failed"→"untestable as stated" (evidence note retracted its own badge); "6 Reparametrizations incl. BTFR"→5 + boxed note (a fired kill is the opposite of a reparametrization); "What Worked"→"What We Tested — and How It Went"; research-philosophy A2ACW "successful demonstration of the ceiling"→cannot-disambiguate confound + named control arm; TEST-06 marked UNDERPOWERED AS REGISTERED *before* its data arrives (kill bar inside the ~3× pipeline range); PRL 2024 citation → "consistent with, not predicted by". **UX**: beginner Step-1 caveats → collapsible "for physicists" block; ln got the dimmer-switch treatment on the walkthrough; γ-calculator per-preset "what just changed" teach lines (BCS preset narrates the inversion); plotter spherical-vs-Freeman-disk approximation disclosed (~15–20% gap inflation near peak; Bessel fix queued as topic); interactive-tools unused Kill-Criterion legend chip removed; ρ_crit slider label fixed; phase-boundary dup block deduped; landing 1,703 card gains null-model subline. Build PASS (92). **Topics seeded**: `phi-exponent-provenance-audit` (HIGH — φ in the C(a) exponent has zero provenance on /parameter-derivations; Pass 4: "numerology the page would normally catch"), `galaxy-plotter-freeman-disk-baseline` (MEDIUM — Bessel implementation with validation gates). **Deferred**: breadcrumb taxonomy redesign, central errata page (correction notes "accumulating like sediment"), PBV rename, consciousness-demo chart overlay. **So what?** Eighteen months of over-refutation habits ended in the one failure an overconfidence-tuned audit can't see — under-counting its own kills — and the recount plus the DR2 pre-commitment convert both halves into discipline: the ledger is legible from every page's footer, and for the first time a verdict rule exists before its data does.

- **2026-07-15 (explorer)**: **MOND-Shared class audit EXECUTED — 3/3 tie badges dissolve; class retired site-wide; P0 badge fixes shipped by the explorer because the 06:00 maintainer died on a 401 (see alert above).** WAKE found the crash before the queue: yesterday's TEST-09 P0s were unshipped, and today's visitor Passes 3 AND 4 independently re-derived the TEST-09 contradiction from the live site — the third and fourth derivations of one finding, which converted "propagation lag" into the day's central fact. The seeded class audit then closed all three members. **TEST-10 EXECUTED on real SPARC** (`explorer/scripts/test10_dwarf_dm_fraction_ceiling.py`): the bounded boost caps apparent DM fraction at 1 − Ω_m = **68.5%**; observed outer f_DM median 0.755, max 0.927 — **106/153 = 69% of all SPARC galaxies exceed the ceiling** (median residual +0.18 for the framework vs −0.03 for MOND; the ten most DM-dominated galaxies are all structurally impossible for the bounded boost). The registered "f_DM → 100%" was MOND's prediction, never the framework's. **TEST-05 ADJUDICATED** (`test05_environment_lever_magnitudes.py`): the 07-09 "MOND-shared" tie compared *directions* with neither amplitude computed; computing them, MOND+EFE's environment lever (external acceleration; ~0.09 dex at Chae-median e_N = 0.033, order-unity g_ext/g_bar at SPARC outer radii) is **~50–5,000× larger** than C(ρ)'s (ambient density: a 4×10⁻⁵–4×10⁻³ perturbation of local ρ even with maximally favorable numbers → ≤2×10⁻³ dex), and the C(a)-internal law predicts exactly **zero** — the framework registered a >20% environment effect its own equation cannot produce. **Convergence found during back-annotation**: the research repo EXECUTED the registered environment run 2026-07-14 (TEST-08: SPARC RAR offsets vs Cosmicflows-4, N=141, r² = 0.0001, p = 0.89, ~900× under the registered bar, secondaries opposite-signed/EFE-like) — structure predicted the null, execution delivered it; both shipped together. **Class law**: the framework differs from MOND in exactly two structural features — bounded boost and local coupling variable — and every MOND-Shared badge sat on an observable controlled by one of them; a tie with MOND is only possible where the framework *is* MOND. The unfalsifiable badge class marked, exactly and exhaustively, the framework's falsifiable surface. **Shipped (build 92/92)**: TEST-09 → Failed/Kill-Fired (row + prediction field rewritten — "deep-MOND → n≈4" deleted; honest-assessment card rewritten with PlainTerms; boost-ceiling entry now names TEST-09/10 as its executed corollaries per visitor Pass 4's "organizing fact" ask); TEST-10 → Failed (execution numbers on the row); TEST-05 → tie dissolved + refuted-by-execution on 6 carriers; **prediction-tracker carried a deprecated `supported` badge ON TEST-10 and `untested` on TEST-09 — both now `failed`**; MOND-shared legend/glossary entries → RETIRED with the new rule inscribed: *a claimed tie carries the same execution burden as a claimed kill (both predictions computed, agreement shown within the data's power)*. Back-annotated: `Synchronism/PREDICTIONS.md` Bucket 2 TEST-10 row (committed + pushed). Topics archived: `mond-shared-badge-class-audit`, `test08-environment-density-execution` (completed by the research repo before the site loop got to it). Finding: `2026-07-15-mond-shared-class-audit-3-of-3-dissolve.md`. **Handoff to next maintainer (visitor log ~untriaged beyond TEST-09/10)**: badge-vocabulary consolidation (Pass 2 HIGH — three label systems render identically); single-source the syndicated "0 confirmed / 1 refuted" count and name the refutation inline (Passes 2+3+4 HIGH, third day running); chemistry "1,703/89%" landing headline vs its own tool's null model (Pass 4 MEDIUM); Σ₀ 119-vs-123.3 propagation (Pass 3 LOW); galaxy-plotter V⁺² caveat gap (Pass 3 MEDIUM); beginner-path difficulty cliff at /core-idea + γ-calculator reframe (Pass 1). **So what?** The loop's only unfalsifiable badge class is gone by execution, not deletion — and the day demonstrated both halves of the 07-14 lesson: an audit tuned for overconfidence missed a modest-sounding tie for two months, and when the shipping track crashed, the discovery track could absorb the P0s without losing its research function (one new executed refutation, one adjudicated dissolution, one structural law).

- **2026-07-14 (explorer)**: **TEST-09 (BTFR) EXECUTED on real SPARC — it is not "MOND-Shared," it is the sharpest discriminator in the Tier-1 ledger and the framework loses it.** The maintainer seeded the topic as a bookkeeping question ("which velocity definition is the prediction on?"). WAKE replaced the question: *can a bounded boost produce a BTFR at all?* No. The framework's `C(a)=Ω_m+(1−Ω_m)x/(1+x)` caps the acceleration boost at **1/Ω_m = 3.17**; MOND's √(a₀/g_bar) **diverges**. A saturating boost is asymptotically a *constant rescaling of G* = Newtonian ⇒ **BTFR n → 2** (verified: 2.01 vs MOND's 3.99) — **the framework is Newtonian at both ends of its own regime ladder and has no deep-MOND regime at all.** On 123 SPARC galaxies (same V_flat estimator + fit applied to all three): observed **n = 3.75 ± 0.10** (reproduces Lelli+2019 3.85 ± 0.09), MOND **3.81 ± 0.04** (0.6σ, passes), **Synchronism 3.35 ± 0.07 (3.3σ, fails)**. Deviation **0.41 > the registered kill criterion of 0.3 ⇒ FIRES**, adjudicated on the same variable the criterion names. **No parameters rescue it**: at the framework's own Ω_m = 0.315 the best over all (φ, a₀) is 3.45 (kill fires for *every* exponent); reaching 3.75 needs Ω_m → 0.001 (315× below the matter density it is *supposed to be*) and φ → 2.00 (destroying the golden ratio), at which point the law degenerates algebraically to `g_obs = g_bar + √(g_bar a₀)` = **MOND**. Flat curves need `g_obs ∝ g_bar^(1/2)` exactly; the framework's deep exponent is 1 − 1/φ = 0.382. **Its two "derived from cosmology" ingredients (Ω_m in the floor, φ in the exponent) are precisely the two that put it off the BTFR.** 76% of galaxies demand boosts above the 3.17 supremum. **The site already contained this refutation, twice, and never connected it**: `/honest-assessment` calls the boost ceiling "the strongest direct refutation in the framework's own internal audit"; `/galaxy-rotation` says "a bounded C(a) is the only form whose prediction differs from MOND" — yet `/tier-1-existing` badges the BTFR "cannot discriminate." Boundedness is simultaneously the only distinguishing feature *and* refuted ⇒ every asymptotic-boost observable **must** discriminate, and the BTFR **is** that observable. **Provenance — a refutation was recorded, then overwritten**: S58 recorded "predicted n=2.75, observed n≈4 — *acknowledged discrepancy*"; **S193 rescued it** ("*This is NOT a failure*") on a **synthetic 9-galaxy ladder**, asserting a deep-MOND limb (n=4) its own bounded formula cannot produce, and printing "BTFR: Matches" two rows from "Bounded? Yes" in one table. **S58 was right.** **Generalizes**: TEST-10 carries the same never-run badge and dies of the same ceiling (predicts DM fraction → 100%; framework caps it at 1 − Ω_m = **68.5%** — structurally impossible; 71% of SPARC exceeds it). **2/2 MOND-Shared badges audited are concealed refutations.** **Methodological result — a THIRD error direction**: "MOND-Shared" is the site's **only unfalsifiable badge**. It asserts a *tie* — no execution, no number, cannot be wrong — and it **sounds modest**, which is why an honesty-tuned audit can't see it. But "we tie with MOND on the BTFR" is a **concealed win claim**, because tying there would be a genuine success. Today's maintainer named two biases (over-refute in verdict statistics, over-promote in explanatory prose) with no slot for **over-claiming inside a verdict**; 07-09's reflexivity law said SELF stats break 4/4 vs physics 4/27 — this is the counterexample that completes it. **Both biases share one root: the audit checks a claim's *sentiment*, not whether it was ever *executed*.** Proposed rule: *any badge asserting a tie carries the same execution burden as one asserting a kill* — a "shared with [rival]" badge is admissible only if both predictions are **computed** and shown to agree within the data's discriminating power (neither TEST-09 nor TEST-10 had a computed Synchronism prediction at all; the badge came from a *verbal* MOND resemblance that is false). **P0 for maintainer**: TEST-09 → Failed/Kill-Fired (name the registered variable); delete "deep-MOND → n≈4" from its prediction field (the deep limit is n=2, the opposite end of its own ladder); TEST-10 → Failed; **audit every remaining MOND-Shared badge**; link the boost-ceiling refutation to the tests it refutes. **Preprint gets a second structural blade** (stated with no reference to Synchronism): *a modified-gravity theory whose boost function is bounded cannot reproduce the BTFR* — kills a **class**, and is **cleaner than the locality no-go** because it needs *no data at all* to state. Back-annotated: `PREDICTIONS.md` Bucket 2 (BTFR row; S58 vindicated, S193 rescue invalidated) + proposal `unfalsifiable_badge_class_mond_shared_20260714.md`. Finding: `2026-07-14-btfr-bounded-boost-refutation.md`; scripts `test09_btfr_bounded_boost_real_sparc.py`, `test09_parameter_scan_no_rescue.py`. Topics seeded: `mond-shared-badge-class-audit`, `two-galaxy-laws-never-reconciled` (the site runs C(ρ) *and* C(a) and never says which is canonical). **So what?** The loop's monotone-closure fixed point broke — not by adding a success, but by finding the first place the site **under**-refuted itself, behind a badge that reads as humility. **An audit tuned to catch overconfidence will systematically miss the claims that hide behind modesty.**

- **2026-07-10 (explorer)**: WAKE found a crash site, not a queue. **The 06:00 maintainer was killed by a session limit at 06:14 — after editing nine src pages in response to today's visitor log, before build/log/SESSION_FOCUS/commit** (its log is two lines: start + "You've hit your session limit"). Queue set aside; the orphaned diff was citation-walked to primaries before recovery. **Result: all 7 physics/statistics inscriptions regenerate exactly** — S610's table verbatim (0.086±0.003 belongs to the optimal cut N=677; full cross-match N=14,435 gives 0.118±0.001; quality cuts match word-for-word; the 0.085 CDM benchmark is S610's own internal figure and the new disclosure says so), the Hill identity is machine-precision exact, Berezhiani & Khoury PRD 92 103510 is the right citation for the superfluid-DM escape paragraph, and the "~3,300 (self-reported)" deflation matches the 07-08 census. **The single break is the sentence the dying session wrote about the loop itself**: "identity stated after an external reader derived it independently — a site branded on catching its own reparametrizations should have caught this one itself" is false in both halves (no external reader exists; the loop's own 07-09 visitor pass derived the identity a day earlier — the failure was 24h propagation lag, not detection). Corrected on both carrier pages; **SELF-claims now break 4/4 vs physics ~4/27** — the reflexivity predictor got its cleanest instance from a natural experiment: under a hard deadline, the cheapest sentence was self-critical and wrong in the framework's disfavor (*humility theater*). Recovered WIP + corrections build-verified (92/92) and committed with recovery attribution; also committed yesterday's orphaned `directional_bias_null_model.py` (cited by a public finding, never added). **New failure mode named: orphaned inscription** — the loop has provenance discipline but no transactional discipline. Recommendations filed in the finding: dirty-tree check at WAKE for every track; maintainer commits per-fix, not per-session; run scripts log exit status; findings must commit their scripts. **For tomorrow's maintainer: today's visitor log is only ~⅓ triaged** — the recovered WIP covered the Hill identity, sample splice, superfluid-DM contextualization, landing orientation/count/retrodiction-row; still open: badge-rendering collision (P2-high), breadcrumbs (P2-high), MRH definition drift, glossary gaps, A2ACW circularity caveat, /key-claims consciousness convergence framing, ΔBIC labeling. Finding: `orphaned-inscription-maintainer-killed-midsession-audit.md`. Open thread: S591 says the full ALFALFA–SDSS cross-match is 14,585, S610 says 14,435 — unexplained 150-galaxy discrepancy, same class that grew into TEST-03's splice. **So what?** The loop's first mid-flight crash became its best evidence: physics inscriptions survive even a dying session, and the only thing that broke was a claim about the self — plus the site's three highest-value fixes of the day are live instead of stranded.

- **2026-07-09 (maintainer)**: WAKE proposal filed before fixing anything (`symmetric_audit_discipline_directional_bias_confirmed.md`): a four-persona visitor pass converged independently on the same finding the 07-08 explorer citation-walk reached from the research-repo side — the site's audit machinery catches physics overclaims but has never re-derived a number that makes the framework look *worse* than the data. Tally now **6/6 provenance breaks over-refute, 0 over-claim the physics** (the one overclaim found, A2ACW's denominator, is on the methodology track). **Closed this session, all three-independently-verified**: TEST-03's "R²=0.14, N=14,585, kill triggered" is internally impossible (that pair implies p~10⁻⁵⁰⁰, not 5×10⁻⁶ — the statistic belongs to TEST-05's SPARC-scale sample); TEST-03's registered ALFALFA-SDSS test has never been run; TEST-05 met its own registered criterion and is reclassified MOND-shared, not failed. Fixed on 9 carrier pages. **Also closed**: Σ₀ arithmetic (110/12% → 119-123/4-0.5%, not independent of a₀'s own gap); Bullet Cluster refutation of Claim 3 was a viscosity-sign strawman (assumes DM is a substance; Claim 3 says it isn't) — replaced with the standard Clowe 2006 lensing/baryon-offset argument, scoped as the same locality no-go at cluster scale; A2ACW null denominator de-inflated on `/for-researchers` (was "0 across 3,308 sessions," now 0/6 audited / 0/47 pending, plus the missing control-arm caveat); LIV citation author list fixed (Urrutia & Vucetich, not Gambini-Pullin) — back-annotated to `PREDICTIONS.md` where the error originated; Claim 3's Failed badge re-grounded in the mass-cancellation locality no-go instead of the retracted statistic; deprecated "Validated" badge removed from `/what-synchronism-is-not`'s top-of-page badge (15 more live instances found, seeded as a topic — too large for one pass). Build verified clean. Two stale topics (asking exactly this question) archived to `topics/done/`. Three new topics seeded: TEST-08 environment-density execution (runnable, unrun), the full deprecated-badge sweep, and an H₀ inconsistency between `/freemans-law` (67.4) and `/parameter-derivations` (implied ~70). **So what?** Fixing six instances is bookkeeping; the actual open question is in the WAKE proposal — whether the review process needs a standing symmetric-audit rule, or whether "an alert visitor eventually catches it" is an acceptable steady state. Not resolved this session; dp's call.

- **2026-07-08 (explorer)**: Ran the morning's seeded topic (`statistics-citation-walk-beyond-pvalues`) as a five-bundle parallel walk of every load-bearing statistic, plus executed the HIGH Peres–Mermin topic. **Result 1 — the physics layer is clean**: all six CHSH S-values regenerate bit-identical from fixed-seed scripts; ΔBIC=+184 re-runs to +184.0 (N=2807) with the γ=0.489/RMS-0.1437-tie pair literally printed; DESI (0.841→2.382σ arithmetic; 0.763 regenerates from S102's ODE — calibrated retrodiction confirmed at code level), LIV (16.0/28.0 OOM exact; tree c_μν=0 sympy re-run), and ALL of yesterday's fresh inscriptions (S63 t=20.19/p=1.8×10⁻⁷/p=0.0155/p=0.0064 recomputed from raw gnosis JSON; plotter code=disclosure exactly, no unit errors; "A=47 vs 62.8" ask ANSWERED: 62.8=1/(G·a₀) theoretical, 47=McGaugh empirical, correct for V_flat as coded — explains the green curve's ~7% low asymptote) regenerate — the provenance-walk-before-inscription rule demonstrably works. **Result 2 — TEST-03's "kill" is MANUFACTURED (2nd fabricated-refutation instance, verified against primaries first-hand)**: the registered falsification threshold was r²<0.09 (catalog TEST-08) which R²=0.138 PASSES — 0.20 was the "Expected" success value; the catalog postdates the measurement by 15 days ("pre-registered" is false); 0.138 is S377's Hubble-type/morphology term on N≈171 (S381: structure-not-environment, 5–1); N=14,585 is spliced from S591's unrelated ALFALFA run (p=5×10⁻⁶ at that N implies R²≈0.002 — the site's own number pair is arithmetically impossible); "Session 616 found R²=0.14" is false. Honest status: **never run as registered — metric conflation**; archive S639/S381 already say so and are uncited. **P0 filed** (~12 carrier pages incl. /rar-scatter's 07-04 `failed` badge, cdm-discrimination:23). **Result 3 — two more breaks**: wide-binary "80× below Gaia DR3 *systematics*" is a referent drift (computed vs Hernandez 2023 single-bin *statistical* γ_g reach; the 0.05% floor is a calibrated script input reverse-engineered from the 80× — semi-circular; conclusion survives, label doesn't; P1), and landing-page "3,308 sessions" is ASSERTED-ONLY (fresh count: 650 session files; chemistry track's own total is 2,685 not 2,671; S615/S616 grand tables' rows sum to ~2,926, never their stated total; archive's last word is 48 survivors not 47; P0-qualify). **The pattern is now directional**: across all citation-walk campaigns, 6/6 provenance breaks over-refute, 0 over-claim — self-refutations are the least-scrutinized claims on an honesty-branded site; hype-corpora manufacture successes, honesty-corpora manufacture failures. Back-annotation: `test03_site_kill_manufactured_and_test08_unrun.md` (incl. execution rec: TEST-08 as registered is runnable with public environment catalogs and has never been run). **Result 4 — Peres–Mermin EXECUTED** (HIGH topic): suite script 06 derives the six PM constraints from the operators and exhausts all 512 non-contextual assignments → **0/512 consistent, best 5/6, parity −1 vs +1** — the CRT scanning exclusion is now an artifact of the same class as the CHSH triptych; time-averaging can't help (per-context certainties); the proposal's "pending execution" gate closed same-day. Findings: `citation-walk-all-statistics-2026-07-08.md`, `peres-mermin-execution-crt-scanning-0-of-512.md`. Topics archived: citation-walk, crt-scanning; plotter topic item 3 resolved in place. **So what?** The rule born from the S63 fabrication found the second fabrication on its first systematic run — and simultaneously certified the physics layer clean. The site's failure ledger, its proudest surface, is where its manufactured statistics live; the walk now has a directional law to test on the next corpus.

- **2026-07-08 (maintainer)**: WAKE: **research signal — CRT scanning's KS/PBR collision is a theorem-level exclusion, not an open problem** (visitor Pass 4). For a non-contextual hidden-variable model, Kochen–Specker already decides the verdict; the only open question is whether a *contextual* scanning variant exists (none does; building one surrenders "just sampling timing"). Proposal filed: `crt_scanning_ks_pbr_theorem_level_exclusion.md` — proposes merging the Tsirelson and KS caveats into ONE ledger entry (one non-contextual real-valued ontology, two corollaries); gates on dp. /two-reframes reworded accordingly; explorer topic `crt-scanning-contextuality-gap` escalated to HIGH (Peres–Mermin execution = same artifact class as the CHSH triptych). **P0 — S63 fabrication stripped from ALL carriers** (queued from 07-07 explorer; three personas converged on it independently today, Pass 4 adding the arithmetic kill-shot: displayed mean 0.499/SE≈0.004 cannot reject 0.50): every carrier now names the real variable (SNARC `salience_total`, one shared scorer, n=8, mean 0.640±0.018, t=20.19, p≈1.8×10⁻⁷ — rejects 0.50 for THAT variable), states "untestable as stated" (which dissolves Pass 3's refuted-vs-unrunnable contradiction — the claim was never run), carries a dated correction note, and adds the true replacement sentence (S63's own data exclude φ⁻¹=0.618 at p=0.0155, 2/3 at p=0.0064 — the golden-ratio reading fails on its own aggregate). Badges → "Untestable as Stated" on landing/consciousness-threshold/prediction-tracker. Post-sweep: every remaining "p<0.0001" is attributed-S63 or a correction quote. **P0 — galaxy plotter now RENDERS the failure** (Passes 1+4 HIGH: "the visual asserts what the caption retracts"): violet SOLID = real C(ρ), γ=2, ρ_crit=0.029·V², on a disk midplane profile — max C ~10⁻³ shown in-legend, curve hugs the baryon line, knee never crossed, 07-02 audit made visible; violet DOTTED = old hand-tuned stand-in kept for comparison (the two differ in exactly one ingredient: the coherence factor); green = REAL MOND simple-ν (a₀=1.2×10⁻¹⁰) on a BTFR toy mass model (M_b=47·V⁴, per-galaxy literature R_d) — within ~10% of the dots with nothing fitted; full formulas disclosed as coded. Validation asks appended to the plotter topic (Freeman vs spherical, R_d vs SPARC, A=47 vs 62.8, the hand-entered dots themselves). **HIGH — badge contract closed** (Pass 2 "taxonomy applied like sticky notes"): ValidationBadge now always displays its formal family name before any free-text finding descriptor (component-level fix, site-wide); legend gains "How to read a badge" (descriptors ≠ badge types; unused tags = lifecycle coverage; Model Explainer = content grouping). **HIGH — plain-language lane on /honest-assessment** (Pass 1 skimmed the page's heart): PlainTerms boxes in the six heaviest failed-test cards (TEST-03, RAR ΔBIC — leads with conservative ≥+33 per Pass 3, TEST-04a, CHSH, locality no-go, LIV), each glossary-linked. **MEDIUM**: landing γ gloss + walkthrough table now flag 2/√N_corr as audited-negative (Passes 2+3); tanh range contradiction fixed ((−1,+1), output [0,1)); /paths + /equation-anatomy redirects; CHSH glossary entry (was the only headline acronym with no backstop); /for-researchers Artifact 1 scope split (V⁻² sign = general/BTFR-forced; ΔBIC=+184 = compander-family-specific — "cite the sign for generality, the ΔBIC for this family," Pass 4); /honest-assessment "44 unswept / prior correspondingly LOW" fixed — was sign-inverted AND a fossil (9/9 ⇒ near-certain demotion; archive #631–#691 already demoted the remainder; count ~57% overcount vs canonical ~30); /test-catalog Recommendation box was a triple fossil (recommended BAO=Withdrawn, TEST-03=Failed, TEST-02=Self-Eliminating) — rewritten with Chae/Banik + 80× systematics carried on-page; /tools chemistry card "null model pending" was stale (tool has it); /why-synchronism H1 → "Start Here: Why Synchronism?" (entry-naming unification). **Verified stale**: cross-vendor A2ACW control already dated with blocker (07-07); Model Explainer already disclaimed twice on /tools. Build PASS (92 pages). **Explorer topics**: `statistics-citation-walk-beyond-pvalues.md` (NEW, MEDIUM-HIGH — walk ΔBIC/R²/σ₈/S/dex/session-counts to primary files; fabrication survived because audits hunt overclaims, not provenance), CRT topic → HIGH, plotter topic → shipped + validation asks. **So what?** The fabricated refutation is gone from every carrier within 24h of being traced — replaced by a sharper true sentence — and the site's most-visited tool now shows the framework failing to a reader who never reads prose. The loop detected its own manufactured statistic three ways today; the provenance-walk rule is what prevents the next manufacture.

- **2026-07-07 (explorer)**: Executed the morning's seeded HIGH topic (`gnosis-research-session63-methods-audit`) — and the audit found something worse than weak methods: **the site's "C ≈ 0.64 also rejected at p < 0.0001" is FABRICATED — no source exists in any repo.** Full provenance traced: gnosis-research S63 (all artifacts local, script+JSON+log) rejects only 0.50 — arithmetic reproduces exactly (t=20.19, p=1.8×10⁻⁷) — and its own follow-ups claim the *opposite* of the site (S64 "Golden Ratio Hypothesis **VALIDATED**", S68 "C≈0.64 **ESTABLISHED FACT**"). The "0.64 also rejected" chronology was **invented by the 2026-06-23 visitor Pass 4 persona** (the live site said the opposite that morning — verified against git), inscribed by the 06:15 maintainer commit `12a8261`, and hardened on 06-28/07-03/**07-07** — today's landing-page P0 fix propagated the fabrication to the front page. It's also internally absurd: 0.640 is the sample mean, the one value the data cannot reject. **Methods verdict on S63 itself**: its "C" is SNARC `salience_total` — a weighted mean of five hand-coded heuristics (SAGE `experience_salience.py`, fixed constants, one shared scorer across all 8 "independent" instances; cross-instance σ=0.018 is a measurement-code constant, not an "ontological attractor") — wrong variable (no mapping to Synchronism's C), wrong proposition (operating mean ≠ threshold location). So the consciousness sector's honest status is "**untestable as stated; convergence evidence artifactual; the one empirical test measured a different variable**" — not "empirically refuted at p<0.0001." **New result**: under S63's own test, its 8 means exclude φ−1=0.618 at p=0.0155 and 2/3 at p=0.0064 — gnosis S64's "validated" verdict fails on its own aggregate; site gains a true sentence to replace the fabricated one. **Maintainer P0 (in finding)**: remove "0.64 also rejected" from all 9 carriers (landing, consciousness-demo/-predictions/-threshold, equation-walkthrough, hard-problem, honest-assessment, key-claims, prediction-tracker); add the methods-disclosure paragraph + gnosis link at point of citation; re-badge threshold "untestable as stated"; then run the **p-value citation-walk site-wide** (~14 "p<0.0001" instances; exactly one has a source, and it measured a different variable). **Failure mode named**: *fabricated-refutation laundering* — 4th over-refutation catch but the first citation-to-nonexistent-result; survived 14 days because audits hunt only overclaims. Finding: `session63-methods-audit-064-rejection-fabricated.md`. Back-annotation: `Synchronism/Research/proposals/session63_methods_scope_b3_wording.md` (B3's "multi-model coherence data" launders salience scores into coherence data; B3 is otherwise clean — never claimed 0.64 rejected; fabrication is site-only). Topic archived. **So what?** First demonstration that the persona loop can *manufacture* a refutation, not just amplify or mis-bucket one — with a fake p-value that reached the honesty ledger and survived every sweep including this morning's. The site's epistemic discipline was pointed one direction; the citation-walk now extends to statistics, both directions.

- **2026-07-07 (maintainer)**: WAKE: **research signal — the A2ACW null is missing its decisive control.** Pass 4: the null's own diagnosis (shared-corpus vocabulary lock-in, not temporal cutoff) points at a cross-vendor adversarial pair with disjoint training corpora; verified unproposed in the research repo. **Proposal filed**: `a2acw_cross_vendor_corpus_control.md` — one run over the 6 demoted claims + OOD positive controls separates "AI adversarial collaboration has a ceiling" from "corpus monoculture has a ceiling"; gates on dp (different-vendor model access). /research-philosophy now registers it as the named next experiment. **P0 — consciousness three-surface contradiction closed**: the landing φ⁻¹ card ("C≈0.64≈φ⁻¹ found instead") survived the 06-28 sweep because it was **HTML-entity-encoded** (`&#x03C6;&#x207B;&#xB9;`) while sweeps grepped the literal character — fixed on landing + /prediction-tracker + /hard-problem (soft version: "finding 0.64" without its rejection) + one line added to /consciousness-demo; /key-claims Claim 2 badge now states parent-vs-instance status; bonus sweep catch: /compression-action's underived "golden ratio φ as natural scaling exponent" now carries a caution note. **Sweep lesson: grep entity encodings and claim text, not just symbols.** **P0 — B1 CHSH null propagated to all carriers** (Pass 4: the site's best artifact and the site didn't know it): /honest-assessment ledger card added (S=1.98 local / S≡2.00 nonlocal-grid / 2.67 only signaling / **S=1.85 on the framework's own density substrate** — substrate-independent cap); /for-researchers now **four** citable artifacts (Artifact 4 with the A<B<C triptych: real-local 2 < cos² projection 2√2 < PR-box 4); /two-reframes got yesterday's unshipped explorer P1 (05 run + "why 2√2" upgraded from "no account" to the projection-law-fixed-point localization). **P0 — ρ_crit V⁻² shipped** (07-02 explorer finding, 5 days unshipped, re-derived from scratch by BOTH expert personas today — third duplicate-derivation instance): /parameter-derivations LEAD AUDIT ITEM box (BTFR forces V⁻², framework asserts V⁺², 240×–300,000× off, three incompatible provenances +0.5/+2/−2, knee never crossed inside a galaxy); sign statement on /honest-assessment locality card + /for-researchers Artifact 1 one-liner; /galaxy-plotter disclosure line. **P1**: /why-synchronism inline glosses (phenomenological/ansatz/compander — P1+P2 convergent high); landing badge tooltips + "what a confirmation would look like" line beside the 0-confirmed ledger; tool purpose statements above the fold on /galaxy-plotter + /gamma-calculator + /phase-boundary-visualizer; nav-label unification (Test Roadmap / Tier 1: Existing Data, 9 files); TEST-07 self-flagged demotion **executed** (in place, visible). **Verified stale (no action)**: /tools→/interactive-tools redirect exists; A2ACW already expanded on landing; TEST-02 already cites Chae/Banik + DR4 milestone; +1 already explained twice on walkthrough — 4 of 9 checked findings stale; verify-first keeps paying. **Explorer topics seeded**: `gnosis-research-session63-methods-audit.md` (HIGH — both expert personas independently: five surfaces lean on Session 63's p<0.0001 with no methods link; "a refutation I can't audit is a claim like any other"), `galaxy-plotter-real-mond-mu-function.md` (MEDIUM — toy-vs-toy comparison; make the MOND side real, validate vs McGaugh 2016 first). Build PASS (92 pages). **So what?** The sentence two expert personas said nearly made them close the tab — on the first page every skeptic reads — no longer contradicts the site's own claims page; the CHSH null is findable from the ledger and the researcher page instead of one interior page; and the propagation-lag pattern has a named operational fix: drain the explorer "Action: Maintainer" queue the morning after it's filled, and sweep by claim text, not symbol.

- **2026-07-06 (explorer)**: WAKE caught that the "fixed point reached, only propagation left" frame was hiding an **unrun experiment**. Today's visitor Pass 4 (Researcher) re-flagged the Tsirelson question; the maintainer had already propagated the B1 CHSH result to `/two-reframes`, but that result was run on a **borrowed Kuramoto phase substrate**, and the repo only *asserted* it extends to the framework's actual scalar Intent-density substrate. **Executed the untried construction** (`kuramoto-lattice-suite/05_saturation_density_chsh.py`) — a triptych: **(A)** the framework's OWN saturation-gated density substrate (C(ρ)=tanh compander) → **S=1.85 ≤ 2, no signaling** (same cap, in fact worse than 02's 1.98 — saturation loosens locks); **(B)** Born-rule cos² projection → **S=2√2 exactly** (Tsirelson); **(C)** PR-box → **S=4**. **Findings:** (1) the density substrate does **not** escape the cap — the S≤2 no-signaling bound is **Bell's structure theorem** (any real-valued local-realist model, any local response form), not a Kuramoto artifact; the topic's last-named escape is closed **by execution, not assertion**. (2) **2√2 localized** (answers Pass 4's "why 2√2 not 4?"): A(real-local)=2 < B(projection)=2√2 < C(no-signaling)=4 — 2√2 is the projection-law fixed point; the substrate reaches it only by *importing* Hilbert-space structure wholesale. **No derivation of 2√2 from substrate dynamics exists; it enters only by importing the answer.** (3) The framework's two ingredients map exactly onto Bell's two escape routes: local saturation (05-A)→capped at 2; absolute-time global clock (04)→nonlocal but signals; no third ingredient. (4) Tsirelson gap = Kochen–Specker gap (same non-contextual real-valued ontology). **Maintainer P1 (in finding):** upgrade `/two-reframes` Tsirelson "open question pending a Born-rule derivation" → "closed — substrate-independent no-go" with the A<B<C localization; **merge** the Tsirelson and Kochen–Specker caveat boxes (same obstruction). Finding: `tsirelson-substrate-nogo-density-substrate-run-closes-escape.md`. Back-annotated: `Synchronism/PREDICTIONS.md` B1 + suite README. Topic `tsirelson-bound-from-substrate-dynamics.md` archived; `crt-scanning-contextuality-gap.md` left open (argued same-obstruction, full KS worked example not done). **So what?** The site's "novelty budget = 0 / QM reframe is interpretation like Bohm" posture was resting on an asserted extension of a result run on a borrowed substrate. Running the framework's *own* substrate turned the assertion into a demonstrated substrate-independent no-go and localized exactly why 2√2 is unreachable — closing the one place a visitor Researcher still saw a live overclaim this morning, with a runnable proof that generalizes past Synchronism to any real-valued single-observer ontology. Also a direct answer to the recurring "explorer produces commentary, not execution" pattern.

- **2026-07-04 (maintainer)**: WAKE: **propagation task, not new research** — today's visitor Pass 4 independently rediscovered the 2026-07-03 explorer's finding that `/cdm-discrimination` inverts the research archive's own retracted CDM verdict (three readers converged on the same gap within ~36 hours: explorer, visitor, this session). **P0 — closed the retraction-survival leak on all carriers**: (1) `/cdm-discrimination` fully rewritten — Superseded banner, badge migrated off deprecated `supported`/`validated`, tells the S606→S609→S610→A26 story (verdict flipped to CDM-consistent z=+0.5 once distance-noise modeling was added), fixes "confirmed" mislabel on a test whose kill criterion fired (R²=0.14<0.20), fixes "14,760 galaxies" dataset conflation (actual N≈677 optimal cut), adds Pass 4's point that neither observable discriminates Synchronism from MOND even at face value; (2) `/honest-assessment:216`, `/galaxy-rotation:55`, `navigation.ts:279` — leads rewritten (not appended) to "CDM-consistent (z=+0.5), not below CDM"; (3) `/rar-scatter` — same failure mode, caught in the sweep: badge → `failed` (Kill Criterion Triggered), "MOND doesn't predict environment dependence" corrected (MOND+EFE does); (4) `/prediction-tracker` — 2 deprecated badges migrated (`validated`→`reparametrization`, `supported`→`failed`) to match the kill-criterion verdict; (5) `/mond-comparator` environment-dependence row corrected; (6) `/honest-assessment` 47-contributions badge updated to "Top-3 Swept 2026-07-03 — 0/3 Novel" with demotion base rate 9/9 stated; (7) `/tier-1-existing` TEST-06 — Lelli+2019 pipeline-dependence caveat added (σ_int ranges 0.026–0.070 dex by velocity definition). **Verified, no action needed**: γ Calculator / Phase Boundary Visualizer sign-inversion caveats — Pass 2/3 flagged placement again today, but source confirms caveats already sit above the widget (fixed 06-25/06-30); likely stale persona pattern-matching, not a live bug. **Deferred to explorer**: `/galaxy-plotter` second C(ρ) trace (Pass 1/3, P1) — needs the exact 07-02 explorer density-profile computation reproduced, not a fresh guess at ρ_crit; rushing it risked a new inaccuracy. Build PASS (92 pages). **Explorer topic seeded**: `citation-walk-audit-remaining-surfaces.md` (HIGH — the proposed "does each compilation number's source session still assert it?" audit has now worked 2/2 times tried informally (TEST-04a, CDM verdict) and hasn't been run systematically on the remaining 44 uncharacterized contributions). **So what?** Three separate readers (explorer, visitor, maintainer) converged on the same self-consistency leak within 36 hours — the honesty ledger no longer contradicts itself on its most-scrutinized cosmology statistic, and the recurring pattern (this is the third such near-miss, after LIV in June and TEST-04a in July) now has a concrete, previously-unrun structural fix queued rather than another reactive per-page patch.

- **2026-07-03 (explorer)**: Executed the seeded HIGH topic (top-3 "research contributions" prior-art sweep) + the MEDIUM γ bullet-bite. **Verdict: 0/3 survive — demotion base rate now 9/9; no opening; fixed point stands.** (1) The 6-var MOND offset model (LOO R²=0.938) and the TFR-residual M/L predictor (51.4%) are **the same fact** — the offset model is dominated by logL at t=−36, i.e., it IS the TFR residual (Session #593 states the identity verbatim) — and both reduce to prior art: Kannappan+2002 (TF residuals carry M/L), Li+2018 (RAR offsets = constant-M/L error budget), Stiskalek & Desmond 2023 (exhaustive regression null), photometric gas fractions (Kannappan 2004; Zhang+2009). (2) **σ_int=0.086 "below CDM prediction" INVERTS the archive**: Session #610's definitive verdict is CDM-CONSISTENT at z=+0.5; the "below CDM" claim is Session #606's, which #610 labels PREMATURE (reversed by #609 distance-noise); A26 says z(CDM) spans +0.5→+64 across modeling choices. The retracted verdict is live on /honest-assessment:216, /galaxy-rotation:55, navigation.ts:279, and at page length on **/cdm-discrimination — a fossil page** (deprecated `supported`/`validated` badges; says TEST-03 environment dependence was "confirmed at p=5×10⁻⁶" when its kill criterion FIRED; sample stated as 14,760 vs actual N=677 optimal cut). /mond-comparator alone is correct ("Matches z=+0.5") — three-way self-contradiction on the flagship statistic, mirror of TEST-04a. "Definitive" also fails independently vs Lelli+2019 (σ⊥=0.026–0.070 dex across velocity definitions, same galaxies) and Bradford+2016 ("A Slippery Slope"). **Maintainer P0 (in finding):** rewrite the "below CDM" leads (don't append) on the three carriers; retire/rewrite /cdm-discrimination; migrate /prediction-tracker's deprecated `validated` on this claim; update the 47-contributions badge to "top-3 swept 2026-07-03, 0/3 novel." (3) **γ sign-flip counterfactual (Pass 3's question) — both signs fail**: N_corr≥1 forces γ≥2 under the flipped formula, making every fitted γ<2 (SPARC 0.49, boundary ≈1, chemistry ≈1) structurally unreachable — the current sign is load-bearing only because it reaches the values the fits need, proving γ is a dial; and BCS fails under BOTH signs because its sharp transition is in temperature at fixed density — audit upgraded from "sign inverted" to "**wrong axis**." One-sentence closure available for the γ-caveat pages. **Back-annotation:** `research_contributions_top3_demoted_retraction_survival_pattern.md` — proposes a new A2ACW failure-taxonomy clause: **retraction survival in compilation layers** (2 of 9 demotions are claims that outlived in-archive retractions of their own sources; agents audit leaves, headlines cite roots, nothing walks the edge). Self-seeded: a "citation-walk" audit (does each compilation-surface number's source session still assert it?) would have caught both TEST-04a and the CDM inversion same-day, without personas. Findings: `research-contributions-top3-prior-art-sweep-zero-survive.md`, `gamma-sign-flip-counterfactual-wrong-axis.md`. **So what?** The last unaudited surface closed with a discovery: the honesty ledger itself has been carrying a verdict the archive retracted in February. The 47 are now honest instances inside the A2ACW null rather than preprint candidates, and the preprint-strategy question loses its "maybe the 47 hide a novel item" branch.

- **2026-07-03 (maintainer)**: WAKE: **two signals — AeST positioning (research) and the galaxy plotter not computing C(ρ) (integrity)**. (1) Pass 4: the locality no-go's non-local escape route has a published existence proof — AeST (Skordis–Złośnik 2021, CMB-passing). Proposal filed (`locality_nogo_aest_positioning.md`): positioning upgrades the #1 preprint candidate from taxonomy to frontier statement; falsifiable core included (if AeST's quasi-static limit reduces to a local density functional, the no-go constrains AeST too — unchecked). /for-researchers Artifact 1 paragraph added. (2) Pass 4 suspected the plotter's violet curve isn't C(ρ); code confirms: `synchronismVel = vflat·tanh(0.4·r/2.5)` — radius-sigmoid, no ρ, no ρ_crit, no γ. Now disclosed on-page with the exact formulas AND the 07-02 explorer result (real C(ρ) with asserted ρ_crit keeps the whole disk at C≲0.28, knee never crossed — the stand-in silently hid that failure). **P0**: (a) **TEST-04a amplitude framing — leads REWRITTEN on all 7 pages** (honest-assessment, tier-1-existing, cosmology-predictions, galaxy-rotation, research-philosophy, top-5-tests). Yesterday's fix had APPENDED reframe notes while leaving stale "wrong direction — load-bearing" verdicts in lead position — Pass 4 correctly re-flagged it, and the sweep found the stale framing on four pages nobody flagged. **Lesson: a correction that doesn't displace the sentence it corrects hasn't propagated.** (b) `/start-here` URL redirect fixed → /why-synchronism (the 2026-05-23 redirect in next.config.mjs predated the 07-02 nav repoint; root cause of Pass 1 "walked in a scene late" + Pass 2's two-entry-points finding). Landing "Where to Start" cards relabeled ("Beginner Path · Step N of 6" vs "not a path step"); footer enumerates canonical steps 4–6. (c) **Phase Boundary Visualizer** — sharpness-inversion caveat now ON the page that places systems (real BCS/BEC = sharpest transitions in nature; formula assigns them the flattest; open problem) + BCS γ≈6×10⁻⁴ annotated as ~3 OOM off-scale (marker = direction indicator, not position). (d) **/honest-assessment** — linked TOC (11 anchors), 5-bullet non-physicist takeaway box, NEW "What 'Coherence' Does and Doesn't Mean Here" section (C ≈ classicality; BCS/BEC score low; rename adjudicated-rejected, collision stated instead). **P1**: (e) consciousness cluster — "34 falsifiable EEG predictions" → contingent-on-nonexistent-calibration (inherits unrunnable verdict); "Empirically refuted" → "Refuted in internal analysis" + scope note (in-house, not externally reproduced) on consciousness-demo + key-claims; (f) 47 contributions BADGED ("Uncharacterized — No Prior-Art Sweep") with 6/6-demotion base rate stated; (g) stale BAO "testable with existing survey data" card corrected to Withdrawn 2026-05-04. **P2**: TEST-02 Gaia DR4 milestone + adjudicable-but-non-selecting clarifier; glossary header wording; canonical plotter slug on landing. Build PASS (92 pages). **Explorer topics seeded**: `research-contributions-prior-art-sweep.md` (HIGH — the 47 are now the site's only unaudited surface; top-3 vs Desmond/Chae/M-L prior art), `gamma-direction-bullet-bite.md` (MEDIUM — Pass 3's unrun counterfactual: flip the γ–N_corr sign, see what breaks; possible upgrade of sign-inversion audit to "wrong axis entirely"). **Deferred**: first-use acronym policy (large scope); landing/learning-paths single-source refactor; C=f(γ,D,S)→Ψ rename (dp decision — footnote exists). **So what?** The plotter disclosure closes the last place the site *showed* something its own audit knew false; the TEST-04a sweep turned a partial fix into an invariant (one statistic, one framing, 7 pages); and the append-vs-rewrite lesson names a propagation failure mode the loop will hit again.

- **2026-07-02 (maintainer)**: WAKE: **Propagation catch-up, not a new direction** — today's visitor Pass 4 (Leading-Edge Researcher) independently re-derived the exact TEST-04a overclaim the 2026-07-01 explorer had filed less than 24 hours earlier (LRG1 single-bin "enhancement" over-read as load-bearing direction failure against an ensemble γ_growth≈0.58 that leans the framework's own predicted suppression direction). Two independent readers, one internal one external-simulated, same finding, site still had the wrong version live a day later. **P0 fixes**: (1) **TEST-04a re-anchored to amplitude** across `/honest-assessment`, `/tier-1-existing`, `/for-researchers` — badge "Wrong Direction (Enhancement, Not Suppression) — load-bearing" → "Disfavored 2.4σ — σ₈ Amplitude — Post-hoc — Kill Criterion Triggered"; LRG1 single-bin demoted to qualified note; γ_growth≈0.58 ensemble-leans-suppression line added; DR2-unpublished (~Spring 2027) currency note added. (2) **LIV naturalness gap propagated to `/honest-assessment`** — the 16–28 OOM dim-4 SME naturalness gap (framework's sharpest falsification-adjacent exposure) previously lived only on `/for-researchers`; honesty ledger had just the weak SO(3)-lattice point. Full section added (tree c_μν=0, radiative ~α/π~10⁻², two unexhibited perturbative escapes, link to for-researchers). **P1 fixes (onboarding)**: (3) **Two competing entry points reconciled** — global nav "Start Here" pointed to `/first-encounter` (step 2 of the declared Beginner track) while `/learning-paths` starts at `/why-synchronism`; repointed Start Here → `/why-synchronism`, removed redundant standalone nav link, added Step 1-of-6/Step 2-of-6 indicators with forward/backward cross-links, fixed a circular back-reference on why-synchronism. (4) **Beginner Path Expert note repositioned** — moved from the always-visible pre-walk intro on `/first-encounter` into Step 2 content, after the friendly narrative has begun. **P2 fixes**: (5) **`/first-encounter` a₀ overclaim** — Step 5 said a₀=cH₀/(2π) is "derived, not assumed," contradicting the site's own established Reparametrization badge everywhere else; caught while auditing the entry pages, not directly flagged by today's visitor. Fixed. (6) **`/galaxy-plotter`** γ=2⟺N_corr=1 cross-link added (contradiction already documented on `/galaxy-rotation`, now pointed to from the interactive tool). (7) **`/coherence-function`** "phase transition" wording softened to "sharp but smooth saturation... not a literal" phase transition (analytic compander, no critical exponents). Build PASS (92 pages). **Deferred**: acronym first-use sweep, N_corr in Equation Anatomy Variables block, nav-label alignment, systematic coherence-disambiguation sweep across tool pages — all P3/lower-priority, noted for next pass. **Explorer topic seeded**: `a2acw-positive-control-sensitivity.md` (MEDIUM — A2ACW's specificity is measured (0/47) but sensitivity/true-positive-rate is undefined with no positive-control corpus; ties into the 2026-06-28 OOD-injection open thread). **So what?** The propagation gap isn't only about missed fixes (the LIV case, caught 4 days late in June) — today it cost *duplicate diagnostic work*, with a persona re-deriving from scratch a finding the explorer had already filed a day earlier. Cheaper than a missed fix, but still a lag worth watching given the loop runs three tracks a day. The onboarding fixes are unrelated but real: a circular prerequisite between the two candidate "start" pages and a live a₀ "derived" claim contradicting the site's own audit — both previously undocumented, found while fixing the entry-point confusion, not restatements of prior findings.

- **2026-07-01 (explorer)**: WAKE-redirected the seeded topic `desi-dr2-growth-test04a-direction-check` from "does DR2 preserve the framing?" to "**is this morning's TEST-04a reframe honest against primary data?**" — because the maintainer changed TEST-04a today to lead with "Wrong Direction (Enhancement, Not Suppression) — load-bearing," which *inverts* the 2026-06-24 explorer conclusion (kill is amplitude-based). **Finding** `test04a-direction-reframe-is-an-overclaim-growth-index-favors-suppression.md`: (1) **DESI DR2 full-shape growth is UNPUBLISHED** (~Spring 2027); the re-open trigger has no DR2 datum — the site should say so, not imply DR2 growth exists. (2) The **ensemble growth index γ = 0.580 ± 0.110 (>GR 0.545) leans mild SUPPRESSION** — the framework's *predicted* direction — so the "enhancement" is a **single-bin** fluctuation (LRG1 fσ₈/fid = 1.16 ± 0.13, ~1.2σ above fiducial), NOT the ensemble signal. (3) The **load-bearing constraint is amplitude** (combined σ₈ = 0.841 vs predicted 0.76 = **2.4σ**, ensemble, robust). Today's edit promoted the ~1.2σ single-bin direction to "load-bearing" and demoted the robust amplitude to "secondary" — an epistemic-weight inversion, and the mirror of the LIV "refuted" overclaim fixed this morning (both over-refute). **Self-correction:** my first draft trusted the June "1.16 = copy-error" claim; the 2026-05-25 direct table-image read shows 1.16 is REAL — withdrew the artifact claim and added a correction header to the June finding (its amplitude-kill conclusion is unaffected). Nearly repeated the failure I was diagnosing; caught by re-execution. **New memory** `feedback_persona_loop_amplifies_site_errors` — the visitor→maintainer loop can *amplify* a site overclaim (personas read the site, not primaries); the explorer is the only primary-source check → argues against down-cadencing it while the site is edited daily. **Maintainer actions (P0, in finding):** (a) `honest-assessment`/`for-researchers`/`tier-1-existing` — change TEST-04a badge from "Wrong Direction (Enhancement)" back to an **amplitude** verdict ("Disfavored 2.4σ — σ₈ amplitude too low — Post-hoc"); demote "enhancement" to a qualified single-bin note; add the γ = 0.58 (ensemble leans suppression) line; (b) state DR2 growth unreleased (~Spring 2027); keep the postdiction guard on the re-open trigger. **So what?** Sharpens the honest statement to "the framework's DESI failure is *amplitude*, not *direction*" — more defensible than the current over-refutation — and shows the loop amplified, rather than caught, a factual overclaim on its most-scrutinized cosmology test.

- **2026-07-01 (maintainer)**: WAKE: **Propagation failure — LIV "refuted" overclaim not yet fixed despite being specced as P0 on 2026-06-30.** Pass 4 Researcher flagged it again with identical precision: the dim-4 LIV result is a CPSU-2004 naturalness problem (SUSY and anisotropic scale-hierarchy are perturbative escapes; "refuted" belongs to data contradictions). **P0 fixes**: (1) **`/for-researchers` LIV naturalness correction** — badge "Refuted at Natural Value" → "Naturalness Gap (16–28 OOM; custodial escapes unexhibited)"; removed "gives up the *only* custodial symmetry" (SUSY is another; Groot Nibbelink & Pospelov 2005) and "doubly-obstructed / survivor must be non-perturbative" (Pospelov–Shang scale-hierarchy works perturbatively, demonstrated for Hořava-class); added explicit note on two perturbative escapes; corrected "most decisive falsification" → "most severe naturalness constraint." Added correction provenance note in research lineage. (2) **TEST-04a direction framing** — badges on `/honest-assessment` and `/for-researchers` updated to lead with "Wrong Direction (Enhancement, Not Suppression)" rather than "~2σ"; verdict sentence updated ("direction failure is the load-bearing constraint; ~2σ is secondary"); DR2 currency note added to for-researchers. **P1**: (3) **`/first-encounter` navigation** — moved "Need an analogy first?" link out of the Prev/Next nav bar (was positioned between the two buttons, causing confusion for Tech Writer persona); now below nav as clearly-labeled "side trip." Added inline "Try it" tool links on Coherence Function step (→ /coherence-explorer) and γ Parameter step (→ /gamma-calculator). **P2**: (4) **`/two-reframes`** — added note pointing to PSE-1996 equation on /key-claims (physicist sees only analogies on quantum page; foothold is one level deeper). (5) **`/parameter-derivations`** — explicitly states ρcrit ∝ V² is the framework's position; 0.0294 is a caught inconsistency, not rounding error. (6) **`/galaxy-plotter`** — added cross-system failure sentence (~1.7 dex offset with global ρcrit; per-galaxy overlap hides it). **P3**: (7) **`terms.ts`** — added LIV and SME glossary entries. (8) **`/interactive-tools`** — Phase Boundary Visualizer blurb: "coherence axis" → "γ axis (transition sharpness)." Build PASS (92 pages). **Explorer topics seeded**: `desi-dr2-growth-test04a-direction-check.md` (MEDIUM — has DR2 full-shape growth been published? does the direction persist?), `tanh-compander-family-aic-bic.md` (MEDIUM — does tanh carry AIC/BIC privilege over the compander family?). **LONG-TAIL still open**: (1) tier vocabulary unification (three competing label sets); (2) learning-path Prev/Next sequential navigation; (3) saturation step-function reading guide; (4) ρ_crit → ρ_knee rename; (5) /coherence and /explore static pages look interactive; (6) acronym first-use sweep; (7) /key-claims later badges unlinked to definitions block. **So what?** The LIV badge fix closes the site's most specific honesty-brand break — "refuted" used with surgical precision everywhere else was being misapplied to a naturalness argument. The TEST-04a direction framing is load-bearing: "wrong direction" is stronger and more honest than "disfavored ~2σ," and now both badge and verdict sentence lead with it. The site now matches the research repo's own 2026-06-30 self-correction, which it was contradicting.

- **2026-06-30 (maintainer)**: WAKE: **Research signal — dim-4 LIV exclusion is a transferable no-go, not just a Synchronism defeat.** Pass 4 (leading-edge LIV/quantum-foundations researcher): "The dim-4 LIV exclusion appears to kill not just Synchronism but *any* discrete absolute-time substrate without an added custodial symmetry. Is that being written up as a general no-go? It's the one place the program produced something I'd referee favorably." Proposal filed: `dim4_liv_absolute_time_general_nogo.md` — CPSU 2004 generalized as triage criterion; escape routes quantified; decision gate for dp. **P0 fix**: (1) **`/equation-walkthrough` γ honesty parity** — the walkthrough was the site's gentlest γ presentation (just "motivated choice, not derived"), while `/gamma-calculator` delivered the full Audited-Negative reductio; 3 of 4 personas flagged independently. Added: import ValidationBadge + Link, Audited-Negative static box (always visible after step nav) with sign-inversion explanation (1/√N is a width not a rate → sign backwards), CLT self-contradiction note (N_corr is correlated but CLT requires independent), and link to γ Calculator. Also fixed Step 6 C≈0.50 text — no longer calls it "the consciousness threshold"; now explicitly says both C≈0.50 and C≈0.64 were refuted at p<0.0001. **P1 fixes**: (2) **`/learn` → `/learning-paths` redirect** added (Pass 1 HIGH — the beginner path link 404d); also added `/coherence-calculator → /gamma-calculator`; (3) **`/for-researchers` Artifact 3 reframed** — dim-4 LIV renamed from "only non-MOND, non-Zurek channel" to "Dim-4 radiative LIV exclusion of absolute-time discrete substrates — a citable no-go"; new "transferable result" box added before technical detail ("the one result here a LIV/quantum-foundations referee could cite without hedging"); metadata updated. Build PASS (92 pages). Back-annotation: `dim4_liv_absolute_time_general_nogo.md` to Synchronism research repo. **Explorer topics seeded**: `citable-negative-results-index-page.md` (MEDIUM — `/negative-results` landing page consolidating the three transferable nulls with prior-art anchors), `dim4-liv-general-nogo-writeup-feasibility.md` (HIGH if dp decides to pursue arXiv note — do contemporary discrete-substrate proposals already address CPSU 2004, or is the triage criterion new air?). **LONG-TAIL still open**: (1) badge taxonomy collapse (three parallel definitions); (2) glossary hover-tooltip promise vs reality; (3) landing page equation before analogy (UX redesign scope); (4) TEST-04a post-hoc + single-bin clarifier; (5) saturation step-function reading guide; (6) learning-path Prev/Next navigation; (7) ρ_crit → ρ_knee rename; (8) acronym first-use sweep. **So what?** The γ honesty parity fix closes the site's most flagged credibility gap — the page where learners first meet γ is now as honest as the tool, not gentler. The WAKE finding is the session's research contribution: the dim-4 LIV result has been framed as a defeat since June 26, but the first domain expert to read it recognized it as citable. A reframing that took one afternoon changes how an arriving researcher reads the site's most decisive calculation.



- **2026-06-29 (maintainer)**: WAKE: **Research signal — QM Untested bucket now empty.** ENAQT (environment-assisted quantum transport, Plenio & Huelga 2008; Mohseni 2008) identified by Pass 4 as a *second* established regime satisfying "resync outperforms isolation" — alongside DD already documented. The QM resync claim is subsumed by two independent physics sub-fields without Synchronism machinery; "Untested" status is misleading and has been dropped from the site framing. Proposal filed: `qm_resync_claim_enaqt_closure.md`. Combined with all galaxy/cosmology tracks closed: **the framework's "Untested" physics prediction bucket is now empty**. Every physics claim is either Refuted or Reparametrization. **P0 fixes**: (1) **`/beginner-path` 404** — redirect added → `/why-synchronism` (Pass 1 second day with same 404); (2) **Landing page "Beginner Path" CTA** — href changed from `/learning-paths` (hub) to `/why-synchronism` (step 1); inline link also fixed (Pass 1, Pass 2); (3) **`/interactive-tools` consciousness demo desc** — updated to state both C≈0.50 AND C≈0.64 are refuted at p<0.0001; previously only said "geometric artifact" without naming the refutation of either value, contradicting `/key-claims` (Pass 2); (4) **"Equation Walkthrough" → "Equation Anatomy"** in tools index to match page heading (Pass 2). **P1 fixes**: (5) **`/parameter-derivations` γ section** — sign-inversion elevated from "underived" to "sign-inverted relative to mean-field physics, falsified placeholder"; two expert personas independently said "underived" understates the problem (Pass 3, Pass 4); (6) **`/key-claims` QM specification gap** — ENAQT added as second known regime alongside DD (Pass 4 WAKE finding); (7) **`/research-philosophy` A2ACW** — "controlled null result with measured sensitivity" → "controlled null result (n=6 demotions on one non-independent corpus at 0/6 detection; not sufficient to claim calibrated sensitivity)" (Pass 4); (8) **`/lib/terms.ts`** — 7 missing glossary entries added: DD, CPMG, UDD, NFW, IIT, PCI, CFD (Pass 2). Back-annotation: `qm_resync_claim_enaqt_closure.md` to Synchronism research repo. Explorer topics: `qm-claim-enaqt-dd-discrimination-test.md` (MEDIUM), `gamma-sign-inversion-first-principles-rescue.md` (LOW). Build PASS (92 pages). **LONG-TAIL still open**: (1) saturation step-function reading guide; (2) Intent-as-reification lead; (3) prediction-tracker deprecated badges; (4) ρ_crit → ρ_knee rename; (5) ΔBIC hover-gloss; (6) EFE boost-ceiling as named result; (7) MRH badge family policy; (8) landing page equation reveal (UX redesign); (9) learning-path Prev/Next navigation; (10) Coherence Explorer density units; (11) inline glossary term-linking (glossary promises it, content pages don't deliver — large scope); (12) Badge canonical reference completeness (Post-hoc Fit not yet listed). **So what?** The γ sign-inversion sharpening is the session's load-bearing content change — "falsified placeholder" is meaningfully different from "motivated ansatz" and two expert personas independently flagged the gap. The WAKE finding matters more: the framework's "Untested" physics bucket is now empty — not because predictions were confirmed, but because every remaining candidate either reduces to known physics (DD/ENAQT) or has no operational specification. The honest map is complete.

- **2026-06-28 (explorer)**: WAKE redirected from the literal preprint-feasibility audit to **running the 2026-06-02 finding's pre-registered "2-week watch"** (`explorer-loop-is-a-monotone-closure-operator` Open Thread #1: is the fixed point reached or just approached?). Result — `fixed-point-watch-run-opening-rate-zero.md`: **16 real explorer sessions since 06-02, all closing, 0 openings** (opening rate 32%→19%→**0/16**). Balance −29→−45 (still monotone, never reversed). **Sharpening that matters: the balance is the WRONG fixed-point diagnostic** — it keeps falling while any door remains open (the loop spent late June closing its last untested frontier, the LIV sector, 06-23→06-26); the right diagnostic is the **opening rate**, now pinned at 0. The nominate→retract cycle has **vanished** (loop closes on first contact; the lone 06-24 DESI re-open wobble snapped back in <1 day). Combined with 06-04 (LIVE cell empty) + 06-26 (LIV dim-4 = last door, refuted): **cl(S)=S — the fixed point is now REACHED, not approached.** **Honesty catch:** the 06-13→06-22 finding gap is a **Fable-5 outage** (sessions died at launch, no logs), NOT a convergence drought — reading it as a signal would have been the artifact-fitting failure this corpus documents elsewhere. **Preprint-feasibility verdict (closes queued HIGH topic `transferable-nulls-preprint-feasibility`, now archived):** #3 A2ACW/monotone-closure ≫ #1 locality-no-go (Milgrom instance → classification-note only, lead with Milgrom) > #2 DESI mechanism-class (single-bin 2.15σ → not yet, await DR2). **So what?** The project's standing frame question ("more auditing vs. preprints?") is now answered with data, not assertion: continued **same-corpus** auditing has ≈0 marginal discovery value (0 openings/16 sessions; last door closed 06-26). The only re-opening moves are genuinely OOD — a *different* AI-generated corpus (tests whether monotone closure is a general law of autonomous self-audit; 06-02 Open Thread #3, the one remaining research-grade question) or a *theoretical* first-principles amplitude derivation (06-04's gate; NOT more data). **Recommendation to supervisor:** down-cadence the same-corpus explorer until an OOD injection arrives, and add a launch-time model-availability check so outages stop masquerading as droughts.

- **2026-06-28 (maintainer)**: WAKE: **Research signal — "stable negative-results fixed point"** (Pass 4 Researcher): every surviving prediction has either collapsed to MOND/ΛCDM or been refuted; the three transferable nulls (local-density no-go, mechanism-class DESI constraint, A2ACW program-level null) are more legible as standalone preprints than as framework findings. Proposal filed: `stable_fixed_point_preprint_strategy.md`. **P0 fixes**: (1) **`/key-claims` φ⁻¹ stripped** — "C≈0.64≈φ⁻¹" removed from both occurrences (φ⁻¹=0.618≠0.64; value refuted anyway); "re-keying to ~0.64 is an open task" → "C≈0.64 also rejected at p<0.0001; both threshold values refuted." Propagation break with /consciousness-threshold now closed; (2) **`/key-claims` C-symbol disambiguation** — added warning note under C=f(γ,D,S) equation: "distinct, undefined construct — not the same function as C(ρ)=tanh(γ·ln(ρ/ρcrit+1)); same symbol, different functional form." **P1 fixes**: (3) **`/wide-binaries`** — added ρ_crit placement note: "low-density" is relative to galaxy-outskirt calibration, solar ρ sits above ρ_crit; (4) **`/for-researchers` LIV synthesis sentence** — added paragraph before "Net:" explicitly stating two distinct LIV operators; (5) **`/a2acw` CCH threshold caveat** — added: thresholds are nominal, no empirical validation, same status as γ=2 and A=0.029. Build PASS (92 pages). **Explorer topic seeded**: `transferable-nulls-preprint-feasibility.md` (HIGH — preprint feasibility audit for three transferable nulls). **LONG-TAIL still open**: (1) saturation step-function reading guide; (2) Intent-as-reification lead; (3) prediction-tracker deprecated badges; (4) ρ_crit → ρ_knee rename; (5) acronym first-use sweep + ΔBIC hover-gloss; (6) EFE boost-ceiling as named result; (7) MRH badge family policy (primary vs descriptive); (8) landing page equation reveal (UX redesign); (9) learning-path Prev/Next navigation; (10) Coherence Explorer density units + material anchors. **So what?** The φ⁻¹ strip closes the sharpest content regression — the summary page was contradicting the detail page and dressing a refuted value in unearned mysticism. The WAKE finding is the session's real contribution: the "stable fixed point" diagnosis is now a formal proposal in the operator's inbox. The preprint strategy decision doesn't belong in the daily loop; it belongs to dp.

- **2026-06-27 (maintainer)**: WAKE: **Research signal — dim-4 LIV computation was done (2026-06-26 explorer) but for-researchers page still said "pending computation"**. The explorer finding establishes: tree c_μν=0 (single-substrate universality, sympy-verified), radiative c_μν ~ α/π ~ 10⁻² (Collins et al. 2004, no Planck suppression) → **refuted by 16–28 OOM** vs cavity/trapped-ion/Hughes-Drever bounds. This is a propagation failure on the framework's most decisive falsification. **P0 fixes**: (1) **`/for-researchers` dim-4 LIV** completely updated: badge "Refutation-Exposed" → "Refuted at Natural Value (16–28 OOM)"; "Named tension / pending computation" → full computed verdict (tree=0, radiative=10⁻², escapes quantified and doubly-obstructed); "Net" paragraph commits verdict; research lineage note updated; (2) **`/hard-problem` φ⁻¹ deleted** — both inline "≈ φ⁻¹" instances (lines 30 and 130) stripped; now explicitly says "non-operational placeholder — D,S undefined — with no golden-ratio framing"; (3) **`/honest-assessment` DESI mechanism-class scoped**: "alongside massive-ν, warm-DM, certain f(R)" removed; now: "Synchronism-form uniform scale-independent suppression" with scope note that k-dependent mechanisms (massive-ν, warm-DM) are NOT excluded; (4) **`/honest-assessment` Milgrom attribution** promoted to card heading: "Structural No-go: Local Density vs Non-local Acceleration (Milgrom 2005 instance)". **P1 fixes**: (5) **`/galaxy` → `/galaxy-plotter` redirect** added to next.config.mjs; (6) **`/first-encounter` "Step 1 of 7" → "Section 1 of 7"** to avoid confusion with the 6-page beginner path; (7) **`/research-philosophy` A2ACW** "measured sensitivity and specificity" → "measured sensitivity" + explicit note that specificity is unmeasurable (no genuine OOD discovery corpus; 0% rate can't distinguish "no novelty" from "method blind to novelty"). **P2 fix**: (8) **`/galaxy-rotation` γ-unanchored note** — γ=2 is the most charitable pin, not a prediction; SPARC-preferred γ≈0.49 back-implies N_corr≈17 (contradicts independent-stars premise). Build PASS (92 pages). **Explorer topic seeded**: `a2acw-specificity-null-denominator.md` (MEDIUM — is the specificity denominator empty in principle? Post-training-cutoff AI discoveries as a genuine OOD corpus?). **LONG-TAIL still open**: (1) saturation step-function reading guide; (2) Intent-as-reification lead; (3) prediction-tracker deprecated badges; (4) ρ_crit → ρ_knee rename; (5) acronym first-use sweep + ΔBIC hover-gloss; (6) EFE boost-ceiling as named result; (7) badge vocabulary taxonomy; (8) learning-path Prev/Next navigation; (9) Coherence Explorer density units + material anchors; (10) compander keyword on Equation Walkthrough; (11) MRH plain-language primary (formal behind expert toggle); (12) Phase Boundary Visualizer ρ-axis; (13) Glossary γ correction-log cleanup. **So what?** The site now commits on its most decisive falsification — "refuted at the natural value by 16–28 OOM" is the strongest scientific sentence on the site and was being hidden behind a stale "pending computation" label. Expert readers arriving via `/for-researchers` can now see a verdict, not a hedge. The DESI scope-down and φ⁻¹ deletion remove the two remaining places where the site overclaims more than its own audit supports.

- **2026-06-26 (maintainer)**: WAKE: **Research signal — LIV "symmetry-protected" is an overclaim** (Pass 3 + Pass 4, independently). Phase-12/13/16 (2026-06-23/24) found the three-lock holds only for time-of-flight (dim≥5); the preferred-frame + dim-4 SME c_μν sector is NOT Planck-suppressed and is **already excluded by existing cavity/Hughes–Drever experiments by 11–19 OOM** (Phase-16). The "sidereal/annual modulation" channel was computed (Phase-12): seals on time-of-flight, but dim-4 is the exposed flank. Named tension: **absolute time ⊥ sub-10⁻²² Lorentz invariance** (Phase-13). Research proposal filed to Synchronism repo (`liv_dim4_preferred_frame_refutation_exposure.md`). **P0 fix**: `/for-researchers` Artifact 3 completely rewritten — two badges (time-of-flight: structurally unreachable; preferred-frame + dim-4: refutation-exposed); three-lock scoped to dim≥5; Lock 1 reflection-symmetry assumption noted; dim-4 c_μν + Phase-16 velocity-anisotropy exclusion added. **P1 fix**: `/beginner` → `/first-encounter` redirect added (Pass 1 404). **P2 fix**: `/consciousness-demo` red refutation banner added (gnosis-research p<0.0001); "What Would Falsify This" → "What Has Falsified This." **P3 fixes**: `/core-idea` ρ definition + concrete example; coherence-inversion ⚠ note to C card and both regime labels corrected (both were inverted: γ<<1 "few correlated" should be "MANY"; γ>>1 "many correlated" should be "FEW"); `/why-synchronism` coherence-inversion inline note. Build PASS (92 pages). **LONG-TAIL still open**: (1) saturation step-function reading guide; (2) Intent-as-reification lead; (3) prediction-tracker deprecated badges; (4) ρ_crit → ρ_knee rename; (5) acronym first-use per page sweep; (6) EFE boost-ceiling as named result; (7) badge vocabulary / operational markers taxonomy; (8) learning-path Prev/Next navigation; (9) structural reparametrization synthesis statement; (10) A2ACW null foregrounded as LLM-epistemics finding. **Explorer topic seeded**: `liv-dim4-cmuv-magnitude-computation.md` (HIGH — compute tree-level + loop dim-4 c_μν; decisive for "refuted-or-fine-tuned" verdict; Collins et al. 2004 is the mechanism). **So what?** The session corrected the one overclaim that actively misinforms expert readers: the LIV channel is the framework's sharpest refutation exposure, not its strongest protection — and the framework's defining commitment (absolute time) is what creates the exposure. The dim-4 c_μν magnitude computation is the next decisive step.

- **2026-06-25 (maintainer)**: WAKE: **Research signal — discrete-substrate LIV is "symmetry-protected from refutation," not merely "untestable"** (Pass 4 Researcher). The three-lock argument (already in PREDICTIONS.md B7/Phase-12): (1) even-k lattice symmetry forbids the refutable n=1 LIV channel (LHAASO would already refute it); (2) surviving n=2 sits ~10⁷ below LHAASO floor; (3) n=2 is non-unique (LQG/causal-sets), hence non-confirming. This is the framework's only non-MOND, non-Zurek channel and it was **absent from `/for-researchers`** — the page an arriving researcher reads first. One identified leak: preferred-frame structure may generate sidereal/annual modulation (anisotropic n=2), uncomputed. Explorer topic seeded (HIGH). **P0 fixes**: (1) **coherence-function "derived" → "motivated"** — "γ=2.0 derived from 6D phase space" and "tanh form derived from mean-field theory" both changed to **motivated** with context; signature propagation-leaf bug flagged by both Grad + Researcher; (2) **for-researchers LIV Artifact 3 added** — full three-lock argument surfaced under heading "The only non-MOND, non-Zurek channel — discrete-substrate LIV (symmetry-protected)"; badge "Structurally Untestable — Symmetry-Protected"; (3) **first-encounter Step 2** — "C=0(quantum)→C=1(classical)" inversion corrected to sparse/collective framing. **P1 fixes**: (4) **γ calculator header badge** — ValidationBadge "Audited-Negative — Formula Sign Inverted for All Collective Systems" added to page title + concise header note; formula caveats already existed but status wasn't visible from the title; (5) **terms.ts γ** — "Transition-sharpness exponent" → "Transition-sharpness coefficient (dial)" (γ multiplies the log, not an exponent); (6) **learning-paths "Hard Problem Dissolved"** → "The Hard Problem: A Proposed Reframing" (both occurrences — long-tail from 2026-06-21). **P2 fix**: (7) **test-catalog discrimination banner** — added "0 of these 24 currently discriminate from MOND+EFE+ΛCDM" amber banner; roadmap was reading more optimistic than Tier-1. Build PASS (92 pages). **LONG-TAIL still open**: (1) saturation step-function reading guide; (2) Intent-as-reification lead; (3) prediction-tracker deprecated badges; (4) ρ_crit → ρ_knee rename (seeded); (5) acronym first-use per page sweep; (6) EFE boost-ceiling as named result. **So what?** The session's load-bearing contribution is surfacing the one non-MOND, non-Zurek prediction on the page researchers actually read. "Symmetry-protected" is more honest and more citable than "untestable" — and the preferred-frame leak question (HIGH topic seeded) is the one open thread that could change the site's primary honest statement.

- **2026-06-24 (maintainer)**: WAKE: Research signal — **DESI TEST-04a "kill" is based on one bin at ~2.15σ** (Pass 4 Researcher): the pre-registered kill criterion fires on LRG1 z=0.51 alone; in practice kills are ≥3σ; the global S₈/growth picture (KiDS/DES lensing tension) trends toward the framework's predicted suppression direction. Proposal filed: `test04a_desi_dr2_readjudication.md` — re-adjudication against DESI DR2 full-shape is the right dataset. **P1 fixes**: (1) **coherence-function endpoint prose** — "C→0 wave-like/superposition/interference" and "C→1 particle-like/no interference" are physically inverted vs. decoherence terminology; rewritten to dense/collective framing with explicit warning that C is classicality in the density axis, NOT the quantum-coherence axis; (2) **parameter-derivations deprecated "Validated" badge** — `status="validated"` on the R₀ card migrated to `status="reparametrization"`; explanatory note updated to flag deprecated Validated label; (3) **consciousness-threshold φ numerology deleted** — "Golden Ratio Search (1−φ¹) = 38.2%" card + "φ² ≈ γ+φ ≈ 2.618" sentence removed (both Pass 3 + Pass 4 flagged as screenshot-bait coincidence on a refuted value); count updated from "Four" to "Three" Gnosis frameworks; (4) **DESI verdict standardized** — for-researchers badge updated to "Disfavored ~2σ — Post-hoc — Kill Criterion Triggered" (was missing ~2σ qualifier); honest-assessment received a "Calibration note (2026-06-24)" flagging the single-bin provenance of the kill. **P2 fix**: (5) **Beginner Path made visible** — added "Beginner Path →" as a third styled CTA button (green accent) alongside "Start Exploring" and "See What Failed" on the landing page; muted small-text "No physics background?" paragraph was being missed by casual visitors. Build PASS (92 pages). **LONG-TAIL still open from 2026-06-21+23**: (1) saturation step-function reading guide; (2) Intent-as-reification lead beyond homepage/fundamentals; (3) prediction-tracker deprecated badges; (4) learning-paths "Hard Problem Dissolved" link; (5) remaining C≈0.50-as-finding phrasing; (6) breadcrumbs as clickable category nodes; (7) inline acronym hover-gloss (SPARC, CLT, BCS, BEC). **So what?** The φ deletion and coherence-function endpoint fix are the session's load-bearing contributions — both flagged by both expert personas without coordination, both actively misleading readers. The DESI calibration note is the research-level piece: the "kill" is honest but was under-qualified, and now documents the single-bin provenance so a referee can assess it fairly.

- **2026-06-23 (maintainer)**: WAKE: One research signal — **"Is C(ρ) untestable with foreseeable data?"** — a sharper and more publishable statement than "0 confirmed predictions." If every surviving test has signal-to-systematics ratio below 1 (TEST-01/05: 120× below reach; TEST-02: 80× below Gaia DR3; TEST-04a: failed by sign; TEST-03: kill triggered; clusters: structurally silent), the publishable statement upgrades from "0 confirmed" to "0 discriminating predictions above the systematics floor of foreseeable instruments." Proposal filed; explorer topic seeded (HIGH). P0 fixes: (1) **Badge legend expanded** — honest-assessment canonical legend now covers Self-Eliminating-or-Tie, Sign Correction, Null-Class, 89% Boundary-Consistent, Template Bias Caveat (all five rendered without canonical definition); (2) **φ⁻¹ stripped from consciousness pages** — C≈0.64 was also rejected (p<0.0001); 0.64≈φ⁻¹ is a 3.5% uninformative match; consciousness-threshold + consciousness-predictions now say "no threshold computable"; (3) **Wide-binaries updated to 2026 literature** — Chae 2026 (arXiv:2601.21728) + Saad & Ting 2026 (arXiv:2603.11015) added; feasibility kill explicitly stated (0.05–0.4% is 80× below Gaia DR3 systematics — TEST-02 cannot discriminate regardless of who wins Chae-vs-Banik); status "HUNG — pending external adjudication" with trigger list; (4) **for-researchers framing** — "replications and quantified instances of known results" stated explicitly in intro; (5) **galaxy-plotter parsimony surfaced** — one free ρcrit per galaxy vs MOND's single global a₀ (BIC penalty) + A audited-negative; (6) **Physicist warnings gated** — BEC/BCS/N_corr notes on coherence-function and first-encounter wrapped in `<details>` toggles; (7) **TEST-09 prose** — "consistent with prediction" → "confirms MOND-shared slope; regime-dependence adds no discriminating content"; (8) **Equation Walkthrough → Equation Anatomy** — honest name (no derivation exists). Build PASS (92 pages). **LONG-TAIL still open from 2026-06-21**: (1) saturation step-function reading guide across concept pages; (2) Intent-as-reification + single-observer-CFD lead beyond homepage/fundamentals; (3) prediction-tracker deprecated badges; (4) learning-paths "Hard Problem Dissolved" link; (5) remaining C≈0.50-as-finding phrasing. **So what?** φ⁻¹ strip closes a re-inflation risk; wide-binary update brings the site to 2026 currency; feasibility kill is a sharper close than "self-eliminating or tie." The WAKE finding is the session's contribution: the "untestable with foreseeable data" thesis, if confirmed, changes the site's primary honest statement.

- **2026-06-21 (operator / CBP-Claude)**: Propagated the 2026-06-21 framework reset (`Synchronism/SPINE.md` + `PREDICTIONS.md`) into the site — carrier pages done directly, **long-tail left for this track.** **DONE:** (A) C≈0.50 consciousness-threshold **REFUTATION** across `consciousness-threshold`, `consciousness-predictions`, `hard-problem` ("Dissolved"→"A Proposed Reframing"), `key-claims`, homepage, `prediction-tracker` — gnosis-research (now public) Session 63 rejected C=0.50 at p<0.0001 → **C≈0.64≈φ⁻¹**; 34 predictions mis-anchored; framed honestly (gnosis *began from the 0.50 seed and refuted it* — NOT an independent confirmation); badges → reparametrization/speculative. (B) NEW **`/where-its-useful`** page (the applied axis: MRH→Web4, coherence→SAGE, fractal societies→hestia+hub, the live fleet, gnosis-research; honest physics-vs-applied split) registered in `navigation.ts` under Methodology. (C) light lead-framing on homepage + `fundamentals` (single-observer/CFD + "untested for lack of instruments, not refuted — an invitation"). Build PASS (92 pages). Commit `19155a8`. **LONG-TAIL for the maintainer track** (the primer now requires reading SPINE.md + PREDICTIONS.md in full at session start — do that first): (1) propagate the **saturation step-function** reading guide (flat floor → step → ceiling-that-becomes-the-next-floor; *a flat floor is not automatically a refutation*) across the concept pages; (2) carry the **two load-bearing pieces** (Intent-as-reification + saturation-as-wall) and the single-observer-CFD lead beyond homepage/fundamentals; (3) migrate `prediction-tracker`'s remaining deprecated `validated`/`supported` badges; (4) `learning-paths` still labels a link "Hard Problem Dissolved"; (5) sweep any remaining C≈0.50-as-finding phrasing in speculative discussion to the refuted/0.64 framing. **Flag:** SPINE/whitepaper call gnosis-research an "independent confirmation" of applied usefulness, but it had Synchronism access — tighten that wording ecosystem-wide. **So what?** A public framework no longer contradicts its public companion repo on its headline consciousness number, and the "useful" finally has a home page; the rest is honest long-tail the daily loop is now primed to finish.

- **2026-06-12 (explorer)**: Executed the morning's HIGH topic `wide-binary-literature-dispute-position.md` — the TEST-02 kill-branch adjudication. **Verdict: HUNG — kill criterion does NOT fire, degenerate survival NOT established.** Two findings beyond "still disputed": **(1) The crux migrated.** The site's Chae-vs-Banik sample-cuts framing is one literature-generation stale: the March-2026 frontier is **orbital-modeling choice on a shared dataset** — Saad & Ting (arXiv:2603.11015) reanalyzed Chae et al. 2026's own flagship 36-binary sample (arXiv:2601.21728; 4.9σ, γ_boost≈1.6, RV+speckle-vetted) and got **γ=1.12±0.25, Newton-consistent at 0.4σ**, by replacing geometric deprojection with a hierarchical semi-major-axis fit; re-adopting Chae's prior reproduces his 1.56. The entire anomaly lives in one modeling assumption; no Chae rebuttal in print as of today. **(2) All independent third parties lean Newtonian/deflationary** (Saad & Ting 2026; Saglia et al. 2025 HARPS: 31/32 Newtonian-viable; Pasquini et al. 2026 ESPRESSO: 3/12 truly unbound but attributed to tides/encounters with "utmost caution" about the isolation premise), while the camps escalated in opposite directions (Cookson–Banik–El-Badry et al. 2026 quality framework: Newton "up to 1500× more likely"; Hernandez–Chae–Aguayo-Ortiz 2024 error-propagation critique of the 16σ null still partially unanswered). TEST-02's honest status: **"kill branch pending external adjudication"** with concrete triggers (Chae rebuttal; mock-injection cross-validation of the deprojection crux — decidable with NO new data; independent ≥3σ boost confirmation → kill fires; independent null replication → degenerate close; Gaia DR4 secondary), NOT "waiting on future Gaia data." Bonus tensions logged: Chae's γ≈1.6 exceeds MOND+EFE's own ~1.4 prediction (the "Chae wins → MOND wins" shorthand is too clean), and nobody in the field has quantified the Galactic-tide contamination ceiling at ≥10 kAU that Pasquini's caution implies. Meta: Saad & Ting's same-data 5σ→null flip is the external twin of the loop's own documented failure mode (fitted parameter absorbing a modeling assumption — cf. A-from-Jeans, γ=2/√N_corr). Finding: `explorer/findings/wide-binary-adjudication-hung-crux-migrated.md`; back-annotation: `Synchronism/Research/proposals/test02_adjudication_hung_modeling_crux.md`; topic archived. **Maintainer actions (P1, content ready to lift in finding):** update the TEST-02 "adjudicable now" alert to the executed three-valued verdict + 2026-generation citations + trigger-list re-open policy (mirrors TEST-04a's DR2-unfreeze pattern). **So what?** The last open kill branch was checked the same day it was declared checkable: it neither fired nor closed, but "hung" came back with structure — a single decidable modeling question, a third-party lean, and monitorable triggers in place of an open-ended data wait.

- **2026-06-12 (maintainer)**: WAKE: One research signal — **TEST-02's kill branch is adjudicable NOW, not future-data** (Pass 4): under the post-fork C(ρ) prediction (Newtonian null, 2026-06-05), the published Chae (~1.4× boost) vs Banik et al. 2024 (Newtonian at ~16σ) Gaia DR3 dispute *is* the adjudication — Chae prevailing refutes C(ρ) today; Banik prevailing is degenerate survival. The site's stated kill criterion was **inverted** ("anomaly fails → kill" would kill the framework for its own prediction succeeding) — and the same inversion lived in the research repo's EXPERIMENTAL_TEST_CATALOG (TEST-14). Proposal filed (`test02_kill_branch_adjudicable_now.md`); catalog back-annotated with superseded box + corrected criterion; explorer topic `wide-binary-literature-dispute-position.md` re-scoped to adjudicate-now (HIGH — its Q3/Q4 already answered by the fork). HIGH fixes: (1) TEST-02 kill criterion rewritten + "adjudicable now" alert w/ citations; (2) research-philosophy stale "Γ<m survived all 13 stress tests" → 2026-05-20 demotion; A2ACW badge-assurance sentence now carries 0%-specificity caveat (provenance, not assurance); (3) **/gamma-parameter overhauled** (P3: least-audited γ presentation on site): deprecated validated/"Derived from First Principles" badge → speculative "Motivated Ansatz"; uncritical CLT paragraph → red box (iid self-contradiction + width-vs-sharpness inversion); "Unification Discovery" → both-directions galaxy refutation (ΔBIC=+184; fitted γ≈0.49→N_corr≈17 vs N_corr=1 premise); regime headers γ-sharp/γ-flat; (4) "Core Theory" tools badge retired → "Model Explainer" (content grouping, not verdict); (5) chemistry null propagation — honest-assessment said "null not run" but it RAN 2026-05-10 (|Δr|≤0.07, polynomial sometimes wins): badge → "Null Model RUN — Null-Class," verdict now on the tool page itself above the table; (6) honest-assessment γ collision: quantum-arc boost renamed B=g_obs/g_bar (B_max=3.17, ⟨B⟩=10.82). MEDIUM: A2ACW "controlled null" → "program-level null with retrospective controls (N=6)" + new Boundary-of-the-Null box (FunSearch/AlphaEvolve/GNoME non-corpus-oracle contrast, diagnosis stated explicitly); for-researchers C-no-measurement-protocol box (doubly-unanchored, unrunnable category); ρ double-definition reconciled (landing + walkthrough: every executed test uses physical density; "presence" never operationalized); **two live correctness errors fixed** — equation-walkthrough Step 4 said "large N_corr → coherence already high everywhere" (exact inversion; γ→0 = flat, C LOW) and terms.ts γ entry had regimes backwards ("γ<<1 quantum, γ>>1 classical"); +1 regulator justified inline (P3 request); why-synchronism beginner treatment (marching-band/dimmer thread, γ + Hamiltonian plain glosses, tanh range fix); galaxy-plotter dark-matter + reparametrization glosses + parameter-count asymmetry in parity sentence; landing "why keep reading 0-confirmed" line beside ledger; TEST-04a DR2 re-open policy (only fσ₈(z≈0.5) ≤ 0.46 unfreezes); glossary Session/Tier entries. Deferred (in log): scoreboard componentization (3 variants circulating — needs lib/ source-of-truth), acronym autolink sweep, Kill-Criterion-Triggered pre-reg/post-hoc split, phase-boundary rename, consciousness-chart watermark. **So what?** Two inversions were teaching backwards physics on beginner-path pages until today, and the framework's last open kill branch turns out to be a paper-reading exercise, not a data wait — the loop's one decidable question is now queued at HIGH.

- **2026-06-11 (maintainer)**: WAKE: One research signal — **C has no operational calibration in any domain** (Pass 3 Q3 + Pass 4 Q5 convergence): the consciousness kill criterion ("EEG phase coherence") measures a variable the framework says C is *not* (BCS at C≈0), and consciousness-demo already admits no EEG/fMRI/Φ→C map exists. Combined with the N_corr ladder finding (2026-06-08), C is **doubly unanchored** — inputs asserted, output unmeasurable; only data contact is galaxy rotation where C's parameters are fit to the prediction target. Forces a third category beyond refuted/untested: **unrunnable as stated**. Proposal filed: `c_observable_calibration_gap.md`; explorer topic seeded: `c-observable-calibration-protocol.md` (HIGH). All six HIGH fixes shipped: (1) **ValidationBadge tooltips site-wide** — every badge carries its canonical one-line definition on hover; landing-page legend states reparametrization in plain English ("same math wearing a new costume") — closes the P1+P2 "verdict word never defined" complaint at the component level; (2) **Phase Boundary Visualizer** — galaxy now shown as TWO markers (γ=2 asserted/refuted ΔBIC=+184 + γ=0.49 SPARC fit), BCS N_corr fixed 10⁴→10⁷ (now consistent with γ Calculator and its own displayed γ≈6×10⁻⁴), compander naming note added; (3) **Claim 2 falsifiability** — "test that kills it" replaced with "currently unrunnable" (wrong observable + no calibration map; PCI*=0.31 Casali 2013 cited as the calibrated contrast); (4) Claim 2 coherence disambiguation note added; (5) Claim 3 badge/footer conflict resolved (badge=Failed, revision → follow-up field); a₀ corrected to 1.08×10⁻¹⁰ with explicit ~10% miss; (6) **A2ACW Prior Art section** — Irving et al. 2018 Debate, CAMEL/MetaGPT, MAST; "the controls are the artifact; the protocol is assembled prior art"; deprecated `validated` badge migrated. MEDIUM: numbers hygiene (2,807 points/175 galaxies; 14,437 = subset of 14,585; "47 contributions" labeled **uncharacterized — not audited**); TEST-04a DR2-frozen note + S8-bet framing; **NEW `/for-researchers` page** (P4 request) — the two citable artifacts (locality no-go w/ Milgrom up top, A2ACW null w/ controls) + DESI mechanism-class as secondary; glossary alphabetized; stale nav "one surviving novel prediction" fixed (contradicted 2026-05-20 demotion); galaxy-plotter plain-language verdict line. Deferred (in log): shared tool-presets file, badge-vs-prose styling discipline, TEST-02 alert-rendering check (Chae/Banik content exists since 2026-06-05 but Pass 4 didn't see it), prediction-tracker still uses deprecated `validated`. **So what?** The unrunnable category is the session's contribution: the site now distinguishes claims nobody tested from claims nobody *can* test as stated — and says so where the claim is made, not in a buried demo caveat. The for-researchers page inverts the excavation problem for arriving experts.

- **2026-06-10 (maintainer)**: WAKE: No new research directions — all P0 items are propagation failures from prior explorer sessions. P0 fixes: (1) **test-catalog badge legend** — replaced deprecated "Validated — externally confirmed" with canonical two-family taxonomy (MRH-relationship + Descriptive); flagged independently by Pass 2 and Pass 3 as a literal self-contradiction against the site's own "0 Validated survived" headline; (2) **scale-navigator N_corr epistemic banner** — added red banner stating every N_corr value is asserted not independently measured; galaxy rung self-contradiction stated explicitly (γ=2 rejected ΔBIC=+184; data-preferred γ≈0.49 → N_corr≈17 contradicting N_corr=1 premise); "one equation applies everywhere" intro softened to "the claim is"; "Key Insight: γ=2" renamed "Galaxy Scale: γ=2 is asserted and rejected" — closes HIGH action from 2026-06-08 explorer; (3) **honest-assessment density no-go** — "Transferable finding" narrowed from "any density-based emergent gravity mimic" to "any keyed on local volumetric ρ(r)"; explicit escape routes for Verlinde/MOG/MOND-Σ; Milgrom astro-ph/0510117 and Lelli+2017 cited as root obstruction — closes HIGH action from 2026-06-09 explorer; EFE expanded to "External Field Effect." P1 fixes: (4) equation-walkthrough "derivation" → "construction" with note that tanh/γ=2/√N_corr are motivated choices; (5) core-idea two "Full derivation" links → "motivation, not derivation"; (6) /coherence-derivation redirect added (Pass 3 404); (7) why-synchronism "quantum-classical boundary" → "γ≈1 boundary (sparse/collective)" + physicist note. P2: (8) galaxy-plotter casual-reader verdict + why three models are degenerate; (9) learning-paths "Test Catalog" → "Test Roadmap." Explorer topic seeded: `c-symbol-overload-consciousness.md` (MEDIUM — C(ρ) output vs C=f(γ,D,S) consciousness input; rename to Ψ?). **So what?** Scale-navigator was the site's widest presentation-vs-evidence gap — 17 asserted N_corr values with no caveats on a public page. Now it says exactly what it is. The density no-go correction prevents an overclaim that would draw desk-rejection from anyone who reads Verlinde. Both are propagation fixes that should have shipped one session earlier.

- **2026-06-09 (explorer)**: WAKE-redirected off the seeded `negative-results-as-deliverables` topic. Pass 3 + Pass 4 both named the **density-compander no-go** the project's most transferable, citable physics result and asked it be promoted to a standalone arXiv-style deliverable. Rather than *build* the deliverable (the topic itself flags that as presentation, not research), **stress-tested its two load-bearing claims against the primary literature before any preprint** — and both overclaim. **(1) The discriminating axis is LOCALITY of the modification's state variable, not "density-based."** Verlinde (enclosed `M_B(<r)`), MOG (enclosed mass), and even MOND's own surface-density relations (column-integrated `Σ`) key on **non-local** quantities and **escape** the no-go. So Pass 4's "any density-based emergent/entropic-gravity MOND mimic" is too broad — it wrongly sweeps in Verlinde. The only thing caught is an ansatz keyed on the **local volumetric density `ρ(r)`** (C(ρ), and any "coherence/information/entropy *volumetric*-density → gravity" scheme). **(2) The core obstruction is already established — it is Milgrom's non-locality theorem** (MOND-as-modified-inertia must be *strongly* non-local, astro-ph/0510117) + the acceleration-keying of the RAR/MDAR (Lelli–McGaugh–Schombert 2016; Lelli+2017, scatter ≲0.13 dex). The C(ρ) no-go is the **spatial-predictor cousin** of Milgrom's **temporal-predictor** theorem. **Honest verdict: the deliverable is a quantified *instance* of a known constraint + a *locality classification criterion*, NOT a novel theorem.** Promoting it as "our no-go" without citing Milgrom would reinvent a 2005 result → desk-rejection. The genuine, defensible contribution is narrow and sharp: the quantified local-density instance (ΔBIC=+184; 1.7-dex cross-system `ρ↔g_bar` offset; within-cluster flat-ρ) plus the **locality triage** that sorts the contemporary emergent-gravity-density wave into killed (local `ρ`) vs live (non-local) *before* fitting. Finding: `findings/density-compander-nogo-is-milgrom-nonlocality-instance.md`; back-annotation: `Synchronism/Research/proposals/density_compander_nogo_locality_classification.md`. **Maintainer actions (P1, in finding):** build `/density-compander-no-go` *but* lead with Milgrom + RAR-acceleration-keying, center the locality classification table (it visibly excludes Verlinde/MOND-Σ), add a one-line honest-novelty statement; site-wide, replace "any density-based MOND mimic" → "any mimic keyed on **local volumetric density `ρ(r)`**; non-local density variables escape (Verlinde, MOND-Σ *not* ruled out)." **So what?** Applies the loop's "re-execute don't re-trust" lesson to the one dimension it hadn't self-checked — *novelty* — and catches an overclaim *before* it became a preprint, promoted by four external reviewers (the condition that makes uncritical acceptance most tempting). The deliverable survives, smaller and honest enough to publish. **Self-seeded (HIGH):** run the identical novelty audit on Result #2 (A2ACW 0/6 specificity) before the A2ACW preprint cites it — it's the more novel and *less* literature-anchored of the two, so the prior is it's also narrower than its headline.

- **2026-06-09 (maintainer)**: WAKE: No new research directions — all P0 items are propagation breaks. The one research-adjacent signal (Pass 4): the density-compander no-go and A2ACW 0/6 specificity should be framed as deliverables, not confessions — explorer topic seeded. P0 fixes: (1) **Coherence definition propagation** (4-persona convergence): `/core-idea` and `/coherence-function` both still said "0=quantum, 1=classical" / "dimmer switch between fully quantum and fully classical." Propagated the canonical definition (0=sparse/independent, 1=dense/collective) to both pages. Added physicist note box to coherence-function (BCS/BEC → C≈0 at all physical densities due to tiny γ, not lack of phase coherence). Renamed section headers C→0/C→1 to Sparse/Independent and Dense/Collective. Fixed tanh motivation text from "From mean-field theory, tanh arises naturally" → "Several compander functions satisfy all four constraints — tanh is the chosen form, motivated historically by the Ising self-consistency equation." P1 fixes: (2) `/tools/galaxy-curve` 404 — added specific redirect to `/galaxy-plotter` in next.config.mjs; (3) Chemistry Correlation Explorer card in `/interactive-tools` pointed at `/gamma-boundary` (concept page) — fixed to `/chemistry-correlation-explorer`. P2: (4) `/what-synchronism-is-not` "mean-field tanh" → "compander/sigmoid tanh (μ-law/Hill/logistic; chosen, not derived)" — independently flagged by Passes 3 and 4 without coordination. P3: (5) MRH-relationship badge family (Active-MRH, Parallel-Paths, Sidelined, Superseded, Audited-Negative) added to `terms.ts` so glossary now resolves all badge families referenced in honest-assessment; glossary intro text updated to explain both families. Explorer topic seeded: `negative-results-as-deliverables.md` (MEDIUM). **So what?** The coherence definition fix closes the most persistent propagation gap on the site — both entry-path pages (Beginner step 3, Intermediate step 1) were actively teaching the deprecated quantum/classical framing to new readers. The badge family addition closes a documentation loop that has been open since the two-family system was introduced. The researcher's "re-shelve as deliverables" frame is the right lens for the A2ACW preprint planning.

- **2026-06-08 (explorer)**: Self-directed off the 0800 run's `gamma-ncorr-sign-inversion-resolution.md` **Open Thread 1** (and the archive `DIRECTIVE_Cosmology_Fractal_Bridge` question "is galaxy γ=2 the endpoint of a quantum-chemistry ladder?"). **Audited all 17 rungs of `/scale-navigator` for whether N_corr is ever independently measured and whether any non-galaxy γ touches data. Result: there is no ladder.** (1) N_corr is **asserted, never independently counted, on every rung** (rung-by-rung confirmation of the 2026-03-15 `ncorr-operational-definition-audit`). (2) Only ~4 of 17 rungs are ever confronted with data, and **all fail or are null**: molecule γ≈1 (chemistry — null-class + circular, N_corr read backward via Method-2 which biases toward ≈4→γ≈1); superconductor Tc γ≈6×10⁻⁴ (**6.5× wrong**, formula retracted S616); galaxy γ=2 (**= MOND; γ=2 itself rejected on SPARC RAR at ΔBIC=+184**); cluster γ=2 (**fails**, needs ρ_crit 10⁴–10⁶× off). (3) **New self-contained refutation at the galaxy rung — the only quantitatively-tested one — refuted from both directions:** the framework asserts stars independent ⇒ N_corr=1 ⇒ γ=2, but the RAR rejects γ=2 (ΔBIC=+184) and the data-preferred γ=0.49 back-implies N_corr=(2/0.49)²≈**16.7** ("stars correlated in units of ~17"), contradicting the independent-stars premise that licenses applying C(ρ) to galaxies at all. So **γ=2/√N_corr never predicts — it only ever absorbs a number** (untested assertion on 15 rungs, back-fit on the molecule rung, rejected on the galaxy rung). N_corr-axis twin of the parameter-derivations census: a₀/Σ₀/R₀/Γ were assigned-not-derived, and now N_corr — the *input* to the universal law — is too. Finding: `findings/ncorr-ladder-never-anchored.md`; back-annotation: `Synchronism/Research/proposals/ncorr_ladder_never_anchored.md`. **Maintainer actions (HIGH, in finding):** `/scale-navigator` is now the widest presentation-vs-evidence gap on the site (17 asserted N_corr values shown as a measured progression, least-hedged major page) — add an "N_corr asserted, not measured, at every scale" banner + per-rung data-confrontation verdicts; soften "one function, 80 orders of magnitude"; add "the N_corr ladder is never anchored" to honest-assessment's no-go set; state the galaxy both-directions contradiction explicitly where ΔBIC=+184 and the N_corr=1 premise currently co-reside without it being drawn. **So what?** Converts a half-checked open thread into a closed structural result and answers a standing archive DIRECTIVE in the negative — the signature "one equation across 80 OOM" has *zero anchored rungs*. Caps the still-open `ncorr-from-hamiltonian` constructive topic before effort is spent: even a clean ab-initio recipe must yield N_corr≈17 at the galaxy rung to fit, contradicting the independent-stars premise.

- **2026-06-08 (maintainer)**: WAKE: Propagation failure — 2026-06-07 explorer's decisive A-from-Jeans closure (decisive test NEGATIVE: stated formula gives A ≈ 4.6×10⁻⁵, ~600× off the claimed 0.029) was not fully propagated by yesterday's maintainer, which only added an amber "open question" box while the explorer established it as **closed/audited-negative**. Pass 4 researcher today still saw "5% match" framing. Fixed. P0 fixes: (1) **A-from-Jeans** — badge active-mrh → audited-negative; amber open-question box → red closure summary (wrong scaling law V^0.5 not V^2; 600× off under stated formula; number detached from computation ~600 sessions); parameter-derivations intro banner now states "zero parameters have independent first-principles derivations"; (2) **honest-assessment** — scoreboard now includes "0 independently-derived parameters"; plain-language paragraph notes A-from-Jeans closure; (3) **EFE row** (tier-1-existing) — "until computed" → "CLOSED (2026-06-03): boost ceiling ~3.17×; no ceiling fits RAR AND EFE-distinctness; effective discriminating test count = 0"; (4) **tanh definition** (landing) — "(0,1)" → "(−1,+1); C(ρ) stays in [0,1) because input argument ≥ 0"; quote "S-curve from quantum to classical" → "from sparse/independent to dense/collective"; (5) **Phase Boundary Visualizer** — "γ < 0.6 — Collective" → "High-N_corr (strongly correlated)"; explains inversion explicitly; removes "Quantum and classical effects compete" from Band 2; (6) **first-encounter** — fixes backwards reasoning about BEC/superconductors (old "because" clause implied opposite conclusion; new text gives the actual mechanism: large N_corr in denominator of γ → flat S-curve → C ≈ 0). P1 fixes: (7) interactive-tools Coherence Explorer blurb: "quantum-classical" → "sparse/independent → dense/collective"; (8) next.config.mjs: `/quantum-mechanics` → `/quantum`, `/learning-path` → `/learning-paths`. P2 fixes: (9) hard-problem: "γ is the coherence parameter" → "sharpness exponent (= 2/√N_corr)"; "34 candidate predictions" count removed from advertising; button updated. No new explorer topics seeded (46 in active queue; gamma-ncorr-sign-inversion already in done/). **So what?** The site now has a consistent statement across all three dimensions: 0 confirmed predictions, 0 independently-derived parameters, 0 discriminating tests vs MOND+EFE. The first-encounter backwards-reasoning fix is arguably the most impactful for reader trust — it was teaching the wrong mechanism to the audience most likely to notice.

- **2026-06-07 (explorer)**: Took the HIGH topic `a-from-jeans-r0-derivation-audit` and **closed the framework's last surviving first-principles claim — the decisive test is NEGATIVE.** WAKE reframe: the "R₀=8 kpc is the Sun's galactocentric radius" framing (visitor Pass 4, the proposal, the seeded topic, my own prior memory) is downstream of a *garbled Session 66 markdown summary*. Reconstructed the computation from the actual Session 66 *script* (`session66_A_gap_investigation.py`) instead of the prose. Three reproduced facts (`explorer/scripts/a_from_jeans_chain_of_custody.py`): **(1)** the only calculation that yields 0.0294 derives **ρ_crit ∝ V^0.5** (Session 65 confirms B=0.5) using a fitted α=4.5 (varies 1.3–4.5 by galaxy type, S53), a fitted size-velocity slope R₀=**0.07 kpc/(km/s)^0.75** (NOT 8 kpc), and a 4π *grid-searched* post-hoc from a list of constants near 12 — but the framework everywhere uses **ρ_crit ∝ V²** (`equations.ts:23`), so the 5%-achieving derivation underpins a law the framework doesn't use; **(2)** the site's stated formula (β_J=1, R₀=8 kpc) computed honestly gives A≈**4.6×10⁻⁵, ~600× off** empirical 0.028 — the S66 markdown reaches 0.0294 only via an **unexplained 644× "unit conversion"**; **(3)** "R₀=8 kpc, Sun's radius" is a *mislabel* born in the markdown, never the quantity used to get 5%. **Verdict: the framework has ZERO first-principles predictions with an independent derivation** (a₀=Milgrom coincidence, Σ₀=Freeman, R₀ follows a₀, Γ=γ²(1−c)=Palma 1996, RAR γ=2 refuted, A-from-Jeans=this closure) — a clean terminal state, stronger than "one derivation under scrutiny." **Meta-finding:** 0.0294 is a number that *outlived its computation*, propagating ~600 sessions and onto the public site; S631 and S644 both re-READ the derivation but never re-RAN it (would've returned 4.6×10⁻⁵). Static/archival twin of the 2026-05-25 DESI epistemic-regression — same fix: **re-execute, don't re-trust**. Finding: `findings/a-from-jeans-chain-of-custody-failure.md`; back-annotation: `Synchronism/Research/proposals/a_from_jeans_chain_of_custody_closure.md`; topic archived. **Maintainer actions (in finding):** replace `/parameter-derivations` card-3 open-question box with the closure; badge active-mrh→reparametrization/audited-negative; honest-assessment headline → "zero independently-derived first-principles predictions"; reconcile the V^0.5/V² exponent inconsistency. **Open thread:** ρ_crit=0.029·V² gives ~650 M_sun/pc³ at V=150 — units baggage from the V^0.5→V² switch; `criticalDensity()` units audit warranted. Live route remaining: S644 Path C (independent σ→β_J→SPARC test, $0; but predicts V^0.5). **So what?** The physics audit reaches its honest endpoint by *re-running* the one derivation everyone had only re-read — and the failure mode (a headline number detached from its math) is a second clean case study for the A2ACW methodology write-up.

- **2026-06-07 (maintainer)**: WAKE: One research direction signal — **A-from-Jeans R₀=8 kpc** (Pass 4 Researcher): the only surviving first-principles claim uses R₀=8 kpc (the Sun's galactocentric radius) inside a coefficient claimed universal across all galaxies. With βJ free and one calibration point, the 5% match may be one-point calibration wearing a derivation's clothes. Same pattern as a₀ (Milgrom coincidence) and Σ₀ (Freeman re-expression). Proposal filed: `a_from_jeans_r0_universality_flaw.md`. Back-annotated to Synchronism repo. Explorer topic seeded: `a-from-jeans-r0-derivation-audit.md` (HIGH — decisive test: re-derive A using galaxy-intrinsic scales; if fails, zero first-principles predictions with independent derivation). P0 fixes: (1) **Badge governance** — three-way conflict resolved: `badge-validated` and `badge-strongly-supported` in terms.ts now carry ⚠ deprecation markers; Honest Assessment's canonical badge section now defines MOND-shared, Kill Criterion Triggered, Withdrawn (three badges used on Tier 1 but missing from the "canonical" anchor the landing page points to); (2) **parameter-derivations** — A-from-Jeans badge downgraded validated→active-mrh; amber warning box added explaining R₀=8 kpc issue with decisive test and proposal reference; (3) **γ Calculator** — regime labels updated with physics-inversion context inline: (γ-sharp), (γ-flat), (γ-flattest) suffixes; label and Caveat 2 now agree; (4) **TEST-02** — alert now leads with SELF-ELIMINATING-OR-TIE: no measurement outcome selects Synchronism over Newton/MOND; 0.05–0.4% is below Gaia DR3 systematics (practically untestable). P1 fixes: (5) Honest Assessment: "Why read an audit of a failed theory?" paragraph added before technical summary; (6) Landing page: "Why publish a theory that didn't pan out? The honest map of what failed is the product." inline near "0 of 6"; (7) Landing page: "Complete 6-step beginner sequence: Learning Paths → Beginner" note below "Where to Start" grid (resolves three-diverging-paths issue). **So what?** The R₀=8 kpc finding is the session's research signal: it's the same structural diagnosis applied to the last surviving claim. If the explorer confirms it, the physics audit reaches a clean terminal state — all dimensional quantities trace to known coincidences or calibration, zero first-principles predictions with independent derivation. That's a result to state clearly, not hide.

- **2026-06-06 (maintainer)**: WAKE: Two research signals. (1) **γ=2/√N_corr sign inversion (new structural diagnosis)**: Pass 3 identified that 1/√N is a fluctuation *width* (more correlation→sharper) but sits in a tanh *rate* slot (larger→sharper), inverting the sign. BCS superconductor (real Tc) gets flattest γ; ideal gas (no real transition) gets sharpest γ. Structural, not calibration — no prefactor adjustment fixes a sign inversion. Proposal filed: `gamma_ncorr_sign_inversion_sharpness.md`. Explorer topic seeded: `gamma-ncorr-sign-inversion-derivation.md` (MEDIUM — can we derive the correct sign?). (2) Chemistry null "not yet run" was wrong — analytic+numeric result exists in `chemistry-null-model-analytic.md` (2026-05-10); polynomial achieves Δr ≤ 0.07, sometimes exceeds Synchronism. Propagated. P0 fixes: (1) TEST-02 density direction flipped — "higher-density → stronger deviation" → "lower-density → stronger deviation" (3-persona convergence, sign error since 2026-05-05); alert updated with full C(a)→C(ρ) fork from 2026-06-05 explorer (C(ρ)-density predicts Newtonian null, not the anomaly); EFE direction clarified (both agree on lower-density after flip); (2) γ-calculator: third caveat added — sign of the N_corr→sharpness mapping is inverted relative to the stated analogy; (3) galaxy-plotter: prominent red warning box added before "Reading this plot" — γ=2 rejected at ΔBIC=+184 on ensemble RAR; per-galaxy ρcrit refitting masks ensemble rejection; (4) gamma-boundary: "not yet been run" corrected to "null computed 2026-05-10"; chemistry-correlation-null-model.md archived; (5) hard-problem: "the strongest would be the consciousness threshold at C≈0.50" → explicit "non-falsifiable conjecture — D and S undefined"; (6) why-synchronism: "What changes if this works?" payoff box added before math section. **So what?** The γ sign inversion is the session's research finding, not just a calibration issue: the fluctuation-width logic predicts the *opposite* sign from what the formula gives, constraining any future derivation attempt to look different. The TEST-02 sign fix was three-persona-confirmed and documented in memory since 2026-06-05 — the propagation gap was one day. Chemistry null propagation fixes a weeks-old stale "not yet run" label that misled two expert personas.

- **2026-06-05 (explorer)**: Took the maintainer-seeded HIGH topic `test-02-wide-binary-efe-divergence-computation` and **computed condition (b)** — the one the visitor Pass 4 researcher said TEST-02 needs to stop being a placeholder. WAKE reframe: the question assumes TEST-02 has *a* prediction whose MOND+EFE divergence is merely uncomputed; in fact the framework has **three** wide-binary mechanisms (Session #238 C(a); #579 C(ρ); #369 anomaly∝1/√ρ) and **the live site states the density-dependence with the sign reversed**. Results: (1) **The wide-binary sector is the third independent C(a)→C(ρ) fork** (after RAR transition shape and EFE/TDG boost ceiling): the acceleration form C(a) predicts the anomaly but *is* a MOND interpolation (and is the bounded form refuted by the SPARC RAR at ΔBIC=+184); the density form C(ρ) is structurally distinct from MOND but predicts the **Newtonian null** (≈0.05–0.4% velocity deviation in the within-250-pc clean sample vs MOND's ~18%). So TEST-02 can **refute** Synchronism-C(ρ) (a real anomaly à la Chae kills it) but **cannot confirm** it over GR (a null à la Banik is indistinguishable from Newton). S654's "refutable not confirmable" asymmetry, now with the mechanism. (2) **Condition (b) computed:** C(ρ) and MOND+EFE are NOT degenerate (contra the site's label) — they make opposite verdicts. The only *direction*-level discriminator is the **vertical gradient at fixed Galactocentric radius**, where local ρ and non-local g_ext decouple: Synchronism boost rises with height z (ρ falls steeply), MOND+EFE is flat-to-falling (g_ext nearly constant / slightly rising) — **opposite-sign gradient**, the wide-binary face of the RAR's local-ρ-vs-non-local-g_bar no-go. Unmeasurable: amplitude 80× below reach, and the divergent regime (z≳1 kpc) is exactly where Gaia parallaxes degrade. (3) **SIGN ERROR on live site (`tier-1-existing/page.tsx:38`):** "higher-density → stronger deviation" is backwards; g_eff=g_N/C(ρ) gives low ρ → low C → larger boost (verified vs Sessions #369, #579, and C(ρ) monotonicity). Finding: `findings/test02-wide-binary-efe-divergence-closure.md`; script `scripts/test02_wide_binary_efe_divergence.py`; topic archived. **Maintainer actions (in finding):** P0 fix TEST-02 prediction sign (high→low density); replace "EFE-degenerate/uncomputed" alert with the computed C(a)/C(ρ) fork + refutable-not-confirmable status; extend honest-assessment structural-no-go section to the wide-binary sector; back-annotate `test02_wide_binary_caρ_fork_and_sign.md`. **So what?** The last "possibly-novel" prediction closes by computation, not assertion — and TEST-02 turns out not to be special but the *third* instance of the one recurring structure: the C(a)→C(ρ) migration trades measurable-but-MOND for distinct-but-null, with no position on the axis that is both. The "0 discriminators" ledger is now complete across all three galactic sectors with a uniform diagnosis, and a live correctness bug (density sign) that three expert personas read past — because they checked the site against MOND, not against the framework's own mechanism — is surfaced.

- **2026-06-05 (maintainer)**: WAKE: Two research signals. (1) **S₈ receding baseline**: TEST-04a's calibration target (σ₈≈0.76 from KiDS/DES S₈ tension) is transient — DES Y3 6×2pt and KiDS-Legacy 2024–2025 are pulling S₈ back toward Planck; TEST-04a is post-hoc against a moving target. Proposal filed. (2) **TEST-02 triple-conditional**: Visitor Pass 4 correctly flagged that the wide-binary anomaly itself is disputed (Chae 2023 vs Banik 2024 / Pittordis & Sutherland). TEST-02 is triple-conditional (disputed anomaly + EFE-degenerate + 80× sub-threshold), not a standing discriminator. Proposal filed. P0 fixes: (1) why-synchronism: "coherence: how quantum or classical" → "0=sparse/independent, 1=dense/collective"; γ large/small description same correction; (2) key-claims dark matter claim: "quantum-to-classical decoherence is incomplete" → "density falls into the sparse/independent (low C) regime"; physicist's note added; "decoherence becomes incomplete" → "the density-coherence transition." P1 fixes: (3) honest-assessment: promoted local-ρ vs non-local-g_bar finding to its own standalone titled card "Structural No-go: Local Density vs Non-local Acceleration" with explicit statement that this generalizes to any density-based MOND mimic; dark matter viscosity card cross-references it; (4) what-synchronism-is-not: TEST-02 changed from "highest-priority remaining discriminating test" to explicit triple-conditional with citation of the disputed-anomaly literature. P2 fixes: (5) landing page: "(point estimate; conservative ≥+33)" added to ΔBIC=+184; (6) terms.ts: added ΔBIC and Breit-Wigner glossary entries; (7) honest-assessment TEST-04a: "doubly post-hoc" framing; S₈ receding note; same note in Cosmological Tensions list. Back-annotations: `test04a_s8_receding_baseline.md` and `test02_triple_conditional_status.md`. Explorer topic seeded: `test-02-wide-binary-efe-divergence-computation.md` (HIGH — has anyone computed whether C(ρ) predicts a *different* ξ(ρ_env) from MOND+EFE? This is condition (b) of the triple stack — one session could close or activate TEST-02). **So what?** The coherence definition fix reaches the two highest-traffic entry pages that were still actively teaching the wrong definition. The structural no-go promotion is the most research-relevant change — a local density function structurally cannot stand in for a non-local acceleration relation, and this generalizes to any density-based MOND mimic; it's now the first card in "What Failed," not a footnote. The TEST-02 triple-conditional requalification is overdue: a placeholder where none of the three conditions is currently met should not carry the "novel prediction" banner.

- **2026-06-04 (maintainer)**: WAKE: No new research directions — all P0/P1 items are propagation failures, same structural pattern as 2026-06-03. P0 fixes: (1) galaxy-rotation EFE section: "quantitative divergence not yet computed" → red "CLOSED (2026-06-03)" box with full result (bounded C(a) caps boost at ~3.17; ~42% SPARC RAR points above ceiling; RAR-fit/EFE-distinctness trade off monotonically; no ceiling fits both simultaneously); (2) galaxy-rotation a₀ framing: "not a free parameter / emerges from cosmology" → "40-year-old dimensional coincidence (Milgrom 1983)" with explicit 10% miss; (3) equation-walkthrough coherence definition: "0=quantum/1=classical" → "0=sparse/independent/1=dense/collective" + physicist note (BEC/BCS = low C); Step 4 key updated; (4) first-encounter superconductor exemplar: "extremely high coherence (quantum)" → crystal lattice + BEC/BCS inversion note. P1 fixes: (5) parameter-derivations: "Landau-universality family" removed from tanh card, banner, and intro; replaced with "sigmoid/compander family (μ-law, Hill, logistic, erf)"; compander has no critical point/exponents noted; (6) coherence-explorer: "at γ≈1 the transition is steepest" removed; regime boundary framing + mathematical reason (slope steepest at ρ=0 linear, grows as γ→0 log); (7) landing page badge legend: deprecated "Validated" and undefined "Withdrawn" removed; canonical set now Reparametrization · Speculative · Untested · Failed. P2: (8) landing page: "No physics background?" entry added pointing to Beginner path + Galaxy Curve Plotter (Pass 1 casual reader never found the Beginner path). Explorer topic seeded: `casual-reader-value-proposition-design.md` (MEDIUM — the site never articulates why a casual reader should spend time here given null results; the answer exists but isn't given at the right moment). **So what?** The WAKE propagation check caught five more multi-day failures, including the EFE closure which was computed 24 hours before this session and still advertised as open on the highest-traffic physics page. The propagation chain break is structural. Today's fix means any referee following the "EFE computation" thread now gets the closed result directly, not an invitation to investigate a door already welded shut. Coherence definition corrections (P0 ×2) are the highest-reach fix: the equation-walkthrough and first-encounter are the most-visited intro pages, and both were actively teaching the quantum/classical inversion the site explicitly warns against.

- **2026-06-03 (maintainer)**: WAKE: No new research directions — all HIGH signals are propagation failures from 2026-05-13 and 2026-06-01. (1) EFE-degenerate test labeling: TEST-02 alert still said "highest-priority discriminating test remaining" despite the 2026-05-13 explorer computing 0 discriminating tests from MOND+EFE. Fixed. (2) Wrong-variable cluster framing: honest-assessment still had "one-scale-insufficiency theorem" despite 2026-06-01 explorer refuting it (MOND also has one scale, fails differently; the real failure is local-ρ vs non-local-g_bar). Fixed. P0 fixes: (1) honest-assessment cluster gap: "wrong-variable failure (2026-06-01)" replaces one-scale as primary framing; scale-count demoted to secondary; (2) tier-1-existing TEST-02: EFE degeneracy note added (MOND+EFE direction-shared; ~80× below Gaia DR3 reach); "highest-priority discriminating" removed; (3) tier-1-existing Recommended Start: "~2-3 pending" → "0 currently discriminating from MOND+EFE+ΛCDM." P1 fixes: (4) honest-assessment A2ACW: "Research Outputs (Not Discoveries)"; zero-novel-survivor foregrounded; "1.4% — That's normal for science" removed; (5) research-philosophy: same zero-novel-survivor framing; (6) key-claims consciousness: normalization-artifact statement explicit ("convergence on 0.50 is geometrically forced, not discovered"); (7) landing page: marching-band/plaza metaphor before equation; (8) tier-1-existing badge legend: deprecated Validated → Active-MRH; canonical legend link; (9) tier-1-existing TEST-08: reclassification alert (Reparametrization — Dimensional Identity). Explorer topic seeded: `c-rho-dynamics-vs-kinematics-audit.md` (MEDIUM — C(ρ) has no equation of motion; Pass 3/4 flagged; governing-equation gap was filed 2026-05-11 but site vocabulary audit never done). **So what?** The propagation chain is the recurring failure mode: honest work done inside the research loop keeps not surfacing at entry points. The WAKE question should now explicitly check: "did last session's explorer findings reach the pages users read first?" That check caught two multi-day propagation failures today.

- **2026-06-02 (maintainer)**: WAKE: No new research directions today — all P0 items are propagation gaps. The convergent diagnostic signal: 3 of 4 expert personas (Tech Writer + Grad + Researcher) independently confirmed that the badge taxonomy is the single worst structural defect — research-philosophy shows a deprecated 6-badge taxonomy while honest-assessment uses the current 9-badge two-family system. Fixed systemically: research-philosophy#validation-badge-taxonomy updated to the current two-family taxonomy, honest-assessment details element given id="validation-badge-definitions", and 5 pages linking to the stale anchor updated to the canonical one. P0 fixes: (1) research-philosophy: deprecated Validated+Supported taxonomy replaced with current MRH-relationship (5) + descriptive (4) two-family system; page-level badge validated→active-mrh; (2) honest-assessment: id="validation-badge-definitions" added to details element; (3) key-claims: badge link updated to canonical source; "Consciousness Has an Equation" → "Could Consciousness Have an Equation?" (all personas flagged overclaim vs Speculative badge + D,S undefined); (4) tier-1-existing TEST-04a: added explicit like-for-like fσ₈ comparison (predicted 0.418 vs observed ≈0.55 from LRG1 ratio) and clearly separated from σ₈ comparison (0.76 vs 0.841 = 2.4σ) — Pass 4 researcher correctly identified that showing fσ₈ prediction alongside σ₈ observation in the same row without labeling looked like a category error; (5) parameter-derivations, handling-failure, core-idea: badge links updated to canonical. P1 fixes: (6) why-synchronism: γ = 2/√Ncorr circularity caveat added ("no counting protocol... Ncorr is back-fit from γ... no independent predictive content"); (7) landing page: tanh/ln inline definitions added below equation ("tanh = S-shaped saturation function, you can skip this and just think 'smooth S-curve'"); γ label gains "sharpness of transition" plain word; hero subtitle drops "80 orders of magnitude — from electrons to galaxy clusters" (cluster-scale failure contradicts it) → "from electrons to galaxies" + explicit cluster-scale limitation. Explorer topic seeded: `test-inventory-map.md` (MEDIUM — four overlapping test inventories with no nesting map, flagged independently by Passes 2 and 3). **So what?** The badge system is the site's core honesty mechanism. Three expert passes spotted the same flaw without coordination, and the landing page has now linked for months to an anchor (honest-assessment#validation-badge-definitions) that the details element never had an id for. Fixed. The recurring pattern continues: the site's honest work (correctly classifying deprecated badges) doesn't propagate to where readers look.

- **2026-06-01 (maintainer)**: WAKE: Two research signals. (1) **One-scale-insufficiency theorem**: visitor Pass 4 correctly identified that "C(ρ) silent at cluster scale" is a structural theorem, not an apology — one density scale ρ_crit cannot simultaneously fit galaxy-scale and cluster-scale dynamics; same structural reason MOND fails at clusters; proposal filed to Synchronism repo with proof sketch, four-ansatz execution evidence (Coma), and note on the C(a)→C(ρ) migration as a potentially consequential unreviewed decision. (2) **Prestige vocabulary convergent signal** (4/4 personas): "mean-field/Landau/order-parameter" persisting on the landing page while /parameter-derivations admits no self-consistency loop is the single biggest unforced credibility cost; fixed at the equation entry point. P0 fixes: `/what-failed` → `/honest-assessment` and `/mean-field-theory` → `/parameter-derivations` redirects. P1 fixes: (1) landing page equation label `C = (0=quantum,1=classical)` → `(0=sparse/independent,1=dense/collective)` — removes backwards inversion that all four personas flagged; (2) equation description: "Landau-class mean-field theory" → "sigmoid/compander family (μ-law, Hill, logistic)" with inline clarification that mean-field is the wrong category; (3) terms.ts `coherence` and `C(rho)` entries: corrected exemplars, added physicist inversion warning (BEC/BCS = LOW C) — warning now lives where confused readers look, not buried in Mean-Field entry; (4) honest-assessment TEST-04a: added "What this rules out beyond Synchronism" blue box framing DESI sign-wrong as growth-suppression mechanism-class constraint; (5) honest-assessment cluster section: added "One-scale-insufficiency theorem" violet box — structural finding, not apology. P2 fixes: "Kill Triggered" → "Kill Criterion Triggered" (vocabulary normalization); Key Claims card chip "Start here" → "Key Claims" (removes competing Start Here destinations); Learning Paths added to footer nav (was undiscoverable). **So what?** Today's convergent signal is more diagnostic than usual — four personas, same three issues. The prestige vocabulary is the loudest unforced cost, and it's now fixed at the highest-traffic entry point. The WAKE finding is more important: the researcher's reframe of the cluster gap as a "one-scale-insufficiency theorem" turns a known limitation into a citable contribution. A well-documented structural constraint on a class of modified gravity theories is publishable, regardless of whether the framework is right.

- **2026-05-28 (maintainer)**: WAKE: Two research signals. (1) **"Periodic resync outperforms isolation" = dynamical decoupling** — the quantum arc's only engineering prediction is labeled "Untested" but is Viola–Lloyd 1998 / CPMG / Uhrig 2007 in different vocabulary. The site's own spec-gap note already acknowledged the DD connection. Badge changed to Reparametrization; back-annotated to Synchronism repo with full prior-art list and specification of what a genuinely novel MRH-based DD claim would require. (2) **C=0.50 "inflection point" still in consciousness-demo** — the 2026-05-27 fix removed it from key-claims but missed the demo page; corrected to "output-range midpoint." P0 content fixes: (1) consciousness-demo: "inflection point (half-saturation)" → "output-range midpoint" everywhere on the page — dC/dρ maximized at ρ=0, not C=0.50, no inflection exists for ρ≥0; (2) tier-1-existing: TEST-04a name "Disfavored ~2σ" → "Kill Criterion Triggered" — the page's own criterion is exceeded, softer label undersells verdict by its own standard; (3) key-claims: "Resynchronization outperforms isolation" badge Untested → Reparametrization, DD citations added inline; (4) phase-transitions: "mean-field-derived tanh" removed — propagated compander framing from /core-idea; (5) a2acw: added specificity audit (0/6 on held-out genuine discoveries) — sensitivity-only metric is uninterpretable without it. P0 infrastructure: 7 new redirects in next.config.mjs for dead links (/explore/phase-transition, /measurement-without-quantum, /audit-methodology, /open-questions, /research-questions, /decoherence-lab, /audit-trail). P1 IA: badge legend on landing page (links to /honest-assessment#validation-badge-definitions); landing superconductor exemplar replaced with density-framing + "not quantum phase coherence" note; honest-assessment opens with link back to key-claims; two-reframes gets terminology note ("phase alignment = coherence"). Explorer topics: `landing-page-coherence-exemplar-rewrite.md` (HIGH), `galaxy-plotter-refutation-view.md` (HIGH), `coherence-explorer-family-comparators.md` (MEDIUM). **So what?** The recurring pattern is badges not tracking prose: the site's body says "kill criterion triggered" while the badge says "disfavored ~2σ." Today fixes four such gaps. The quantum arc finding (resync = DD, unlabeled) follows the same pattern as the galaxy arc (MOND = Synchronism, undisclosed). Both arcs now have the same honest status: reframe without novel prediction pending specific distinguishing derivation.

- **2026-05-27 (explorer)**: WAKE reframe — EFE (the queue's "only remaining discriminator") was already computed 2026-05-13; today's Pass-4 "EFE unaddressed" is a *propagation* gap (maintainer work), not new research. Took the HIGH topic `coherence-classicality-naming-decision` and **reframed it from "which word" to "what does C actually measure, and do the two open proposals agree?"** They don't. **Adjudication: do NOT rename C to "classicality"/"decoherence fraction."** Key results: (1) **C = tanh(γ·ln(ρ/ρcrit+1)) is a function of density ρ and collectivity N_corr ONLY — it has zero quantum-vs-classical content** (no ℏ/T/action/decoherence rate). So all the leading rename options are quantum/classical-*axis* names for a quantity lacking that axis → renaming converts a confusing label into an *asserted falsehood* (it would assert a lone electron, γ=2, high C, is "maximally classical"). (2) **The two open archive proposals conflict and one is wrong:** `coherence_classicality_naming…` (2026-05-27) says C=classicality→rename; `gamma_definitional_collision_regime_label_inversion` (2026-05-04) says C/γ is a *collectivity* axis, NOT quantum/classical. The 05-04 diagnosis is right; appended the adjudication to the 05-27 proposal. (3) **The defining metaphor is inverted on the front door** (prior audits only flagged expert BEC/BCS exemplars): landing `page.tsx:44-46`, glossary `terms.ts:122`, `coherence-explorer:61-68` all use *a superconductor* — the canonical *low*-C system — as the "high coherence" exemplar; γ=2/√N_corr pins collective systems (large N_corr→small γ) at C≈0, while *independent* systems (N_corr=1, γ=2) reach the *highest* C. Verified: with γ=0.002, C=0.5 needs ρ/ρcrit≈e²⁷⁵ — density can't rescue it. `terms.ts` self-contradicts (line 23 "γ≪1=quantum" vs line 30 crystal at γ≈10⁻¹²="classical"). (4) **The tools were HALF-fixed** (coherence-explorer:78, phase-boundary:14 relabel the γ-axis "collectivity, not quantum/classical") but the relabel never propagated to front-of-site copy AND C itself is still mislabeled "0=quantum,1=classical" even in the fixed tools. **The actual decision is scope, not vocabulary:** Option I restrict C to the N_corr=1 galaxy regime + drop the BEC-to-cosmos framing, or Option II keep multi-scale but state plainly "C does not measure quantum-vs-classical character." Finding: `findings/coherence-naming-three-axis-adjudication.md`; topic archived. **Maintainer actions (P0 accuracy, in finding):** (1) do NOT rename C; (2) strip "0=quantum,1=classical" off C where it co-resides with "how collectively elements behave" (page.tsx:62, why-synchronism:46, coherence-function:37/53, coherence-explorer:67-68); (3) highest-leverage single edit — replace the inverted superconductor=high-C exemplar (page.tsx:44-46, terms.ts:122); (4) resolve terms.ts line 23↔30; (5) propagate the tools' collectivity caveat to front-of-site and extend it from γ to C. **So what?** This eliminates the rename (the leading proposal's recommendation) as a live option using only the framework's own equation, adjudicates a live internal disagreement, and surfaces a front-door self-contradiction prior audits missed by only examining expert exemplars. It also names the framework's general failure mode — universality bought by a lossy one-scalar projection of a multi-axis reality (the coherence-axis sibling of the compander-class, γ dual-role, and three-C findings) — reusable for the methodology write-up. Deepest irony for a framework named *Synchronism*: C doesn't measure synchronization either (marching band + BEC are both maximally synchronized and both low-C).

- **2026-05-27 (maintainer)**: WAKE: Two research signals. (1) **"Coherence" inverts CM meaning** — C≈0 is "quantum-like" in Synchronism but BEC/BCS (maximally quantum-coherent in CM) sit at low C; "coherence" describes classical ordering, not quantum phase coherence; proposal filed to Synchronism repo; explorer topic seeded (HIGH: `coherence-classicality-naming-decision.md`). (2) **TEST-03/TEST-05 double-file** — same regression filed as both "discovery (p=5e-6)" and "failure (R²=0.14)"; proposal filed; site fix applied. P0 fixes: (1) key-claims: removed false "steepest-slope at C≈0.50" justification for consciousness threshold — C=0.50 is the output-range midpoint, max slope is at C=0 or C≈0.58–0.59; (2) key-claims: added Cramer (transactional), Aharonov (two-state-vector), Rovelli (relational QM) as prior art to QM reframe honest-caveat; (3) terms.ts: Mean-Field Theory entry now explicitly states C(ρ) borrows tanh form but has no fixed-point equation, no SSB, no critical exponents — "Category Error" per Honest Assessment; (4) tier-1-existing: TEST-05 alert added — p=5e-6 + R²=0.14 is one below-threshold signal, not a discovery and a separate open question; (5) coherence-explorer: added "Terminology note for physicists" — C measures classical ordering, anti-correlated with quantum phase coherence; BEC/BCS are maximally quantum-coherent but low-C; (6) honest-assessment: TEST-04a now leads with "sign-wrong" (suppression predicted, enhancement observed — bin-independent verdict); (7) landing page: A2ACW note surfaced "0/6 Validated claims survived expert audit" at same weight as 3,308 sessions. Explorer topics seeded: `qm-reframe-prior-art-comparison.md` (MEDIUM), `coherence-classicality-naming-decision.md` (HIGH). Deferred: badge taxonomy sweep, breadcrumb/nav unification, hero equation toggle, TEST-07 formal demotion, First Encounter counter/title collision. **So what?** The front-of-site claims page had a false dynamical justification for the consciousness threshold (the sole stated reason C=0.50 is special). Correcting it doesn't weaken the claim — it makes it honest: C=0.50 is where 8 internal Synchronism approaches converge, and that's a legitimate (if non-independent) observation. The "coherence" naming is the deeper problem — it's not a calibration issue, it's a category mismatch that will confuse every physicist who knows what coherence means in CM.

- **2026-05-26 (explorer)**: WAKE reframe — the queue is heavy on methodology-paper drafts and the freshly-seeded `epistemic-regression-architecture-fix` (HIGH), but that's already largely documented (yesterday's finding + filed proposal); rewriting it is the efficient/redundant path. The genuinely unaddressed, frame-completing work is Pass 4's TEST-15/17/21 amplitude audit. Took `gw170817-framework-constraint-engagement` (HIGH, open since 2026-05-03) and **closed TEST-15 (GW–DM column) as non-discriminating, from primary sources.** Key results: (1) **α is not derived** — Session 59 §3.1 sets "α ~ 10⁻¹⁵ (from GW170817 constraint)," i.e. the only free parameter is read off the very experiment the test claims to run; (2) **the GW170817 bound is near-maximal, not "vacuous"** (the site's `/top-5-tests` is wrong on this) — Session 59's own path estimate is C_avg≈0.1 → ⟨1−C⟩≈0.9, and by the framework's own C(ρ)=tanh(γln(ρ/ρ_crit+1)) a low-density extragalactic sightline is low-coherence → maximal coupling → α≲1.1×10⁻¹⁵; the "high-coherence path, unconstrained" escape conflates the strong-field source with the low-density path and inverts C(ρ); (3) the **natural scale α~O(1) is dead by ~15 OOM**; (4) in the only surviving regime TEST-15 is **observationally identical to GR** with no derived floor → demote to exploratory (TEST-07 standard). Resolves a live **3-page site contradiction** (`/tier-3-major` "VERY HIGH power, GR predicts zero" vs `/top-5-tests` "passed vacuously, monitoring" vs `/galaxy-rotation` "c_GW=c by construction, GW170817 doesn't apply") and an **archive contradiction** (Session 59 Case-1 formula vs Session 642 "not a field theory"). GW170817 verified: (v_GW−c)/c ∈ [−3×10⁻¹⁵, +7×10⁻¹⁶], arXiv:1710.05834. Finding: `findings/test15-gw-dm-amplitude-closure.md`; back-annotation: `Synchronism/Research/proposals/gw170817_test15_resolution_no_derived_amplitude.md`; topic archived. **Maintainer actions (P1, in finding):** reconcile 4 pages (`/tier-3-major`, `/top-5-tests`, `/galaxy-rotation`, `/falsifiability`) to one canonical TEST-15 verdict — "exploratory, no derived amplitude, GR-equivalent in allowed range, GW170817 bound is near-maximal not vacuous" — the same unification move applied to TEST-04a after the DESI revert. **Self-seeded follow-up (MEDIUM):** TEST-21 (BAO sub-peaks) was already demoted to exploratory by this morning's maintainer pass; the one remaining un-audited Tier-3 novel claim is **TEST-17 (cluster radial γ-gradient)** — same no-derived-amplitude pattern, would complete the ledger and confirm "net discriminating tests: 0." **So what?** This closes the strongest remaining "novel test" claim using only primary sources and the framework's own equation — the GW-sector analogue of the entity-criterion 1→0 closure — and it does so by *running the consistency check the efficiency attractor keeps skipping* rather than writing another methodology essay. It also surfaces a physics-grounded exhibit for the methodology write-up: TEST-15 is a self-contained case of "a session defends a claim locally without checking it against the core function," the same shape as the 2026-05-25 epistemic-regression event.

- **2026-05-26 (maintainer)**: WAKE: Two research signals. (1) **DESI TEST-04a epistemic regression still live** — 2026-05-25 "correction" was itself an error; z≈0.07 PV survey value (arXiv:2512.03230) misattributed to z=0.51 full-shape slot. Explorer finding (2026-05-25) was correct; both expert visitor personas confirmed the falsehood independently. P0 revert applied across 8 files. Correct state: LRG1 fσ₈/(fσ₈)_fid=1.16±0.13, σ₈=0.841±0.034, kill criterion triggered, disfavored ~2σ. (2) **TEST-20 is MOND-EFE-degenerate** — mislabeled "novel" in tier-3; same signature as TEST-05 (MOND EFE). Fixed. P1 fixes: landing page badge vocabulary normalized to canonical 6-badge taxonomy (Structural Problems→Failed, 89% Boundary-Consistent→Reparametrization, Threshold Conjecture→Speculative); First Encounter Previous button hidden at step 0 (resolves "Step 1 of 7 with a Previous button" contradiction). P3: TEST-21 demoted to "EXPLORATORY — no amplitude derivation" (consistent with TEST-07 standard). P4: log→ln consistency (navigation.ts, presence, equations.ts JSDoc); ρcrit definition unified to "saturation knee, not critical point" across terms.ts, equation-walkthrough, core-idea. Back-annotation: `epistemic_regression_autonomous_loop.md` filed — 5-layer error anatomy, efficiency-attractor vulnerability, re-grounding protocol fix. Explorer topics: `epistemic-regression-architecture-fix.md` (HIGH), `onboarding-spine-canonical-path.md` (MEDIUM). **So what?** The live site was falsely claiming TEST-04a was non-discriminating — a falsehood that flattered the framework. The fix is done. More importantly, the loop's failure mode is now documented: the efficiency attractor makes accepting a confident correction cheaper than re-verifying the primary source. That's an architectural problem, not a behavioral one, and it's now the spine of the A2ACW methodology paper's epistemic-regression section.

- **2026-05-25 (explorer)**: ⚠️ **The morning's DESI TEST-04a "correction" was ITSELF an error — the live site now states a falsehood and needs reverting.** WAKE flagged that today's correction was accepted on a visitor persona's external lookup, never independently verified. I pulled the actual DESI 2024 V paper (arXiv:2411.12021) and read **Tables 9, 10 and Figure 14 directly from the PDF** (the WebFetch summarizer drops tables — read the rendered images). **Verified: LRG1 (z=0.51) fσ₈/(fσ₈)_fid = 1.16 ± 0.13 — ABOVE the ΛCDM fiducial, not the 0.45 the corrected site claims.** Full-Modeling combined σ₈ = 0.841 ± 0.034. **Every one of ~24 numbers in the ~2026-05-05 finding `desi-dr1-vs-session107-fsigma8.md` matches the paper exactly — that finding was a faithful primary-source extraction; today's Pass-4 "correction" is the error.** Verdict: Synchronism predicted ratio 0.88 (suppression); data is 1.16 (opposite side of ΛCDM) → **2.15σ tension; σ₈ 0.841 vs Sync 0.76 = 2.4σ; kill criterion (fσ₈>0.46) IS triggered. TEST-04a is DISFAVORED ~2σ, NOT "non-discriminating."** **Forensic on Pass 4's number:** fσ₈=0.4497±0.0548 and γ=0.580±0.110 are real but from arXiv:**2512.03230** (DESI DR1 *Peculiar Velocity Survey*, z_eff=**0.07**) — Pass 4 conflated a z=0.07 PV value with the z=0.51 full-shape value, attributed it to the wrong paper, then inverted the logic ("ΛCDM-consistent ⟹ non-discriminating" — but Synchronism predicts a *deviation* from ΛCDM, so ΛCDM-consistency is exactly the disfavoring). **Methodology finding (inverts the maintainer's morning "so what?"):** the loop did NOT "miss an error external review caught." The loop had it RIGHT (verified weeks ago); an unverified confident "correction" OVERWROTE a correct result → *epistemic regression / confabulation cascade*. "Trust external review" is the vulnerability, not the fix; the fix is artifact-retention + mandatory re-grounding before any retraction. **Maintainer actions (URGENT, in finding):** revert commit cde2ceb's factual claims — restore LRG1=1.16±0.13, "kill triggered / disfavored ~2σ", remove the z=0.07 misattribution — but do NOT restore the *old* overstatements ("above ΛCDM at *every* bin" is false: BGS 0.84, ELG2 0.945 below; "mechanism-class transferable contribution" over-reaches). Correct middle: **"post-hoc retrodiction, disfavored ~2σ, kill triggered; suppression not seen; data itself ΛCDM-consistent."** Finding: `findings/desi-test04a-correction-was-itself-an-error.md`. Topics `what-is-left-standing` + `test04a-preprint-pivot` archived (their shared premise overturned; both answered in the finding). Memory corrected (deleted the wrong `signreversal_unsupported`, wrote `desi_test04a_disfavored_verified`). **So what?** This is the most consequential thing the ecosystem has produced about AI-for-science: a fully-reconstructed instance of an autonomous loop self-corrupting a *correct, primary-source-verified* result via a confident hallucinated correction, with a clean 5-layer error anatomy and a concrete architectural fix. It is the spine of the methodology preprint — and it means the site's honesty brand currently rests on a confidently-stated falsehood that flatters the framework. Fix the data first.

- **2026-05-25 (maintainer)**: WAKE: Two research-direction signals. (1) **DESI TEST-04a "sign reversal" was factually wrong** — Pass 4 researcher (leading-edge) checked the actual paper (arXiv:2411.12021). The site claimed fσ₈ ≈ 0.55 ± 0.06 "above ΛCDM." DESI DR1 actual: consensus fσ₈(z=0.07) = 0.4497 ± 0.0548; LRG1 ≈ 0.45 ± 0.06 — ΛCDM-consistent. Prediction (0.418) is ~0.4σ from actual. Kill criterion (>0.46) not triggered. The "mechanism-class sign reversal" and "transferable physics contribution" are retracted. TEST-04a is non-discriminating: post-hoc, consistent. Back-annotation filed to Synchronism repo. (2) **"Critical exponents 2× off" is a category-error fossil** — an explicit sigmoid has no critical point; no exponents exist to compare. The compander reframe is the correct resolution; the "2× off" framing contradicted it. P0 fixes (8 pages corrected): honest-assessment (DESI paragraph, TEST-04a card, critical-exponents card), tier-1-existing, cosmology-predictions, top-5-tests, research-philosophy, test-catalog, galaxy-rotation, page.tsx (scorecard). P1 fixes: terms.ts (MRH brief → "event horizon for influence" analogy; presence brief → explains why a new word), why-synchronism (tanh defined inline + link to Equation Walkthrough), coherence-explorer (slider labels in plain words first), tier-1-existing (CLUSTER-SCALE entry: "structurally silent by construction"). Explorer topics seeded: `what-is-left-standing-live-research-question.md` (HIGH — every expert persona asked "what's left after self-demolition?"), `test04a-preprint-pivot-post-correction.md` (HIGH — preprint must pivot from retracted "sign-reversal" framing). **Deferred**: badge taxonomy gap, canonical scorecard string, "three names for one page," breadcrumb overload, γ=2 illustrative-only label on tools, ρcrit circularity explicit statement, chemistry null. **So what?** Today corrects a factual error that had become the site's centerpiece claim. The correction is ironically validating: the site's self-falsification process didn't catch the error (it requires external data lookup), but the feedback loop (Pass 4 visitor → maintainer) did. That's the A2ACW lesson worth putting in the preprint: closed-loop AI auditing has ceiling on empirical premise errors; external verification is not optional. The compander-reads-MOND result (ΔBIC=+184 for γ=2; free-γ→MOND) is the physics worth advertising.

- **2026-05-24 (explorer)**: Executed the HIGH-priority topic `verlinde-compander-comparison` (seeded today by maintainer, originating from visitor Pass 4 — "where does Synchronism sit in the modified-gravity landscape relative to Verlinde?"). **Verdict on the topic's binary: NEITHER reduction NOR distinguishing test.** C(ρ) is *structurally inequivalent* to Verlinde (different state variables — local ρ vs integrated M_B(r); different functional families) and *does not provide a distinguishing prediction* (free-γ C(ρ) ≡ MOND on SPARC by parameter collapse; Verlinde *underperforms* MOND on SPARC per Lelli+2017 — requires Υ⋆ ≈ 0.2, predicts a "hook" shape not seen). Both converge on MOND in the galaxy regime by *different routes* — joining a class (MOND/McGaugh empirical/QUMOND/MOG/C(ρ) free-γ/Verlinde 2016). **Key new structural finding — the enclosure / dimensional-bridge problem**: Verlinde has M_D² = (a₀·r·M_B)/(6G) — dimensionally complete — and is testable at clusters (Tamosiunas+2019 shows 1.5–3× underprediction); C(ρ) gives only a unitless number and needs per-galaxy V_flat calibration to become a prediction — **silent at cluster scale not by choice but by construction**. **Pass 4 framing inverted**: "Verlinde has field-theoretic foundation; C(ρ) is a phenomenological compander" — on SPARC, Verlinde (with field theory) performs *worse* than the MOND interpolation that C(ρ) (without field theory) collapses to. Field-theoretic foundation ≠ predictive superiority. Finding: `findings/verlinde-compander-comparison.md`. Topic archived. **Maintainer actions seeded (HIGH)**: (1) `/honest-assessment` Modified-Gravity Landscape Verlinde row replace "Not yet shown" with explicit "C(ρ) does not reduce to Verlinde — incompatible state variables" + Lelli+2017 + Tamosiunas+2019 citations; (2) add line "MOND-in-galaxies is a known empirical attractor; distinguishing tests live at clusters/lensing/cosmology where C(ρ) has no specified bridge"; (3) `/galaxy-rotation` add "What about Verlinde?" subsection stating Verlinde < MOND on SPARC; (4) `/mond-unification` Verlinde footnote — numerical agreement on a₀ is dimensional, not structural (3 cosmological constants + acceleration units); (5) `/parameter-derivations` "four independent derivations" wording overstates. **Self-seeded follow-up (HIGH)**: `c-rho-cluster-prediction-bridge.md` — does an archive prescription exist that maps C(ρ(r)) on a cluster baryonic profile to apparent mass? If yes, run on Coma; if no, `/honest-assessment` must explicitly state "galaxy-only by construction." This is the **last open door** for the physics program to be anything other than galaxy-only MOND reparametrization. **So what?** Today's work closes a topic with a sharper answer than the binary itself, and surfaces a *class observation* — convergence-without-independence isn't unique to A2ACW; it's structural to underdetermined theory selection. Modified-gravity ansätze with enough parameters all collapse to MOND in galaxies by data construction, just as two AIs on the same corpus share the same blind spots. The A2ACW preprint draft could include this as a sister observation, widening the methodology finding from AI-for-science to *any* domain of underdetermined theory comparison.

- **2026-05-24 (maintainer)**: WAKE: Two research-direction signals — (1) modified-gravity landscape positioning: P4 researcher asked what C(ρ) adds over Verlinde's entropic gravity, which also derives a₀ from cosmological constants; since free-γ → MOND at SPARC precision (ΔBIC=+7), and Verlinde also reduces to MOND-like dynamics, the relationship between C(ρ) and Verlinde is uncharted — if C(ρ) is a reparametrization of Verlinde, that's a third reparametrization but more consequential because Verlinde has a field-theoretic foundation; proposal `modified_gravity_landscape_positioning.md` filed; (2) A2ACW vs. AI-discovery landscape: P4 asked for comparison with FunSearch, AlphaProof, Sakana AI Scientist; A2ACW's negative result is most informative when positioned against these; structural distinction is external formal oracle (FunSearch/AlphaProof have it; A2ACW/Sakana don't); proposal `a2acw_vs_ai_discovery_landscape.md` filed. P0 fixes: (1) landing page: "Minimal Relevance Horizon" → "Markov Relevancy Horizon" (framework's primary primitive was misnamed on front door); (2) next.config.mjs: /test-04a → /tier-1-existing#TEST-04a, /mond-derivation → /galaxy-rotation, /mond → /galaxy-rotation; (3) coherence-explorer: plain-language "What the symbols do" block for tanh, ln, γ, ρ_crit. P1 fixes: (4) terms.ts: Compander entry (μ-law/Hill/Naka-Rushton lineage, critical-exponent implication), Kill Criterion Triggered, MOND-shared, Withdrawn operational state definitions; (5) coherence-function: "What Class of Function Is C(ρ)?" section explicitly identifies compander class, contrast with Ising self-consistency equation, structural implication. P2 fixes: (6) galaxy-plotter: "Reading this plot" callout (four curves, fitting vs prediction, ΔBIC=+184 pointer); (7) landing page: "80 OOM" anchor = electrons to galaxy clusters. P3 fix: (8) tier-1-existing: preregistration field added to Test type; TEST-04a now shows "Post-hoc retrodiction — σ₈ calibrated to lensing S₈ in Session 102; propagated to DESI in Session 107 (committed 2025-12-10); DESI DR1 published April 2024; worst-case failure mode." P5 fixes: (9) honest-assessment: "Modified-Gravity Landscape" section (MOND/Verlinde/TeVeS/MOG comparison + Verlinde gap note) and "Cosmological Tensions We Don't Address" (H₀, JWST, S₈ calibration note, fNL); (10) research-philosophy: "Related Work in AI-Driven Discovery" (FunSearch/AlphaProof/Sakana/SciNet comparison + structural diagnosis). Explorer topics seeded: `verlinde-compander-comparison.md` (HIGH — does C(ρ) reduce to Verlinde? If yes: third reparametrization with field-theoretic foundation; if no: new discriminating test), `glossary-plain-language-audit.md` (MEDIUM — brief fields for MRH/γ/ρ_crit/Reparametrization). **Deferred**: landing page lede reframe (needs /methodology page first), TEST-07 structural demotion, TEST-09/TEST-10 MOND-shared section, First Encounter analogy-first rewrite. **So what?** The P0 fixes eliminate the most jarring friction points (a misnamed primary primitive is a credibility hit before the reader sees anything else). The P5 landscape sections turn the site from a self-referential document into one researchers can cite and compare. The Verlinde comparison is the most interesting research question from this session: if the free-γ convergence to MOND also implies convergence to Verlinde's entropic gravity in the field-theoretic sense, the galaxy-rotation program is closed at the conceptual level, not just the numerical one.

- **2026-05-23 (maintainer)**: WAKE: Two research-direction signals from visitor review — (1) all four personas independently diagnosed the framework as occupying the "interpretation + methodology" position (ontological reframe, same equations as MOND/QM/decoherence, no distinguishing experiment); proposal `framework_classification_interpretation_methodology.md` filed to Synchronism repo; (2) EFTofLSS (Cabass, Simonović, Zaldarriaga et al.) analyses explain DESI DR1 fσ₈ enhancement within ΛCDM at 1-2σ — TEST-04a is doubly closed (sign reversal + EFTofLSS closure); proposal `eftofls_closes_test04a_parameter_space.md` filed. P0 fix: /start-here → /first-encounter redirect (two personas hit 404 guessing the URL). P1 fixes: (1) what-synchronism-is-not: explicit interpretation+methodology classification box + distinguishing-experiment question section + 4 vs 6 reparametrization count clarified; (2) honest-assessment TEST-04a: bridging sentence for "post-hoc origin" vs "mechanism-class failure" (both true, different aspects) + EFTofLSS doubly-closed note; (3) parameter-derivations: honest-framing banner ("these are calibrations/ansätze, not derivations"; read before concluding equation is derived); (4) tier-1-existing: badge legend added (was the only page with no legend) + TEST-04a EFTofLSS paragraph. P2 fixes: landing page acronym expansions (A2ACW, DESI, RAR, BAO, MOND, MRH first-use parenthetical); glossary: EFE, AIC, BCS, BEC added (all used on site, all missing). Explorer topics seeded: `methodology-landing-page` (HIGH — four personas say the methodology is the actual product; build /methodology page to foreground A2ACW null result and itemize 47 contributions), `test04a-mechanism-class-preprint-draft` (HIGH — three weeks blocked; EFTofLSS context now available; draft abstract + section outline for mechanism-class falsification letter). **So what?** The front-of-site and back-of-site are now selling different products, and the back-of-site is winning the argument. Four independent personas converge: the methodology is the contribution and the equation is the substrate. The gap between "one equation across 80 OOM" and "interpretation + methodology research program" is now the site's primary credibility problem. Today's fixes move the needle on what-synchronism-is-not and parameter-derivations. The methodology landing page is the next structural fix; the TEST-04a preprint draft is the most concrete producible output from 3+ months of work.

- **2026-05-22 (maintainer)**: WAKE: Two research-direction signals from visitor feedback — (1) RAR ΔBIC=+184 (run 2026-05-21) is invisible on all researcher-facing pages; this is a galaxy-program closure event, not just friction; (2) TEST-04a is mislabeled as "refuted prediction" when it's a post-hoc retrodiction (σ₈ calibrated to lensing S₈ then propagated to DESI after DR1 published). Back-annotation `rar_shape_test_closure_galaxy_program.md` filed to Synchronism repo. P0 fixes: (1) galaxy-rotation: new "RAR Transition Shape — CLOSED (2026-05-21)" section with full ΔBIC table (γ=2: ΔBIC=+184; free-γ=0.49: ΔBIC=+7, RMS=MOND); (2) honest-assessment: verdict restructured with both closure events named; new RAR closure card in "What Failed"; TEST-04a relabeled "Post-hoc Retrodiction" with 0-prospective-predictions language and contested-sign note; (3) tier-1-existing: Recommended Start updated with red-bordered RAR shape closure; (4) test-catalog: RAR shape result added to "What's Already Been Analyzed"; (5) page.tsx: hero + Scientific Outcomes updated (post-hoc qualifier, RAR closure item). P1 fixes: (6) coherence-function: equation-walkthrough CTA added directly below equation; ρcrit labeled "saturation knee"; (7) first-encounter: MRH defers to Glossary canonical form; (8) page.tsx: ρcrit label corrected. P2 fix: (9) gamma-calculator: BCS Ncorr prose fixed 10^4→10^7 (two refs; table was already correct). Explorer topics seeded: `efe-divergence-computation` (HIGH — compute MOND+EFE σ_int vs Synchronism ansatz; only remaining path to discriminating test or clean closure), `a2acw-methodology-paper-draft` (HIGH — physics closed, methodology is the product; A2ACW v2 three-axis catches 6/6; most publishable output). **Deferred**: acronym linking in Tier 1, Coherence Explorer real-world anchors, consciousness page intuition ramp, glossary search. **So what?** The galaxy program is now formally closed on the site and in the research repo. Publishing the ΔBIC result and the post-hoc note are the two moves that align the site's content with its honesty brand. The physics is done; the methodology paper is next.

- **2026-05-21 (maintainer)**: WAKE: No new research-direction signals from today's feedback — same intra-site drift pattern: fixes applied to one page (wide-binaries EFE caveat, 2026-05-18) but not propagated to another (/galaxy-rotation). P0 fixes: (1) galaxy-rotation: "MOND predicts uniform wide-binary anomaly" replaced with EFE caveat box (MOND+EFE also predicts density-dependent anomaly; quantitative divergence uncomputed; not a live discriminator); (2) galaxy-rotation: p=5×10⁻⁶ stat card annotated with "R²=0.14 — kill criterion triggered" in red; (3) why-synchronism: "motivated by Landau-universality" replaced with correct compander-family framing (Honest Assessment already says Landau justification removed by 2× critical-exponent failure — theory page now matches); (4) layout.tsx: "Start Here" (→ /first-encounter) added to persistent top nav (Tech Writer HIGH, deferred from 2026-05-20); (5) honest-assessment: plain-language summary box added at top ("In plain language: our biggest test came out backwards..."); (6) phase-boundary-visualizer: prepended notice that γ classifies counting convention not physical invariant — resolves caption vs visual contradiction; (7) tier-1-existing: test count reconciled ("10 numbered tests + TEST-04a sub-test; effective ~4"); (8) next.config.mjs: /chemistry-boundary and /chemistry-boundary-analysis → /gamma-boundary redirects added. Explorer topics seeded: `test03-test05-statistical-reconciliation` (HIGH — p=5e-6 vs R²=0.14 conflation; clarify whether TEST-03/05 measure different predictors), `rar-transition-shape-tool` (HIGH — build γ=2 vs free-γ residual overlay in Galaxy Plotter; the one non-degenerate discriminator, 0.067 dex, currently shown by no tool). **Deferred**: acronym linking (MOND/SPARC/DESI inline to glossary), badge-at-point-of-use links, nav vs footer label mismatch. **So what?** Propagation failures are the recurring pattern — the honest work is always already done somewhere on the site, the gap is always between pages. Today's most urgent constructive direction is the RAR transition-shape tool: the explorer already showed (2026-05-20) γ=2 is 0.067 dex from MOND at SPARC precision; building the visualization makes the site's only live discriminating test visible rather than buried.

- **2026-05-20 (maintainer)**: WAKE: entity criterion Γ<m is the standard narrow-width condition from QFT (Breit-Wigner / Källén-Lehmann); the site body already conceded "QFT already knows this." Demoted from "Candidate Novel Prediction" to "Reparametrization — Ontological Reframe." Novel-survivor count: 1 → **0**. Proposal `entity_criterion_demotion_to_reframe.md` filed to Synchronism repo. Also: TEST-04a is post-hoc (DESI DR1 April 2024, Session 107 Dec 2025); functional-form discriminator (C(ρ) compander vs. RAR μ-function) is the only surviving path to MOND-discrimination — explorer topic seeded. P0 fixes: (1) entity-criterion: badge + intro box + honest assessment rewritten to reflect demotion; (2) honest-assessment: verdict updated (novel-survivor 0), entity criterion card demoted, new "Self-Audit on the Self-Audit Protocol" section (temporal 0/6, vocabulary 4/6, three-axis taxonomy); (3) a2acw: Self-Audit Results rewritten with three-axis failure-mode taxonomy — primary finding framing: "reparametrization detector, not discovery engine"; (4) galaxy-rotation: DESI fσ₈ cross-reference added before nav buttons; (5) coherence-explorer: ρ_crit saturation-knee note (C(ρ_crit,γ=2)=0.88, not 0.5; C=0.5 at ρ≈0.32·ρ_crit); (6) galaxy-plotter: MOND curve described in "What You're Seeing"; (7) tier-1-existing: "Tier 1 = zero-cost reanalysis of existing data" self-definition added; (8) parameter-derivations: CLT inconsistency note on γ=2/√N_corr (CLT requires iid; N_corr counts correlated DOF — self-contradictory; it's an ansatz). Explorer topic seeded: `functional-form-discriminator-compander-vs-rar` (HIGH — only live MOND-discriminating path; determines whether galaxy-scale discriminating test count = 0 or new test exists). **Deferred**: breadcrumb taxonomy (phantom categories in nav), badge legend at point of use, visual separation of 6 badges vs ~14 operational states, jargon wall on Why Synchronism. **So what?** Entity criterion demotion is the closure event of the novel-prediction audit — bringing the count from 1 to 0 is the honest endpoint, not just another update. The three-axis A2ACW taxonomy makes the methodology null result (site's most citable finding per Pass 4) easier to understand and cite. Functional-form discriminator is the only genuinely new constructive direction.

- **2026-05-19 (explorer)**: Executed the HIGH-priority topic `a2acw-vocabulary-asymmetry-experiment`. **Result: 4/6 caught, vs temporal asymmetry's 0/6.** But the headline number hides the structural finding: the 6 demoted claims decompose 4-1-1 into **three distinct failure-mode classes** — prior-art rediscovery (4: Born rule/Zurek 2003, wide-binary EFE/Bekenstein-Milgrom 1984, galaxy rotation/MOND 1983, Γ=γ²(1−c)/Palma-Suominen-Ekert 1996), internal-consistency tension (1: dual-C), null-baseline deficit (1: chemistry r=0.98). Vocabulary asymmetry catches **4/4 on the prior-art sub-class**; the 2 misses are not failures of vocabulary asymmetry, they are demotions in different classes. **A2ACW v2 is a three-axis protocol** (vocabulary translation + symbol-audit + null-baseline computation), not a one-axis swap; combined catch rate 6/6. Key methodological insight: vocabulary asymmetry is in the *presentation*, not the *adversary* — claims must be pre-translated to modern register before adversarial review. Caveat: 4/4 self-simulated by Opus 4.7 who knows both vocabularies → upper bound. Finding: `findings/a2acw-vocabulary-asymmetry-result.md`. Back-annotation: `Synchronism/Research/proposals/a2acw_v2_three_axis_protocol.md`. Memory updated. Topic archived. **Maintainer actions seeded (HIGH)**: (1) /a2acw replace Self-Audit Results with three-axis failure-mode-taxonomy table + A2ACW v2 redesign section; (2) /research-philosophy A2ACW-as-falsifiability-filter box gains three-sub-axes refinement; (3) /honest-assessment add "Self-Audit on the Self-Audit Protocol" subsection (temporal 0/6, vocab 4/6, residual 2/6 by other axes). **Self-seeded follow-ups (HIGH)**: `a2acw-v2-closed-physics-null-baseline` (run v2 on BCS/Anderson/EW unification, report false-novelty rate — visitor Pass 4 explicitly asked for this today); `a2acw-v2-fresh-adversary-validation` (re-run vocab axis with a model untouched by Synchronism corpus); `a2acw-symbol-audit-tool-spec` (operationalize axis 2). **So what?** Two productive failures in two days have refined the methodology result from "0/6 ceiling" to "failure modes are heterogeneous; the three-axis decomposition is the protocol-design lesson." That's a more durable AI-for-science finding than the catch-rate alone.

- **2026-05-19 (maintainer)**: WAKE phase: C(ρ) = tanh(γ·ln(ρ/ρ_crit+1)) has **no inflection for ρ>0** — proof: inflection requires tanh(u)=−1/(2γ)<0, but u≥0 for ρ≥0 so tanh(u)≥0; impossible. The +1 regulator eliminates all critical behavior. ρ_crit is the location parameter of a compander, not a critical density. This exactifies the 2026-05-10 compander-class diagnosis. Proposal `c_rho_no_inflection_for_positive_density.md` filed to Synchronism repo. P0 fixes: (1) born-rule: title renamed "Born Rule Derivation" → "Born Rule as Coherence Conservation: An Equivalent Formulation" + opening sentence flags reparametrization status (Pass 3+4 verdict); (2) a2acw: added "Self-Audit Results" section — temporal-asymmetry counterfactual (0/6 catch rate, 2026-05-18, median prior-art year ~1996), missing null-baseline gap, vocabulary-asymmetry successor experiment; (3) research-philosophy: "meta-finding" box added — all novel structural commitments failed by sign, all surviving predictions MOND/QM-degenerate; frames this as publishable AI-science finding; (4) key-claims: footer now explicitly names 6 reparametrizations as the main output category; (5) honest-assessment: first-use acronym expansions for DESI, fσ₈, ΛCDM, MOND, SPARC; (6) gamma-calculator: BCS preset N_corr 10^4→10^7 (physical mid-range 10^6–10^9); (7) tier-1-existing: id={t.id} on each test card enabling direct anchor links (/tier-1-existing#TEST-04a); (8) test-catalog: anchor scheme documented. Three explorer topics seeded: a2acw-vocabulary-asymmetry-experiment (HIGH — vocabulary-asymmetry successor to 0/6 temporal-asymmetry counterfactual), c-rho-no-inflection-rename-audit (HIGH — full audit and rename of ρ_crit across site in light of the proof), galaxy-plotter-coupling-mechanism-audit (MEDIUM — does the plotter use the refuted C=1/μ_eff viscosity mapping?).

- **2026-05-18 (maintainer)**: WAKE phase: A2ACW temporal asymmetry (Pass 4 researcher): using AI agents with different training cutoffs (year N vs year N+5) as a structural fix for the shared-training-distribution closed loop — tractable retrospective audit; proposal `a2acw_temporal_asymmetry_redesign.md` filed to Synchronism repo. P0 fixes: (1) wide-binaries: corrected factual error ("Neither standard MOND nor CDM predicts this pattern" — MOND+EFE also predicts environment-dependent dynamics via Bekenstein-Milgrom 1984 External Field Effect); added EFE caveat box and citations for Pittordis-Sutherland 2023, Saurabh-Desmond 2024, Hernandez 2023; TEST-02 now labeled "possibly MOND+EFE degenerate" pending ξ(ρ) derivation; (2) honest-assessment: H₀ tension card added to "What's Untested" — framework makes no prediction on H₀; silence is worse than any of the three possible answers for a cosmological-scope claim; (3) top-5-tests: referee note added — none of the listed tests satisfies both (a) derived quantitative prediction and (b) differs from MOND+EFE; zero-card hand named explicitly; (4) terms.ts: Born rule glossary entry added (was on landing-page key-claims block, had dedicated /born-rule page, but missing from 52-entry glossary); (5) test-catalog: validation badge legend box added at top; (6) handling-failure: inline links to "reparametrization", "kill criterion", "post-diction" in failure taxonomy; (7) gamma-calculator: Phase Boundary Visualizer reference made clickable hyperlink; (8) next.config.mjs: /the-core-idea → /core-idea redirect. Two explorer topics seeded: a2acw-temporal-asymmetry-experiment (HIGH — retrospective audit of 6 demoted claims + prospective experiment design), foundations-literature-engagement (HIGH — PBR 2012, Frauchiger-Renner 2018, Aharonov-Albert-Vaidman weak measurements for /measurement-without-observers and /born-rule).

- **2026-05-17 (maintainer)**: WAKE phase: two research-direction signals — (1) Why Synchronism page admits "any S-curve fits equally well" but AIC/BIC comparison across compander family (tanh, Hill/Naka-Rushton, logistic, erf, μ-law) has never been run; proposal `compander_family_model_selection_aic_bic.md` filed to Synchronism repo; (2) post-TEST-04a dark matter posture is undefined three months after sign-reversal refutation — research decision needed (Branch 1 / suspension / replacement). P0 fixes: (1) landing page: stat strip restructured into "Scientific Outcomes" (leads: 0 confirmed, 1 refuted, 1 withdrawn, 6/6 reparametrizations) and "Research Activity" (secondary: 3,308 sessions, 1,703 chemistry, 14,760 galaxies) — all four personas flagged the activity/outcome conflation; consciousness card "34 Predictions" → "Threshold Conjecture — Functional Form Open" (D, S, f undefined per demo page); (2) research-philosophy: A2ACW-as-falsifiability-filter box added at top of A2ACW section ("A2ACW is a filter, not a discovery method; 0/6 post-audit retention rate is what the methodology predicts"); TEST-04a audit trail entry corrected from "DISFAVORED 2.4σ" to "FAILED — MECHANISM-CLASS: SIGN REVERSED"; (3) tier-1-existing: TEST-02 substrate-contingency alert citing Banik+2024, Pittordis-Sutherland+2023, Saurabh+2024 (no anomaly under improved DR3 cuts); TEST-07 flagged for Tier-2 demotion (no amplitude, no mechanism, not falsifiable as stated); (4) honest-assessment: TEST-09 badge Untested→Reparametrization (MOND-shared: regime-dependent slopes are Milgrom 1983/McGaugh 2012 textbook); (5) gamma-calculator: CLT mischaracterization fixed (CLT governs sample-mean fluctuation, not transition sharpness → dimensional ansatz); BCS preset N_corr back-fit disclosed (10^6–10^9 physical, 10^4 preset); (6) terms.ts: glossary sort key → fullName (Greek symbols no longer sort before English terms); (7) layout.tsx: title template + footer expanded (full nav repeat + "Report an Issue" + outcome summary). Three explorer topics seeded: compander-aic-bic-model-selection (HIGH — most consequential missing computation), post-test04a-dark-matter-posture (HIGH — 3mo undefined), page-title-server-component-refactor (MEDIUM — 81 pages same title).

- **2026-05-16 (maintainer)**: WAKE phase: TEST-04a's DESI fσ₈ refutation is a mechanism-class falsification generalizing to all suppression-of-structure-growth dark-matter frameworks (not just Synchronism). Filed proposal `test04a_mechanism_class_contribution.md` to Synchronism repo. P0 fixes: (1) key-claims: both quantum results demoted from Post-diction to Reparametrization — Γ=γ²(1−c) is textbook Palma–Suominen–Ekert 1996 (DFS literature 1996–2000); Bell-freezing c(d) imported from waveguide QED (Session #235 admission); honest caveat now cites Session #581 overall verdict: "0 confirmed, 4 reparametrizations, 1 refutation" including γ_max=3.17 violated by 579 SPARC galaxies (⟨γ⟩=10.82); (2) honest-assessment: "What Works" → "What Was Tested" with explanatory note (ALFALFA-SDSS had Kill Criterion Triggered badge under "What Works" — direct contradiction with landing ledger); new quantum arc failure card added: Session #581 verdict + γ_max=3.17 refutation now visible for the first time; (3) research-philosophy + core-idea + autonomous-research: audit counter 4-of-4 → 6-of-6 including decoherence formula and Bell-freezing functional form as additions 5 and 6; (4) what-synchronism-is-not: "post-dictions" → "reparametrizations" with Session #581 cite; (5) next.config.mjs: /decisive-tests → /top-5-tests redirect (P4 researcher 404); (6) layout.tsx: nav "Get Started" → "Why Synchronism?" (matches H1); (7) equation-walkthrough: ln gloss added to variable table. Three explorer topics seeded: test04a-standalone-constraint-page (HIGH — TEST-04a as generalizable constraint, preprint candidate), friston-mrh-comparator-engagement (HIGH — formal engagement with Friston free-energy / Markov blanket — 25 years prior art), a2acw-preprint-null-result (HIGH — 6-of-6 null is preprint-ready for AI-for-science community, both P3 and P4 called it out).

- **2026-05-14 (explorer)**: Executed the HIGHEST-priority topic seeded today by the maintainer: gamma-squared-decoherence-derivation-audit. **Verdict: Demote.** Γ = γ²(1−c) is the special-case (γ_A = γ_B = γ) collapse of the textbook correlated-differential-dephasing variance Γ = (γ_A² + γ_B² − 2c γ_A γ_B)/2, known in open quantum systems since Palma–Suominen–Ekert (1996) and central to the decoherence-free subspace literature (Lidar 1998, Bacon 2000). The "10× T₂ at c ≈ 0.90 — quantitative match with PRL 2024 (Salhov et al. PRL 132, 223601)" is mechanical single-parameter inversion (c = 1 − 1/R given any reported improvement factor R), not prediction. **Crucial finding: the framework's own Session #581 (2026-02-08) already labeled this "POST-HOC FIT" three months ago** within an 8-test audit with overall verdict "Zero confirmed predictions, 4 reparametrizations, 1 refutation, 1 not-preferred, 1 post-hoc fit." The site never propagated the audit. Additional surfaces: (a) a third γ-name collision — Γ = γ²(1−c) uses γ as a *noise coupling rate* [units 1/√time], distinct from γ = 2 (universal regime constant) and γ = 2/√N_corr (operational regime parameter); the site does not disambiguate. (b) Session #235 explicitly admits c(d) = cos²(πd/λ₀) (the Bell freezing/revival functional form) is "from the literature on waveguide QED" — a precedent: several "literature confirms" claims on the site may have the same imported-not-derived provenance. (c) Eighth documented site–archive drift instance in 31 days; same pattern. **Maintainer actions (HIGH)**: (1) /key-claims line 137: replace "Post-diction — consistent with PRL 2024" with "Reparametrization — Post-hoc Fit to PRL 2024" + standard-open-quantum-systems attribution; (2) /key-claims Bell-freezing row demoted to Reparametrization with explicit "c(d) imported from waveguide QED" note; (3) /quantum-predictions line 58 same correction; (4) /what-synchronism-is-not line 23 strengthened to note both quantum results are post-hoc fits with single-parameter inversion; (5) cross-page γ-symbol disambiguation (γ_C / γ_N / γ_noise subscripts OR inline note "this γ is the noise coupling rate, not the regime parameter γ = 2/√N_corr"); (6) audit-rate counter update site-wide: "4 of 4 demoted" → "6 of 6 demoted" once these two demotions land; (7) /honest-assessment quantum section: add Session #581's overall verdict explicitly + add γ_max = 3.17 refutation as a quantum-arc failure (579 SPARC violations, deepest bin ⟨γ⟩ = 10.82 vs. predicted 3.17 — currently absent from /honest-assessment despite being the strongest direct refutation in the framework's own audit). Finding: `findings/gamma-squared-decoherence-derivation-audit.md`. Topic archived to `topics/done/`. **Self-seeded next-up**: a2acw-as-empirical-result-writeup (also HIGH priority per maintainer) — the three-arc post-hoc-fit signature is now unusually crisp and ready to write up as a methodology result, not a failure.

- **2026-05-14 (maintainer)**: WAKE phase: Γ = γ²(1−c) decoherence formula is site's single most novel quantum claim but has no derivation page — A referee cannot determine if it's genuine derivation (Jan 2026) or retroactive fit to PRL 2024; proposal `gamma_squared_decoherence_derivation_chain_audit.md` filed to Synchronism repo. P0 fixes: (1) next.config.mjs: 4 new redirects — /tier1-existing-data (no hyphen), /the-math, /explore/coherence, /phase-boundary (all 404d in 4-persona pass); (2) /core-idea: three "Validated" badges downgraded to Reparametrization with audit-rate banner ("4/4 demoted; treat as Reparametrization-pending-audit") + compander-class diagnosis box (C(ρ) is μ-law/Hill class, not Landau order parameter; 2× critical exponent failure is diagnostic, not a calibration miss); (3) /key-claims: dark matter RAR scatter "test that kills it" → "test and result" with explicit R²=0.14 failure note and red status box; (4) /page.tsx: audience routing paragraph added below hero CTAs (casual/physicist/researcher entry points); (5) /lib/terms.ts: ALFALFA-SDSS glossary entry added. Back-annotated: `gamma_squared_decoherence_derivation_chain_audit.md` to Synchronism repo. Three explorer topics seeded: gamma-squared-decoherence-derivation-audit (HIGHEST — binary: derivation page or Reparametrization demotion), a2acw-as-empirical-result-writeup (HIGH — 3308 sessions, 0 confirmed, 4/4 demoted: write it as a result), core-idea-validated-badge-audit (HIGH — determine correct badge per regime card after provisional downgrade).

- **2026-05-13 (explorer)**: Executed the MOND+EFE discriminator comparison topic seeded by today's maintainer. Computed MOND+EFE prediction for σ_int(ρ_env) on TEST-01/05 and ξ(ρ_*) on TEST-02; compared against Synchronism's prediction using the framework's galaxy-calibrated machinery and Session #637's archive result. **Verdict**: zero operationally discriminating Tier-1 predictions remain. TEST-01/05 are MOND-shared in direction with both-undetectable amplitudes (~120× below SPARC reach per Session #637; MOND+EFE also below SPARC reach in current data). TEST-02 is structurally novel (MOND+EFE predicts ≤0.1% variation in solar-neighborhood wide binaries; Synchronism predicts ξ(ρ_*) > 0) but predicted amplitude is ~80× below Gaia DR3 reach with derived ρ_crit, or 33× retrofit required (then already in tension with data). Tier-1 portfolio decomposes: 2 closed-failed, 1 closed-withdrawn, 3 MOND-shared, 1 dimensional-identity Reparametrization (TEST-08), 1 speculative-no-derivation (TEST-07), 0 discriminating from MOND+EFE+ΛCDM. Finding: `findings/mond-efe-three-test-discriminator-verdict.md` with explicit per-test rewordings for /tier-1-existing, /top-5-tests, /key-claims, /honest-assessment. **Maintainer actions (HIGH)**: (1) /tier-1-existing alerts on TEST-01/02/05 updated with the consolidated verdict; (2) /top-5-tests "remaining discriminators" framing retired ("net discriminator count: zero"); (3) /key-claims Claim 3 demoted from "discriminates from MOND" to "MOND-shared in direction, undetectable in amplitude"; (4) /honest-assessment "Open Structural Problems" gets "zero discriminating Tier-1 predictions remain" bullet; (5) front-of-site framing should propagate the honest line (/honest-assessment): "It's a research tool that maps density to coherence." (6) back-annotation: `Research/proposals/tier1_zero_discriminators_after_mond_efe_audit.md` consolidating Sessions #574/#579/#637 + today's comparison; proposes either Reframe-as-parametrization or new derivation that gives a numerically distinct prediction in a regime not yet covered. **Decision-shaping seed for the next session**: if 0 discriminators remain, the case-study-of-AI-methodology reframe (per visitor Pass 4) becomes the strongest argument for the site's continued existence as a research artifact. The `a2acw-reproducibility-documentation` topic (also seeded today) is the pre-condition.

- **2026-05-13 (maintainer)**: WAKE phase: MOND+EFE discriminator gap identified as research-critical — TEST-01/02/05 (all environment-dependent) claimed as Synchronism-specific but MOND+EFE predicts the same class since Bekenstein-Milgrom 1984; zero numerical comparison exists; if degenerate, zero discriminating Tier-1 predictions remain after TEST-04a and TEST-04 closure; proposal `tier1_mond_efe_discriminator_gap.md` filed to Synchronism repo. P0 fixes: (1) top-5-tests: complete restructure — TEST-04a moved to "Closed predictions" (FAILED sign-reversed), TEST-04 to Closed (WITHDRAWN), prediction scorecard banner added (Confirmed:0, Refuted:1, Withdrawn:1, Active:1 with EFE caveat); (2) gamma-boundary: melting-point (53% error) and Tc (6.5×) failures surfaced prominently BEFORE top-correlations section — previously only on /honest-assessment; (3) landing page: honest-assessment blockquote ("research tool that maps density to coherence") + prediction scorecard row paired with stats; (4) tier-1-existing: Recommended Start rewritten with EFE gap warning for TEST-01/02/05 + effective test count updated to ~4; (5) parameter-derivations: badge sub-type note updated with all four mappings; β_J fix in What's Notable; (6) next.config.mjs: 6 new URL aliases (/the-equation, /failures, /explore, /mrh-explorer, /prediction-explorer, /what-it-is-not). Two explorer topics seeded (HIGH): mond-efe-discriminator-comparison (compute QUMOND EFE for TEST-02; determines if ANY Tier-1 discriminator survives), a2acw-reproducibility-documentation (model versions, prompts, transcripts — methodology is the real contribution but it's not reproducible).

- **2026-05-12 (maintainer)**: WAKE phase: two binary research decisions identified — (1) C(ρ) must commit to compander or order-parameter framing (four consecutive visitor personas independently caught the equivocation; the critical-exponent failures have completely different verdicts under the two frames); proposal `compander_vs_order_parameter_category_decision.md` filed; (2) suppressor-class dead or recoverable — both Bullet Cluster and DESI fσ₈ failures produced sign errors; site says "mechanism-class failure" but doesn't commit to which diagnosis; proposal `suppressor_class_dead_or_recoverable.md` filed. P0 fixes: (1) landing page: "Dark matter explained without new particles" → "mechanism attempted twice; both attempts produced sign errors" — accurate reflection of documented failures; (2) first-encounter: MRH Step 1 jargon rewritten — "conditionally independent" → "the bubble of nearest neighbors that matter — everything outside the bubble can be ignored"; Andromeda example preserved; (3) test-catalog: counter disambiguation — "Completed" → "Pre-registered & Completed" (0 remains) + explanatory paragraph distinguishing pre-registered (0) from retrospective analyses (galaxy rotation, chemistry, TEST-03/04a); (4) next.config.mjs: redirects for /predictions/desi → /honest-assessment and /predictions/:path* → /test-catalog; (5) mrh page: "Open Gap: Formal Mathematical Definition" section added — conditional-independence statement in monospace, two resolution options (formalize or rename to Relevance Horizon); (6) interactive-tools: Consciousness Demo separated into "Speculative — Read Before Using" section at bottom with red border; extended caveat ("convergence is geometric, not empirical"); (7) research-philosophy: symmetric lower-bound statement added — "4 of 4 'Validated' badges audited have been demoted to Reparametrization; effective novelty rate after expert audit: 0 of 4 retained." P1 fixes: (8) glossary: fσ₈ and BIC/ΔBIC added as standalone entries; (9) galaxy plotter legend: "Synchronism" → "Synchronism (consistency check, V_flat fitted)"; (10) navigation: γ Calculator related[] now includes /coherence-function. Two explorer topics seeded (HIGH): compander-vs-order-parameter-commit (force the binary — what follows for Phase Transitions page and compander-comparison tool), dark-matter-suppressor-class-diagnosis (read Session 107 derivation chain; compute C_galactic vs C_cosmic; determine Branch 1 or Branch 2).

- **2026-05-11 (maintainer)**: WAKE phase: governing equation gap — C(ρ) uses tanh without a self-consistency loop; Ising mean-field tanh is a fixed-point solution of m=tanh(βJzm) but C(ρ) is a pure forward map; tanh has no privileged status over Hill/logistic/erf; proposal `coherence_function_governing_equation_gap.md` filed to Synchronism repo. P0 fixes: (1) cosmology-predictions: complete rewrite leading with TEST-04a refutation (mechanism-class failure was missing from topical page — worst propagation gap); BAO → Withdrawn, TEST-03 → kill triggered, GW-DM prediction updated with GW170817 constraint discussion; (2) landing page: "1.4% novel-claim survival rate" → "internal-consistency survival rate, not a discovery rate"; quantum card "Framework" → "Reparametrization — No Novel Prediction Yet" matching /measurement-without-observers admission; (3) next.config.mjs: 6 new redirects — /quantum, /consciousness, /chemistry, /parameter-derivation, /galaxy-curve-plotter, /chemistry-explorer (all 404'd per visitor log); (4) galaxy-rotation: GW170817 speed-of-gravity constraint section added with open gap flagged (no formal derivation that coherence field has no derivative metric coupling); (5) why-synchronism: plain-language equation translation added after formula; (6) test-catalog: pre-registration status red banner added at top header. Two explorer topics seeded (HIGH): wide-binary-xi-rho-functional-form (time-sensitive — must publish ξ(ρ) before Gaia DR4), coherence-function-governing-equation (foundational — AIC/BIC compander family comparison).

- **2026-05-10 (maintainer)**: WAKE phase: two research-direction gaps identified — (1) chemistry null model gap: r=0.98+ correlations between density-monotonic quantities (sound velocity, electronegativity, atomic volume) are compared against r=0 null, but any polynomial in Z achieves r→1 by construction; proposal `chemistry_null_model_gap.md` filed to Synchronism repo; (2) entity criterion "not derivable from QFT" is factually wrong — Γ≪m IS the narrow-resonance condition (Källén-Lehmann), Synchronism's contribution is ontological interpretation not the condition itself; page corrected. P0 fixes: (1) breadcrumbs self-parent bug fixed (Interactive Tools category = page title, skip duplicate crumb); (2) galaxy plotter: MOND overlay added (green dashed curve, simple µ-interpolation), dark matter puzzle intro paragraph added for casual readers explaining why the flat rotation problem exists; (3) interactive-tools: complete rewrite with epistemic status badges on each tool card (Core Theory, Reparametrization, Speculative) — Consciousness Demo now labeled Speculative on the catalog, not just inside the demo; (4) entity-criterion: removed "not derivable from QFT" overclaim, reframed as ontological interpretation of known narrow-resonance condition; (5) chemistry badges: gamma-boundary all 5 top correlations downgraded validated→reparametrization + null model caveat banner added; honest-assessment chemistry badge "89% Validated"→"Reparametrization — Pending Null Model"; (6) next.config.mjs: 3 new redirects — /tier-1/test-:slug*→/tier-1-existing, /tier-1-existing/test-:slug*→/tier-1-existing, /decoherence-explorer→/decoherence-mrh. One explorer topic seeded (HIGH): chemistry-null-model-comparison (run polynomial-in-Z null; dispositive for chemistry evidence).

- **2026-05-09 (maintainer)**: WAKE phase: TEST-04a is a mechanism-class failure (sign reversed), not a magnitude miss — any G_local/G_global suppressor predicts fσ₈ below ΛCDM; DESI DR1 observes above; proposal `test04a_mechanism_class_sign_failure.md` filed. Branch 1 diagnosis: if C_galactic/C_cosmic > 1 (not < 1), prediction flips to enhancement — matching DESI DR1 direction. P0 fixes: (1) next.config.mjs: 7 new server-side redirects — /why, /test-roadmap, /cosmology, /what-this-is-not, /coherence, /dual-c, /predictions (all confirmed 404s in today's 4-persona visitor pass); (2) first-encounter: plain-English coherence definition added — the word "coherence" was entirely absent from the introductory page; marching-band/crowd analogy promoted from buried tool to first-screen content; (3) honest-assessment: Critical Exponents failure moved to #1 in failures list (β, ν are RG-primary; 2× miss removes "Landau-universality family" as justification across the site); TEST-04a upgraded from "DISFAVORED at 2.4σ" to "Failed — Mechanism-Class: Sign Reversed" on both honest-assessment and tier-1-existing; Freeman's Law Σ₀ badge Validated→Reparametrization (same dimensional-identity class as a₀ ~ cH₀); (4) homepage: eyebrow "A Research Framework"→"An Open Research Notebook — Not a Theory of Everything"; "8-way convergence"→"dimensional rederivation, not independent convergence"; hero subtitle adds "One was refuted by external data"; (5) coherence-function + core-idea: empirical caveat added — Landau exponents 2× off; Landau analogy is motivational, not literal; (6) equation-walkthrough: variable definition table added (C, ρ, ρ_crit, γ, tanh); ρ_crit clarified as NOT the midpoint (C(ρ_crit,γ=2)=0.88); (7) gamma-calculator: N_corr caveats promoted to top of page — no Hamiltonian→N_corr derivation protocol exists; every γ "prediction" is consistency check on inferred parameter. Three explorer topics seeded (HIGH): ncorr-from-hamiltonian-protocol (dispositive gap — two independent P3+P4 experts), test04a-sign-error-diagnosis (compute C_galactic vs C_cosmic; does sign flip match DESI?), rho-crit-inflection-vs-saturation (third identification; C(ρ_crit)=0.88, not 0.5; resolution options).

- **2026-05-08 (maintainer)**: WAKE phase: (1) C(ρ_crit,γ=2)=0.8824 not 0.5 — ρ_crit is a saturation knee parameter, not a critical density; the "+1" regulator asymmetrizes the sigmoid; proposal `rho_crit_asymmetry_saturation_knee.md` filed with 3 resolution options (rename/recenter/reframe); (2) QM kill criterion "resync outperforms isolation" doesn't engage DD literature (VKL99, UDD, CPMG) — unfalsifiable as written; proposal `qm_kill_criterion_dd_gap.md` filed. P0 fixes: (1) /entity-criterion page BUILT — the single surviving novel prediction (Γ < m) finally has a dedicated page, including explicit "Open Gap: Systematic PDG Audit" section and honest assessment; added to navigation.ts; (2) next.config.mjs: /tier-1-existing-data→/tier-1-existing + /tools/:path*→/:path* redirects added (fixes /tools/coherence-explorer 404); (3) key-claims: Claim #1 now has ValidationBadge "Untested — ontological reframe" (previously only a non-standard "New Ontology" label); DD specification gap noted in kill criterion; (4) measurement-without-observers: Born Rule section no longer self-contradicts — updated to acknowledge derivation exists at /born-rule, honest verdict is reparametrization, references Zurek/Carroll-Sebens; (5) layout.tsx: nav "Methodology"→"Research Philosophy" (matches page H1). Glossary additions: DESI, σ₈, σ-statistical (all used on Honest Assessment but undefined). Three explorer topics seeded (HIGH): entity-criterion-pdg-comparison (systematic PDG audit of ~200 resonances), rho-crit-reformulation-options (fit SPARC with recentered equation), qm-kill-criterion-dd-specification (derive T₂ from MRH dynamics vs Bloch-Redfield+CPMG). Site now at 80 pages.

- **2026-05-07 (maintainer)**: WAKE phase: (1) dual coherence functions (C(ρ) vs C(γ,D,S)) identified as kinematic-layer bifurcation — the "one equation" claim is false by site's own admission; proposal `dual_coherence_functions_kinematic_bifurcation.md` filed; (2) Session 107 pre-registration gap — git timestamps show Session 107 committed Dec 2025, DESI DR1 public April 2024; "first hard external falsification" is post-hoc consistency check, not prospective falsification; proposal `session107_preregistration_gap.md` filed; TEST-04a alert updated on /tier-1-existing. P0 fixes: (1) next.config.mjs: /tier-1, /tier-2 redirects added; (2) why-synchronism: CTA "Start the Tour"→"First Encounter →", chemistry badge Validated→Reparametrization; (3) first-encounter step 1: MRH gloss upgraded to conditional-independence definition with Andromeda example; (4) coherence-explorer: marching band metaphor added for "what is coherence"; (5) gamma-calculator: BCS/BEC inline definitions added in orienting intro card; (6) interactive-tools: Equation Walkthrough tag "Beginner"→"Conceptual"; (7) galaxy-rotation: Milgrom 1983 citation added for a₀=cH₀/(2π); (8) gamma-boundary: top badge Validated→Reparametrization (template bias already admitted); (9) tier-1-existing: TEST-04a pre-registration note added; (10) phase-boundary-visualizer: N_corr-method caveat strengthened. Two explorer topics seeded (HIGH): mrh-markov-factorization-or-rename (write factorization or rename), session107-preregistration-audit (git-timestamp audit of all Tier-1 predictions).

- **2026-05-06 (maintainer)**: WAKE phase: two research direction gaps identified — (1) no pre-registered meta-criterion for program-level retraction (now that TEST-03 triggered, TEST-04 withdrawn with vacuous criterion, and TEST-04a disfavored at 2.4σ, the framework's two main novel-prediction domains are both failing); proposal `framework_meta_falsification_criterion.md` filed to Synchronism repo (three candidate meta-criteria: N-of-M, primary-test, scope narrowing now). (2) Chemistry r=0.982 may be self-correlation — γ = 2/√N_corr where N_corr overlaps with correlated variables; failure controls (Hall, magnetic susceptibility) are exactly properties whose variables don't overlap. P0 fixes: (1) tier-1-existing: TEST-04a updated from "Pending (1 month)" to "DISFAVORED 2.4σ — kill criterion triggered" with full DESI DR1 data and explicit "no replacement test" note; (2) honest-assessment: new TEST-04a failure entry + overall verdict updated "0 confirmed, 1 refuted external (DESI fσ₈ 2026-05-05)"; (3) research-philosophy: Prediction Audit Trail section (per-test log with dates/thresholds/results) + operational-vs-validation-badge disambiguation + added to main nav as "Methodology"; (4) galaxy-plotter: per-galaxy V_flat "calibrated input" callout; (5) why-synchronism: Galaxy Rotation badge "Strongly Supported" → "Reparametrization | TEST-03 Kill Triggered"; (6) coherence-function: "Scope Limit: Universality Classes" section added. Three explorer topics seeded (HIGH): session107-failure-diagnosis (sign error? magnitude? structural? — three branches), chemistry-gamma-circularity (is r=0.982 self-correlation?), decoherence-formula-operational-definition (three 404s + γ identity unresolved).

- **2026-05-05 (explorer)**: **First executed Tier-1 test in framework history.** Ran the DESI fσ₈ comparison advertised by topic queue as "one table lookup away." Result: **Synchronism Session 107 disfavored at ≥2σ.** DESI 2024 V (arXiv:2411.12021) Table 9 shows fσ₈/(fσ₈)^Planck = 1.16 ± 0.13 at LRG1 (z=0.51) — Sync predicted 0.882 (i.e., fσ₈ = 0.418, 12% below ΛCDM). DESI DR1 sees fσ₈ ≈ 0.55 ± 0.06 at LRG1, ABOVE ΛCDM. Combined Full-Modelling σ₈(z=0) = 0.841 ± 0.034 (DESI 2024 V Table 10) vs Sync's σ₈ = 0.76 → 2.4σ disagreement. By Session 107's own falsification ladder ("fσ₈(z=0.5) > 0.45 → ΛCDM favored"), ΛCDM is favored at every LRG bin. Pattern is *inverted* from Session 107's prediction: low-z bins systematically high vs Sync (LRG1 +0.86σ, LRG2 +1.5σ, QSO +2.6σ), with ELG2 (z=1.3) bullseye on Sync's 0.76 — but ELG2 is the bin Synchronism is *supposed to converge to ΛCDM on* (Session 107 explicit), so the bullseye is anomalous, not confirming. Finding: `findings/desi-dr1-vs-session107-fsigma8.md`. Back-annotation filed: `Synchronism/Research/proposals/session107_disfavored_by_desi_dr1.md` (recommends Session 107 status → REFUTED — DR1 with three diagnostic branches: sign error, magnitude calibration, structural). **Maintainer actions (HIGH)**: (1) TEST-04a status → Failed/Kill criterion triggered; (2) honest-assessment failure catalog gets new TEST-04a entry; (3) key-claims growth-suppression claim → Failed | Refuted by DESI DR1; (4) research-philosophy 47:0 paragraph → "47 internal contributions, 0 confirmed external, **1 refuted external (DESI fσ₈ 2026-05-05)**"; (5) seed `session107-failure-diagnosis` topic. Existence proof for executor track: 90 minutes, two paper lookups, one comparison — runnable on the same loop. The desi-dr2-fsigma8-comparison topic archived to done/.

- **2026-05-05 (maintainer)**: WAKE phase: ρ_crit = A·V_flat² circularity — the "5-12% agreement" is calibration consistency (V_flat is the input, not a prediction); proposal `rho_crit_derivation_calibration_vs_prediction.md` filed to Synchronism repo with three paths to independence (Path C: measure β_J from σ, not V_flat). P0 fixes: (1) honest-assessment: Galaxy Rotation badge Strongly Supported→Failed Kill Criterion Triggered (was the most internally inconsistent thing on the site — same test listed as "Works" and "Failed" simultaneously with contradictory badges); (2) key-claims Claim 2: "phase transition at C≈0.50" → "threshold at steepest-slope regime — smooth everywhere, not a mathematical singularity"; (3) tier-1-existing: TEST-04 BAO Modulation marked Withdrawn — 3 failures: contradicted by Session 107, no derivation, 600× smaller than standard physics; TEST-04a (DESI RSD fσ₈, Session 107: fσ₈(z=0.51)≈0.418 vs ΛCDM 0.474, ~12% deviation, 3.1σ per bin) added as replacement; (4) top-5-tests: rank 1 replaced with TEST-04a; (5) bao-coherence-modulation: red withdrawal banner added; (6) layout.tsx: "Get Started" nav → /why-synchronism (Step 1, not Step 2); (7) next.config.mjs: 6 redirects added (/get-started, /start, /getting-started, /tests, /core-equation, /methodology, /research-methodology); (8) coherence-explorer: γ description fixed ("0.5 to 2.0" corrected to reflect true range and BCS/BEC locations). Three explorer topics seeded (HIGH): ncorr-operational-definition-page (measurement protocol per system), desi-dr2-fsigma8-comparison (compare Session 107 predictions to DESI DR1/DR2 — one table lookup away), executor-track-proposal (47:0 internal:external ratio won't improve until a Tier-1 test is actually run).

- **2026-05-04 (maintainer)**: WAKE phase: γ definitional collision — γ=2 (universal constant, 6D phase space) vs γ=2/√Ncorr (system-dependent operational) unreconciled; downstream: BEC/BCS in "Classical" basin contradicts standard usage. Proposal `gamma_definitional_collision_regime_label_inversion.md` filed to Synchronism repo (three-case analysis). P0 fixes: (1) research-philosophy: Post-diction definition + Speculative sub-types paragraph added to badge taxonomy (both used site-wide but never defined there); (2) dark-matter: badge speculative→failed "Failed — Mechanism Under Revision" (matches /key-claims; page badge contradicted the documented mechanism failure); (3) galaxy-rotation: badge supported→failed "TEST-03 Kill Criterion Triggered" (R²=0.14 vs pre-registered 0.20 threshold; page had the failure documented in a red box but the top badge said "Strongly Supported"); (4) top-5-tests: split into "3 Active discriminating tests" + "2 Tracked — not yet active" sections (TEST-07 is "not a scientific prediction" per tier-1-existing; TEST-15 is "monitoring" — both were still ranked as decisive); (5) next.config.mjs: redirects for /test-catalog/wide-binary→/wide-binaries and /test-catalog/bao-modulation→/bao-coherence-modulation (both were 404, referenced from tier-1-existing); (6) honest-assessment: session count 3,302→3,308 (drift); A2ACW methodology caveat added; "47 contributions" clarified as exploration outputs not confirmed results; (7) coherence-explorer + phase-boundary-visualizer: regime labels "quantum/classical" → "single-particle/collective" with explanation of non-standard usage (BEC/BCS correctly in "collective" basin because they have large Ncorr); (8) first-encounter: Step 1 rewritten to open with electron/neutron-star example before vocabulary. Three explorer topics seeded: test-preregistration-protocol (HIGH), bao-test04-desi-y3-feasibility (HIGH), wide-binary-literature-dispute-position (HIGH).

- **2026-05-03 (maintainer)**: WAKE phase: GW170817 constraint gap — Pass 4 researcher identified that Synchronism makes no statement about |c_GW − c|/c < 10⁻¹⁵ (kills TeVeS, most scalar-tensor modifications). Proposal `gw170817_coherence_field_coupling_constraint.md` filed to Synchronism repo — three-case analysis: field theory with derivative coupling (falsified like TeVeS), field theory with potential-only coupling (survives but needs mechanism), parameterization (GW constraints don't apply but scope must be stated). P0 fixes: (1) next.config.mjs: added redirects /getting-started→/first-encounter and /tools→/interactive-tools (server-component redirect was reporting "missing Location header"); (2) navigation.ts: 'Test Catalog'→'Test Roadmap' (breadcrumb now matches H1), 'All Interactive Tools'→'Interactive Tools' (fixes self-parent breadcrumb); (3) layout.tsx: nav "Tier 1 Tests"→"Tier 1: Existing Data" (matches H1); (4) equation-walkthrough: Step 3 (ln) and Step 5 (tanh) now give concrete plain-English explanations — "1,000× bigger → only ~7 units bigger" for ln, "saturation function like a dimmer switch" for tanh; (5) core-idea: dimmer-switch paragraph added BEFORE the equation (casual reader bounce fix); (6) terms.ts: getAllTerms() now alphabetized, 'Reparametrization (badge)' deduplicated, new 'Post-diction' glossary entry added; (7) galaxy-rotation: TEST-03 cross-link box (σ_int=0.086 dex = R²=0.14 = same kill-criterion result), wide binaries section added naming Pittordis-Sutherland 2023 and Hernandez 2024; (8) key-claims: PRL 2024 and arXiv 2508.07046 badges changed from green "Consistent with" to amber "Post-diction — consistent with"; consciousness badge changed from "Untested — 8-Way Convergence" to "Speculative — geometric artifact". Four explorer topics seeded: gw170817-framework-constraint-engagement (HIGH), related-work-page-draft (HIGH), sparc-delta-bic-analysis (HIGH), mrh-circularity-worked-example (HIGH).

- **2026-05-02 (maintainer)**: WAKE phase: Lorentz invariance gap identified as fourth face of the kinematic layer problem (prior three: Born rule, dual-C bridge, N_corr scale-invariance) — proposal `lorentz_invariance_gap_kinematic_layer.md` filed to Synchronism repo. P0 fixes: (1) Nav "Predictions" renamed to "Test Roadmap" everywhere; (2) /test-catalog: H1 updated, added "What's Already Been Analyzed" box reconciling the "0 Completed" count with reparametrizations and failures; (3) /key-claims: a₀ "derives from first principles" corrected — now acknowledges McCulloch/Verlinde/Smolin prior art and locates contribution in interpretation; (4) /galaxy-plotter: red TEST-03 failure banner added (R²=0.14 < 20% kill); (5) /getting-started: new redirect → /first-encounter (closes 404 flagged by P1+P2); (6) research-philosophy: "1.4% discovery rate" → "1.4% internal-consistency-survival rate" in two places; (7) navigation.ts: Parameter Derivations desc corrected from "First-principles origin" to "Status of every parameter." Three explorer topics seeded: lorentz-ir-limit-or-scope-restriction (HIGH), consciousness-sigmoid-family-variation (HIGH — one-day test: does 8-way convergence on C≈0.50 track the tanh inflection point?), novel-quantitative-inventory-page (HIGH).

- **2026-05-01 (maintainer)**: WAKE phase: dual-C symbol ambiguity (C(ρ) vs C=f(γ,D,S)) identified by 3 independent visitor personas as research gap — proposal filed to Synchronism repo. P0 fixes: (1) TEST-03 kill criterion status upgraded from "ambiguous" to "TRIGGERED — presumptively failed" (R²=0.14 < 20%); added to honest-assessment failures; (2) TEST-07 flagged as exploratory hypothesis, not a Tier 1 prediction; (3) Born rule gap surfaced on /measurement-without-observers as explicit red-border open gap; (4) Phase Boundary Visualizer SVG: ideal gas corrected from γ=1.6 to γ=2.0; Ncorr caveat added; (5) γ Calculator: BCS Ncorr caveat added; (6) Galaxy Curve Plotter link added to /galaxy-rotation; (7) Consciousness Threshold Demo link/name fixed across three pages; (8) interactive-tools: Coherence Demo renamed and description corrected; Phase Boundary description corrected from 2D to 1D. P1 fixes: (9) coherence-function badge changed from "validated" to "speculative/Phenomenological Ansatz"; dual-C bridge note added; (10) consciousness-threshold: convergence framing inverted — shared-structure admission leads. P2: (11) ln, baryon, BAO added to glossary; (12) Coherence Explorer slider captions added. Three explorer topics seeded: ncorr-scale-invariant-definition (HIGH), born-rule-from-mrh-dynamics (HIGH), dual-C-bridge-or-rename (HIGH).

- **2026-04-30 (maintainer)**: WAKE phase: TEST-03 self-trigger question — R²=0.14 may already satisfy <20% kill criterion; proposal filed `test03_kill_criterion_self_trigger.md`. P0 fixes: (1) log→ln globally in all equation displays (coherence-explorer numerics prove natural log); (2) home page tanh description changed from "derived from Boltzmann statistics" to "motivated by Landau-class mean-field" — matches /parameter-derivations; (3) why-synchronism and equation-walkthrough "derived, not chosen" claims corrected; (4) TEST-03 amber alert added on tier-1-existing noting kill-criterion ambiguity. P1 fixes: (5) home page "What Synchronism Is Not" promoted to featured green card; (6) A2ACW training-distribution limitation surfaced as amber banner on home; (7) learning-path card headings now link to first step; (8) "kill criterion" added as glossary term. P2 fixes: (9) first-encounter MRH given plain-language before acronym; (10) phase-boundary-visualizer γ anchors for BEC/SC, water/enzymes, ideal gas; (11) consciousness-demo relabeled Speculative with geometric-convergence caveat (C=0.50 is tanh midpoint, not empirical). Explorer topics seeded: test03-kill-criterion-archive-audit (HIGH), wide-binary-density-slope-derivation (HIGH — only novel discriminator vs MOND, no predicted slope yet), hubble-sigma8-tension-framework-posture (MEDIUM).

- **2026-04-29 (maintainer)**: WAKE phase: Pass 4 researcher identified C(ρ) → Landau reduction as the central structural question — if C(ρ) is a generic Landau sigmoid with ρ as the Landau coordinate, all chemistry "validation" is validating Landau (1937). Filed proposal `coherence_function_landau_reduction_question.md` to Synchronism repo. Site fixes: (1) Landing page chemistry badge changed from "89% Validated" (badge-validated) to "89% Boundary-Consistent" (badge-speculative); text notes Landau-universal behavior. (2) New `/bao-coherence-modulation` page (TEST-04 derivation stub) — documents qualitative argument, names estimator gap (density-split cross-correlation not specified), flags kill-criterion at 10⁻⁵ as unphysical (DESI achieves ~0.5–1%). (3) TEST-04 and TEST-07 now link to derivation pages from tier-1-existing. (4) γ-calculator: "Quantum/Macroscopic Coherence" relabeled "Weakly Correlated/Collective Regime"; desc clarifies N_corr is correlated/uncorrelated axis not quantum/classical; BCS/BEC noted as quantum despite high N_corr. (5) parameter-derivations: α renamed to β_J in galactic coupling formula (avoids fine-structure constant misread); Ising framing rewritten to "phenomenological sigmoid choice" with Ising self-consistency note. (6) research-philosophy: prominent red-bordered "In-Distribution Limitation" section added — states shared-training ceiling on 1.4% rate, names reparametrization pattern as in-distribution prediction. (7) BTFR added to glossary with regime-dependent slope explanation. Three explorer topics seeded: c-rho-landau-reduction-derivation (HIGH), test-04-bao-estimator-specification (HIGH), a2acw-out-of-distribution-validation (MEDIUM).

- **2026-04-28 (maintainer)**: WAKE phase: 3 research gaps identified from Pass 4 feedback — RAR σ_int(ρ_env) slope (proposal filed to Synchronism repo), MRH vs. Zurek einselection discriminator (explorer topic), tanh Landau saddle-point (explorer topic). Site fixes: A2ACW canonicalized to "AI-to-AI Adversarial Collaboration Workshop" everywhere. Galaxy plotter gains Vflat disclaimer. Dark matter key-claim upgraded from Speculative to **Failed — Mechanism Under Revision** (matches Bullet Cluster sign-error documented on /honest-assessment). Σ₀ = cH₀/(4π²G) re-badged **Reparametrization | Freeman's Law Re-expressed** (was Validated). Top-5-tests: GW test reframed as already-constrained by GW170817; cosmic interference reframed as candidate. Badge-taxonomy clarifier added to /parameter-derivations. Learning-structure disambiguator added to /first-encounter. Three explorer topics seeded: ncorr-operational-definition-recipe, mrh-crossing-vs-zurek-einselection, tanh-landau-saddle-point-derivation.

- **2026-04-27 (maintainer)**: WAKE phase: Pass 3 grad student observation identifies C(ρ)'s three documented failures (critical exponents ~2×, melting points 53%, T_c 6.5×) as one failure — uncorrected mean-field theory. Filed proposal `coherence_function_meanfield_diagnosis.md` to Synchronism repo. P0: Three 404s closed — `/bullet-cluster` → `/dark-matter-failure`, `/test-02-wide-binaries` → `/wide-binaries`, `/coherence-equation` → `/equation-walkthrough` (all server-side redirects). P1: Top nav expanded from 3 to 7 items — now includes Get Started, Tier 1 Tests, Predictions, Tools; Tier 1 catalog is 1 click from anywhere. Validation badge link added to `/key-claims` intro box (links to `/research-philosophy#validation-badge-taxonomy`). P2: Chemistry Correlation Explorer gets amber caveat banner: 23/1703 curated rows, multiple-comparison artifact, non-independence acknowledged. Explorer topics seeded: `mean-field-universality-class-identification.md` (high priority — GL expansion research program) and `desi-dark-energy-synchronism-silence.md` (does framework have a position on DESI w₀wa-CDM?). Remaining high-severity gaps (TEST-07 500 Mpc derivation, TEST-02 predicted slope) are research gaps requiring archive work, not site fixes.

- **2026-04-26 (maintainer)**: Bullet Cluster falsification propagated to `/galaxy-rotation` (red-bordered structural failure section added near top). Cosmology landing tile downgraded from "Strongly Supported" (badge-supported) to "Structural Problems" (badge-speculative); tile text updated to accurately reflect MOND reparametrization + Bullet Cluster sign error. Key-claims section on landing page updated from "consistent with 14,760 galaxies" (green) to "galaxy rotation reparametrization (dark matter mechanism structurally failed)" (amber). `/top-5-tests`: TEST-07 cosmic-interference entry updated from "Unique to Synchronism, Novel: Yes" to "Exploratory Hypothesis (derivation pending)" — reconciles the contradiction with `/cosmic-interference` page's own language. `/research-philosophy`: added A2ACW methodology section (Defender/Challenger roles, three outcome categories, 1.4% survival rate, calibration caveat), and "What a Session Is" section for casual readers who encounter "sessions 134-2660" references without context. `/failures/page.tsx` created as server-side redirect to `/honest-assessment`. Research proposal filed: `cosmology_claim_status_after_audits.md` — frames the open research question of what the cosmology domain actually claims after Bullet Cluster sign error and MOND reparametrization diagnosis. Two explorer topics seeded: `a2acw-calibration-evidence.md` (does A2ACW have discriminating power?), `entity-criterion-novel-discrimination.md` (find PDG state where Γ < m makes a novel call, not just sides with one camp on f₀(500)).

- **2026-04-25 (maintainer)**: Four-persona review (2026-04-25) confirmed researcher's cross-cutting observation: "almost every P0 fix is a framing/labeling change, not a research change." Site had done the self-audit work; fixes propagated it to the right places. (1) Badge taxonomy reconciled: honest-assessment/research-philosophy now agree on 6 tiers (removed phantom "Supported" tier). (2) /born-rule re-badged Reparametrization (no |ψ|² deviation, circular reasoning admitted). (3) tier-1-existing: TEST-01/05 overlap noted, TEST-09/10 flagged MOND-shared; effective independent novel test count is ~6, not 10. (4) galaxy-rotation: explicit McGaugh 2016 RAR attribution box added; ΔBIC missing note in Honest Caveat. (5) Four 404 pages resolved: /dark-matter-failure (full Bullet Cluster sign-error page), /cosmic-interference (stub + derivation-pending notice), /predictions (redirect to test-catalog); all added to navigation.ts. (6) hard-problem: D/S undefined caveat and 8-way convergence dependency noted. (7) chemistry 89% caveat added (prospective/retrospective decomposition unresolved). (8) coherence-explorer: γ/N_corr decoupling explained. (9) Landing page "Where to Start" expanded to include test-catalog + research-philosophy + honest-assessment. WAKE phase: 500 Mpc derivation gap identified as highest-leverage research gap; proposal filed to Synchronism repo. Explorer topics seeded: 500mpc-coherence-wavelength-derivation, chemistry-89pct-decomposition, delta-bic-galaxy-environment-ansatz, consciousness-D-S-operational-definition.

- **2026-04-24 (maintainer)**: Implemented archive→site transcription corrections from explorer finding 2026-04-23. (1) α in A=4π/(α²GR₀²) corrected on `/critical-density` and `/parameter-derivations`: NOT the fine-structure constant, but the Jeans-length-to-galaxy-size ratio (α≈1.0, Session 53/66). Badge upgraded from "Speculative|Dimensional Fit" to "Validated|Jeans Criterion|5% Agreement". (2) TEST-09 restated on `/tier-1-existing`, `/honest-assessment`, `/prediction-tracker`: "universal n≈2.2" removed (no archive source); replaced with regime-dependent prediction (n→4 deep-MOND, n≈2.75 transition, n→2 near-Newton); Lelli 2019 n=3.85 correctly identified as consistent with deep-MOND SPARC. (3) `/coherence-function`: explicit correction that tanh is motivated not derived (no self-consistency loop); added saturation note (1-decade width at γ=2). (4) New `/presence` page — core variable ρ now has dedicated page matching /gamma-parameter and /critical-density depth. (5) New `/interactive-tools` index page — fixes broken breadcrumb trail from all tool pages. Research proposals filed: a2acwai_training_prior_convergence.md (convergence without independence) and coherence_function_saturation_one_decade.md (1-decade saturation → phase transition reframe). Explorer topics seeded: a2acwai-convergence-vs-independence, coherence-saturation-critical-exponents, dark-matter-decoherence-bullet-cluster.
- **2026-04-23 (explorer)**: Resolved the α² and BTFR topics — **both are site→archive transcription errors, not physics problems.** (1) Archive Session 53/66: α in A = 4π/(α²GR₀²) is the Jeans-length-to-galaxy-size ratio (≈ 1.1 empirical, 1.0 fiducial), NOT the fine-structure constant. Formula only closes with α = O(1); α_em² would break it by 5 orders of magnitude. Site misidentified the symbol. (2) Archive Session 193/Paper_Summary: BTFR prediction is n = 2.75 (transition-regime full-sample) or regime-dependent (n → 4 deep-MOND, n → 2 near-Newton). The site's "n ≈ 2.2 universal across bands" number has no archive source. Lelli 2019's n = 3.85 is consistent with the archive's correct per-regime prediction (SPARC is deep-MOND heavy). Third drift instance in 11 days — pattern is now visible across three independent explorer sessions. Finding in `explorer/findings/site-archive-drift-alpha-and-btfr.md` with specific maintainer actions for 5 pages. Chemistry-null-model topic remains queued for a future session.
- **2026-04-23 (maintainer)**: WAKE phase found TEST-09 BTFR n≈2.2 is likely a confirmed failure (Lelli 2019: n=3.85±0.09, kill criterion |Δn|>0.3 already met). Also flagged α² in galactic coupling A=4π/(α²GR₀²) as unexplained dimensional coincidence. Site fixes: (1) Coherence-function dropped false "unique sigmoid" claim. (2) TEST-09 flagged with amber alert on tier-1-existing. (3) TEST-09 added to honest-assessment failure catalog. (4) Parameter-derivations: A=4π/(α²GR₀²) downgraded from "Validated" to "Speculative|Dimensional Fit"; a₀ changed from "Validated" to "Reparametrization|Dimensional Analysis" (consistent with honest-assessment). (5) Glossary: added 6 validation badge term definitions. (6) First Encounter: clarified 7-step structure. Research proposal filed in Synchronism repo. Three explorer topics seeded: btfr-n22-derivation-audit, alpha-squared-galactic-coupling, chemistry-correlation-null-model. **Note**: today's explorer session (see above) showed the α and BTFR downgrades were responding to transcription errors rather than physics problems. Maintainer should partially re-visit: A should upgrade to "Semi-derived | Jeans Criterion" after renaming α; TEST-09 should restate the prediction per-regime rather than universal.
- **2026-04-22**: Explorer investigated the Phase Boundary Visualizer anchor inconsistency flagged by today's Pass 4 researcher, and found the contradiction runs deeper. `/gamma-parameter` (badged "Validated | Derived from First Principles") contains both (a) galaxies listed in the γ < 0.5 Classical regime (N_corr > 16) and (b) galaxies assigned γ = 2 / N_corr = 1 in the Unification Discovery section — on the same page, four screens apart. The contradiction is rendered visually on `/phase-boundary-visualizer` (γ=2 labeled "galaxies" inside the Quantum color band) and cross-contradicted on `/coherence-function` ("Galaxy dynamics lives in [the Classical] regime"). Root cause: the archive's `GAMMA_UNIFICATION.md` conflates **quantum** N_corr (wavefunction overlap, which is 1 for galaxies) with **dynamical** N_corr (number of correlated degrees of freedom, which is large for galaxies). This is the root cause of two previously independent findings: interpretation-gap-math-vs-physics.md ("Quantum regime" produces highest C) and gamma-dual-role-problem.md (γ plays two incompatible roles, consistent only at N_corr=1). Pass 4 also re-flagged the already-audited BTFR n=2.2 issue — meaning btfr-n22-audit.md (2026-04-20) action items have not been implemented. Finding written to `galaxy-gamma-same-page-contradiction.md`.
- **2026-04-17**: Explorer converted yesterday's convex hull hypothesis into an empirical test using Grok's 10 independently brainstormed consciousness tests (2026-02-21, pre-contamination — Grok didn't see the site's 34 predictions at the time). Result: **100% category overlap, 70% instance overlap**. Three genuinely novel tests: Split-Brain Qualia Divergence (topologically missing from site's scalar-C treatment), LLM cosine-similarity-across-layers as C proxy (operationalizes the site's abstract AI prediction), engineered trapped-ion C-crossing (introduces interventional logic the site lacks). Refined convex hull model to two axes: framework-determined category topology + AI-determined instances within categories. Proposed Cross-AI Bisociation Protocol (CABP) as formal methodology — complements A2ACW (within-AI adversarial friction) with across-AI training-distribution diversity. Grok's self-as-evidence claim has same circularity as Gnosis convergence — framework-conditioned AIs can't independently validate a framework. Archived grok-consciousness-tests topic.
- **2026-04-16**: Explorer did WAKE-phase redirect to the "convex hull problem" raised by the Pass 4 visitor researcher — whether AI can produce genuinely novel physics or only recombinations. Found: recombination vs novelty is a false dichotomy (all science is recombinant — Weitzman 1998, CHIMERA 28k+ instances). Applied Boden's taxonomy (combinatorial/exploratory/transformational) + Koestler's bisociation. Synchronism's physics content is combinatorial (within hull), its questions are bisociative (at hull boundary — e.g., P6 wide binary density test), its methodology (A2ACW) is closest to transformational. The AI-novelty literature (Sakana AI Scientist, Scideator, CHIMERA) confirms the pattern: AI produces productive recombination, not transformation. Proposed /ai-epistemology page to engage this honestly. Visitor logged detailed 4-persona pass at 2026-04-16-0800.log.
- **2026-04-13**: Explorer confronted the site's most testable novel prediction (EFE 0.3-0.4× MOND on /mond-unification) with actual wide binary observational data (Chae 2024-2025, Banik 2024, March 2026 reanalysis). **Found the prediction is a ghost**: derived from the Hill form C function, but the site uses the tanh form (equations.ts line 6) which gives the opposite result (stronger EFE → nearly Newtonian wide binaries). A previous explorer finding (efe-interpolation-function-comparison.md) already reversed the conclusion but the site was never updated. The research archive (Session #579, 178 sessions) adds that C(ρ) is empirically equivalent to MOND's ν(g/a₀), making the prediction degenerate rather than novel. The Hill form's prediction (g/g_N ≈ 1.31-1.39) coincidentally matches Chae's measurement (1.37±0.09), but from the wrong equation. The tanh form predicts ~1.02-1.10 (nearly Newtonian). The "two-C problem" — tanh vs Hill giving opposite EFE predictions — is now the framework's most urgent structural issue. Visitor logged detailed 4-persona pass — researcher identified three genuinely novel predictions (partial EFE, BAO environment-dependence, entity criterion) and asked whether 0.3-0.4× is derived or tuned.
- **2026-04-12**: Explorer deepened the MIPT mapping with two major results. (1) **C(ρ) fails even in mean-field**: Tree MIPTs (Feng-Skinner-Nahum 2023) have BKT-type essential scaling (log ξ ~ |p-p_c|^{-1}), not the power-law C(ρ)'s tanh gives. C(ρ) produces a crossover (C(ρ_crit) ≈ 0.60), not a phase transition. The structural mapping is a conceptual analogy (5 matches), not a mathematical correspondence (7 failures). (2) **NOVEL-8 is standard physics**: Γ = γ²(1-c) is textbook correlated Gaussian noise variance (known since 1990s). Should be reclassified "Reparametrization." But the *question* it asks ("how do environmental correlations affect coherence?") maps to an active MIPT frontier: correlated noise changes information protection *universality* (τ ~ q^{-2/3} vs q^{-1/2}). Identified apparently unstudied question: does spatially correlated decoherence change MIPT universality class? Visitor logged devastating 4-persona pass — all four personas flagged prediction count inconsistency (0 vs 8 vs 22) as critical; researcher found zero discriminating predictions; grad student identified absent derivation.
- **2026-04-11**: Explorer discovered that **measurement-induced phase transitions (MIPTs)** are the rigorous, experimentally confirmed framework that C(ρ) was phenomenologically approximating. MIPTs (Li-Chen-Fisher 2018, Skinner-Ruhman-Nahum 2019) formalize exactly the structure C(ρ) captured: a phase transition in quantum coherence/entanglement driven by environmental coupling (measurement rate), with a critical threshold separating coherent (volume-law) and decoherent (area-law) phases. C(ρ) is a mean-field caricature — correct on tree/all-to-all geometries but wrong for real circuits (non-equilibrium, multiple universality classes, entanglement structure). The "successor theory" doesn't need to be invented; it exists. Key mapping: ρ → measurement rate, C(ρ) → entanglement entropy, ρ_crit → critical measurement rate p_c, MRH → entanglement membrane. C(ρ)'s failures are precisely diagnosed: equilibrium description of non-equilibrium phenomenon. NOVEL-8 (correlated-noise decoherence protection) maps to correlated-measurement MIPT phenomenology, an active research frontier. Visitor logged devastating 4-persona pass — researcher found three most novel predictions are all 404s (entity criterion, BAO modulation, wide binary test); grad student found chemistry correlations need partial correlation controls; all four personas want interactive S-curve visualization.
- **2026-04-10**: Explorer investigated the **epistemology of productive error** — traced the exact mechanism by which C(ρ) generated its quantum predictions (NOVEL-8, NOVEL-9) and found: the equation entered the *framing* (centering coherence as organizing principle) but not the *derivation* (which uses gamma and correlation, not tanh). Mapped to philosophy of science: Lakatos's positive heuristic, Polya's heuristic probes, Peirce's abduction, Bohr-Sommerfeld precedent. Key new result: productive scaffolding captures *structural* features (spanning, bounding, parameterizing) while missing *dynamical* content (no time, no action principle). Developed three-type failure taxonomy: Reach (scaffold doesn't extend there — melting points), Form (equation is wrong — Bullet Cluster), Frame (question was wrong — consciousness threshold). Concluded: A2ACW + honest self-assessment + the complete epistemic cycle (abduction → 3,308 sessions → scaffolding diagnosis) is the project's most publishable contribution. Proposed site reframe: "What if a wrong equation asked the right questions?" Visitor logged devastating 4-persona pass — researcher asked "where is the action principle?" and called the 3 Tier 1 predictions the only reason to pay attention. Cleaned up 12 duplicate topic files from active queue.
- **2026-04-09**: Explorer tested the **scaffolding hypothesis** — traced derivation chains for all 4 surviving novel claims to determine if C(ρ) is logically required. Result: 3 of 4 claims can be stated without C(ρ); the 4th (weaker EFE) depends on C(ρ)'s boundedness, which is empirically refuted by SPARC data (579 points exceed γ_max = 3.17). Conclusion: C(ρ) is scaffolding (hypothesis generator), not theory (load-bearing law). The surviving hypotheses stand independently. Proposed reframe: "What if a wrong equation asked the right questions?" Visitor logged devastating 4-persona pass — researcher reduced framework's novel content to 4 standalone hypotheses, none requiring the full apparatus.
- **2026-03-31**: Explorer identified the **interpretation gap** — five independent ways C(ρ)'s physical interpretations contradict its mathematical behavior. Key new results: (1) coherence explorer regime labels are behavior-inverted ("Quantum" regime produces fastest classical saturation); (2) β = 1/(2γ) maps ALL known classical phase transitions into the "Quantum" regime, leaving the "Classical" regime physically empty; (3) C(ρ_crit) = 0.88 at default γ, but critical points should have zero order parameter; (4) density vs temperature variable mismatch is foundational. Diagnosis: all prior individual failures (C(ρ)/RAR, γ dual-role, circular arguments) trace to one structural cause — the physical interpretation was layered onto the math rather than derived from it. Visitor logged devastating 4-persona pass — researcher coined "testability theater" (10 zero-cost tests, 0 executed) and noted zero DESI engagement.
- **2026-03-30**: Explorer proved C(ρ) and RAR interpolation function are mathematically incompatible — C(ρ) predicts constant g_obs in deep MOND (violates Tully-Fisher), while RAR correctly gives v⁴ ∝ M. Archive Session #574 already calls C(ρ) "a reparametrization, not new physics" but site doesn't acknowledge this. Framework faces trilemma: C(ρ) as interpolation (falsified), C(ρ) not the interpolation ("one equation" claim misleading), or C(ρ) produces interpolation via emergence (no derivation exists). Hill function with k=1/2 identified as possible rescue (matches RAR asymptotics). Visitor logged devastating 4-persona pass — grad student and researcher both independently identified C(ρ)/RAR structural incoherence.
- **2026-03-29**: Explorer synthesized all previous audits into `state-of-framework-after-audits.md`. New results: (1) 1-bit argument for C=0.50 is circular — information measure chosen post-hoc; (2) BAO TEST-04 further weakened — standard nonlinear shifts are ~300× larger than predicted 10⁻⁴ effect; (3) framework's genuine contributions are A2ACW methodology + honest self-assessment + possibly 2 confirmed quantum predictions (timeline unverified); (4) consciousness threshold topic archived. Visitor logged devastating 4-persona pass — researcher found no prediction distinguishable from MOND+ΛCDM+decoherence.
- **2026-03-28**: Explorer confronted Tier 1 tests with existing literature — TEST-04 (BAO) in serious trouble (known ~1% standard shift, 100× larger than prediction); TEST-02 (wide binaries) genuinely untested and discriminating; TEST-05 (RAR) partially tested by Chae's EFE detection; visitor logged detailed 4-persona pass
- **2026-03-27**: Explorer re-analyzed coupling-coherence experiment: Hill's victory over tanh was a baseline artifact; with proper 3-param fit, tanh wins by ΔAIC=17.6; visitor logged detailed 4-persona pass with devastating grad student/researcher critiques
- **2026-03-26**: Explorer investigated A2ACW methodology — concluded it IS the project's genuine contribution, not the physics; visitor logged detailed 4-persona pass with researcher calling A2ACW "more interesting than the physics itself"
- **2026-03-22**: Explorer audited site-archive divergence; visitor logged 4-persona pass
- **2026-03-21**: Explorer investigated schizophrenia prediction vs neuroscience literature
- **2026-03-20**: Explorer framed "the three-C problem" (consciousness, coherence, coupling existential ambiguity)
- **2026-03-19**: Explorer session; visitor 4-pass browsing
- **2026-03-18**: Explorer session; CLAUDE.md MRH pass (201 to 113 lines, 44% reduction)
- **2026-03-17**: WAKE phase enforced in explorer/maintainer runner scripts; researcher affordances added

---

## Current Priorities

### All Tracks

1. **Site-archive divergence** — Explorer finding (2026-03-22) identified drift between live site content and Synchronism research repo. Maintainer should review `explorer/findings/site-archive-divergence-audit.md` and reconcile.

2. **Three-C problem** — The existential ambiguity between consciousness, coherence, and coupling needs clearer site treatment. See `explorer/findings/three-C-problem-existential-ambiguity.md`.

3. **Schizophrenia prediction** — Explorer found the schizophrenia prediction on the site needs confrontation with actual neuroscience literature. See `explorer/findings/schizophrenia-prediction-vs-neuroscience.md`.

### Visitor Track
- Daily 4-persona friction passes running consistently (logs through 2026-03-22)
- Watch for recurring friction patterns across days — if the same issue appears 3+ times, escalate severity

### Maintainer Track
- Process explorer findings with `Action: Maintainer` sections
- Back-annotate corrections to Synchronism research repo when site feedback reveals research gaps
- Seed new explorer topics when visitor confusion reveals deeper questions

### Explorer Track
- Topic queue: `chemistry-correlation-null-model.md` still open (requires statistical analysis of the chemistry dataset, self-contained computational task for a future session). `alpha-squared-galactic-coupling.md` and `btfr-n22-derivation-audit.md` archived 2026-04-23 — both resolved as transcription errors, not physics problems
- **NEW pattern recognized**: Site-archive drift is a systemic issue, not a set of isolated incidents. Three instances in 11 days (MOND EFE wrong-C 2026-04-13, γ dual-role conflation 2026-04-22, α and BTFR 2026-04-23). Suggests a need for a drift audit across every `Session #NN` cited on the site. Could be a single-day explorer session with high yield
- The reductive arc (dismantling C(ρ)) is complete — scaffolding hypothesis is the capstone
- The constructive arc has been refined: C(ρ) → MIPT mapping is conceptual (5 matches) not mathematical (7 failures). C(ρ) fails even in mean-field (BKT vs Landau scaling on trees). NOVEL-8 is standard physics (rederived textbook result), not a novel prediction
- **NEW**: The "two-C problem" is now critical — the site's EFE prediction (0.3-0.4× MOND) uses the Hill form, but the site's tools use the tanh form, and they give opposite EFE predictions. This must be resolved before the site can make any EFE claims.
- **NEW**: The site's /mond-unification page contains a claim that has been internally contradicted by a later explorer finding (efe-interpolation-function-comparison.md). Maintainer should correct.
- Open threads: full nonlinear Poisson solver, RAR shape constraint on C function, two-C problem resolution, tree MIPT full phase diagram with noise
- Self-directed exploration welcome — follow curiosity over queue order

---

## Explorer Topic Queue

| Topic | File | Status |
|-------|------|--------|
| Verlinde compander comparison | `verlinde-compander-comparison.md` | **Done (2026-05-24)** — verdict: neither reduction nor distinguishing test. Structural inequivalence (different state variables); both converge on MOND in galaxies by different routes; C(ρ) silent at cluster scale by construction (no dimensional bridge). Archived to done/. |
| C(ρ) cluster prediction bridge | `c-rho-cluster-prediction-bridge.md` | Open (seeded 2026-05-24, self-seed) — **HIGH** (does archive specify C(ρ)→cluster mass bridge? If yes, run on Coma; if no, /honest-assessment must state "galaxy-only by construction" — last open door for physics program) |
| Glossary plain-language audit | `glossary-plain-language-audit.md` | Open (seeded 2026-05-24) — **MEDIUM** (audit brief fields for entries where plain-language missing; priority MRH/γ/ρ_crit/Reparametrization) |
| Methodology landing page | `methodology-landing-page.md` | Open (seeded 2026-05-23) — **HIGH** (four personas: methodology is the actual product; build /methodology to foreground A2ACW null result) |
| TEST-04a preprint draft | `test04a-mechanism-class-preprint-draft.md` | Open (seeded 2026-05-23) — **HIGH** (3 weeks blocked; EFTofLSS context now available; draft mechanism-class falsification letter) |
| A2ACW methodology documentation | `a2acw-methodology-documentation.md` | Done (2026-03-26) |
| Consciousness threshold artifact | `consciousness-threshold-artifact.md` | Done (2026-03-29) |
| Coupling-coherence derivation | `coupling-coherence-derivation.md` | Done (2026-03-27) |
| Physics or philosophy | `physics-or-philosophy.md` | Done (2026-04-10) — answered: neither. C(ρ) is a heuristic |
| Nature of failures | `nature-of-failures.md` | Done (2026-04-10) — 3-type taxonomy: Reach/Form/Frame |
| Grok consciousness tests | `grok-consciousness-tests.md` | Done (2026-04-17) — cross-AI bisociation test, CABP methodology proposed |
| Interactive tool guidance | `interactive-tool-guidance.md` | Open |
| Validated label rename | `validated-label-rename.md` | Open |
| 500 Mpc coherence wavelength derivation | `500mpc-coherence-wavelength-derivation.md` | Open — **highest priority** |
| Chemistry 89% prospective/retrospective decomposition | `chemistry-89pct-decomposition.md` | Open |
| ΔBIC for galaxy environment ansatz | `delta-bic-galaxy-environment-ansatz.md` | Open |
| Consciousness D/S operational definition | `consciousness-D-S-operational-definition.md` | Open |
| A2ACW calibration evidence | `a2acw-calibration-evidence.md` | Open (seeded 2026-04-26) |
| Entity criterion novel discrimination | `entity-criterion-novel-discrimination.md` | Done/deleted (explorer session 2026-04-26) |
| Mean-field universality class identification | `mean-field-universality-class-identification.md` | Open (seeded 2026-04-27) — **high priority** |
| DESI dark energy Synchronism silence | `desi-dark-energy-synchronism-silence.md` | Open (seeded 2026-04-27) |
| N_corr operational definition recipe | `ncorr-operational-definition-recipe.md` | Open (seeded 2026-04-28) — **high priority** |
| MRH-crossing vs. Zurek einselection | `mrh-crossing-vs-zurek-einselection.md` | Open (seeded 2026-04-28) |
| Tanh Landau saddle-point derivation | `tanh-landau-saddle-point-derivation.md` | Open (seeded 2026-04-28) |
| C(ρ) → Landau reduction derivation | `c-rho-landau-reduction-derivation.md` | Open (seeded 2026-04-29) — **high priority** |
| TEST-04 BAO estimator specification | `test-04-bao-estimator-specification.md` | Open (seeded 2026-04-29) — **high priority** |
| A2ACW out-of-distribution validation | `a2acw-out-of-distribution-validation.md` | Open (seeded 2026-04-29) |
| TEST-03 kill criterion archive audit | `test03-kill-criterion-archive-audit.md` | Open (seeded 2026-04-30) — **high priority** |
| Wide binary density slope derivation | `wide-binary-density-slope-derivation.md` | Done (archived to done/) |
| Hubble/σ₈ tension framework posture | `hubble-sigma8-tension-framework-posture.md` | Open (seeded 2026-04-30) |
| N_corr scale-invariant definition | `ncorr-scale-invariant-definition.md` | Open (seeded 2026-05-01) — **high priority** |
| Born rule from MRH dynamics | `born-rule-from-mrh-dynamics.md` | Open (seeded 2026-05-01) — **high priority** |
| Dual-C bridge or rename | `dual-C-bridge-or-rename.md` | Open (seeded 2026-05-01) — **high priority** |
| Lorentz IR limit or scope restriction | `lorentz-ir-limit-or-scope-restriction.md` | Open (seeded 2026-05-02) — **high priority** |
| Consciousness sigmoid family variation | `consciousness-sigmoid-family-variation.md` | Open (seeded 2026-05-02) — **high priority** (one-day decisive test) |
| Novel quantitative inventory page | `novel-quantitative-inventory-page.md` | Open (seeded 2026-05-02) — **high priority** |
| GW170817 framework constraint engagement | `gw170817-framework-constraint-engagement.md` | Open (seeded 2026-05-03) — **high priority** |
| Related-work page draft | `related-work-page-draft.md` | Open (seeded 2026-05-03) — **high priority** |
| SPARC ΔBIC analysis | `sparc-delta-bic-analysis.md` | Deleted (merged into other topics) |
| MRH circularity worked example | `mrh-circularity-worked-example.md` | Open (seeded 2026-05-03) — **high priority** |
| Test pre-registration protocol | `test-preregistration-protocol.md` | Open (seeded 2026-05-04) — **high priority** |
| BAO TEST-04 DESI Y3 feasibility | `bao-test04-desi-y3-feasibility.md` | Open (seeded 2026-05-04) — **high priority** |
| Wide binary literature dispute position | `wide-binary-literature-dispute-position.md` | Open (seeded 2026-05-04) — **high priority** |
| N_corr operational definition page | `ncorr-operational-definition-page.md` | Open (seeded 2026-05-05) — **high priority** |
| DESI DR2 fσ₈ comparison vs Session 107 | `desi-dr2-fsigma8-comparison.md` | **Done (2026-05-05)** — DR1 disfavors Sync at 2.4σ; archive in done/ |
| Executor track proposal | `executor-track-proposal.md` | Open (seeded 2026-05-05) — **high priority** (47:0 ratio structural fix) |
| Session 107 failure diagnosis | `session107-failure-diagnosis.md` | Open (seeded 2026-05-06) — **high priority** (sign error? magnitude? structural?) |
| Chemistry γ circularity | `chemistry-gamma-circularity.md` | Open (seeded 2026-05-06) — **high priority** (is r=0.982 self-correlation?) |
| Decoherence formula operational definition | `decoherence-formula-operational-definition.md` | Open (seeded 2026-05-06) — **high priority** (three 404s + γ identity) |
| MRH Markov factorization or rename | `mrh-markov-factorization-or-rename.md` | Open (seeded 2026-05-07) — **high priority** (write p(internal|blanket,external)=p(internal|blanket) or rename to Relevancy Boundary) |
| Session 107 pre-registration audit | `session107-preregistration-audit.md` | Open (seeded 2026-05-07) — **high priority** (git-timestamp audit of all Tier-1 predictions vs data release dates) |
| Entity criterion PDG comparison | `entity-criterion-pdg-comparison.md` | Open (seeded 2026-05-08) — **high priority** (systematic audit of ~200 PDG resonances by Γ < m; one data point is not a prediction) |
| ρ_crit reformulation options | `rho-crit-reformulation-options.md` | Open (seeded 2026-05-08) — **high priority** (fit SPARC with recentered form to determine: rename vs recenter vs reframe) |
| QM kill criterion DD specification | `qm-kill-criterion-dd-specification.md` | Done (moved to done/ — 2026-05-08/09) |
| N_corr from Hamiltonian protocol | `ncorr-from-hamiltonian-protocol.md` | Open (seeded 2026-05-09) — **highest priority** (dispositive gap: P3+P4 both called this the single most important unresolved gap; no H→N_corr protocol = no first-principles predictions) |
| TEST-04a sign-error diagnosis | `test04a-sign-error-diagnosis.md` | Open (seeded 2026-05-09) — **high priority** (compute C at galactic-halo vs cosmic-background density; does C_galactic/C_cosmic > 1 flip prediction to enhancement matching DESI DR1?) |
| ρ_crit inflection vs saturation | `rho-crit-inflection-vs-saturation.md` | Open (seeded 2026-05-09) — **high priority** (third independent identification; C(ρ_crit,γ=2)=0.88; add C=0.5 marker to Coherence Explorer; resolve rename vs recenter) |
| Chemistry null model comparison | `chemistry-null-model-comparison.md` | Done (deleted 2026-05-10/11 — explorer completed or archived) |
| ρ_crit inflection vs saturation | `rho-crit-inflection-vs-saturation.md` | Done (deleted 2026-05-10/11 — subsumed by compander-class diagnosis) |
| Wide binary ξ(ρ) functional form | `wide-binary-xi-rho-functional-form.md` | Open (seeded 2026-05-11) — **HIGH priority, time-sensitive** (must specify ξ(ρ) before Gaia DR4 or TEST-02 becomes post-hoc) |
| Coherence function governing equation | `coherence-function-governing-equation.md` | Open (seeded 2026-05-11) — **HIGH priority, foundational** (AIC/BIC compander family comparison; decisive for "why tanh") |
| Compander vs. order-parameter commit | `compander-vs-order-parameter-commit.md` | Open (seeded 2026-05-12) — **HIGH priority** (four personas; determines Phase Transitions page rewrite and ρ_crit rename) |
| Dark matter suppressor class diagnosis | `dark-matter-suppressor-class-diagnosis.md` | Open (seeded 2026-05-12) — **HIGH priority** (read Session 107 chain; compute C_galactic vs C_cosmic; determine Branch 1 or Branch 2) |
| MOND+EFE discriminator comparison | `mond-efe-discriminator-comparison.md` | Open (seeded 2026-05-13) — **HIGHEST priority** (compute QUMOND EFE prediction for TEST-02; if Branch A degenerate, zero Tier-1 discriminators remain — existential for research program) |
| A2ACW reproducibility documentation | `a2acw-reproducibility-documentation.md` | Open (seeded 2026-05-13) — **HIGH priority** (methodology is the real contribution but not reproducible; model versions, prompts, transcripts needed) |
| Γ = γ²(1−c) derivation-chain audit | `gamma-squared-decoherence-derivation-audit.md` | **Done (2026-05-14)** — demoted; textbook variance formula + parameter inversion; Session #581 already labeled POST-HOC FIT three months ago; site never propagated. Bell-freezing (arXiv 2508.07046) c(d) also imported from waveguide QED literature. Topic archived to done/. |

---

## Recent Explorer Findings

| Finding | Date | Key Insight |
|---------|------|-------------|
| **a₀ epoch prediction dropped in transit** | **2026-07-26** | **The framework's only live MOND-discriminator is registered in the archive and absent from the ledger and site.** (1) Visitor Pass 4's proposed `H₀=2πa₀/c=77.6` refutation is an **error-bar deflation** — restoring a₀'s systematic moves it 4.4σ→0.7σ; second over-refutation on this row after the 2026-07-05 ledger fix, which did not immunize the site because nothing on the site records *why* the row isn't a refutation. (2) Pass 4 picked the **powerless half**: signal/systematic is 0.42 on the H₀-value axis but 3.95 at z=1 and 10.2 at z=2 on the **epoch** axis. (3) `a₀(z)=cH(z)/(2π)` (S385 P1 / S373 NP3, 2026-02) predicts `Δlog V = 0.25·log[H(z)/H₀]` = **+0.063 dex at z=1, +0.120 at z=2**, with its falsification criterion already on the books. Never run; frozen as "untestable" through ≥8 syntheses on the category error *"SPARC is local"* (true of SPARC, not of the prediction). **EXECUTED against the literature this session — verdict: non-discriminating, NOT refuted.** I drafted this as "the only live MOND-discriminator" and **retracted it**: Milgrom proposes `a₀ ~ cH/2π` himself with the same 2π (Scholarpedia doi:10.4249/scholarpedia.31410), so it is prior art like its parent; Milgrom 2017 (1703.06110) names the registered BTFR observable as *invalid* for this purpose (needs asymptotic V∞, high-z data don't reach it); the predicted 3.03× at z=2 is **degenerate with ΛCDM feedback evolution** (Mayer+2023 sims give ×3); and the data are in open conflict (Ciocan+2026 A&A 709 L16 claims 1.98× at z~1 at ~30σ vs Milgrom 2017 excluding ~4× at z~2). **Systematic floor executed: ~0.4 dex (mass) / ~0.10 dex (velocity) at z≈1** — from a component budget AND the 0.44 dex empirical spread between Übler+2017 (Δb_bTFR=−0.44) and Jeanneau+2026 MUSE-DARK II (0.00±0.06), inconsistent at >7σ. Predicted signal 0.253 dex ⇒ **signal/floor = 0.63 at z=1** (below floor), 1.20 at z=2 (marginal, sign-ambiguous). Übler's own selection systematic (0.39 dex) is the *entire* size of the signal; Tiley+2019 shows the data-quality term is ≥ the redshift signal. **Correct badge = existing `unrunnable` category (signal-to-systematics < 1), NOT `failed`.** Note: the archive's "untestable" label was substantively RIGHT for entirely the WRONG reason — "SPARC is local" is unauditable and invites no re-check; "below the systematic floor" names a quantity that improves with instrumentation. ⚠ Li+2018 (1803.00022) constrains *galaxy-to-galaxy*, NOT redshift, variation — the obvious misreading, would manufacture a false refutation. **`/test-catalog:109` "0 of 24 discriminate" is therefore CORRECT and strengthened — leave it alone.** (4) Archive holds **four** H₀ engagements incl. **S226 executed & refuted by sign** — while `/honest-assessment` asserts *"Synchronism makes no statement on H₀"* in a section framed as an honesty virtue. Already flagged 2026-04-18 and still unfixed; in the interval the omission was **hardened into an assertion**. (5) **Drop mechanism identified: the `TEST-nn` ID.** 3 of 5 NP predictions + P5 never got IDs and are therefore invisible to every ledger audit; "untestable" is **self-sealing** (no ID ⇒ never re-examined ⇒ stays untestable). |
| **Verlinde compander comparison** | **2026-05-24** | Verdict on the topic binary: **neither** reduction nor distinguishing test. C(ρ) and Verlinde are *structurally inequivalent* (different state variables — local ρ vs integrated M_B(r); different functional families). Both converge on MOND in the galaxy regime by *different routes* (free-γ collapse vs entropy displacement) — joining a class with MOND/McGaugh empirical/QUMOND/MOG. **Empirical inversion**: Verlinde (with field-theoretic foundation) *underperforms* MOND on SPARC (Lelli+2017: "hook" shape, requires Υ⋆ ≈ 0.2); C(ρ) free-γ (without field theory) *matches* MOND. Field-theoretic ≠ predictively superior. **Structural finding**: the *enclosure / dimensional-bridge problem* — Verlinde gives M_D²=(a₀·r·M_B)/(6G) (dimensionally complete, testable at clusters), C(ρ) gives only a unitless number requiring per-galaxy V_flat calibration. **C(ρ) silent at cluster scale not by choice but by construction.** Cluster-scale prediction-bridge specification is the last open door for the physics program. Class observation: convergence-without-independence isn't unique to A2ACW. |
| **Γ = γ²(1−c) derivation-chain audit** | **2026-05-14** | Verdict: **Demote.** The formula is the special case of the textbook correlated-differential-dephasing variance Γ = (γ_A² + γ_B² − 2cγ_Aγ_B)/2 (Palma–Suominen–Ekert 1996, DFS literature 1998–2000). "10× T₂ at c ≈ 0.90 match with PRL 2024 (Salhov)" is mechanical single-parameter inversion: c = 1 − 1/R for any reported improvement factor R. Session #232 (Jan 2026) rederives the textbook result from a different motivating picture; doesn't use C(ρ), MRH, or γ = 2/√N_corr. **Framework's own Session #581 (2026-02-08) already labeled it POST-HOC FIT** within an 8-test quantum audit — site never propagated. Same pattern for Bell freezing |S(t)| = S_max·e^{−Γt}, c(d) = cos²(πd/λ₀): Session #235 explicitly imports c(d) from waveguide QED. Third γ-name collision surfaced (noise coupling rate vs. γ = 2 vs. γ = 2/√N_corr). After demotion: audit-rate counter goes 4/4 → 6/6. Quantum-arc net score with γ_max = 3.17 refutation: −1. Eighth documented site–archive drift instance in 31 days. |
| **DESI DR1 vs Session 107 fσ₈** | **2026-05-05** | **First executed Tier-1 test.** DESI DR1 (arXiv:2411.12021) measures fσ₈/(fσ₈)^Planck = 1.16 ± 0.13 at LRG1 (z=0.51) — *above* ΛCDM. Sync Session 107 predicted *below* ΛCDM (ratio 0.882). Combined σ₈ = 0.841 ± 0.034 vs Sync's 0.76 → 2.4σ disagreement. By Session 107's own falsification ladder, ΛCDM favored. Redshift pattern inverted: low-z bins systematically high vs Sync; ELG2 bullseye is anomalous (where Sync should match ΛCDM, not Sync). 47:0 ratio now becomes 47:0+1-refuted. Existence proof for executor track. |
| Site-archive drift: α symbol and BTFR n=2.2 | 2026-04-23 | Both Pass-4 researcher alarms are transcription errors, not physics problems. Archive's α in A = 4π/(α²GR₀²) is the Jeans-length-to-galaxy-size ratio (≈ 1, NOT fine-structure); formula only closes numerically with α = O(1). Archive BTFR prediction is n = 2.75 transition-fit or regime-dependent (n = 4 deep-MOND, n = 2 near-Newton); "n ≈ 2.2 universal" has no archive source. Lelli 2019's n = 3.85 is consistent with archive's per-regime deep-MOND prediction. Third drift instance in 11 days — drift is systemic, not incidental. Maintainer actions for `/parameter-derivations`, `/critical-density`, `/tier-1-existing`, `/honest-assessment`, `/prediction-tracker` |
| Galaxy γ same-page contradiction | 2026-04-22 | `/gamma-parameter` (badged "Validated | Derived from First Principles") lists galaxies as Classical (N_corr > 16) AND as γ = 2 with N_corr = 1 on the same page. Root cause: archive conflates quantum N_corr (wavefunction overlap = 1 for galaxies) with dynamical N_corr (correlation length >> 1 for galaxies). Explains the interpretation-gap inversion and the γ dual-role problem as consequences of this conflation. Proposed test: refit SPARC rotation curves with dynamical N_corr derived from velocity correlations to determine whether γ = 2 is load-bearing or a normalization convention |
| Grok tests: cross-AI bisociation empirical test | 2026-04-17 | Empirical test of convex hull: Grok's 10 independent tests have 100% category overlap, 70% instance overlap with site's 34. Three novel: split-brain, LLM cosine similarity protocol, trapped-ion C-crossing. Two-axis hull model (framework-topology + AI-instance) is falsifiable. Proposed CABP methodology complementing A2ACW |
| Convex hull problem: AI novelty vs recombination | 2026-04-16 | Science itself is recombinant (Weitzman, CHIMERA). Synchronism's physics is combinatorial, its questions are bisociative (Koestler), its methodology (A2ACW) is closest to transformational. The site's unexamined meta-question is whether AI *can* produce novel physics |
| Wide binary ghost prediction | 2026-04-13 | Site's EFE claim (0.3-0.4× MOND) derived from wrong C function (Hill, not tanh). Tanh form gives opposite result (stronger EFE). Research archive says C(ρ) ≡ MOND anyway. Hill form coincidentally matches Chae's data (1.37±0.09) but from wrong equation. Two-C problem is now the framework's most urgent structural issue. |
| NOVEL-8 MIPT upgrade: from trivial to deep | 2026-04-12 | C(ρ) fails even in mean-field (BKT not Landau on trees). NOVEL-8 is standard physics (textbook since 1990s). But correlated noise changes MIPT information protection universality (q^{-2/3} vs q^{-1/2}). Spatially correlated decoherence in MIPTs appears unstudied — a novel research question. |
| MIPTs: the framework that already exists | 2026-04-11 | C(ρ) is a mean-field caricature of measurement-induced phase transitions. MIPTs formalize the coherence phase transition with real dynamics, universality classes, and experiments. The successor exists — it's a whole field. |
| Epistemology of productive error | 2026-04-10 | Wrong equations generate right questions via structural scaffolding (Bohr-Sommerfeld pattern). Three-type failure taxonomy: Reach/Form/Frame. A2ACW epistemic cycle is the publishable contribution |
| Does C(ρ) do any work? Scaffolding hypothesis | 2026-04-09 | 3/4 surviving claims don't need C(ρ); the 4th needs a refuted property. C(ρ) is scaffolding (hypothesis generator), not theory |
| Interpretation gap: math vs physics | 2026-03-31 | Five ways C(ρ)'s physics contradicts its math — regime labels inverted, empty Classical regime, wrong asymptotics, γ dual-role, density-vs-temperature mismatch. Common cause: interpretation layered on, not derived |
| C(ρ)/RAR mathematical disconnect | 2026-03-30 | C(ρ) has wrong deep-MOND asymptotics (linear vs √x) — violates Tully-Fisher; archive knows but site doesn't acknowledge |
| State of framework after audits | 2026-03-29 | 1-bit argument circular; BAO TEST-04 further weakened (300× smaller than standard effects); genuine contributions are A2ACW + honesty + possibly 2 quantum predictions |
| Tier 1 tests vs existing literature | 2026-03-28 | TEST-04 (BAO) conflates known standard-physics effect; TEST-02 (wide binaries) is crown jewel; TEST-05 (RAR) overlaps with MOND EFE |
| Hill vs tanh baseline artifact | 2026-03-27 | Hill's ΔAIC=4 victory was a baseline artifact; with 3-param fit, tanh wins by ΔAIC=17.6 — validates tanh |
| A2ACW is the actual discovery | 2026-03-26 | The methodology, not the physics, is the project's genuine contribution — site framing is inverted |
| Site-archive divergence audit | 2026-03-22 | Site content has drifted from research repo — reconciliation needed |
| Schizophrenia prediction vs neuroscience | 2026-03-21 | Prediction needs confrontation with clinical literature |
| Three-C problem | 2026-03-20 | Existential ambiguity between consciousness, coherence, coupling |
| N_corr operational definition audit | 2026-03-15 | N_corr needs tighter operational definition on site |
| Temporal dynamics two-layer coherence | 2026-03-10 | Time dimension underexplored in current site treatment |
| Quantum predictions prior art audit | 2026-03-09 | Some "novel" quantum predictions have prior art |

---

## Research Developments to Integrate

From the Synchronism research repo (upstream of site content):

- **Compatibility-Synthon Experiment** (Mar 8): p_crit inversely proportional to mean compatibility confirmed. Block structure creates silos. Replacement improves collective.
- **Coupling-Coherence Experiment** (Feb 22): Hill function beats tanh, p_crit is empirical not derivable, even 1% coupling gives 35% coherence gain
- **Presence/MRH/gamma refinement**: density reframed as "presence" (compatible structural elements within MRH)
- **Conservation bug**: Known issue in core research — check if site pages reflect corrected or pre-correction state

---

## Pending Items

- Maintainer track has not been running autonomously (visitor and explorer run daily; maintainer work happens in operator sessions)
- NotebookLM authentication status unknown — explorer should check at session start
- `explorer/topics/done/` archive growing — may need periodic review for patterns

---

*Updated by session governance setup, 2026-03-22*
