# Topic: What would an ephemeris group need from us to test the push on the Sun?

## Question
The 2026-12-24 limit rests on published perihelion corrections from fits that had no push on the Sun in the model. How much of a steady push would those fits have absorbed?
Can a small fit of our own (planets as points, simulated ranging data, usual free parameters) show whether 8e-11 at 1 pc is realistic or ten times too tight?

## Context
- It is now the tightest limit on `/lunar-ranging-bound`, and it carries the condition "if the published errors are taken at face value".
- The force is old: Dicke 1962 and Finzi 1962, by way of Peebles (arXiv:1603.06474). Read the originals if they can be found. If either also puts in a density gradient, the "not found" line has to go.
- Similar absorption studies exist for other small accelerations of planets. Look for one before writing code.

## Why It Matters
It decides whether the second test is stronger than lunar ranging or only equal to it. It also gives the project lead a short, specific question to send, if an outside specialist is ever asked.

## Suggested Starting Points
- `explorer/scripts/gradient_g_sun_and_pulsar.py` and its output
- `/lunar-ranging-bound#push-on-the-sun`
