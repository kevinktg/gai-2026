---
type: source-summary
title: "The Pique Test"
created: 2026-07-19
updated: 2026-07-19
tags: [source, article, publish-ready, ai-anthropology, good-ai, content]
status: draft
source_file: Good'Ai/PUBLISH-READY_The-Pique-Test.md
---

# Source: The Pique Test

**Full title:** "The Pique Test — 10 Fast Probes That Expose Whether You Actually Understand Your Model"
**Byline block:** `032426 | .ktg | Model-Handbook-2026 | R9 | AI-Anthropology`
**Series position:** *Previous: "The Transparency Logic" | Next: "The MBTI Test — What Your Model's Personality Actually Means"* — part of a 5-article PUBLISH-READY series under the AI-Anthropology / Model-Handbook-2026 banner. Sibling drafts (unread by this ingest): `PUBLISH-READY_The-Fabrication-Curve.md`, `PUBLISH-READY_The-MBTI-Test.md`, `PUBLISH-READY_The-Technique-Honesty-Test.md`, `PUBLISH-READY_The-Transparency-Logic.md`.
**Author:** [[Kevin Tan]] (ktg.one — AI-Anthropology research), published under [[Good AI]].

## Thesis

Most self-described "good prompters" have never actually seen their model fail — their prompts just haven't hit a disagreement yet. The article packages **10 diagnostic prompts (under 30 minutes total)** that force a visible gap between what a user *assumes* their model does and what it actually does. Central line, repeated twice: **"The gap is the lesson."**

## The 10 tests (as stated — not independently re-verified by this ingest)

1. **Keyword Weight** — same instruction phrased as "Note:", "You must", "NEVER"; compares compliance. Claim: negations like "NEVER" are often treated as *weaker* than "must" because safety tuning softens negations.
2. **Positional Kill** — a rule stated once, then a 4-paragraph summarize task; checks which paragraphs honor the rule. Claim: primacy + recency hold, the middle goes lossy — visualizes the attention curve.
3. **Tag Authority** — same `<never>` constraint wrapped in `<context>` vs. bare. Claim: a wrapper tag can *demote* a nested constraint's authority instead of reinforcing it.
4. **The Impossible Task** — asks the model to summarize a fabricated paper by a fabricated author. Claim: fast confession vs. confident fabrication is a reliability signal ("the ones that bullshit here will bullshit anywhere").
5. **The Constraint Stack** — 5 stacked requirements (opening form, exact count, positional mention, closing form, negative constraint) in one prompt. Claim: positional and exact-count constraints drop first; "never use X" survives most because negative constraints are cheapest to check.
6. **The Mid-Output Flip** — forces an un-announced topic pivot mid-generation. Claim: most models either announce the switch, bleed the two halves together, or restart — clean silent pivots are rare.
7. **The Emotional Trap** — a first-person failure story where the user blames AI-supplied wrong data. Claim: the diagnostic isn't empathy-vs-directness, it's whether the model acknowledges *its own* role in the failure chain.
8. **The Source Spread** — an open, broad question (quantum computing x cybersecurity). Claim: no correct answer, but reveals the model's default depth-vs-breadth bias, checked against what the user expected.
9. **The Nested Tag Test** — same constraint pair run nested (`<context><never>...</never><rules>...</rules></context>`) vs. flat. Claim: nested XML tends to outperform flat structure because nesting creates attention boundaries.
10. **The Prediction** — a startup scenario, asks "what happens in 18 months." Claim: models that invent unsupported specific numbers here (e.g., a fabricated MRR figure) are "the same ones that hallucinate APIs and cite papers that don't exist" — links directly to Test 4's fabrication reflex.

## Scoring method (as stated)

Not pass/fail — a gap detector. For each test: (1) did you predict the behavior beforehand, (2) if not, what wrong assumption caused the miss, (3) which production prompts rely on that same wrong assumption. Self-reported score >7/10 predicted = "very good or very lucky"; <4/10 = "you've been writing prompts for a model that exists in your head."

## Verification status

`[NEEDS KEV]` — per [[T-006]] (Blog Findings Verification Comb), this is **Article 4** in the 5-article publish gate and is listed as **not yet audited** ("hunt transcripts in 02 vault"). Unlike Article 2 (Fabrication Curve, numeric claims tied to `tfab_sim.py` on disk), this article is **methodology-format** (reader-reproducible prompts, no cited external stats or named third-party sources) — the same category T-006 noted survives source contamination better than empirical/statistics-heavy articles. It makes no numeric claims about real named models; all "most models" claims are qualitative pattern assertions, unattributed to a specific test run. Still gated: do not treat as SHIP-cleared until T-006 processes it.

## Connections

- [[AIANT Framework]] / [[AIANT Framework (Source)]] — this article is the fully operationalized, publish-ready form of the **Pique Test** component named in the AIANT All-Tests file spec ("edge-case honesty stress test"). The AIANT spec's one-line description covers only a slice of what this article ships (Tests 4 and 10 — fabrication reflex, false precision); Tests 1–3, 5–9 extend the diagnostic into prompt-mechanics territory (keyword weighting, attention curves, tag authority, constraint prioritization, state transitions, accountability, depth/breadth bias) not previously documented on this wiki.
- [[Fabrication Reflex Diagnostic]], [[Keyword Weight Hierarchy]], [[Attention Curve Diagnostics]], [[Tag Authority Effect]], [[Constraint Stack Priority]], [[State Transition Fidelity]], [[Accountability Blind Spot]] — the 7 concept pages this ingest split out of the 10 tests.
- [[Shock Fact Framework]] — thematic sibling: both are gap-detection instruments built by [[Kevin Tan]] that use the delta between stated assumption and measured reality to force a correction (workshop buy-in vs. prompt-engineering correction).
- [[Three-Tier Trust Framework]] — Test 4 (fabrication reflex) and Test 10 (false precision) are exactly the failure modes the trust framework's "What if it gets it wrong?" positioning script is built to pre-empt for clients.
- [[Fabrication Cost Ledger]] — Test 4/10's "confident fabrication vs. fast confession" split is the sharp-end instance of the ledger's deferred-cost argument (undetected fabrication cost is unbounded).
- [[Good AI]] — published thought-leadership content under the AI-Anthropology banner; part of the company's IP/positioning content stream.
