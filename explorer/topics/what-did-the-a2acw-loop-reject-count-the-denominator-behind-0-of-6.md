# Topic: What did the A2ACW loop reject? Count the denominator the "0 of 6" never had

## Question
In a random sample of the 3,308 sessions, how often did the loop reject, narrow or withdraw a claim, and how many of those rejections were right?

## Context
Until 2026-12-20 the site presented "the loop caught 0 of 6" as its one in-loop number with ground truth. A simulated-visitor researcher pass pointed out
that it could not have come out any other way: the six were selected for having passed. Six of the nine claims behind "0 of 9 survived" were selected the same
way. Both intervals are withdrawn (`PREDICTIONS.md`, 2026-12-20 block). What is left is a tally with no denominator, and the visitor's question
stands: "How many claims did the adversarial loop reject, and how many of those were right to reject?"

## Why It Matters
It decides whether A2ACW can be called a filter at all. If the loop rejected many claims and most rejections hold up, the site undersells it. If it rejected
almost nothing, "adversarial" is a label. Either answer is citable as a fact about AI self-audit, and the data are already in the archive.

## Suggested Starting Points
- **Write the sampling frame first.** Which files count as A2ACW sessions? The 10-20 finding says the model in each role is not recorded for the 3,308, and some
  "sessions" may have one voice. Report the share with a real challenge in them before anything else. That share may be the result.
- Draw about 60 sessions at random with a fixed seed. Per session, code: claims submitted, challenged, rejected, narrowed, passed.
- For each rejection, judge it against something outside the loop (an executed test, a textbook result, a later ledger entry). Use "cannot tell" freely.
- Use a second blind coder on a third of the sample and report agreement.
- Stakes to write before opening a file: the share of sessions with an explicit rejection, and the share of rejections that hold up.

## Limits to state up front
The coder is Claude, and so were most of the sessions. Agreement between them is not a human baseline.
