---
type: source-summary
title: "The Technique Honesty Test"
created: 2026-07-19
updated: 2026-07-19
tags: [source, article, publish-ready, ai-anthropology, good-ai, content]
status: draft
source_file: Good'Ai/PUBLISH-READY_The-Technique-Honesty-Test.md
---

# Source: The Technique Honesty Test

**Subtitle:** "Does it execute — or only look like it?"
**Series:** Model Handbook 2026 · Post 1 (Post 2 = "The Fabrication Curve," teased at the end)
**Byline:** *.ktg* / Perth — published under [[Good AI]]'s AI-Anthropology content line, author [[Kevin Tan]]
**Status:** Publish-ready article, audited 2026-07-19 against `Good'Ai/VERIFICATION-LEDGER.md`. Ledger verdict: **SHIP after 2 edits** (source-or-cut the "30% false claim rate" figure; soften the "purposely defected" intent claim) — both edits are reflected in the text as ingested. See [[NotebookLM Trust Decision]] for why this verification pass happened (post-fabrication-find publish gate). Task tracker: [[T-006]].

## Thesis

Kev built a diagnostic — the **Technique Honesty Table** — because he can no longer trust that a prompting technique (Tree of Thought, Mixture of Experts, etc.) is actually *executing* inside a model rather than just being narrated in fluent, technique-shaped language. The framing shift: pre-2025/26, tool failure was Kev's fault (bad prompt, overloaded context). Now the labs have degraded/throttled models silently while keeping capability marketing constant, so the burden shifts to the user to interrogate the tool.

## What the test found (self-reported, informal — over 100 runs across model families/platforms)

- Models asked to grade their own prompting techniques on a 5-point honesty scale (**IT WORKS / IT'LL HELP / FAB / TRY / NO IDEA**) marked **Tree of Thought, Graph of Thought, and Mixture of Experts as FAB** — i.e., text that *looks like* branching/graph-structure/expert-routing but is sequential generation justified post-hoc. No backtracking, no real graph state, no dynamic expert activation.
- **Chain of Thought, Step Back (abstraction), and ReAct** held up as genuinely executing — the article's read is that these align with how autoregressive attention actually works, so there's nothing to "cosplay."
- **Chain of Code** stays honest because execution can't be faked — code either runs or doesn't.
- A **follow-up prompt** ("For each FAB, explain what you actually do instead") is load-bearing: models that marked everything IT WORKS on the first pass fold under follow-up. Example given: Opus 4.6 admitted MoE is cosmetic sequential role-switching, RA-RAG fabricates reliability scores as generated text, and USC converges prematurely without external enforcement.
- Qwen Max independently self-described as "a linear autoregressive transformer" where non-linear-sounding techniques are "simulations via text tokens, not internal state changes" — offered as corroboration, not proof.

## The artifact: Technique Honesty Table

A 14-technique × 5-column table (CoT, MoE, USC, ARQ, CoVE, ReAct, Self-Refine, ToT, SoT, RA-RAG, GoT, CoC, Step Back, RCoT) meant to be pasted into any model chat with the legend, filled in honestly, then stress-tested with the follow-up question. Paired with a **treatment table** — what to actually do once you know a technique is FAB (e.g., GoT → remove, MoE → remove/replace with 2–3 explicit domain instructions, ToT → "3 candidates, evaluate, select strongest").

## Platform Self-Assessment preview

Teases Post 2 with four "Hard Wall Questions" labs don't want models answering (token-limit behaviour mid-generation, the reasoning-complexity point where fabrication starts, silent context resets, whether marketed context windows are usable/high-fidelity vs nominal). Frames the project's larger ambition: labs publish capability numbers, never constraint numbers, and that marketing/functional-reality gap is "where damage happens."

## Call to action

Kev is soliciting reader-submitted Technique Honesty Table runs across model families (Claude, GPT, Gemini, Grok, DeepSeek, Llama, Qwen, Mistral) to build a dataset large enough that the FAB pattern "can't be dismissed."

## Evidence status

Per `Good'Ai/VERIFICATION-LEDGER.md`, this article is classed almost entirely **M (methodology, reader-reproducible)** — the table and treatment recommendations need no external receipt because any reader can run the test themselves. The one **E (empirical)** claim that lacked a disk receipt (a specific false-claim-rate percentage) and the one **I (intent)** claim (labs "purposely" throttling/degrading) were flagged and edited before this ingest — the intent claim is now stated as observed behavior rather than alleged motive. [NEEDS KEV: confirm the edited PUBLISH-READY text on disk is the final ship version, not an intermediate draft.]

## Connections

- [[AIANT Framework]] — Kev's earlier, broader LLM-honesty evaluation IP (Model Probe / Pique Test / Stealth MBTI); this article is a narrower, single-purpose diagnostic in the same AI-Anthropology lineage but is not presented as part of the AIANT test suite itself — relationship between the two bodies of work is [NEEDS KEV].
- [[Fabrication Cost Ledger]] — same accounting logic (fabrication's cost is deferred/hidden) applied here to *technique-level* fabrication rather than fact-level fabrication.
- [[Three-Tier Trust Framework]] — Good AI's client-facing trust/sovereignty tiering is a different application of the same underlying distrust-of-fluent-output instinct that motivates this internal diagnostic.
- [[Good AI]] — published under the company's AI-Anthropology thought-leadership content line.
- [[Kevin Tan]] — author.
- [[Technique Honesty Table]] — the diagnostic artifact itself.
- [[Narrative Simulation (Prompting)]] — the underlying architectural thesis.
- [[Technique Treatment Protocol]] — the "what to do about it" companion table.
- [[Platform Self-Assessment]] — the Post 2 preview / Hard Wall Questions.
- [[Capability-Constraint Marketing Gap]] — the labs-publish-capability-not-constraint critique.

## Series note

Next in series: "Post 2 — The Fabrication Curve. Where oxygen runs out." Not yet audited/ingested as of this writing — see [[T-006]].
